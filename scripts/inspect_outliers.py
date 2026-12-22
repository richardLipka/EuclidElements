import json

print("=== REMAINING CS[0] BLOATED ===")
for b in (10, 11, 12, 13):
    d = json.load(open(f"data/book{b}_aligned.json", encoding="utf-8"))
    for p in d["propositions"]:
        en0 = p["segments"][0]["en"]
        cs0 = p["segments"][0]["cs"]
        if len(cs0) > max(400, len(en0) * 2.2):
            print(f"B{b} {p['id']} en0={len(en0)} cs0={len(cs0)}")
            print("  EN0:", en0[:130])
            print("  CS0:", cs0[:200])

print("\n=== INSPECT XIII.16 STEPS 4..7 & XII.17 STEPS 8..11 ===")
for b, pid, rng in [(13, "XIII.16", range(4, 8)), (12, "XII.17", range(8, 12))]:
    d = json.load(open(f"data/book{b}_aligned.json", encoding="utf-8"))
    p = next(x for x in d["propositions"] if x["id"] == pid)
    print(f"\n--- {pid} ---")
    for idx in rng:
        s = p["segments"][idx]
        print(f"  step {idx}:")
        print(f"    GRC: {s['grc'][:125]}")
        print(f"    EN : {s['en'][:125]}")
        print(f"    CS : {s['cs'][:125]}")
