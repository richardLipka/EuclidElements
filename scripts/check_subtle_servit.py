"""Check all 4 books for subtle Servít OCR errors: Cyrillic, 'A ABC' (△/∠ misread as A), '==' / '—' in equations, typos."""
import json
import re
from pathlib import Path

BOOK_FILES = [
    (1, "data/book1_all48_aligned.json"),
    (2, "data/book2_aligned.json"),
    (3, "data/book3_aligned.json"),
    (4, "data/book4_aligned.json"),
]

NON_CZ = re.compile(r"[^A-Za-zÁČĎÉĚÍŇÓŘŠŤÚŮÝŽáčďéěíňóřšťúůýž0-9\s.,;:!?()\[\]\-–—∠△²³×∥=<>+/°„“‚‘'\"…»«]")
A_SHAPE = re.compile(r"\bA\s+[A-Z]{3}\b")
EQ_DASH = re.compile(r"\b[A-Z]{1,4}\s*[—–]\s*[A-Z]{1,4}\b")
NEWLINE = re.compile(r"\n")

for bk, fn in BOOK_FILES:
    d = json.loads(Path(fn).read_text(encoding="utf-8"))
    hits = []
    for p in d["propositions"]:
        for s in p["segments"]:
            cs = s.get("cs", "") or ""
            tags = []
            m1 = NON_CZ.findall(cs)
            if m1:
                tags.append("NON_CZ:" + "".join(sorted(set(m1))))
            if A_SHAPE.search(cs):
                tags.append("A_SHAPE:" + ",".join(A_SHAPE.findall(cs)[:3]))
            if EQ_DASH.search(cs):
                tags.append("EQ_DASH:" + ",".join(EQ_DASH.findall(cs)[:3]))
            if NEWLINE.search(cs):
                tags.append("NEWLINE")
            if tags:
                hits.append((p["id"], s["step"], tags))
    print(f"Book {bk}: {len(hits)} segments with subtle OCR markers")
    for pid, st, tags in hits[:30]:
        print(f"  {pid} s{st}: {tags}")
    if len(hits) > 30:
        print(f"  ... (+{len(hits)-30} more)")
