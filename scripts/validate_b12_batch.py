"""
Prepares ocr_work/b12_sources_clean.json and validates/normalizes verse-by-verse
large-model batches (ocr_work/b12_gold_batch_*.json) for Book XII (XII.1-XII.18).

Usage:
  python scripts/validate_b12_batch.py --prepare
  python scripts/validate_b12_batch.py ocr_work/b12_gold_batch_1.json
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
    int_to_rom,
    extract_en_citations,
    extract_prop_symbols,
    match_step_focus,
    norm_ws,
)

FORBIDDEN_CS_RE = re.compile(
    r"(?:∠II|\(pokračování|\bundefined\b|Q\.\s*E\.\s*[DF]\.?|\bPFW\b|BD393|\bthe\s+square\b|\btherefore\b|\bstraight\s+line\b)",
    re.I,
)


def prepare_sources():
    g = json.loads(Path("data/book12_grc_eng.json").read_text(encoding="utf-8"))
    s = json.loads(Path("ocr_work/book12_servit_parsed.json").read_text(encoding="utf-8"))
    out = {}
    for n in range(1, 19):
        k = str(n)
        out[k] = {
            "number": n,
            "id": f"XII.{n}",
            "grc_paragraphs": g["grc"][k]["paragraphs"],
            "en_paragraphs": g["eng"][k]["paragraphs"],
            "servit_raw_ocr": s[k],
        }
    Path("ocr_work/b12_sources_clean.json").write_text(json.dumps(out, ensure_ascii=False, indent=2), encoding="utf-8")
    batches = [
        (1, ["1", "2"]),
        (2, ["3", "4"]),
        (3, ["5", "6", "7"]),
        (4, ["8", "9"]),
        (5, ["10", "11"]),
        (6, ["12"]),
        (7, ["13", "14", "15", "16"]),
        (8, ["17", "18"]),
    ]
    for idx, keys in batches:
        sub = {k: out[k] for k in keys}
        Path(f"ocr_work/b12_in_{idx}.json").write_text(json.dumps(sub, ensure_ascii=False, indent=2), encoding="utf-8")
    print("Prepared ocr_work/b12_sources_clean.json and ocr_work/b12_in_1..8.json.")


def default_circles_for_b12(n: int) -> list[str]:
    if n in (1, 2):
        return ["circle:c1|K1", "circle:c2|K2"]
    if n >= 16:
        return ["circle:s1|S1", "circle:s2|S2"]
    return []


def validate_and_normalize_batch(batch_path: Path) -> bool:
    sources = json.loads(Path("ocr_work/b12_sources_clean.json").read_text(encoding="utf-8"))
    batch = json.loads(batch_path.read_text(encoding="utf-8"))
    props = batch["propositions"] if isinstance(batch, dict) and "propositions" in batch else batch

    errors = []
    warnings = []

    for prop in props:
        n = int(prop["number"])
        k = str(n)
        pid = f"XII.{n}"
        prop["id"] = pid
        prop["book"] = 12
        prop["number"] = n
        prop["roman"] = int_to_rom(n)
        src = sources[k]
        en_full_src = " ".join(src["en_paragraphs"])
        grc_full_src = " ".join(src["grc_paragraphs"])

        prop["title_en"] = src["en_paragraphs"][0]
        if not prop.get("title_cs"):
            errors.append(f"[{pid}] missing title_cs")
        prop["kind"] = "construction" if n in (16, 17) else "theorem"

        pts, seg_syms, poly_syms = extract_prop_symbols(en_full_src)
        entities = prop.get("entities") or {}
        entities["points"] = sorted(set(entities.get("points", [])) | {f"pt:{p}" for p in pts})
        entities["segments"] = sorted(set(entities.get("segments", [])) | {f"seg:{s}" for s in seg_syms})
        entities["circles"] = entities.get("circles", default_circles_for_b12(n))
        entities["angles"] = entities.get("angles", [])
        entities["polygons"] = sorted(set(entities.get("polygons", [])) | {f"tri:{p}" for p in poly_syms})
        prop["entities"] = entities

        cites = extract_en_citations(en_full_src, pid)
        deps = prop.get("dependencies") or {}
        deps["explicit"] = list(dict.fromkeys((deps.get("explicit") or []) + cites)) or ["X.1"]
        deps["hidden_or_axiomatic"] = deps.get("hidden_or_axiomatic") or ["X.1 (Eudoxův princip vyčerpání)", "Def.V.5 (rovnost poměrů)"]
        prop["dependencies"] = deps
        prop["negative_conditions"] = prop.get("negative_conditions") or [
            "Eudoxův dvojí spor (metoda vyčerpání, X.1): poměr nemůže být ani k menší, ani k větší veličině."
            if n not in (16, 17) else
            "Vepsaný souměrný mnohostěn / mnohoúhelník se nesmí dotýkat vnitřní soustředné koule / kružnice."
        ]

        segs = prop.get("segments") or []
        if len(segs) < 5:
            errors.append(f"[{pid}] too few steps ({len(segs)} < 5)")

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
        if abs(len(grc_cat) - len(grc_ref)) > max(18, int(len(grc_ref) * 0.03)):
            errors.append(f"[{pid}] GRC char count drift: got {len(grc_cat)} vs source {len(grc_ref)}")
        if abs(len(en_cat) - len(en_ref)) > max(18, int(len(en_ref) * 0.03)):
            errors.append(f"[{pid}] EN char count drift: got {len(en_cat)} vs source {len(en_ref)}")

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
        print("Usage: python scripts/validate_b12_batch.py --prepare | <batch.json>")
        sys.exit(1)
