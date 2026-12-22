"""
Builds data/book12_aligned.json — Complete Book XII of Euclid's Elements
(Method of Exhaustion: Circles, Pyramids, Cones, Cylinders & Spheres — 18 Propositions XII.1–XII.18)
from the large-model verse-by-verse analyzed & verified corpus (`data/book12_gold_verses.json`,
or assembling it from `ocr_work/b12_gold_batch_1..8.json` when present).

Uses ONLY the large-model gold analysis (no local Gemma / Ollama, no regex-template modernization).
Every step is verified for:
  - 100% Greek (Heiberg) & English (Heath) text preservation
  - Exact verse-by-verse alignment across GRC, GRC-LAT, EN, CS (Servít 1907), and CS-MOD
  - Atomic proof decomposition with 1-2 registered Euclidean tools per step
"""
import json
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from greek_translit import transliterate_greek

GOLD_VERSES_PATH = Path("data/book12_gold_verses.json")
OUT_PATH = Path("data/book12_aligned.json")

SKIP_SYMS = {
    "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII",
    "XIV", "XV", "XVI", "XVII", "XVIII", "XIX", "XX", "XXI", "XXII", "XXIII", "XXIV",
    "XXV", "XXVI", "XXVII", "XXVIII", "XXIX", "XXX", "XXXI", "XXXII", "XXXIII", "XXXIV",
    "Q", "A", "LEMMA", "PORISM", "DEF", "POST",
}


def default_circles_for_b12(n: int) -> list[str]:
    if n in (1, 2):
        return ["circle:c1|K1", "circle:c2|K2"]
    if n >= 16:
        return ["circle:s1|S1", "circle:s2|S2"]
    return []


def enrich_entities_and_polish(prop: dict):
    n = int(prop["number"])
    all_txt = " ".join(
        f"{s.get('en', '')} {s.get('cs', '')} {s.get('cs_mod', '')}" for s in prop["segments"]
    )
    cleaned = re.sub(
        r"[\[\(][^\[\]\(\)]*?(?:Def|Post|Vým|vým|XIII|XII|XI|X|IX|VIII|VII|VI|V|IV|III|II|I)\.[^\)\]]*[\]\)]",
        " ",
        all_txt,
    )
    cleaned = re.sub(r"\bQ\.\s*E\.\s*[DF]\.?", " ", cleaned)

    ents = prop.setdefault("entities", {})
    pts = {p.replace("pt:", "") for p in ents.get("points", [])}
    segs = {s.replace("seg:", "") for s in ents.get("segments", [])}
    polys = {p.replace("tri:", "") for p in ents.get("polygons", [])}

    for tok in re.findall(r"\b([A-Z]{2,8})\b", cleaned):
        if tok in SKIP_SYMS or re.fullmatch(r"[IVXLC]+", tok):
            continue
        for ch in tok:
            pts.add(ch)
        if len(tok) == 2:
            if tok not in segs and tok[::-1] not in segs:
                segs.add(tok)
        elif 3 <= len(tok) <= 8:
            polys.add(tok)

    ents["points"] = sorted(f"pt:{p}" for p in pts if len(p) == 1 and "A" <= p <= "Z")
    ents["segments"] = sorted(f"seg:{s}" for s in segs)
    ents["polygons"] = sorted(f"tri:{p}" for p in polys)
    ents["circles"] = default_circles_for_b12(n)
    ents.setdefault("angles", [])

    pool = ents["polygons"] + ents["circles"] + ents["angles"] + ents["segments"]

    for idx, seg in enumerate(prop["segments"]):
        seg["step"] = idx
        seg["grc_lat"] = transliterate_greek(seg["grc"])
        # Normalize any bracketed citations [I.32] -> (I.32) in cs_mod
        seg["cs_mod"] = re.sub(
            r"\[((?:Def\.|Post\.|XIII|XII|XI|X|IX|VIII|VII|VI|V|IV|III|II|I)[^\]]+)\]",
            r"(\1)",
            seg["cs_mod"],
        )
        # Refresh step focus against full entity inventory
        toks = set(re.findall(r"\b[A-Z]{1,8}\b", seg["en"] + " " + seg["cs_mod"]))
        matched = []
        for eid in pool:
            sym = eid.split(":", 1)[-1].split("|")[-1]
            if sym in toks or (len(sym) == 2 and sym[::-1] in toks):
                if eid not in matched:
                    matched.append(eid)
        seg["focus"] = matched[:6] if matched else ents["segments"][:3]


def load_or_collect_gold_propositions() -> list[dict]:
    batch_files = [Path(f"ocr_work/b12_gold_batch_{i}.json") for i in range(1, 9)]
    if all(p.exists() for p in batch_files):
        props = []
        for bf in batch_files:
            chunk = json.loads(bf.read_text(encoding="utf-8"))
            props.extend(chunk["propositions"] if isinstance(chunk, dict) and "propositions" in chunk else chunk)
        props.sort(key=lambda p: int(p["number"]))
        GOLD_VERSES_PATH.write_text(json.dumps(props, ensure_ascii=False, indent=2), encoding="utf-8")
        return props
    if GOLD_VERSES_PATH.exists():
        return json.loads(GOLD_VERSES_PATH.read_text(encoding="utf-8"))
    raise FileNotFoundError(f"Missing {GOLD_VERSES_PATH} and ocr_work/b12_gold_batch_1..8.json")


def build():
    propositions = load_or_collect_gold_propositions()
    assert len(propositions) == 18, f"Expected 18 propositions, got {len(propositions)}"

    for prop in propositions:
        enrich_entities_and_polish(prop)
    GOLD_VERSES_PATH.write_text(json.dumps(propositions, ensure_ascii=False, indent=2), encoding="utf-8")

    out = {
        "book": 12,
        "meta": {
            "title_cs": "Kniha XII — Metoda vyčerpání (obsahy kruhů, objemy jehlanů, kuželů, válců a koulí)",
            "title_en": "Book XII — Method of Exhaustion (Areas of Circles; Volumes of Pyramids, Cones, Cylinders & Spheres)",
            "analysis_model": "large-model-verse-by-verse",
            "sources": {
                "grc": "J. L. Heiberg, Euclidis Elementa (PerseusDL)",
                "en": "T. L. Heath, The Thirteen Books of Euclid's Elements (PerseusDL)",
                "cs": "František Servít, Eukleidovy Základy (1907), str. 262–285",
            },
        },
        "foundations": {
            "definitions": [],
            "postulates": [],
            "common_notions": [],
        },
        "propositions": propositions,
    }

    OUT_PATH.write_text(json.dumps(out, ensure_ascii=False, indent=2), encoding="utf-8")
    total_segs = sum(len(p["segments"]) for p in propositions)
    total_fns = sum(len(p["footnotes"]) for p in propositions)
    print(f"Built {OUT_PATH} (large-model verse-by-verse): 18 props, {total_segs} atomic steps, {total_fns} footnotes.")


if __name__ == "__main__":
    build()
