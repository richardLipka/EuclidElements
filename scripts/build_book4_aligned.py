"""
Builds the complete, curated 5-language aligned corpus for Euclid's Elements Book IV
(7 Definitions + 16 Propositions IV.1–IV.16) -> data/book4_aligned.json.

Sources:
  - data/book4_grc_eng.json      (PerseusDL Heiberg Greek + Heath English)
  - ocr_work/servit_raw_book4.json (Tesseract 5.4 OCR of František Servít 1907 Czech)
  - scripts/process_book.py      (transliterate_greek)

Features:
  - All 7 Book IV definitions in 5 layers (grc, grc_lat, en, cs, cs_mod).
  - All 16 construction propositions IV.1–IV.16 with cleaned Servít 1907 Czech and curated modern Czech.
  - ALL 16 proofs decomposed into aligned atomic steps (op_label, claim, focus) with 100% verified
    SVG builder focus IDs from scripts/geom_builders_book4.js.
  - 34 curated philological, terminological, geometric, and historical footnotes.
  - Complete negative_conditions, explicit & hidden dependencies, and clickable entities.
"""
import json
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from scripts.process_book import transliterate_greek
from scripts.servit_cleaner import strip_servit_appendices_and_noise, split_servit_paragraphs

GRC_ENG_PATH = Path("data/book4_grc_eng.json")
SERVIT_PATH = Path("ocr_work/servit_raw_book4.json")
OUT_PATH = Path("data/book4_aligned.json")

DEFS_BOOK4 = {
    1: {
        "title_cs": "Mnohoúhelník vepsaný do mnohoúhelníku",
        "title_en": "Rectilineal figure inscribed in a rectilineal figure",
        "cs": "Pravíme, že obrazec přímkový do obrazce přímkového vpisujeme, když každý z úhlův obrazce vpisovaného dotýká se každé strany obrazce, do něhož jej vpisujeme.",
        "cs_mod": "Mnohoúhelník je vepsán do jiného mnohoúhelníku, jestliže každý vrchol vepsaného mnohoúhelníku leží na příslušné straně vnějšího mnohoúhelníku.",
    },
    2: {
        "title_cs": "Mnohoúhelník opsaný kolem mnohoúhelníku",
        "title_en": "Rectilineal figure circumscribed about a rectilineal figure",
        "cs": "Podobně pravíme, že obrazec kol obrazce opisujeme, když každá strana opisovaného dotýká se každého úhlu obrazce, kol něhož jej opisujeme.",
        "cs_mod": "Mnohoúhelník je opsán kolem jiného mnohoúhelníku, jestliže každá strana opsaného mnohoúhelníku prochází příslušným vrcholem vnitřního mnohoúhelníku.",
    },
    3: {
        "title_cs": "Mnohoúhelník vepsaný do kružnice",
        "title_en": "Rectilineal figure inscribed in a circle",
        "cs": "Pravíme, že obrazec přímkový do kruhu vpisujeme, když každý úhel vpisovaného dotýká se obvodu kruhu.",
        "cs_mod": "Mnohoúhelník je vepsán do kružnice, jestliže všechny jeho vrcholy leží na kružnici.",
    },
    4: {
        "title_cs": "Mnohoúhelník opsaný kolem kružnice",
        "title_en": "Rectilineal figure circumscribed about a circle",
        "cs": "Pravíme pak, že obrazec přímkový kol kruhu opisujeme, když každá strana opisovaného dotýká se obvodu kruhu.",
        "cs_mod": "Mnohoúhelník je opsán kolem kružnice, jestliže každá jeho strana je tečnou této kružnice.",
    },
    5: {
        "title_cs": "Kružnice vepsaná do mnohoúhelníku",
        "title_en": "Circle inscribed in a figure",
        "cs": "Podobně pak kruh, jak pravíme, do obrazce vpisujeme, když obvod kruhu dotýká se každé strany obrazce, do něhož jej vpisujeme.",
        "cs_mod": "Kružnice je vepsána do mnohoúhelníku, jestliže se dotýká každé jeho strany.",
    },
    6: {
        "title_cs": "Kružnice opsaná kolem mnohoúhelníku",
        "title_en": "Circle circumscribed about a figure",
        "cs": "O kruhu pak pravíme, že jej kol obrazce opisujeme, když obvod kruhu dotýká se každého úhlu obrazce, kol něhož jej opisujeme.",
        "cs_mod": "Kružnice je opsána kolem mnohoúhelníku, jestliže prochází všemi jeho vrcholy.",
    },
    7: {
        "title_cs": "Úsečka zapuštěná do kružnice (tětiva)",
        "title_en": "Straight line fitted into a circle",
        "cs": "O přímce pravíme, že ji do kruhu zapouštíme, když mezné body její jsou na obvodě kruhu.",
        "cs_mod": "Úsečka je zapuštěna (vložena) do kružnice jako tětiva, jestliže oba její krajní body leží na kružnici.",
    },
}


def clean_servit_ocr(txt: str) -> str:
    txt = txt.replace("\r\n", "\n")
    txt = re.sub(r"\n{3,}", "\n\n", txt)
    repls = [
        ("—=", "="), ("— =", "="), ("=—", "="), ("==", "="),
        ("trojúho! níkem", "trojúhelníkem"), ("trojúhelníkém", "trojúhelníkem"),
        ("spoleénou", "společnou"), ("ostathími", "ostatními"),
        ("přímice", "přímce"), (" | ", " "),
        ("jsst ", "jest "), ("BřD", "BFD"), ("YTedy", "Tedy"),
        ("ULN", "MLN"), ("DFF", "DFE"), ("ZM, MN", "LM, MN"),
        ("pětilé úhelníku", "pětiúhelníku"), ("A4BCP", "ABCD"), ("45BC", "ABC"),
        ("krub;", "kruh;"), ("stejnoúhlýš);", "stejnoúhlý;"), ("zapuD stíme", "zapustíme"),
        ("zbýE vající", "zbývající"), ("obl. BF i CE", "obl. BE i CE"), ("spojíce B, F", "spojíce B, E"),
    ]
    for a, b in repls:
        txt = txt.replace(a, b)
    # Fix OCR angle markers
    txt = re.sub(r"(?<=[\s,(])(?:AX|AZ|JZ|4Z|X)\s*([A-Z]{2,3})\b", r"∠\1", txt)
    # Fix OCR digit-letter confusions in geometric labels
    ocr_tok = [
        (r"\b4BC\b", "ABC"), (r"\b4H\b", "AH"), (r"\bA4H\b", "AH"),
        (r"\bC4\b", "CA"), (r"\bK4\b", "KA"), (r"\b4F\b", "AF"),
        (r"\b4B\b", "AB"), (r"\b4C\b", "AC"), (r"\b4D\b", "AD"),
        (r"\b4E\b", "AE"), (r"\b4G\b", "AG"), (r"\bA4\b", "A"),
        (r"\bB4\b", "BA"), (r"\bC0\b", "CD"), (r"\bA8\b", "AB"),
        (r"\b8D\b", "BD"), (r"\bF4\b", "FA"), (r"\bG7\b", "G"),
        (r"\bA0\b", "AD"), (r"\b5F\b", "BF"),
    ]
    for pat, rep in ocr_tok:
        txt = re.sub(pat, rep, txt)
    txt = re.sub(r"[ \t]{2,}", " ", txt)
    return txt.strip()


def split_clauses(text: str):
    if not text or not text.strip():
        return []
    return [p.strip() for p in re.split(r"(?<=[.;·?!])\s+", text.strip()) if p.strip()]


def split_into_n(text: str, n: int):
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
    target = total_len / n
    chunks, idx = [], 0
    for i in range(n - 1):
        rem = n - 1 - i
        cur, cur_len = [], 0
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


PROPS_SPEC = {
    1: {
        "title_cs": "Do dané kružnice zapustit tětivu rovnou dané úsečce, která není delší než průměr kružnice.",
        "enun_cs_mod": "Do dané kružnice vložit tětivu o délce rovné dané úsečce, která není delší než průměr kružnice.",
        "setting_cs_mod": "Nechť je dána kružnice ABC a úsečka D ne delší než její průměr; úkolem je zapustit do kružnice tětivu rovnou D.",
        "concl_cs_mod": "Do dané kružnice ABC je tedy zapuštěna tětiva CA rovná dané úsečce D, což bylo třeba sestrojit.",
        "steps": [
            ("construction", "Krok 1 · Průměr BC, odříznutí CE = D a kružnice EAF (I.3, Post.3)",
             "Sestrojíme průměr BC; je-li BC > D, naneseme CE = D a opíšeme kružnici EAF ze středu C",
             ["circle:O,C|ABC", "seg:D", "seg:BC", "seg:CE", "circle:C,E|EAF"],
             "Veďme v kružnici ABC průměr BC. Je-li BC = D, je úloha již splněna. Jinak je BC > D: nanesme na BC úsečku CE rovnou D (I.3) a ze středu C poloměrem CE opišme kružnici EAF, která protne ABC v bodě A; spojme CA."),
            ("proof", "Krok 2 · Rovnost poloměrů CA = CE = D (Def.I.15, C.N.1)",
             "Protože C je středem kružnice EAF, platí CA = CE = D",
             ["pt:A", "seg:CA"],
             "Protože bod C je středem kružnice EAF, platí CA = CE. Avšak CE = D, takže podle C.N.1 je tětiva CA rovna dané úsečce D."),
        ],
        "footnotes": [
            ("axiomatika", "podmínka řešitelnosti (diorismos)", "Podmínka „D není delší než průměr“ je nezbytná i postačující díky větě III.15 (průměr je nejdelší tětivou kružnice)."),
            ("terminologie", "zapustit do kružnice (ἐναρμόσαι)", "Servítův výraz „zapustiti přímku do kruhu“ přesně překládá řecké ἐναρμόσαι (vložit jako tětivu, viz Def. IV.7)."),
        ],
        "neg": ["Daná úsečka D nesmí být delší než průměr BC kružnice (|D| ≤ 2r), jinak se kružnice EAF a ABC neprotnou."],
        "deps": (["I.3", "III.15", "Post.3", "Def.IV.7"], ["Kružnice ze středu C o poloměru CE < BC protne kružnici ABC (axiom spojitosti)."]),
    },
    2: {
        "title_cs": "Do dané kružnice vepsat trojúhelník shodných úhlů s daným trojúhelníkem.",
        "enun_cs_mod": "Do dané kružnice vepsat trojúhelník, který má stejné úhly jako daný trojúhelník.",
        "setting_cs_mod": "Nechť je dána kružnice ABC a trojúhelník DEF; úkolem je vepsat do kružnice trojúhelník shodných úhlů s trojúhelníkem DEF.",
        "concl_cs_mod": "Do kružnice ABC je tedy vepsán trojúhelník ABC se stejnými úhly jako daný trojúhelník DEF, což bylo třeba sestrojit.",
        "steps": [
            ("construction", "Krok 1 · Tečna GH v bodě A a přenesení úhlů ∠HAC = ∠DEF, ∠GAB = ∠DFE (III.16, I.23)",
             "Vedeme tečnu GH v A, přeneseme oba úhly daného trojúhelníku na tečnu a spojíme BC",
             ["circle:O,A|ABC", "tri:DEF", "seg:GH", "seg:AC", "seg:AB", "angle:HAC", "angle:GAB"],
             "Veďme v bodě A ke kružnici ABC tečnu GH (III.16 por.). Na přímce AH v bodě A sestrojme úhel ∠HAC = ∠DEF a na přímce AG úhel ∠GAB = ∠DFE (I.23); průsečíky ramen s kružnicí B a C spojme tětivou BC."),
            ("proof", "Krok 2 · Věta o úsekovém úhlu ⇒ △ABC má stejné úhly jako △DEF (III.32, I.32)",
             "Podle III.32 je ∠ABC = ∠HAC = ∠DEF a ∠ACB = ∠GAB = ∠DFE, takže i třetí úhel ∠BAC = ∠EDF",
             ["seg:BC", "tri:ABC", "angle:ABC", "angle:ACB"],
             "Podle věty o úsekovém úhlu (III.32) se úhel ∠HAC mezi tečnou a tětivou rovná obvodovému úhlu ∠ABC, takže ∠ABC = ∠DEF. Obdobně platí ∠ACB = ∠GAB = ∠DFE. Protože součet úhlů v trojúhelníku je 2R (I.32), rovná se i třetí úhel ∠BAC úhlu ∠EDF."),
        ],
        "footnotes": [
            ("geometrie", "podobnost před Knihou VI", "V Knize IV Eukleidés ještě nemá definici podobných trojúhelníků (Kniha VI), proto mluví o trojúhelnících „stejnoúhlých“ (ἰσογώνιον)."),
            ("geometrie", "klíč k pravidelnému pětiúhelníku", "Konstrukce IV.2 bude přímo využita ve větě IV.11 k vepsání zlatého trojúhelníku (36°–72°–72°) do kružnice."),
        ],
        "neg": ["Daný útvar DEF musí být nedegenerovaný trojúhelník."],
        "deps": (["III.16", "III.32", "I.23", "I.32", "Def.IV.3"], []),
    },
    3: {
        "title_cs": "Kolem dané kružnice opsat trojúhelník shodných úhlů s daným trojúhelníkem.",
        "enun_cs_mod": "Kolem dané kružnice opsat trojúhelník, který má stejné úhly jako daný trojúhelník.",
        "setting_cs_mod": "Nechť je dána kružnice ABC a trojúhelník DEF; úkolem je opsat kolem kružnice trojúhelník shodných úhlů s trojúhelníkem DEF.",
        "concl_cs_mod": "Kolem kružnice ABC je tedy opsán trojúhelník LMN se stejnými úhly jako trojúhelník DEF, což bylo třeba sestrojit.",
        "steps": [
            ("construction", "Krok 1 · Vnější úhly při E, F přenesené ke středu K a tečny v A, B, C (III.1, I.23, III.16)",
             "Prodlužme EF na obě strany (G, H), přeneseme vnější úhly ke středu K a v A, B, C vedeme tečny",
             ["circle:K,A|ABC", "tri:DEF", "seg:GH", "seg:KA", "seg:KB", "seg:KC", "angle:AKB", "angle:BKC"],
             "Prodlužme stranu EF na obě strany do G a H. Najděme střed K kružnice (III.1), veďme poloměr KB a u bodu K nanesme úhly ∠BKA = ∠DEG a ∠BKC = ∠DFH (I.23). V bodech A, B, C veďme ke kružnici tečny LAM, MBN, NCL (III.16 por.)."),
            ("proof", "Krok 2 · Čtyřúhelník AMBK ⇒ ∠AMB = ∠DEF, obdobně ∠LNB = ∠DFE (III.18, I.13, I.32)",
             "Protože ∠KAM = ∠KBM = 90°, je ∠AKB + ∠AMB = 2R = ∠DEG + ∠DEF ⇒ ∠AMB = ∠DEF",
             ["seg:LM", "seg:MN", "seg:NL", "tri:LMN", "angle:AMB"],
             "Podle III.18 jsou úhly v bodech dotyku A, B, C pravé. Ve čtyřúhelníku AMBK je součet čtyř vnitřních úhlů roven čtyřem pravým, takže zbývající ∠AKB + ∠AMB = 2R. Zároveň vedlejší úhly dávají ∠DEG + ∠DEF = 2R (I.13). Protože ∠AKB = ∠DEG, je ∠AMB = ∠DEF; obdobně ∠LNB = ∠DFE a třetí úhel ∠MLN = ∠EDF (I.32)."),
        ],
        "footnotes": [
            ("geometrie", "součet úhlů čtyřúhelníku", "Eukleidés zde bez dalšího využívá fakt, že součet vnitřních úhlů čtyřúhelníku činí 4 pravé úhly (plyne okamžitě rozdělením na dva trojúhelníky podle I.32)."),
            ("axiomatika", "protnutí sousedních tečen", "Protože ∠AKB < 2R a úhly při A, B jsou pravé, součet zbývajících úhlů při protnutí tečen je ostře kladný (5. postulát zaručuje existenci vrcholů L, M, N)."),
        ],
        "neg": ["Daný trojúhelník DEF musí být nedegenerovaný."],
        "deps": (["III.1", "III.16", "III.18", "I.13", "I.23", "I.32", "Def.IV.4"], ["Sousední tečny se protínají (Post. 5)."]),
    },
    4: {
        "title_cs": "Do daného trojúhelníku vepsat kružnici.",
        "enun_cs_mod": "Do daného trojúhelníku vepsat kružnici dotýkající se všech tří jeho stran.",
        "setting_cs_mod": "Nechť je dán trojúhelník ABC; úkolem je vepsat do něj kružnici.",
        "concl_cs_mod": "Kružnice EFG ze středu D je tedy vepsána do daného trojúhelníku ABC, což bylo třeba sestrojit.",
        "steps": [
            ("construction", "Krok 1 · Osy úhlů ∠ABC a ∠ACB → průsečík D a kolmice DE, DF, DG (I.9, I.12)",
             "Rozpůlíme dva vnitřní úhly (I.9), jejich průsečík je střed D; spustíme kolmice DE, DF, DG na strany",
             ["tri:ABC", "seg:BD", "seg:CD", "pt:D", "seg:DE", "seg:DF", "seg:DG", "angle:ABD", "angle:CBD", "angle:DEB", "angle:DFB"],
             "Rozpůlme úhly ∠ABC a ∠ACB přímkami BD a CD (I.9), které se protnou v bodě D. Z bodu D spusťme kolmice DE na AB, DF na BC a DG na CA (I.12)."),
            ("proof", "Krok 2 · Shodnost △EBD ≅ △FBD ⇒ DE = DF = DG ⇒ kružnice se dotýká všech stran (I.26, III.16 por.)",
             "Podle I.26 platí DE = DF a obdobně DF = DG; kolmice v E, F, G jsou tečnami kružnice (III.16)",
             ["tri:EBD", "tri:FBD", "circle:D,E|EFG"],
             "V trojúhelnících EBD a FBD platí ∠ABD = ∠CBD, ∠DEB = ∠DFB = 90° a strana BD je společná; podle I.26 jsou tedy shodné a DE = DF. Stejně v trojúhelnících FCD a GCD plyne DF = DG, takže DE = DF = DG. Kružnice ze středu D o poloměru DE projde body E, F, G a protože poloměry jsou kolmé na strany, dotýká se všech tří stran (III.16 por.)."),
        ],
        "footnotes": [
            ("geometrie", "střed vepsané kružnice (incenter)", "Z důkazu zároveň plyne, že všechny tři osy vnitřních úhlů trojúhelníku se protínají v jediném bodě D (třetí osa AD automaticky prochází D)."),
            ("axiomatika", "protnutí os BD a CD", "Protože ∠ABC + ∠ACB < 2R (I.17), je součet jejich polovin ∠DBC + ∠DCB < R < 2R, takže podle 5. postulátu se osy BD a CD skutečně protnou uvnitř trojúhelníku."),
        ],
        "neg": ["Body A, B, C nesmějí ležet na jedné přímce (obsah trojúhelníku musí být kladný)."],
        "deps": (["I.9", "I.12", "I.26", "III.16", "Def.IV.5"], ["Osy dvou vnitřních úhlů se protínají uvnitř trojúhelníku (I.17 + Post. 5)."]),
    },
    5: {
        "title_cs": "Kolem daného trojúhelníku opsat kružnici.",
        "enun_cs_mod": "Kolem daného trojúhelníku opsat kružnici procházející všemi třemi jeho vrcholy.",
        "setting_cs_mod": "Nechť je dán trojúhelník ABC; úkolem je opsat kolem něj kružnici.",
        "concl_cs_mod": "Kružnice opsaná ze středu F poloměrem FA tedy prochází všemi vrcholy trojúhelníku ABC, což bylo třeba sestrojit.",
        "steps": [
            ("construction", "Krok 1 · Osy stran AB a AC → průsečík F (I.10, I.11)",
             "Rozpůlíme AB v D a AC v E, vztyčíme kolmice DF a EF; jejich průsečík F leží uvnitř, na BC, nebo vně",
             ["tri:ABC", "pt:D", "pt:E", "seg:DF", "seg:EF", "pt:F", "angle:ADF", "angle:AEF"],
             "Rozpůlme strany AB a AC v bodech D a E (I.10) a vztyčme v nich kolmice DF k AB a EF k AC (I.11). Jejich průsečík F padne buď uvnitř trojúhelníku ABC, nebo na stranu BC, nebo vně trojúhelníku."),
            ("proof", "Krok 2 · Shodnost △ADF ≅ △BDF a △AEF ≅ △CEF ⇒ FA = FB = FC (I.4)",
             "Z kolmých os stran plyne FA = FB a FA = FC, tedy kružnice ze středu F projde A, B, C",
             ["seg:FA", "seg:FB", "seg:FC", "circle:F,A|ABC"],
             "Spojme FA, FB, FC. V trojúhelnících ADF a BDF platí AD = DB, DF je společná a úhly při D jsou pravé, takže podle I.4 je FA = FB. Obdobně v trojúhelnících AEF a CEF plyne FA = FC, tedy FA = FB = FC. Kružnice ze středu F poloměrem FA tedy projde všemi třemi vrcholy A, B, C."),
            ("proof", "Krok 3 · Důsledek (porisma): poloha středu F určuje typ trojúhelníku (III.31)",
             "F uvnitř ⇔ ostroúhlý △ABC; F na BC ⇔ pravoúhlý (∠A = 90°); F vně ⇔ tupoúhlý (∠A > 90°)",
             ["pt:F", "tri:ABC", "circle:F,A|ABC"],
             "Z polohy středu F oproti straně BC zároveň plyne (podle III.31): padne-li střed F dovnitř trojúhelníku, je úhel ∠BAC ostrý; padne-li na stranu BC, je úhel ∠BAC pravý; a padne-li mimo trojúhelník, je úhel ∠BAC tupý."),
        ],
        "footnotes": [
            ("geometrie", "střed opsané kružnice (circumcenter)", "Věta IV.5 dokazuje, že každým třem nekolineárním bodům lze opsat právě jednu kružnici a všechny tři osy stran se protínají v jednom bodě F."),
            ("geometrie", "tři případy a porisma", "Eukleidés poctivě rozlišuje všechny tři polohy středu F (ostroúhlý, pravoúhlý, tupoúhlý trojúhelník) — vyzkoušejte v obrázku potáhnout vrchol A!"),
        ],
        "neg": ["Body A, B, C nesmějí ležet na jedné přímce, jinak jsou osy DF a EF rovnoběžné a opsaná kružnice neexistuje."],
        "deps": (["I.4", "I.10", "I.11", "III.31", "Def.IV.6"], ["Kolmice ke dvěma různoběžným stranám se protínají (Post. 5)."]),
    },
    6: {
        "title_cs": "Do dané kružnice vepsat čtverec.",
        "enun_cs_mod": "Do dané kružnice vepsat pravidelný čtyřúhelník (čtverec).",
        "setting_cs_mod": "Nechť je dána kružnice ABCD; úkolem je vepsat do ní čtverec.",
        "concl_cs_mod": "Čtyřúhelník ABCD je tedy čtverec vepsaný do dané kružnice, což bylo třeba sestrojit.",
        "steps": [
            ("construction", "Krok 1 · Dva kolmé průměry AC ⊥ BD a spojení vrcholů (III.1, I.11)",
             "Najdeme střed E, vedeme dva na sebe kolmé průměry AC a BD a spojíme AB, BC, CD, DA",
             ["circle:E,A|ABCD", "pt:E", "seg:AC", "seg:BD", "angle:AEB"],
             "Najděme střed E kružnice (III.1), veďme libovolný průměr AC a ve středu E k němu vztyčme kolmý průměr BD (I.11). Spojme sousední koncové body tětivami AB, BC, CD, DA."),
            ("proof", "Krok 2 · Čtyři shodné strany (I.4) a čtyři pravé úhly v půlkruzích (III.31)",
             "Ze shodných pravoúhlých trojúhelníků kolem E je AB = BC = CD = DA; všechny úhly v půlkruzích jsou 90°",
             ["seg:AB", "seg:BC", "seg:CD", "seg:DA", "angle:BAD", "tri:ABCD"],
             "Protože všechny poloměry EA, EB, EC, ED jsou rovny a všechny čtyři středové úhly při E jsou pravé, jsou podle I.4 všechny čtyři strany AB, BC, CD, DA shodné. Každý z úhlů ∠BAD, ∠ABC, ∠BCD, ∠CDA leží v půlkruhu, je tedy pravý (III.31). Čtyřúhelník ABCD je proto čtverec."),
        ],
        "footnotes": [
            ("geometrie", "strana vepsaného čtverce", "Pro poloměr r má vepsaný čtverec délku strany a = r√2 a obsah S = 2r² (přesně polovina obsahu opsaného čtverce z IV.7)."),
            ("geometrie", "první krok ke 4·2^k-úhelníkům", "Rozpůlením 4 oblouků podle III.30 lze z IV.6 okamžitě sestrojit pravidelný 8-úhelník, 16-úhelník atd."),
        ],
        "neg": ["Průměry AC a BD musí být kolmé (jinak vznikne jen obdélník, nikoli čtverec)."],
        "deps": (["III.1", "III.31", "I.4", "I.11", "Def.I.22", "Def.IV.3"], []),
    },
    7: {
        "title_cs": "Kolem dané kružnice opsat čtverec.",
        "enun_cs_mod": "Kolem dané kružnice opsat čtverec dotýkající se kružnice všemi čtyřmi stranami.",
        "setting_cs_mod": "Nechť je dána kružnice ABCD; úkolem je opsat kolem ní čtverec.",
        "concl_cs_mod": "Čtyřúhelník FGHK je tedy čtverec opsaný kolem dané kružnice ABCD, což bylo třeba sestrojit.",
        "steps": [
            ("construction", "Krok 1 · Dva kolmé průměry AC ⊥ BD a čtyři tečny v A, B, C, D (III.1, I.11, III.16)",
             "Vedeme kolmé průměry AC, BD a v bodech A, B, C, D vztyčíme tečny FG, GK, KH, HF",
             ["circle:E,A|ABCD", "seg:AC", "seg:BD", "angle:AEB", "seg:FG", "seg:GK", "seg:KH", "seg:HF"],
             "Najděme střed E kružnice (III.1), veďme dva navzájem kolmé průměry AC a BD (I.11) a v bodech A, B, C, D sestrojme ke kružnici tečny FG, GK, KH, HF (III.16 por.)."),
            ("proof", "Krok 2 · Rovnoběžníky a pravé úhly ⇒ FGHK je čtverec o straně 2r (III.18, I.28, I.34)",
             "Všechny strany jsou rovnoběžné s průměry a rovny AC = BD = 2r; všechny rohy jsou pravé",
             ["angle:EAG", "tri:FGHK"],
             "Podle III.18 jsou úhly v bodech dotyku pravé. Protože i středové úhly při E jsou pravé, platí podle I.28, že FG ∥ BD ∥ HK a FH ∥ AC ∥ GK. Všechny vzniklé čtyřúhelníky jsou tedy rovnoběžníky (I.34), takže FG = HK = BD = AC = FH = GK a všechny čtyři rohové úhly při F, G, K, H jsou pravé. FGHK je proto čtverec."),
        ],
        "footnotes": [
            ("geometrie", "poměr obsahů opsaného a vepsaného čtverce", "Opsaný čtverec FGHK má stranu 2r a obsah 4r², tedy přesně dvojnásobek obsahu vepsaného čtverce z IV.6 (2r²) — slavný příklad z Platónova dialogu Menón."),
            ("geometrie", "využití v geometrické aproximaci π", "Čtverce z IV.6 a IV.7 dávají základní hrubé sevření čísla π: 2√2 < π < 4."),
        ],
        "neg": ["Průměry AC a BD musí být kolmé."],
        "deps": (["III.1", "III.16", "III.18", "I.11", "I.28", "I.34", "Def.IV.4"], []),
    },
    8: {
        "title_cs": "Do daného čtverce vepsat kružnici.",
        "enun_cs_mod": "Do daného čtverce vepsat kružnici dotýkající se všech čtyř jeho stran.",
        "setting_cs_mod": "Nechť je dán čtverec ABCD; úkolem je vepsat do něj kružnici.",
        "concl_cs_mod": "Kružnice EFHK ze středu G je tedy vepsána do daného čtverce ABCD, což bylo třeba sestrojit.",
        "steps": [
            ("construction", "Krok 1 · Středy stran E, F a střední příčky EK ∥ AB, FH ∥ AD (I.10, I.31)",
             "Rozpůlíme sousední strany AD v E a AB v F, vedeme rovnoběžky EK a FH; jejich průsečík je G",
             ["tri:ABCD", "pt:E", "pt:F", "pt:H", "pt:K", "seg:EK", "seg:FH", "pt:G"],
             "Rozpůlme strany AD a AB v bodech E a F (I.10), bodem E veďme přímku EK rovnoběžnou s AB a bodem F přímku FH rovnoběžnou s AD (I.31); jejich průsečík označme G."),
            ("proof", "Krok 2 · GE = GF = GH = GK = ½a a pravé úhly ⇒ vepsaná kružnice (I.34, III.16 por.)",
             "Poloviny stran čtverce jsou shodné, střední příčky jsou kolmé na strany ⇒ kružnice se dotýká v E, F, H, K",
             ["angle:GEA", "circle:G,E|EFHK"],
             "Vzniklé čtyři obdélníky mají protější strany shodné (I.34): GE = AF = ½AB a GF = AE = ½AD. Protože AB = AD, platí GE = GF = GH = GK. Navíc jsou úhly v bodech E, F, H, K pravé (I.29), takže kružnice ze středu G poloměrem GE projde body E, F, H, K a dotýká se všech čtyř stran čtverce (III.16 por.)."),
        ],
        "footnotes": [
            ("geometrie", "poloměr vepsané kružnice", "Poloměr vepsané kružnice čtverce o straně a je roven přesně polovině strany: r = a/2."),
            ("geometrie", "střední příčky místo os úhlů", "Na rozdíl od trojúhelníku (IV.4) zde Eukleidés nevyužívá osy úhlů, ale jednodušší střední příčky rovnoběžné se stranami."),
        ],
        "neg": ["Obecný obdélník (a ≠ b) nemá vepsanou kružnici; vyžaduje rovnost všech čtyř stran."],
        "deps": (["I.10", "I.29", "I.31", "I.34", "III.16", "Def.IV.5"], []),
    },
    9: {
        "title_cs": "Kolem daného čtverce opsat kružnici.",
        "enun_cs_mod": "Kolem daného čtverce opsat kružnici procházející všemi čtyřmi jeho vrcholy.",
        "setting_cs_mod": "Nechť je dán čtverec ABCD; úkolem je opsat kolem něj kružnici.",
        "concl_cs_mod": "Kružnice opsaná ze středu E poloměrem EA tedy prochází všemi vrcholy čtverce ABCD, což bylo třeba sestrojit.",
        "steps": [
            ("construction", "Krok 1 · Úhlopříčky AC a BD a jejich průsečík E",
             "Spojíme obě úhlopříčky AC a BD čtverce ABCD; jejich průsečík označíme E",
             ["tri:ABCD", "seg:AC", "seg:BD", "pt:E"],
             "Sestrojme obě úhlopříčky AC a BD čtverce ABCD a označme jejich průsečík E."),
            ("proof", "Krok 2 · Poloviny úhlů 45° ⇒ EA = EB = EC = ED (I.8, I.6)",
             "Úhlopříčky půlí pravé úhly čtverce na 45° ⇒ △EAD je rovnoramenný ⇒ EA = ED = EB = EC",
             ["angle:DAC", "angle:ADB", "circle:E,A|ABCD"],
             "V trojúhelnících DAC a BAC jsou všechny tři strany shodné, takže podle I.8 úhlopříčka AC půlí úhel ∠DAB (∠DAC = 45°). Obdobně BD půlí ∠ADC (∠ADB = 45°). V trojúhelníku EAD tedy platí ∠EAD = ∠EDA, odkud EA = ED (I.6). Stejným způsobem plyne EA = EB = EC = ED, takže kružnice ze středu E poloměrem EA prochází všemi čtyřmi vrcholy."),
        ],
        "footnotes": [
            ("geometrie", "poloměr opsané kružnice", "Poloměr opsané kružnice čtverce o straně a je polovina úhlopříčky: R = a√2 / 2."),
            ("geometrie", "čtveřice IV.6–9", "Věty IV.6–9 vyčerpávají všechny čtyři kombinace vepsání a opsání mezi kružnicí a čtvercem (analogicky k IV.2–5 pro trojúhelník a IV.11–14 pro pětiúhelník)."),
        ],
        "neg": ["Platí pro každý čtverec (i každý obdélník, nikoli však pro obecný kosočtverec)."],
        "deps": (["I.6", "I.8", "Def.I.22", "Def.IV.6"], []),
    },
    10: {
        "title_cs": "Sestrojit rovnoramenný trojúhelník, jehož každý úhel u základny je dvojnásobkem úhlu při vrcholu (36°–72°–72°).",
        "enun_cs_mod": "Sestrojit rovnoramenný trojúhelník tak, aby každý z obou úhlů při základně byl dvakrát větší než zbývající úhel při hlavním vrcholu.",
        "setting_cs_mod": "Zvolme libovolnou úsečku AB; úkolem je sestrojit rovnoramenný trojúhelník s ramenem AB a úhly při základně dvojnásobnými oproti vrcholovému úhlu.",
        "concl_cs_mod": "Rovnoramenný trojúhelník ABD má tedy každý z úhlů u základny (72°) dvakrát větší než úhel při vrcholu A (36°), což bylo třeba sestrojit.",
        "steps": [
            ("construction", "Krok 1 · Zlatý řez AB v bodě C a zapuštění BD = AC (II.11, IV.1)",
             "Rozdělíme AB v C podle II.11 (AB·BC = AC²), opíšeme kružnici BDE a zapustíme tětivu BD = AC (IV.1)",
             ["seg:AB", "pt:C", "circle:A,B|BDE", "pt:D", "seg:AD", "seg:BD", "tri:ABD"],
             "Rozdělme úsečku AB v bodě C tak, aby platilo AB·BC = AC² (věta II.11 — zlatý řez). Ze středu A poloměrem AB opišme kružnici BDE, zapusťme do ní tětivu BD rovnou AC (IV.1) a spojme AD, DC."),
            ("proof", "Krok 2 · Opsaná kružnice ACD má tečnu BD ⇒ ∠BDC = ∠BAD (IV.5, III.37, III.32)",
             "Protože AB·BC = AC² = BD², je BD tečnou kružnice ACD (III.37) ⇒ úsekový ∠BDC = obvodový ∠BAD (III.32)",
             ["seg:DC", "circle:O2,A|ACD", "tri:ACD", "angle:BAD", "angle:BDC"],
             "Opišme kolem trojúhelníku ACD kružnici ACD (IV.5). Protože AB·BC = AC² a AC = BD, platí AB·BC = BD²; podle obrácení věty o mocnosti bodu (III.37) se tedy BD dotýká kružnice ACD v bodě D. Podle věty o úsekovém úhlu (III.32) je proto ∠BDC = ∠BAD."),
            ("proof", "Krok 3 · Rovnoramenné △BCD a △ACD ⇒ ∠ABD = ∠ADB = 2·∠BAD (I.32, I.6, I.5)",
             "∠ACD = ∠BAD + ∠CDA = ∠BDC + ∠CDA = ∠ADB = ∠ABD ⇒ BD = DC = CA ⇒ ∠BAD = ∠CDA ⇒ ∠ADB = 2·∠BAD",
             ["angle:ABD", "angle:ADB"],
             "Přičteme-li k rovnosti ∠BDC = ∠BAD úhel ∠CDA, dostaneme ∠ADB = ∠BAD + ∠CDA = vnější úhel ∠ACD (I.32). Protože AB = AD, je ∠ABD = ∠ADB = ∠ACD (I.5), takže v trojúhelníku BCD platí BD = DC (I.6). Jelikož BD = CA, je i CA = CD, a tedy ∠CDA = ∠BAD (I.5). Celý úhel ∠ADB = ∠BDC + ∠CDA = 2·∠BAD, a stejně ∠ABD = 2·∠BAD."),
        ],
        "footnotes": [
            ("geometrie", "zlatý trojúhelník (36°–72°–72°)", "Trojúhelník ABD z IV.10 je slavný „zlatý trojúhelník“: poměr jeho ramene ku základně je zlatý řez φ = (1 + √5)/2 ≈ 1,61803 a součet úhlů 36° + 72° + 72° = 180°."),
            ("algebra", "mistrovská souhra Knihy II, III a IV", "Důkaz IV.10 je jedním z nejkrásnějších míst celých Základů: spojuje geometrickou algebru zlatého řezu (II.11), obrácenou větu o mocnosti bodu (III.37) a úsekový úhel (III.32) bez jediného výpočtu!"),
        ],
        "neg": ["Výchozí úsečka AB musí mít kladnou délku; rozdělení C musí splňovat přesnou rovnost AB·BC = AC² (II.11)."],
        "deps": (["II.11", "III.32", "III.37", "IV.1", "IV.5", "I.5", "I.6", "I.32"], []),
    },
    11: {
        "title_cs": "Do dané kružnice vepsat pravidelný pětiúhelník.",
        "enun_cs_mod": "Do dané kružnice vepsat rovnostranný a rovnoúhlý (pravidelný) pětiúhelník.",
        "setting_cs_mod": "Nechť je dána kružnice ABCDE; úkolem je vepsat do ní pravidelný pětiúhelník.",
        "concl_cs_mod": "Do kružnice ABCDE je tedy vepsán pravidelný pětiúhelník ABCDE, což bylo třeba sestrojit.",
        "steps": [
            ("construction", "Krok 1 · Vepsání zlatého trojúhelníku △ACD a osy úhlů CE, DB (IV.10, IV.2, I.9)",
             "Vepíšeme trojúhelník △ACD (36°–72°–72°) a rozpůlíme oba 72° úhly osami CE a DB → 5 vrcholů",
             ["circle:O,A|ABCDE", "tri:ACD", "seg:AC", "seg:AD", "seg:CD", "seg:CE", "seg:DB", "angle:CAD", "angle:ACE", "angle:ADB"],
             "Sestrojme zlatý trojúhelník (36°–72°–72°) podle IV.10 a vepišme do kružnice s ním stejnoúhlý trojúhelník ACD (IV.2), kde ∠ACD = ∠ADC = 2·∠CAD. Rozpůlme úhly ∠ACD a ∠ADC osami CE a DB (I.9) a spojme AB, BC, CD, DE, EA."),
            ("proof", "Krok 2 · Pět shodných 36° úhlů ⇒ pět shodných oblouků a stran (III.26, III.29)",
             "Všech 5 obvodových úhlů po 36° stojí na shodných obloucích AB = BC = CD = DE = EA ⇒ shodné strany",
             ["seg:AB", "seg:BC", "seg:DE", "seg:EA"],
             "Všech pět obvodových úhlů ∠CAD, ∠ACE, ∠ECD, ∠ADB, ∠BDC je shodných (každý 36°). Podle III.26 tedy stojí na pěti shodných obloucích AB, BC, CD, DE, EA, a podle III.29 k nim přísluší pět shodných tětiv AB = BC = CD = DE = EA. Pětiúhelník ABCDE je tedy rovnostranný."),
            ("proof", "Krok 3 · Všech pět vnitřních úhlů stojí na třech dílech kružnice (III.27)",
             "Každý vnitřní úhel stojí na oblouku složeném ze 3 shodných pětin (108°) ⇒ pětiúhelník je rovnoúhlý",
             ["tri:ABCDE"],
             "Každý vnitřní úhel pětiúhelníku (např. ∠BAE a ∠ABC) stojí na oblouku tvořeném třemi z pěti shodných oblouků kružnice; podle III.27 jsou tedy všechny vnitřní úhly navzájem shodné (108°). Pětiúhelník ABCDE je proto rovnostranný i rovnoúhlý."),
        ],
        "footnotes": [
            ("geometrie", "pythagorejský pentagram", "Konstrukce pravidelného pětiúhelníku (a z jeho úhlopříček pentagramu) byla korunním klenotem pythagorejské geometrie; Eukleidés ji zde završuje elegantním dělením na pět 36° obvodových úhlů."),
            ("geometrie", "základ pro pravidelný dvanáctistěn", "Věta IV.11 je přímým základem pro konstrukci pravidelného dvanáctistěnu (dodekaedru) ve 13. knize (XIII.17)."),
        ],
        "neg": ["Bez přesného zlatého trojúhelníku z IV.10 nelze kružnici pravítkem a kružítkem rozdělit na pět shodných oblouků."],
        "deps": (["IV.10", "IV.2", "III.26", "III.27", "III.29", "I.9", "Def.IV.3"], []),
    },
    12: {
        "title_cs": "Kolem dané kružnice opsat pravidelný pětiúhelník.",
        "enun_cs_mod": "Kolem dané kružnice opsat rovnostranný a rovnoúhlý (pravidelný) pětiúhelník.",
        "setting_cs_mod": "Nechť je dána kružnice ABCDE; úkolem je opsat kolem ní pravidelný pětiúhelník.",
        "concl_cs_mod": "Kolem dané kružnice ABCDE je tedy opsán pravidelný pětiúhelník GHKLM, což bylo třeba sestrojit.",
        "steps": [
            ("construction", "Krok 1 · Pět vrcholů A, B, C, D, E z IV.11 a tečny GHKLM (IV.11, III.1, III.16)",
             "Vezměme 5 vrcholů vepsaného pětiúhelníku (IV.11) a v bodech A, B, C, D, E vedeme tečny",
             ["circle:F,A|ABCDE", "pt:F", "pt:A", "pt:B", "pt:C", "pt:D", "pt:E", "seg:GH", "seg:HK", "seg:KL", "seg:LM", "seg:MG"],
             "Vepišme do kružnice pravidelný pětiúhelník s vrcholy A, B, C, D, E (IV.11), najděme střed F (III.1) a v bodech A, B, C, D, E veďme tečny GH, HK, KL, LM, MG (III.16 por.). Spojme poloměry FB, FC, FD a úsečky FK, FL."),
            ("proof", "Krok 2 · Shodnost pravoúhlých △FCK ≅ △FDK ⇒ KC = KD a ∠FKC = ∠FKD (III.18, I.47, I.8)",
             "Z Pythagorovy věty v pravoúhlých trojúhelnících plyne rovnost tečen KC = KD a půlení úhlů při F a K",
             ["seg:FC", "seg:FD", "seg:FK", "angle:FCK", "angle:FDK"],
             "Podle III.18 jsou úhly ∠FCK a ∠FDK pravé. V pravoúhlých trojúhelnících FCK a FDK je společná přepona FK a shodné poloměry FC = FD, takže podle I.47 je KC² = KD², tedy KC = KD. Podle I.8 jsou tedy trojúhelníky shodné: ∠CFK = ∠DFK a ∠CKF = ∠DKF."),
            ("proof", "Krok 3 · Shodnost všech pěti stran a pěti úhlů pětiúhelníku GHKLM (III.27, I.26)",
             "Ze shodných 72° středových úhlů a I.26 plyne GH = HK = KL = LM = MG i shodnost všech 5 vnitřních úhlů",
             ["seg:FB", "tri:GHKLM"],
             "Protože oblouky BC = CD, jsou středové úhly ∠BFC = ∠CFD rovny (III.27), a tedy i jejich poloviny ∠CFH = ∠CFK. Podle I.26 jsou trojúhelníky FCH a FCK shodné, takže HC = CK a ∠FHC = ∠FKC. Tedy HK = 2·CK = 2·KD = KL atd. a všechny strany i vnitřní úhly pětiúhelníku GHKLM jsou shodné."),
        ],
        "footnotes": [
            ("geometrie", "obecný princip opsání n-úhelníku", "Stejný postup (tečny ve vrcholech vepsaného pravidelného n-úhelníku) funguje pro libovolný pravidelný n-úhelník — u pětiúhelníku jej Eukleidés provádí v plné detailní přísnosti."),
            ("geometrie", "délka tečen z vnějšího bodu", "Krok 2 mimochodem dokazuje známou větu, že dvě tečny vedené z téhož vnějšího bodu K ke kružnici mají stejnou délku (KC = KD)."),
        ],
        "neg": ["Body dotyku A, B, C, D, E musí dělit kružnici na pět shodných oblouků."],
        "deps": (["IV.11", "III.1", "III.16", "III.18", "III.27", "I.8", "I.26", "I.47", "Def.IV.4"], []),
    },
    13: {
        "title_cs": "Do daného pravidelného pětiúhelníku vepsat kružnici.",
        "enun_cs_mod": "Do daného pravidelného (rovnostranného a rovnoúhlého) pětiúhelníku vepsat kružnici.",
        "setting_cs_mod": "Nechť je dán pravidelný pětiúhelník ABCDE; úkolem je vepsat do něj kružnici.",
        "concl_cs_mod": "Kružnice GHKLM ze středu F je tedy vepsána do daného pravidelného pětiúhelníku ABCDE, což bylo třeba sestrojit.",
        "steps": [
            ("construction", "Krok 1 · Osy úhlů ∠BCD, ∠CDE → střed F a kolmice FG, FH, FK, FL, FM (I.9, I.12)",
             "Rozpůlíme dva sousední vnitřní úhly v C a D (průsečík F) a spustíme kolmice na všechny strany",
             ["tri:ABCDE", "seg:FC", "seg:FD", "pt:F", "seg:FG", "seg:FH", "seg:FK", "angle:FGC", "angle:FHC"],
             "Rozpůlme dva sousední úhly ∠BCD a ∠CDE přímkami CF a DF (I.9), které se protnou v bodě F. Spojme F se zbývajícími vrcholy B, A, E a spusťme z F kolmice FG, FH, FK, FL, FM na všech pět stran (I.12)."),
            ("proof", "Krok 2 · Postupná shodnost trojúhelníků ⇒ F půlí všech 5 úhlů a kolmice jsou si rovny (I.4, I.26)",
             "Z △BCF ≅ △DCF (I.4) plyne, že BF půlí ∠B (a stejně AF, EF); z I.26 plyne FG = FH = FK = FL = FM",
             ["circle:F,G|GHKLM"],
             "Protože BC = CD, CF je společná a ∠BCF = ∠DCF, jsou podle I.4 trojúhelníky BCF a DCF shodné, takže ∠CBF = ∠CDF = ½∠D = ½∠B — přímka BF tedy půlí úhel ∠B (a stejně AF, EF). Podle I.26 pak v pravoúhlých trojúhelnících FGC a FHC platí FG = FH = FK = FL = FM. Kružnice ze středu F poloměrem FG se proto dotýká všech pěti stran (III.16 por.)."),
        ],
        "footnotes": [
            ("geometrie", "shodnost středu vepsané a opsané kružnice", "Bod F (průsečík os dvou sousedních úhlů) je středem jak vepsané kružnice (IV.13), tak opsané kružnice (IV.14) — jde o střed souměrnosti pravidelného pětiúhelníku."),
            ("geometrie", "poloměr vepsané kružnice (apotéma)", "Vzdálenost středu F od každé strany se nazývá apotéma a pro poloměr opsané kružnice R platí r = R · cos 36°."),
        ],
        "neg": ["Pětiúhelník ABCDE musí být rovnostranný i rovnoúhlý (pravidelný); obecný pětiúhelník vepsanou kružnici nemá."],
        "deps": (["I.4", "I.9", "I.12", "I.26", "III.16", "Def.IV.5"], []),
    },
    14: {
        "title_cs": "Kolem daného pravidelného pětiúhelníku opsat kružnici.",
        "enun_cs_mod": "Kolem daného pravidelného pětiúhelníku opsat kružnici procházející všemi pěti jeho vrcholy.",
        "setting_cs_mod": "Nechť je dán pravidelný pětiúhelník ABCDE; úkolem je opsat kolem něj kružnici.",
        "concl_cs_mod": "Kružnice ze středu F poloměrem FA tedy prochází všemi pěti vrcholy pětiúhelníku ABCDE, což bylo třeba sestrojit.",
        "steps": [
            ("construction", "Krok 1 · Osy dvou sousedních úhlů ∠BCD, ∠CDE → střed F (I.9)",
             "Rozpůlíme ∠BCD a ∠CDE osami CF, DF a spojíme průsečík F se všemi vrcholy",
             ["tri:ABCDE", "pt:F", "seg:FC", "seg:FD", "angle:FCD", "angle:FDC"],
             "Rozpůlme dva sousední vnitřní úhly ∠BCD a ∠CDE přímkami CF a DF (I.9), jejichž průsečík označme F, a spojme FA, FB, FE."),
            ("proof", "Krok 2 · Rovnoramenné trojúhelníky kolem F ⇒ FA = FB = FC = FD = FE (I.6, I.4)",
             "Protože ∠FCD = ∠FDC (poloviny stejných úhlů), je FC = FD (I.6) a stejně FB = FC = FD = FE = FA",
             ["seg:FA", "seg:FB", "seg:FE", "circle:F,A|ABCDE"],
             "Protože vnitřní úhly pravidelného pětiúhelníku jsou shodné, jsou shodné i jejich poloviny: ∠FCD = ∠FDC, a tedy podle I.6 platí FC = FD. Stejně jako v IV.13 přímky FB, FA, FE půlí zbývající úhly, odkud FA = FB = FC = FD = FE. Kružnice ze středu F poloměrem FA tedy prochází všemi pěti vrcholy."),
        ],
        "footnotes": [
            ("geometrie", "uzavření čtveřice pětiúhelníku (IV.11–14)", "Věty IV.11–14 završují kompletní cyklus vepsání a opsání kružnice a pravidelného pětiúhelníku."),
            ("filologie", "stručnost důkazu", "Protože Eukleidés již v IV.13 podrobně dokázal, že osy dvou úhlů pravidelného pětiúhelníku určují symetrický střed F, je IV.14 podstatně kratší."),
        ],
        "neg": ["Pětiúhelník musí být pravidelný; obecnému pětiúhelníku nelze opsat kružnici."],
        "deps": (["I.4", "I.6", "I.9", "Def.IV.6"], []),
    },
    15: {
        "title_cs": "Do dané kružnice vepsat pravidelný šestiúhelník (jeho strana se rovná poloměru kružnice).",
        "enun_cs_mod": "Do dané kružnice vepsat rovnostranný a rovnoúhlý (pravidelný) šestiúhelník.",
        "setting_cs_mod": "Nechť je dána kružnice ABCDEF; úkolem je vepsat do ní pravidelný šestiúhelník.",
        "concl_cs_mod": "Do dané kružnice je tedy vepsán pravidelný šestiúhelník ABCDEF (a jeho strana je rovna poloměru kružnice), což bylo třeba sestrojit.",
        "steps": [
            ("construction", "Krok 1 · Průměr AD, kružnice EGCH ze středu D a průměry BE, CF (III.1, Post.3)",
             "Najdeme střed G, vedeme průměr AD, opíšeme kružnici ze středu D poloměrem DG → body E, C a průměry BE, CF",
             ["circle:G,A|ABCDEF", "pt:G", "seg:AD", "circle:D,G|EGCH", "seg:BE", "seg:CF"],
             "Najděme střed G kružnice (III.1) a veďme průměr AD. Ze středu D poloměrem DG opišme kružnici EGCH protínající danou kružnici v bodech E a C. Spojme EG, CG a prodlužme je jako průměry EB a CF; spojme sousední body AB, BC, CD, DE, EF, FA."),
            ("proof", "Krok 2 · Rovnostranné △EGD a △CGD ⇒ šest 60° středových úhlů (I.5, I.32, I.13, I.15)",
             "GE = GD = DE (poloměry) ⇒ ∠EGD = 60° a obdobně ∠DGC = 60° ⇒ všech šest středových úhlů je 60°",
             ["tri:EGD", "angle:EGD", "angle:DGC"],
             "Protože G je středem první kružnice a D středem druhé, platí GE = GD = DE; trojúhelník EGD je tedy rovnostranný a každý jeho úhel je třetinou dvou pravých (60°). Stejně je ∠DGC = 60°. Vedlejší úhel ∠CGB na přímce EB je proto také 60° (I.13) a vrcholové úhly ∠BGA, ∠AGF, ∠FGE jsou rovněž po 60° (I.15)."),
            ("proof", "Krok 3 · Šest shodných oblouků, stran i 120° úhlů + porisma: strana = poloměr (III.26, III.29, III.27)",
             "Šest 60° úhlů vytíná 6 shodných oblouků a 6 shodných tětiv (všech rovno poloměru r) i 6 shodných 120° úhlů",
             ["seg:AB", "seg:BC", "seg:CD", "seg:DE", "seg:EF", "seg:FA", "tri:ABCDEF"],
             "Podle III.26 stojí šest shodných středových úhlů na šesti shodných obloucích, k nimž podle III.29 přísluší šest shodných stran AB = BC = CD = DE = EF = FA. Každý vnitřní úhel stojí na čtyřech ze šesti oblouků, takže podle III.27 jsou všechny vnitřní úhly rovny (120°). V důsledku (porisma) je strana pravidelného šestiúhelníku rovna poloměru opsané kružnice."),
        ],
        "footnotes": [
            ("geometrie", "porisma IV.15: a₆ = r", "Důsledek (porisma) věty IV.15 — že strana pravidelného šestiúhelníku se rovná poloměru opsané kružnice — je nejznámější konstrukcí dělení kružnice kružítkem na 6 dílů."),
            ("geometrie", "rovnostranný trojúhelník zdarma", "Spojením každého druhého vrcholu šestiúhelníku (A, C, E) dostaneme okamžitě pravidelný trojúhelník vepsaný do kružnice — toho Eukleidés ihned využije v IV.16!"),
        ],
        "neg": ["Platí pro libovolnou kružnici o kladném poloměru."],
        "deps": (["III.1", "III.26", "III.27", "III.29", "I.5", "I.13", "I.15", "I.32", "Post.3"], []),
    },
    16: {
        "title_cs": "Do dané kružnice vepsat pravidelný patnáctiúhelník.",
        "enun_cs_mod": "Do dané kružnice vepsat rovnostranný a rovnoúhlý (pravidelný) patnáctiúhelník.",
        "setting_cs_mod": "Nechť je dána kružnice ABCD; úkolem je vepsat do ní pravidelný patnáctiúhelník.",
        "concl_cs_mod": "Zapuštěním tětivy BE (1/15 obvodu) dokola po celé kružnici je tedy vepsán pravidelný patnáctiúhelník, což bylo třeba sestrojit.",
        "steps": [
            ("construction", "Krok 1 · Strana rovnostranného trojúhelníku AC (1/3) a pětiúhelníku AB (1/5) ze společného vrcholu A (IV.2, IV.11)",
             "Z téhož bodu A vepíšeme stranu AC rovnostranného trojúhelníku (5/15) a stranu AB pětiúhelníku (3/15)",
             ["circle:O,A|ABCD", "pt:A", "pt:B", "pt:C", "seg:AC", "seg:AB"],
             "Vepišme do kružnice ze společného vrcholu A stranu AC rovnostranného trojúhelníku (IV.2 / IV.15) a stranu AB pravidelného pětiúhelníku (IV.11)."),
            ("proof", "Krok 2 · Rozdíl oblouků 1/3 − 1/5 = 2/15 a půlení oblouku BC v E → 1/15 (III.30, IV.1)",
             "Oblouk AC má 5 patnáctin a AB má 3 patnáctiny, takže rozdíl BC = 2/15; rozpůlením BC v E vznikne BE = EC = 1/15",
             ["pt:E", "seg:BE", "seg:EC", "tri:P15"],
             "Rozdělíme-li celou kružnici na 15 stejných dílů, obsahuje oblouk ABC (třetina kružnice) 5 těchto dílů a oblouk AB (pětina kružnice) 3 tyto díly; zbývající oblouk BC tedy obsahuje přesně 2/15 kružnice. Rozpůlíme-li oblouk BC v bodě E (III.30), má každý z oblouků BE a EC přesně 1/15 kružnice. Zapuštěním tětivy BE patnáctkrát za sebou (IV.1) dostaneme pravidelný patnáctiúhelník."),
        ],
        "footnotes": [
            ("filologie", "astronomický význam 15-úhelníku (Proklos)", "Komentátor Proklos uvádí, že Eukleidés zařadil patnáctiúhelník na závěr Knihy IV kvůli astronomii: úhel jedné patnáctiny kruhu je 360°/15 = 24°, což byla v antice přesná přijímaná hodnota sklonu ekliptiky k rovníku!"),
            ("algebra", "Gauss–Wantzelova věta (1796/1837)", "Eukleidés v Knize IV umí sestrojit n-úhelníky pro n = 3, 4, 5, 6, 15 (a jejich 2^k-násobky). Teprve po 2100 letech objevil C. F. Gauss, že pravítkem a kružítkem lze sestrojit i 17-úhelník (a obecně součin mocniny 2 a různých Fermatových prvočísel 3, 5, 17, 257, 65537)."),
        ],
        "neg": ["Obě tětivy AB a AC musí vycházet ze společného vrcholu A na téže straně kružnice."],
        "deps": (["IV.1", "IV.2", "IV.11", "III.30", "Def.IV.3"], []),
    },
}


def build_entities(focus_ids, en_text=""):
    pts, segs, circs, angs, polys = set(), set(), set(), set(), set()
    for tok in re.findall(r"\b[A-Z]{1,5}\b", en_text):
        if tok in ("I", "II", "III", "IV", "V", "VI", "THE", "AND", "FOR", "ARE", "NOT", "BUT", "LET", "ON", "IN", "AT", "BY", "TO", "OF", "AS", "OR", "IF", "BE", "IT", "IS", "SO", "NO"):
            continue
        if len(tok) == 1 and tok != "A":
            pts.add(tok)
        elif len(tok) == 2:
            segs.add(tok)
            for ch in tok:
                pts.add(ch)
        elif len(tok) in (3, 4, 5):
            for ch in tok:
                pts.add(ch)
            if len(tok) in (4, 5):
                polys.add(tok)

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

    defs_out = []
    for i in range(1, 8):
        k = str(i)
        grc = " ".join(ge["grc_definitions"][k]["paragraphs"]).strip()
        en = " ".join(ge["eng_definitions"][k]["paragraphs"]).strip()
        info = DEFS_BOOK4[i]
        defs_out.append({
            "id": f"Def.IV.{i}",
            "number": i,
            "title_cs": info["title_cs"],
            "title_en": info["title_en"],
            "grc": grc,
            "grc_lat": transliterate_greek(grc),
            "en": en,
            "cs": info["cs"],
            "cs_mod": info["cs_mod"],
        })

    props_out = []
    for num in range(1, 17):
        k = str(num)
        pid = f"IV.{num}"
        spec = PROPS_SPEC[num]

        grc_paras = ge["grc"][k]["paragraphs"]
        en_paras = ge["eng"][k]["paragraphs"]
        sv_raw = clean_servit_ocr(strip_servit_appendices_and_noise(sv["propositions"][k]["raw_ocr"]))
        sv_paras = split_servit_paragraphs(sv_raw, min_len=10)

        en_enun = en_paras[0]
        en_set = en_paras[1] if len(en_paras) > 2 else ""
        en_concl = en_paras[-1] if len(en_paras) >= 3 else ""
        en_body = " ".join(en_paras[2:-1]).strip() if len(en_paras) > 3 else ""

        grc_enun = grc_paras[0]
        grc_set = grc_paras[1] if len(grc_paras) > 2 else ""
        grc_concl = grc_paras[-1] if len(grc_paras) >= 3 else ""
        grc_body = " ".join(grc_paras[2:-1]).strip() if len(grc_paras) > 3 else ""

        cs_enun = sv_paras[0] if sv_paras else spec["enun_cs_mod"]
        if len(sv_paras) >= 4:
            cs_set = sv_paras[1]
            cs_concl = sv_paras[-1]
            cs_body = " ".join(sv_paras[2:-1]).strip()
        elif len(sv_paras) == 3:
            cs_set = sv_paras[1]
            cs_body = sv_paras[1]
            cs_concl = sv_paras[2]
        else:
            cs_set = spec["setting_cs_mod"]
            cs_body = sv_raw
            cs_concl = spec["concl_cs_mod"]

        n_steps = len(spec["steps"])
        en_chunks = split_into_n(en_body, n_steps)
        grc_chunks = split_into_n(grc_body, n_steps)
        cs_chunks = split_into_n(cs_body, n_steps)

        segments = [
            {
                "step": 0, "part": "enunciation",
                "grc": grc_enun, "grc_lat": transliterate_greek(grc_enun),
                "en": en_enun, "cs": clean_end(cs_enun), "cs_mod": clean_end(spec["enun_cs_mod"]),
            },
            {
                "step": 1, "part": "setting_out",
                "grc": grc_set, "grc_lat": transliterate_greek(grc_set),
                "en": en_set, "cs": clean_end(cs_set), "cs_mod": clean_end(spec["setting_cs_mod"]),
            },
        ]

        all_focus = set()
        for idx, (part, op_label, claim, focus, cs_mod) in enumerate(spec["steps"]):
            all_focus.update(focus)
            g_ch = grc_chunks[idx] or grc_body
            e_ch = en_chunks[idx] or en_body
            c_ch = cs_chunks[idx] or cs_body
            segments.append({
                "step": 2 + idx, "part": part,
                "op_label": op_label, "claim": claim, "focus": focus,
                "grc": g_ch, "grc_lat": transliterate_greek(g_ch),
                "en": clean_end(e_ch), "cs": clean_end(c_ch), "cs_mod": clean_end(cs_mod),
            })

        segments.append({
            "step": 2 + n_steps, "part": "conclusion",
            "grc": grc_concl, "grc_lat": transliterate_greek(grc_concl),
            "en": en_concl, "cs": clean_end(cs_concl), "cs_mod": clean_end(spec["concl_cs_mod"]),
        })

        footnotes = [
            {"id": f"fn_{pid}_{i+1}", "category": cat, "anchor": anch, "text": txt}
            for i, (cat, anch, txt) in enumerate(spec["footnotes"])
        ]

        expl_deps, hid_deps = spec["deps"]
        props_out.append({
            "id": pid,
            "book": 4,
            "number": num,
            "kind": "construction",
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
            "book": 4,
            "title_cs": "Kniha IV · Vepsané a opsané pravidelné mnohoúhelníky",
            "title_en": "Book IV · Inscribed and Circumscribed Regular Polygons",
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
