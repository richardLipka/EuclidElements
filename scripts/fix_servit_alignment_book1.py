"""
Repairs Servít 1907 (`cs`) paragraph alignment in data/book1_all48_aligned.json
for all propositions where the old 3-paragraph splitter left `proof` or `setting_out` empty,
and restores the complete verified Servít 1907 proof & conclusion for Pythagoras (I.47).
"""
import json
import re
import sys
import os

sys.path.insert(0, os.path.abspath("scripts"))
from process_book1_full import split_servit_cleaned

with open("data/book1_all48_aligned.json", "r", encoding="utf-8") as f:
    data = json.load(f)
with open("ocr_work/servit_raw_11_48.json", "r", encoding="utf-8") as f:
    raw_ocr_map = json.load(f)

def basic_clean_raw(txt):
    txt = re.sub(r"-\s*\n\s*", "", txt)
    return txt

# Complete verified Servít 1907 text for I.47 (Pythagoras), restoring the truncated tail from raw OCR
SERVIT_I47 = [
    "V pravoúhlých trojúhelnících čtverec na straně proti úhlu pravému ležící rovná se čtvercům na stranách pravý úhel svírajících (»věta Pythagorova«).",
    "Trojúhelníkem pravoúhlým buď ABC, maje pravý úhel BAC; pravím, že čtverec na BC rovná se (součtem) čtvercům na BA a na AC.",
    "Nuže buď narýsován na BC čtverec BDEC, na BA, AC pak GB, HC, a z bodu A vedena buď AL ∥ BD nebo CE a spojnice AD, FC. A ježto ∠BAC i ∠BAG jsou pravé, tož na jakési přímce BA a při bodě na ní A dvě přímky AC, AG na rozličných stranách tvoří styčné úhly rovné dvěma pravým, tedy CA, AG činí přímku; z téže příčiny ovšem též BA, AH činí přímku (I. XIV.). A ježto ∠DBC = ∠FBA, oba totiž jsou pravé; společný přičtěmež ∠ABC; tedy celý ∠DBA = ∠FBC. A ježto DB = BC a FB = BA, jsou ovšem strany DB, BA oběma FB, BC jednotlivě rovny, a ∠DBA = ∠FBC; tedy základna AD = FC a △ABD = △FBC; a dvakrát větší než △ABD jest rovnoběžník BL, neboť mají touž základnu a jsou mezi týmiž rovnoběžkami BD, AL (I. XLI.); a dvakrát větší než △FBC je čtverec GB, neboť mají touž základnu a jsou mezi týmiž rovnoběžkami FB, GC. [Dvojnásobky pak týchž veličin jsou si rovny.] Tedy též rovnoběžník BL rovná se čtverci GB. Podobně ovšem vedením spojnic AE, BK dokáže se, že též rovnoběžník CL rovná se čtverci HC. Celý tedy čtverec BDEC rovná se součtu obou čtverců GB, HC. I jest čtverec BDEC narýsován na BC, a GB, HC na BA, AC. Tedy BC² = BA² + AC².",
    "Tedy v pravoúhlých trojúhelnících — —."
]

fixed_props = []
for prop in data["propositions"]:
    pid = prop["id"]
    if pid == "I.47":
        for i, txt in enumerate(SERVIT_I47):
            prop["segments"][i]["cs"] = txt
        fixed_props.append(pid)
        continue

    # Fix any I.11-I.48 proposition that had empty `cs` in any segment
    if prop["number"] >= 11:
        has_empty = any(not s.get("cs", "").strip() for s in prop["segments"])
        if has_empty:
            src_txt = prop.get("raw_servit_refined", "")
            raw_fallback = raw_ocr_map.get(str(prop["number"]), {}).get("raw_ocr", "")
            # If Gemma OCR refiner truncated >45% of the raw OCR, use cleaned raw_ocr so no Apodeixis is lost!
            if raw_fallback and len(src_txt) < 0.55 * len(raw_fallback):
                src_txt = basic_clean_raw(raw_fallback)
            cs_4 = split_servit_cleaned(src_txt)
            for i in range(min(len(prop["segments"]), 4)):
                if cs_4[i]:
                    prop["segments"][i]["cs"] = cs_4[i]
            fixed_props.append(pid)

    # Also clean two tiny remaining OCR artifacts in cs (I.12 'A2' -> 'AB', I.44 '—=' -> '=')
    for s in prop["segments"]:
        if s.get("cs"):
            s["cs"] = s["cs"].replace("A2", "AB").replace("—=", "=").replace("nanáboduvztýčena", "na ní bodu vztyčena")

with open("data/book1_all48_aligned.json", "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

print(f"Repaired Servít CS alignment for {len(fixed_props)} propositions: {', '.join(fixed_props)}")
missing_proof = [p["id"] for p in data["propositions"] if any(s["part"] == "proof" and not s.get("cs", "").strip() for s in p["segments"])]
print(f"Propositions still missing cs in proof: {missing_proof}")
