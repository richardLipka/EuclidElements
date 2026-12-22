"""Inspect step-by-step alignment of GRC, EN, CS (Servit), and CS-MOD in Platonic solids & Books 10-13."""
import json, re

def inspect_prop(book, pid):
    d = json.load(open(f"data/book{book}_aligned.json", encoding="utf-8"))
    p = next(x for x in d["propositions"] if x["id"] == pid)
    print(f"\n================ {pid} ({len(p['segments'])} segs) ================")
    for s in p["segments"]:
        print(f"--- step {s['step']} [{s.get('part')}] {s.get('op_label','')} ---")
        print(f"  GRC ({len(s.get('grc','')):>4}): {s.get('grc','')[:120]}")
        print(f"  EN  ({len(s.get('en','')):>4}): {s.get('en','')[:120]}")
        print(f"  CS  ({len(s.get('cs','')):>4}): {s.get('cs','')[:120]}")
        print(f"  MOD ({len(s.get('cs_mod','')):>4}): {s.get('cs_mod','')[:120]}")

for pid in ["XIII.13", "XIII.15", "XIII.18"]:
    inspect_prop(13, pid)
