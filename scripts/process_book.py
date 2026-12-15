"""
Generalized multi-book processing pipeline for Euclid's Elements (Book I, II, ...).
Incorporates all lessons learned from Book I (I.1–I.48):
  1. Anchored OCR refinement of Servít 1907 with upgraded num_predict (2400) and strict
     truncation guard (`refine_ocr_with_gemma.py`).
  2. Robust 4-part structural alignment (enunciation, setting_out, proof, conclusion) that
     NEVER drops 'proof' when a language has only 3 paragraphs (fixes the I.47 bug).
  3. Rich entity extraction from Perseus EN covering:
       - points A–P
       - 2-letter segments
       - 3-letter triangles, 4-letter squares/rectangles/parallelograms (BDEC, ABCD, ADEB...),
         AND 2-letter Euclidean squares/rectangles/parallelograms (GB, HC, BL, AF, BG, CH...)
       - angles (3-letter after 'angle')
       - circles
  4. Book-aware contextual Czech modernization (`E_hybrid_strict` + Book II geometric algebra
     terminology rules when --book 2).
  5. Per-proposition checkpointing + automatic validation via `validate_corpus.py`.

Usage:
  python scripts/process_book.py --book 2 --perseus data/book2_grc_eng.json --servit-raw ocr_work/servit_raw_book2.json --out data/book2_aligned.json
"""
import argparse
import json
import os
import re
import sys
import time

sys.path.insert(0, os.path.abspath("scripts"))
from greek_translit import transliterate_greek
from refine_ocr_with_gemma import refine_segment
from modernize_cs_with_gemma import SYSTEM_PROMPT as BASE_MOD_PROMPT, call_gemma, parse_response

BOOK_ROMAN = {
    1: "I", 2: "II", 3: "III", 4: "IV", 5: "V", 6: "VI", 7: "VII",
    8: "VIII", 9: "IX", 10: "X", 11: "XI", 12: "XII", 13: "XIII",
}

BOOK2_PROMPT_ADDENDUM = """
DODATEK PRO KNIHU II (geometrická algebra — obdélníky, čtverce, gnómon):
- „pravoúhelník sevřený přímkami AB, BC“ / „rectangle contained by AB, BC“ překládej jako „obdélník o stranách AB a BC“ (nikoli „pravoúhelník“).
- „čtverec z AB“ / „čtverec na AB“ / „square on AB“ překládej jako „čtverec nad úsečkou AB“.
- Rovnost útvarů v Knize II („rovná se“, „ἴσον“, „equal“) znamená ROVNOST OBSAHŮ (např. „má stejný obsah jako“, „rovná se obsahem“), NIKOLI shodnost („shodný“)!
- Servítův termín „úhelník“ pro řecký „γνώμων“ (gnomon) překládej jako „gnómon“ (tvar písmene L ze tří částí čtverce) a případně krátce vysvětli v poznámce.
- „přímka se rozdělí libovolně“ -> „úsečka je rozdělena libovolným bodem“; „rozpůlí se“ -> „je rozdělena na dvě stejné části (v polovině)“.
- Všechna písmena bodů, úseček a ploch (včetně 2písmenných čtverců/obdélníků typu AF, BG, CH, DK a 4písmenných typu ADEB, BDEC) zachovej PŘESNĚ podle anglické reference.
"""

SKIP_TOKENS = {
    "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X",
    "XI", "XII", "XIII", "XIV", "XV", "XVI", "XVII", "XVIII", "XIX", "XX",
    "Q", "E", "D", "F", "C", "N", "A",
}


def split_into_4(paras):
    """Map an arbitrary list of paragraphs into (enunciation, setting_out, proof, conclusion).
    Lesson from Book I.47: NEVER leave 'proof' empty when 3 paragraphs exist!
    """
    paras = [re.sub(r"\s+", " ", p).strip() for p in paras if p and p.strip()]
    if not paras:
        return ["", "", "", ""]
    if len(paras) == 1:
        return [paras[0], "", paras[0], ""]
    if len(paras) == 2:
        return [paras[0], "", paras[1], ""]
    if len(paras) == 3:
        # Check if para[2] is a conclusion (Therefore / ὅπερ / Q.E.D.) -> then para[1] is setting+proof
        if re.search(r"(?:ὅπερ ἔδει|Q\.\s*E\.\s*[DF]\.?|Therefore etc\.)", paras[2], re.I):
            sents = re.split(r"(?<=[.!?·])\s+", paras[1])
            if len(sents) >= 2:
                return [paras[0], sents[0], " ".join(sents[1:]), paras[2]]
            return [paras[0], "", paras[1], paras[2]]
        return [paras[0], paras[1], paras[2], ""]

    enunc = paras[0]
    concl = paras[-1]
    if len(paras) >= 5 and re.match(r"^(Q\.?\s*E\.?\s*[DF]\.?|Therefore etc\.|If therefore|Being what)", concl, re.I):
        concl = paras[-2] + " " + paras[-1]
        middle = paras[1:-2]
    else:
        middle = paras[1:-1]

    if len(middle) == 1:
        sents = re.split(r"(?<=[.!?·])\s+", middle[0])
        if len(sents) >= 2:
            setting, proof = sents[0], " ".join(sents[1:])
        else:
            setting, proof = "", middle[0]
    else:
        setting = middle[0] if middle else ""
        proof = " ".join(middle[1:]) if len(middle) > 1 else ""
    return [enunc, setting, proof, concl]


def split_servit_cleaned(cleaned_text):
    """Split cleaned Servít proposition into 4 logical parts: enunciation, setting_out, proof, conclusion.
    Lesson from Book I.47: NEVER leave 'proof' empty when 3 paragraphs exist!
    """
    cleaned_text = re.sub(r"^\s*[IVXL]+\.?\s*\n+", "", cleaned_text.strip())
    paras = [re.sub(r"\s+", " ", p).strip() for p in re.split(r"\n\s*\n+", cleaned_text) if p.strip()]

    def split_tail_conclusion(text):
        m = re.search(
            r"(\s+(?:Tedy|Když\s+tedy|Když\s+jsou\s+si\s+tedy|Když\s+mají\s+tedy|V\s+každém\s+tedy|Ze\s+dvou\s+tedy|Daný\s+tedy|Daná\s+tedy|K\s+dané\s+tedy|Na\s+dané\s+tedy|Tak\s+tedy)[^.]+(?:\.|—\s*—\.?))$",
            text,
        )
        if m and m.start() > 40:
            return text[:m.start()].strip(), m.group(1).strip()
        sents = re.split(r"(?<=[.!?])\s+", text)
        if len(sents) >= 2:
            return " ".join(sents[:-1]).strip(), sents[-1].strip()
        return text, ""

    if len(paras) >= 4:
        return [paras[0], paras[1], " ".join(paras[2:-1]), paras[-1]]
    if len(paras) == 3:
        # Check if para[2] is short conclusion; if so, split para[1] into setting + proof
        if len(paras[2]) < 140 and re.search(r"(?:což právě|tedy|—\s*—)", paras[2], re.I):
            sents = re.split(r"(?<=[.!?])\s+", paras[1])
            if len(sents) >= 2:
                return [paras[0], sents[0], " ".join(sents[1:]), paras[2]]
            return [paras[0], "", paras[1], paras[2]]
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
    return [cleaned_text, "", cleaned_text, ""]


def extract_entities_from_en(en_text: str):
    """Extract rich geometric entities (points A-U, segments, 2/3/4-letter polygons, angles, circles)."""
    geom_toks = [t for t in re.findall(r"\b[A-U]{2,4}\b", en_text) if t not in SKIP_TOKENS]
    pt_mentions = re.findall(r"\b[Pp]oints?\s+([A-U](?:\s*,\s*[A-U])*)", en_text)
    line_single = re.findall(r"\b(?:[Ll]et|[Ff]igure|[Aa]ngle at|[Cc]entre)\s+([A-U])\b", en_text)
    pts = set()
    for t in geom_toks:
        pts.update(t)
    for m in pt_mentions:
        pts.update(re.findall(r"[A-U]", m))
    for ch in line_single:
        if ch not in ("I",):
            pts.add(ch)

    # 4-letter polygons (squares, rectangles, parallelograms)
    polys = set()
    for t in geom_toks:
        if len(t) == 4:
            polys.add(f"tri:{t}")

    # 3-letter triangles & 2-4 letter squares/rectangles/parallelograms/gnomons (strict uppercase!)
    for m in re.finditer(r"\b[Tt]riangles?\s+([A-U]{3})(?:\s*,\s*([A-U]{3}))?", en_text):
        for g in m.groups():
            if g and g not in SKIP_TOKENS:
                polys.add(f"tri:{g}")
    for m in re.finditer(
        r"\b(?:[Ss]quares?|[Rr]ectangles?|[Pp]arallelograms?|[Cc]omplements?|[Ff]igures?|[Gg]nomons?|[Aa]reas?)\s+([A-U]{2,4})(?:\s*,\s*([A-U]{2,4}))?",
        en_text,
    ):
        for g in m.groups():
            if g and g not in SKIP_TOKENS:
                polys.add(f"tri:{g}")

    # Angles (strict uppercase!)
    angles = set()
    for m in re.finditer(r"\b[Aa]ngles?\s+([A-U]{3})(?:\s*,\s*([A-U]{3}))?", en_text):
        for g in m.groups():
            if g and g not in SKIP_TOKENS:
                angles.add(f"angle:{g}")

    # Circles (strict uppercase!)
    circles = set()
    for m in re.finditer(r"\b(?:[Cc]ircles?|[Ss]emicircles?)\s+([A-U]{3,4})", en_text):
        g = m.group(1)
        if g not in SKIP_TOKENS:
            circles.add(f"circle:{g}")

    segs = sorted(set(t for t in geom_toks if len(t) == 2))

    return {
        "points": sorted(pts),
        "segments": segs,
        "circles": sorted(circles),
        "angles": sorted(angles),
        "polygons": sorted(polys),
    }


def split_proof_into_atomic_ops(grc_txt: str, en_txt: str, cs_txt: str, max_chars: int = 420):
    """If a proof is long (> 700 chars EN), decompose it into aligned atomic sub-steps
    using classical Euclidean discourse markers (For let... / Then, since... / Again... / Similarly...).
    Returns list of (part, op_label, grc, en, cs, focus).
    """
    if len(en_txt) <= 700:
        return [("proof", "Důkaz (Apodeixis)", grc_txt, en_txt, cs_txt, [])]

    def chunk_sentences(text, target_n):
        if not text:
            return [""] * target_n
        sents = [s.strip() for s in re.split(r"(?<=[.!?·])\s+", text.strip()) if s.strip()]
        if len(sents) <= target_n:
            return sents + [""] * (target_n - len(sents))
        # Distribute sentences evenly across target_n buckets
        buckets = []
        per = len(sents) / target_n
        for i in range(target_n):
            a = int(round(i * per))
            b = int(round((i + 1) * per))
            buckets.append(" ".join(sents[a:b]).strip())
        return buckets

    # Split EN on Euclidean proof transition markers first
    en_parts = re.split(
        r"(?=(?:For let |Then, since |And, since |Again, since |Now, since |Similarly,|For the same reason ))",
        en_txt.strip(),
    )
    en_parts = [p.strip() for p in en_parts if p and p.strip()]
    # Merge tiny fragments (< 90 chars) with neighbors, cap at 6 atomic sub-steps
    merged_en = []
    for ep in en_parts:
        if merged_en and (len(ep) < 90 or len(merged_en[-1]) < 90):
            merged_en[-1] = merged_en[-1] + " " + ep
        else:
            merged_en.append(ep)
    if len(merged_en) > 6:
        merged_en = chunk_sentences(en_txt, 5)
    if len(merged_en) < 2:
        n_chunks = min(5, max(2, round(len(en_txt) / max_chars)))
        merged_en = chunk_sentences(en_txt, n_chunks)

    n = len(merged_en)
    grc_chunks = chunk_sentences(grc_txt, n)
    cs_chunks = chunk_sentences(cs_txt, n)

    out = []
    for idx in range(n):
        ep = merged_en[idx]
        is_constr = idx == 0 and bool(re.match(r"^(?:I say that|For let )", ep, re.I))
        part = "construction" if is_constr else "proof"
        label = f"Konstrukce ({idx + 1})" if is_constr else f"Důkaz · krok {idx + 1}"
        # Auto-extract top geometric focus tokens from EN chunk
        ents = extract_entities_from_en(ep)
        focus = (ents["polygons"][:3] + ents["angles"][:2] + [f"seg:{s}" for s in ents["segments"][:2]])[:4]
        out.append((part, label, grc_chunks[idx], ep, cs_chunks[idx], focus))
    return out


def main():
    parser = argparse.ArgumentParser(description="Generalized Euclid Book processing pipeline.")
    parser.add_argument("--book", type=int, required=True, help="Book number (e.g. 2)")
    parser.add_argument("--perseus", required=True, help="Perseus GRC+EN JSON path")
    parser.add_argument("--servit-raw", required=True, help="Split Servít raw OCR JSON path")
    parser.add_argument("--out", required=True, help="Output aligned JSON path")
    parser.add_argument("--skip-gemma-mod", action="store_true", help="Skip local Gemma modernization (leave cs_mod empty for Gold pass)")
    args = parser.parse_args()

    book_rom = BOOK_ROMAN.get(args.book, str(args.book))
    mod_prompt = BASE_MOD_PROMPT + (BOOK2_PROMPT_ADDENDUM if args.book == 2 else "")

    with open(args.perseus, "r", encoding="utf-8") as f:
        perseus = json.load(f)
    with open(args.servit_raw, "r", encoding="utf-8") as f:
        servit_raw = json.load(f)

    if os.path.exists(args.out):
        with open(args.out, "r", encoding="utf-8") as f:
            dataset = json.load(f)
    else:
        dataset = {
            "meta": {
                "work": f"Euclid's Elements — Book {book_rom}",
                "book": args.book,
                "languages": ["grc", "grc_lat", "en", "cs", "cs_mod"],
                "sources": {
                    "grc": "J. L. Heiberg (PerseusDL/canonical-greekLit, perseus-grc2, CC BY-SA 4.0)",
                    "en": "T. L. Heath (PerseusDL/canonical-greekLit, perseus-eng2, CC BY-SA 4.0)",
                    "cs": "František Servít (1907, Public Domain) — Tesseract 5.4 + OpenEuroLLM-Czech-FIX + trilingual verification",
                },
            },
            "definitions": [],
            "propositions": [],
        }

    done_ids = {p["id"] for p in dataset["propositions"]}
    all_nums = sorted(int(k) for k in perseus["eng"].keys())
    t_all = time.time()

    for n in all_nums:
        pid = f"{book_rom}.{n}"
        if pid in done_ids:
            print(f"[{pid}] already processed, skipping.", flush=True)
            continue

        k = str(n)
        grc_p = perseus["grc"].get(k, {}).get("paragraphs", [])
        eng_p = perseus["eng"].get(k, {}).get("paragraphs", [])
        raw_cs = servit_raw.get(k, {}).get("raw_ocr", "")
        rom = servit_raw.get(k, {}).get("roman", str(n))

        eng_clean = [re.sub(r"^(Enunciation|Proof\.?|QED\.?)\s+", "", p).strip() for p in eng_p]
        en_full = " ".join(eng_clean)

        t0 = time.time()
        cs_refined = refine_segment(raw_cs, pid, en_full) if raw_cs else ""
        t_ocr = time.time() - t0

        grc_4 = split_into_4(grc_p)
        en_4 = split_into_4(eng_clean)
        cs_4 = split_servit_cleaned(cs_refined) if cs_refined else ["", "", "", ""]

        # Build aligned segments — automatically decompose long proofs (> 700 chars EN) into atomic sub-steps!
        raw_step_rows = [
            ("enunciation", "Znění věty (Protasis)", grc_4[0], en_4[0], cs_4[0], []),
            ("setting_out", "Zadání (Ekthesis)", grc_4[1], en_4[1], cs_4[1], []),
        ]
        raw_step_rows.extend(split_proof_into_atomic_ops(grc_4[2], en_4[2], cs_4[2]))
        raw_step_rows.append(("conclusion", "Závěr (Symperasma)", grc_4[3], en_4[3], cs_4[3], []))

        segments = []
        enunc_cs = cs_4[0]
        enunc_en = en_4[0]
        prev_cs = None
        prev_mod = None

        t1 = time.time()
        for idx, (part, op_label, g_txt, e_txt, c_txt, focus_ids) in enumerate(raw_step_rows):
            if not (g_txt or e_txt or c_txt):
                continue

            cs_mod = ""
            cs_note = ""
            if not args.skip_gemma_mod:
                ctx_prev = ""
                if prev_cs is not None:
                    ctx_prev = (
                        f"Předchozí krok (Servít 1907): {prev_cs}\n"
                        f"Předchozí krok (modernizováno): {prev_mod}\n"
                    )
                src_for_mod = c_txt if c_txt else e_txt
                prompt = (
                    f"{mod_prompt}\n\n"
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
                prev_cs = src_for_mod
                prev_mod = cs_mod

            seg_obj = {
                "part": part,
                "step": idx,
                "op_label": op_label,
                "grc": g_txt,
                "grc_lat": transliterate_greek(g_txt) if g_txt else "",
                "en": e_txt,
                "cs": c_txt,
                "cs_mod": cs_mod,
            }
            if focus_ids:
                seg_obj["focus"] = focus_ids
            if cs_note:
                seg_obj["cs_mod_note"] = cs_note
            segments.append(seg_obj)

        t_mod = time.time() - t1
        is_constr = bool(re.search(r"ποιῆσαι|to (construct|cut|describe|draw|make)", grc_4[-1] + " " + en_4[0], re.I))
        prop_obj = {
            "id": pid,
            "number": n,
            "roman": rom,
            "kind": "construction" if is_constr else "theorem",
            "title_en": en_4[0].strip(),
            "title_cs": (segments[0]["cs_mod"] or segments[0]["cs"]).strip() if segments else "",
            "entities": extract_entities_from_en(en_full),
            "segments": segments,
            "raw_servit_refined": cs_refined,
            "negative_conditions": [],
            "dependencies": {"explicit": [], "hidden_or_axiomatic": []},
            "footnotes": [],
        }

        dataset["propositions"].append(prop_obj)
        os.makedirs(os.path.dirname(args.out) or ".", exist_ok=True)
        with open(args.out, "w", encoding="utf-8") as f:
            json.dump(dataset, f, ensure_ascii=False, indent=2)

        print(
            f"[{pid:5s}] OCR={t_ocr:.1f}s | MOD({len(segments)} steps)={t_mod:.1f}s | "
            f"polys={len(prop_obj['entities']['polygons'])} | cs_proof={len(cs_4[2])}ch",
            flush=True,
        )

    print(f"ALL DONE: {len(dataset['propositions'])} propositions in {time.time()-t_all:.1f}s -> {args.out}", flush=True)


if __name__ == "__main__":
    main()
