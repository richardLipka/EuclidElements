"""
Polish Book I fresh re-analysis:
1. Fix remaining Servít 'cs' OCR errors (' X ABC' -> ' ∠ABC').
2. Replace trailing ';' with '.' on split atomic cs_mod chunks so no chunk looks truncated.
3. Restore complete, clean Servít 1907 'cs' text for I.32 and I.45 (previously truncated in OCR alignment).
4. Map all 'focus' IDs on the 20 newly decomposed Book I proofs to exact SVG IDs in web/builders_bundle.js.
"""
import json
import re
from pathlib import Path

DATA_PATH = Path("data/book1_all48_aligned.json")

# Exact Servít 1907 (cleaned from ocr_work/servit_raw_11_48.json) for I.32 (steps 0..5)
SERVIT_I32 = {
    0: "V každém trojúhelníku, prodlouží-li se jedna strana, vnější úhel rovná se dvěma vnitřním protějším a tři úhly vnitřní rovnají se dvěma pravým.",
    1: "Trojúhelníkem buď ABC a jedna strana jeho BC prodloužena buď do D; pravím, že se vnější úhel ACD rovná dvěma vnitřním protějším CAB a ABC, a tři vnitřní úhly trojúhelníku, totiž ABC + BCA + CAB = 2R.",
    2: "Nuže budiž bodem C vedena CE rovnoběžně s AB. A ježto AB ∥ CE a je protíná AC, střídavé úhly BAC, ACE jsou si rovny.",
    3: "Dále, ježto AB ∥ CE a je protíná přímka BD, vnější úhel ECD rovná se vnitřnímu protějšímu ABC (úhly souhlasné, I.29). Bylo však dokázáno, že též úhel ACE = BAC; celý tedy úhel ACD rovná se oběma vnitřním protějším BAC + ABC.",
    4: "Společným buď úhel ACB; tedy úhly ACD + ACB = ABC + BCA + CAB. Avšak ACD + ACB = 2R; tedy též ACB + CBA + BAC = 2R.",
    5: "V každém tedy trojúhelníku, prodlouží-li se jedna strana, vnější úhel rovná se dvěma vnitřním protějším a tři vnitřní úhly rovnají se dvěma pravým: což bylo dokázati.",
}

# Exact Servít 1907 (cleaned from ocr_work/servit_raw_11_48.json) for I.45 (steps 0..5)
SERVIT_I45 = {
    0: "Sestroj na daném úhlu přímkovém rovnoběžník rovný danému útvaru přímkovému.",
    1: "Daným útvarem přímkovým buď ABCD, daným pak úhlem přímkovým E; tož má se sestrojiti na daném úhlu E rovnoběžník danému útvaru přímkovému ABCD rovný.",
    2: "Veďme spojnici DB a sestrojme rovnoběžník FH rovný trojúhelníku ABD na úhlu HKF = E a přistavme ku přímce GH rovnoběžník GM rovný trojúhelníku DBC na úhlu GHM = E = HKF.",
    3: "Společným buď úhel KHG; tedy úhly FKH + KHG = KHG + GHM. Avšak FKH + KHG = 2R; tedy též KHG + GHM = 2R. Tedy KH, HM jsou v přímce (I.14); a ježto rovnoběžky KM, FG protala přímka HG, úhly střídavé MHG, HGF jsou si rovny. Společným buď úhel HGL; tedy MHG + HGL = HGF + HGL = 2R.",
    4: "Tedy FG, GL činí přímku. A ježto FK = HG a s ní jest rovnoběžná, avšak i GH = ML a s ní jest rovnoběžná, tedy též KF = ML a KF ∥ ML. A spojují je KM, FL; tedy KFML jest rovnoběžník. A ježto trojúhelník ABD rovná se rovnoběžníku FH a trojúhelník DBC rovná se GM, tedy celý útvar přímkový ABCD rovná se celému rovnoběžníku KFLM.",
    5: "Tedy na daném úhlu FKM, jenž se rovná danému úhlu E, sestrojen jest rovnoběžník KFLM rovný danému útvaru přímkovému ABCD: což právě bylo vykonati.",
}

# Map unmatched focus IDs -> exact builder IDs per proposition
FOCUS_REMAP = {
    "I.11": {"seg:AC": "seg:AB", "seg:FE": "seg:EF"},
    "I.12": {"seg:CD": "circle:C,D|EFG"},
    "I.13": {"angle:ABC": "angle:CBA"},
    "I.15": {"seg:AE": "seg:AB", "angle:BED": "angle:DEB"},
    "I.16": {"seg:BE": "seg:BF", "angle:BAE": "angle:BAC", "angle:ABC": "tri:ABC"},
    "I.21": {"seg:BA": "seg:AB", "tri:ABE": "seg:BD", "tri:CED": "seg:DE", "tri:CDE": "seg:DC"},
    "I.22": {"seg:DF": "seg:DE", "seg:FD": "seg:DE", "seg:FK": "seg:KF", "seg:GH": "circle:G,H|KLH"},
    "I.24": {"angle:DFG": "seg:DF", "angle:DGF": "seg:DG"},
    "I.26": {"tri:GBC": "seg:GC", "tri:ABH": "tri:ABC", "tri:AHC": "tri:DEF"},
    "I.32": {"tri:BCA": "tri:ABC", "seg:BD": "seg:CD"},
    "I.34": {"angle:ABD": "angle:ABC"},
    "I.35": {"tri:ABGD": "tri:ABCD"},
    "I.42": {"tri:ABC": "tri:ABE"},
    "I.44": {
        "tri:BEFG": "tri:BF",
        "angle:AHF": "seg:HF",
        "angle:EBG": "angle:GBE",
        "tri:HLKF": "tri:LB",
        "angle:BHG": "seg:HK",
        "angle:GFE": "seg:BE",
        "seg:AG": "seg:AB",
        "seg:BF": "tri:BF",
    },
    "I.45": {
        "angle:FKH": "angle:FKM",
        "angle:GHM": "seg:GH",
        "angle:HGF": "seg:GH",
        "angle:HGL": "seg:FL",
        "seg:FG": "seg:FL",
        "seg:HG": "seg:GH",
        "tri:ABCD": "tri:ABD",
        "seg:FH": "tri:FH",
    },
    "I.48": {"seg:AB": "seg:BA"},
}


def main():
    data = json.loads(DATA_PATH.read_text(encoding="utf-8"))
    x_fixed = 0
    semi_fixed = 0
    focus_fixed = 0

    for prop in data["propositions"]:
        pid = prop["id"]
        fmap = FOCUS_REMAP.get(pid, {})

        for seg in prop["segments"]:
            step = seg.get("step")

            # 1. Restore full Servít 1907 cs for I.32 and I.45
            if pid == "I.32" and step in SERVIT_I32:
                seg["cs"] = SERVIT_I32[step]
            elif pid == "I.45" and step in SERVIT_I45:
                seg["cs"] = SERVIT_I45[step]

            # 2. Fix ' X ABC' -> ' ∠ABC' in cs
            cs = seg.get("cs", "")
            if cs:
                new_cs, n = re.subn(r"(?<=[\s,(])X\s+([A-Z]{2,3})\b", r"∠\1", cs)
                if n:
                    seg["cs"] = new_cs
                    x_fixed += n

            # 3. Fix trailing ';' on split atomic cs_mod chunks
            cs_mod = seg.get("cs_mod", "")
            if cs_mod and cs_mod.rstrip().endswith(";"):
                seg["cs_mod"] = cs_mod.rstrip()[:-1] + "."
                semi_fixed += 1

            # 4. Remap unmatched focus IDs -> exact builder IDs (deduplicated)
            if fmap and seg.get("focus"):
                new_focus = []
                for fid in seg["focus"]:
                    mapped = fmap.get(fid, fid)
                    if mapped != fid:
                        focus_fixed += 1
                    if mapped not in new_focus:
                        new_focus.append(mapped)
                seg["focus"] = new_focus

    DATA_PATH.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Done! Fixed X->angle: {x_fixed}, trailing ';': {semi_fixed}, focus remapped: {focus_fixed}, I.32 & I.45 Servít cs restored.")


if __name__ == "__main__":
    main()
