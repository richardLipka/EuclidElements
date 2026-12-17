"""
Builds the modular, 100% offline-ready multi-book web application in `web/`:
  - web/books_bundle.js    (all aligned books + foundations + svgPreviews + dependency DAG)
  - web/builders_bundle.js (all interactive geometry builders for Book I & Book II)
  - Reports long-proof atomic decomposition coverage across all included books.

Works directly via file:///web/index.html with zero CORS issues or server required.
"""
import json
import os
import re

os.makedirs("web", exist_ok=True)


def _int_to_roman(n):
    vals = [(100, "C"), (90, "XC"), (50, "L"), (40, "XL"), (10, "X"), (9, "IX"), (5, "V"), (4, "IV"), (1, "I")]
    v, out = int(n), ""
    for num, sym in vals:
        while v >= num:
            out += sym
            v -= num
    return out


def clean_book(data, book_num):
    out = {
        "book": book_num,
        "meta": data.get("meta", {}),
        "foundations": data.get("foundations", {"definitions": [], "postulates": [], "common_notions": []}),
        "propositions": [],
    }
    for p in data.get("propositions", []):
        wp = {k: v for k, v in p.items() if k != "raw_servit_refined"}
        wp["book"] = wp.get("book") or book_num
        if not wp.get("roman") and wp.get("number"):
            wp["roman"] = _int_to_roman(wp["number"])
        fns = []
        for fn in wp.get("footnotes", []):
            fn_copy = dict(fn)
            if not fn_copy.get("source"):
                anc = (fn_copy.get("anchor") or "").strip()
                cat = (fn_copy.get("category") or "").strip()
                if anc and cat:
                    fn_copy["source"] = f"{cat.capitalize()} · {anc}"
                elif anc:
                    fn_copy["source"] = anc[0].upper() + anc[1:]
                elif cat:
                    fn_copy["source"] = cat.capitalize()
                else:
                    fn_copy["source"] = "Poznámka"
            fns.append(fn_copy)
        wp["footnotes"] = fns
        wp["segments"] = [
            {k: v for k, v in s.items() if k not in ("cs_mod_gemma", "cs_mod_note_gemma")}
            for s in p.get("segments", [])
        ]
        out["propositions"].append(wp)
    return out


def discover_book_files():
    found = []
    if os.path.exists("data/book1_all48_aligned.json"):
        found.append((1, "data/book1_all48_aligned.json"))
    for n in range(2, 14):
        p = f"data/book{n}_aligned.json"
        if os.path.exists(p):
            found.append((n, p))
    return found


def build_books_bundle():
    books = {}
    for num, path in discover_book_files():
        with open(path, "r", encoding="utf-8") as f:
            books[str(num)] = clean_book(json.load(f), num)

    svg_previews = {}
    if os.path.exists("data/svg_previews.json"):
        with open("data/svg_previews.json", "r", encoding="utf-8") as f:
            svg_previews = json.load(f)

    dag = {}
    if os.path.exists("data/dependency_graph.json"):
        with open("data/dependency_graph.json", "r", encoding="utf-8") as f:
            dag = json.load(f)

    bundle = {
        "books": books,
        "svgPreviews": svg_previews,
        "dag": dag,
    }
    out_path = "web/books_bundle.js"
    with open(out_path, "w", encoding="utf-8") as f:
        f.write("window.EUCLID_BUNDLE = ")
        json.dump(bundle, f, ensure_ascii=False)
        f.write(";\n")
    print(
        f"Built {out_path} ({os.path.getsize(out_path) / 1024:.1f} KB | "
        f"{len(books)} books, {len(svg_previews)} SVG previews, {len(dag.get('nodes', []))} DAG nodes)"
    )

    for bk_key, bk in books.items():
        long_p, atomic_p = [], []
        for p in bk["propositions"]:
            psteps = [s for s in p["segments"] if s.get("part") in ("construction", "proof")]
            elen = sum(len(s.get("en", "")) for s in psteps)
            if elen > 700:
                long_p.append(p["id"])
                if len(psteps) >= 2:
                    atomic_p.append(p["id"])
        print(f"  Book {bk_key}: {len(bk['propositions'])} props | long proofs decomposed: {len(atomic_p)}/{len(long_p)}")


def build_builders_bundle():
    # Collect Book I (1..48) builders from prototype/book1_showcase.html (if present) or existing bundle,
    # plus auto-discover ALL scripts/geom_builders_book{N}.js for Books II–XIII!
    extra_parts = []
    for n in range(2, 14):
        bp = f"scripts/geom_builders_book{n}.js"
        if os.path.exists(bp):
            with open(bp, "r", encoding="utf-8") as f:
                extra_parts.append(f.read().strip().rstrip(",\r\n "))

    if os.path.exists("prototype/book1_showcase.html"):
        with open("prototype/book1_showcase.html", "r", encoding="utf-8") as f:
            b1_html = f.read().replace("\r\n", "\n")
        m_helpers = re.search(r"(    const dist = [\s\S]*?)(    const GEOM_BUILDERS = \{)", b1_html)
        m_gb1 = re.search(r"    const GEOM_BUILDERS = \{([\s\S]*?)\n    \};", b1_html)
        assert m_helpers and m_gb1, "Could not extract Book I helpers/GEOM_BUILDERS"
        extra_helpers = (
            "    function footOfPerp(p, a, b) {\n"
            "      const ab = sub(b, a), l2 = ab.x * ab.x + ab.y * ab.y || 1;\n"
            "      const t = ((p.x - a.x) * ab.x + (p.y - a.y) * ab.y) / l2;\n"
            "      return { x: a.x + t * ab.x, y: a.y + t * ab.y };\n"
            "    }\n"
        )
        js_out = (
            "(function(global) {\n"
            + m_helpers.group(1)
            + extra_helpers
            + "\n  global.EUCLID_BUILDERS = {\n"
            + m_gb1.group(1).rstrip().rstrip(",")
            + (",\n" + ",\n".join(extra_parts) if extra_parts else "")
            + "\n  };\n"
            + "})(window);\n"
        )
        out_path = "web/builders_bundle.js"
        with open(out_path, "w", encoding="utf-8") as f:
            f.write(js_out)
        print(f"Built {out_path} ({os.path.getsize(out_path) / 1024:.1f} KB | Books I + {len(extra_parts)} extra book modules)")
    elif os.path.exists("web/builders_bundle.js"):
        print("Keeping existing web/builders_bundle.js (prototype/book1_showcase.html not present).")


if __name__ == "__main__":
    import sys
    if "--builders-only" in sys.argv:
        build_builders_bundle()
    else:
        build_builders_bundle()
        build_books_bundle()
