"""Quantify GRC/EN/CS/CS-MOD step-by-step alignment errors across Books 10-13."""
import json, re

GRC_TO_LAT = str.maketrans({
    "Α": "A", "Β": "B", "Γ": "C", "Δ": "D", "Ε": "E", "Ζ": "F",
    "Η": "G", "Θ": "H", "Κ": "K", "Λ": "L", "Μ": "M", "Ν": "N",
    "Ξ": "O", "Ο": "P", "Π": "Q", "Ρ": "R", "Σ": "S", "Τ": "T",
    "Υ": "U", "Φ": "V", "Χ": "W", "Ψ": "X", "Ω": "Y",
})
EN_LEAK_RE = re.compile(r"\b(?:the|therefore|since|equal|square|straight|circle|triangle|which|will|also|proved|drawn|described)\b", re.I)
STOP = {"II","III","IV","VI","VII","VIII","IX","XI","XII","XIII","QED","QEF","LEMMA","PORISM","DEF"}

def labs_en_cs(s):
    return {m for m in re.findall(r"\b[A-Z]{2,4}\b", s or "") if m not in STOP}

def labs_grc(s):
    lat = (s or "").translate(GRC_TO_LAT)
    return {m for m in re.findall(r"\b[A-Z]{2,4}\b", lat) if m not in STOP}

def jaccard(a, b):
    if not a and not b:
        return 1.0
    if not a or not b:
        return 0.0
    return len(a & b) / len(a | b)

for b in (10, 11, 12, 13):
    d = json.load(open(f"data/book{b}_aligned.json", encoding="utf-8"))
    props = d["propositions"]
    cs0_bloated = 0
    grc_en_bad = 0
    cs_en_bad = 0
    mod_pokrac = 0
    mod_angle_typo = 0
    mod_en_leak = 0
    total_segs = 0
    worst_grc_en = []
    worst_cs_en = []

    for p in props:
        segs = p["segments"]
        total_segs += len(segs)
        if segs:
            en0 = len(segs[0].get("en", ""))
            cs0 = len(segs[0].get("cs", ""))
            if cs0 > max(400, en0 * 2.2):
                cs0_bloated += 1
        for s in segs:
            en = s.get("en", "")
            grc = s.get("grc", "")
            cs = s.get("cs", "")
            mod = s.get("cs_mod", "")
            if "(pokračování" in mod:
                mod_pokrac += 1
            if "∠III" in mod or "∠II" in mod or "∠I" in mod:
                mod_angle_typo += 1
            if EN_LEAK_RE.search(mod):
                mod_en_leak += 1
            le, lg, lc = labs_en_cs(en), labs_grc(grc), labs_en_cs(cs)
            if len(le) >= 3 and len(lg) >= 3:
                j = jaccard(le, lg)
                if j < 0.25:
                    grc_en_bad += 1
                    worst_grc_en.append((j, p["id"], s["step"], len(en), len(grc)))
            if len(le) >= 3 and len(lc) >= 3:
                j = jaccard(le, lc)
                if j < 0.20:
                    cs_en_bad += 1
                    worst_cs_en.append((j, p["id"], s["step"], len(en), len(cs)))

    print(f"Book {b:>2} ({len(props):>3} props, {total_segs:>4} segs): "
          f"CS[0] bloated={cs0_bloated:>2} | GRC/EN low-overlap={grc_en_bad:>3} | "
          f"CS/EN low-overlap={cs_en_bad:>3} | MOD '(pokračování'={mod_pokrac:>2} | MOD '∠'={mod_angle_typo:>2} | MOD EN-leak={mod_en_leak:>2}")
    if worst_grc_en:
        print("   Sample GRC/EN mismatch:", sorted(worst_grc_en)[:4])
    if worst_cs_en:
        print("   Sample CS/EN  mismatch:", sorted(worst_cs_en)[:4])
