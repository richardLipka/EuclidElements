"""
Full Book I (Propositions I.1 - I.48) pipeline:
  - Preserves audited I.1-I.10 from data/book1_prop1_10_aligned.json.
  - For I.11-I.48:
      1. Anchored OCR refinement of Servít 1907 using local `jirictrnacty/OpenEuroLLM-Czech-FIX`
         (anchored with Perseus EN reference + allowed geometric letters).
      2. Aligns GRC, GRC-LAT (transliteration), EN, and cleaned CS into 4 classical segments
         (enunciation, setting_out, proof, conclusion).
      3. Runs contextual step-by-step Czech modernization (`E_hybrid_strict`) with local Gemma.
      4. Saves checkpoint after EVERY proposition to data/book1_all48_aligned.json.
"""
import json
import os
import re
import sys
import time

sys.path.insert(0, os.path.abspath("scripts"))
from greek_translit import transliterate_greek
from refine_ocr_with_gemma import refine_segment
from modernize_cs_with_gemma import SYSTEM_PROMPT as MOD_PROMPT, call_gemma, parse_response

OUT_PATH = "data/book1_all48_aligned.json"

with open("data/book1_prop1_10_aligned.json", "r", encoding="utf-8") as f:
    base_1_10 = json.load(f)
with open("data/book1_all48_grc_eng.json", "r", encoding="utf-8") as f:
    perseus = json.load(f)
with open("ocr_work/servit_raw_11_48.json", "r", encoding="utf-8") as f:
    servit_raw = json.load(f)


def split_into_4(paras):
    """Map an arbitrary list of paragraphs into (enunciation, setting_out, proof, conclusion)."""
    paras = [re.sub(r"\s+", " ", p).strip() for p in paras if p and p.strip()]
    if not paras:
        return ["", "", "", ""]
    if len(paras) == 1:
        return [paras[0], "", "", ""]
    if len(paras) == 2:
        return [paras[0], paras[1], "", ""]
    if len(paras) == 3:
        return [paras[0], paras[1], "", paras[2]]
    enunc = paras[0]
    concl = paras[-1]
    # Merge "Therefore etc." + "Q. E. D." in Perseus EN if last para is just Q.E.D./Q.E.F.
    if len(paras) >= 5 and re.match(r"^(Q\.?\s*E\.?\s*[DF]\.?|Therefore etc\.|If therefore)", concl, re.I):
        concl = paras[-2] + " " + paras[-1]
        middle = paras[1:-2]
    else:
        middle = paras[1:-1]
    setting = middle[0] if middle else ""
    proof = " ".join(middle[1:]) if len(middle) > 1 else ""
    # If setting and proof are both short/empty, balance them
    if not proof and setting:
        proof = setting
        setting = ""
    return [enunc, setting, proof, concl]


def split_servit_cleaned(cleaned_text):
    """Split cleaned Servít proposition into 4 logical parts: enunciation, setting_out, proof, conclusion."""
    cleaned_text = re.sub(r"^\s*[IVXL]+\.?\s*\n+", "", cleaned_text.strip())
    paras = [re.sub(r"\s+", " ", p).strip() for p in re.split(r"\n\s*\n+", cleaned_text) if p.strip()]

    def split_tail_conclusion(text):
        # Split off final conclusion sentence ("Tedy ...", "Když tedy ...", "... což právě bylo vykonati.")
        m = re.search(r"(\s+(?:Tedy|Když\s+tedy|Když\s+jsou\s+si\s+tedy|Když\s+mají\s+tedy|V\s+každém\s+tedy|Ze\s+dvou\s+tedy|Daný\s+tedy|Daná\s+tedy|K\s+dané\s+tedy|Na\s+dané\s+tedy)[^.]+(?:\.|—\s*—\.?))$", text)
        if m and m.start() > 40:
            return text[:m.start()].strip(), m.group(1).strip()
        sents = re.split(r"(?<=[.!?])\s+", text)
        if len(sents) >= 2:
            return " ".join(sents[:-1]).strip(), sents[-1].strip()
        return text, ""

    if len(paras) >= 4:
        return [paras[0], paras[1], " ".join(paras[2:-1]), paras[-1]]
    if len(paras) == 3:
        proof_txt, concl_txt = split_tail_conclusion(paras[2])
        return [paras[0], paras[1], proof_txt, concl_txt]
    if len(paras) == 2:
        sents = re.split(r"(?<=[.!?])\s+", paras[1])
        if len(sents) >= 3:
            proof_txt, concl_txt = split_tail_conclusion(" ".join(sents[1:]))
            return [paras[0], sents[0], proof_txt, concl_txt]
        return [paras[0], "", paras[1], ""]
    sents = re.split(r"(?<=[.!?])\s+", cleaned_text)
    if len(sents) >= 4:
        return [sents[0], sents[1], " ".join(sents[2:-1]), sents[-1]]
    return [cleaned_text, "", "", ""]


def extract_entities_from_en(en_text):
    pts = sorted(set(ch for t in re.findall(r"\b[A-L]{1,3}\b", en_text)
                     if t not in ("I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "Q", "E", "D", "F", "C", "N")
                     for ch in t))
    segs = sorted(set(re.findall(r"\b[A-L]{2}\b", en_text)))
    return {"points": pts, "segments": segs, "circles": [], "angles": [], "polygons": []}


def main():
    # Load existing checkpoint if resuming
    if os.path.exists(OUT_PATH):
        with open(OUT_PATH, "r", encoding="utf-8") as f:
            dataset = json.load(f)
    else:
        dataset = {
            "meta": {
                "work": "Euclid's Elements — Complete Book I (Propositions I–XLVIII)",
                "languages": ["grc", "grc_lat", "en", "cs", "cs_mod"],
                "sources": base_1_10["meta"]["sources"],
            },
            "terminology_map": base_1_10["terminology_map"],
            "propositions": list(base_1_10["propositions"]),
        }

    done_ids = {p["id"] for p in dataset["propositions"]}
    t_all = time.time()

    for n in range(11, 49):
        pid = f"I.{n}"
        if pid in done_ids:
            print(f"[{pid}] already processed, skipping.", flush=True)
            continue

        k = str(n)
        grc_p = perseus["grc"][k]["paragraphs"]
        eng_p = perseus["eng"][k]["paragraphs"]
        raw_cs = servit_raw[k]["raw_ocr"]
        rom = servit_raw[k]["roman"]

        # Clean Perseus EN prefixes ("Enunciation ", "Proof. ")
        eng_clean = [re.sub(r"^(Enunciation|Proof\.?|QED\.?)\s+", "", p).strip() for p in eng_p]
        en_full = " ".join(eng_clean)

        t0 = time.time()
        # 1. Anchored OCR refinement with local Gemma
        cs_refined = refine_segment(raw_cs, k, en_full)
        t_ocr = time.time() - t0

        # 2. Split all 3 languages into 4 aligned parts
        grc_4 = split_into_4(grc_p)
        en_4 = split_into_4(eng_clean)
        cs_4 = split_servit_cleaned(cs_refined)

        parts = ["enunciation", "setting_out", "proof", "conclusion"]
        segments = []
        enunc_cs = cs_4[0]
        enunc_en = en_4[0]
        prev_cs = None
        prev_mod = None

        t1 = time.time()
        for idx, part in enumerate(parts):
            g_txt = grc_4[idx]
            e_txt = en_4[idx]
            c_txt = cs_4[idx]
            if not (g_txt or e_txt or c_txt):
                continue

            # 3. Contextual modernization with E_hybrid_strict
            ctx_prev = ""
            if prev_cs is not None:
                ctx_prev = (
                    f"Předchozí krok (Servít 1907): {prev_cs}\n"
                    f"Předchozí krok (modernizováno): {prev_mod}\n"
                )
            src_for_mod = c_txt if c_txt else e_txt
            prompt = (
                f"{MOD_PROMPT}\n\n"
                f"Věta: {pid}\n"
                f"Zadání věty (Servít 1907): {enunc_cs}\n"
                f"Zadání věty (EN): {enunc_en}\n"
                f"{ctx_prev}"
                f"Aktuální krok [{part}] (Servít 1907): {src_for_mod}\n"
                f"Aktuální krok (EN reference pro písmena): {e_txt}\n\n"
                f"Výstup:"
            )
            raw_mod = call_gemma(prompt)
            cs_mod, cs_note = parse_response(raw_mod, src_for_mod)

            seg_obj = {
                "part": part,
                "step": idx,
                "grc": g_txt,
                "grc_lat": transliterate_greek(g_txt) if g_txt else "",
                "en": e_txt,
                "cs": c_txt,
                "cs_mod": cs_mod,
            }
            if cs_note:
                seg_obj["cs_mod_note"] = cs_note
            segments.append(seg_obj)
            prev_cs = src_for_mod
            prev_mod = cs_mod

        t_mod = time.time() - t1

        is_constr = bool(re.search(r"ποιῆσαι|to (construct|draw|describe|bisect|place|cut off|apply)", grc_4[-1] + " " + en_4[0], re.I))
        prop_obj = {
            "id": pid,
            "number": n,
            "roman": rom,
            "kind": "construction" if is_constr else "theorem",
            "title_en": en_4[0][:100],
            "title_cs": segments[0]["cs_mod"][:100] if segments else "",
            "entities": extract_entities_from_en(en_full),
            "segments": segments,
            "raw_servit_refined": cs_refined,
            "negative_conditions": [],
            "dependencies": {"explicit": [], "hidden_or_axiomatic": []},
            "footnotes": [],
        }

        dataset["propositions"].append(prop_obj)
        with open(OUT_PATH, "w", encoding="utf-8") as f:
            json.dump(dataset, f, ensure_ascii=False, indent=2)

        print(f"[{pid:4s}] OCR={t_ocr:.1f}s | MOD({len(segments)} steps)={t_mod:.1f}s | title={prop_obj['title_cs'][:65]}", flush=True)

    print(f"ALL DONE: {len(dataset['propositions'])} propositions in {time.time()-t_all:.1f}s -> {OUT_PATH}", flush=True)


if __name__ == "__main__":
    main()
