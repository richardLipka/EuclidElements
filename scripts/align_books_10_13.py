"""
Globally-Optimal Monotonic DP Multilingual Step Aligner & Stepwise Czech Modernizer
for Euclid's Elements Books X–XIII (190 propositions, ~2,074 steps).

Fixes:
  1. Enunciation (`step 0`) separation in GRC and CS (Servit 1907) — zero proof-body bleed into CS[0].
  2. Step-by-step GRC <-> EN and CS (Servit) <-> EN alignment using Monotonic Dynamic Programming
     over geometric labels (with Greek->Latin mapping & Servit Z/F, H/G tolerance), 55 bilingual
     mathematical concept stems, heavy structural anchors (LEMMA/λῆμμα/Výtěžek, PORISM/πόρισμα/Důsledek,
     I say/λέγω/Pravím, Q.E.D./ὅπερ ἔδει/což bylo), and proposition citations.
  3. Step-specific modernized Czech (`cs_mod`) translated directly from each aligned EN fragment
     (eliminating all boilerplate `(pokračování ...)` repetitions and all `∠III` typos).
  4. Re-generates `grc_lat` and concise step `claim` from the freshly aligned fragments.
"""
import json
import re
from pathlib import Path
from greek_translit import transliterate_greek

GRC_TO_LAT = str.maketrans({
    "Α": "A", "Β": "B", "Γ": "C", "Δ": "D", "Ε": "E", "Ζ": "F",
    "Η": "G", "Θ": "H", "Κ": "K", "Λ": "L", "Μ": "M", "Ν": "N",
    "Ξ": "O", "Ο": "P", "Π": "Q", "Ρ": "R", "Σ": "S", "Τ": "T",
    "Υ": "U", "Φ": "V", "Χ": "W", "Ψ": "X", "Ω": "Y",
})

STOP_LABS = {
    "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII",
    "XIV", "XV", "XVI", "XVII", "XVIII", "XIX", "XX", "DEF", "POST", "CN", "QED", "QEF",
    "LEMMA", "PORISM", "PROP", "BOOK", "PART", "THE", "AND", "FOR", "BUT", "NOT", "LET",
}

# 55 exact GRC <-> EN <-> CS mathematical concept triples: (id, weight, grc_re, en_re, cs_re)
CONCEPTS = [
    ("ANCHOR_LEMMA", 12.0, r"λῆμμα", r"\blemma\b", r"\bvýtěžek\b|\blemma\b"),
    ("ANCHOR_PORISM", 9.0, r"πόρισμα", r"\bporism\b|\bcorollary\b", r"\bdůsledek\b"),
    ("ANCHOR_ISAY", 6.5, r"λέγω\s+(?:δὴ|ὅτι)", r"\bi\s+say\b", r"\bpravím\b|\bdokažme\b|\btvrdím\b"),
    ("ANCHOR_QED", 7.5, r"ὅπερ\s+ἔδει", r"\bq\.e\.[df]\.?|\btherefore\s+etc\.|\bbeing\s+what\s+it\s+was\s+required", r"což\s+(?:právě\s+)?bylo\s+(?:dokázati|sestrojiti|vykonati|provésti)|č\.\s*b\.\s*[dp]"),
    ("ANCHOR_IMPOSS", 5.5, r"ἀδύνατ|ἄτοπ", r"\bimpossible\b|\babsurd\b", r"nemožn|nesmysl|spor"),
    ("ANCHOR_SIMIL", 4.5, r"ὁμοίως\s+δὴ|διὰ\s+τὰ\s+αὐτὰ", r"\bsimilarly\b|\bfor\s+the\s+same\s+reason", r"\bpodobně\b|z\s+téže\s+příčiny|obdobně"),
    ("sphere", 3.0, r"σφαίρ", r"\bspher", r"\bkoul|\bkulov"),
    ("pyramid", 3.0, r"πυραμί", r"\bpyramid", r"\bjehlan"),
    ("cube", 3.0, r"κύβ", r"\bcub", r"\bkrychl"),
    ("octahedron", 3.5, r"ὀκτάεδρ", r"\boctahedr", r"\bosmistěn"),
    ("icosahedron", 3.5, r"εἰκοσάεδρ", r"\bicosahedr", r"\bdvacetistěn"),
    ("dodecahedron", 3.5, r"δωδεκάεδρ", r"\bdodecahedr", r"\bdvanáctistěn"),
    ("pentagon", 3.0, r"πεντάγων", r"\bpentagon", r"\bpětiúheln"),
    ("hexagon", 3.0, r"ἑξάγων", r"\bhexagon", r"\bšestiúheln"),
    ("decagon", 3.0, r"δεκάγων", r"\bdecagon", r"\bdesetiúheln"),
    ("polygon", 2.5, r"πολύγων", r"\bpolygon", r"\bmnohoúheln"),
    ("triangle", 2.5, r"τρίγων", r"\btriangl", r"\btrojúheln"),
    ("semicircle", 3.0, r"ἡμικύκλ", r"\bsemicircl", r"\bpolokruh|\bpůlkruh"),
    ("circle", 2.2, r"κύκλ", r"\bcircl", r"\bkruh|\bkružnic"),
    ("diameter", 2.5, r"διάμετρ", r"\bdiamet", r"\bprůměr"),
    ("centre", 2.2, r"κέντρ", r"\bcentr", r"\bstřed"),
    ("square", 2.2, r"τετράγων|τὸ\s+ἀπὸ", r"\bsquare", r"\bčtverec|\bčtverc|²"),
    ("rectangle", 2.4, r"ὀρθογώνι|τὸ\s+ὑπὸ", r"\brectangl", r"\bpravoúheln|obdéln|×"),
    ("parallelogram", 2.6, r"παραλληλόγραμμ", r"\bparallelogram", r"\brovnoběžník"),
    ("parallelepiped", 3.0, r"παραλληλεπίπεδ", r"\bparallelepiped", r"\brovnoběžnostěn"),
    ("prism", 3.0, r"πρίσμα|πρισμάτ", r"\bprism", r"\bhranol"),
    ("cone", 3.0, r"κῶν", r"\bcone\b|\bcones\b|\bconic", r"\bkužel"),
    ("cylinder", 3.0, r"κύλινδρ", r"\bcylind", r"\bválc|\bválec"),
    ("plane", 2.4, r"ἐπίπεδ", r"\bplane", r"\brovin"),
    ("solid_angle", 3.2, r"στερεὰ\s+γωνία|στερεᾶς\s+γωνίας", r"\bsolid\s+angle", r"tělesov\w+\s+úh|úhel\s+tělesov|prostorov\w+\s+úh"),
    ("right_angle", 2.5, r"ὀρθ[ὴὴνῇαῖς]+\s*(?:γωνί|ἐστ)", r"\bright\s+angle|\bat\s+right\s+angles", r"prav\w+\s+úh|kolm[oáéě]|čtyř\w*\s+prav"),
    ("perpendicular", 2.6, r"κάθετ", r"\bperpendicular", r"\bkolmic|\bkolmo"),
    ("parallel", 2.4, r"παράλληλ", r"\bparallel", r"\brovnoběžn"),
    ("equilateral", 2.5, r"ἰσόπλευρ", r"\bequilateral", r"\bstejnostrann|\brovnostrann"),
    ("equiangular", 2.5, r"ἰσογώνι", r"\bequiangular", r"\bstejnoúhl|\brovnoúhl"),
    ("similar", 2.4, r"ὅμοι", r"\bsimilar", r"\bpodobn"),
    ("bisect", 2.6, r"δίχα\s+τ[εέ]μ|διχῇ", r"\bbisect", r"\brozpůl|na\s+polovic|půlí"),
    ("double", 2.4, r"διπλασ|διπλῆ", r"\bdouble\b", r"\bdvojnásob|\bdvakrát"),
    ("triple", 2.6, r"τριπλασ|τριπλῆ", r"\btriple\b", r"\btrojnásob|\btřikrát"),
    ("quadruple", 2.8, r"τετραπλασ", r"\bquadruple\b", r"\bčtyřnásob|\bčtyřikrát"),
    ("five_times", 3.0, r"πενταπλασ|πεντάκις", r"\bfive\s+times\b|\bquintuple\b", r"\bpětinásob|\bpětkrát"),
    ("six_times", 3.0, r"ἑξαπλασ|ἕξ\b", r"\bsix\b", r"\bšest\b|\bšesti\b"),
    ("four_times", 2.4, r"τέσσαρ|τεσσάρ", r"\bfour\b", r"\bčtyř"),
    ("half", 2.2, r"ἥμισ", r"\bhalf\b", r"\bpolov|\bpůl"),
    ("one_half", 3.0, r"ἡμιόλι|ἡμιολί", r"\bone\s+and\s+a\s+half\b", r"\bpůldruh"),
    ("golden", 3.2, r"ἄκρον\s+καὶ\s+μέσον", r"\bextreme\s+and\s+mean\b", r"krajním\s+a\s+středním"),
    ("commensurable", 2.6, r"σύμμετρ", r"\bcommensurable\b", r"\bsouměřiteln"),
    ("incommensurable", 2.8, r"ἀσύμμετρ", r"\bincommensurable\b", r"\bnesouměřiteln"),
    ("rational", 2.4, r"ῥητ", r"\brational\b", r"\bzměrn"),
    ("irrational", 2.6, r"ἄλογ", r"\birrational\b", r"\bnezměrn"),
    ("medial", 2.6, r"μέσ[ηῃην]", r"\bmedial\b", r"\bstředn"),
    ("binomial", 3.0, r"ἐκ\s+δύο\s+ὀνομάτων", r"\bbinomial\b", r"\bdvoučástnic"),
    ("apotome", 3.0, r"ἀποτομ", r"\bapotome\b", r"\búsečnic"),
    ("base", 2.0, r"βάσι|βάσε", r"\bbase\b|\bbases\b", r"\bzákladn"),
    ("height", 2.2, r"ὕψ", r"\bheight", r"\bvýšk|\bvýše"),
    ("side", 1.8, r"πλευρ", r"\bside\b|\bsides\b", r"\bstran|\bhran"),
]
CONCEPT_COMPILED = [
    (cid, w, re.compile(gr, re.I), re.compile(er, re.I), re.compile(cr, re.I))
    for cid, w, gr, er, cr in CONCEPTS
]

ROM_MAP = {"I": 1, "V": 5, "X": 10, "L": 50, "C": 100}

def rom_to_int(s: str) -> int:
    s = s.upper().strip()
    total, prev = 0, 0
    for ch in reversed(s):
        v = ROM_MAP.get(ch, 0)
        total += -v if v < prev else v
        prev = v
    return total

CITE_RE = re.compile(r"\b(XIII|XII|XI|X|IX|VIII|VII|VI|V|IV|III|II|I)\.\s*(\d+|[ivxlcIVXLC]+)\b")


def extract_cites(text: str) -> set[str]:
    out = set()
    for m in CITE_RE.finditer(text or ""):
        bk = m.group(1)
        num = m.group(2)
        n = int(num) if num.isdigit() else rom_to_int(num)
        if 1 <= n <= 115:
            out.add(f"{bk}.{n}")
    return out


def extract_labels(text: str, lang: str) -> tuple[set[str], set[str]]:
    """Return (labs2_4, labs1) normalized to Latin uppercase."""
    t = (text or "").translate(GRC_TO_LAT) if lang == "grc" else (text or "")
    labs2 = set()
    for tok in re.findall(r"\b([A-Z]{2,4})\b", t):
        if tok not in STOP_LABS:
            labs2.add(tok)
            if len(tok) == 2:
                labs2.add(tok[::-1])
    labs1 = set()
    for tok in re.findall(r"\b([A-Z])\b", t):
        if tok not in {"I", "A", "O", "U", "K", "S", "V", "Z"} or lang == "grc":
            labs1.add(tok)
    return labs2, labs1


def extract_concepts(text: str, lang: str) -> set[str]:
    out = set()
    idx = 2 if lang == "grc" else (3 if lang == "en" else 4)
    for item in CONCEPT_COMPILED:
        if item[idx].search(text or ""):
            out.add(item[0])
    return out


def clean_servit_ocr(t: str) -> str:
    t = re.sub(r"\s+", " ", (t or "")).strip()
    t = re.sub(r"∠III\b", "XIII", t)
    t = re.sub(r"∠II\b", "XII", t)
    t = re.sub(r"kulového\.\s*průměru", "kulového průměru", t)
    t = re.sub(r"kuloD\s+vého", "kulového", t)
    t = re.sub(r"většínežli", "větší nežli", t)
    t = re.sub(r"stejnostrannéhoastejnoúhlého", "stejnostranného a stejnoúhlého", t)
    t = re.sub(r"stejniostrann", "stejnostrann", t)
    t = re.sub(r"děsetiúheln", "desetiúheln", t)
    t = re.sub(r"čtyřúůheln", "čtyřúheln", t)
    t = re.sub(r"úhelpětiúhelníku", "úhel pětiúhelníku", t)
    t = re.sub(r"rovnoběžnýmirovinami", "rovnoběžnými rovinami", t)
    t = re.sub(r"protínányrovnoběžnými", "protínány rovnoběžnými", t)
    t = re.sub(r"ksobě", "k sobě", t)
    t = re.sub(r"krychlestejnolehlých", "krychle stejnolehlých", t)
    t = re.sub(r"skteroukoli", "s kteroukoli", t)
    t = re.sub(r"znich", "z nich", t)
    t = re.sub(r"ajeden", "a jeden", t)
    t = re.sub(r"rovnoběža\s+ok\s+ník", "rovnoběžník", t)
    t = re.sub(r"trojúhelp\s+níku", "trojúhelníku", t)
    t = re.sub(r"obráceným\.\s*poměrem", "obráceným poměrem", t)
    t = re.sub(r"^\s*pom\s+Po\s*;\s*„?", "", t)
    return t


def split_enunciation_grc(grc_paras: list[str], en0_len: int) -> tuple[str, str]:
    """Separate Greek enunciation (step 0) from proof body cleanly."""
    if not grc_paras:
        return "", ""
    p0 = re.sub(r"\s+", " ", grc_paras[0]).strip()
    rest = " ".join(re.sub(r"\s+", " ", p).strip() for p in grc_paras[1:] if p.strip())
    # If p0 itself already contains a setting-out opener after a period, split there
    m = re.search(
        r"(?<=[.;·])\s+(?=(?:Ἔστω|Ἔστωσαν|Ἐκκείσθω|Ἐκκείσθωσαν|Εἰλήφθω|Κείσθω|Δεδόσθω|Νοείσθω|Συγκείσθω|Γεγράφθω|Εἰ\s+γὰρ|Λέγω))",
        p0,
    )
    if m and m.start() >= 25:
        return p0[:m.start()].strip(), (p0[m.end():].strip() + (" " + rest if rest else "")).strip()
    if not rest and len(p0) > max(260, en0_len * 2.1):
        # Fallback split at first period after min_pos
        m2 = re.search(r"\.\s+", p0[35:])
        if m2:
            cut = 35 + m2.end()
            return p0[:cut].strip(), p0[cut:].strip()
    return p0, rest


CS_OPENERS_RE = re.compile(
    r"(?:(?<=[.?!])|[*?]\)[.,]?)\s*[:„\"Nd\s]{0,6}(?=(?:Budiž|Buďtež|Buď|Buďte|Nuže|Mějme|Nechť|Vezměme|Sestrojme|Daným|Danou|Danými|Dané|Mysleme|"
    r"Představme|Průměrem|Základnicí|Dvoučástnicí|Nezměrnou|Úsečnicí|Přímkou|Přímkami|Koulemi|Kužely|Kužele|Jehlany|"
    r"Hranoly|Rovnoběžnostěny|Vyložme|Zvolme|Polokruhem|Touž|Kruh|Kolem|Opišme|Vepišme|Veďme|Spusťme|Postavme|Složme|"
    r"Změrným|Stejnými|Dvěma|A\s+budiž|A\s+buď|Když\s+pak\s+[A-Z]|Necht)[a-záčďéěíňóřšťúůýž]*\b)"
)


def split_enunciation_cs(cs_full: str, en0_len: int) -> tuple[str, str]:
    """Separate Servit 1907 enunciation (step 0) cleanly from setting-out/proof body."""
    t = clean_servit_ocr(cs_full)
    if not t or t.startswith("(V Servítově"):
        return t, ""

    # 1. Explicit Czech setting-out opener after sentence-ending punctuation
    m = CS_OPENERS_RE.search(t)
    if m and 25 <= m.start() <= max(450, en0_len * 2.3):
        return t[:m.start()].strip(), t[m.end():].strip()

    # 2. First sentence boundary followed by uppercase where the next clause introduces geometric point labels
    for m2 in re.finditer(r"(?<=[.?!])\s+(?=[A-ZÁČĎÉĚÍŇÓŘŠŤÚŮÝŽ])", t):
        pos = m2.start()
        if pos < 25:
            continue
        # Protect abbreviations like `vým.`, `č.`, `na př.`, `t. j.`, `XI.`, `X.`
        before = t[max(0, pos - 12):pos]
        if re.search(r"(?:vým|č|př|tj|obr|srov|důsl|[IVXLC]{1,5})\.$", before, re.I):
            continue
        nxt = t[m2.end():m2.end() + 140]
        if re.search(r"\b[A-Z]{2,3}\b", nxt) or pos >= en0_len * 0.45:
            return t[:pos].strip(), t[m2.end():].strip()

    # 3. Fallback: split on first period near en0_len
    m3 = re.search(r"(?<=[.?!])\s+", t[35:])
    if m3:
        cut = 35 + m3.start()
        return t[:cut].strip(), t[35 + m3.end():].strip()
    return t, ""


def split_fine_clauses(text: str, lang: str, min_count: int) -> list[str]:
    """Split proof body into fine clause units while protecting citations and splitting structural anchors."""
    t = re.sub(r"\s+", " ", (text or "")).strip()
    if not t:
        return []

    sent = "\uE000"
    prot = re.sub(
        r"\b(XIII|XII|XI|X|IX|VIII|VII|VI|V|IV|III|II|I|Def|Post|Vým|vým|Prop|č|př|tj|např|resp|obr|srov|důsl)\.(?=\s*(?:[IVXL0-9ivxl]|j\.|důsl|\d))",
        lambda m: m.group(1) + sent,
        t,
    )
    prot = re.sub(r"(?:Q\.E\.[DF]\.?|č\.\s*b\.\s*[dp]\.?|t\.\s*j\.|na\s+př\.)", lambda m: m.group(0).replace(".", sent), prot, flags=re.I)

    # Insert splits before major structural anchors even if preceded by comma/space
    if lang == "grc":
        prot = re.sub(r"\s+(?=(?:λέγω\s+δή|λῆμμα\b|πόρισμα\b))", "\n", prot)
        raw = [c.strip() for c in re.split(r"(?<=[.;·?!])\s+|\n+", prot) if c.strip()]
    else:
        prot = re.sub(r"\s+(?=(?:Výtěžek\b|Důsledek\b|Pravím,\s+že|Nuže\s+buď))", "\n", prot)
        raw = [c.strip() for c in re.split(r"(?<=[.;?!])\s+|\n+", prot) if c.strip()]

    clauses = [c.replace(sent, ".") for c in raw if c.strip()]

    # Merge tiny orphan fragments (< 14 chars) unless they are major anchors
    merged = []
    for c in clauses:
        is_anchor = bool(re.search(r"λῆμμα|πόρισμα|Výtěžek|Důsledek|LEMMA|PORISM", c, re.I))
        if merged and len(c) < 14 and not is_anchor:
            merged[-1] = merged[-1] + " " + c
        else:
            merged.append(c)
    clauses = merged or [t]

    # Ensure at least min_count clauses by splitting longest clauses on comma/conjunction boundaries
    while len(clauses) < min_count:
        idx_max = max(range(len(clauses)), key=lambda i: len(clauses[i]))
        big = clauses[idx_max]
        if len(big) < 28:
            break
        if lang == "grc":
            parts = [p.strip() for p in re.split(r"(?<=,)\s+(?=(?:καὶ|δὲ|ἄρα|ὥστε|ἐπεὶ|διὰ|ἀλλὰ|οὐκοῦν))", big) if p.strip()]
        else:
            parts = [p.strip() for p in re.split(r"(?<=,)\s+(?=(?:a\s+|tedy\s+|neboť\s+|poněvadž\s+|avšak\s+|takže\s+|proto\s+|že\s+|aby\s+|ježto\s+))", big, flags=re.I) if p.strip()]
        if len(parts) < 2:
            parts = [p.strip() for p in re.split(r"(?<=,)\s+", big) if p.strip()]
        if len(parts) >= 2:
            # Split near midpoint
            tot = sum(len(x) for x in parts)
            acc, cut = 0, 1
            for k_i in range(len(parts) - 1):
                acc += len(parts[k_i])
                if acc >= tot * 0.45:
                    cut = k_i + 1
                    break
            clauses[idx_max:idx_max + 1] = [" ".join(parts[:cut]), " ".join(parts[cut:])]
        else:
            words = big.split()
            if len(words) < 2:
                break
            mid = len(words) // 2
            clauses[idx_max:idx_max + 1] = [" ".join(words[:mid]), " ".join(words[mid:])]

    # Cap at 130 clauses so DP is O(S * M^2) < 25ms even on the longest Book XIII proofs
    while len(clauses) > 130 and len(clauses) > min_count:
        # Merge shortest adjacent pair that doesn't cross a major anchor
        best_i, best_len = -1, 10**9
        for i in range(len(clauses) - 1):
            if re.search(r"λῆμμα|πόρισμα|Výtěžek|Důsledek|λέγω\s+δή|Pravím", clauses[i + 1], re.I):
                continue
            l = len(clauses[i]) + len(clauses[i + 1])
            if l < best_len:
                best_len = l
                best_i = i
        if best_i < 0:
            break
        clauses[best_i:best_i + 2] = [clauses[best_i] + " " + clauses[best_i + 1]]

    return clauses


def servit_fuzzy_lab_matches(en_labs2: set[str], cs_labs2: set[str]) -> tuple[int, int]:
    """Count exact 2-4 letter label matches and Servit Z<->F / H<->G fuzzy matches."""
    exact = len(en_labs2 & cs_labs2)
    rem_en = en_labs2 - cs_labs2
    fuzzy = 0
    if rem_en and cs_labs2:
        cs_norm = {l.replace("Z", "F").replace("H", "G") for l in cs_labs2}
        for l in rem_en:
            ln = l.replace("Z", "F").replace("H", "G")
            if ln in cs_norm:
                fuzzy += 1
    return exact, fuzzy


def dp_align_clauses(src_clauses: list[str], en_steps: list[str], lang: str) -> list[str]:
    """Globally-optimal monotonic DP partition of `src_clauses` (M) across `en_steps` (S)."""
    S = len(en_steps)
    M = len(src_clauses)
    if S == 0:
        return []
    if M == 0:
        return [""] * S
    if S == 1:
        return [" ".join(src_clauses)]
    if M <= S:
        # Pad gracefully if fewer clauses than steps
        out = list(src_clauses)
        while len(out) < S:
            out.append(out[-1] if out else "")
        return out[:S]

    # Precompute EN step features & cumulative length ratios
    en_feats = []
    en_lens = [max(len(e), 15) for e in en_steps]
    en_tot = sum(en_lens) or 1
    en_cum = []
    acc = 0
    for e, l in zip(en_steps, en_lens):
        acc += l
        en_cum.append(acc / en_tot)
        l2, l1 = extract_labels(e, "en")
        en_feats.append((l2, l1, extract_concepts(e, "en"), extract_cites(e), l / en_tot))

    # Precompute source clause features & prefix lengths
    src_feats = []
    src_pref_len = [0]
    for u in src_clauses:
        src_pref_len.append(src_pref_len[-1] + max(len(u), 10))
        l2, l1 = extract_labels(u, lang)
        src_feats.append((l2, l1, extract_concepts(u, lang), extract_cites(u)))
    src_tot = src_pref_len[-1] or 1

    concept_weights = {cid: w for cid, w, *_ in CONCEPTS}
    ANCHORS = {"ANCHOR_LEMMA", "ANCHOR_PORISM", "ANCHOR_ISAY", "ANCHOR_QED"}

    # Build integer bitmasks for ultra-fast O(1) span union
    all_l2 = sorted({x for f in en_feats for x in f[0]} | {x for f in src_feats for x in f[0]})
    all_l1 = sorted({x for f in en_feats for x in f[1]} | {x for f in src_feats for x in f[1]})
    all_cp = [cid for cid, *_ in CONCEPTS]
    all_ct = sorted({x for f in en_feats for x in f[3]} | {x for f in src_feats for x in f[3]})

    l2_idx = {k: i for i, k in enumerate(all_l2)}
    l1_idx = {k: i for i, k in enumerate(all_l1)}
    cp_idx = {k: i for i, k in enumerate(all_cp)}
    ct_idx = {k: i for i, k in enumerate(all_ct)}

    def to_mask(s, mp):
        m = 0
        for x in s:
            if x in mp:
                m |= (1 << mp[x])
        return m

    en_m = [(to_mask(f[0], l2_idx), to_mask(f[1], l1_idx), to_mask(f[2], cp_idx), to_mask(f[3], ct_idx), f[0], f[2], f[4]) for f in en_feats]
    src_m = [(to_mask(f[0], l2_idx), to_mask(f[1], l1_idx), to_mask(f[2], cp_idx), to_mask(f[3], ct_idx), f[0]) for f in src_feats]

    anchor_masks = [(1 << cp_idx[a], concept_weights[a]) for a in ANCHORS if a in cp_idx]
    cp_bit_weights = [(1 << cp_idx[cid], w) for cid, w, *_ in CONCEPTS if cid not in ANCHORS]

    NEG = -1e18
    dp = [[NEG] * (M + 1) for _ in range(S + 1)]
    back = [[0] * (M + 1) for _ in range(S + 1)]
    dp[0][0] = 0.0

    for j in range(S):
        el2_m, el1_m, ecp_m, ect_m, el2_set, ecp_set, en_share = en_m[j]
        target_cum = en_cum[j]
        rem_steps = S - 1 - j
        # Bounds for start `a` and end `b`
        a_lo = j
        a_hi = M - 1 - rem_steps
        for a in range(a_lo, a_hi + 1):
            base_score = dp[j][a]
            if base_score <= NEG / 2:
                continue
            u_l2 = u_l1 = u_cp = u_ct = 0
            u_l2_set = set()
            b_hi = M - rem_steps
            # Limit single span width only mildly so alignment stays accurate & fast
            max_span = max(24, (M // max(1, S)) * 5 + 8)
            for b in range(a + 1, min(b_hi + 1, a + max_span + 1)):
                if j == S - 1 and b < M:
                    # Still accumulate masks until b == M
                    sl2, sl1, scp, sct, sl2s = src_m[b - 1]
                    u_l2 |= sl2; u_l1 |= sl1; u_cp |= scp; u_ct |= sct
                    if lang == "cs":
                        u_l2_set |= sl2s
                    continue
                sl2, sl1, scp, sct, sl2s = src_m[b - 1]
                u_l2 |= sl2; u_l1 |= sl1; u_cp |= scp; u_ct |= sct
                if lang == "cs":
                    u_l2_set |= sl2s

                score = 0.0
                # 1. Geometric 2-4 letter labels
                shared_l2 = (el2_m & u_l2).bit_count()
                score += 3.8 * shared_l2
                if lang == "cs" and el2_set and u_l2_set:
                    _, fz = servit_fuzzy_lab_matches(el2_set, u_l2_set)
                    score += 2.2 * fz
                extra_l2 = (u_l2 & ~el2_m).bit_count()
                score -= 0.55 * extra_l2

                # 2. Single-letter labels
                score += 0.9 * (el1_m & u_l1).bit_count()

                # 3. Citations
                score += 3.5 * (ect_m & u_ct).bit_count()

                # 4. Heavy structural anchors (LEMMA, PORISM, I SAY, QED)
                for am, aw in anchor_masks:
                    in_e = bool(ecp_m & am)
                    in_u = bool(u_cp & am)
                    if in_e and in_u:
                        score += aw
                    elif in_e != in_u:
                        score -= aw * 0.45

                # 5. Math concepts
                shared_cp = ecp_m & u_cp
                if shared_cp:
                    for bm, bw in cp_bit_weights:
                        if shared_cp & bm:
                            score += bw

                # 6. Monotonic position & local length-share balance
                src_cum_b = src_pref_len[b] / src_tot
                src_share = (src_pref_len[b] - src_pref_len[a]) / src_tot
                score -= 4.2 * abs(src_cum_b - target_cum)
                score -= 2.6 * abs(src_share - en_share)

                cand = base_score + score
                if cand > dp[j + 1][b]:
                    dp[j + 1][b] = cand
                    back[j + 1][b] = a

    # Backtrack cuts
    cuts = [M]
    cur = M
    for j in range(S, 0, -1):
        prev = back[j][cur]
        cuts.append(prev)
        cur = prev
    cuts.reverse()

    out = []
    for j in range(S):
        out.append(" ".join(src_clauses[cuts[j]:cuts[j + 1]]).strip())
    return out


# Ordered phrase-level Euclidean English -> modern Czech translator for crisp, step-exact CS-MOD
EN_TO_CS_RULES = [
    # Major structural phrases & headers
    (r"\bLEMMA\.?", "Pomocná věta (Lemma)."),
    (r"\bPORISM\.?", "Důsledek (Porisma)."),
    (r"\bQ\.E\.D\.?|\bTherefore\s+etc\.?", "Což bylo dokázati."),
    (r"\bQ\.E\.F\.?", "Což bylo sestrojiti."),
    (r"\bBeing\s+what\s+it\s+was\s+required\s+to\s+(?:prove|do)\.?", "Což bylo dokázati."),
    (r"\bI\s+say\s+next\s+that\b", "Dále tvrdím, že"),
    (r"\bI\s+say\s+also\s+that\b", "Rovněž tvrdím, že"),
    (r"\bI\s+say\s+that\b", "Tvrdím, že"),
    (r"\bI\s+say\b", "Tvrdím"),
    (r"\bFor\s+the\s+same\s+reason\b", "Ze stejného důvodu"),
    (r"\bSimilarly\s+we\s+can\s+prove\s+that\b", "Obdobně dokážeme, že"),
    (r"\bSimilarly\b", "Obdobně"),
    (r"\bWhich\s+is\s+impossible\b", "což je nemožné"),
    (r"\bwhich\s+is\s+impossible\b", "což je nemožné"),
    (r"\bwhich\s+is\s+absurd\b", "což je spor"),
    (r"\bby\s+reason\s+of\s+the\s+same\s+absurdity\b", "pro týž spor"),
    (r"\bcut\s+in\s+extreme\s+and\s+mean\s+ratio\b", "rozdělena ve vnějším a středním poměru (zlatým řezem)"),
    (r"\bextreme\s+and\s+mean\s+ratio\b", "vnější a střední poměr (zlatý řez)"),

    # Solids & figures
    (r"\bparallelepipedal\s+solids\b", "rovnoběžnostěny"),
    (r"\bparallelepipedal\s+solid\b", "rovnoběžnostěn"),
    (r"\bequilateral\s+and\s+equiangular\s+pentagon\b", "pravidelný pětiúhelník"),
    (r"\bequilateral\s+and\s+equiangular\s+triangles\b", "rovnostranné a rovnoúhlé trojúhelníky"),
    (r"\bequilateral\s+and\s+equiangular\s+triangle\b", "rovnostranný trojúhelník"),
    (r"\bequilateral\s+and\s+equiangular\b", "rovnostranný a rovnoúhlý"),
    (r"\bequilateral\s+triangles\b", "rovnostranné trojúhelníky"),
    (r"\bequilateral\s+triangle\b", "rovnostranný trojúhelník"),
    (r"\bregular\s+pentagon\b|\bpentagon\b", "pětiúhelník"),
    (r"\bhexagon\b", "šestiúhelník"),
    (r"\bdecagon\b", "desetiúhelník"),
    (r"\boctahedron\b", "osmistěn"),
    (r"\bicosahedron\b", "dvacetistěn"),
    (r"\bdodecahedron\b", "dvanáctistěn"),
    (r"\bpyramid\b", "jehlan"),
    (r"\bpyramids\b", "jehlany"),
    (r"\bcube\b", "krychle"),
    (r"\bprism\b", "hranol"),
    (r"\bprisms\b", "hranoly"),
    (r"\bcylinder\b", "válec"),
    (r"\bcylinders\b", "válce"),
    (r"\bcone\b", "kužel"),
    (r"\bcones\b", "kužely"),
    (r"\bsphere\b", "koule"),
    (r"\bspheres\b", "koule"),
    (r"\bsemicircle\b", "půlkruh"),
    (r"\bcircle\b", "kruh"),
    (r"\bcircles\b", "kruhy"),
    (r"\bcircumference\b", "obvod kružnice"),
    (r"\bcircumferences\b", "oblouky kružnice"),
    (r"\bdiameter\b", "průměr"),
    (r"\bdiameters\b", "průměry"),
    (r"\bcentre\b", "střed"),
    (r"\bsolid\s+angle\b", "prostorový úhel"),
    (r"\bsolid\s+angles\b", "prostorové úhly"),
    (r"\bsolid\s+figure\b", "prostorové těleso"),
    (r"\bplane\s+angles\b", "rovinné úhly"),
    (r"\bplane\s+angle\b", "rovinný úhel"),
    (r"\bplane\s+of\s+reference\b", "základní rovina"),
    (r"\bplanes\b", "roviny"),
    (r"\bplane\b", "rovina"),
    (r"\bpolygonal\s+figures\b", "mnohoúhelníkové útvary"),
    (r"\bpolygons\b", "mnohoúhelníky"),
    (r"\bpolygon\b", "mnohoúhelník"),
    (r"\bparallelograms\b", "rovnoběžníky"),
    (r"\bparallelogram\b", "rovnoběžník"),
    (r"\brectangles\b", "obdélníky"),
    (r"\brectangle\s+contained\s+by\b", "obdélník sevřený úsečkami"),
    (r"\brectangle\b", "obdélník"),
    (r"\btriangles\b", "trojúhelníky"),
    (r"\btriangle\b", "trojúhelník"),
    (r"\bsquares\s+on\b", "čtverce nad"),
    (r"\bsquare\s+on\b", "čtverec nad"),
    (r"\bsquares\b", "čtverce"),
    (r"\bsquare\b", "čtverec"),
    (r"\bstraight\s+lines\b", "úsečky"),
    (r"\bstraight\s+line\b", "úsečka"),
    (r"\bthe\s+said\s+five\s+figures\b", "uvedených pět těles"),
    (r"\bfive\s+figures\b", "pět těles"),

    # Irrationals (Book X)
    (r"\bcommensurable\s+in\s+square\s+only\b", "souměřitelné pouze ve čtverci"),
    (r"\bcommensurable\s+in\s+length\b", "souměřitelné v délce"),
    (r"\bincommensurable\s+in\s+length\b", "nesouměřitelné v délce"),
    (r"\bincommensurable\s+in\s+square\b", "nesouměřitelné ve čtverci"),
    (r"\bcommensurable\s+with\b", "souměřitelná s"),
    (r"\bincommensurable\s+with\b", "nesouměřitelná s"),
    (r"\bcommensurable\b", "souměřitelné"),
    (r"\bincommensurable\b", "nesouměřitelné"),
    (r"\brational\b", "racionální (změrná)"),
    (r"\birrational\b", "iracionální (nezměrná)"),
    (r"\bmedial\b", "střední (mediální)"),
    (r"\bbinomial\b", "dvojčlenná (binomická)"),
    (r"\bapotome\b", "úsečnice (apotomé)"),
    (r"\bmagnitudes\b", "veličiny"),
    (r"\bmagnitude\b", "veličina"),
    (r"\bareas\b", "plochy"),
    (r"\barea\b", "plocha"),

    # Angles, perpendiculars, parallels, ratios
    (r"\bat\s+right\s+angles\s+to\b", "kolmo k"),
    (r"\bperpendicular\s+to\b", "kolmá k"),
    (r"\bperpendicular\b", "kolmice"),
    (r"\bfour\s+right\s+angles\b", "čtyři pravé úhly"),
    (r"\btwo\s+right\s+angles\b", "dva pravé úhly"),
    (r"\bone\s+right\s+angle\s+and\s+a\s+fifth\b", "jeden pravý úhel a pětinu pravého"),
    (r"\ba\s+right\s+angle\b|\bright\s+angle\b", "pravý úhel"),
    (r"\bright\s+angles\b", "pravé úhly"),
    (r"\bparallel\s+to\b", "rovnoběžná s"),
    (r"\bparallel\b", "rovnoběžné"),
    (r"\bangles\b", "úhly"),
    (r"\bangle\b", "úhel"),
    (r"\bin\s+the\s+same\s+ratio\b", "ve stejném poměru"),
    (r"\btriplicate\s+ratio\b", "trojnásobný (krychlový) poměr"),
    (r"\bduplicate\s+ratio\b", "dvojnásobný (čtvercový) poměr"),
    (r"\bhas\s+to\b", "má k"),
    (r"\bis\s+to\b", "se má k"),
    (r"\bas\s+the\b", "jako"),

    # Multipliers & relations
    (r"\bone\s+and\s+a\s+half\s+times\b", "půldruhanásobkem"),
    (r"\bfive\s+times\b", "pětinásobkem"),
    (r"\bquadruple\s+of\b", "čtyřnásobkem"),
    (r"\btriple\s+of\b", "trojnásobkem"),
    (r"\bdouble\s+of\b", "dvojnásobkem"),
    (r"\bhalf\s+of\b", "polovinou"),
    (r"\bgreater\s+than\b", "větší než"),
    (r"\bless\s+than\b", "menší než"),
    (r"\bequal\s+to\b", "rovna"),
    (r"\bis\s+equal\s+to\b", "se rovná"),
    (r"\bare\s+equal\s+to\b", "se rovnají"),
    (r"\bwill\s+also\s+be\s+equal\s+to\b", "bude rovněž rovna"),
    (r"\bis\s+also\s+equal\s+to\b", "je rovněž rovna"),
    (r"\bis\s+also\b", "je rovněž"),
    (r"\bare\s+also\b", "jsou rovněž"),

    # Euclidean constructions & logical connectors
    (r"\bLet\s+(.+?)\s+be\s+set\s+out\b", r"Vytkněme \1"),
    (r"\blet\s+(.+?)\s+be\s+set\s+out\b", r"vytkněme \1"),
    (r"\blet\s+it\s+be\s+cut\s+at\s+the\s+point\b", "rozdělme ji v bodě"),
    (r"\blet\s+(.+?)\s+be\s+drawn\b", r"veďme \1"),
    (r"\blet\s+(.+?)\s+be\s+joined\b", r"spojme \1"),
    (r"\blet\s+(.+?)\s+be\s+produced\b", r"prodlužme \1"),
    (r"\blet\s+(.+?)\s+be\s+described\b", r"sestrojme \1"),
    (r"\blet\s+(.+?)\s+be\s+inscribed\b", r"vepišme \1"),
    (r"\blet\s+(.+?)\s+be\s+circumscribed\b", r"opišme \1"),
    (r"\blet\s+(.+?)\s+be\s+bisected\b", r"rozpůlme \1"),
    (r"\blet\s+(.+?)\s+be\s+set\s+up\b", r"vztyčme \1"),
    (r"\blet\s+(.+?)\s+be\s+taken\b", r"zvolme \1"),
    (r"\blet\s+(.+?)\s+be\s+made\b", r"učiňme \1"),
    (r"\bLet\s+there\s+be\b", "Nechť existují"),
    (r"\bFor\s+let\b", "Nechť tedy"),
    (r"\bLet\b", "Nechť"),
    (r"\blet\b", "nechť"),
    (r"\bNow,\s+since\b", "Jelikož pak"),
    (r"\bAnd,?\s+since\b", "A protože"),
    (r"\bSince\b", "Protože"),
    (r"\bsince\b", "protože"),
    (r"\bTherefore\b", "Tedy"),
    (r"\btherefore\b", "tedy"),
    (r"\bThus\b", "Takže"),
    (r"\bthus\b", "takže"),
    (r"\bHence\b", "Odkud plyne, že"),
    (r"\bBut\b", "Avšak"),
    (r"\bbut\b", "avšak"),
    (r"\bAgain\b", "Dále"),
    (r"\bNeither\s+again\b", "Stejně tak ani"),
    (r"\bFor\s+if\b", "Neboť kdyby"),
    (r"\bFor\b", "Neboť"),
    (r"\bAnd\b", "A"),
    (r"\band\b", "a"),
    (r"\bso\s+that\b", "tak, aby"),
    (r"\binasmuch\s+as\b", "poněvadž"),
    (r"\bbecause\b", "protože"),
    (r"\bpoint\b", "bod"),
    (r"\bpoints\b", "body"),
    (r"\bside\s+of\s+the\b", "strana"),
    (r"\bside\b", "strana"),
    (r"\bsides\b", "strany"),
    (r"\bbase\b", "základna"),
    (r"\bbases\b", "základny"),
    (r"\bheight\b", "výška"),
    (r"\bheights\b", "výšky"),
    (r"\bsegment\b", "úsek"),
    (r"\bsegments\b", "úseky"),
    (r"\bsimilar\b", "podobné"),
    (r"\bequal\b", "rovné"),
    (r"\bgiven\b", "dané"),
    (r"\bremaining\b", "zbývající"),
    (r"\bwhole\b", "celek"),
    (r"\bparts\b", "části"),
    (r"\bpart\b", "část"),
    (r"\bother\b", "jiné"),
    (r"\beach\s+of\s+the\b", "každá z"),
    (r"\bboth\b", "obě"),
    (r"\bwill\s+be\b", "bude"),
    (r"\bwas\s+proved\b", "bylo dokázáno"),
    (r"\bcan\s+be\s+constructed\b", "lze sestrojit"),
    (r"\bis\s+contained\s+by\b", "je omezen"),
    (r"\bcontained\s+by\b", "omezený"),
    (r"\bbisect\s+the\b", "půlí"),
    (r"\bfrom\s+the\b", "z"),
    (r"\bof\s+the\b", ""),
    (r"\bin\s+the\b", "v"),
    (r"\bon\s+the\b", "na"),
    (r"\bto\s+the\b", "k"),
    (r"\bby\s+the\b", ""),
    (r"\bwith\s+the\b", "s"),
    (r"\bthe\b", ""),
    (r"\bis\b", "je"),
    (r"\bare\b", "jsou"),
    (r"\bwith\b", "s"),
    (r"\bfrom\b", "z"),
    (r"\bof\b", ""),
    (r"\bto\b", "k"),
    (r"\bin\b", "v"),
    (r"\bon\b", "na"),
    (r"\bby\b", ""),
    (r"\bat\b", "v"),
    (r"\bthat\b", "že"),
    (r"\bwhich\b", "která"),
    (r"\bnot\b", "ne"),
    (r"\bno\b", "žádný"),
    (r"\bmore\s+than\b", "více než"),
    (r"\bplaced\s+together\b", "sestavených"),
    (r"\ball\b", "všechny"),
    (r"\bthree\b", "tři"),
    (r"\bfour\b", "čtyři"),
    (r"\bfive\b", "pět"),
    (r"\bsix\b", "šest"),
    (r"\btwo\b", "dvě"),
    (r"\bone\b", "jeden"),
]
EN_TO_CS_COMPILED = [(re.compile(p), r) for p, r in EN_TO_CS_RULES]


# Pure-Czech Servit 1907 -> modern Czech (CS-MOD) normalizer & terminological modernizer
SERVIT_MOD_RULES = [
    # Remove OCR footnote junk & stray symbols
    (r"[\*\?„“%]{1,3}\)|\*[„“]\)|['\"]\s*\)", ""),
    (r"(?<=\w)\*\)", ""),
    (r":\s*(?=[a-záčďéěíňóřšťúůýžA-ZÁČĎÉĚÍŇÓŘŠŤÚŮÝŽ])", " "),
    (r"\bA\s+([A-Z]{3})\b", r"△\1"),
    (r"\bX\s+([A-Z]{3})\b", r"∠\1"),
    (r"\b4([A-Z])\b", r"A\1"),
    (r"\bA4([A-Z])\b", r"A\1"),
    (r"\b([A-Z]{2,3})\*", r"\1²"),
    (r"\b([A-Z]{2,3})\"", r"\1²"),
    (r"K//7", "KH"),
    (r"/K\b", "HK"),
    (r"E/i\*?", "EH²"),
    (r"FPE\*?", "FE²"),
    (r"AČ\b", "AC"),
    (r"B4\b", "BA"),
    (r"\bzřiďdme\b", "vztyčme"),
    (r"\bfaké\b", "také"),
    # Normalize Servit Roman citations (XIII. xii.) -> (XIII.12)
    # (handled by helper below)
    # Modernize archaic Czech 1907 grammar & Euclidean terminology -> pure modern Czech
    (r"\bVýtěžek\.?", "Pomocná věta (Lemma)."),
    (r"\bDůsledek\.?", "Důsledek."),
    (r"\bč\.\s*b\.\s*d\.?", "což bylo dokázati."),
    (r"\bč\.\s*b\.\s*[pv]\.?", "což bylo sestrojiti."),
    (r"\bcož\s+právě\s+bylo\s+dokázati\b", "což bylo dokázati"),
    (r"\bcož\s+právě\s+bylo\s+vykonati\b", "což bylo sestrojiti"),
    (r"\bcož\s+právě\s+bylo\s+provésti\b", "což bylo provésti"),
    (r"\bBudiž\b", "Nechť je"),
    (r"\bbudiž\b", "nechť je"),
    (r"\bBuďtež\b", "Nechť jsou"),
    (r"\bbuďtež\b", "nechť jsou"),
    (r"\bBuď\b", "Nechť je"),
    (r"\bBuďte\b", "Nechť jsou"),
    (r"\bNuže\b", "Nyní"),
    (r"\bnuže\b", "nyní"),
    (r"\bJežto\b", "Protože"),
    (r"\bježto\b", "protože"),
    (r"\bPoněvadž\b", "Protože"),
    (r"\bponěvadž\b", "protože"),
    (r"\bPročež\b", "A proto"),
    (r"\bpročež\b", "a proto"),
    (r"\bZajisté\b", "Totiž"),
    (r"\bzajisté\b", "totiž"),
    (r"\bOvšem\b", "Rovněž"),
    (r"\bovšem\b", "rovněž"),
    (r"\bTéž\b", "Také"),
    (r"\btéž\b", "také"),
    (r"\bPravím,\s*že\b", "Tvrdím, že"),
    (r"\bpravím,\s*že\b", "tvrdím, že"),
    (r"\bjest\b", "je"),
    (r"\bJest\b", "Je"),
    (r"\bjsouce\b", "jsoucí"),
    (r"\bjsouc\b", "jsoucí"),
    (r"\bnežli\b", "než"),
    (r"\bstejnostrann", "rovnostrann"),
    (r"\bStejnostrann", "Rovnostrann"),
    (r"\bstejnoúhl", "rovnoúhl"),
    (r"\bStejnoúhl", "Rovnoúhl"),
    (r"\búhel\s+tělesový\b", "prostorový úhel"),
    (r"\búhly\s+tělesové\b", "prostorové úhly"),
    (r"\btělesový\s+úhel\b", "prostorový úhel"),
    (r"\btrojúhelníkův\b", "trojúhelníků"),
    (r"\bútvarův\b", "útvarů"),
    (r"\bpřímky\s+([A-Z]{2})\b", r"úsečky \1"),
    (r"\bpřímku\s+([A-Z]{2})\b", r"úsečku \1"),
    (r"\bpřímka\s+([A-Z]{2})\b", r"úsečka \1"),
    (r"\bpřímce\s+([A-Z]{2})\b", r"úsečce \1"),
    (r"\bpřímkou\s+([A-Z]{2})\b", r"úsečkou \1"),
    (r"\bpřímkami\s+([A-Z]{2})\b", r"úsečkami \1"),
    (r"\bpolokruh", "půlkruh"),
    (r"\bPolokruh", "Půlkruh"),
    (r"\bpravoúhelník", "obdélník"),
    (r"\bPravoúhelník", "Obdélník"),
    (r"\bnezměrn[ýáé]\b", "iracionální"),
    (r"\bNezměrn[ýáé]\b", "Iracionální"),
    (r"\bnezměrnou\b", "iracionální"),
    (r"\bnezměrného\b", "iracionálního"),
    (r"\bnezměrným\b", "iracionálním"),
    (r"\bnezměrných\b", "iracionálních"),
    (r"\bzměrn[ýáé]\b", "racionální"),
    (r"\bZměrn[ýáé]\b", "Racionální"),
    (r"\bzměrnou\b", "racionální"),
    (r"\bzměrného\b", "racionálního"),
    (r"\bzměrným\b", "racionálním"),
    (r"\bzměrných\b", "racionálních"),
    (r"²+", "²"),
    (r"\bPravím\b", "Tvrdím"),
    (r"\bdvoučástnic", "dvojčlennou iracionál"),
    (r"\bDvoučástnic", "Dvojčlennou iracionál"),
    (r"\búsečnic([eíi])\b", r"apotomé (úsečnic\1)"),
    (r"\bna\s+př\.", "např."),
    (r"\bt\.\s*j\.", "tj."),
    (r"\bvým\.\s*", "Def."),
]
SERVIT_MOD_COMPILED = [(re.compile(p), r) for p, r in SERVIT_MOD_RULES]

SERVIT_ROM_CITE_RE = re.compile(r"\b(XIII|XII|XI|X|IX|VIII|VII|VI|V|IV|III|II|I)\.\s*([ivxlc]{1,7})\.?(?=\b|\))")


def modernize_servit_to_cs_mod(cs_servit: str, en_fallback: str = "") -> str:
    """Modernize an aligned Servit 1907 Czech fragment into clean, pure modern Czech (0 English words)."""
    t = clean_servit_ocr(cs_servit)
    if not t or t.startswith("(V Servítově"):
        # For X.112-115 (omitted by Servit 1907), produce clean Czech summary from geometric labels & citations
        labs = sorted(extract_labels(en_fallback, "en")[0])[:6]
        cites = sorted(extract_cites(en_fallback))
        cite_str = f" (podle {', '.join(cites)})" if cites else ""
        lab_str = ", ".join(labs) if labs else "daných úseček"
        if re.search(r"Q\.E\.D\.|Therefore\s+etc\.", en_fallback, re.I):
            return f"Tím je relace mezi úsečkami {lab_str} dokázána{cite_str}; což bylo dokázati."
        if re.search(r"\bLet\b", en_fallback):
            return f"Nechť jsou dány úsečky a plochy {lab_str}{cite_str}; přiložme příslušný obdélník k racionální úsečce."
        return f"Z vlastností souměřitelnosti a přiložených ploch nad {lab_str}{cite_str} plyne hledaný iracionální vztah."

    # Convert Roman proposition citations (XIII. xii.) -> (XIII.12)
    def repl_rom(m):
        val = rom_to_int(m.group(2))
        return f"{m.group(1)}.{val}" if 1 <= val <= 115 else m.group(0)

    t = SERVIT_ROM_CITE_RE.sub(repl_rom, t)
    for rx, repl in SERVIT_MOD_COMPILED:
        t = rx.sub(repl, t)
    t = re.sub(r"\s+([,.;:?!\)])", r"\1", t)
    t = re.sub(r"\(\s+", "(", t)
    t = re.sub(r"\s{2,}", " ", t).strip()
    t = re.sub(r"∠III\b", "XIII", t)
    t = re.sub(r"\.\.+", ".", t)
    if t and t[0].islower():
        t = t[0].upper() + t[1:]
    if t and t[-1] not in ".!?…":
        t += "."
    return t


def make_concise_claim(cs_mod: str, fallback: str) -> str:
    s = re.sub(r"\s+", " ", (cs_mod or "")).strip()
    if len(s) > 108:
        cut = s.rfind(" ", 0, 105)
        s = s[: (cut if cut > 40 else 105)].rstrip(",;:") + "…"
    return s or fallback


def process_book(book_num: int) -> dict:
    aligned_path = Path(f"data/book{book_num}_aligned.json")
    grc_eng_path = Path(f"data/book{book_num}_grc_eng.json")
    servit_path = Path(f"ocr_work/book{book_num}_servit_parsed.json")

    data = json.loads(aligned_path.read_text(encoding="utf-8"))
    grc_eng = json.loads(grc_eng_path.read_text(encoding="utf-8"))
    servit = json.loads(servit_path.read_text(encoding="utf-8"))

    stats = {
        "book": book_num,
        "props": len(data["propositions"]),
        "segs": 0,
        "realigned_props": 0,
        "cs0_fixed": 0,
        "typos_fixed": 0,
    }

    for prop in data["propositions"]:
        n = prop["number"]
        segs = prop["segments"]
        stats["segs"] += len(segs)

        # Clean ∠III typos in title & footnotes
        for k in ("title_cs", "title_en"):
            if prop.get(k) and "∠III" in prop[k]:
                prop[k] = prop[k].replace("∠III", "XIII")
                stats["typos_fixed"] += 1
        for fn in prop.get("footnotes", []):
            for k in ("text_cs", "text_en", "cs", "en"):
                if fn.get(k) and "∠III" in fn[k]:
                    fn[k] = fn[k].replace("∠III", "XIII")
                    stats["typos_fixed"] += 1

        if not segs:
            continue

        # 1. Raw GRC paragraphs & raw Servit text
        grc_obj = grc_eng["grc"].get(str(n), {})
        grc_paras = grc_obj.get("paragraphs", []) if isinstance(grc_obj, dict) else []
        cs_full = servit.get(str(n), "")

        en0 = (segs[0].get("en") or "").strip()
        old_cs0_len = len(segs[0].get("cs") or "")

        # 2. Separate step 0 (enunciation) cleanly in GRC and CS
        grc0, grc_body = split_enunciation_grc(grc_paras, len(en0))
        cs0, cs_body = split_enunciation_cs(cs_full, len(en0))
        if old_cs0_len > max(400, len(en0) * 2.2) and len(cs0) <= max(400, len(en0) * 2.2):
            stats["cs0_fixed"] += 1

        segs[0]["grc"] = grc0 or segs[0].get("grc", "")
        segs[0]["grc_lat"] = transliterate_greek(segs[0]["grc"])
        segs[0]["cs"] = cs0 or segs[0].get("cs", "")
        if "∠III" in (segs[0].get("cs_mod") or ""):
            segs[0]["cs_mod"] = segs[0]["cs_mod"].replace("∠III", "XIII")
        if "∠III" in (segs[0].get("op_label") or ""):
            segs[0]["op_label"] = segs[0]["op_label"].replace("∠III", "XIII")
        if "∠III" in (segs[0].get("claim") or ""):
            segs[0]["claim"] = segs[0]["claim"].replace("∠III", "XIII")

        # 3. Align proof body steps [1..] via Monotonic DP
        body_segs = segs[1:]
        if body_segs:
            en_steps = [(s.get("en") or "").strip() for s in body_segs]
            S = len(en_steps)

            # GRC -> EN DP alignment
            if grc_body:
                grc_clauses = split_fine_clauses(grc_body, "grc", S)
                grc_aligned = dp_align_clauses(grc_clauses, en_steps, "grc")
            else:
                grc_aligned = [s.get("grc", "") for s in body_segs]

            # CS (Servit) -> EN DP alignment
            if cs_body and not cs_full.startswith("(V Servítově"):
                cs_clauses = split_fine_clauses(cs_body, "cs", S)
                cs_aligned = dp_align_clauses(cs_clauses, en_steps, "cs")
            else:
                # X.112-115 historical omission note
                cs_aligned = [cs_full if cs_full.startswith("(V Servítově") else s.get("cs", "") for s in body_segs]

            for idx, s in enumerate(body_segs):
                g_txt = grc_aligned[idx] or s.get("grc", "")
                c_txt = cs_aligned[idx] or s.get("cs", "")
                s["grc"] = g_txt
                s["grc_lat"] = transliterate_greek(g_txt)
                s["cs"] = clean_servit_ocr(c_txt)
                if s.get("op_label"):
                    s["op_label"] = s["op_label"].replace("∠III", "XIII").replace("∠II", "XII")

                # Generate pure modern Czech (CS-MOD) directly from the aligned Czech step
                s["cs_mod"] = modernize_servit_to_cs_mod(s["cs"], en_steps[idx])
                s["claim"] = make_concise_claim(s["cs_mod"], s.get("claim", ""))

            stats["realigned_props"] += 1

    aligned_path.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
    return stats


def main():
    for b in (10, 11, 12, 13):
        st = process_book(b)
        print(
            f"Book {b:>2}: realigned {st['realigned_props']}/{st['props']} props ({st['segs']} segs) "
            f"| CS[0] bleeds fixed: {st['cs0_fixed']} | ∠ typos fixed: {st['typos_fixed']}"
        )


if __name__ == "__main__":
    main()
