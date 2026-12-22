import json
from collections import Counter

with open("data/full_corpus_audit.json", encoding="utf-8") as f:
    d = json.load(f)

print("=== SERVIT ISSUES ===")
for x in d["servit_issues"]:
    sample = x.get("cs_head", x.get("cs_sample", ""))[:85].replace("\n", " ")
    en_h = x.get("en_head", "")[:70].replace("\n", " ")
    print(f"B{x['book']:>2} {x['id']:<8} [{x['severity']:<6}] {x['type']:<28} r={x.get('ratio','-'):<5} en={x.get('en_len','-'):<5} cs={x.get('cs_len','-'):<5}")
    if en_h:
        print(f"    EN: {en_h}")
    if sample:
        print(f"    CS: {sample}")

print("\n=== LONG STEP CANDIDATES BREAKDOWN ===")
ls = d["long_step_candidates"]
by_reason = Counter()
for x in ls:
    reasons = []
    if x["en_len"] > 800:
        reasons.append("en>800")
    if x["en_sents"] >= 6:
        reasons.append("sents>=6")
    if x["tools_count"] >= 3:
        reasons.append("tools>=3")
    by_reason["+".join(reasons)] += 1
for k, v in by_reason.most_common():
    print(f"  {k}: {v}")

print("\n=== TOP 35 LONGEST SINGLE STEPS (by EN len) ===")
for x in sorted(ls, key=lambda r: -r["en_len"])[:35]:
    print(f"B{x['book']:>2} {x['id']:<8} seg#{x['seg_idx']:<2} ({x['section']:<14}) en={x['en_len']:>4} sents={x['en_sents']:>2} cs={x['cs_len']:>4} mod={x['mod_len']:>4} tools={x['tools_count']} | {x['en_head'][:65]}")
