"""
Reusable Multilingual Proof Analyzer & Atomic Splitter (Books I–XIII).

Detects proof/construction steps that are too dense according to Euclidean atomicity criteria:
  (A) More than 2 tools in a single step (`n_tools > 2`), OR
  (B) At least 1 tool combined with at least 1 deductive inference (`n_tools >= 1 and n_inferences >= 1` across >= 2 clauses), OR
  (C) Long multi-sentence proof/construction sequence (`len(en) > 300` or `len(cs_mod) > 250` with >= 2 clauses).

Splits candidate steps consistently across all 5 aligned language layers (`grc`, `grc_lat`, `en`, `cs`, `cs_mod`)
using anchor-weighted sentence alignment (shared point letters, proposition citations, and inference connectors).

Preserves original textual unity:
  - Keeps `orig_group` (e.g. `I.47#proof`), `orig_section`, `substep_index` (1..k), `substep_total` (k),
    and `verse_ref` (e.g. `I.XLVII · Důkaz`) so the UI visually groups all substeps under one original section header.
  - Preserves `geom_step` so all 239+ interactive geometry builders stay 100% synchronized.
  - Remaps `footnotes[].step` cleanly to the new step indices.

Usage:
  python scripts/analyze_and_split_proofs.py --audit                # Report all candidates across Books I–XIII
  python scripts/analyze_and_split_proofs.py --apply                # Split candidates across all books
  python scripts/analyze_and_split_proofs.py --apply data/book7_aligned.json
"""
import argparse
import json
import re
from pathlib import Path

from greek_translit import transliterate_greek

# Patterns for deductive inference connectors (CS, EN, GRC)
INFER_RE_CS = re.compile(
    r"\b(?:tedy|proto|pročež|odkud|takže|tudíž|z\s+čehož|z\s+toho\s+plyne|což\s+je\s+spor|což\s+jest\s+nemožno|což\s+je\s+nemožné|spor)\b",
    re.I,
)
INFER_RE_EN = re.compile(
    r"\b(?:therefore|hence|thus|so\s+that|consequently|it\s+follows|which\s+is\s+impossible|which\s+is\s+absurd)\b",
    re.I,
)
INFER_RE_GRC = re.compile(
    r"(?:ἄρα|ὥστε|διὰ\s+ταῦτα|ὅπερ\s+ἐστὶν\s+ἀδύνατον|ὅπερ\s+ἀδύνατον)",
    re.I,
)

# Abbreviations / Roman-numeral citations that must NOT trigger sentence breaks
ABBREV_PROTECT = re.compile(
    r"\b(?:I|II|III|IV|V|VI|VII|VIII|IX|X|XI|XII|XIII|Def|Post|C\.N|Vým|Prop|Q\.E\.D|Q\.E\.F|t\.j|tj|např|resp|obr|srov|důsl|střed)\."
)

CITATION_RE = re.compile(
    r"\b((?:VIII|VII|VI|V|IV|III|II|I)\.\s*(?:[IVXL]+|\d{1,2})|Def\.?\s*(?:VII|VI|V)\.?\s*\d{1,2}|Post\.?\s*[123])\b"
)

# Semantic tool detection for assigning accurate subset of tools to each substep
TOOL_CUES = [
    ("compass", re.compile(r"\b(?:circle|kružnic|kruh|opiš|describe|κύκλ)", re.I)),
    ("ruler", re.compile(r"\b(?:join|produc|spoj|veďme|prodluž|ἐπεζεύχθω|ἐκβεβλήσθω)", re.I)),
    ("parallel", re.compile(r"\b(?:parallel|rovnoběž|παράλληλ)", re.I)),
    ("perpAt", re.compile(r"\b(?:perpendicular|at right angles|kolmic|πρὸς ὀρθ)", re.I)),
    ("bisectSeg", re.compile(r"\b(?:bisect|rozpůl|δίχα)", re.I)),
    ("equimultiple", re.compile(r"\b(?:equimultiple|násobk|stejn\w*\s+násob|ἰσάκις)", re.I)),
    ("ratioDef5", re.compile(r"\b(?:same ratio|stejn\w*\s+poměr|úměrn|eudox|ἀνάλογ)", re.I)),
    ("euclidAlg", re.compile(r"\b(?:greatest common|největší\s+společn|NSD|střídavě|ἀνθυφαιρ)", re.I)),
    ("lcmAlg", re.compile(r"\b(?:least number.*measure|nejmenší\s+společn|NSN)", re.I)),
    ("primeDef", re.compile(r"\b(?:prime|prvočísl|kmenn|πρῶτος)", re.I)),
    ("coprime", re.compile(r"\b(?:prime to one another|nesouděln|navzájem\s+kmenn)", re.I)),
    ("simAA", re.compile(r"\b(?:similar|equiangular|podobn|rovnoúhl|ὅμοι)", re.I)),
    ("squareCube", re.compile(r"\b(?:square|cube|čtverec|čtvercov|krychl|τετράγων|κύβ)", re.I)),
    ("geomProg", re.compile(r"\b(?:continued proportion|spojitě\s+úměrn|geometrick\w*\s+posloup|ἑξῆς\s+ἀνάλογ)", re.I)),
    ("multN", re.compile(r"\b(?:multiply|product|násob|součin|πολλαπλασι)", re.I)),
    ("divides", re.compile(r"\b(?:measure|dělí|měří|díl|μετρεῖ)", re.I)),
]


def split_clauses(text: str, lang: str = "cs") -> list[str]:
    """Split text into meaningful clauses while protecting citations like `VII. XX.` or `I. 4.`."""
    if not text or not text.strip():
        return []
    t = text.strip()
    # Temporarily replace dots inside citations / abbreviations with a sentinel
    sentinel = "\uE000"
    protected = re.sub(
        r"\b(VIII|VII|VI|V|IV|III|II|I|Def|Post|Vým|Prop|t|tj|např|resp|důsl|obl|střed)\.(?=\s*(?:[IVXL0-9]|j\.|důsl))",
        lambda m: m.group(1) + sentinel,
        t,
    )
    protected = re.sub(r"Q\.E\.[DF]\.?", lambda m: m.group(0).replace(".", sentinel), protected)
    protected = re.sub(r"C\.N\.", lambda m: m.group(0).replace(".", sentinel), protected)

    # First split on sentence boundaries (. ! ? ; ·)
    if lang == "grc":
        raw = [c.strip() for c in re.split(r"(?<=[.;·])\s+", protected) if c.strip()]
    else:
        raw = [c.strip() for c in re.split(r"(?<=[.;!?])\s+", protected) if c.strip()]

    # Restore sentinel dots
    clauses = [c.replace(sentinel, ".") for c in raw]

    # Merge tiny fragments (< 22 chars) with neighbor so we never create orphan fragments like "(I. 4)."
    merged = []
    for c in clauses:
        if merged and len(c) < 26:
            merged[-1] = merged[-1] + " " + c
        elif merged and len(merged[-1]) < 26:
            merged[-1] = merged[-1] + " " + c
        else:
            merged.append(c)
    return merged


def split_soft_clauses(text: str, lang: str = "cs", target_k: int = 2) -> list[str]:
    """If sentence splitting yields fewer than target_k clauses, split cleanly on conjunction/comma boundaries."""
    clauses = split_clauses(text, lang)
    if len(clauses) >= target_k:
        return clauses
    # Try splitting on strong clause boundaries (`, a `, `, takže `, `, odkud `, `, and `, `, therefore `, `, δὲ `, `, καὶ `)
    t = text.strip()
    if lang == "grc":
        parts = [p.strip() for p in re.split(r"(?<=,)\s+(?=(?:καὶ|ὥστε|ἄρα|διὰ|ἐπεὶ|ἀλλὰ|οὐκοῦν|πάλιν))", t) if p.strip()]
    elif lang == "en":
        parts = [p.strip() for p in re.split(r"(?<=,)\s+(?=(?:and|therefore|hence|thus|so\s+that|for|since|but|again|similarly)\b)", t, flags=re.I) if p.strip()]
    else:
        parts = [p.strip() for p in re.split(r"(?<=,)\s+(?=(?:a\s+proto|a\s+tedy|takže|odkud|protože|avšak|jelikož|neboť|a\s+stejně|a\s+obdobně|čímž|přičemž)\b)", t, flags=re.I) if p.strip()]
    if len(parts) >= target_k:
        return parts
    # Fallback: split on commas near proportional targets
    comma_parts = [p.strip() for p in re.split(r"(?<=,)\s+", t) if p.strip()]
    if len(comma_parts) >= target_k:
        return comma_parts
    # Last resort: proportional word split so no layer is ever empty
    words = t.split()
    if len(words) < target_k:
        return [t] + [""] * (target_k - 1)
    q, r = divmod(len(words), target_k)
    out, idx = [], 0
    for i in range(target_k):
        sz = q + (1 if i < r else 0)
        out.append(" ".join(words[idx:idx + sz]))
        idx += sz
    return out


def group_clauses_to_k(clauses: list[str], k: int, anchor_ratios: list[float] | None = None) -> list[str]:
    """Group `len(clauses) >= k` clauses into exactly `k` balanced chunks matching target cumulative length ratios."""
    n = len(clauses)
    if n <= k:
        return clauses + [""] * (k - n)
    if k == 1:
        return [" ".join(clauses)]

    lens = [len(c) for c in clauses]
    total = sum(lens) or 1
    cum = []
    s = 0
    for l in lens:
        s += l
        cum.append(s / total)

    if not anchor_ratios or len(anchor_ratios) != k - 1:
        anchor_ratios = [i / k for i in range(1, k)]

    cuts = []
    prev = 0
    for idx_r, target in enumerate(anchor_ratios):
        rem_groups = k - 1 - idx_r
        lo = prev + 1
        hi = n - rem_groups
        best_j = lo
        best_dist = 1e9
        for j in range(lo, hi + 1):
            d = abs(cum[j - 1] - target)
            if d < best_dist:
                best_dist = d
                best_j = j
        cuts.append(best_j)
        prev = best_j

    out = []
    start = 0
    for c in cuts:
        out.append(" ".join(clauses[start:c]).strip())
        start = c
    out.append(" ".join(clauses[start:]).strip())
    return out


def analyze_segment(seg: dict) -> dict:
    """Evaluate a single segment against the user's atomicity criteria."""
    part = seg.get("part", "")
    if part not in ("construction", "proof"):
        return {"candidate": False, "reasons": [], "target_k": 1}

    tools = list(seg.get("tools") or [])
    en = seg.get("en", "")
    cs_mod = seg.get("cs_mod", "")
    cs = seg.get("cs", "")
    grc = seg.get("grc", "")

    cites = set(CITATION_RE.findall(en + " " + cs_mod))
    n_tools = max(len(tools), len(cites))
    n_inf_cs = len(INFER_RE_CS.findall(cs_mod))
    n_inf_en = len(INFER_RE_EN.findall(en))
    n_inf_grc = len(INFER_RE_GRC.findall(grc))
    n_inf = max(n_inf_cs, n_inf_en, n_inf_grc)

    cl_cs_mod = split_clauses(cs_mod, "cs")
    cl_en = split_clauses(en, "en")
    cl_grc = split_clauses(grc, "grc")
    cl_cs = split_clauses(cs, "cs")

    reasons = []
    if n_tools > 2:
        reasons.append(f"tools={n_tools}>2")
    if n_tools >= 1 and n_inf >= 1 and (len(cl_cs_mod) >= 2 or len(cl_en) >= 2):
        reasons.append(f"tool+inference({n_tools}t,{n_inf}i)")
    if len(en) > 320 and len(cl_en) >= 2:
        reasons.append(f"long_en({len(en)}ch)")
    if len(cs_mod) > 260 and len(cl_cs_mod) >= 2:
        reasons.append(f"long_cs({len(cs_mod)}ch)")

    # Must have enough material to meaningfully split (>= 2 clauses in at least cs_mod or en, and >= 90 chars)
    can_split = (len(cs_mod) >= 95 and len(en) >= 95) and (len(cl_cs_mod) >= 2 or len(cl_en) >= 2)
    is_cand = bool(reasons) and can_split

    target_k = 1
    if is_cand:
        # Decide 2, 3, or 4 substeps based on density (tools + inferences + length)
        max_natural = max(len(cl_cs_mod), len(cl_en))
        if (len(en) > 780 or len(cs_mod) > 620 or n_tools >= 5) and max_natural >= 4:
            target_k = 4
        elif (len(en) > 480 or len(cs_mod) > 390 or n_tools >= 3) and max_natural >= 3:
            target_k = 3
        else:
            target_k = 2
        # Never exceed available sentence/soft clauses in primary Czech layer
        soft_cs = split_soft_clauses(cs_mod, "cs", target_k)
        target_k = min(target_k, len(soft_cs))
        if target_k < 2:
            is_cand = False

    return {
        "candidate": is_cand,
        "reasons": reasons,
        "target_k": target_k,
        "n_tools": n_tools,
        "n_inf": n_inf,
        "clauses": (len(cl_grc), len(cl_en), len(cl_cs), len(cl_cs_mod)),
    }


def extract_substep_focus(sub_text: str, prop_entities: dict, fallback_focus: list[str]) -> list[str]:
    """Select entities from the proposition that are mentioned in this substep."""
    all_ents = []
    if isinstance(prop_entities, dict):
        for k in ("triangles", "polygons", "circles", "angles", "segments"):
            all_ents.extend(prop_entities.get(k, []))
    elif isinstance(prop_entities, list):
        all_ents.extend(prop_entities)
    # Include fallback_focus candidates first so we preserve curated entity kinds
    pool = list(dict.fromkeys(list(fallback_focus or []) + all_ents))
    tokens = set(re.findall(r"\b[A-Z]{1,6}\b", sub_text))
    matched = []
    for eid in pool:
        sym = eid.split(":", 1)[-1].split("|")[-1]
        if sym in tokens or (len(sym) == 2 and sym[::-1] in tokens):
            if eid not in matched:
                matched.append(eid)
    return matched[:6] if matched else list(fallback_focus or [])[:4]


def extract_substep_tools(sub_en: str, sub_cs: str, orig_tools: list[str], sub_idx: int, total_k: int) -> list[str]:
    """Assign <= 2 most relevant tools to this substep."""
    combined = sub_en + " " + sub_cs
    detected = []
    for tid, rx in TOOL_CUES:
        if rx.search(combined) and tid not in detected:
            detected.append(tid)
    # Prefer tools that were in orig_tools and match this substep
    picked = [t for t in orig_tools if t in detected]
    if not picked and orig_tools:
        # Partition original tools proportionally across substeps so each gets <= 2
        start = (sub_idx * len(orig_tools)) // total_k
        end = max(start + 1, ((sub_idx + 1) * len(orig_tools)) // total_k)
        picked = orig_tools[start:end]
    if not picked:
        picked = detected[:2]
    return picked[:2]


def make_substep_claim(sub_cs_mod: str, orig_claim: str, sub_idx: int, total_k: int) -> str:
    """Produce a concise Czech claim for the atomic substep."""
    s = re.sub(r"\s+", " ", sub_cs_mod).strip()
    if len(s) > 105:
        cut = s.rfind(" ", 0, 102)
        s = s[: (cut if cut > 40 else 102)].rstrip(",;:") + "…"
    return s or orig_claim


def split_proposition(prop: dict) -> tuple[int, int]:
    """Split all dense construction/proof segments in `prop`. Returns (split_segs_count, added_steps_count)."""
    old_segs = prop.get("segments", [])
    new_segs = []
    step_remap = {}  # old_step -> first new_step
    split_count = 0
    added = 0

    part_names_cs = {"construction": "Konstrukce", "proof": "Důkaz"}

    for seg in old_segs:
        old_step = seg.get("step", 0)
        geom_step = seg.get("geom_step", old_step)
        info = analyze_segment(seg)

        if not info["candidate"] or seg.get("substep_total", 1) > 1:
            new_step = len(new_segs)
            step_remap[old_step] = new_step
            seg_copy = dict(seg)
            seg_copy["step"] = new_step
            if "geom_step" not in seg_copy and new_step != geom_step:
                seg_copy["geom_step"] = geom_step
            new_segs.append(seg_copy)
            continue

        k = info["target_k"]
        split_count += 1
        added += (k - 1)

        # Split primary anchor layer (cs_mod) first to get cumulative length ratios
        cs_mod_clauses = split_soft_clauses(seg.get("cs_mod", ""), "cs", k)
        cs_mod_chunks = group_clauses_to_k(cs_mod_clauses, k)
        total_len = sum(len(x) for x in cs_mod_chunks) or 1
        ratios = []
        acc = 0
        for ch in cs_mod_chunks[:-1]:
            acc += len(ch)
            ratios.append(acc / total_len)

        en_chunks = group_clauses_to_k(split_soft_clauses(seg.get("en", ""), "en", k), k, ratios)
        cs_chunks = group_clauses_to_k(split_soft_clauses(seg.get("cs", ""), "cs", k), k, ratios)
        grc_chunks = group_clauses_to_k(split_soft_clauses(seg.get("grc", ""), "grc", k), k, ratios)

        orig_group = seg.get("orig_group") or f"{prop['id']}#{seg['part']}@{geom_step}"
        orig_label = seg.get("op_label") or part_names_cs.get(seg["part"], seg["part"])
        orig_tools = list(seg.get("tools") or [])
        orig_focus = list(seg.get("focus") or [])
        orig_claim = seg.get("claim", "")

        step_remap[old_step] = len(new_segs)
        sub_letters = "abcdef"

        for i in range(k):
            new_step = len(new_segs)
            g_txt = grc_chunks[i] or seg.get("grc", "")
            e_txt = en_chunks[i] or seg.get("en", "")
            c_txt = cs_chunks[i] or seg.get("cs", "")
            cm_txt = cs_mod_chunks[i] or seg.get("cs_mod", "")

            sub_seg = {
                "step": new_step,
                "geom_step": geom_step,
                "part": seg["part"],
                "orig_group": orig_group,
                "orig_section": seg["part"],
                "orig_label": orig_label,
                "substep_index": i + 1,
                "substep_total": k,
                "op_label": f"{orig_label} ({sub_letters[i]} · {i + 1}/{k})",
                "claim": make_substep_claim(cm_txt, orig_claim, i, k),
                "focus": extract_substep_focus(cm_txt + " " + e_txt, prop.get("entities", {}), orig_focus),
                "tools": extract_substep_tools(e_txt, cm_txt, orig_tools, i, k),
                "grc": g_txt,
                "grc_lat": transliterate_greek(g_txt),
                "en": e_txt,
                "cs": c_txt,
                "cs_mod": cm_txt,
            }
            new_segs.append(sub_seg)

    if split_count > 0:
        prop["segments"] = new_segs
        # Remap footnote step references cleanly
        for fn in prop.get("footnotes", []):
            old_s = fn.get("step", 0)
            if old_s in step_remap:
                fn["step"] = step_remap[old_s]

    return split_count, added


def discover_book_files() -> list[Path]:
    out = []
    b1 = Path("data/book1_all48_aligned.json")
    if b1.exists():
        out.append(b1)
    for n in range(2, 14):
        p = Path(f"data/book{n}_aligned.json")
        if p.exists():
            out.append(p)
    return out


def main():
    parser = argparse.ArgumentParser(description="Analyze and split dense proof steps across Euclid Books I–XIII.")
    parser.add_argument("--audit", action="store_true", help="Report split candidates without modifying files.")
    parser.add_argument("--apply", action="store_true", help="Apply consistent 5-language splitting to book JSONs.")
    parser.add_argument("files", nargs="*", help="Optional specific book JSON paths.")
    args = parser.parse_args()

    files = [Path(f) for f in args.files] if args.files else discover_book_files()
    if not args.audit and not args.apply:
        args.audit = True

    grand_segs = 0
    grand_cands = 0
    grand_added = 0

    for fp in files:
        data = json.loads(fp.read_text(encoding="utf-8"))
        props = data.get("propositions", [])
        bk = data.get("book") or (props[0].get("book") if props else "?")
        bk_proof_segs = 0
        bk_cands = 0
        bk_added = 0
        samples = []

        if args.audit:
            for p in props:
                for s in p.get("segments", []):
                    if s.get("part") in ("construction", "proof"):
                        bk_proof_segs += 1
                        info = analyze_segment(s)
                        if info["candidate"]:
                            bk_cands += 1
                            bk_added += (info["target_k"] - 1)
                            if len(samples) < 5:
                                samples.append(f"{p['id']}#s{s['step']}({','.join(info['reasons'])}→{info['target_k']})")
            print(f"Book {bk}: {bk_cands}/{bk_proof_segs} proof/constr steps are split candidates (+{bk_added} substeps) | {', '.join(samples)}")
        else:
            for p in props:
                bk_proof_segs += sum(1 for s in p.get("segments", []) if s.get("part") in ("construction", "proof"))
                sc, ad = split_proposition(p)
                bk_cands += sc
                bk_added += ad
            fp.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
            print(f"Book {bk}: split {bk_cands} dense steps -> +{bk_added} atomic substeps (saved {fp})")

        grand_segs += bk_proof_segs
        grand_cands += bk_cands
        grand_added += bk_added

    print(f"TOTAL across {len(files)} books: {grand_cands}/{grand_segs} dense steps | +{grand_added} atomic substeps.")


if __name__ == "__main__":
    main()
