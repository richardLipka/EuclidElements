"""
Generalized Perseus XML extractor for any Book of Euclid's Elements (GRC Heiberg + EN Heath).
Lessons incorporated from Book I:
  - Auto-detects all proposition numbers in the target book.
  - Detects missing/merged proposition numbers (like I.30 merged into I.29 in perseus-grc2.xml).
  - Strips inline <note> tags cleanly while preserving surrounding text.
  - Optionally extracts Definitions (def) alongside Propositions (prop).

Usage:
  python scripts/extract_perseus.py --book 2 --out data/book2_grc_eng.json
"""
import argparse
import json
import os
import re
from lxml import etree

NS = {"tei": "http://www.tei-c.org/ns/1.0"}


def clean_p_elem(p):
    """Extract readable text from a <p> element, removing inline <note> elements."""
    p_copy = etree.fromstring(etree.tostring(p))
    for note in p_copy.xpath(".//tei:note", namespaces=NS):
        parent = note.getparent()
        if note.tail:
            prev = note.getprevious()
            if prev is not None:
                prev.tail = (prev.tail or "") + note.tail
            else:
                parent.text = (parent.text or "") + note.tail
        parent.remove(note)
    return re.sub(r"\s+", " ", "".join(p_copy.itertext())).strip()


def extract_book(xml_path: str, book_num: int):
    tree = etree.parse(xml_path)
    root = tree.getroot()
    books = root.xpath(f'//tei:div[@subtype="book" and @n="{book_num}"]', namespaces=NS)
    if not books:
        raise ValueError(f"Book {book_num} not found in {xml_path}")
    book = books[0]
    types = book.xpath('./tei:div[@subtype="type"]/@n', namespaces=NS)
    print(f"{xml_path}: Book {book_num} subtypes = {types}")

    def extract_typed_group(subtype_n):
        items = {}
        grp = book.xpath(f'./tei:div[@subtype="type" and @n="{subtype_n}"]', namespaces=NS)
        if grp:
            for d in grp[0].xpath("./tei:div", namespaces=NS):
                dn = d.get("n")
                paras = [clean_p_elem(p) for p in d.xpath(".//tei:p", namespaces=NS)]
                paras = [p for p in paras if p]
                if dn and paras:
                    items[str(dn)] = {"number": int(dn) if dn.isdigit() else dn, "paragraphs": paras}
        return items

    defs = extract_typed_group("def")
    if not defs:
        # Book X has 3 sets of definitions: def1/def2/def3 (GRC) or def_1/def_2/def_3 (ENG)
        seq = 1
        for set_idx in (1, 2, 3):
            grp_items = extract_typed_group(f"def{set_idx}") or extract_typed_group(f"def_{set_idx}")
            for k in sorted(grp_items.keys(), key=lambda x: int(x) if str(x).isdigit() else 999):
                it = grp_items[k]
                defs[str(seq)] = {
                    "number": seq,
                    "def_set": set_idx,
                    "set_number": it["number"],
                    "paragraphs": it["paragraphs"],
                }
                seq += 1
    posts = extract_typed_group("post")
    cns = extract_typed_group("comm_not") or extract_typed_group("cn")

    # Collect propositions (including Book X split prop1/prop2/prop3 or prop_1/prop_2/prop_3)
    prop_nodes = book.xpath('.//tei:div[@subtype="prop"]', namespaces=NS)
    if not prop_nodes:
        prop_divs = book.xpath('./tei:div[@subtype="type" and (@n="prop" or starts-with(@n, "prop"))]', namespaces=NS)
        for pdiv in prop_divs:
            prop_nodes.extend(pdiv.xpath("./tei:div", namespaces=NS))

    props = {}
    for node in prop_nodes:
        n_str = node.get("n")
        if not n_str or not n_str.isdigit():
            continue
        n = int(n_str)
        head_nodes = node.xpath("./tei:head", namespaces=NS)
        head = re.sub(r"\s+", " ", "".join(head_nodes[0].itertext())).strip() if head_nodes else f"Prop {n}"
        paragraphs = [clean_p_elem(p) for p in node.xpath("./tei:p", namespaces=NS)]
        paragraphs = [p for p in paragraphs if p]
        if not paragraphs:
            paragraphs = [clean_p_elem(p) for p in node.xpath(".//tei:p", namespaces=NS)]
            paragraphs = [p for p in paragraphs if p]
        props[str(n)] = {
            "number": n,
            "head": head,
            "paragraphs": paragraphs,
        }

    # Auto-repair merged propositions in Perseus XML (e.g., I.30 merged into I.29, II.7 merged into II.6)
    if props:
        max_n = max(int(k) for k in props)
        for i in range(2, max_n + 1):
            if str(i) not in props and str(i - 1) in props:
                prev_paras = props[str(i - 1)]["paragraphs"]
                split_idx = None
                for idx, p in enumerate(prev_paras[:-1]):
                    if re.search(r"(?:ὅπερ ἔδει (?:δεῖξαι|ποιῆσαι)\.?|Q\.\s*E\.\s*[DF]\.?)$", p.strip()):
                        split_idx = idx + 1
                        break
                if split_idx is not None:
                    props[str(i - 1)]["paragraphs"] = prev_paras[:split_idx]
                    props[str(i)] = {
                        "number": i,
                        "head": f"Prop {i} (auto-split from {i - 1})",
                        "paragraphs": prev_paras[split_idx:],
                    }
                    print(f"AUTO-REPAIRED ({xml_path}): Split merged Prop {book_num}.{i} out of {book_num}.{i - 1} at para {split_idx}!")

        # Auto-repair premature Perseus XML <div2> split (e.g., Greek XIII.4 proof placed inside XIII.5)
        for i in range(1, max_n):
            p_cur = props.get(str(i), {}).get("paragraphs", [])
            p_nxt = props.get(str(i + 1), {}).get("paragraphs", [])
            if len(p_cur) == 1 and len(p_nxt) >= 3 and not re.search(r"ὅπερ ἔδει|Q\.\s*E\.\s*[DF]", p_cur[0]):
                for idx, p in enumerate(p_nxt[:-1]):
                    if re.search(r"(?:ὅπερ ἔδει (?:δεῖξαι|ποιῆσαι)\.?|καταγεγράφθω τὸ σχῆμα\.[\s\S]*τριπλάσι)", p.strip()):
                        props[str(i)]["paragraphs"] = p_cur + p_nxt[:idx + 1]
                        props[str(i + 1)]["paragraphs"] = p_nxt[idx + 1:]
                        print(f"AUTO-REPAIRED ({xml_path}): Moved leaked proof paras 0..{idx} from {book_num}.{i + 1} back to {book_num}.{i}!")
                        break

        missing = [i for i in range(1, max_n + 1) if str(i) not in props]
        if missing:
            print(f"WARNING ({xml_path}): Missing proposition numbers in Book {book_num}: {missing}")

    return {"definitions": defs, "postulates": posts, "common_notions": cns, "propositions": props}


def main():
    parser = argparse.ArgumentParser(description="Extract a Book of Euclid's Elements from Perseus GRC & EN XML.")
    parser.add_argument("--book", type=int, default=2, help="Book number (1-13)")
    parser.add_argument("--grc", default="sources/perseus-grc2.xml", help="Greek XML path")
    parser.add_argument("--eng", default="sources/perseus-eng2.xml", help="English XML path")
    parser.add_argument("--out", default=None, help="Output JSON path (default data/book{N}_grc_eng.json)")
    args = parser.parse_args()

    out_path = args.out or f"data/book{args.book}_grc_eng.json"
    os.makedirs(os.path.dirname(out_path) or ".", exist_ok=True)

    grc_data = extract_book(args.grc, args.book)
    eng_data = extract_book(args.eng, args.book)

    out = {
        "book": args.book,
        "grc_definitions": grc_data["definitions"],
        "eng_definitions": eng_data["definitions"],
        "grc_postulates": grc_data["postulates"],
        "eng_postulates": eng_data["postulates"],
        "grc_common_notions": grc_data["common_notions"],
        "eng_common_notions": eng_data["common_notions"],
        "grc": grc_data["propositions"],
        "eng": eng_data["propositions"],
    }
    with open(out_path, "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, indent=2)

    all_nums = sorted({int(k) for k in grc_data["propositions"]} | {int(k) for k in eng_data["propositions"]})
    print(
        f"Saved {out_path} ({len(all_nums)} props, "
        f"{len(eng_data['definitions'])} defs, {len(eng_data['postulates'])} posts, {len(eng_data['common_notions'])} CNs)"
    )
    for n in all_nums:
        k = str(n)
        gp = grc_data["propositions"].get(k, {}).get("paragraphs", [])
        ep = eng_data["propositions"].get(k, {}).get("paragraphs", [])
        print(f"  Prop {args.book}.{n:2d}: grc={len(gp)} paras ({sum(len(p) for p in gp):4d} chars) | eng={len(ep)} paras ({sum(len(p) for p in ep):4d} chars)")


if __name__ == "__main__":
    main()
