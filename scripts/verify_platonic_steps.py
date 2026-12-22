"""Stepwise fragment-by-fragment verification & comparison across Platonic Solids (XIII.13-18) and Books 10-13."""
import json

d13 = json.load(open("data/book13_aligned.json", encoding="utf-8"))
pm = {p["id"]: p for p in d13["propositions"]}

for pid, steps_to_show in [
    ("XIII.13", [0, 1, 2, 5, 9, 11, 14, 15, 17]),
    ("XIII.14", [0, 1, 2, 3, 8, 15]),
    ("XIII.15", [0, 1, 5, 12]),
    ("XIII.16", [0, 1, 12, 16, 20, 21, 26]),
    ("XIII.17", [0, 1, 15, 30]),
    ("XIII.18", [0, 1, 15, 25, 26, 29, 30]),
]:
    p = pm[pid]
    print(f"\n================ {pid} ({len(p['segments'])} steps) ================")
    for idx in steps_to_show:
        if idx >= len(p["segments"]):
            continue
        s = p["segments"][idx]
        print(f"  [Step {idx:2d} · {s['part']}]")
        print(f"    GRC: {s['grc'][:115]}")
        print(f"    EN : {s['en'][:115]}")
        print(f"    CS : {s['cs'][:115]}")
        print(f"    MOD: {s['cs_mod'][:115]}")
