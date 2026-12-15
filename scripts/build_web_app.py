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


def clean_book(data, book_num):
    out = {
        "book": book_num,
        "meta": data.get("meta", {}),
        "foundations": data.get("foundations", {"definitions": [], "postulates": [], "common_notions": []}),
        "propositions": [],
    }
    for p in data.get("propositions", []):
        wp = {k: v for k, v in p.items() if k != "raw_servit_refined"}
        wp["segments"] = [
            {k: v for k, v in s.items() if k not in ("cs_mod_gemma", "cs_mod_note_gemma")}
            for s in p.get("segments", [])
        ]
        out["propositions"].append(wp)
    return out


def build_books_bundle():
    books = {}
    book_files = [
        (1, "data/book1_all48_aligned.json"),
        (2, "data/book2_aligned.json"),
    ]
    for num, path in book_files:
        if os.path.exists(path):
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
    # Extract Book I (1..48) builders from prototype/book1_showcase.html and Book II (1..14) from scripts/geom_builders_book2.js
    with open("prototype/book1_showcase.html", "r", encoding="utf-8") as f:
        b1_html = f.read().replace("\r\n", "\n")

    m_helpers = re.search(
        r"(    const dist = [\s\S]*?)(    const GEOM_BUILDERS = \{)",
        b1_html,
    )
    m_gb1 = re.search(r"    const GEOM_BUILDERS = \{([\s\S]*?)\n    \};", b1_html)
    assert m_helpers and m_gb1, "Could not extract Book I helpers/GEOM_BUILDERS"

    with open("scripts/geom_builders_book2.js", "r", encoding="utf-8") as f:
        b2_js = f.read().strip()

    js_out = (
        "(function(global) {\n"
        + m_helpers.group(1)
        + "\n  global.EUCLID_BUILDERS = {\n"
        + m_gb1.group(1).rstrip()
        + ",\n"
        + b2_js
        + "\n  };\n"
        + "})(window);\n"
    )
    out_path = "web/builders_bundle.js"
    with open(out_path, "w", encoding="utf-8") as f:
        f.write(js_out)
    print(f"Built {out_path} ({os.path.getsize(out_path) / 1024:.1f} KB)")


if __name__ == "__main__":
    build_books_bundle()
    build_builders_bundle()
