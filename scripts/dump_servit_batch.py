"""Dump cs + cs_mod + en for specified book and proposition IDs (or range)."""
import json
import sys
from pathlib import Path

BOOK_FILES = {
    "1": "data/book1_all48_aligned.json",
    "2": "data/book2_aligned.json",
    "3": "data/book3_aligned.json",
    "4": "data/book4_aligned.json",
}

bk = sys.argv[1]
ids = set(sys.argv[2:])
d = json.loads(Path(BOOK_FILES[bk]).read_text(encoding="utf-8"))
for p in d["propositions"]:
    if ids and p["id"] not in ids:
        continue
    print(f"=== {p['id']} ({p['title_cs'][:70]}) ===")
    for s in p["segments"]:
        print(f"  [s{s['step']} {s['part']}]")
        print(f"    CS : {s.get('cs','')}")
        print(f"    MOD: {s.get('cs_mod','')}")
