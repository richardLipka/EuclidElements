"""
Prepares ocr_work/b13_sources_clean.json and validates/normalizes verse-by-verse
large-model batches (ocr_work/b13_gold_batch_*.json) for Book XIII (XIII.1-XIII.18).

Usage:
  python scripts/validate_b13_batch.py --prepare
  python scripts/validate_b13_batch.py ocr_work/b13_gold_batch_1.json
"""
import json
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from greek_translit import transliterate_greek

VALID_TOOLS = {
    "ruler", "compass", "equilateral", "transferSeg", "bisectAngle", "bisectSeg",
    "perpAt", "perpDrop", "copyAngle", "parallel", "squareOn", "goldenCut",
    "findCenter", "tangentAt", "tangentFrom", "bisectArc", "fitChord", "circumcircle",
    "goldenTri", "pentagon", "congrSAS", "congrSSS", "congrASA", "parallelAngles",
    "angleSum", "complements", "pythagoras", "thales", "altSegment", "equimultiple",
    "ratioDef5", "ratioDef7", "ratioTrans", "alternando", "separando", "componendo",
    "exAequali", "thalesParallel", "simAA", "simSSS", "simSAS", "euclidAlt",
    "cutPart", "fourthProp", "meanProp", "simPoly", "simArea", "applyDeficit",
    "genPythagoras", "euclidAlg", "divides", "ratioN", "alternandoN", "multN",
    "leastRatio", "coprime", "primeDef", "euclidLemma", "lcmAlg", "geomProg",
    "squareCube", "simNum", "uniqueFactor", "infPrimes", "parityArith", "geomSeries",
    "perfectNum", "exhaustion", "antanairesis", "commensurable", "applyRectIrr",
    "medial", "binomial", "apotome", "planePerp", "planeParallel", "solidAngle",
    "parallelepiped", "prismVol", "circleExhaust", "pyramidVol", "coneCylinder",
    "sphereVol", "goldenIdent", "pentHexDec", "platonicSolid", "fiveSolids",
}

VALID_PARTS = {"enunciation", "setting_out", "specification", "construction", "proof", "conclusion"}

PART_LABELS_CS = {
    "enunciation": "Znění věty",
    "setting_out": "Zadání",
    "specification": "Vymezení tvrzení",
    "construction": "Konstrukce",
    "proof": "Důkaz",
    "conclusion": "Závěr",
}

FORBIDDEN_CS_RE = re.compile(
    r"(?:∠III|\(pokračování|\bundefined\b|Q\.\s*E\.\s*[DF]\.?|ap=sk|FPE\*|E/i\*|K//7|straA|\bthe\s+square\b|\btherefore\b|\bstraight\s+line\b)",
    re.I,
)


def int_to_rom(n: int) -> str:
    vals = [(10, "X"), (9, "IX"), (5, "V"), (4, "IV"), (1, "I")]
    out = ""
    for k, s in vals:
        while n >= k:
            out += s
            n -= k
    return out


def extract_en_citations(en_text: str, self_id: str) -> list[str]:
    refs, seen = [], set()
    for br in re.findall(r"\[([^\]]+)\]", en_text):
        for m in re.finditer(r"\b(XIII|XII|XI|X|IX|VIII|VII|VI|V|IV|III|II|I)\.\s*(Def|Post|C\.\s*N)\.?\s*(\d{1,2})\b", br, re.I):
            bk, kind, num = m.group(1).upper(), m.group(2).replace(" ", ""), int(m.group(3))
            k = "Post" if kind.lower().startswith("post") else ("C.N" if kind.lower().startswith("c.") else "Def")
            cid = f"{bk}.{k}.{num}" if bk in ("I", "II") else f"{k}.{bk}.{num}"
            if cid not in seen:
                seen.add(cid)
                refs.append(cid)
        for m in re.finditer(r"\b(XIII|XII|XI|X|IX|VIII|VII|VI|V|IV|III|II|I)\.\s*(\d{1,3})\b(?!\s*(?:Def|Post|C\.\s*N))", br):
            cid = f"{m.group(1)}.{int(m.group(2))}"
            if cid != self_id and cid not in seen:
                seen.add(cid)
                refs.append(cid)
    return refs


def extract_prop_symbols(en_text: str):
    cleaned = re.sub(r"\[[^\]]*\]", " ", en_text)
    cleaned = re.sub(r"\bQ\.\s*E\.\s*[DF]\.?", " ", cleaned)
    skip = {"I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "Q", "A", "LEMMA", "PORISM"}
    if re.search(r"\bA\s*,|\b(?:point|line|angle|circle|sphere|cube|pyramid)\s+A\b", cleaned):
        skip.discard("A")
    toks = re.findall(r"\b([A-Y]{1,5})\b", cleaned)
    segs, polys, pts = [], [], set()
    seen_s = set()
    for t in toks:
        if t in skip:
            continue
        if len(t) in (3, 4, 5):
            if t not in polys and len(polys) < 6:
                polys.append(t)
            for ch in t:
                pts.add(ch)
        elif len(t) in (1, 2):
            canon = t if len(t) == 1 else (t if t[0] <= t[1] else t[1] + t[0])
            if canon not in seen_s:
                seen_s.add(canon)
                segs.append(t)
            for ch in t:
                pts.add(ch)
    return sorted(pts), segs[:16], polys[:5]


def match_step_focus(step_text: str, entities: dict) -> list[str]:
    pool = (
        list(entities.get("polygons", []))
        + list(entities.get("circles", []))
        + list(entities.get("angles", []))
        + list(entities.get("segments", []))
    )
    toks = set(re.findall(r"\b[A-Y]{1,5}\b", step_text))
    matched = []
    for eid in pool:
        sym = eid.split(":", 1)[-1].split("|")[-1]
        if sym in toks or (len(sym) == 2 and sym[::-1] in toks):
            if eid not in matched:
                matched.append(eid)
    if not matched:
        matched = list(entities.get("segments", []))[:3]
    return matched[:6]


def norm_ws(s: str) -> str:
    return re.sub(r"\s+", "", s or "")


def prepare_sources():
    g = json.loads(Path("data/book13_grc_eng.json").read_text(encoding="utf-8"))
    s = json.loads(Path("ocr_work/book13_servit_parsed.json").read_text(encoding="utf-8"))
    out = {}
    for n in range(1, 19):
        k = str(n)
        out[k] = {
            "number": n,
            "id": f"XIII.{n}",
            "grc_paragraphs": g["grc"][k]["paragraphs"],
            "en_paragraphs": g["eng"][k]["paragraphs"],
            "servit_raw_ocr": s[k],
        }
    Path("ocr_work/b13_sources_clean.json").write_text(json.dumps(out, ensure_ascii=False, indent=2), encoding="utf-8")
    print("Prepared ocr_work/b13_sources_clean.json for XIII.1..XIII.18.")


def validate_and_normalize_batch(batch_path: Path) -> bool:
    sources = json.loads(Path("ocr_work/b13_sources_clean.json").read_text(encoding="utf-8"))
    batch = json.loads(batch_path.read_text(encoding="utf-8"))
    props = batch["propositions"] if isinstance(batch, dict) and "propositions" in batch else batch

    errors = []
    warnings = []

    for prop in props:
        n = int(prop["number"])
        k = str(n)
        pid = f"XIII.{n}"
        prop["id"] = pid
        prop["book"] = 13
        prop["number"] = n
        prop["roman"] = int_to_rom(n)
        src = sources[k]
        en_full_src = " ".join(src["en_paragraphs"])
        grc_full_src = " ".join(src["grc_paragraphs"])

        prop["title_en"] = src["en_paragraphs"][0]
        if not prop.get("title_cs"):
            errors.append(f"[{pid}] missing title_cs")
        prop["kind"] = "construction" if n >= 13 else "theorem"

        pts, seg_syms, poly_syms = extract_prop_symbols(en_full_src)
        entities = prop.get("entities") or {}
        entities["points"] = sorted(set(entities.get("points", [])) | {f"pt:{p}" for p in pts})
        entities["segments"] = sorted(set(entities.get("segments", [])) | {f"seg:{s}" for s in seg_syms})
        entities["circles"] = entities.get("circles", ["circle:O,R|Koule"] if n >= 13 and n <= 17 else (["circle:O,R|Polokruh"] if n == 18 else (["circle:O,R|K"] if 7 <= n <= 12 else [])))
        entities["angles"] = entities.get("angles", [])
        entities["polygons"] = sorted(set(entities.get("polygons", [])) | {f"tri:{p}" for p in poly_syms})
        prop["entities"] = entities

        cites = extract_en_citations(en_full_src, pid)
        deps = prop.get("dependencies") or {}
        deps["explicit"] = list(dict.fromkeys((deps.get("explicit") or []) + cites)) or ["VI.30"]
        deps["hidden_or_axiomatic"] = deps.get("hidden_or_axiomatic") or (
            ["XI.21 (součet stěnových úhlů < 360°)"] if n >= 13 else ["Def.VI.3 (zlatý řez)"]
        )
        prop["dependencies"] = deps
        prop["negative_conditions"] = prop.get("negative_conditions") or [
            "Podle XI.21 musí součet stěnových úhlů v každém vrcholu pravidelného mnohostěnu být přísně menší než 360°."
            if n >= 13 else
            "Úsečka musí být dělena vnějším a středním poměrem (zlatý řez φ = (1 + √5)/2, Def.VI.3)."
        ]

        segs = prop.get("segments") or []
        if len(segs) < 5:
            errors.append(f"[{pid}] too few steps ({len(segs)} < 5)")

        # Group consecutive steps sharing the same `part` into orig_group substeps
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

                # Validate tools: strictly 1..2 valid registered tools!
                tools = list(dict.fromkeys(seg.get("tools") or []))
                if not (1 <= len(tools) <= 2):
                    errors.append(f"[{pid}#s{s_idx}] tools count must be 1 or 2, got {len(tools)}: {tools}")
                bad_t = [t for t in tools if t not in VALID_TOOLS]
                if bad_t:
                    errors.append(f"[{pid}#s{s_idx}] unknown tool(s): {bad_t}")
                seg["tools"] = tools

                # Validate step length (atomic decomposition check)
                if len(seg["en"]) > 680:
                    warnings.append(f"[{pid}#s{s_idx}] EN step is long ({len(seg['en'])} chars) — consider splitting further")

                # Validate zero OCR garbage / forbidden patterns in cs & cs_mod
                for cz_k in ("cs", "cs_mod"):
                    m_bad = FORBIDDEN_CS_RE.search(seg[cz_k])
                    if m_bad:
                        errors.append(f"[{pid}#s{s_idx}] forbidden artifact '{m_bad.group(0)}' in {cz_k}: {seg[cz_k][:120]}")

                if not seg.get("claim"):
                    cm = seg["cs_mod"]
                    seg["claim"] = (cm[:102].rsplit(" ", 1)[0] + "…") if len(cm) > 105 else cm
                seg["focus"] = match_step_focus(seg["en"] + " " + seg["cs_mod"], entities)
            i = j

        # Check GRC and EN text preservation (allow minor punctuation/bracket differences < 2.5%)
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
        print("Usage: python scripts/validate_b13_batch.py --prepare | <batch.json>")
        sys.exit(1)
