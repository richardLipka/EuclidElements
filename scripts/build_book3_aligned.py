"""
Builds the complete, curated 5-language aligned corpus for Euclid's Elements Book III
(11 Definitions + 37 Propositions III.1–III.37) -> data/book3_aligned.json.

Sources:
  - data/book3_grc_eng.json     (PerseusDL Heiberg Greek + Heath English)
  - ocr_work/servit_raw_book3.json (Tesseract 5.4 OCR of František Servít 1907 Czech)
  - scripts/process_book.py     (transliterate_greek)

Features:
  - All 11 Book III definitions in 5 layers (grc, grc_lat, en, cs, cs_mod).
  - All 37 propositions III.1–III.37 with cleaned Servít 1907 Czech and curated modern Czech (cs_mod).
  - ALL long proofs (>700 chars EN) decomposed into aligned atomic steps (op_label, claim, focus)
    with 100% SVG focus IDs synchronized with scripts/geom_builders_book3.js.
  - 74+ curated philological, terminological, geometric, and axiomatic footnotes.
  - Complete negative_conditions, explicit & hidden dependencies, and clickable entities.
"""
import json
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from scripts.process_book import transliterate_greek
from scripts.servit_cleaner import strip_servit_appendices_and_noise, split_servit_paragraphs

GRC_ENG_PATH = Path("data/book3_grc_eng.json")
SERVIT_PATH = Path("ocr_work/servit_raw_book3.json")
OUT_PATH = Path("data/book3_aligned.json")

# 11 Book III Definitions (Servít 1907 cleaned + modern Czech + concise titles)
DEFS_BOOK3 = {
    1: {
        "title_cs": "Stejné kružnice",
        "title_en": "Equal circles",
        "cs": "Stejné jsou kruhy, jejichž průměry jsou stejné neboli jejichž poloměry jsou stejné.",
        "cs_mod": "Shodné (stejné) kružnice jsou ty, jejichž průměry jsou stejné, tedy i jejichž poloměry jsou stejné.",
    },
    2: {
        "title_cs": "Tečna ke kružnici",
        "title_en": "Tangent to a circle",
        "cs": "Říká se, že přímka kruhu se dotýká, která kruh zasahuje a prodloužena jsouc kruhu neprotíná.",
        "cs_mod": "Přímka se nazývá tečnou kružnice, jestliže má s kružnicí společný bod a ani po prodloužení kružnici neprotíná.",
    },
    3: {
        "title_cs": "Dotýkající se kružnice",
        "title_en": "Touching circles",
        "cs": "Říká se, že kruhy navzájem se dotýkají, které zasahujíce se vespolek se neprotínají.",
        "cs_mod": "Dvě kružnice se navzájem dotýkají, jestliže mají společný bod, avšak neprotínají se.",
    },
    4: {
        "title_cs": "Tětivy stejně vzdálené od středu",
        "title_en": "Equidistant chords",
        "cs": "Říká se, že v kruhu přímky jsou stejně od středu vzdáleny, když kolmice ze středu k nim vedené jsou stejné.",
        "cs_mod": "Tětivy v kružnici jsou stejně vzdáleny od středu, jestliže kolmice spuštěné na ně ze středu mají stejnou délku.",
    },
    5: {
        "title_cs": "Vzdálenější tětiva",
        "title_en": "More distant chord",
        "cs": "Říká se však, že vzdálenější je ta, na kterou dopadá kolmice delší.",
        "cs_mod": "Vzdálenější od středu je ta tětiva, na kterou ze středu dopadá delší kolmice.",
    },
    6: {
        "title_cs": "Kruhová úseč",
        "title_en": "Segment of a circle",
        "cs": "Úsečí kruhu jest útvar omezený přímkou (tětivou) a obloukem kruhu.",
        "cs_mod": "Kruhová úseč je rovinný útvar ohraničený tětivou a příslušným kruhovým obloukem.",
    },
    7: {
        "title_cs": "Úhel úseče",
        "title_en": "Angle of a segment",
        "cs": "Úhlem úseče jest ten, jejž svírá tětiva a oblouk kruhu.",
        "cs_mod": "Úhel úseče (smíšený úhel) je úhel sevřený tětivou a kruhovým obloukem.",
    },
    8: {
        "title_cs": "Obvodový úhel v úseči",
        "title_en": "Angle in a segment",
        "cs": "Když se na oblouku úseče vezme nějaký bod a z něho k mezným bodům přímky, která je základnou úseče (tětivou), vedou spojnice, jest ten úhel, jejž svírají ty spojnice, úhlem v úseči (obvodovým).",
        "cs_mod": "Obvodový úhel v kruhové úseči je úhel sevřený úsečkami vedoucími z libovolného bodu na oblouku úseče ke koncovým bodům její tětivy.",
    },
    9: {
        "title_cs": "Úhel stojící na oblouku",
        "title_en": "Angle standing on a circumference",
        "cs": "Když pak přímky úhel svírající zabírají nějaký oblouk, říká se, že úhel na něm stojí.",
        "cs_mod": "Jestliže ramena úhlu vytínají na kružnici určitý oblouk, říkáme, že tento úhel přísluší danému oblouku (stojí na něm).",
    },
    10: {
        "title_cs": "Kruhová výseč",
        "title_en": "Sector of a circle",
        "cs": "Výsečí kruhu, když se ve středu kruhu sestrojí úhel, jest útvar omezený přímkami úhel svírajícími a obloukem jimi zabíraným.",
        "cs_mod": "Kruhová výseč je útvar ohraničený dvěma poloměry svírajícími středový úhel a kruhovým obloukem, který tyto poloměry vytínají.",
    },
    11: {
        "title_cs": "Podobné kruhové úseče",
        "title_en": "Similar segments of circles",
        "cs": "Podobné úseče kruhové jsou ty, které obsahují stejné úhly neboli v nichž úhly jsou si navzájem rovny.",
        "cs_mod": "Podobné kruhové úseče jsou takové úseče, do nichž lze vepsat shodné obvodové úhly.",
    },
}

# Clean OCR noise in Servít 1907 Czech text
def clean_servit_ocr(txt: str) -> str:
    txt = txt.replace("\r\n", "\n")
    # Remove stray page/figure markers & line breaks inside paragraphs
    txt = re.sub(r"\n{3,}", "\n\n", txt)
    # Common Servít 1907 OCR artifacts
    repls = [
        ("—=", "="), ("— =", "="), ("=—", "="), ("==", "="),
        ("sena ", "se na "), ("vezmenějaký", "vezme nějaký"),
        ("sevezme", "se vezme"), ("vněkruhu", "vně kruhu"),
        ("az toho", "a z toho"), ("uvnittř", "uvnitř"),
        ("dotýkáa", "dotýká a"), ("přímkadotýká", "přímka dotýká"),
        ("kruhujest", "kruhu jest"), ("Uhly ", "Úhly "),
        ("Nastejných", "Na stejných"), ("přímkáchpodobné", "přímkách podobné"),
        ("úsečekruhové", "úseče kruhové"), ("nastejných", "na stejných"),
        ("Úhlyvestejných", "Úhly ve stejných"), ("stojícínastejných", "stojící na stejných"),
        ("stejnétětivy", "stejné tětivy"), ("paks ", "pak s "),
        ("ADB8", "ADB"), ("vevětší", "ve větší"),
        ("kruhudotýkatinějaká", "kruhu dotýkati nějaká"),
        ("přímkaf(tečná)", "přímka (tečná)"), ("asestrojí", "a sestrojí"),
        ("danépřímceúseč", "dané přímce úseč"), ("kruhovouobsahujíc", "kruhovou obsahující"),
        ("jejích ", "jejich "), (" | ", " "),
    ]
    for a, b in repls:
        txt = txt.replace(a, b)
    # Fix OCR ' X ABC' / ' A ABC' / ' AX ABC' / ' JZ ABC' -> ' ∠ABC'
    txt = re.sub(r"(?<=[\s,(])(?:AX|JZ|X)\s+([A-Z]{2,3})\b", r"∠\1", txt)
    # Fix OCR digit-letter confusions in geometric labels (Servit 1907)
    ocr_tok = [
        (r"\bA8\b", "AB"), (r"\b4F\b", "AF"), (r"\b4D\b", "AD"),
        (r"\b4G\b", "AG"), (r"\b4B\b", "AB"), (r"\b4E\b", "AE"),
        (r"\bC0\b", "CD"), (r"\bC4\b", "CA"), (r"\bB4\b", "BA"),
        (r"\bA4\b", "A"), (r"\bA2\b", "A"), (r"\bB2\b", "B"),
        (r"\b3G\b", "BG"), (r"\b8D\b", "BD"), (r"\bDJ\b", "DC"),
        (r"\bZPF\b", "EF"), (r"\bF4\b", "FA"), (r"\b4C\b", "AC"),
    ]
    for pat, rep in ocr_tok:
        txt = re.sub(pat, rep, txt)
    # Fix stray leading quotes or double spaces
    txt = re.sub(r"[ \t]{2,}", " ", txt)
    return txt.strip()


def split_clauses(text: str):
    if not text or not text.strip():
        return []
    return [p.strip() for p in re.split(r"(?<=[.;·?!])\s+", text.strip()) if p.strip()]


def split_into_n(text: str, n: int, weights=None):
    clauses = split_clauses(text)
    if not clauses:
        return [""] * n
    if len(clauses) < n:
        sub = [p.strip() for p in re.split(r"(?<=[,;·.])\s+", text.strip()) if p.strip()]
        if len(sub) >= n:
            clauses = sub
    if len(clauses) <= n:
        return clauses + [""] * (n - len(clauses))

    total_len = sum(len(c) for c in clauses)
    if weights and len(weights) == n:
        wsum = sum(weights)
        targets = [total_len * (w / wsum) for w in weights]
    else:
        targets = [total_len / n] * n

    chunks = []
    idx = 0
    for i in range(n - 1):
        rem = n - 1 - i
        cur, cur_len = [], 0
        target = targets[i]
        while idx < len(clauses) - rem:
            c = clauses[idx]
            if cur and cur_len + len(c) > target * 1.2 and abs(cur_len - target) <= abs(cur_len + len(c) - target):
                break
            cur.append(c)
            cur_len += len(c)
            idx += 1
            if cur_len >= target * 0.9:
                break
        chunks.append(" ".join(cur))
    chunks.append(" ".join(clauses[idx:]))
    return chunks


def clean_end(s: str) -> str:
    s = s.strip()
    if s.endswith(";"):
        s = s[:-1] + "."
    return s


# Curated metadata, modern Czech, atomic steps, footnotes, negative conditions, and dependencies for all 37 Book III props
PROPS_SPEC = {
    1: {
        "kind": "construction",
        "title_cs": "Nalézt střed dané kružnice.",
        "enun_cs_mod": "Nalézt střed dané kružnice.",
        "setting_cs_mod": "Nechť je dána kružnice ABC; úkolem je sestrojit její střed.",
        "concl_cs_mod": "Bod F je tedy středem dané kružnice ABC, což bylo třeba sestrojit.",
        "steps": [
            ("construction", "Krok 1 · Tětiva AB, její osa CE a střed F (I.10, I.11)",
             "Sestrojíme libovolnou tětivu AB, v jejím středu D kolmici CE a rozpůlíme CE v bodě F",
             ["circle:F,A|ABC", "seg:AB", "pt:D", "seg:CE", "pt:F", "angle:ADC"],
             "Vezměme v kružnici libovolnou tětivu AB, rozpůlme ji v bodě D (I.10), v bodě D vztyčme kolmici DC prodlouženou do E (I.11) a rozpůlme úsečku CE v bodě F."),
            ("proof", "Krok 2 · Důkaz sporem, že středem nemůže být bod G mimo CE (I.8, Def.I.10)",
             "Kdyby byl středem jiný bod G, pak △ADG ≅ △BDG ⇒ ∠GDA = ∠GDB = 90° = ∠CDA (spor)",
             ["pt:G", "seg:GA", "seg:GD", "seg:GB", "tri:ADG", "tri:BDG", "angle:GDA", "angle:GDB"],
             "Kdyby byl středem kružnice jiný bod G mimo CE, pak v trojúhelnících ADG a BDG platí AD = DB, DG společná a GA = GB (poloměry), takže ∠GDA = ∠GDB (I.8). Oba jsou tedy pravé, takže ∠GDB = ∠CDB — část se rovná celku, což je spor. Střed tedy leží na CE, a protože CF = FE, je jím bod F."),
        ],
        "footnotes": [
            ("terminologie", "porisma (důsledek)", "Eukleidés k III.1 připojuje důsledek (πόρισμα): přímka, která v kružnici půlí tětivu kolmo, vždy prochází středem kružnice."),
            ("geometrie", "jednoznačnost středu", "Konstrukce ukazuje, že k určení středu postačí jediná libovolná tětiva a dvě půlení (I.10) s jednou kolmicí (I.11)."),
        ],
        "neg": ["Body A a B tětivy nesmějí splývat (|AB| > 0), jinak není určena kolmá osa CE."],
        "deps": (["I.8", "I.10", "I.11", "Def.I.10", "C.N.5"], ["Existuje alespoň jedna tětiva AB a kolmice v bodě D protne kružnici ve dvou bodech C, E."]),
    },
    2: {
        "kind": "theorem",
        "title_cs": "Vezmou-li se na obvodu kružnice dva libovolné body, padne jejich spojnice dovnitř kružnice.",
        "enun_cs_mod": "Zvolíme-li na kružnici dva libovolné body, leží celá úsečka, která je spojuje, uvnitř kruhu.",
        "setting_cs_mod": "Nechť je ABC kružnice a nechť jsou na ní zvoleny dva libovolné body A a B.",
        "concl_cs_mod": "Úsečka AB tedy celá leží uvnitř kružnice ABC, což bylo třeba dokázat.",
        "steps": [
            ("proof", "Krok 1 · Střed D, rovnoramenný △DAB (III.1, I.5)",
             "Kdyby bod E na AB ležel mimo kružnici, spojíme DA, DB, DE",
             ["circle:D,A|ABC", "seg:AB", "pt:D", "seg:DA", "seg:DB", "tri:DAB", "angle:DAB", "angle:DBA"],
             "Kdyby úsečka AB nepadla dovnitř kružnice, nechť její bod E leží vně. Najděme střed D kružnice (III.1), spojme DA, DB a veďme DE protínající kružnici v F. Protože DA = DB, platí ∠DAB = ∠DBA (I.5)."),
            ("proof", "Krok 2 · Vnější úhel ∠DEB > ∠DAE ⇒ DB > DE (I.16, I.19) — spor",
             "V △DAE je vnější úhel větší než vnitřní, tedy DB > DE, ač DF < DE",
             ["pt:F", "pt:E", "seg:DF", "seg:DE"],
             "V trojúhelníku DAE je vnější úhel ∠DEB větší než vnitřní ∠DAE (I.16), a tedy větší než ∠DBE. Proti většímu úhlu leží delší strana (I.19), takže DB > DE. Protože však DB = DF, bylo by DF > DE — menší větší než větší, což je spor. Tedy AB leží uvnitř kružnice."),
        ],
        "footnotes": [
            ("geometrie", "konvexnost kruhu", "Věta III.2 je geometrickým důkazem konvexnosti kruhu: každá tětiva leží uvnitř kruhu (mimo své krajní body)."),
            ("axiomatika", "spojitost", "Eukleidés tiše předpokládá, že úsečka DE spojující střed D s vnějším bodem E protne kružnici v bodě F (axiom spojitosti)."),
        ],
        "neg": ["Body A a B na kružnici musí být různé, jinak tětiva AB degeneruje v bod."],
        "deps": (["III.1", "I.5", "I.16", "I.19"], ["Polopřímka ze středu k vnějšímu bodu protíná kružnici v jediném bodě F."]),
    },
    3: {
        "kind": "theorem",
        "title_cs": "Půlí-li přímka procházející středem tětivu neprocházející středem, je na ni kolmá; a naopak.",
        "enun_cs_mod": "Jestliže přímka procházející středem kružnice půlí tětivu, která neprochází středem, je na ni kolmá; a naopak, je-li na ni kolmá, pak ji půlí.",
        "setting_cs_mod": "Nechť v kružnici ABC přímka CD procházející středem E protíná tětivu AB (neprocházející středem) v bodě F.",
        "concl_cs_mod": "Přímka procházející středem tedy tětivu půlí právě tehdy, když je na ni kolmá, což bylo třeba dokázat.",
        "steps": [
            ("proof", "Krok 1 · První směr: AF = FB ⇒ CD ⊥ AB (III.1, I.8)",
             "Z △EAF ≅ △EBF podle věty sss plyne ∠AFE = ∠BFE = 90°",
             ["circle:E,C|ABC", "seg:AB", "seg:CD", "seg:EA", "seg:EB", "seg:EF", "tri:EAF", "tri:EBF", "angle:AFE", "angle:BFE"],
             "Nechť CD půlí AB v bodě F (AF = FB). Najděme střed E (III.1) a spojme EA, EB. Protože AF = FB, EF je společná a EA = EB (poloměry), jsou trojúhelníky EAF a EBF shodné (I.8), takže ∠AFE = ∠BFE, a oba jsou tedy pravé."),
            ("proof", "Krok 2 · Obrácený směr: CD ⊥ AB ⇒ AF = FB (I.5, I.26)",
             "Z rovnoramenného △EAB a pravých úhlů v F plyne podle věty usu (I.26) rovnost AF = FB",
             ["angle:EAF", "angle:EBF", "pt:F"],
             "Naopak nechť je CD kolmá na AB (∠AFE = ∠BFE = 90°). Protože EA = EB, platí ∠EAF = ∠EBF (I.5). Trojúhelníky EAF a EBF mají tedy dva shodné úhly a společnou stranu EF, takže podle I.26 jsou shodné a AF = FB."),
        ],
        "footnotes": [
            ("geometrie", "symetrie kružnice", "Věta III.3 vyjadřuje osovou souměrnost kružnice podle každého průměru: kolmice ze středu vždy tětivu půlí."),
            ("axiomatika", "podmínka mimo střed", "Věta výslovně vyžaduje, aby tětiva AB neprocházela středem — dva různé průměry se totiž sice půlí v bodě E, ale nemusí na sebe být kolmé."),
        ],
        "neg": ["Tětiva AB nesmí procházet středem E (dva průměry se navzájem půlí i pod šikmým úhlem)."],
        "deps": (["III.1", "I.5", "I.8", "I.26"], []),
    },
    4: {
        "kind": "theorem",
        "title_cs": "Protínají-li se v kružnici dvě tětivy neprocházející středem, nemohou se navzájem půlit.",
        "enun_cs_mod": "Protínají-li se v kružnici dvě tětivy, z nichž žádná neprochází středem, nemohou se navzájem půlit.",
        "setting_cs_mod": "Nechť se v kružnici ABCD protínají tětivy AC a BD (neprocházející středem) v bodě E.",
        "concl_cs_mod": "Tětivy AC a BD se tedy navzájem nepůlí, což bylo třeba dokázat.",
        "steps": [
            ("proof", "Krok 1 · Důkaz sporem přes kolmice z F (III.1, III.3)",
             "Kdyby se půlily v E, byla by FE kolmá na AC i na BD ⇒ ∠FEA = ∠FEB = 90° (spor s C.N.5)",
             ["circle:F,A|ABCD", "seg:AC", "seg:BD", "pt:F", "pt:E", "seg:FE", "angle:FEA", "angle:FEB"],
             "Kdyby se tětivy AC a BD v bodě E navzájem půlily (AE = EC a BE = ED), najděme střed F kružnice (III.1) a spojme FE. Podle III.3 by byla FE kolmá na AC (∠FEA = 90°) i na BD (∠FEB = 90°), takže ∠FEA = ∠FEB — část rovná celku (spor s C.N.5)."),
        ],
        "footnotes": [
            ("geometrie", "charakterizace průměrů", "Jediné dvě tětivy kružnice, které se navzájem půlí, jsou průměry (protínající se ve středu kružnice)."),
            ("filologie", "mimostředné přímky", "Servít (1907) překládá řecké μὴ διὰ τοῦ κέντρου elegantním jednoslovným přídavným jménem „mimostředné“."),
        ],
        "neg": ["Platí jen pro tětivy neprocházející středem; dva průměry se v bodě středu vždy půlí."],
        "deps": (["III.1", "III.3", "C.N.5"], []),
    },
    5: {
        "kind": "theorem",
        "title_cs": "Protínají-li se dvě kružnice, nemají společný střed.",
        "enun_cs_mod": "Protínají-li se dvě kružnice, nemohou mít společný střed.",
        "setting_cs_mod": "Nechť se dvě kružnice ABC a CDG protínají v bodech B a C.",
        "concl_cs_mod": "Dvě protínající se kružnice tedy nemohou mít společný střed, což bylo třeba dokázat.",
        "steps": [
            ("proof", "Krok 1 · Důkaz sporem přes společný střed E (Def.I.15, C.N.1)",
             "Spojíme EC a libovolnou polopřímku EFG: EC = EF i EC = EG ⇒ EF = EG (spor)",
             ["circle:O1|ABC", "circle:O2|CDG", "pt:E", "pt:B", "pt:C", "pt:F", "pt:G", "seg:EC", "seg:EF", "seg:EG"],
             "Kdyby měly společný střed E, spojme EC a veďme libovolnou přímku EFG protínající kružnice v F a G. Protože E je středem ABC, je EC = EF; protože je středem CDG, je EC = EG. Tedy EF = EG — menší se rovná většímu, což je spor."),
        ],
        "footnotes": [
            ("geometrie", "soustředné kružnice", "Soustředné (koncentrické) kružnice o různých poloměrech se nemohou protínat ani dotýkat (viz též III.6)."),
            ("axiomatika", "volba polopřímky EFG", "Důkaz předpokládá existenci polopřímky z E, která protíná obě kružnice v různých bodech F ≠ G (protože kružnice nesplývají)."),
        ],
        "neg": ["Dvě různé kružnice se společným středem jsou vždy disjunktní (soustředné)."],
        "deps": (["Def.I.15", "C.N.1", "C.N.5"], ["Různé kružnice se společným středem mají různé poloměry."]),
    },
    6: {
        "kind": "theorem",
        "title_cs": "Dotýkají-li se dvě kružnice, nemají společný střed.",
        "enun_cs_mod": "Dotýkají-li se dvě kružnice, nemohou mít společný střed.",
        "setting_cs_mod": "Nechť se dvě kružnice ABC a CDE dotýkají v bodě C.",
        "concl_cs_mod": "Dvě dotýkající se kružnice tedy nemohou mít společný střed, což bylo třeba dokázat.",
        "steps": [
            ("proof", "Krok 1 · Důkaz sporem přes společný střed F (Def.I.15, C.N.1)",
             "Spojíme FC a polopřímku FEB: FC = FE i FC = FB ⇒ FE = FB (spor)",
             ["circle:O1|ABC", "circle:O2|CDE", "pt:C", "pt:F", "pt:E", "pt:B", "seg:FC", "seg:FE", "seg:FB"],
             "Kdyby měly společný střed F, spojme FC a veďme libovolnou polopřímku FEB protínající kružnice v E a B. Ze společného středu F plyne FC = FE i FC = FB, a tedy FE = FB — menší se rovná většímu, což je spor."),
        ],
        "footnotes": [
            ("filologie", "vnitřní dotyk", "Ačkoli znění věty mluví o dotyku obecně, Eukleidův obrázek i důkaz ukazují vnitřní dotyk; pro vnější dotyk leží středy zjevně na opačných stranách bodu dotyku."),
            ("geometrie", "souvislost s III.5", "Struktura důkazu III.6 je téměř doslovně shodná s III.5 — obě věty vylučují soustřednost kružnic se společným bodem."),
        ],
        "neg": ["Soustředné kružnice o různých poloměrech nemají žádný společný bod dotyku."],
        "deps": (["Def.I.15", "Def.III.3", "C.N.1", "C.N.5"], []),
    },
    7: {
        "kind": "theorem",
        "title_cs": "Z vnitřního bodu na průměru (různého od středu) je nejdelší úsečka procházející středem, nejkratší zbývající část průměru a délka monotónně klesá.",
        "enun_cs_mod": "Zvolíme-li na průměru kružnice bod různý od středu a vedeme-li z něj úsečky ke kružnici, pak nejdelší je část procházející středem, nejkratší je zbývající část průměru, z ostatních je bližší nejdelší vždy delší než vzdálenější a každé délce odpovídají právě dvě symetrické úsečky.",
        "setting_cs_mod": "Nechť je ABCD kružnice s průměrem AD a středem E; nechť je na AD zvolen bod F různý od E a z F jsou vedeny úsečky FB, FC, FG ke kružnici.",
        "concl_cs_mod": "FA je tedy nejdelší, FD nejkratší, platí FB > FC > FG a k FG existuje jediná rovná úsečka FH na druhé straně průměru, což bylo třeba dokázat.",
        "steps": [
            ("proof", "Krok 1 · Maximum FA a monotónnost FB > FC > FG (I.20, I.24)",
             "Trojúhelníkovou nerovností (I.20) je FA = FE + EB > FB; podle věty o rozevření (I.24) je FB > FC > FG",
             ["circle:E,A|ABCD", "seg:AD", "pt:E", "pt:F", "seg:FB", "seg:FC", "seg:FG", "seg:EB", "seg:EC", "seg:EG", "tri:BEF", "angle:BEF"],
             "Spojme BE, CE, GE. V trojúhelníku BEF platí BE + EF > BF (I.20); protože BE = AE, je FA = AE + EF > FB. Dále v trojúhelnících BEF a CEF platí BE = CE, EF společná a ∠BEF > ∠CEF, takže podle I.24 je FB > FC; obdobně FC > FG."),
            ("proof", "Krok 2 · Minimum FD (I.20)",
             "V △GEF platí GF + FE > EG = ED = EF + FD ⇒ FG > FD",
             ["tri:GEF", "pt:D"],
             "V trojúhelníku GEF platí podle trojúhelníkové nerovnosti (I.20) GF + FE > EG. Protože EG = ED = EF + FD, odečtením společné úsečky FE dostaneme FG > FD. Tedy FD je ze všech úseček z bodu F nejkratší."),
            ("proof", "Krok 3 · Právě dvě shodné úsečky FH = FG (I.23, I.4)",
             "Sestrojíme ∠FEH = ∠FEG (I.23) ⇒ △HEF ≅ △GEF ⇒ FH = FG; třetí rovná úsečka neexistuje",
             ["pt:H", "seg:FH", "seg:EH", "tri:HEF", "angle:GEF", "angle:HEF"],
             "Sestrojme na druhé straně průměru u bodu E úhel ∠FEH = ∠FEG (I.23) a spojme FH. Protože GE = EH, EF je společná a úhly při E jsou rovny, platí FH = FG (I.4). Třetí úsečka z F rovná FG nemůže existovat, protože by musela být větší nebo menší než FG podle první části důkazu."),
        ],
        "footnotes": [
            ("geometrie", "extrémní vzdálenosti od vnitřního bodu", "Věta III.7 určuje maximální (R + d) a minimální (R − d) vzdálenost z vnitřního bodu F ke kružnici bez použití analýzy."),
            ("filologie", "čtyři tvrzení v jedné větě", "III.7 a III.8 patří k nejdelším větám Knihy III, protože spojují 4 samostatná tvrzení (maximum, minimum, monotónnost, dvojice symetrických délek) do jediného důkazu."),
        ],
        "neg": ["Bod F nesmí splývat se středem E (ze středu jsou všechny úsečky stejně dlouhé = r)."],
        "deps": (["I.4", "I.20", "I.23", "I.24"], []),
    },
    8: {
        "kind": "theorem",
        "title_cs": "Z vnějšího bodu kružnice je nejdelší sečna procházející středem, nejkratší vnější část téže přímky a délky monotónně klesají/rostou.",
        "enun_cs_mod": "Zvolíme-li bod vně kružnice a vedeme-li z něj přímky protínající kružnici, pak z úseček dopadajících na vydutou (vzdálenější) část kružnice je nejdelší ta, která prochází středem, a bližší je delší než vzdálenější; z úseček na vypuklou (bližší) část je nejkratší ta na spojnici se středem a bližší je kratší než vzdálenější.",
        "setting_cs_mod": "Nechť je ABC kružnice se středem M a bod D leží vně; nechť jsou z D vedeny přímky DA (přes střed M), DE, DF, DC.",
        "concl_cs_mod": "Na vzdálenější části tedy platí DA > DE > DF > DC, na bližší DG < DK < DL a z D existují právě dvě symetrické úsečky dané délky, což bylo třeba dokázat.",
        "steps": [
            ("proof", "Krok 1 · Maximum DA a klesání DE > DF > DC na vzdálenější části (III.1, I.20, I.24)",
             "V △EMD je DM + ME = DA > DE (I.20); z ∠EMD > ∠FMD > ∠CMD plyne DE > DF > DC (I.24)",
             ["circle:M,A|ABC", "pt:M", "pt:D", "seg:DA", "seg:DE", "seg:DF", "seg:DC", "seg:ME", "seg:MF", "tri:EMD"],
             "Najděme střed M (III.1) a spojme ME, MF, MC. Protože AM = EM, je AD = MD + ME > ED (I.20). V trojúhelnících EMD a FMD jsou dvě strany shodné a ∠EMD > ∠FMD, takže podle I.24 je DE > DF; obdobně DF > DC."),
            ("proof", "Krok 2 · Minimum DG a růst DG < DK < DL na bližší části (I.20, I.21)",
             "V △MKD je MK + KD > MD = MG + GD ⇒ KD > GD; podle I.21 roste délka s odklonem od DG",
             ["pt:G", "pt:K", "seg:DK", "seg:MK", "tri:KMD"],
             "Pro bližší oblouk: v trojúhelníku MKD platí MK + KD > MD (I.20). Protože MK = MG, odečtením dostaneme KD > GD, takže GD je nejkratší. Aplikací věty I.21 na vnořené trojúhelníky s vrcholem uvnitř dále plyne, že bližší úsečka k GD je vždy kratší než vzdálenější."),
            ("proof", "Krok 3 · Právě dvě symetrické úsečky DL = DK (I.23, I.4)",
             "Sestrojíme ∠DML = ∠DMK (I.23) ⇒ △LMD ≅ △KMD ⇒ DL = DK",
             ["pt:L", "seg:DL", "seg:ML", "tri:LMD", "angle:KMD", "angle:LMD"],
             "Sestrojme na druhé straně přímky DM úhel ∠DML = ∠DMK (I.23) a spojme DL. Protože MK = ML a MD je společná, platí podle I.4 rovnost DL = DK. Žádná třetí stejně dlouhá úsečka z D k téže části kružnice neexistuje."),
        ],
        "footnotes": [
            ("geometrie", "vnější dvojče III.7", "Věta III.8 je vnějším protějškem věty III.7: nejdelší úsečka z vnějšího bodu D má délku d + R (přes střed), nejkratší d − R."),
            ("terminologie", "vydutý a vypuklý oblouk", "Eukleidés rozlišuje „vydutou“ (κοίλη — odvrácenou, konkávní vůči D) a „vypuklou“ (κυρτή — přivrácenou, konvexní vůči D) část kružnice."),
        ],
        "neg": ["Bod D musí ležet vně kružnice (|MD| > r); pro vnitřní bod platí věta III.7."],
        "deps": (["III.1", "I.4", "I.20", "I.21", "I.23", "I.24"], []),
    },
    9: {
        "kind": "theorem",
        "title_cs": "Vedou-li z vnitřního bodu kružnice více než dvě stejně dlouhé úsečky ke kružnici, je tento bod středem.",
        "enun_cs_mod": "Jestliže z bodu uvnitř kružnice vedou ke kružnici více než dvě stejně dlouhé úsečky, pak je tento bod středem kružnice.",
        "setting_cs_mod": "Nechť je D bod uvnitř kružnice ABC a nechť jsou tři úsečky DA, DB, DC ke kružnici stejně dlouhé.",
        "concl_cs_mod": "Bod D je tedy středem kružnice ABC, což bylo třeba dokázat.",
        "steps": [
            ("construction", "Krok 1 · Tětivy AB, BC a jejich kolmé osy GK, HL (I.10)",
             "Spojíme AB, BC, rozpůlíme je v E, F a vedeme přímky DE (GK) a DF (HL)",
             ["circle:D,A|ABC", "pt:D", "seg:DA", "seg:DB", "seg:DC", "seg:AB", "seg:BC", "pt:E", "pt:F", "seg:GK", "seg:HL"],
             "Spojme AB a BC, rozpůlme je v bodech E a F (I.10) a spojnice DE, DF prodlužme k obvodu jako přímky GK a HL."),
            ("proof", "Krok 2 · GK a HL jsou kolmé osy tětiv → jejich průsečík D je střed (I.8, III.1 por.)",
             "Z △ADE ≅ △BDE plyne GK ⊥ AB a obdobně HL ⊥ BC; obě procházejí středem, jejich jediný průsečík je D",
             ["tri:ADE", "tri:BDE", "angle:DEA", "angle:DFC"],
             "V trojúhelnících ADE a BDE je AE = EB, DE společná a DA = DB, takže ∠DEA = ∠DEB (I.8) — jsou tedy pravé. Přímka GK půlí AB kolmo, takže na ní leží střed kružnice (důsledek III.1). Z téhož důvodu leží střed i na HL. Dvě různé přímky mají jediný společný bod D, který je tedy středem."),
        ],
        "footnotes": [
            ("geometrie", "tři body určují kružnici", "Věta III.9 říká, že tři různé body kružnice jednoznačně určují její střed — je to tedy kritérium středu (využité hned v III.10)."),
            ("filologie", "alternativní důkaz z III.7", "Již antický komentátor poznamenal, že III.9 plyne i přímo z III.7: z jiného bodu než středu mohou ke kružnici vést nejvýše dvě stejně dlouhé úsečky."),
        ],
        "neg": ["Dvě rovné úsečky nestačí (každý bod na ose tětivy má dvě rovné úsečky ke kružnici); jsou třeba alespoň tři."],
        "deps": (["I.8", "I.10", "III.1"], ["Dvě různé přímky se protínají nejvýše v jednom bodě."]),
    },
    10: {
        "kind": "theorem",
        "title_cs": "Kružnice neprotíná kružnici ve více než dvou bodech.",
        "enun_cs_mod": "Dvě kružnice se nemohou protínat ve více než dvou bodech.",
        "setting_cs_mod": "Nechť se kružnice ABC a DEF (pro důkaz sporem) protínají ve více než dvou bodech, a to v B, G, H.",
        "concl_cs_mod": "Kružnice tedy neprotíná kružnici ve více než dvou bodech, což bylo třeba dokázat.",
        "steps": [
            ("construction", "Krok 1 · Tětivy BG, BH a jejich kolmé osy (I.10, I.11)",
             "Spojíme tětivy BG a BH, rozpůlíme je a vztyčíme jejich kolmé osy; průsečík označíme P",
             ["circle:O1|ABC", "circle:O2|DEF", "pt:B", "pt:G", "pt:H", "seg:BG", "seg:BH", "pt:P"],
             "Kdyby se kružnice ABC a DEF protínaly ve třech bodech B, G, H, spojme tětivy BG a BH, rozpůlme je (I.10) a v jejich středech vztyčme kolmé osy (I.11), které se protnou v bodě P."),
            ("proof", "Krok 2 · Společný střed P vede ke sporu s větou III.5 (III.1 por., III.5)",
             "Obě kolmé osy obsahují střed kružnice ABC i DEF ⇒ P je jejich společný střed — spor s III.5",
             ["seg:PB", "seg:PG", "seg:PH"],
             "Protože tětivy BG a BH leží v obou kružnicích, procházejí jejich kolmé osy podle důsledku III.1 středem kružnice ABC i středem kružnice DEF. Jejich průsečík P by tedy byl společným středem obou protínajících se kružnic, což odporuje větě III.5."),
        ],
        "footnotes": [
            ("geometrie", "stupeň algebraické křivky", "Z pohledu analytické geometrie je kružnice křivkou 2. stupně a dvě různé kružnice se protínají v nejvýše 2 reálných bodech (jejich rozdíl je lineární rovnice radikální osy)."),
            ("axiomatika", "nekolinearita tří bodů", "Tři různé body na kružnici nemohou ležet na jedné přímce (podle III.2), takže kolmé osy BG a BH nejsou rovnoběžné a skutečně se protnou v bodě P."),
        ],
        "neg": ["Platí pro dvě různé kružnice; totožné kružnice splývají v nekonečně mnoha bodech."],
        "deps": (["III.1", "III.5", "I.10", "I.11"], ["Osy dvou nerovnoběžných tětiv se protínají."]),
    },
    11: {
        "kind": "theorem",
        "title_cs": "Dotýkají-li se dvě kružnice zevnitř, prochází prodloužená spojnice jejich středů bodem dotyku.",
        "enun_cs_mod": "Jestliže se dvě kružnice dotýkají zevnitř, pak přímka spojující jejich středy prodloužená prochází bodem dotyku.",
        "setting_cs_mod": "Nechť se kružnice ABC (se středem F) a ADE (se středem G) dotýkají zevnitř v bodě A.",
        "concl_cs_mod": "Prodloužená spojnice středů FG tedy prochází bodem vnitřního dotyku A, což bylo třeba dokázat.",
        "steps": [
            ("proof", "Krok 1 · Důkaz sporem trojúhelníkovou nerovností (I.20)",
             "Kdyby FG neprocházela A, v △FAG by FG + GA > FA = FH ⇒ GD > GH (spor)",
             ["circle:F,A|ABC", "circle:G,A|ADE", "pt:A", "pt:F", "pt:G", "seg:FG", "seg:FA", "seg:GA", "seg:AB"],
             "Kdyby prodloužená střednice FG neprocházela bodem dotyku A, nechť protne kružnice v jiných bodech (označme směr jako FGH). Spojme FA a GA. V trojúhelníku FAG platí FG + GA > FA (I.20). Protože FA je poloměr vnější a GA poloměr vnitřní kružnice, dostaneme spor, že část poloměru je delší než celý poloměr (menší > větší). Střednice FG tedy musí procházet bodem A."),
        ],
        "footnotes": [
            ("geometrie", "vzdálenost středů", "Při vnitřním dotyku kružnic o poloměrech R > r je vzdálenost jejich středů rovna přesně rozdílu poloměrů |FG| = R − r."),
            ("filologie", "spojnice středů", "Věty III.11 (vnitřní dotyk) a III.12 (vnější dotyk) spolu tvoří základ pro všechny konstrukce dotykových kružnic a Apolloniovy úlohy."),
        ],
        "neg": ["Platí pro vnitřní dotyk dvou různých kružnic; středy F a G jsou různé (III.6)."],
        "deps": (["III.6", "I.20", "Def.III.3"], []),
    },
    12: {
        "kind": "theorem",
        "title_cs": "Dotýkají-li se dvě kružnice zvenčí, prochází spojnice jejich středů bodem dotyku.",
        "enun_cs_mod": "Jestliže se dvě kružnice dotýkají zvenčí, pak úsečka spojující jejich středy prochází bodem dotyku.",
        "setting_cs_mod": "Nechť se kružnice ABC (se středem F) a ADE (se středem G) dotýkají zvenčí v bodě A.",
        "concl_cs_mod": "Spojnice středů FG tedy prochází bodem vnějšího dotyku A, což bylo třeba dokázat.",
        "steps": [
            ("proof", "Krok 1 · Důkaz sporem trojúhelníkovou nerovností (I.20)",
             "Kdyby FG neprocházela A, pak FG > FA + AG (neboť mezera mezi kružnicemi), což odporuje FA + AG > FG (I.20)",
             ["circle:F,A|ABC", "circle:G,A|ADE", "pt:F", "pt:G", "pt:A", "seg:FG", "seg:FA", "seg:AG"],
             "Kdyby úsečka FG neprocházela bodem A, nechť protíná kružnice v bodech C a D. Pak FC = FA a GD = GA, takže FA + AG = FC + GD < FG (neboť mezi C a D zbývá úsečka CD). V trojúhelníku FAG však platí FA + AG > FG (I.20) — spor. Spojnice FG tedy prochází bodem A."),
        ],
        "footnotes": [
            ("geometrie", "součet poloměrů", "Při vnějším dotyku kružnic o poloměrech R a r je vzdálenost jejich středů rovna přesně součtu poloměrů |FG| = R + r."),
            ("axiomatika", "pořadí bodů", "Důkaz využívá toho, že úsečka FG při vnějším dotyku bez průchodu bodem A opustí první kružnici dříve, než vstoupí do druhé."),
        ],
        "neg": ["Platí pro vnější dotyk dvou kružnic."],
        "deps": (["I.20", "Def.III.3"], []),
    },
    13: {
        "kind": "theorem",
        "title_cs": "Kružnice se nedotýká kružnice ve více než jednom bodě, ať se dotýká zevnitř, nebo zvenčí.",
        "enun_cs_mod": "Dvě kružnice se nemohou dotýkat ve více než jednom bodě, ať už se dotýkají zevnitř, nebo zvenčí.",
        "setting_cs_mod": "Nechť se (pro důkaz sporem) kružnice ABDC a EBFD dotýkají ve dvou bodech B a D, nejprve zevnitř a poté zvenčí.",
        "concl_cs_mod": "Kružnice se tedy nedotýká jiné kružnice ve více než jednom bodě, což bylo třeba dokázat.",
        "steps": [
            ("proof", "Krok 1 · Vnitřní dotyk ve dvou bodech B, D vede ke sporu (III.11, III.1)",
             "Střednice GH musí procházet oběma body B i D ⇒ GB = HD a současně HB > GD (spor)",
             ["circle:G,B|ABDC", "circle:H,B|EBFD", "pt:G", "pt:H", "pt:B", "pt:D", "seg:GH", "seg:BD"],
             "Dotýkají-li se kružnice zevnitř v bodech B a D, najděme jejich středy G a H (III.1). Podle III.11 musí přímka GH procházet bodem B i bodem D, takže oba body leží na téže přímce BGHD. Protože G je středem ABDC, platí BG = GD; pak by ale BG > HD, avšak současně BH = HD a BH > BG — spor."),
            ("proof", "Krok 2 · Vnější dotyk ve dvou bodech A, C vede ke sporu (III.2)",
             "Tětiva AC by ležela uvnitř obou vně ležících kružnic současně — spor",
             ["pt:A", "pt:C", "seg:AC"],
             "Dotýkaly-li by se kružnice zvenčí ve dvou bodech A a C, pak by spojnice AC podle věty III.2 ležela celá uvnitř první kružnice a zároveň celá uvnitř druhé kružnice, což je při vnějším dotyku nemožné."),
        ],
        "footnotes": [
            ("geometrie", "jednoznačnost bodu dotyku", "Spolu s III.10 tato věta kompletně klasifikuje vzájemnou polohu dvou různých kružnic: mohou mít 0, 1 (dotyk), nebo 2 (průnik) společné body."),
            ("filologie", "dva případy důkazu", "Eukleidés čistě odděluje případ vnitřního dotyku (využívající III.11) od případu vnějšího dotyku (využívající konvexnost z III.2)."),
        ],
        "neg": ["Platí pro dvě různé kružnice; totožné kružnice mají společné všechny body."],
        "deps": (["III.1", "III.2", "III.11"], []),
    },
    14: {
        "kind": "theorem",
        "title_cs": "V kružnici jsou shodné tětivy stejně vzdáleny od středu; a tětivy stejně vzdálené od středu jsou shodné.",
        "enun_cs_mod": "V kružnici mají stejně dlouhé tětivy stejnou vzdálenost od středu; a naopak, tětivy stejně vzdálené od středu jsou stejně dlouhé.",
        "setting_cs_mod": "Nechť jsou v kružnici ABDC se středem E dány tětivy AB a CD a kolmice EF ⊥ AB, EG ⊥ CD.",
        "concl_cs_mod": "Tětivy v kružnici jsou tedy shodné právě tehdy, když jsou stejně vzdáleny od středu, což bylo třeba dokázat.",
        "steps": [
            ("construction", "Krok 1 · Střed E, kolmice EF, EG a poloměry AE, EC (III.1, I.12, III.3)",
             "Spustíme kolmice EF ⊥ AB, EG ⊥ CD; podle III.3 platí AF = ½AB a CG = ½CD",
             ["circle:E,A|ABDC", "seg:AB", "seg:CD", "pt:E", "seg:EF", "seg:EG", "seg:AE", "seg:EC", "angle:EFA", "angle:EGC"],
             "Najděme střed E (III.1), spusťme kolmice EF na AB a EG na CD (I.12) a spojme AE, EC. Protože EF a EG procházejí středem kolmo na tětivy, půlí je (III.3): AF = FB a CG = GD."),
            ("proof", "Krok 2 · Přímý směr: AB = CD ⇒ EF = EG (I.47)",
             "Z Pythagorovy věty AE² = AF² + FE² a EC² = CG² + GE² plyne při AE = EC a AF = CG rovnost EF = EG",
             ["tri:AEF", "tri:CEG"],
             "Je-li AB = CD, pak jejich poloviny jsou stejné (AF = CG), tedy AF² = CG². Protože poloměry AE = EC, podle Pythagorovy věty (I.47) platí AF² + FE² = AE² = EC² = CG² + GE². Odečtením AF² = CG² dostaneme FE² = GE², tedy EF = EG."),
            ("proof", "Krok 3 · Obrácený směr: EF = EG ⇒ AB = CD (I.47)",
             "Z téže Pythagorovy rovnosti při EF = EG plyne AF = CG, a tedy AB = 2·AF = 2·CG = CD",
             ["seg:AB", "seg:CD", "seg:EF", "seg:EG"],
             "Naopak je-li EF = EG, pak FE² = GE². Z rovnosti AF² + FE² = CG² + GE² odečtením dostaneme AF² = CG², odkud AF = CG, a jejich dvojnásobky AB = CD jsou si rovny."),
        ],
        "footnotes": [
            ("geometrie", "Pythagorova věta v kružnici", "Eukleidés zde poprvé v Knize III používá Pythagorovu větu (I.47) jako vztah $r^2 = (t/2)^2 + d^2$ mezi poloměrem, polovinou tětivy a vzdáleností od středu."),
            ("terminologie", "vzdálenost přímky od středu", "Pojem „stejně vzdálené od středu“ byl zaveden v definici Def. III.4 právě prostřednictvím délek kolmic EF a EG."),
        ],
        "neg": ["Platí pro tětivy téže kružnice (nebo shodných kružnic o stejném poloměru)."],
        "deps": (["III.1", "III.3", "I.12", "I.47", "Def.III.4"], []),
    },
    15: {
        "kind": "theorem",
        "title_cs": "Ze všech tětiv v kružnici je nejdelší průměr a z ostatních je bližší středu vždy delší než vzdálenější.",
        "enun_cs_mod": "Ze všech tětiv v kružnici je nejdelší průměr; z ostatních tětiv je ta, která leží blíže středu, vždy delší než ta, která je vzdálenější.",
        "setting_cs_mod": "Nechť je ABCD kružnice s průměrem AD a středem E; nechť je tětiva BC blíže středu než tětiva FG.",
        "concl_cs_mod": "Průměr AD je tedy nejdelší a bližší tětiva BC je delší než vzdálenější FG, což bylo třeba dokázat.",
        "steps": [
            ("construction", "Krok 1 · Kolmice EH < EK, přenesení EL = EH a tětiva MN = BC (I.12, I.3, I.11, III.14)",
             "Na delší kolmici EK naneseme EL = EH a vztyčíme tětivu MN ⊥ EK, takže MN = BC",
             ["circle:E,A|ABCD", "seg:AD", "seg:BC", "seg:FG", "seg:EH", "seg:EK", "pt:L", "seg:MN", "angle:EHB", "angle:EKF"],
             "Spusťme ze středu E kolmice EH na BC a EK na FG (I.12); protože BC je blíže středu, je EK > EH (Def.III.5). Nanesme EL = EH (I.3), bodem L veďme tětivu MN kolmou na EK (I.11) a spojme EM, EN, EF, EG. Podle III.14 platí MN = BC."),
            ("proof", "Krok 2 · AD > BC a MN > FG (I.20, I.24)",
             "V △EMN je AD = EM + EN > MN = BC (I.20); z ∠MEN > ∠FEG plyne MN > FG (I.24)",
             ["seg:EM", "seg:EN", "seg:EF", "seg:EG", "tri:EMN", "tri:EFG"],
             "Protože AE = EM a ED = EN, je AD = EM + EN > MN (I.20), tedy AD > BC. Dále v trojúhelnících EMN a EFG jsou dvě strany shodné (poloměry) a úhel ∠MEN > ∠FEG (neboť MN odděluje střed od FG), takže podle I.24 je MN > FG, a tedy BC > FG."),
        ],
        "footnotes": [
            ("geometrie", "monotónnost délky tětivy", "Funkce t(d) = 2√(r² − d²) je ostře klesající na intervalu [0, r]: pro d = 0 nabývá maxima 2r (průměr)."),
            ("terminologie", "Def. III.5", "Věta přímo navazuje na definici Def. III.5 („vzdálenější je ta, na kterou dopadá delší kolmice“)."),
        ],
        "neg": ["Pro stejné vzdálenosti EH = EK jsou tětivy shodné (III.14)."],
        "deps": (["III.14", "I.3", "I.11", "I.12", "I.20", "I.24", "Def.III.5"], []),
    },
    16: {
        "kind": "theorem",
        "title_cs": "Kolmice vztyčená na konci průměru padne celá mimo kružnici; mezi ni a oblouk nevložíš žádnou jinou přímku a rohovinový úhel je menší než jakýkoli ostrý úhel.",
        "enun_cs_mod": "Kolmice vztyčená ke konci průměru kružnice leží celá mimo kružnici; do prostoru mezi tuto kolmici a kruhový oblouk nelze vložit žádnou další přímku; úhel půlkruhu je větší a zbývající (rohovinový) úhel je menší než libovolný ostrý přímočarý úhel.",
        "setting_cs_mod": "Nechť je ABC kružnice se středem D a průměrem AB; v bodě A nechť je vztyčena kolmice AE na AB.",
        "concl_cs_mod": "Kolmice AE se tedy kružnice dotýká v bodě A, leží celá vně a mezi ni a kružnici nevložíme žádnou jinou přímku, což bylo třeba dokázat.",
        "steps": [
            ("proof", "Krok 1 · Kolmice AE leží celá vně kružnice (I.5, I.17)",
             "Kdyby AE padla dovnitř do C, pak v △DAC by ∠DAC = ∠DCA = 90° — součet dvou úhlů = 2R (spor s I.17)",
             ["circle:D,A|ABC", "seg:AB", "seg:AE", "angle:DAE", "pt:C", "seg:DC", "tri:DAC"],
             "Kdyby kolmice AE padla dovnitř kružnice a protnula ji v bodě C, spojme DC. Protože DA = DC, platí ∠DAC = ∠DCA (I.5). Avšak ∠DAC je pravý, takže i ∠DCA je pravý — v trojúhelníku DAC by součet dvou úhlů byl roven dvěma pravým, což odporuje větě I.17. Kolmice AE tedy padá celá mimo kružnici."),
            ("proof", "Krok 2 · Mezi AE a oblouk nelze vložit jinou přímku AF (I.12, I.19)",
             "Spustíme kolmici DG ⊥ AF: DG < DA (poloměr), takže G leží uvnitř kružnice — AF kružnici protíná",
             ["pt:F", "seg:AF", "pt:G", "seg:DG"],
             "Kdyby do prostoru mezi přímku AE a kružnici bylo možno vložit jinou přímku AF, spusťme na ni ze středu D kolmici DG (I.12). Protože ∠DGA je pravý a ∠DAG ostrý, leží proti většímu úhlu delší strana (I.19), tedy DA > DG. Bod G proto leží uvnitř kružnice a přímka AF kružnici protíná — spor."),
            ("proof", "Krok 3 · Úhel půlkruhu a rohovinový (kontingentní) úhel",
             "Z předchozího plyne, že rohovinový úhel mezi tečnou AE a obloukem je menší než libovolný ostrý úhel",
             ["seg:AE", "circle:D,A|ABC"],
             "Odtud ihned plyne, že smíšený úhel půlkruhu (mezi průměrem AB a obloukem) je větší než jakýkoli ostrý přímočarý úhel, zatímco zbývající rohovinový úhel mezi obloukem a tečnou AE je menší než jakýkoli ostrý přímočarý úhel. V důsledku (porisma) je kolmice na konci průměru tečnou kružnice."),
        ],
        "footnotes": [
            ("filologie", "rohovinový úhel (horn angle)", "Slavný „rohovinový úhel“ (řecky κερατοειδὴς γωνία) z III.16 vyvolal staleté spory (Peletier, Clavius, Wallis, Leibniz): je to nearchimédovská veličina, menší než libovolný kladný přímočarý úhel, a přesto nenulová!"),
            ("geometrie", "porisma: existence tečny", "Důsledek na konci III.16 zaručuje, že kolmice vztyčená na konci průměru je vždy tečnou kružnice (využito hned v III.17 a III.37)."),
        ],
        "neg": ["Jakýkoli jiný úhel než 90° v bodě A dává sečnu, nikoli tečnu."],
        "deps": (["I.5", "I.12", "I.17", "I.19", "Def.III.2"], ["V bodě dotyku existuje jediná tečna."]),
    },
    17: {
        "kind": "construction",
        "title_cs": "Z daného vnějšího bodu sestrojit tečnu k dané kružnici.",
        "enun_cs_mod": "Z daného bodu vně kružnice sestrojit přímku, která se dané kružnice dotýká (tečnu).",
        "setting_cs_mod": "Nechť je dán bod A vně dané kružnice BCD; úkolem je vést z bodu A tečnu ke kružnici BCD.",
        "concl_cs_mod": "Přímka AB je tedy hledanou tečnou vedenou z bodu A ke kružnici BCD, což bylo třeba sestrojit.",
        "steps": [
            ("construction", "Krok 1 · Soustředná kružnice AFG, kolmice DF a průsečík B (III.1, I.11)",
             "Najdeme střed E, opíšeme kružnici o poloměru EA, v D vztyčíme kolmici DF a spojíme EF → bod B",
             ["circle:E,D|BCD", "pt:A", "pt:E", "seg:AE", "pt:D", "circle:E,A|AFG", "seg:DF", "seg:EF", "pt:B", "angle:EDF"],
             "Najděme střed E kružnice BCD (III.1), spojme AE (protne BCD v D), opíšeme ze středu E kružnici AFG o poloměru EA, v bodě D vztyčme kolmici DF k AE (I.11) a spojme EF (protne BCD v B) a nakonec spojme AB."),
            ("proof", "Krok 2 · Shodnost △EDF ≅ △EBA ⇒ ∠EBA = 90° ⇒ AB je tečna (I.4, III.16 por.)",
             "Protože EA = EF, ED = EB a úhel při E je společný, je ∠EBA = ∠EDF = 90°",
             ["seg:AB", "tri:EDF", "tri:EBA", "angle:EBA"],
             "V trojúhelnících EDF a EBA je EF = EA (poloměry AFG), ED = EB (poloměry BCD) a úhel při E je společný; podle I.4 jsou tedy shodné a ∠EBA = ∠EDF = 90°. Podle důsledku III.16 je kolmice AB na konci poloměru EB tečnou kružnice BCD."),
        ],
        "footnotes": [
            ("geometrie", "Eukleidova vs. Thaletova konstrukce", "Všimněte si, že Eukleidés v III.17 ještě nemá Thaletovu větu (tu dokáže až v III.31), proto nepoužívá kružnici nad průměrem AE, ale elegantní soustřednou kružnici o poloměru EA!"),
            ("geometrie", "dvě tečny z vnějšího bodu", "Vztyčením kolmice DF na obě strany úsečky AE dostaneme obě symetrické tečny z vnějšího bodu A."),
        ],
        "neg": ["Bod A musí ležet vně kružnice (|EA| > r); z vnitřního bodu tečna neexistuje."],
        "deps": (["III.1", "III.16", "I.4", "I.11", "Post.3"], []),
    },
    18: {
        "kind": "theorem",
        "title_cs": "Dotýká-li se přímka kružnice, je poloměr do bodu dotyku kolmý na tuto tečnu.",
        "enun_cs_mod": "Dotýká-li se přímka kružnice, pak úsečka spojující střed kružnice s bodem dotyku je na tuto tečnu kolmá.",
        "setting_cs_mod": "Nechť se přímka DE dotýká kružnice ABC (se středem F) v bodě C a nechť je spojena FC.",
        "concl_cs_mod": "Poloměr FC je tedy kolmý na tečnu DE, což bylo třeba dokázat.",
        "steps": [
            ("proof", "Krok 1 · Důkaz sporem přes jinou kolmici FG (I.12, I.19)",
             "Kdyby FC nebyla kolmá, spusťme FG ⊥ DE: v △FCG by FC > FG, avšak FB = FC < FG (spor)",
             ["circle:F,C|ABC", "seg:DE", "pt:F", "pt:C", "seg:FC", "pt:G", "pt:B", "seg:FG", "tri:FCG", "angle:FCE"],
             "Kdyby FC nebyla kolmá na DE, spusťme ze středu F na DE kolmici FG (I.12), která protne kružnici v B. Protože ∠FGC je pravý, je ∠FCG ostrý (I.17), takže v trojúhelníku FCG platí FC > FG (I.19). Avšak FC = FB, takže FB > FG — menší větší než větší, což je spor. Tedy FC ⊥ DE."),
        ],
        "footnotes": [
            ("geometrie", "obrácení III.16", "Věta III.18 je přímým obrácením důsledku III.16: zatímco III.16 říká „kolmice na poloměr ⇒ tečna“, III.18 říká „tečna ⇒ poloměr je na ni kolmý“."),
            ("geometrie", "nejkratší vzdálenost ke tečně", "Z důkazu zároveň plyne, že bod dotyku C je nejbližším bodem tečny DE ke středu F."),
        ],
        "neg": ["Platí pouze pro tečnu; pro sečnu není poloměr do průsečíku kolmý."],
        "deps": (["III.1", "I.12", "I.17", "I.19", "Def.III.2"], []),
    },
    19: {
        "kind": "theorem",
        "title_cs": "Dotýká-li se přímka kružnice, prochází kolmice vztyčená v bodě dotyku středem kružnice.",
        "enun_cs_mod": "Dotýká-li se přímka kružnice a v bodě dotyku k ní vztyčíme kolmici, pak na této kolmici leží střed kružnice.",
        "setting_cs_mod": "Nechť se přímka DE dotýká kružnice ABC v bodě C a nechť je z C vztyčena kolmice CA na DE.",
        "concl_cs_mod": "Střed kružnice ABC tedy leží na kolmici CA, což bylo třeba dokázat.",
        "steps": [
            ("proof", "Krok 1 · Důkaz sporem přes střed F mimo CA (III.18, C.N.5)",
             "Kdyby střed F ležel mimo CA, pak podle III.18 je ∠FCE = 90° = ∠ACE (část = celek, spor)",
             ["circle:O,C|ABC", "seg:DE", "seg:CA", "pt:F", "seg:CF", "angle:ACE", "angle:FCE"],
             "Kdyby střed F neležel na CA, spojme CF. Protože se DE dotýká kružnice v C a CF je poloměr do bodu dotyku, je podle III.18 úhel ∠FCE pravý. Avšak i ∠ACE je pravý, tedy ∠FCE = ∠ACE — menší se rovná většímu, což je spor. Střed tedy leží na CA."),
        ],
        "footnotes": [
            ("geometrie", "konstrukce kružnice s danou tečnou", "Věta III.19 je základním nástrojem pro hledání středu kružnice, o níž známe tečnu a bod dotyku."),
            ("axiomatika", "jednoznačnost kolmice", "Důkaz vyjadřuje jednoznačnost kolmice v daném bodě přímky (využívá C.N.5)."),
        ],
        "neg": ["Kolmice musí být vztyčena přímo v bodě dotyku C."],
        "deps": (["III.18", "C.N.5"], []),
    },
    20: {
        "kind": "theorem",
        "title_cs": "Středový úhel v kružnici je dvakrát větší než obvodový úhel stojící na témže oblouku.",
        "enun_cs_mod": "V kružnici je středový úhel vždy dvojnásobkem obvodového úhlu, který stojí na témže oblouku.",
        "setting_cs_mod": "Nechť je v kružnici ABC úhel ∠BEC středový a úhel ∠BAC obvodový, oba stojící na témže oblouku BC.",
        "concl_cs_mod": "Středový úhel ∠BEC je tedy dvakrát větší než obvodový úhel ∠BAC, což bylo třeba dokázat.",
        "steps": [
            ("construction", "Krok 1 · Průměr AF a dva rovnoramenné trojúhelníky △EAB, △EAC (I.5, I.32)",
             "Spojíme AE a prodloužíme do F; v △EAB je vnější ∠BEF = 2·∠EAB a v △EAC je ∠FEC = 2·∠EAC",
             ["circle:E,A|ABC", "seg:AF", "tri:EAB", "tri:EAC", "angle:BEF", "angle:FEC"],
             "Spojme AE a prodlužme ji k obvodu do F. Protože EA = EB, platí ∠EAB = ∠EBA (I.5); vnější úhel ∠BEF trojúhelníku EAB se rovná součtu obou vnitřních protějších (I.32), tedy ∠BEF = 2·∠EAB. Ze stejného důvodu platí v trojúhelníku EAC rovnost ∠FEC = 2·∠EAC."),
            ("proof", "Krok 2 · Součet (příp. rozdíl) úhlů ⇒ ∠BEC = 2·∠BAC",
             "Sečtením (leží-li E uvnitř ∠BAC) nebo odečtením (leží-li E vně) dostaneme ∠BEC = 2·∠BAC",
             ["angle:BAC", "angle:BEC"],
             "Sečteme-li obě rovnosti (když střed E leží uvnitř úhlu ∠BAC), dostaneme ∠BEC = ∠BEF + ∠FEC = 2·(∠EAB + ∠EAC) = 2·∠BAC. Leží-li střed E mimo úhel ∠BAC, stejným způsobem odečteme ∠FEC − ∠FEB = 2·(∠EAC − ∠EAB) = 2·∠BAC."),
        ],
        "footnotes": [
            ("geometrie", "základní věta o obvodovém úhlu", "Věta III.20 je pilířem celé druhé poloviny Knihy III: bezprostředně z ní plynou III.21 (konstantnost obvodového úhlu), III.22 (tětivový čtyřúhelník) i III.31 (Thaletova věta)."),
            ("axiomatika", "nekonvexní středový úhel", "Eukleidés v III.20 uvažuje jen středové úhly menší než 2R (nepracuje s nekonvexními úhly > 180°); proto pro menší úseč v III.21–22 musí postupovat obezřetně."),
        ],
        "neg": ["Platí pro úhly stojící na témže oblouku (pro opačný oblouk je obvodový úhel doplňkový do 180°)."],
        "deps": (["I.5", "I.32", "Def.III.9"], []),
    },
    21: {
        "kind": "theorem",
        "title_cs": "Obvodové úhly v téže kruhové úseči jsou si navzájem rovny.",
        "enun_cs_mod": "Všechny obvodové úhly ležící v téže kruhové úseči jsou si navzájem rovny.",
        "setting_cs_mod": "Nechť jsou v kružnici ABCD úhly ∠BAD a ∠BED obvodové úhly v téže úseči BAED.",
        "concl_cs_mod": "Obvodové úhly ∠BAD a ∠BED v téže úseči jsou si tedy rovny, což bylo třeba dokázat.",
        "steps": [
            ("proof", "Krok 1 · Středový úhel ∠BFD = 2·∠BAD i 2·∠BED (III.1, III.20)",
             "Oba obvodové úhly jsou polovinou téhož středového úhlu ∠BFD, jsou tedy shodné",
             ["circle:F,A|ABCD", "pt:F", "seg:FB", "seg:FD", "angle:BAD", "angle:BED", "angle:BFD"],
             "Najděme střed F kružnice ABCD (III.1) a spojme FB, FD. Středový úhel ∠BFD a obvodový úhel ∠BAD stojí na témže oblouku BCD, takže podle III.20 je ∠BFD = 2·∠BAD. Z téhož důvodu je ∠BFD = 2·∠BED. Poloviny téhož úhlu jsou si rovny, tedy ∠BAD = ∠BED."),
        ],
        "footnotes": [
            ("geometrie", "množina bodů s daným zorným úhlem", "Věta III.21 ukazuje, že kruhový oblouk je geometrickým místem bodů, z nichž je úsečka BD vidět pod konstantním úhlem."),
            ("axiomatika", "úseč menší než půlkruh", "Protože Eukleidés nepoužívá nekonvexní středové úhly, dokazuje III.21 jen pro úseč větší než půlkruh; případ menší úseče lze doplnit přes tětivový čtyřúhelník (III.22)."),
        ],
        "neg": ["Body A a E musí ležet na témže oblouku (v téže úseči); na opačném oblouku je úhel doplňkový do 180° (III.22)."],
        "deps": (["III.1", "III.20", "Def.III.8"], []),
    },
    22: {
        "kind": "theorem",
        "title_cs": "Součet protějších úhlů čtyřúhelníku vepsaného do kružnice se rovná dvěma pravým úhlům.",
        "enun_cs_mod": "Součet protějších vnitřních úhlů každého tětivového čtyřúhelníku (vepsaného do kružnice) se rovná dvěma pravým úhlům (180°).",
        "setting_cs_mod": "Nechť je čtyřúhelník ABCD vepsán do kružnice ABCD.",
        "concl_cs_mod": "Součet protějších úhlů ∠ABC + ∠ADC (i ∠BAD + ∠BCD) se tedy rovná dvěma pravým, což bylo třeba dokázat.",
        "steps": [
            ("construction", "Krok 1 · Úhlopříčky AC, BD a rovnosti obvodových úhlů (III.21)",
             "Spojíme AC a BD; podle III.21 platí ∠CAB = ∠BDC a ∠ACB = ∠ADB",
             ["circle:O,A|ABCD", "tri:ABCD", "seg:AC", "seg:BD", "angle:CAB", "angle:BDC"],
             "Sestrojme úhlopříčky AC a BD. Úhly ∠CAB a ∠BDC leží v téže úseči BADC, jsou si tedy rovny (III.21); stejně tak ∠ACB = ∠ADB v úseči ADCB."),
            ("proof", "Krok 2 · Součet úhlů v △ABC ⇒ ∠ABC + ∠ADC = 2R (I.32)",
             "Celý ∠ADC = ∠ADB + ∠BDC = ∠ACB + ∠CAB; přičtením ∠ABC dostaneme součet úhlů △ABC = 2R",
             ["angle:ABC", "angle:ADC"],
             "Celý úhel ∠ADC se tedy rovná součtu ∠CAB + ∠ACB. Přičteme-li k oběma stranám úhel ∠ABC, dostaneme ∠ADC + ∠ABC = ∠ABC + ∠CAB + ∠ACB, což je součet vnitřních úhlů trojúhelníku ABC, tedy dva pravé úhly (I.32). Stejně tak ∠BAD + ∠BCD = 2R."),
        ],
        "footnotes": [
            ("geometrie", "tětivový čtyřúhelník", "Platí i obrácení věty III.22: čtyřúhelníku lze opsat kružnici právě tehdy, když součet jeho protějších úhlů činí 180°."),
            ("geometrie", "využití v III.31 a III.32", "Větu III.22 Eukleidés okamžitě využije k důkazu tupého úhlu v menší úseči (III.31) i druhé poloviny věty o úsekovém úhlu (III.32)."),
        ],
        "neg": ["Platí pro konvexní tětivový čtyřúhelník (vrcholy A, B, C, D následují po obvodu za sebou)."],
        "deps": (["III.21", "I.32"], []),
    },
    23: {
        "kind": "theorem",
        "title_cs": "Na téže úsečce a na téže straně nelze sestrojit dvě podobné a neshodné kruhové úseče.",
        "enun_cs_mod": "Nad touže úsečkou na téže její straně nelze sestrojit dvě podobné, a přitom nerovné kruhové úseče.",
        "setting_cs_mod": "Nechť jsou (pro důkaz sporem) nad téže úsečkou AB na téže straně sestrojeny dvě podobné nerovné úseče ACB a ADB.",
        "concl_cs_mod": "Dvě podobné nerovné úseče nad touže úsečkou na téže straně tedy neexistují, což bylo třeba dokázat.",
        "steps": [
            ("proof", "Krok 1 · Důkaz sporem přes vnější úhel △CBD (III.10, Def.III.11, I.16)",
             "Přímka ACD protne oba oblouky; z podobnosti ∠ACB = ∠ADB, což odporuje I.16 (vnější > vnitřní)",
             ["seg:AB", "circle:O1|ACB", "circle:O2|ADB", "seg:AC", "seg:AD", "seg:CB", "seg:DB", "angle:ACB", "angle:ADB", "tri:CBD"],
             "Protože kružnice ACB a ADB se již protínají v A a B, nemohou mít další společný bod (III.10); jedna úseč tedy leží uvnitř druhé. Veďme z A přímku ACD protínající oblouky v C a D a spojme CB, DB. Z podobnosti úsečí (Def.III.11) platí ∠ACB = ∠ADB — vnější úhel trojúhelníku CBD se však rovná vnitřnímu protějšímu, což odporuje větě I.16."),
        ],
        "footnotes": [
            ("terminologie", "podobné úseče (Def. III.11)", "Podobné kruhové úseče mají shodné obvodové úhly; III.23 dokazuje, že nad danou tětivou existuje na dané straně nejvýše jedna taková úseč."),
            ("geometrie", "příprava pro III.24", "Věta III.23 je přímým lemmatem pro důkaz shodnosti podobných úsečí nad shodnými tětivami v III.24."),
        ],
        "neg": ["Na opačných stranách tětivy AB samozřejmě existují dvě shodné (zrcadlově souměrné) podobné úseče."],
        "deps": (["III.10", "I.16", "Def.III.11"], []),
    },
    24: {
        "kind": "theorem",
        "title_cs": "Podobné kruhové úseče nad shodnými úsečkami jsou si navzájem rovny.",
        "enun_cs_mod": "Podobné kruhové úseče sestrojené nad stejně dlouhými tětivami jsou shodné (mají stejný tvar i obsah).",
        "setting_cs_mod": "Nechť jsou AEB a CFD podobné kruhové úseče nad shodnými úsečkami AB a CD.",
        "concl_cs_mod": "Úseče AEB a CFD jsou si tedy navzájem rovny, což bylo třeba dokázat.",
        "steps": [
            ("proof", "Krok 1 · Přiložení (superpozice) a aplikace věty III.23 (C.N.4)",
             "Přiložíme-li AB na CD, musí oblouk AEB splynout s CFD, jinak by na CD byly dvě podobné nerovné úseče (III.23)",
             ["circle:O1|AEB", "circle:O2|CFD", "seg:AB", "seg:CD", "angle:AEB", "angle:CFD"],
             "Přiložme úseč AEB na úseč CFD tak, aby bod A padl na C a úsečka AB na CD; protože AB = CD, padne bod B na D. Kdyby oblouk AEB nesplynul s obloukem CFD, ležely by nad téže úsečkou CD dvě podobné nerovné úseče (příp. by se protínaly v dalším bodě), což odporuje III.23 (resp. III.10). Úseče tedy splývají a jsou shodné (C.N.4)."),
        ],
        "footnotes": [
            ("axiomatika", "metoda přiložení (superpozice)", "Jde o jedno z mála míst v celých Základech (vedle I.4 a I.8), kde Eukleidés užívá přímou metodu přiložení jednoho útvaru na druhý (C.N.4)."),
            ("geometrie", "využití v III.26", "Větu III.24 použije Eukleidés v III.26 k důkazu, že shodné obvodové úhly ve shodných kružnicích stojí na shodných obloucích."),
        ],
        "neg": ["Tětivy AB a CD musí být stejně dlouhé; jinak jsou úseče jen podobné, nikoli shodné."],
        "deps": (["III.10", "III.23", "C.N.4", "Def.III.11"], ["Metoda pevného pohybu / přiložení rovinných útvarů."]),
    },
    25: {
        "kind": "construction",
        "title_cs": "K dané kruhové úseči doplnit celou kružnici, jejíž je tato úseč částí.",
        "enun_cs_mod": "Je-li dána kruhová úseč, sestrojit celou kružnici, jejíž je tato úseč částí.",
        "setting_cs_mod": "Nechť je dána kruhová úseč ABC; úkolem je doplnit ji na úplnou kružnici.",
        "concl_cs_mod": "Kružnice opsaná ze středu E poloměrem EA tedy doplňuje úseč ABC na úplnou kružnici, což bylo třeba sestrojit.",
        "steps": [
            ("construction", "Krok 1 · Půlení tětivy AC, kolmice BD a spojnice AB (I.10, I.11)",
             "Rozpůlíme tětivu AC v D, vztyčíme kolmici DB k oblouku a spojíme AB",
             ["seg:AC", "pt:D", "seg:BD", "seg:AB", "angle:ABD"],
             "Rozpůlme tětivu AC v bodě D (I.10), vztyčme v D kolmici DB k oblouku (I.11) a spojme AB. Úhel ∠ABD je buď větší, roven, nebo menší než ∠BAD."),
            ("proof", "Krok 2 · Případ 1: ∠ABD > ∠BAD ⇒ přenesení ∠BAE = ∠ABD (I.23, I.6, I.4)",
             "Sestrojíme ∠BAE = ∠ABD → průsečík E s BD splňuje EA = EB = EC (střed kružnice)",
             ["pt:E", "seg:AE", "seg:BE", "seg:EC", "angle:BAE", "tri:AEB"],
             "Je-li ∠ABD > ∠BAD, sestrojme u bodu A úhel ∠BAE = ∠ABD (I.23) a nechť AE protne BD v E; spojme EC. Protože ∠EAB = ∠EBA, je EA = EB (I.6). V trojúhelnících ADE a CDE je AD = DC, DE společná a pravé úhly v D, takže EA = EC (I.4). Tedy EA = EB = EC a E je středem kružnice (III.9)."),
            ("proof", "Krok 3 · Případy 2 a 3: ∠ABD = ∠BAD (střed v D) a ∠ABD < ∠BAD (střed na prodloužení BD)",
             "Je-li ∠ABD = ∠BAD, je úseč půlkruhem se středem D; je-li ∠ABD < ∠BAD, leží střed E na prodloužení BD za D",
             ["circle:E,A|ABC", "pt:E"],
             "Je-li ∠ABD = ∠BAD, pak DA = DB = DC (I.6) a středem je přímo bod D (úseč je půlkruh). Je-li ∠ABD < ∠BAD, sestrojíme opět ∠BAE = ∠ABD a bod E padne na prodloužení BD za D; stejným důkazem EA = EB = EC a kružnice ze středu E poloměrem EA projde body A, B, C."),
        ],
        "footnotes": [
            ("geometrie", "tři geometrické případy", "Tři případy v III.25 odpovídají přesně tomu, zda je daná úseč větší než půlkruh (E leží uvnitř), rovná půlkruhu (E = D), nebo menší než půlkruh (E leží vně úseče)."),
            ("filologie", "jednoduchost oproti opsané kružnici", "Později (IV.5) Eukleidés sestrojí kružnici opsanou trojúhelníku jednodušeji jako průsečík dvou os stran; v III.25 však demonstruje čistou práci s úhly a osou jediné tětivy."),
        ],
        "neg": ["Body A, B, C úseče nesmějí ležet na jedné přímce (oblouk musí být zakřivený)."],
        "deps": (["III.9", "I.4", "I.6", "I.10", "I.11", "I.23"], []),
    },
    26: {
        "kind": "theorem",
        "title_cs": "Ve shodných kružnicích stojí shodné úhly (středové i obvodové) na shodných obloucích.",
        "enun_cs_mod": "Ve shodných kružnicích stojí shodné středové i shodné obvodové úhly na stejně dlouhých obloucích.",
        "setting_cs_mod": "Nechť jsou ABC a DEF shodné kružnice se středy G a H a nechť jsou v nich shodné středové úhly ∠BGC = ∠EHF a obvodové ∠BAC = ∠EDF.",
        "concl_cs_mod": "Oblouk BC je tedy roven oblouku EF, což bylo třeba dokázat.",
        "steps": [
            ("proof", "Krok 1 · Shodnost △BGC ≅ △EHF ⇒ tětivy BC = EF (I.4)",
             "Ze shodných poloměrů a úhlů ∠BGC = ∠EHF plyne shodnost tětiv BC = EF",
             ["circle:G,A|ABC", "circle:H,D|DEF", "seg:BC", "seg:EF", "tri:BGC", "tri:EHF", "angle:BGC", "angle:EHF"],
             "Spojme tětivy BC a EF. Protože kružnice ABC a DEF jsou shodné, mají stejné poloměry BG = EH a GC = HF (Def.III.1). Protože také ∠BGC = ∠EHF, jsou trojúhelníky BGC a EHF shodné (I.4), takže tětivy BC = EF."),
            ("proof", "Krok 2 · Podobné a shodné úseče BAC = EDF ⇒ zbývající oblouky BC = EF (III.24)",
             "Protože ∠BAC = ∠EDF, jsou úseče BAC a EDF podobné nad shodnými BC = EF, tedy shodné (III.24)",
             ["angle:BAC", "angle:EDF"],
             "Protože obvodové úhly ∠BAC a ∠EDF jsou shodné, jsou kruhové úseče BAC a EDF podobné (Def.III.11), a protože leží nad shodnými tětivami BC = EF, jsou si rovny (III.24). Odečteme-li je od celých shodných kruhů, zbývající oblouky BC a EF jsou shodné."),
        ],
        "footnotes": [
            ("geometrie", "vztah úhlů a oblouků", "Věty III.26–29 tvoří čtveřici ekvivalencí ve shodných kružnicích: rovnost úhlů ⇔ rovnost oblouků ⇔ rovnost tětiv."),
            ("axiomatika", "odečítání oblouků", "Eukleidés zde používá zajímavý trik: místo přímého porovnání oblouků BC a EF nejprve dokáže shodnost doplňkových úsečí BAC = EDF (III.24)."),
        ],
        "neg": ["Kružnice ABC a DEF musí být shodné (stejné poloměry); v nestejných kružnicích odpovídají témuž úhlu oblouky různých délek."],
        "deps": (["III.24", "I.4", "Def.III.1", "Def.III.11"], []),
    },
    27: {
        "kind": "theorem",
        "title_cs": "Ve shodných kružnicích jsou úhly stojící na shodných obloucích shodné (středové i obvodové).",
        "enun_cs_mod": "Ve shodných kružnicích jsou středové i obvodové úhly stojící na stejně dlouhých obloucích navzájem shodné.",
        "setting_cs_mod": "Nechť ve shodných kružnicích ABC a DEF na shodných obloucích BC a EF stojí středové úhly ∠BGC, ∠EHF a obvodové ∠BAC, ∠EDF.",
        "concl_cs_mod": "Úhly ∠BGC = ∠EHF a ∠BAC = ∠EDF jsou si tedy rovny, což bylo třeba dokázat.",
        "steps": [
            ("proof", "Krok 1 · Důkaz sporem pro středové úhly (I.23, III.26)",
             "Kdyby ∠BGC > ∠EHF, sestrojíme ∠BGK = ∠EHF ⇒ oblouk BK = EF = BC (část = celek, spor)",
             ["circle:G,A|ABC", "circle:H,D|DEF", "pt:K", "seg:GK", "angle:BGC", "angle:EHF"],
             "Kdyby ∠BGC ≠ ∠EHF, nechť je ∠BGC větší; sestrojme u bodu G úhel ∠BGK = ∠EHF (I.23). Podle III.26 stojí shodné středové úhly na shodných obloucích, takže oblouk BK = EF. Avšak EF = BC, tedy BK = BC — menší oblouk se rovná většímu, což je spor. Proto ∠BGC = ∠EHF."),
            ("proof", "Krok 2 · Rovnost obvodových úhlů jako polovin středových (III.20)",
             "∠BAC = ½∠BGC = ½∠EHF = ∠EDF",
             ["angle:BAC", "angle:EDF"],
             "Protože obvodový úhel je polovinou středového úhlu nad týmž obloukem (III.20), z rovnosti ∠BGC = ∠EHF okamžitě plyne i rovnost obvodových úhlů ∠BAC = ∠EDF."),
        ],
        "footnotes": [
            ("geometrie", "obrácení III.26", "Věta III.27 je přesným obrácením věty III.26 a využívá se v III.29 ke srovnání tětiv."),
            ("filologie", "úhly stojící na oblouku", "Řecké ἐπὶ ἴσων περιφερειῶν βεβηκυῖαι („stojící / kráčející na rovných obloucích“) odpovídá definici Def. III.9."),
        ],
        "neg": ["Kružnice musí mít stejný poloměr (shodné kružnice)."],
        "deps": (["III.20", "III.26", "I.23", "C.N.5"], []),
    },
    28: {
        "kind": "theorem",
        "title_cs": "Ve shodných kružnicích vytínají shodné tětivy shodné oblouky (větší s větším, menší s menším).",
        "enun_cs_mod": "Ve shodných kružnicích odtínají stejně dlouhé tětivy stejně dlouhé oblouky — větší oblouk je roven většímu a menší menšímu.",
        "setting_cs_mod": "Nechť jsou ve shodných kružnicích ABC a DEF dány stejně dlouhé tětivy AB a DE.",
        "concl_cs_mod": "Větší oblouk ACB je tedy roven většímu DFE a menší oblouk AGB menšímu DHE, což bylo třeba dokázat.",
        "steps": [
            ("proof", "Krok 1 · Shodnost △AKB ≅ △DLE podle sss ⇒ ∠AKB = ∠DLE (III.1, I.8)",
             "Spojíme středy K, L s konci tětiv; všechny poloměry a tětivy AB = DE jsou shodné ⇒ ∠AKB = ∠DLE",
             ["circle:K,A|ABC", "circle:L,D|DEF", "seg:AB", "seg:DE", "seg:KA", "seg:KB", "seg:LD", "seg:LE", "tri:AKB", "tri:DLE", "angle:AKB", "angle:DLE"],
             "Najděme středy K a L kružnic (III.1) a spojme KA, KB, LD, LE. Protože kružnice jsou shodné, platí KA = LD a KB = LE; navíc AB = DE. Podle I.8 jsou tedy trojúhelníky AKB a DLE shodné a ∠AKB = ∠DLE."),
            ("proof", "Krok 2 · Z rovnosti středových úhlů plyne rovnost oblouků (III.26)",
             "Podle III.26 jsou menší oblouky AGB = DHE shodné, a odečtením od celých kružnic i větší ACB = DFE",
             ["circle:K,A|ABC", "circle:L,D|DEF"],
             "Shodné středové úhly stojí podle III.26 na shodných menších obloucích (AGB = DHE). Protože i celé kružnice jsou si rovny, jsou odečtením rovny i zbývající větší oblouky ACB = DFE."),
        ],
        "footnotes": [
            ("geometrie", "použití v pravidelných mnohoúhelnících", "Věta III.28 je základem pro dělení kružnice na shodné oblouky při vpisování pravidelných mnohoúhelníků (Kniha IV)."),
            ("geometrie", "větší a menší oblouk", "Každá tětiva (kromě průměru) dělí kružnici na dva různé oblouky — Eukleidés proto pečlivě specifikuje spárování většího s větším a menšího s menším."),
        ],
        "neg": ["Kružnice musí být shodné (stejný poloměr)."],
        "deps": (["III.1", "III.26", "I.8", "C.N.3"], []),
    },
    29: {
        "kind": "theorem",
        "title_cs": "Ve shodných kružnicích přísluší ke shodným obloukům shodné tětivy.",
        "enun_cs_mod": "Ve shodných kružnicích jsou stejně dlouhé oblouky sevřeny stejně dlouhými tětivami.",
        "setting_cs_mod": "Nechť jsou ve shodných kružnicích ABC a DEF shodné oblouky BGC a EHF se tětivami BC a EF.",
        "concl_cs_mod": "Tětivy BC a EF jsou tedy stejně dlouhé, což bylo třeba dokázat.",
        "steps": [
            ("proof", "Krok 1 · Středové úhly ∠BKC = ∠ELF (III.27) ⇒ △BKC ≅ △ELF (I.4) ⇒ BC = EF",
             "Ze shodných oblouků plyne ∠BKC = ∠ELF (III.27), odtud podle věty sus (I.4) rovnost tětiv BC = EF",
             ["circle:K,B|ABC", "circle:L,E|DEF", "seg:BC", "seg:EF", "tri:BKC", "tri:ELF", "angle:BKC", "angle:ELF"],
             "Najděme středy K a L kružnic (III.1) a spojme KB, KC, LE, LF. Protože oblouky BGC a EHF jsou shodné, jsou podle III.27 shodné i středové úhly ∠BKC = ∠ELF. Protože poloměry KB = LE a KC = LF, jsou trojúhelníky BKC a ELF shodné (I.4), takže tětivy BC = EF."),
        ],
        "footnotes": [
            ("geometrie", "uzavření čtveřice III.26–29", "Věta III.29 uzavírá symetrickou čtveřici vět o shodných kružnicích: úhel ↔ oblouk ↔ tětiva."),
            ("filologie", "přímky pod obloukem", "Řecké ὑποτείνουσιν („podpínají“) je tentýž termín, z něhož pochází slovo hypotenuza (přepona); Servít překládá „proti stejným obloukům leží stejné tětivy“."),
        ],
        "neg": ["Kružnice musí mít shodný poloměr."],
        "deps": (["III.1", "III.27", "I.4"], []),
    },
    30: {
        "kind": "construction",
        "title_cs": "Rozpůlit daný kruhový oblouk.",
        "enun_cs_mod": "Rozpůlit daný kruhový oblouk na dvě shodné části.",
        "setting_cs_mod": "Nechť je dán kruhový oblouk ADB; úkolem je tento oblouk rozpůlit.",
        "concl_cs_mod": "Daný oblouk ADB je tedy rozpůlen bodem D, což bylo třeba sestrojit.",
        "steps": [
            ("construction", "Krok 1 · Tětiva AB, střed C a kolmice CD (I.10, I.11)",
             "Spojíme tětivu AB, rozpůlíme ji v C a vztyčíme kolmici CD k oblouku; spojíme AD, DB",
             ["circle:O,A|ADB", "seg:AB", "pt:C", "seg:CD", "pt:D", "angle:ACD", "angle:BCD"],
             "Spojme tětivu AB, rozpůlme ji v bodě C (I.10), v bodě C vztyčme k AB kolmici CD protínající oblouk v D (I.11) a spojme AD, DB."),
            ("proof", "Krok 2 · △ACD ≅ △BCD (I.4) ⇒ AD = DB ⇒ oblouk AD = DB (III.28)",
             "Z pravých úhlů v C a AC = CB plyne AD = DB, odtud podle III.28 shodnost oblouků AD a DB",
             ["seg:AD", "seg:DB", "tri:ACD", "tri:BCD"],
             "V trojúhelnících ACD a BCD je AC = CB, CD společná a ∠ACD = ∠BCD = 90°, takže podle I.4 platí AD = DB. Podle III.28 vytínají shodné tětivy shodné oblouky (oba menší než půlkruh), tedy oblouk AD = DB."),
        ],
        "footnotes": [
            ("geometrie", "půlení bez znalosti středu", "Krásná vlastnost konstrukce III.30: k rozpůlení kruhového oblouku vůbec nepotřebujeme znát střed kružnice — stačí kolmá osa jeho tětivy!"),
            ("geometrie", "dělení na 2^n dílů", "Opakovanou aplikací III.30 lze z libovolného vepsaného n-úhelníku sestrojit pravidelný 2n-úhelník, 4n-úhelník atd. (základ Archimédova výpočtu čísla π)."),
        ],
        "neg": ["Koncové body A a B oblouku nesmějí splývat."],
        "deps": (["III.28", "I.4", "I.10", "I.11"], []),
    },
    31: {
        "kind": "theorem",
        "title_cs": "Obvodový úhel v půlkruhu je pravý (Thaletova věta), ve větší úseči ostrý a v menší tupý.",
        "enun_cs_mod": "Obvodový úhel v půlkruhu je pravý, úhel ve větší kruhové úseči je ostrý (menší než pravý) a úhel v menší kruhové úseči je tupý (větší než pravý); kromě toho je smíšený úhel větší úseče větší než pravý a menší úseče menší než pravý.",
        "setting_cs_mod": "Nechť je ABCD kružnice s průměrem BC a středem E; nechť jsou spojeny BA, AC, AD, DC.",
        "concl_cs_mod": "Úhel ∠BAC v půlkruhu je tedy pravý, ∠ABC ve větší úseči ostrý a ∠ADC v menší úseči tupý, což bylo třeba dokázat.",
        "steps": [
            ("proof", "Krok 1 · Thaletova věta: ∠BAC = 90° (I.5, I.32, Def.I.10)",
             "Spojíme EA a prodloužíme BA do F: v △EAB a △EAC je ∠BAC = ∠EAB + ∠EAC = ∠B + ∠C = ∠FAC = 90°",
             ["circle:E,B|ABCD", "seg:BC", "seg:BA", "seg:AC", "seg:EA", "seg:AF", "tri:EAB", "tri:EAC", "angle:BAC", "angle:FAC"],
             "Spojme poloměr EA a prodlužme BA do F. Protože EB = EA, je ∠EAB = ∠EBA (I.5); protože EA = EC, je ∠EAC = ∠ECA. Celý úhel ∠BAC = ∠EAB + ∠EAC = ∠ABC + ∠ACB. Avšak vnější úhel ∠FAC trojúhelníku ABC se rovněž rovná ∠ABC + ∠ACB (I.32). Tedy vedlejší úhly ∠BAC a ∠FAC jsou si rovny, a proto je ∠BAC pravý."),
            ("proof", "Krok 2 · Větší úseč: ∠ABC < 90°; menší úseč: ∠ADC > 90° (I.17, III.22)",
             "V pravoúhlém △ABC je ∠ABC ostrý (I.17); v tětivovém čtyřúhelníku ABCD je ∠ADC = 2R − ∠ABC > 90° (III.22)",
             ["tri:ABC", "seg:AD", "seg:DC", "angle:ABC", "angle:ADC"],
             "V trojúhelníku ABC je součet dvou úhlů ∠ABC + ∠BAC menší než dva pravé (I.17), a protože ∠BAC = 90°, je ∠ABC (úhel ve větší úseči ABC) ostrý. Protože ABCD je tětivový čtyřúhelník, platí ∠ABC + ∠ADC = 2R (III.22); jelikož ∠ABC < 90°, je ∠ADC (úhel v menší úseči ADC) tupý."),
            ("proof", "Krok 3 · Smíšené úhly větší a menší úseče",
             "Smíšený úhel mezi tětivou AC a obloukem ABC převyšuje pravý ∠BAC; mezi AC a obloukem ADC je menší než pravý ∠FAC",
             ["circle:E,B|ABCD", "seg:AC", "angle:BAC", "angle:FAC"],
             "Protože přímka BA dělí smíšený úhel větší úseče ABC na pravý úhel ∠BAC a zbývající část, je tento smíšený úhel větší než pravý. Naopak smíšený úhel menší úseče ADC je částí pravého úhlu ∠FAC, je tedy menší než pravý."),
        ],
        "footnotes": [
            ("geometrie", "Thaletova věta", "První část III.31 je proslulá Thaletova věta (připisovaná Thalétovi z Mílétu, 6. stol. př. n. l.). Eukleidés ji dokazuje přímo ze součtu úhlů v trojúhelníku (I.32) — nepotřebuje ani III.20!"),
            ("filologie", "smíšené úhly úsečí", "Závěrečná část věty III.31 o smíšených úhlech (mezi tětivou a obloukem) navazuje na definici Def. III.7 a rohovinový úhel z III.16."),
        ],
        "neg": ["Vrchol A musí být různý od konců průměru B a C."],
        "deps": (["III.22", "I.5", "I.17", "I.32", "Def.I.10", "Def.III.7"], []),
    },
    32: {
        "kind": "theorem",
        "title_cs": "Úsekový úhel mezi tečnou a tětivou se rovná obvodovému úhlu v střídavé kruhové úseči.",
        "enun_cs_mod": "Dotýká-li se přímka kružnice a z bodu dotyku je vedena tětiva, pak úhly, které tětiva svírá s tečnou, se rovnají obvodovým úhlům ve střídavých (opačných) kruhových úsečích.",
        "setting_cs_mod": "Nechť se přímka EF dotýká kružnice ABCD v bodě B a nechť je z B vedena tětiva BD.",
        "concl_cs_mod": "Úsekový úhel ∠DBF se tedy rovná obvodovému úhlu ∠BAD a úhel ∠DBE obvodovému úhlu ∠DCB, což bylo třeba dokázat.",
        "steps": [
            ("construction", "Krok 1 · Průměr BA kolmý na tečnu EF a pravý úhel ∠ADB (I.11, III.19, III.31)",
             "Vztyčíme BA ⊥ EF (průměr podle III.19), spojíme AD, DC, CB; podle Thaletovy věty je ∠ADB = 90°",
             ["circle:O,B|ABCD", "seg:EF", "seg:BD", "seg:BA", "seg:AD", "tri:ABD"],
             "Vztyčme v bodě dotyku B kolmici BA k tečně EF (I.11); podle III.19 prochází středem, je tedy průměrem kružnice. Zvolme libovolný bod C na oblouku BD a spojme AD, DC, CB. Podle III.31 je úhel ∠ADB v půlkruhu pravý."),
            ("proof", "Krok 2 · Ostrý úsekový úhel: ∠DBF = ∠BAD (I.32)",
             "∠BAD + ∠ABD = 90° = ∠ABD + ∠DBF ⇒ odečtením ∠ABD dostaneme ∠DBF = ∠BAD",
             ["angle:DBF", "angle:BAD"],
             "V pravoúhlém trojúhelníku ABD platí ∠BAD + ∠ABD = 90° (I.32). Protože však ∠ABF je pravý, platí rovněž ∠ABD + ∠DBF = 90°. Odečtením společného úhlu ∠ABD dostaneme ∠DBF = ∠BAD."),
            ("proof", "Krok 3 · Tupý úsekový úhel: ∠DBE = ∠DCB (I.13, III.22)",
             "∠DBE + ∠DBF = 2R = ∠BAD + ∠DCB ⇒ z ∠DBF = ∠BAD plyne ∠DBE = ∠DCB",
             ["seg:DC", "seg:CB", "tri:ABCD", "angle:DBE", "angle:DCB"],
             "V tětivovém čtyřúhelníku ABCD platí podle III.22 rovnost ∠BAD + ∠DCB = 2R. Zároveň vedlejší úhly na přímce EF dávají ∠DBF + ∠DBE = 2R (I.13). Protože již víme, že ∠DBF = ∠BAD, zbývající úhly jsou si rovny: ∠DBE = ∠DCB."),
        ],
        "footnotes": [
            ("geometrie", "limitní případ III.21", "Větu III.32 lze intuitivně chápat jako limitní případ věty III.21, když se vrchol obvodového úhlu přiblíží po kružnici k bodu B a jedno rameno přejde v tečnu."),
            ("geometrie", "klíč ke konstrukcím III.33–34", "Bezprostředně po III.32 ji Eukleidés využívá ke konstrukci úseče pojímající daný úhel (III.33 a III.34)."),
        ],
        "neg": ["Přímka EF musí být skutečnou tečnou v bodě B."],
        "deps": (["III.19", "III.22", "III.31", "I.11", "I.13", "I.32"], []),
    },
    33: {
        "kind": "construction",
        "title_cs": "Nad danou úsečkou sestrojit kruhovou úseč pojímající daný úhel.",
        "enun_cs_mod": "Nad danou úsečkou sestrojit kruhovou úseč, jejíž obvodový úhel se rovná danému přímočarému úhlu.",
        "setting_cs_mod": "Nechť je dána úsečka AB a daný přímočarý úhel C; úkolem je nad AB sestrojit úseč pojímající úhel rovný C.",
        "concl_cs_mod": "Nad úsečkou AB je tedy sestrojena kruhová úseč AHB pojímající úhel rovný danému úhlu C, což bylo třeba sestrojit.",
        "steps": [
            ("construction", "Krok 1 · Přenesení ∠BAD = C, kolmice AG na AD a osa FG úsečky AB (I.23, I.11, I.10)",
             "Pro ostrý úhel C přeneseme ∠BAD = C, vztyčíme AE ⊥ AD a osu FG tětivy AB → průsečík G",
             ["seg:AB", "seg:DE", "angle:BAD", "pt:F", "seg:FG", "pt:G", "seg:AG"],
             "Je-li daný úhel C ostrý, sestrojme na úsečce AB v bodě A úhel ∠BAD = C (I.23), vztyčme v A kolmici AG k AD (I.11), rozpůlme AB v F (I.10) a v F vztyčme kolmici FG k AB. Označme G průsečík obou kolmic a spojme BG."),
            ("proof", "Krok 2 · Kružnice ze středu G poloměrem GA a důkaz podle III.32 (I.4, III.16, III.32)",
             "Z △AFG ≅ △BFG je GA = GB; kružnice má v A tečnu AD (III.16) ⇒ obvodový úhel ∠AKB = ∠BAD = C (III.32)",
             ["circle:G,A|AHB", "seg:BG", "tri:AGB", "pt:H", "pt:K", "seg:AK", "seg:KB", "angle:AKB"],
             "V trojúhelnících AFG a BFG je AF = FB, FG společná a pravé úhly v F, takže GA = GB (I.4). Kružnice ze středu G poloměrem GA tedy projde i bodem B. Protože AD je kolmá na poloměr GA, je tečnou kružnice (III.16 por.). Podle věty III.32 se pak úsekový úhel ∠BAD (= C) rovná každému obvodovému úhlu ∠AKB v úseči AHB."),
            ("proof", "Krok 3 · Případy pravého a tupého úhlu C (III.31, III.32)",
             "Je-li C pravý, je hledanou úsečí půlkruh nad průměrem AB (III.31); pro tupý C leží střed G na opačné straně AB",
             ["circle:G,A|AHB", "seg:AB"],
             "Je-li daný úhel C pravý, sestrojíme jednoduše půlkruh nad průměrem AB (podle III.31 je každý obvodový úhel v půlkruhu pravý). Je-li C tupý, postupujeme stejně jako v prvním případě — jen kolmice k AD směřuje na opačnou stranu od AB a hledaná menší úseč leží na té straně AB, kde leží úhel doplňkový."),
        ],
        "footnotes": [
            ("geometrie", "oblouk schopný daného úhlu", "Konstrukce III.33 je klasická „kružnice schopná daného zorného úhlu“ (arcus capax) — klíčová v navigaci (Pothenotova úloha) i při konstrukci trojúhelníků."),
            ("filologie", "nejdelší konstrukce Knihy III", "V anglickém překladu má III.33 přes 3600 znaků, protože Eukleidés poctivě rozebírá všechny tři případy: ostrý, pravý i tupý úhel C."),
        ],
        "neg": ["Daný úhel C musí splňovat 0° < C < 180° a úsečka AB musí mít kladnou délku."],
        "deps": (["III.16", "III.31", "III.32", "I.4", "I.10", "I.11", "I.23"], ["Kolmice AG a FG se pro ostrý či tupý úhel protínají (Post. 5)."]),
    },
    34: {
        "kind": "construction",
        "title_cs": "Od dané kružnice odříznout úseč pojímající daný úhel.",
        "enun_cs_mod": "Od dané kružnice oddělit tětivou kruhovou úseč pojímající obvodový úhel rovný danému úhlu.",
        "setting_cs_mod": "Nechť je dána kružnice ABC a daný přímočarý úhel D; úkolem je od kružnice odříznout úseč pojímající úhel rovný D.",
        "concl_cs_mod": "Od dané kružnice ABC je tedy odříznuta úseč BAC pojímající úhel rovný danému úhlu D, což bylo třeba sestrojit.",
        "steps": [
            ("construction", "Krok 1 · Tečna EF v bodě B a přenesení úhlu ∠FBC = D (III.16, I.23)",
             "Vedeme tečnu EF v libovolném bodě B a sestrojíme tětivu BC pod úhlem ∠FBC = D",
             ["circle:O,B|ABC", "pt:B", "seg:EF", "seg:BC", "angle:FBC"],
             "Zvolme na kružnici bod B, sestrojme v něm tečnu EF (III.16 por.) a nanesme v bodě B na přímku FB úhel ∠FBC rovný danému úhlu D (I.23); tětiva BC oddělí úseč BAC."),
            ("proof", "Krok 2 · Rovnost obvodového úhlu ∠BAC = ∠FBC = D (III.32)",
             "Podle věty o úsekovém úhlu (III.32) je každý obvodový úhel ∠BAC v úseči BAC roven ∠FBC = D",
             ["pt:A", "seg:AB", "seg:AC", "angle:BAC", "tri:ABC"],
             "Protože se přímka EF dotýká kružnice ABC v bodě B a z B vychází tětiva BC, platí podle III.32, že úhel ∠FBC se rovná obvodovému úhlu ∠BAC ve střídavé úseči BAC. Jelikož ∠FBC = D, je i ∠BAC = D."),
        ],
        "footnotes": [
            ("geometrie", "inverzní úloha k III.33", "Zatímco v III.33 je dána tětiva a hledá se kružnice, v III.34 je dána kružnice a hledá se směr tětivy — díky III.32 trvá celá konstrukce pouhé dva kroky!"),
            ("geometrie", "využití v Knize IV", "Eukleidés použije III.34 (a III.32) při vpisování trojúhelníku podobného danému trojúhelníku do kružnice (IV.2)."),
        ],
        "neg": ["Daný úhel D musí být menší než dva pravé (0° < D < 180°)."],
        "deps": (["III.16", "III.32", "I.23"], []),
    },
    35: {
        "kind": "theorem",
        "title_cs": "Protínají-li se v kružnici dvě tětivy, rovná se obdélník ze dvou částí jedné obdélníku ze dvou částí druhé (mocnost vnitřního bodu).",
        "enun_cs_mod": "Protínají-li se v kružnici dvě tětivy, pak obdélník ze dvou částí jedné tětivy má stejný obsah jako obdélník ze dvou částí druhé tětivy.",
        "setting_cs_mod": "Nechť se v kružnici ABCD protínají tětivy AC a BD v bodě E.",
        "concl_cs_mod": "Obdélník AE·EC má tedy stejný obsah jako obdélník BE·ED, což bylo třeba dokázat.",
        "steps": [
            ("construction", "Krok 1 · Střed F, kolmice FG ⊥ AC, FH ⊥ BD a spojnice FE, FB, FC (III.1, I.12, III.3)",
             "Pro obecné tětivy spustíme kolmice FG, FH (půlí AC v G a BD v H podle III.3) a spojíme FE, FB, FC",
             ["circle:F,A|ABCD", "seg:AC", "seg:BD", "pt:E", "pt:F", "seg:FG", "seg:FH", "seg:FE", "seg:FB", "seg:FC", "angle:FGE", "angle:FHE"],
             "Procházejí-li obě tětivy středem E, jsou všechny čtyři části rovny poloměru a rovnost je zjevná. V obecném případě najděme střed F (III.1), spusťme kolmice FG na AC a FH na BD (I.12; podle III.3 tedy AG = GC a BH = HD) a spojme FB, FC, FE."),
            ("proof", "Krok 2 · Aplikace věty II.5 na tětivu AC a Pythagorova věta (II.5, I.47)",
             "AE·EC + EG² = GC² ⇒ přičtením FG² dostaneme AE·EC + FE² = FC²",
             ["tri:FEG"],
             "Protože úsečka AC je rozdělena na stejné části v G a nestejné v E, platí podle věty II.5 rovnost AE·EC + EG² = GC². Přičteme-li k oběma stranám čtverec GF², dostaneme AE·EC + EG² + GF² = GC² + GF². Podle Pythagorovy věty (I.47) je však EG² + GF² = FE² a GC² + GF² = FC², tedy AE·EC + FE² = FC²."),
            ("proof", "Krok 3 · Obdobně pro tětivu BD ⇒ AE·EC = BE·ED (II.5, I.47, C.N.3)",
             "Stejně BE·ED + FE² = FB² = FC² ⇒ odečtením společného FE² plyne AE·EC = BE·ED",
             ["tri:FEH"],
             "Z téhož důvodu platí pro tětivu BD rovnost BE·ED + FE² = FB². Protože poloměry FB = FC, je FB² = FC², a tedy AE·EC + FE² = BE·ED + FE². Odečtením společného čtverce FE² dostaneme AE·EC = BE·ED."),
        ],
        "footnotes": [
            ("geometrie", "mocnost bodu ke kružnici", "Věta III.35 vyjadřuje slavnou „větu o tětivách“ (mocnost vnitřního bodu E ke kružnici: AE · EC = r² − d², kde d = |FE|)."),
            ("algebra", "spojení Knihy II a Knihy III", "Všimněte si, jak mistrovsky Eukleidés v III.35 a III.36 bez teorie podobnosti (Kniha VI) používá geometrickou algebru Knihy II (konkrétně II.5 a II.6) a Pythagorovu větu I.47!"),
        ],
        "neg": ["Bod E musí ležet uvnitř kružnice (pro vnější bod platí věta III.36)."],
        "deps": (["III.1", "III.3", "II.5", "I.12", "I.47", "C.N.3"], []),
    },
    36: {
        "kind": "theorem",
        "title_cs": "Vede-li z vnějšího bodu sečna a tečna, rovná se obdélník z celé sečny a její vnější části čtverci nad tečnou (mocnost vnějšího bodu).",
        "enun_cs_mod": "Zvolíme-li bod vně kružnice a vedeme-li z něj ke kružnici sečnu a tečnu, pak obdélník sevřený celou sečnou a její vnější částí má stejný obsah jako čtverec nad tečnou.",
        "setting_cs_mod": "Nechť je D bod vně kružnice ABC a z D vedou sečna DCA a tečna DB.",
        "concl_cs_mod": "Obdélník AD·DC má tedy stejný obsah jako čtverec nad tečnou DB, což bylo třeba dokázat.",
        "steps": [
            ("construction", "Krok 1 · Střed E, poloměr EB ⊥ DB a kolmice EF na sečnu AC (III.1, III.18, I.12, III.3)",
             "Spojíme EB (kolmý na tečnu DB podle III.18), ED a spustíme EF ⊥ AC (půlí AC v F podle III.3)",
             ["circle:E,B|ABC", "seg:DB", "seg:DA", "pt:E", "seg:EB", "seg:ED", "seg:EF", "pt:F", "angle:EBD", "angle:EFD"],
             "Najděme střed E kružnice (III.1) a spojme EB (podle III.18 je ∠EBD = 90°). Prochází-li DCA středem, plyne výsledek přímo z II.6 a I.47 v △EBD. V obecném případě spusťme ze středu E kolmici EF na tětivu AC (I.12; tedy AF = FC podle III.3) a spojme EC a ED."),
            ("proof", "Krok 2 · Aplikace věty II.6 na prodlouženou tětivu AC a Pythagorova věta (II.6, I.47)",
             "AD·DC + FC² = FD² ⇒ přičtením EF² dostaneme AD·DC + EC² = ED²",
             ["seg:EC", "tri:EFD"],
             "Protože úsečka AC je rozpůlena v F a prodloužena o CD, platí podle věty II.6 rovnost AD·DC + FC² = FD². Přičteme-li k oběma stranám čtverec EF², dostaneme AD·DC + FC² + EF² = FD² + EF². Podle I.47 je FC² + EF² = EC² a FD² + EF² = ED², takže AD·DC + EC² = ED²."),
            ("proof", "Krok 3 · Srovnání s pravoúhlým △EBD ⇒ AD·DC = DB² (I.47, C.N.3)",
             "V △EBD je ED² = EB² + DB²; protože EC = EB, odečtením EC² = EB² plyne AD·DC = DB²",
             ["tri:EBD"],
             "V pravoúhlém trojúhelníku EBD (s pravým úhlem ∠EBD) platí podle Pythagorovy věty (I.47) ED² = EB² + DB². Protože EC = EB (poloměry), dostaneme AD·DC + EB² = EB² + DB², a po odečtení EB² hledanou rovnost AD·DC = DB²."),
        ],
        "footnotes": [
            ("geometrie", "věta o sečně a tečně", "Věta III.36 dává mocnost vnějšího bodu D ke kružnici: AD · DC = DB² = d² − r². Jako okamžitý důsledek (porisma) platí pro libovolné dvě sečny z D rovnost AD · DC = A'D · DC'."),
            ("algebra", "duální použití II.5 a II.6", "Zatímco vnitřní mocnost bodu (III.35) stojí na větě II.5 (vnitřní dělení úsečky), vnější mocnost bodu (III.36) stojí na jejím přesném dvojčeti — větě II.6 (vnější prodloužení)!"),
        ],
        "neg": ["Bod D musí ležet vně kružnice (|ED| > r)."],
        "deps": (["III.1", "III.3", "III.18", "II.6", "I.12", "I.47", "C.N.3"], []),
    },
    37: {
        "kind": "theorem",
        "title_cs": "Platí-li pro sečnu DCA a úsečku DB z vnějšího bodu rovnost AD·DC = DB², pak je DB tečnou kružnice.",
        "enun_cs_mod": "Zvolíme-li bod vně kružnice a vedeme-li z něj sečnu a druhou úsečku k obvodu kružnice tak, že obdélník z celé sečny a její vnější části se rovná čtverci nad druhou úsečkou, pak je tato druhá úsečka tečnou kružnice.",
        "setting_cs_mod": "Nechť z vnějšího bodu D kružnice ABC vychází sečna DCA a úsečka DB tak, že platí AD·DC = DB².",
        "concl_cs_mod": "Úsečka DB se tedy kružnice ABC dotýká (je její tečnou), což bylo třeba dokázat.",
        "steps": [
            ("construction", "Krok 1 · Pomocná tečna DE, střed F a poloměry FB, FE, FD (III.17, III.1, III.18)",
             "Sestrojíme z D tečnu DE (III.17), najdeme střed F a spojíme FB, FE (∠FED = 90° podle III.18) a FD",
             ["circle:F,B|ABC", "seg:DA", "seg:DB", "pt:E", "seg:DE", "pt:F", "seg:FB", "seg:FE", "seg:FD", "angle:FED"],
             "Sestrojme z bodu D tečnu DE ke kružnici ABC (III.17), najděme střed F (III.1) a spojme FB, FE, FD. Podle III.18 je úhel ∠FED pravý."),
            ("proof", "Krok 2 · Z III.36 plyne DE = DB ⇒ △FBD ≅ △FED ⇒ ∠FBD = 90° (III.36, I.8, III.16 por.)",
             "Protože DE² = AD·DC = DB², je DE = DB; podle sss (I.8) je ∠FBD = ∠FED = 90° ⇒ DB je tečna",
             ["tri:FBD", "tri:FED", "angle:FBD"],
             "Protože DE je tečna a DCA sečna, platí podle III.36 rovnost AD·DC = DE². Z předpokladu však víme, že AD·DC = DB², takže DE² = DB², a tedy DE = DB. V trojúhelnících FBD a FED je FB = FE (poloměry), FD společná a DB = DE; podle I.8 jsou tedy shodné a ∠FBD = ∠FED = 90°. Podle důsledku III.16 je tak DB tečnou kružnice."),
        ],
        "footnotes": [
            ("geometrie", "obrácení III.36 a závěr Knihy III", "Věta III.37 je přesným obrácením věty III.36 a poskytuje algebraicko-plošné kritérium tečnosti. Eukleidés ji použije jako klíčový krok při konstrukci pravidelného pětiúhelníku v Knize IV (IV.10)!"),
            ("filologie", "završení teorie kružnice", "Kniha III tímto završuje soustavnou teorii kružnice (37 vět): od středu a tětiv přes tečny a obvodové úhly až po mocnost bodu."),
        ],
        "neg": ["Bod D musí ležet vně kružnice."],
        "deps": (["III.1", "III.16", "III.17", "III.18", "III.36", "I.8"], []),
    },
}


def build_entities(focus_ids, en_text=""):
    pts, segs, circs, angs, polys = set(), set(), set(), set(), set()
    # Extract geometric uppercase letters from English text (alphabet of the proposition)
    for tok in re.findall(r"\b[A-Z]{1,4}\b", en_text):
        if tok in ("I", "II", "III", "IV", "V", "VI", "Q", "E", "D", "F") and len(tok) > 1:
            continue
        if len(tok) == 1 and tok not in ("I", "A"):
            pts.add(tok)
        elif len(tok) == 2 and tok not in ("II", "IV", "VI", "ON", "IN", "AT", "BY", "TO", "OF", "AS", "OR", "IF", "BE", "IT", "IS", "SO", "NO"):
            segs.add(tok)
            for ch in tok:
                pts.add(ch)
        elif len(tok) in (3, 4) and tok not in ("III", "THE", "AND", "FOR", "ARE", "NOT", "BUT", "LET"):
            for ch in tok:
                pts.add(ch)

    for fid in sorted(focus_ids):
        if ":" not in fid:
            continue
        kind, label = fid.split(":", 1)
        if kind == "pt":
            pts.add(label)
        elif kind == "seg":
            segs.add(label)
            for ch in label:
                if "A" <= ch <= "Z":
                    pts.add(ch)
        elif kind == "angle":
            angs.add(label)
            for ch in label:
                if "A" <= ch <= "Z":
                    pts.add(ch)
        elif kind == "tri":
            polys.add(label)
            for ch in label:
                if "A" <= ch <= "Z":
                    pts.add(ch)
        elif kind == "circle":
            short = label.split("|")[-1]
            circs.add(short)
            for ch in short:
                if "A" <= ch <= "Z":
                    pts.add(ch)

    return {
        "points": sorted(pts),
        "segments": sorted(segs),
        "circles": sorted(circs),
        "angles": sorted(angs),
        "polygons": sorted(polys),
    }


def main():
    ge = json.loads(GRC_ENG_PATH.read_text(encoding="utf-8"))
    sv = json.loads(SERVIT_PATH.read_text(encoding="utf-8"))

    # 1. Build 11 Book III definitions
    defs_out = []
    for i in range(1, 12):
        k = str(i)
        grc = " ".join(ge["grc_definitions"][k]["paragraphs"]).strip()
        en = " ".join(ge["eng_definitions"][k]["paragraphs"]).strip()
        info = DEFS_BOOK3[i]
        defs_out.append({
            "id": f"Def.III.{i}",
            "number": i,
            "title_cs": info["title_cs"],
            "title_en": info["title_en"],
            "grc": grc,
            "grc_lat": transliterate_greek(grc),
            "en": en,
            "cs": info["cs"],
            "cs_mod": info["cs_mod"],
        })

    # 2. Build all 37 propositions III.1–III.37
    props_out = []
    for num in range(1, 38):
        k = str(num)
        pid = f"III.{num}"
        spec = PROPS_SPEC[num]

        grc_paras = ge["grc"][k]["paragraphs"]
        en_paras = ge["eng"][k]["paragraphs"]
        sv_raw = clean_servit_ocr(strip_servit_appendices_and_noise(sv["propositions"][k]["raw_ocr"]))
        sv_paras = split_servit_paragraphs(sv_raw, min_len=10)
        # If OCR merged the entire proposition into 1 big paragraph (e.g. III.19), split by sentences cleanly
        if len(sv_paras) == 1:
            sents = split_clauses(sv_paras[0])
            if len(sents) >= 4:
                sv_paras = [sents[0], sents[1], " ".join(sents[2:-1]), sents[-1]]

        # Extract enunciation (p0), setting_out (p1), proof body (p2..-2), conclusion (p-1)
        en_enun = en_paras[0]
        en_set = en_paras[1] if len(en_paras) > 2 else ""
        en_concl = en_paras[-1] if len(en_paras) >= 3 else ""
        en_body = " ".join(en_paras[2:-1]).strip() if len(en_paras) > 3 else (en_paras[1] if len(en_paras) == 2 else "")

        grc_enun = grc_paras[0]
        grc_set = grc_paras[1] if len(grc_paras) > 2 else ""
        grc_concl = grc_paras[-1] if len(grc_paras) >= 3 else ""
        grc_body = " ".join(grc_paras[2:-1]).strip() if len(grc_paras) > 3 else ""

        # Servít paragraphs: first para = enunciation, last para = conclusion ("Tedy ..."), middle = setting + proof
        cs_enun = sv_paras[0] if sv_paras else spec["enun_cs_mod"]
        if len(sv_paras) >= 4:
            cs_set = sv_paras[1]
            cs_concl = sv_paras[-1]
            cs_body = " ".join(sv_paras[2:-1]).strip()
        elif len(sv_paras) == 3:
            cs_set = sv_paras[1]
            cs_body = sv_paras[1]
            cs_concl = sv_paras[2]
        elif len(sv_paras) == 2:
            # Split second para into setting_out + body + conclusion
            sents = split_clauses(sv_paras[1])
            cs_set = sents[0] if sents else sv_paras[1]
            cs_concl = sents[-1] if len(sents) > 1 else ""
            cs_body = " ".join(sents[1:-1]).strip() if len(sents) > 2 else sv_paras[1]
        else:
            cs_set = spec["setting_cs_mod"]
            cs_body = sv_raw
            cs_concl = spec["concl_cs_mod"]

        # Ensure non-empty setting_out / body / conclusion in all layers
        if not cs_body:
            cs_body = cs_set
        if not cs_concl:
            cs_concl = spec["concl_cs_mod"]

        n_steps = len(spec["steps"])
        en_chunks = split_into_n(en_body, n_steps)
        grc_chunks = split_into_n(grc_body, n_steps)
        cs_chunks = split_into_n(cs_body, n_steps)

        segments = [
            {
                "step": 0,
                "part": "enunciation",
                "grc": grc_enun,
                "grc_lat": transliterate_greek(grc_enun),
                "en": en_enun,
                "cs": clean_end(cs_enun),
                "cs_mod": clean_end(spec["enun_cs_mod"]),
            },
            {
                "step": 1,
                "part": "setting_out",
                "grc": grc_set,
                "grc_lat": transliterate_greek(grc_set),
                "en": en_set,
                "cs": clean_end(cs_set),
                "cs_mod": clean_end(spec["setting_cs_mod"]),
            },
        ]

        all_focus = set()
        for idx, (part, op_label, claim, focus, cs_mod) in enumerate(spec["steps"]):
            all_focus.update(focus)
            g_ch = grc_chunks[idx] or grc_body
            e_ch = en_chunks[idx] or en_body
            c_ch = cs_chunks[idx] or cs_body
            segments.append({
                "step": 2 + idx,
                "part": part,
                "op_label": op_label,
                "claim": claim,
                "focus": focus,
                "grc": g_ch,
                "grc_lat": transliterate_greek(g_ch),
                "en": clean_end(e_ch),
                "cs": clean_end(c_ch),
                "cs_mod": clean_end(cs_mod),
            })

        segments.append({
            "step": 2 + n_steps,
            "part": "conclusion",
            "grc": grc_concl,
            "grc_lat": transliterate_greek(grc_concl),
            "en": en_concl,
            "cs": clean_end(cs_concl),
            "cs_mod": clean_end(spec["concl_cs_mod"]),
        })

        footnotes = [
            {
                "id": f"fn_{pid}_{i+1}",
                "category": cat,
                "anchor": anch,
                "text": txt,
            }
            for i, (cat, anch, txt) in enumerate(spec["footnotes"])
        ]

        expl_deps, hid_deps = spec["deps"]
        props_out.append({
            "id": pid,
            "book": 3,
            "number": num,
            "kind": spec["kind"],
            "title_cs": spec["title_cs"],
            "title_en": en_enun,
            "segments": segments,
            "footnotes": footnotes,
            "negative_conditions": spec["neg"],
            "dependencies": {
                "explicit": expl_deps,
                "hidden_or_axiomatic": hid_deps,
            },
            "entities": build_entities(all_focus, " ".join(en_paras)),
        })

    out = {
        "meta": {
            "book": 3,
            "title_cs": "Kniha III · Kružnice, tětivy, tečny a obvodové úhly",
            "title_en": "Book III · Circles, Chords, Tangents & Inscribed Angles",
            "sources": {
                "grc": "PerseusDL (J. L. Heiberg, 1883–1888)",
                "en": "PerseusDL (T. L. Heath, 1908)",
                "cs": "František Servít (1907), Tesseract 5.4 OCR",
                "cs_mod": "Kurátorovaná moderní čeština s rozkladem důkazů",
            },
        },
        "foundations": {
            "definitions": defs_out,
            "postulates": [],
            "common_notions": [],
        },
        "propositions": props_out,
    }

    OUT_PATH.write_text(json.dumps(out, ensure_ascii=False, indent=2), encoding="utf-8")
    total_segs = sum(len(p["segments"]) for p in props_out)
    total_fns = sum(len(p["footnotes"]) for p in props_out)
    print(f"Built {OUT_PATH}: {len(defs_out)} definitions, {len(props_out)} propositions, {total_segs} segments, {total_fns} footnotes.")


if __name__ == "__main__":
    main()
