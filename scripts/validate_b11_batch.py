"""
Prepares ocr_work/b11_sources_clean.json and validates/normalizes verse-by-verse
large-model batches (ocr_work/b11_gold_batch_*.json) for Book XI (XI.1-XI.39).

Usage:
  python scripts/validate_b11_batch.py --prepare
  python scripts/validate_b11_batch.py ocr_work/b11_gold_batch_1.json
"""
import json
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from greek_translit import transliterate_greek
from validate_b13_batch import (
    VALID_TOOLS,
    VALID_PARTS,
    PART_LABELS_CS,
    extract_en_citations,
    extract_prop_symbols,
    match_step_focus,
    norm_ws,
)

FORBIDDEN_CS_RE = re.compile(
    r"(?:∠II|\(pokračování|\bundefined\b|Q\.\s*E\.\s*[DF]\.?|\bpom\s+Po\b|\bthe\s+square\b|\btherefore\b|\bstraight\s+line\b)",
    re.I,
)

CONSTRUCTION_PROPS = {11, 12, 23, 26, 27}


def int_to_rom_b11(n: int) -> str:
    vals = [(40, "XL"), (10, "X"), (9, "IX"), (5, "V"), (4, "IV"), (1, "I")]
    out = ""
    for k, s in vals:
        while n >= k:
            out += s
            n -= k
    return out


def prepare_sources():
    g = json.loads(Path("data/book11_grc_eng.json").read_text(encoding="utf-8"))
    s = json.loads(Path("ocr_work/book11_servit_parsed.json").read_text(encoding="utf-8"))
    out = {}
    for n in range(1, 40):
        k = str(n)
        out[k] = {
            "number": n,
            "id": f"XI.{n}",
            "grc_paragraphs": g["grc"][k]["paragraphs"],
            "en_paragraphs": g["eng"][k]["paragraphs"],
            "servit_raw_ocr": s[k],
        }
    Path("ocr_work/b11_sources_clean.json").write_text(json.dumps(out, ensure_ascii=False, indent=2), encoding="utf-8")
    batches = [
        (1, ["1", "2", "3", "4"]),
        (2, ["5", "6", "7", "8"]),
        (3, ["9", "10", "11", "12"]),
        (4, ["13", "14", "15", "16"]),
        (5, ["17", "18", "19", "20"]),
        (6, ["21", "22", "23"]),
        (7, ["24", "25", "26", "27"]),
        (8, ["28", "29", "30", "31"]),
        (9, ["32", "33", "34"]),
        (10, ["35", "36", "37", "38", "39"]),
    ]
    for idx, keys in batches:
        sub = {k: out[k] for k in keys}
        Path(f"ocr_work/b11_in_{idx}.json").write_text(json.dumps(sub, ensure_ascii=False, indent=2), encoding="utf-8")
    print("Prepared ocr_work/b11_sources_clean.json and ocr_work/b11_in_1..10.json.")


def validate_and_normalize_batch(batch_path: Path) -> bool:
    sources = json.loads(Path("ocr_work/b11_sources_clean.json").read_text(encoding="utf-8"))
    batch = json.loads(batch_path.read_text(encoding="utf-8"))
    props = batch["propositions"] if isinstance(batch, dict) and "propositions" in batch else batch

    errors = []
    warnings = []

    for prop in props:
        n = int(prop["number"])
        k = str(n)
        pid = f"XI.{n}"
        prop["id"] = pid
        prop["book"] = 11
        prop["number"] = n
        prop["roman"] = int_to_rom_b11(n)
        src = sources[k]
        en_full_src = " ".join(src["en_paragraphs"])
        grc_full_src = " ".join(src["grc_paragraphs"])

        prop["title_en"] = src["en_paragraphs"][0]
        if not prop.get("title_cs"):
            errors.append(f"[{pid}] missing title_cs")
        prop["kind"] = "construction" if n in CONSTRUCTION_PROPS else "theorem"

        pts, seg_syms, poly_syms = extract_prop_symbols(en_full_src)
        entities = prop.get("entities") or {}
        entities["points"] = sorted(set(entities.get("points", [])) | {f"pt:{p}" for p in pts})
        entities["segments"] = sorted(set(entities.get("segments", [])) | {f"seg:{s}" for s in seg_syms})
        entities["circles"] = entities.get("circles", [])
        entities["angles"] = entities.get("angles", [])
        entities["polygons"] = sorted(set(entities.get("polygons", [])) | {f"tri:{p}" for p in poly_syms})
        prop["entities"] = entities

        cites = extract_en_citations(en_full_src, pid)
        deps = prop.get("dependencies") or {}
        deps["explicit"] = list(dict.fromkeys((deps.get("explicit") or []) + cites)) or ["Def.XI.3"]
        deps["hidden_or_axiomatic"] = deps.get("hidden_or_axiomatic") or [
            "Def.XI.3–8 (kolmost a rovnoběžnost v prostoru)"
            if n <= 19 else
            ("Def.XI.11 (prostorový úhel)" if n <= 23 else "Def.XI.9–13 (rovnoběžnostěny a hranoly)")
        ]
        prop["dependencies"] = deps
        prop["negative_conditions"] = prop.get("negative_conditions") or [
            "Prostorové úhly v XI.20–23 musí splňovat trojúhelníkovou nerovnost a součet stěnových úhlů < 360°."
            if 20 <= n <= 23 else
            "Přímky a roviny nesmí splynout v degenerovaný případ (totožné roviny či nulová výška tělesa)."
        ]

        segs = prop.get("segments") or []
        if len(segs) < 4:
            errors.append(f"[{pid}] too few steps ({len(segs)} < 4)")

        i = 0
        while i < len(segs):
            j = i + 1
            while j < len(segs) and segs[j].get("part") == segs[i].get("part") and segs[i].get("part") != "enunciation":
                j += 1
            cnt = j - i
            part = segs[i].get("part", "proof")
            g_step = 0 if part == "enunciation" else (1 if part in ("setting_out", "specification") else 2)
            grp_id = f"{pid}#{part}@{i}"
            base_lbl = PART_LABELS_CS.get(part, part)
            sub_letters = "abcdefghijklmnopqrstuvwxyz"
            for idx_in_grp, s_idx in enumerate(range(i, j)):
                seg = segs[s_idx]
                seg["step"] = s_idx
                seg["geom_step"] = g_step
                if part not in VALID_PARTS:
                    errors.append(f"[{pid}#s{s_idx}] invalid part '{part}'")
                if cnt > 1:
                    seg["orig_group"] = grp_id
                    seg["orig_section"] = part
                    seg["orig_label"] = base_lbl
                    seg["substep_index"] = idx_in_grp + 1
                    seg["substep_total"] = cnt
                    if not seg.get("op_label"):
                        seg["op_label"] = f"{base_lbl} ({sub_letters[idx_in_grp % 26]} · {idx_in_grp + 1}/{cnt})"
                else:
                    seg.pop("orig_group", None)
                    seg.pop("substep_index", None)
                    seg.pop("substep_total", None)
                    if not seg.get("op_label"):
                        seg["op_label"] = f"{base_lbl} ({pid})" if part in ("enunciation", "conclusion") else base_lbl

                for lang in ("grc", "en", "cs", "cs_mod"):
                    val = re.sub(r"\s+", " ", (seg.get(lang) or "")).strip()
                    seg[lang] = val
                    if not val:
                        errors.append(f"[{pid}#s{s_idx}] empty '{lang}'")

                seg["grc_lat"] = transliterate_greek(seg["grc"])

                tools = list(dict.fromkeys(seg.get("tools") or []))
                if not (1 <= len(tools) <= 2):
                    errors.append(f"[{pid}#s{s_idx}] tools count must be 1 or 2, got {len(tools)}: {tools}")
                bad_t = [t for t in tools if t not in VALID_TOOLS]
                if bad_t:
                    errors.append(f"[{pid}#s{s_idx}] unknown tool(s): {bad_t}")
                seg["tools"] = tools

                if len(seg["en"]) > 680:
                    warnings.append(f"[{pid}#s{s_idx}] EN step is long ({len(seg['en'])} chars) — consider splitting further")

                for cz_k in ("cs", "cs_mod"):
                    m_bad = FORBIDDEN_CS_RE.search(seg[cz_k])
                    if m_bad:
                        errors.append(f"[{pid}#s{s_idx}] forbidden artifact '{m_bad.group(0)}' in {cz_k}: {seg[cz_k][:120]}")

                if not seg.get("claim"):
                    cm = seg["cs_mod"]
                    seg["claim"] = (cm[:102].rsplit(" ", 1)[0] + "…") if len(cm) > 105 else cm
                seg["focus"] = match_step_focus(seg["en"] + " " + seg["cs_mod"], entities)
            i = j

        grc_cat = norm_ws(" ".join(s["grc"] for s in segs))
        grc_ref = norm_ws(grc_full_src)
        en_cat = norm_ws(" ".join(s["en"] for s in segs))
        en_ref = norm_ws(en_full_src)
        if grc_cat != grc_ref:
            errors.append(f"[{pid}] GRC not 100% exact: got {len(grc_cat)} vs source {len(grc_ref)}")
        if en_cat != en_ref:
            errors.append(f"[{pid}] EN not 100% exact: got {len(en_cat)} vs source {len(en_ref)}")

        if not prop.get("footnotes"):
            errors.append(f"[{pid}] missing footnotes (at least 1 explanatory footnote required)")

    batch_path.write_text(json.dumps(props, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Validated {batch_path}: {len(props)} props | Errors: {len(errors)} | Warnings: {len(warnings)}")
    for e in errors:
        print("  ERROR:", e)
    for w in warnings:
        print("  WARN :", w)
    return len(errors) == 0


if __name__ == "__main__":
    if len(sys.argv) > 1 and sys.argv[1] == "--prepare":
        prepare_sources()
    elif len(sys.argv) > 1:
        ok = validate_and_normalize_batch(Path(sys.argv[1]))
        sys.exit(0 if ok else 1)
    else:
        print("Usage: python scripts/validate_b11_batch.py --prepare | <batch.json>")
        sys.exit(1)
