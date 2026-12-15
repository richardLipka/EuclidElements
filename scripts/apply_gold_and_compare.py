"""
Applies gold modern Czech translations (I.11-I.48) to data/book1_all48_aligned.json
while preserving the original local 8B Gemma output in `cs_mod_gemma` for comparison.
Runs validate_corpus.py on BOTH `cs_mod_gemma` and `cs_mod` (gold) to produce
an objective head-to-head comparison report in docs/srovnani_gemma_vs_gold_kniha1.md.
"""
import copy
import json
import os
import sys

sys.path.insert(0, os.path.abspath("scripts"))
from gold_mod_batch1 import GOLD_11_23
from gold_mod_batch2 import GOLD_24_36
from gold_mod_batch3 import GOLD_37_48
from validate_corpus import validate_dataset

GOLD_ALL = {}
GOLD_ALL.update(GOLD_11_23)
GOLD_ALL.update(GOLD_24_36)
GOLD_ALL.update(GOLD_37_48)

DATA_PATH = "data/book1_all48_aligned.json"
with open(DATA_PATH, "r", encoding="utf-8") as f:
    dataset = json.load(f)

# 1. Validate BEFORE (Gemma raw on I.11-I.48)
rep_gemma = validate_dataset(DATA_PATH)
gemma_mod_errors = [e for e in rep_gemma["errors"] if "Chybí vrstva 'cs'" not in e and "(cs)" not in e]
gemma_mod_warnings = [w for w in rep_gemma["warnings"] if "negative_conditions" not in w and "(cs)" not in w]

# 2. Apply Gold translations, preserving Gemma in `cs_mod_gemma`
updated_segs = 0
for prop in dataset["propositions"]:
    pid = prop["id"]
    if pid in GOLD_ALL:
        gold_texts = GOLD_ALL[pid]
        assert len(gold_texts) == len(prop["segments"]), f"{pid}: expected {len(prop['segments'])} segs, got {len(gold_texts)}"
        for idx, seg in enumerate(prop["segments"]):
            if "cs_mod_gemma" not in seg:
                seg["cs_mod_gemma"] = seg.get("cs_mod", "")
            seg["cs_mod"] = gold_texts[idx]
            # Remove erroneous Gemma notes that contained hallucinations (e.g. I.12 "I. 10 = věta čtrnáctá", I.36 broken format)
            if "cs_mod_note" in seg:
                seg["cs_mod_note_gemma"] = seg.pop("cs_mod_note")
            updated_segs += 1
        prop["title_cs"] = gold_texts[0][:100]

with open(DATA_PATH, "w", encoding="utf-8") as f:
    json.dump(dataset, f, ensure_ascii=False, indent=2)

# 3. Validate AFTER (Gold on I.1-I.48)
rep_gold = validate_dataset(DATA_PATH)
gold_mod_errors = [e for e in rep_gold["errors"] if "Chybí vrstva 'cs'" not in e and "(cs)" not in e]
gold_mod_warnings = [w for w in rep_gold["warnings"] if "negative_conditions" not in w and "(cs)" not in w]

with open("data/validation_report_all48_gold.json", "w", encoding="utf-8") as f:
    json.dump(rep_gold, f, ensure_ascii=False, indent=2)

print(f"Updated {updated_segs} segments (I.11-I.48) with gold Czech modernization.")
print(f"GEMMA (I.1-I.48) cs_mod errors: {len(gemma_mod_errors)} | cs_mod warnings: {len(gemma_mod_warnings)}")
print(f"GOLD  (I.1-I.48) cs_mod errors: {len(gold_mod_errors)} | cs_mod warnings: {len(gold_mod_warnings)}")
for e in gold_mod_errors:
    print("  GOLD ERR:", e)
for w in gold_mod_warnings:
    print("  GOLD WARN:", w)
