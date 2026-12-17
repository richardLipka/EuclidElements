"""
Syncs explicit proposition & foundation (Definition / Postulate / Common Notion)
citations from segment texts (EN Perseus brackets, CS-MOD, CS-1907) into each
proposition's `dependencies.explicit` list across all aligned books (I-XIII).

Idempotent: preserves existing entries (including descriptive notes) and appends
any referenced valid proposition/foundation ID that is not yet represented.
"""
import glob
import json
import os
import re

ROMAN_TO_INT = {
    "I": 1, "II": 2, "III": 3, "IV": 4, "V": 5, "VI": 6, "VII": 7,
    "VIII": 8, "IX": 9, "X": 10, "XI": 11, "XII": 12, "XIII": 13,
}
INT_TO_ROMAN = {v: k for k, v in ROMAN_TO_INT.items()}
BOOK_ROM_RE = r"(?:XIII|XII|XI|IX|VIII|VII|VI|IV|III|II|X|V|I)"


def collect_valid_ids(book_paths):
    valid_props = set()
    valid_founds = {}  # (book_rom, kind, num) -> canonical id in JSON
    for bp in book_paths:
        d = json.load(open(bp, encoding="utf-8"))
        bk_num = d.get("book") or d.get("meta", {}).get("book")
        if not bk_num and d.get("propositions"):
            bk_num = ROMAN_TO_INT.get(d["propositions"][0]["id"].split(".")[0], 1)
        bk_rom = INT_TO_ROMAN.get(bk_num, "I")
        for p in d.get("propositions", []):
            valid_props.add(p["id"])
        f = d.get("foundations", {})
        for grp, kind in (("definitions", "Def"), ("postulates", "Post"), ("common_notions", "C.N")):
            for it in f.get(grp, []):
                valid_founds[(bk_rom, kind, int(it["number"]))] = it["id"]
    return valid_props, valid_founds


def extract_refs(text, cur_bk_rom, valid_props, valid_founds, self_id):
    found = []
    seen = set()
    if not text:
        return found

    def add_id(cid):
        if cid and cid != self_id and cid not in seen:
            seen.add(cid)
            found.append(cid)

    # 1. Foundation refs: VII.Def.20, Def.VII.20, [VII. Def. 20], Def. 15, Post. 1, I.Post.5, C.N. 2, VII. vým. 8
    pat_found = re.compile(
        rf"\b(?:({BOOK_ROM_RE})\.\s*)?(Post|C\.\s*N|Def|vým)\.?\s*(?:({BOOK_ROM_RE})\.\s*)?(\d{{1,2}})\b",
        re.I,
    )
    for m in pat_found.finditer(text):
        bk1, kind_raw, bk2, num_s = m.group(1), m.group(2), m.group(3), m.group(4)
        kl = kind_raw.replace(" ", "").lower()
        kind = "Post" if kl.startswith("post") else ("C.N" if kl.startswith("c.") else "Def")
        num = int(num_s)
        explicit_bk = (bk1 or bk2 or "").upper()
        if explicit_bk:
            cid = valid_founds.get((explicit_bk, kind, num))
        else:
            # Prefer current book for Def if present, else Book I
            cid = valid_founds.get((cur_bk_rom, kind, num)) if kind == "Def" else None
            if not cid:
                cid = valid_founds.get(("I", kind, num))
        if cid:
            add_id(cid)

    # 2. Proposition refs: I.46, VII. 14, IX.35, X.115 (avoid matching before Def/Post/C.N/vým)
    pat_prop = re.compile(
        rf"\b({BOOK_ROM_RE})\.\s*(\d{{1,3}})\b(?!\s*(?:Def|Post|C\.\s*N|vým))",
    )
    for m in pat_prop.finditer(text):
        cid = f"{m.group(1)}.{int(m.group(2))}"
        if cid in valid_props:
            add_id(cid)

    return found


def main():
    book_paths = []
    if os.path.exists("data/book1_all48_aligned.json"):
        book_paths.append("data/book1_all48_aligned.json")
    for n in range(2, 14):
        p = f"data/book{n}_aligned.json"
        if os.path.exists(p):
            book_paths.append(p)

    valid_props, valid_founds = collect_valid_ids(book_paths)
    total_added = 0
    total_props_updated = 0

    for bp in book_paths:
        d = json.load(open(bp, encoding="utf-8"))
        bk_num = d.get("book") or d.get("meta", {}).get("book")
        if not bk_num and d.get("propositions"):
            bk_num = ROMAN_TO_INT.get(d["propositions"][0]["id"].split(".")[0], 1)
        bk_rom = INT_TO_ROMAN.get(bk_num, "I")
        book_added = 0

        for p in d.get("propositions", []):
            pid = p["id"]
            deps = p.setdefault("dependencies", {"explicit": [], "hidden_or_axiomatic": []})
            exp_list = deps.setdefault("explicit", [])

            # Collect already-represented canonical IDs in explicit list
            existing_ids = set(extract_refs(" ; ".join(exp_list), bk_rom, valid_props, valid_founds, pid))

            # Collect all citations from EN, CS-MOD, CS-1907 segments
            seg_text = "\n".join(
                f"{s.get('en', '')}\n{s.get('cs_mod', '')}\n{s.get('cs', '')}"
                for s in p.get("segments", [])
            )
            cited_ids = extract_refs(seg_text, bk_rom, valid_props, valid_founds, pid)

            added_here = [cid for cid in cited_ids if cid not in existing_ids]
            if added_here:
                exp_list.extend(added_here)
                book_added += len(added_here)
                total_added += len(added_here)
                total_props_updated += 1

        if book_added:
            with open(bp, "w", encoding="utf-8") as f:
                json.dump(d, f, ensure_ascii=False, indent=2)
            print(f"Updated {bp}: +{book_added} explicit references")
        else:
            print(f"OK      {bp}: already complete")

    print(f"TOTAL: +{total_added} explicit references synced across {total_props_updated} propositions.")


if __name__ == "__main__":
    main()
