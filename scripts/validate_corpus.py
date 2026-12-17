"""
Automated corpus validation & analytical quality-control script for Euclid's Elements
trilingual + transliterated + modernized datasets (Books I, II, ...).

Upgraded with lessons from Book I (I.1–I.48) audit & Book II geometric algebra:
  1. Presence and non-truncation of all 5 text layers (grc, grc_lat, en, cs, cs_mod),
     including explicit check that the 'proof' (Apodeixis) segment exists and is non-empty
     and that Servít CS is not truncated relative to EN.
  2. OCR / LLM artifact detection (garbled digits-in-letters, stray X/NA, broken Roman refs).
  3. Geometric symbol & entity consistency across EN, CS, CS_MOD supporting 1–4 letter labels
     up to P (points A–P, 2-letter Euclidean squares/rectangles, 3-letter triangles/angles,
     4-letter squares/parallelograms like BDEC, ABCD, ADEB, KFLM).
  4. Angle ∠ vs. triangle △ swap detection.
  5. Cross-language mathematical sanity checks (equilateral vs isosceles, hallucinated
     parallels, area equality vs congruence 'shodný' in Book I.35–41 and Book II,
     Pythagoras 'subtending', truncation detection).
  6. Polygon / square / rectangle entity coverage check (flags polygons named in EN that
     are missing from prop['entities']['polygons']).
  7. Footnote integrity and negative-condition / dependency metadata coverage.
"""
import json
import re
import sys

OCR_ARTIFACT_PATTERNS = [
    (re.compile(r"\b(?!2R\b)[0-9][A-U]\b|\b[A-U][0-9]\b"), "Číslice smíchaná s geometrickým písmenem (OCR artefakt)"),
    (re.compile(r"\b(GXKL|AFF|ZPF|DEZF|DFEÉ|A4B|A4C|A4BG|DJ|A48C|EFGC)\b"), "Známý OCR překlep v geometrických písmenech"),
    (re.compile(r"(?:^|\s)[Xx]\s+[A-U]{3}\b"), "Podezřelý znak X před trojicí písmen (pravděpodobně ∠)"),
    (re.compile(r"\bNA\s+[A-U]{3}\b"), "Podezřelý znak NA před trojicí písmen (pravděpodobně △)"),
    (re.compile(r"—=|==|>>|\+\+|\+-|-\+"), "Neopravený matematický operátor z OCR (—=, ==, >>, ++)"),
    (re.compile(r"[£©$%]|(?<!\|)\|(?!\|)"), "Podezřelý OCR znak (£, ©, $, %, |)"),
    (re.compile(r"[\u0400-\u04FF]"), "Znak cyrilice prosáklý z OCR do českého textu"),
    (re.compile(r"[a-záčďéěíňóřšťúůýž]-\s+[a-záčďéěíňóřšťúůýž]"), "Neopravené rozdělení slova na konci řádku z OCR"),
    (re.compile(r"\b(?:xui|xvr|xviit|xxm|xxrv|xxvir|xxvr|xxxrv|xxxvn|xxxvr|xxyviir|xv1|xx11)\b", re.I), "Zkomolená římská číslice v odkazu z OCR"),
]

MOD_STYLE_PATTERNS = [
    (re.compile(r"</?[a-zA-Z][^>]*>|prázdné", re.I), "Zbytkový HTML tag nebo placeholder '<prázdné>' v cs_mod"),
    (re.compile(r"\b(ježto|buďtež|budiž|ležiž|odníti|odňata|odejmi|vykonati|sestrojiti|zříditi|pravím)\b", re.I), "Přežívající archaismus z r. 1907 v cs_mod"),
    (re.compile(r"\bsestrojeď\w*|\bsestroje\b|\bje-li dány\b|\btaková délky\b|\bs těžištěm\b|\btěžištěm kružnic", re.I), "Známý gramatický/věcný úlet 8B modelu v cs_mod"),
    (re.compile(r"\bpoloměr\w*\s+úhl\w*|\búsečk\w*\s+omezen\w*|\brovnostranných úhl", re.I), "Nesmyslný geometrický termín v cs_mod"),
    (re.compile(r"\b(koncovk\w*|zhotovíme|Prohlásím|Říci budu|Společná poznámka|bude kryt\b|kryt s\b|kongruentní|poločář\w*|záramen\w*|K\.\s*E\.\s*F\.|Q\.\s*E\.\s*[DF]\.?)", re.I), "Nevhodný překlad / kalk nebo latinské Q.E.D./Q.E.F. v cs_mod"),
    (re.compile(r"\[C\.N\.|\[Post\.|\[Def\.|\[I+\.\s*\d+", re.I), "Prosáklá anglická značka z EN reference do cs_mod"),
    (re.compile(r"I+\.\s*(?:xxxrv|xxxvn|xui111|xx11|xxvIr)", re.I), "Přežívající OCR zkomolenina římské číslice v cs_mod"),
]

ALLOWED_UPPER = {
    "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X",
    "XI", "XII", "XIII", "XIV", "XV", "XVI", "XVII", "XVIII", "XIX", "XX",
    "Q", "E", "D", "F", "C", "N", "QED", "QEF", "CN", "II",
}


GRC_TO_LAT_DEFAULT = {
    "Α": "A", "Β": "B", "Γ": "C", "Δ": "D", "Ε": "E",
    "Ζ": "F", "Η": "G", "Θ": "H", "Κ": "K", "Λ": "L", "Μ": "M",
    "Ν": "N", "Ξ": "O", "Ο": "P", "Π": "Q", "Ρ": "R", "Σ": "S", "Τ": "T", "Υ": "U",
}


def extract_grc_geom_points(grc_text: str, letter_map=None):
    lmap = letter_map or GRC_TO_LAT_DEFAULT
    pts = set()
    for tok in re.findall(r"[ΑΒΓΔΕΖΗΘΚΛΜΝΞΟΠΡΣΤΥ]{2,4}", grc_text or ""):
        for ch in tok:
            if ch in lmap:
                pts.add(lmap[ch])
    return pts


def extract_geom_letters(text: str):
    return set(re.findall(r"\b[A-U]{2,4}\b", text))


def detect_book_number(pid: str) -> int:
    m = re.match(r"^([IVX]+)\.", pid)
    if not m:
        return 1
    rom = m.group(1)
    rom_map = {
        "I": 1, "II": 2, "III": 3, "IV": 4, "V": 5, "VI": 6, "VII": 7,
        "VIII": 8, "IX": 9, "X": 10, "XI": 11, "XII": 12, "XIII": 13,
    }
    return rom_map.get(rom, 1)


def validate_dataset(path="data/book1_prop1_10_aligned.json"):
    with open(path, "r", encoding="utf-8") as f:
        data = json.load(f)

    report = {
        "file": path,
        "propositions_checked": len(data["propositions"]),
        "errors": [],
        "warnings": [],
        "stats": {},
    }

    total_segments = 0
    total_footnotes = 0
    total_foundations = 0

    # 0. Validate foundations (definitions, postulates, common_notions) if present
    found = data.get("foundations", {})
    for grp_name in ("definitions", "postulates", "common_notions"):
        for item in found.get(grp_name, []):
            total_foundations += 1
            fid = item.get("id", f"{grp_name}#{item.get('number')}")
            for layer in ("grc", "grc_lat", "en", "cs", "cs_mod"):
                if not item.get(layer, "").strip():
                    report["errors"].append(f"[{fid}] Chybí vrstva '{layer}' v základech ({grp_name}).")

    for prop in data["propositions"]:
        pid = prop["id"]
        book_num = detect_book_number(pid)
        ents = prop.get("entities", {})
        allowed_pts = set(ents.get("points", []))
        for s in ents.get("segments", []):
            allowed_pts.update(s)
        for c in ents.get("circles", []):
            allowed_pts.update(c.split("|")[-1])
        for p_item in ents.get("polygons", []):
            allowed_pts.update(p_item.split(":")[-1])
        for a_item in ents.get("angles", []):
            allowed_pts.update(a_item.split(":")[-1])

        p_errors = 0
        p_warnings = 0

        if not prop.get("negative_conditions"):
            report["warnings"].append(f"[{pid}] Chybí definice negativních podmínek (negative_conditions).")
            p_warnings += 1

        if "dependencies" not in prop:
            report["warnings"].append(f"[{pid}] Chybí vazby na vnořené konstrukce / věty (dependencies).")
            p_warnings += 1

        # Verify proof segment exists & check granularity of long proofs (> 700 chars in 1 step)
        parts_present = {s.get("part") for s in prop["segments"]}
        if "proof" not in parts_present:
            report["errors"].append(f"[{pid}] CHYBÍ segment 'proof' (Apodeixis) — pravděpodobně špatný rozpad odstavců!")
            p_errors += 1

        proof_steps = [s for s in prop["segments"] if s.get("part") in ("construction", "proof")]
        proof_en_chars = sum(len(s.get("en", "")) for s in proof_steps)
        if proof_en_chars > 700 and len(proof_steps) < 2:
            report["warnings"].append(
                f"[{pid}] Dlouhý nerozložený důkaz ({proof_en_chars} znaků EN v {len(proof_steps)} kroku) — "
                f"doporučeno rozložit na atomické operace (op_label, claim, focus)."
            )
            p_warnings += 1
        for ps in proof_steps:
            if ps.get("op_label") and not ps.get("claim"):
                report["warnings"].append(f"[{pid}#step{ps['step']}] Atomický krok má op_label, ale chybí mu 'claim' (tvrzení kroku).")
                p_warnings += 1

        footnotes = prop.get("footnotes", [])
        total_footnotes += len(footnotes)

        prop_en_full = " ".join(s.get("en", "") for s in prop["segments"])
        prop_en_low = prop_en_full.lower()

        # Check GRC <-> Latin geometric point-set alignment across the proposition
        prop_grc_full = " ".join(s.get("grc", "") for s in prop["segments"])
        prop_mod_full = " ".join(s.get("cs_mod", "") for s in prop["segments"])
        grc_pts = extract_grc_geom_points(prop_grc_full, prop.get("letter_map"))
        mod_pts = {ch for tok in extract_geom_letters(prop_mod_full) if tok not in ALLOWED_UPPER for ch in tok}
        missing_in_mod = sorted((grc_pts & allowed_pts) - mod_pts)
        if len(missing_in_mod) >= 3:
            report["warnings"].append(
                f"[{pid}] GRC↔CS_MOD nesoulad písmen: řečtina+EN používají body {missing_in_mod}, které chybí v cs_mod."
            )
            p_warnings += 1

        # Check 4-letter polygon coverage in entities
        en_4polys = set(re.findall(r"\b[A-U]{4}\b", prop_en_full)) - ALLOWED_UPPER
        known_polys = {p_item.split(":")[-1] for p_item in ents.get("polygons", [])}
        known_poly_sorted = {"".join(sorted(k)) for k in known_polys}
        for p4 in sorted(en_4polys):
            if "".join(sorted(p4)) not in known_poly_sorted:
                report["warnings"].append(
                    f"[{pid}] 4písmenný útvar '{p4}' v EN chybí v entities.polygons (může zhoršit zvýraznění čtverců/rovnoběžníků)."
                )
                p_warnings += 1

        for seg in prop["segments"]:
            total_segments += 1
            loc = f"{pid}#step{seg['step']}({seg['part']})"

            # 1. Presence of all 5 layers
            for layer in ("grc", "grc_lat", "en", "cs", "cs_mod"):
                val = seg.get(layer, "").strip()
                if not val:
                    report["errors"].append(f"[{loc}] Chybí vrstva '{layer}'.")
                    p_errors += 1

            # 2. Truncation check (cs vs en AND cs_mod vs cs)
            cs_len = len(seg.get("cs", ""))
            mod_len = len(seg.get("cs_mod", ""))
            en_len = len(seg.get("en", ""))
            if seg["part"] == "proof" and en_len > 250 and cs_len > 0:
                cs_en_ratio = cs_len / en_len
                if cs_en_ratio < 0.45:
                    report["warnings"].append(
                        f"[{loc}] Servítův cs důkaz je podezřele krátký oproti EN ({cs_len}/{en_len} znaků, poměr {cs_en_ratio:.2f}) — zkontrolujte uříznutí OCR/Gemma!"
                    )
                    p_warnings += 1
            if cs_len > 40 and mod_len > 0:
                ratio = mod_len / cs_len
                if ratio < 0.45:
                    report["warnings"].append(f"[{loc}] cs_mod je podezřele krátké oproti cs ({mod_len}/{cs_len} znaků, poměr {ratio:.2f}).")
                    p_warnings += 1
                elif ratio > 2.3:
                    report["warnings"].append(f"[{loc}] cs_mod je podezřele dlouhé oproti cs ({mod_len}/{cs_len} znaků, poměr {ratio:.2f}).")
                    p_warnings += 1

            # 3. OCR artifact scan on cs and cs_mod
            for layer in ("cs", "cs_mod"):
                txt = seg.get(layer, "")
                for pat, msg in OCR_ARTIFACT_PATTERNS:
                    m = pat.search(txt)
                    if m:
                        report["errors"].append(f"[{loc}] ({layer}) {msg}: '{m.group(0)}'")
                        p_errors += 1

            # 4. Geometric letter drift check (supports 2–4 letter polygons & points A–P)
            for layer in ("cs", "cs_mod"):
                txt = seg.get(layer, "")
                for tok in extract_geom_letters(txt):
                    if tok in ALLOWED_UPPER:
                        continue
                    unknown = [ch for ch in tok if ch not in allowed_pts]
                    if unknown:
                        report["warnings"].append(
                            f"[{loc}] ({layer}) Neznámé geometrické označení '{tok}' (písmena mimo abecedu věty {sorted(allowed_pts)})."
                        )
                        p_warnings += 1

            # 5. Angle ∠ vs triangle △ swap detection
            cs_ang = set(re.findall(r"∠\s*([A-P]{3})", seg.get("cs", "")))
            cs_tri = set(re.findall(r"△\s*([A-P]{3})|trojúhelník\w*\s+([A-P]{3})", seg.get("cs", "")))
            cs_tri = {a or b for a, b in cs_tri}
            mod_ang = set(re.findall(r"∠\s*([A-P]{3})|úh\w+\s+([A-P]{3})", seg.get("cs_mod", "")))
            mod_ang = {a or b for a, b in mod_ang}
            mod_tri = set(re.findall(r"△\s*([A-P]{3})", seg.get("cs_mod", "")))
            swapped = (cs_ang - cs_tri) & (mod_tri - mod_ang)
            if swapped:
                report["errors"].append(f"[{loc}] Záměna symbolu ∠ -> △ v cs_mod pro {sorted(swapped)}!")
                p_errors += 1

            # 6. Modern Czech style & archaism checks on cs_mod
            mod_txt = seg.get("cs_mod", "")
            for pat, msg in MOD_STYLE_PATTERNS:
                m = pat.search(mod_txt)
                if m:
                    report["warnings"].append(f"[{loc}] {msg}: '{m.group(0)}'")
                    p_warnings += 1
            if re.search(r"\bkruh\w*", mod_txt, re.I) and not re.search(r"\bkružnic\w*", mod_txt, re.I):
                report["warnings"].append(f"[{loc}] V cs_mod použito 'kruh' místo 'kružnice'.")
                p_warnings += 1

            # 7. Cross-language mathematical sanity checks (Book I + Book II)
            en_low = seg.get("en", "").lower()
            mod_low = mod_txt.lower()
            if "equilateral" in en_low and "rovnoramenn" in mod_low and "isosceles" not in en_low:
                report["errors"].append(f"[{loc}] MATEMATICKÁ CHYBA: v EN je 'equilateral' (rovnostranný), ale cs_mod píše 'rovnoramenný'!")
                p_errors += 1
            if "rovnoběžn" in mod_low and "parallel" not in prop_en_low:
                report["errors"].append(f"[{loc}] MATEMATICKÁ CHYBA: cs_mod halucinuje 'rovnoběžné', ačkoli v EN větě není 'parallel'!")
                p_errors += 1
            if re.search(r"\bstřídavě\b", mod_low) and "alternate" not in prop_en_low:
                report["warnings"].append(f"[{loc}] Falešný přítel 'střídavě' v cs_mod (v EN není 'alternate angles', má být 'po řadě').")
                p_warnings += 1
            if "subtending the right angle" in en_low and re.search(r"která svírá pravý úhel", mod_low):
                report["errors"].append(f"[{loc}] FATÁLNÍ MATEMATICKÁ CHYBA: 'subtending the right angle' přeloženo jako 'svírá pravý úhel'!")
                p_errors += 1
            # Area equality vs congruence check (Book I.35–41 and Book II area theorems)
            is_area_thm = (book_num == 1 and prop["number"] in range(35, 42)) or (book_num == 2 and prop["number"] in range(1, 14))
            if is_area_thm and seg["part"] in ("enunciation", "conclusion") and re.search(r"\bshodn[éáý]\b", mod_low):
                report["errors"].append(f"[{loc}] MATEMATICKÁ CHYBA (obsah vs. shodnost): věta {pid} dokazuje rovnost OBSAHŮ, nikoli shodnost útvarů!")
                p_errors += 1
            # Truncation check on cs_mod
            cs_ends_sent = bool(re.search(r"[.!?»)\]]$", seg.get("cs", "").strip())) if seg.get("cs", "").strip() else True
            if mod_txt and cs_ends_sent and not re.search(r"[.!?»)\]]$", mod_txt.strip()):
                report["errors"].append(f"[{loc}] OŘÍZNUTÝ VÝSTUP (truncation): cs_mod končí uprostřed věty ('...{mod_txt[-35:]}')!")
                p_errors += 1
            if seg["part"] == "enunciation" and not re.search(r"\b[A-U]{2,4}\b", seg.get("cs", "")) and re.search(r"\b[A-U]{2,4}\b", mod_txt):
                report["warnings"].append(f"[{loc}] V obecném znění věty (enunciation) cs_mod halucinuje konkrétní písmena bodů!")
                p_warnings += 1

            # 8. Systematic Servít appendix, printer-signature & corrupted-conclusion guards (Books I–XIII)
            cs_raw = seg.get("cs", "").strip()
            if re.search(r"\bJiné\s+důkazy\b|\bKn\.\s*[IVXL]+\.", cs_raw, re.I):
                report["errors"].append(f"[{loc}] PŘILEPENÝ DODATEK v cs (např. 'Jiné důkazy' / 'Kn. ...') — ustřihněte v split_servit pomocí servit_cleaner.py!")
                p_errors += 1
            if re.search(r"(?:^|\s)\d{1,2}\*(?:\s|$)", cs_raw):
                report["errors"].append(f"[{loc}] TISKOVÁ SIGNATURA ARCHU v cs ('{cs_raw[-12:]}') — odstraňte v servit_cleaner.py!")
                p_errors += 1
            if seg["part"] == "conclusion" and cs_raw and len(cs_raw) < 8:
                report["errors"].append(f"[{loc}] POŠKOZENÝ ZÁVĚR v cs (jen {len(cs_raw)} znaků: '{cs_raw}') — pravděpodobně osamocený znak z obrázku/signatury!")
                p_errors += 1
            if seg["part"] in ("construction", "proof") and en_len > 150 and cs_len > 500 and (cs_len / en_len) > 2.6:
                report["warnings"].append(f"[{loc}] Servítův cs krok je podezřele dlouhý oproti EN ({cs_len}/{en_len} znaků) — zkontrolujte přilepený text či dodatek!")
                p_warnings += 1

        # 9. Duplicate Servít 'cs' paragraph across distinct steps of the same proposition
        seen_cs = {}
        for seg in prop["segments"]:
            cs_norm = re.sub(r"\s+", " ", seg.get("cs", "").strip())
            if len(cs_norm) >= 45:
                if cs_norm in seen_cs:
                    report["errors"].append(
                        f"[{pid}#step{seg['step']}({seg['part']})] DUPLICITNÍ Servítův text cs (shodný se step{seen_cs[cs_norm]}) — zkontrolujte rozdělení kroků!"
                    )
                    p_errors += 1
                else:
                    seen_cs[cs_norm] = seg["step"]

        # 10. Guard against template 'undefined' bugs (missing roman / footnote source / literal 'undefined')
        if not prop.get("roman"):
            report["errors"].append(f"[{pid}] Chybí pole 'roman' (v UI by zobrazilo 'undefined.').")
            p_errors += 1
        for fi, fn in enumerate(prop.get("footnotes", []), 1):
            if not fn.get("source"):
                report["errors"].append(f"[{pid}#fn{fi}] Chybí pole 'source' u poznámky pod čarou (v UI by zobrazilo 'undefined').")
                p_errors += 1
            if not fn.get("text"):
                report["errors"].append(f"[{pid}#fn{fi}] Chybí pole 'text' u poznámky pod čarou.")
                p_errors += 1
        if "undefined" in json.dumps(prop, ensure_ascii=False).lower():
            report["errors"].append(f"[{pid}] Nalezen doslovný řetězec 'undefined' v datech věty!")
            p_errors += 1

        report["stats"][pid] = {
            "segments": len(prop["segments"]),
            "footnotes": len(footnotes),
            "errors": p_errors,
            "warnings": p_warnings,
        }

    report["total_segments"] = total_segments
    report["total_footnotes"] = total_footnotes
    report["total_foundations"] = total_foundations
    return report


if __name__ == "__main__":
    target = sys.argv[1] if len(sys.argv) > 1 else "data/book1_prop1_10_aligned.json"
    out_rep = sys.argv[2] if len(sys.argv) > 2 else "data/validation_report.json"
    rep = validate_dataset(target)
    with open(out_rep, "w", encoding="utf-8") as f:
        json.dump(rep, f, ensure_ascii=False, indent=2)

    print(f"Validated {rep['propositions_checked']} propositions ({rep['total_segments']} segments, {rep['total_footnotes']} footnotes).")
    print(f"Errors: {len(rep['errors'])} | Warnings: {len(rep['warnings'])}")
    for e in rep["errors"]:
        print("  ERROR:", e)
    for w in rep["warnings"]:
        print("  WARN: ", w)
    sys.exit(1 if rep["errors"] else 0)
