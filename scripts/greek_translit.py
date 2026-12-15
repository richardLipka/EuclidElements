"""
Deterministic polytonic Ancient Greek -> scholarly Latin transliteration.
Handles breathing marks (rough breathing -> 'h'), macrons on eta/omega,
diphthongs, nasal gamma (gg/gk/gx/gch -> ng/nk/nx/nch), and preserves
uppercase Euclidean geometric labels clearly.
"""
import re
import unicodedata

# Base Greek letter -> Latin mapping (lowercase)
BASE_MAP = {
    'α': 'a', 'β': 'b', 'γ': 'g', 'δ': 'd', 'ε': 'e',
    'ζ': 'z', 'η': 'ē', 'θ': 'th', 'ι': 'i', 'κ': 'k',
    'λ': 'l', 'μ': 'm', 'ν': 'n', 'ξ': 'x', 'ο': 'o',
    'π': 'p', 'ρ': 'r', 'σ': 's', 'ς': 's', 'τ': 't',
    'υ': 'y', 'φ': 'ph', 'χ': 'ch', 'ψ': 'ps', 'ω': 'ō',
}

# Geometric uppercase labels (standalone sequences of 1-3 uppercase Greek letters)
GEOM_UPPER_RE = re.compile(r'^[ΑΒΓΔΕΖΗΘΙΚΛΜΝΞΟΠΡΣΤΥΦΧΨΩ]{1,3}$')

COMBINING_ROUGH = '\u0314'  # ῾ (dasia)
COMBINING_IOTA_SUB = '\u0345'  # ͅ (ypogegrammeni)
VOWELS = set('αεηιουω')


def transliterate_word(word: str) -> str:
    # Keep standalone uppercase geometric labels (e.g. ΑΒ, ΑΒΓ) as clear uppercase Greek transliteration
    # or uppercase Latin equivalents matching their Greek names (A, B, G, D, E, Z, Ē, Th...)
    if GEOM_UPPER_RE.match(word):
        return ''.join(BASE_MAP.get(ch.lower(), ch).upper() for ch in word)

    # Decompose to NFD to inspect breathings, accents, iota subscript
    nfd = unicodedata.normalize('NFD', word)
    # Group base char + its combining marks
    clusters = []
    for ch in nfd:
        if unicodedata.combining(ch) and clusters:
            clusters[-1][1].append(ch)
        else:
            clusters.append([ch, []])

    out = []
    n = len(clusters)
    i = 0
    while i < n:
        ch, marks = clusters[i]
        is_upper = ch.isupper()
        low = ch.lower()

        if low not in BASE_MAP:
            out.append(ch)
            i += 1
            continue

        has_rough = COMBINING_ROUGH in marks
        has_iota_sub = COMBINING_IOTA_SUB in marks

        # Check diphthongs (αυ, ευ, ου, ηυ, αι, ει, οι, υι)
        next_low = clusters[i + 1][0].lower() if i + 1 < n else ''
        next_marks = clusters[i + 1][1] if i + 1 < n else []
        next_rough = COMBINING_ROUGH in next_marks

        # Nasal gamma before γ, κ, ξ, χ
        if low == 'γ' and next_low in ('γ', 'κ', 'ξ', 'χ'):
            piece = 'N' if is_upper else 'n'
            out.append(piece)
            i += 1
            continue

        # Diphthong with υ -> u (au, eu, ou, ēu)
        if low in ('α', 'ε', 'ο', 'η') and next_low == 'υ':
            first = 'a' if low == 'α' else ('e' if low == 'ε' else ('o' if low == 'ο' else 'ē'))
            piece = first + 'u'
            if has_rough or next_rough:
                piece = 'h' + piece
            if is_upper:
                piece = piece[0].upper() + piece[1:]
            out.append(piece)
            i += 2
            continue

        # Diphthong with ι (αι, ει, οι, υι) where rough breathing sits on second vowel
        if low in ('α', 'ε', 'ο', 'υ') and next_low == 'ι' and (has_rough or next_rough):
            first = BASE_MAP[low]
            piece = 'h' + first + 'i'
            if is_upper:
                piece = piece[0].upper() + piece[1:]
            out.append(piece)
            i += 2
            continue

        # Initial rho with rough breathing -> rh
        if low == 'ρ' and has_rough:
            piece = 'Rh' if is_upper else 'rh'
            out.append(piece)
            i += 1
            continue

        base = BASE_MAP[low]
        if has_iota_sub:
            base += 'i'
        if has_rough and low in VOWELS:
            base = 'h' + base
        if is_upper:
            base = base[0].upper() + base[1:]
        out.append(base)
        i += 1

    return ''.join(out)


def transliterate_greek(text: str) -> str:
    # Replace Greek ano teleia (·) with semicolon for Latin readability
    text = text.replace('·', ';').replace('ʼ', "'")
    tokens = re.split(r'([^\w\u0370-\u03FF\u1F00-\u1FFF]+)', text)
    return ''.join(transliterate_word(t) if t else '' for t in tokens)


if __name__ == '__main__':
    samples = [
        "ἐπὶ τῆς δοθείσης εὐθείας πεπερασμένης τρίγωνον ἰσόπλευρον συστήσασθαι.",
        "ἔστω ἡ δοθεῖσα εὐθεῖα πεπερασμένη ἡ ΑΒ.",
        "κέντρῳ μὲν τῷ Α διαστήματι δὲ τῷ ΑΒ κύκλος γεγράφθω ὁ ΒΓΔ,",
        "γωνία ἡ ὑπὸ ΒΑΓ γωνίᾳ τῇ ὑπὸ ΕΔΖ ἴσην.",
    ]
    for s in samples:
        print("GRC:", s)
        print("LAT:", transliterate_greek(s))
        print()
