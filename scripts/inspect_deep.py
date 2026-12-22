import json, os

def load_book(b):
    fname = "book1_all48_aligned.json" if b == 1 else f"book{b}_aligned.json"
    with open(os.path.join("data", fname), encoding="utf-8") as f:
        return json.load(f)

print("=== 1. CHECK III.36 vs III.37 & X.17 vs X.18 ===")
for b, ids in [(3, ["III.36", "III.37"]), (10, ["X.17", "X.18"])]:
    d = load_book(b)
    pmap = {p["id"]: p for p in d["propositions"]}
    for pid in ids:
        p = pmap[pid]
        cs_all = " ".join(s.get("cs", "") for s in p["segments"])
        en_all = " ".join(s.get("en", "") for s in p["segments"])
        print(f"  {pid}: en_len={len(en_all)} cs_len={len(cs_all)}")
        print(f"    EN[0]: {p['segments'][0].get('en','')[:140]}")
        print(f"    CS[0]: {p['segments'][0].get('cs','')[:140]}")

print("\n=== 2. CHECK BOOK X PROPS X.58..X.65 ===")
d10 = load_book(10)
pmap10 = {p["id"]: p for p in d10["propositions"]}
for n in range(58, 66):
    pid = f"X.{n}"
    p = pmap10[pid]
    cs_all = " ".join(s.get("cs", "") for s in p["segments"])
    en_all = " ".join(s.get("en", "") for s in p["segments"])
    print(f"  {pid}: en_len={len(en_all):>4} cs_len={len(cs_all):>4} ratio={len(cs_all)/max(len(en_all),1):.2f}")
    print(f"    EN[0]: {p['segments'][0].get('en','')[:115]}")
    print(f"    CS[0]: {p['segments'][0].get('cs','')[:115]}")

print("\n=== 3. CHECK LOW-RATIO PROPS IN BOOKS VI, VIII, IX ===")
for b, pid in [(6, "VI.20"), (8, "VIII.4"), (9, "IX.13"), (9, "IX.19")]:
    d = load_book(b)
    p = {x["id"]: x for x in d["propositions"]}[pid]
    cs_all = " ".join(s.get("cs", "") for s in p["segments"])
    en_all = " ".join(s.get("en", "") for s in p["segments"])
    print(f"  {pid}: segs={len(p['segments'])} en_len={len(en_all)} cs_len={len(cs_all)}")
    print(f"    CS start: {cs_all[:140]}")
    print(f"    CS end:   {cs_all[-140:]}")

print("\n=== 4. CHECK SEGMENT PART DISTRIBUTION FOR LONG STEPS (EN > 800) ===")
from collections import Counter
part_c = Counter()
step_idx_c = Counter()
with open("data/full_corpus_audit.json", encoding="utf-8") as f:
    aud = json.load(f)
for x in aud["long_step_candidates"]:
    if x["en_len"] > 800:
        d = load_book(x["book"])
        p = {p["id"]: p for p in d["propositions"]}[x["id"]]
        seg = p["segments"][x["seg_idx"]]
        part_c[seg.get("part", "?")] += 1
        step_idx_c[x["seg_idx"]] += 1
print("  Long steps (EN>800) by part:", dict(part_c))
print("  Long steps (EN>800) by seg_idx:", dict(sorted(step_idx_c.items())))
