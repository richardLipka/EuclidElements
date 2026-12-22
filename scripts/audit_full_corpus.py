"""Comprehensive audit of all 13 books of Euclid's Elements:
1. Corpus completeness, empty fields, undefined/null, duplicates.
2. Servit 1907 positioning & boundary alignment (prop-level & step-level).
3. Long proof decomposition (segment counts, char lengths, sentence counts, tool counts).
"""
import json
import os
import re
from collections import defaultdict, Counter

DATA_DIR = os.path.join(os.path.dirname(__file__), "..", "data")

STRAY_HEADER_RE = re.compile(
    r"(?:^|\n|\s)(?:Věta|Úloha|Pravídko|Výměr|Kniha)\s+[IVXLC]+\.?|(?:\b\d+\.\s*(?:Věta|Úloha))",
    re.UNICODE,
)
# Also detect inline Servit proposition markers like "XIV." or "12." at start/middle
SERVIT_PROP_NUM_RE = re.compile(r"(?:^|\n)\s*(?:[IVXLC]{1,7}|[0-9]{1,3})\.\s+[A-ZÁČĎÉĚÍŇÓŘŠŤÚŮÝŽ]")
PROOF_STARTER_RE = re.compile(
    r"^\s*(?:Tedy|Nebot|Neboť|Poněvadž|A poněvadž|Důkaz|Č\.\s*b\.\s*[dp]|Což\s+bylo|A\s+tedy|Proto|Z\s+toho)",
    re.IGNORECASE,
)
QED_CS_RE = re.compile(r"(?:č\.\s*b\.\s*[dp]\.?|což\s+bylo\s+(?:dokázati|dokázat|sestrojiti|vykonati|učiniti))", re.IGNORECASE)
SENTENCE_SPLIT_RE = re.compile(r"[.!?]+(?:\s+|$)")


def get_text(seg, lang):
    if lang == "cs_1907":
        lang = "cs"
    v = seg.get(lang)
    if v is not None:
        return str(v)
    t = seg.get("text") or {}
    if isinstance(t, dict):
        v = t.get(lang)
        if v is not None:
            return str(v)
    return ""


def extract_labels(s):
    """Extract uppercase geometric point/magnitude labels (1-4 Latin letters, excluding Roman numerals & common words)."""
    if not s:
        return set()
    # Match standalone uppercase tokens
    toks = re.findall(r"\b([A-Z]{1,4})\b", s)
    stop = {"I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII",
            "Q", "E", "D", "F", "QED", "QEF", "A", "O", "U", "K", "S", "Z", "NA", "DO", "JE", "SE", "TO", "BY", "VE", "ZE", "KE", "PO", "OD", "OR", "IN", "OF", "IF", "IS", "BE", "AS", "AT", "SO", "NO", "TO", "BY", "ON", "AN", "IT"}
    return {t for t in toks if t not in stop and len(t) >= 2}


def main():
    summary = {
        "books": {},
        "servit_issues": [],
        "long_proof_candidates": [],
        "long_step_candidates": [],
        "structural_issues": [],
    }

    total_props = 0
    total_defs = 0
    total_segs = 0

    for b in range(1, 14):
        fname = "book1_all48_aligned.json" if b == 1 else f"book{b}_aligned.json"
        path = os.path.join(DATA_DIR, fname)
        with open(path, "r", encoding="utf-8") as f:
            data = json.load(f)

        props = data.get("propositions", [])
        founds = data.get("foundations") or []
        if isinstance(founds, dict):
            defs = (founds.get("definitions") or []) + (founds.get("postulates") or []) + (founds.get("common_notions") or [])
        else:
            defs = list(founds) + list(data.get("definitions") or [])
        total_props += len(props)
        total_defs += len(defs)

        b_segs = 0
        b_empty_cs1907_props = 0
        b_empty_cs1907_segs = 0
        b_dup_cs1907_segs = 0
        b_ratio_outliers = 0
        b_long_props = 0
        b_long_steps = 0
        b_stray_headers = 0
        b_proof_starter_enunc = 0
        b_low_label_overlap = 0

        prev_prop_cs_head = None

        for p in props:
            pid = p.get("id", "?")
            segs = p.get("segments", [])
            b_segs += len(segs)
            total_segs += len(segs)

            en_all = " ".join(get_text(s, "en") for s in segs).strip()
            cs_all = " ".join(get_text(s, "cs_1907") for s in segs).strip()
            mod_all = " ".join(get_text(s, "cs_mod") for s in segs).strip()
            grc_all = " ".join(get_text(s, "grc") for s in segs).strip()

            # Check for undefined / null / missing languages
            for lang_name, txt in [("grc", grc_all), ("en", en_all), ("cs_mod", mod_all)]:
                if not txt:
                    summary["structural_issues"].append({
                        "book": b, "id": pid, "type": f"empty_{lang_name}"
                    })
                if "undefined" in txt.lower():
                    summary["structural_issues"].append({
                        "book": b, "id": pid, "type": f"contains_undefined_{lang_name}"
                    })
            if "undefined" in cs_all.lower():
                summary["structural_issues"].append({
                    "book": b, "id": pid, "type": "contains_undefined_cs_1907"
                })

            # Servit empty check
            if not cs_all or len(cs_all) < 15:
                b_empty_cs1907_props += 1
                summary["servit_issues"].append({
                    "book": b, "id": pid, "severity": "HIGH",
                    "type": "empty_or_tiny_cs1907",
                    "en_len": len(en_all), "cs_len": len(cs_all),
                    "cs_sample": cs_all[:120],
                })
                continue

            # Duplicate consecutive proposition cs_1907 check
            cs_head = cs_all[:100]
            if prev_prop_cs_head and cs_head == prev_prop_cs_head:
                summary["servit_issues"].append({
                    "book": b, "id": pid, "severity": "HIGH",
                    "type": "duplicate_prev_prop_cs1907",
                    "cs_sample": cs_head,
                })
            prev_prop_cs_head = cs_head

            # Check length ratio cs_1907 / en at prop level
            ratio = len(cs_all) / max(len(en_all), 1)
            if ratio < 0.35 or ratio > 1.85:
                b_ratio_outliers += 1
                summary["servit_issues"].append({
                    "book": b, "id": pid, "severity": "HIGH" if (ratio < 0.25 or ratio > 2.3) else "MEDIUM",
                    "type": "prop_length_ratio_outlier",
                    "ratio": round(ratio, 2),
                    "en_len": len(en_all), "cs_len": len(cs_all),
                    "en_head": en_all[:100],
                    "cs_head": cs_all[:100],
                })

            # Check first segment enunciation looks like enunciation, not mid-proof
            if segs:
                s0_cs = get_text(segs[0], "cs_1907").strip()
                s0_en = get_text(segs[0], "en").strip()
                if s0_cs and PROOF_STARTER_RE.match(s0_cs) and not re.match(r"^\s*(?:Therefore|For|Since|Thus)", s0_en, re.I):
                    b_proof_starter_enunc += 1
                    summary["servit_issues"].append({
                        "book": b, "id": pid, "severity": "HIGH",
                        "type": "enunciation_starts_like_proof",
                        "cs_head": s0_cs[:140],
                        "en_head": s0_en[:140],
                    })

            # Check stray proposition headers inside cs_1907 (excluding very beginning char 0..35)
            for idx, s in enumerate(segs):
                scs = get_text(s, "cs_1907").strip()
                if not scs:
                    continue
                check_slice = scs[35:] if idx == 0 else scs
                m = STRAY_HEADER_RE.search(check_slice)
                if m:
                    # Filter out legitimate references like "dle věty V." or "výměru IV."
                    ctx_start = max(0, m.start() - 25)
                    ctx = check_slice[ctx_start:m.end() + 40]
                    if not re.search(r"(?:dle|podle|podlé|z|ve|v|k|o|viz|vizte|srov|jak|že|předchozí)\s+$", check_slice[ctx_start:m.start()], re.I):
                        b_stray_headers += 1
                        summary["servit_issues"].append({
                            "book": b, "id": pid, "seg_idx": idx, "severity": "MEDIUM",
                            "type": "possible_stray_header",
                            "match": m.group(0),
                            "context": ctx.replace("\n", " "),
                        })

            # Check geometric label overlap between EN and CS-1907
            en_labs = extract_labels(en_all)
            cs_labs = extract_labels(cs_all)
            if len(en_labs) >= 4 and len(cs_labs) >= 4:
                overlap = len(en_labs & cs_labs) / max(min(len(en_labs), len(cs_labs)), 1)
                if overlap < 0.25:
                    b_low_label_overlap += 1
                    summary["servit_issues"].append({
                        "book": b, "id": pid, "severity": "MEDIUM",
                        "type": "low_label_overlap",
                        "overlap": round(overlap, 2),
                        "en_labs": sorted(list(en_labs))[:10],
                        "cs_labs": sorted(list(cs_labs))[:10],
                        "en_head": en_all[:90],
                        "cs_head": cs_all[:90],
                    })

            # Segment-level Servit checks: empty segs, duplicate segs within prop
            seen_seg_cs = {}
            non_empty_cs_segs = 0
            for idx, s in enumerate(segs):
                scs = get_text(s, "cs_1907").strip()
                sen = get_text(s, "en").strip()
                if not scs and len(sen) > 25:
                    b_empty_cs1907_segs += 1
                else:
                    non_empty_cs_segs += 1
                if len(scs) > 40:
                    key = re.sub(r"\s+", " ", scs)
                    if key in seen_seg_cs:
                        b_dup_cs1907_segs += 1
                        summary["servit_issues"].append({
                            "book": b, "id": pid, "seg_idx": idx, "dup_of": seen_seg_cs[key],
                            "severity": "HIGH",
                            "type": "duplicate_seg_cs1907_in_prop",
                            "cs_sample": scs[:120],
                        })
                    else:
                        seen_seg_cs[key] = idx

            # Check if all cs_1907 was dumped into 1-2 segments while prop has >= 6 segments
            if len(segs) >= 6 and non_empty_cs_segs <= 2:
                summary["servit_issues"].append({
                    "book": b, "id": pid, "severity": "HIGH",
                    "type": "cs1907_collapsed_into_few_segs",
                    "total_segs": len(segs),
                    "non_empty_cs_segs": non_empty_cs_segs,
                })

            # Long proof decomposition audit
            # 1) Whole proposition has long EN text but very few segments
            if len(en_all) > 1400 and len(segs) <= 4:
                b_long_props += 1
                summary["long_proof_candidates"].append({
                    "book": b, "id": pid,
                    "segs": len(segs),
                    "en_len": len(en_all),
                    "cs_len": len(cs_all),
                })

            # 2) Individual segment is very long or has many sentences or many tools
            for idx, s in enumerate(segs):
                sen = get_text(s, "en").strip()
                scs = get_text(s, "cs_1907").strip()
                smod = get_text(s, "cs_mod").strip()
                sec = s.get("section") or s.get("role") or ""
                en_sents = [x for x in SENTENCE_SPLIT_RE.split(sen) if len(x.strip()) > 12]
                tools = s.get("tools") or []
                if len(sen) > 800 or len(en_sents) >= 6 or len(tools) >= 3:
                    b_long_steps += 1
                    summary["long_step_candidates"].append({
                        "book": b, "id": pid, "seg_idx": idx,
                        "section": sec,
                        "en_len": len(sen),
                        "en_sents": len(en_sents),
                        "cs_len": len(scs),
                        "mod_len": len(smod),
                        "tools_count": len(tools),
                        "en_head": sen[:110],
                    })

        # Also check definitions/foundations cs (Servit 1907)
        def_empty_cs = 0
        for d in defs:
            did = d.get("id", "?")
            dcs = d.get("cs") or d.get("cs_1907") or ""
            if not str(dcs).strip():
                def_empty_cs += 1
                summary["servit_issues"].append({
                    "book": b, "id": did, "severity": "MEDIUM",
                    "type": "empty_def_cs1907",
                })

        summary["books"][b] = {
            "props": len(props),
            "defs": len(defs),
            "segs": b_segs,
            "avg_segs_per_prop": round(b_segs / max(len(props), 1), 2),
            "empty_cs1907_props": b_empty_cs1907_props,
            "empty_cs1907_segs": b_empty_cs1907_segs,
            "dup_cs1907_segs": b_dup_cs1907_segs,
            "ratio_outliers": b_ratio_outliers,
            "proof_starter_enunc": b_proof_starter_enunc,
            "stray_headers": b_stray_headers,
            "low_label_overlap": b_low_label_overlap,
            "def_empty_cs": def_empty_cs,
            "long_props_few_segs": b_long_props,
            "long_steps": b_long_steps,
        }

    # Print readable table
    print(f"=== FULL CORPUS AUDIT: 13 BOOKS | {total_props} PROPS | {total_defs} DEFS | {total_segs} SEGS ===\n")
    hdr = f"{'Bk':>2} {'Props':>5} {'Defs':>4} {'Segs':>5} {'Avg':>5} | {'EmpP':>4} {'EmpS':>4} {'DupS':>4} {'Rat':>3} {'Prf0':>4} {'Hdr':>3} {'Lab':>3} | {'LngP':>4} {'LngS':>4}"
    print(hdr)
    print("-" * len(hdr))
    for b in range(1, 14):
        m = summary["books"][b]
        print(
            f"{b:>2} {m['props']:>5} {m['defs']:>4} {m['segs']:>5} {m['avg_segs_per_prop']:>5.1f} | "
            f"{m['empty_cs1907_props']:>4} {m['empty_cs1907_segs']:>4} {m['dup_cs1907_segs']:>4} "
            f"{m['ratio_outliers']:>3} {m['proof_starter_enunc']:>4} {m['stray_headers']:>3} {m['low_label_overlap']:>3} | "
            f"{m['long_props_few_segs']:>4} {m['long_steps']:>4}"
        )

    print(f"\nStructural issues: {len(summary['structural_issues'])}")
    print(f"Total Servit issues flagged: {len(summary['servit_issues'])}")
    c_sev = Counter((x["severity"], x["type"]) for x in summary["servit_issues"])
    for (sev, typ), cnt in sorted(c_sev.items()):
        print(f"  [{sev}] {typ}: {cnt}")

    print(f"\nLong prop candidates (EN > 1400 & segs <= 4): {len(summary['long_proof_candidates'])}")
    print(f"Long step candidates (EN > 800 or >= 6 sents or >= 3 tools): {len(summary['long_step_candidates'])}")
    by_bk = Counter(x["book"] for x in summary["long_step_candidates"])
    print("  Long steps by book:", dict(sorted(by_bk.items())))

    out_path = os.path.join(DATA_DIR, "full_corpus_audit.json")
    with open(out_path, "w", encoding="utf-8") as f:
        json.dump(summary, f, ensure_ascii=False, indent=2)
    print(f"\nSaved full report to {out_path}")


if __name__ == "__main__":
    main()
