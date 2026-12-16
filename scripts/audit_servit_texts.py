"""
Comprehensive audit of Czech Servít 1907 (`cs`) texts across Books I–IV
(both foundations and all proposition segments).

Detects:
  1. OCR noise / stray characters / digits / footnote & signature leaks / hyphenation artifacts
  2. Duplicate or heavily overlapping `cs` segments within a proposition
  3. Severe length ratio anomalies vs `en` and `cs_mod` (empty, truncated, bloated/glued)
  4. Point-letter mismatches (uppercase sequences in `cs` absent from `en`/`cs_mod`)
  5. Suspicious/garbled Czech words (rare OCR-typo candidates)
"""
import json
import re
from collections import Counter
from pathlib import Path

BOOKS = [
    (1, Path("data/book1_all48_aligned.json")),
    (2, Path("data/book2_aligned.json")),
    (3, Path("data/book3_aligned.json")),
    (4, Path("data/book4_aligned.json")),
]

NOISE_PATTERNS = [
    ("stray_symbol", re.compile(r"[|~^_§£¥«»©®@#$\\{}[\]=+*%]")),
    ("digit_in_word", re.compile(r"[a-záčďéěíňóřšťúůýžA-ZÁČĎÉĚÍŇÓŘŠŤÚŮÝŽ]\d|\d[a-záčďéěíňóřšťúůýž]")),
    ("footnote_marker", re.compile(r"(?:^|\s)(?:\d{1,2}\)|\*+\)|%\))")),
    ("hyphen_break", re.compile(r"[a-záčďéěíňóřšťúůýž]-\s+[a-záčďéěíňóřšťúůýž]")),
    ("bad_punct", re.compile(r"\s[,.;:!?]|[,.;:!?]{2,}(?<!\.\.\.)")),
    ("latin_qed", re.compile(r"\bQ\.?\s*E\.?\s*[DF]\.?\b", re.I)),
    ("leaked_header", re.compile(r"\b(?:Věta\s+\d+|Úloha\s+\d+|Jiné\s+důkazy|Dodatek|Poznámka\s*:)", re.I)),
    ("double_space", re.compile(r"  +")),
    ("stray_quotes", re.compile(r"['`´¨ˇ°]")),
]

# Standard Czech uppercase words that are NOT geometric point labels
NON_POINT_UPPER = {
    "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII",
    "XIII", "XIV", "XV", "XVI", "XVII", "XVIII", "XIX", "XX", "XXI", "XXII",
    "XXIII", "XXIV", "XXV", "XXVI", "XXVII", "XXVIII", "XXIX", "XXX",
    "XXXI", "XXXII", "XXXIII", "XXXIV", "XXXV", "XXXVI", "XXXVII",
    "XXXVIII", "XXXIX", "XL", "XLI", "XLII", "XLIII", "XLIV", "XLV", "XLVI", "XLVII", "XLVIII",
    "A", "O", "U", "K", "S", "V", "Z",  # single-letter prepositions/conjunctions (checked separately)
}


def extract_point_tokens(text: str):
    """Extract 2-8 letter all-caps ASCII geometric labels (ignoring Roman numerals)."""
    if not text:
        return set()
    toks = set(re.findall(r"\b[A-Z]{2,8}\b", text))
    return {t for t in toks if t not in NON_POINT_UPPER}


def word_set(text: str):
    return set(re.findall(r"[a-záčďéěíňóřšťúůýž]{3,}", (text or "").lower()))


def main():
    issues = []
    word_counts = Counter()
    word_locs = {}
    total_found = 0
    total_props = 0
    total_segs = 0

    for bk_num, path in BOOKS:
        data = json.loads(path.read_text(encoding="utf-8"))

        # 1. Foundations
        found = data.get("foundations", {})
        for grp in ("definitions", "postulates", "common_notions"):
            for item in found.get(grp, []):
                total_found += 1
                fid = item["id"]
                cs = item.get("cs", "") or ""
                en = item.get("en", "") or ""
                if not cs.strip():
                    issues.append({"book": bk_num, "loc": fid, "type": "empty_cs", "detail": "Empty foundation cs"})
                    continue
                for name, pat in NOISE_PATTERNS:
                    m = pat.search(cs)
                    if m:
                        issues.append({
                            "book": bk_num, "loc": fid, "type": name,
                            "match": m.group(0), "cs": cs[:140]
                        })
                if len(en) > 30:
                    ratio = len(cs) / max(len(en), 1)
                    if ratio < 0.35 or ratio > 2.2:
                        issues.append({
                            "book": bk_num, "loc": fid, "type": "length_ratio",
                            "ratio": round(ratio, 2), "len_cs": len(cs), "len_en": len(en),
                            "cs": cs[:140], "en": en[:140]
                        })
                for w in re.findall(r"[A-Za-zÁČĎÉĚÍŇÓŘŠŤÚŮÝŽáčďéěíňóřšťúůýž]+", cs):
                    if not w.isupper():
                        wl = w.lower()
                        word_counts[wl] += 1
                        word_locs.setdefault(wl, []).append(fid)

        # 2. Propositions
        for prop in data.get("propositions", []):
            total_props += 1
            pid = prop["id"]
            segs = prop.get("segments", [])
            seen_cs = []

            # Check title_cs too
            tcs = prop.get("title_cs", "") or ""
            for name, pat in NOISE_PATTERNS:
                m = pat.search(tcs)
                if m:
                    issues.append({"book": bk_num, "loc": f"{pid}:title", "type": name, "match": m.group(0), "cs": tcs[:140]})

            for idx, seg in enumerate(segs):
                total_segs += 1
                step = seg.get("step", idx)
                loc = f"{pid}[step={step},part={seg.get('part','')}]"
                cs = seg.get("cs", "") or ""
                en = seg.get("en", "") or ""
                cs_mod = seg.get("cs_mod", "") or ""

                if not cs.strip():
                    issues.append({"book": bk_num, "loc": loc, "type": "empty_cs", "en": en[:120]})
                    continue

                # Noise patterns
                for name, pat in NOISE_PATTERNS:
                    m = pat.search(cs)
                    if m:
                        issues.append({
                            "book": bk_num, "loc": loc, "type": name,
                            "match": m.group(0), "cs": cs[:160]
                        })

                # Length ratio vs EN and CS_MOD
                if len(en) > 45:
                    r_en = len(cs) / len(en)
                    if r_en < 0.30 or r_en > 2.2:
                        issues.append({
                            "book": bk_num, "loc": loc, "type": "length_ratio_en",
                            "ratio": round(r_en, 2), "len_cs": len(cs), "len_en": len(en),
                            "cs": cs[:160], "en": en[:160]
                        })
                if len(cs_mod) > 45:
                    r_mod = len(cs) / len(cs_mod)
                    if r_mod < 0.30 or r_mod > 2.2:
                        issues.append({
                            "book": bk_num, "loc": loc, "type": "length_ratio_mod",
                            "ratio": round(r_mod, 2), "len_cs": len(cs), "len_mod": len(cs_mod),
                            "cs": cs[:160], "cs_mod": cs_mod[:160]
                        })

                # Duplicate / heavy overlap within proposition
                ws = word_set(cs)
                for prev_loc, prev_cs, prev_ws in seen_cs:
                    if cs.strip() == prev_cs.strip():
                        issues.append({
                            "book": bk_num, "loc": loc, "type": "exact_duplicate",
                            "other": prev_loc, "cs": cs[:140]
                        })
                    elif len(ws) >= 6 and len(prev_ws) >= 6:
                        ov = len(ws & prev_ws) / min(len(ws), len(prev_ws))
                        if ov >= 0.72:
                            issues.append({
                                "book": bk_num, "loc": loc, "type": "high_overlap",
                                "other": prev_loc, "overlap": round(ov, 2),
                                "cs": cs[:140], "other_cs": prev_cs[:140]
                            })
                seen_cs.append((loc, cs, ws))

                # Point-letter check (multi-letter uppercase tokens in cs not in en/cs_mod)
                cs_pts = extract_point_tokens(cs)
                ref_pts = extract_point_tokens(en) | extract_point_tokens(cs_mod)
                # Also allow reversed 2-letter segments (BA vs AB) or cyclic polygons
                ref_sorted = {"".join(sorted(t)) for t in ref_pts}
                ref_chars = set("".join(ref_pts)) | set(re.findall(r"\b[A-Z]\b", en + " " + cs_mod))
                for t in sorted(cs_pts):
                    if t not in ref_pts and "".join(sorted(t)) not in ref_sorted:
                        # Check if all letters exist in ref_chars
                        unknown_chars = [ch for ch in t if ch not in ref_chars]
                        if unknown_chars:
                            issues.append({
                                "book": bk_num, "loc": loc, "type": "unknown_point_label",
                                "token": t, "unknown_chars": unknown_chars,
                                "ref_pts": sorted(ref_pts), "cs": cs[:160]
                            })

                # Collect words
                for w in re.findall(r"[A-Za-zÁČĎÉĚÍŇÓŘŠŤÚŮÝŽáčďéěíňóřšťúůýž]+", cs):
                    if not w.isupper():
                        wl = w.lower()
                        word_counts[wl] += 1
                        word_locs.setdefault(wl, []).append(loc)

    # Summarize issues by type and book
    by_type = Counter(i["type"] for i in issues)
    by_book = Counter(i["book"] for i in issues)
    print(f"Audited {total_found} foundations, {total_props} propositions, {total_segs} segments.")
    print(f"Total flagged issues: {len(issues)}")
    print("By type:", dict(by_type))
    print("By book:", dict(by_book))

    # Suspicious OCR-like rare words (freq == 1 and unusual patterns)
    ocr_word_suspects = []
    for w, cnt in sorted(word_counts.items()):
        if cnt <= 2 and len(w) >= 3:
            # Check for unlikely Czech letter combos or OCR artifacts:
            # e.g. 'ii' not at start, 'rn' confusion, 'vv', 'lj', 'ňj', 'řj', 'čj', 'ťj', 'ďj',
            # 'q', 'w', 'x', mixed case, 4+ consonants in a row without r/l, etc.
            if (
                re.search(r"[qwx]", w)
                or re.search(r"([bcdfghjklmnpqrstvwxzčďňřšťž])\1\1", w)
                or re.search(r"[bcdfghkmnpqstvwxzčďňšťž]{5,}", w)
                or re.search(r"(?:^[aeiouyáéíóúůý]{3}|[áéěíóúůý]{2})", w)
                or re.search(r"[ě][bcdfghklmnpqstvwxzčďřšťž]*$|^ě", w)
                or re.search(r"(?:[cdlnrstz]ě|[bflmpvz]ě)", "")  # placeholder
            ):
                ocr_word_suspects.append((w, cnt, word_locs[w][:3]))

    # Also dump ALL frequency-1 words for inspection in report
    hapax = [(w, word_locs[w][0]) for w, c in sorted(word_counts.items()) if c == 1 and len(w) >= 3]
    print(f"Unique lowercase words: {len(word_counts)}, hapax (freq=1): {len(hapax)}, heuristic OCR suspects: {len(ocr_word_suspects)}")

    report = {
        "summary": {
            "foundations": total_found,
            "propositions": total_props,
            "segments": total_segs,
            "total_issues": len(issues),
            "by_type": dict(by_type),
            "by_book": dict(by_book),
        },
        "issues": issues,
        "ocr_word_suspects": ocr_word_suspects,
        "hapax_words": hapax,
    }
    Path("data/servit_audit_report.json").write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding="utf-8")
    print("Saved detailed report -> data/servit_audit_report.json")

    # Concise per-book per-proposition summary of actionable issues
    print("\n=== ACTIONABLE SERVIT ISSUES BY BOOK & PROPOSITION ===")
    for bk_num, path in BOOKS:
        d = json.loads(path.read_text(encoding="utf-8"))
        bad = []
        for p in d["propositions"]:
            perrs = []
            for s in p["segments"]:
                cs = s.get("cs", "") or ""
                en = s.get("en", "") or ""
                e = []
                if len(cs.strip()) < 10:
                    e.append("TOO_SHORT")
                if re.search(r"[~^_§£¥«»©®@#$\\{}*%]", cs):
                    e.append("BAD_SYM:" + "".join(sorted(set(re.findall(r"[~^_§£¥«»©®@#$\\{}*%]", cs)))))
                if re.search(r"(?<!\|)\|(?!\|)", cs):
                    e.append("SINGLE_PIPE")
                if re.search(r"[a-záčďéěíňóřšťúůýžA-ZÁČĎÉĚÍŇÓŘŠŤÚŮÝŽ]\d|\d[a-záčďéěíňóřšťúůýž]", cs):
                    e.append("DIGIT_IN_WORD")
                if re.search(r"(?:^|\s)(?:\d{1,2}\)|\*+\)|%\))", cs):
                    e.append("FOOTNOTE_OR_SPLIT")
                if re.search(r"[a-záčďéěíňóřšťúůýž]-\s+[a-záčďéěíňóřšťúůýž]", cs):
                    e.append("HYPHEN")
                if re.search(r"==|>>|\+\+|\+-|-\+|;;|,,|!\s|\s[;:.]|(?<![A-Z])\?(?=\s|\.|,)|'\S", cs):
                    e.append("BAD_PUNCT")
                if re.search(r"[\"“”`´¨ˇ°]", cs):
                    e.append("QUOTE")
                if re.search(r"\b(?:xui|xvr|xviit|xxm|xxrv|xxvir|xxvr|xxxrv|xxxvn|xxxvr|xxyviir|xv1|x1|xx11|m1|AX|A4|48|72|FF|ZE)\b", cs):
                    e.append("OCR_GARBLE")
                if len(en) > 50 and len(cs) < len(en) * 0.28 and "— —" not in cs:
                    e.append(f"SHORT({len(cs)}/{len(en)})")
                if len(en) > 50 and len(cs) > len(en) * 2.4:
                    e.append(f"LONG({len(cs)}/{len(en)})")
                if e:
                    perrs.append(f"s{s['step']}({','.join(e)})")
            if perrs:
                bad.append((p["id"], perrs))
        print(f"Book {bk_num}: {len(bad)}/{len(d['propositions'])} props")
        for pid, perrs in bad:
            print(f"  {pid}: {' ; '.join(perrs)}")


if __name__ == "__main__":
    main()
