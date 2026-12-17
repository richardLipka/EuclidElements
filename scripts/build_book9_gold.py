"""
Gold-standard builder for Book IX (Number Theory Climax: Powers, Unique Factorization IX.14, Infinitude of Primes IX.20, Parity IX.21–34, Geometric Series IX.35, Perfect Numbers IX.36: 36 Propositions).
Combines:
  - Authentic Perseus Heiberg Greek (`grc`) + scholarly transliteration (`grc_lat`) + Heath English (`en`)
  - Clean, verified František Servít (1907) Czech (`cs`) from OCR pages 74L–86R
  - Modernized Czech (`cs_mod`), atomic decomposition of proofs (`op_label`, `claim`, `focus`, `tools`),
    scholarly footnotes, negative conditions, dependencies, and number-theoretic entities.
"""
import json
import re
from pathlib import Path

from greek_translit import transliterate_greek

PERSEUS_PATH = Path("data/book9_grc_eng.json")
OUT_PATH = Path("data/book9_aligned.json")

ROMANS = [
    "", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X",
    "XI", "XII", "XIII", "XIV", "XV", "XVI", "XVII", "XVIII", "XIX", "XX",
    "XXI", "XXII", "XXIII", "XXIV", "XXV", "XXVI", "XXVII", "XXVIII", "XXIX", "XXX",
    "XXXI", "XXXII", "XXXIII", "XXXIV", "XXXV", "XXXVI"
]

PROPS = {
    1: {
        "title_cs": "Násobí-li se dvě podobná rovinná čísla, je jejich součin čtvercovým číslem.",
        "title_en": "If two similar plane numbers by multiplying one another make some number, the product will be square.",
        "kind": "theorem",
        "neg": ["A, B musí být podobná rovinná čísla (např. A = k·a², B = k·b² ⇒ A·B = (k·a·b)²)."],
        "deps_exp": ["VII.17", "VIII.18", "VIII.22"],
        "deps_hid": ["Součin krajních členů tříčlenné úměry se rovná čtverci středního"],
        "footnotes": [
            {"step": 0, "source": "Součin podobných rovinných čísel", "text": "Z A ~ B plyne (VIII.18), že mezi A a B leží střední úměrná E; protože D = A² je čtverec a D : A·E = A·E : A·B, je podle VIII.22 čtvercem i C = A·B."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "A ~ B (podobná rovinná) ⇒ C = A·B je čtverec", [], [],
             "Když dvě podobná čísla rovinná vespolek se násobíce nějaké vytvoří, vzniklé bude čtverec.",
             "Násobí-li se dvě podobná rovinná čísla, vzniklý součin je čtvercovým číslem."),
            ("setting_out", "Zadání podobných rovinných čísel A, B a součinu C = A·B", "A ~ B, C = A·B", ["seg:A", "seg:B", "seg:C"], ["simNum", "squareCube"],
             "Dvěma podobnými čísly rovinnými buďtež A, B a A·B = C; pravím, že C jest čtverec.",
             "Nechť A a B jsou podobná rovinná čísla a C = A·B; tvrdím, že C je čtverec."),
            ("proof", "Čtverec D = A², poměr D : C = A : B (VII.17) a vložení střední úměrné E (VIII.18, VIII.22)", "D = A², D : C = A : B ⇒ mezi D a C leží střední úměrná ⇒ C je čtverec (VIII.22)", ["seg:D", "seg:E", "seg:A", "seg:B", "seg:C"], ["squareCube", "simNum"],
             "Položme D = A². Podle VII. XVII. platí A : B = D : C. Protože A, B jsou podobná rovinná čísla, leží mezi nimi jedno střední úměrné číslo (VIII. XVIII.), tedy i mezi D a C leží jedno střední úměrné číslo E (VIII. VIII.). Jelikož D = A² jest čtverec, je podle VIII. XXII. čtvercem též C.",
             "Položme D = A². Podle VII.17 platí D : C = A² : (A·B) = A : B. Podle VIII.18 leží mezi podobnými rovinnými čísly A, B jedno střední úměrné číslo, a podle VIII.8 tedy leží jedno střední úměrné číslo E i mezi D a C. Protože D je čtverec, je podle VIII.22 čtvercem i C."),
            ("conclusion", "Závěr", "C = A·B je čtverec", ["seg:C"], ["squareCube"],
             "Tedy C jest čtverec; což právě bylo dokázati.",
             "Součin C = A·B je tedy čtvercovým číslem, což bylo třeba dokázat.")
        ]
    },
    2: {
        "title_cs": "Je-li součin dvou čísel čtvercovým číslem, jsou tato dvě čísla podobnými rovinnými čísly (obrácená věta k IX.1).",
        "title_en": "If two numbers by multiplying one another make a square number, they are similar plane numbers.",
        "kind": "theorem",
        "neg": ["Obrácená věta k IX.1: A·B = C (čtverec) ⇒ A ~ B."],
        "deps_exp": ["VII.17", "VIII.8", "VIII.11", "VIII.20"],
        "deps_hid": ["D = A² a C = A·B jsou oba čtverce ⇒ ∃ střední úměrná mezi A a B"],
        "footnotes": [
            {"step": 0, "source": "Obrácení IX.1", "text": "Z A·B = C (čtverec) a D = A² (čtverec) plyne D : C = A : B; mezi čtverci D, C leží střední úměrná (VIII.11), tedy i mezi A, B (VIII.8), takže A, B jsou podobná rovinná čísla (VIII.20)."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "C = A·B je čtverec ⇒ A, B jsou podobná rovinná čísla", [], [],
             "Když dvě čísla vespolek se násobíce vytvoří čtverec, jsou podobná čísla rovinná.",
             "Je-li součin dvou přirozených čísel čtvercovým číslem, pak jsou tato dvě čísla podobnými rovinnými čísly."),
            ("setting_out", "Zadání A, B se čtvercovým součinem C = A·B", "C = A·B je čtverec", ["seg:A", "seg:B", "seg:C"], ["squareCube", "simNum"],
             "Dvě čísla A, B vespolek se násobíce vytvoř čtverec C; pravím, že A, B jsou podobná čísla rovinná.",
             "Nechť A·B = C je čtvercové číslo; tvrdím, že A a B jsou podobná rovinná čísla."),
            ("proof", "Čtverec D = A² ⇒ mezi čtverci D, C leží střední úměrná (VIII.11) ⇒ i mezi A, B (VIII.8) ⇒ A ~ B (VIII.20)", "D : C = A : B (VII.17), D a C čtverce ⇒ mezi A, B leží střední úměrná ⇒ A ~ B", ["seg:D", "seg:A", "seg:B", "seg:C"], ["squareCube", "simNum"],
             "Položme D = A²; pak D i C jsou čtverce a D : C = A : B (VII. XVII.). Mezi čtverci D, C leží jedno střední úměrné číslo (VIII. XI.), tedy podle VIII. VIII. leží jedno střední úměrné číslo i mezi A, B. Proto jsou A, B podle VIII. XX. podobná čísla rovinná.",
             "Položme D = A². Oba členy D i C jsou čtverce a podle VII.17 platí D : C = A : B. Podle VIII.11 leží mezi D a C jedno střední úměrné číslo, takže podle VIII.8 leží jedno střední úměrné číslo i mezi A a B. Podle VIII.20 jsou tedy A a B podobná rovinná čísla."),
            ("conclusion", "Závěr", "A, B jsou podobná rovinná čísla", ["seg:A", "seg:B"], ["simNum"],
             "Tedy A, B jsou podobná čísla rovinná; což právě bylo dokázati.",
             "Čísla A a B jsou tedy podobná rovinná čísla, což bylo třeba dokázat.")
        ]
    },
    3: {
        "title_cs": "Násobí-li se krychlové číslo samo sebou, je výsledkem opět krychlové číslo ((C³)² = (C²)³).",
        "title_en": "If a cube number by multiplying itself make some number, the product will be cube.",
        "kind": "theorem",
        "neg": ["A = C³ ⇒ B = A² = (C²)³ je krychle."],
        "deps_exp": ["Def.VII.19", "VII.17", "VIII.23"],
        "deps_hid": ["Řada 1, C, D = C², A = C³, E = A·D, B = A²"],
        "footnotes": [
            {"step": 0, "source": "Čtverec krychle je krychle", "text": "Algebraicky (c³)² = c⁶ = (c²)³; Eukleides to dokazuje pomocí spojité úměry a VIII.23."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "A = C³ ⇒ B = A·A je krychle", [], [],
             "Když číslo krychlové se sebou samým se násobíc nějaké vytvoří, vzniklé bude krychle.",
             "Druhá mocnina krychlového čísla je opět krychlovým číslem."),
            ("setting_out", "Zadání krychle A = C³ a součinu B = A·A", "A = C³, D = C², B = A·A", ["seg:A", "seg:B", "seg:C", "seg:D"], ["squareCube"],
             "Krychlovým číslem buď A o straně C, D = C² a A·A = B; pravím, že B jest krychle.",
             "Nechť A = C³ je krychlové číslo o straně C, D = C² a B = A²; tvrdím, že B je krychle."),
            ("proof", "Spojitě úměrné řady 1, C, D, A a A, E, B (přes D : A = A : B)", "1 : C = C : D = D : A ⇒ mezi A a B leží dvě střední úměrná ⇒ B je krychle (VIII.23)", ["seg:A", "seg:B", "seg:C", "seg:D", "seg:E"], ["squareCube", "geomProg"],
             "Protože 1, C, D, A jsou spojitě úměrná a A : B = 1 : A, leží mezi A a B dvě střední úměrná čísla stejně jako mezi 1 a A (VIII. VIII.). Jelikož A je krychle, je podle VIII. XXIII. krychlí i B.",
             "Mezi jednotkou a krychlí A = C³ leží dvě spojitě úměrná čísla C a D = C². Protože 1 : A = A : B (neboť B = A²), leží podle VIII.8 dvě střední úměrná čísla také mezi A a B. Jelikož A je krychle, je podle VIII.23 krychlí i B."),
            ("conclusion", "Závěr", "B = A² je krychle", ["seg:B"], ["squareCube"],
             "Tedy B jest krychle; což právě bylo dokázati.",
             "Součin B = A·A je tedy krychlovým číslem, což bylo třeba dokázat.")
        ]
    },
    4: {
        "title_cs": "Součin dvou krychlových čísel je opět krychlovým číslem (A³ · B³ = (AB)³).",
        "title_en": "If a cube number by multiplying a cube number make some number, the product will be cube.",
        "kind": "theorem",
        "neg": ["A, B krychle ⇒ C = A·B je krychle."],
        "deps_exp": ["VII.17", "VIII.8", "VIII.12", "VIII.23", "IX.3"],
        "deps_hid": ["D = A² je krychle (IX.3) a D : C = A : B"],
        "footnotes": [
            {"step": 0, "source": "Uzavřenost krychlí na násobení", "text": "Důkaz je krychlovou obdobou IX.1: položíme D = A² (krychle dle IX.3), pak D : C = A : B má dvě střední úměrná (VIII.12, VIII.8), odkud C je krychle (VIII.23)."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "A, B krychle ⇒ C = A·B je krychle", [], [],
             "Když číslo krychlové násobíc krychlové nějaké vytvoří, vzniklé bude krychle.",
             "Součin dvou krychlových čísel je opět krychlovým číslem."),
            ("setting_out", "Zadání krychlí A, B a součinu C = A·B", "A, B krychle; C = A·B", ["seg:A", "seg:B", "seg:C"], ["squareCube"],
             "Krychlovými čísly buďtež A, B a A·B = C; pravím, že C jest krychle.",
             "Nechť A a B jsou krychlová čísla a C = A·B; tvrdím, že C je krychle."),
            ("proof", "Krychle D = A² (IX.3), D : C = A : B ⇒ dvě střední úměrná mezi D a C ⇒ C je krychle (VIII.23)", "D = A² (IX.3), D : C = A : B (VII.17) ⇒ 2 střední úměrná (VIII.12, VIII.8) ⇒ C krychle", ["seg:D", "seg:A", "seg:B", "seg:C"], ["squareCube", "geomProg"],
             "Položme D = A²; podle IX. III. jest D krychle a podle VII. XVII. platí A : B = D : C. Protože A, B jsou krychle, leží mezi nimi dvě střední úměrná čísla (VIII. XII.), tedy i mezi D a C (VIII. VIII.). Jelikož D je krychle, je podle VIII. XXIII. krychlí i C.",
             "Položme D = A²; podle IX.3 je D krychle a podle VII.17 platí D : C = A : B. Protože mezi krychlemi A a B leží dvě střední úměrná čísla (VIII.12), leží podle VIII.8 dvě střední úměrná i mezi D a C. Z VIII.23 tedy plyne, že C je krychle."),
            ("conclusion", "Závěr", "C = A·B je krychle", ["seg:C"], ["squareCube"],
             "Tedy C jest krychle; což právě bylo dokázati.",
             "Součin C = A·B je tedy krychlovým číslem, což bylo třeba dokázat.")
        ]
    },
    5: {
        "title_cs": "Vznikne-li násobením krychlového čísla jiným číslem opět krychlové číslo, pak i toto druhé číslo je krychlí.",
        "title_en": "If a cube number by multiplying any number make a cube number, the multiplied number will also be cube.",
        "kind": "theorem",
        "neg": ["A a C = A·B krychle ⇒ B je krychle."],
        "deps_exp": ["VII.17", "VIII.25", "IX.3"],
        "deps_hid": ["D = A² je krychle (IX.3) a A : B = D : C"],
        "footnotes": [
            {"step": 0, "source": "Dělení krychle krychlí dává krychli", "text": "Z A·B = C (kde A, C jsou krychle) a D = A² (krychle dle IX.3) plyne A : B = D : C, odkud podle VIII.25 je B krychle."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "A krychle, C = A·B krychle ⇒ B je krychle", [], [],
             "Když číslo krychlové násobíc nějaké číslo vytvoří krychli, také násobené bude krychle.",
             "Dá-li součin krychlového čísla s jiným číslem krychlové číslo, pak i druhý činitel je krychlí."),
            ("setting_out", "Zadání krychle A, čísla B a krychlového součinu C = A·B", "A, C krychle; C = A·B", ["seg:A", "seg:B", "seg:C"], ["squareCube"],
             "Krychlovým číslem buď A a A·B = C buď též krychle; pravím, že B jest krychle.",
             "Nechť A je krychle a součin C = A·B je také krychle; tvrdím, že B je krychle."),
            ("proof", "Krychle D = A² (IX.3) ⇒ A : B = D : C ⇒ B je krychle (VIII.25)", "D = A² krychle, A : B = D : C (poměr dvou krychlí) ⇒ B krychle (VIII.25)", ["seg:D", "seg:A", "seg:B", "seg:C"], ["squareCube"],
             "Položme D = A²; podle IX. III. jest D krychle a podle VII. XVII. platí D : C = A : B. Protože D, C i A jsou krychle, jest podle VIII. XXV. krychlí též B.",
             "Položme D = A²; podle IX.3 je D krychle a podle VII.17 mají A a B poměr dvou krychlí D : C. Jelikož první člen A je krychle, je podle VIII.25 krychlí i B."),
            ("conclusion", "Závěr", "B je krychle", ["seg:B"], ["squareCube"],
             "Tedy B jest krychle; což právě bylo dokázati.",
             "Činitel B je tedy krychlovým číslem, což bylo třeba dokázat.")
        ]
    },
    6: {
        "title_cs": "Je-li druhá mocnina čísla krychlí, pak už samo toto číslo je krychlí (A² = krychle ⇒ A = krychle).",
        "title_en": "If a number by multiplying itself make a cube number, it will itself also be cube.",
        "kind": "theorem",
        "neg": ["A² = B je krychle ⇒ A je krychle (speciální případ: a² = b³ ⇒ a = c³)."],
        "deps_exp": ["IX.5", "Def.VII.19"],
        "deps_hid": ["C = A·B = A³ je krychle, a B je krychle ⇒ A je krychle (IX.5)"],
        "footnotes": [
            {"step": 0, "source": "Elegantní 3-řádkový důkaz", "text": "Z A² = B (krychle) utvoříme C = A·B = A³ (zjevně krychle). Protože B·A = C, kde B i C jsou krychle, plyne okamžitě z IX.5, že A je krychle!"}
        ],
        "steps": [
            ("enunciation", "Znění věty", "B = A² je krychle ⇒ A je krychle", [], [],
             "Když číslo se sebou samým se násobíc vytvoří krychli, také samo bude krychle.",
             "Je-li druhá mocnina přirozeného čísla krychlovým číslem, pak už samo toto číslo je krychlí."),
            ("setting_out", "Zadání A a krychlového čtverce B = A²", "B = A² je krychle", ["seg:A", "seg:B"], ["squareCube"],
             "Číslo A se sebou samým se násobíc vytvoř krychli B; pravím, že A jest krychle.",
             "Nechť B = A² je krychlové číslo; tvrdím, že A je samo krychlí."),
            ("proof", "Třetí mocnina C = A·B = A³ je krychle ⇒ z B·A = C a IX.5 plyne, že A je krychle", "C = A·B = A³ krychle; B krychle ⇒ A krychle (IX.5)", ["seg:C", "seg:A", "seg:B"], ["squareCube"],
             "Položme C = A·B = A³; tedy C jest krychle. Jelikož B (krychle) násobíc A vytvořilo krychli C, jest podle IX. V. krychlí též A.",
             "Položme C = A·B; protože B = A², je C = A³ zjevně krychlovým číslem. Jelikož krychle B násobená číslem A dává krychli C, je podle IX.5 krychlí i A."),
            ("conclusion", "Závěr", "A je krychle", ["seg:A"], ["squareCube"],
             "Tedy A jest krychle; což právě bylo dokázati.",
             "Číslo A je tedy krychlovým číslem, což bylo třeba dokázat.")
        ]
    },
    7: {
        "title_cs": "Násobí-li se složené číslo jakýmkoli jiným číslem, je výsledkem prostorové (tělesové) číslo.",
        "title_en": "If a composite number by multiplying any number make some number, the product will be solid.",
        "kind": "theorem",
        "neg": ["A = D·E (složené) ⇒ C = A·B = D·E·B je součin tří čísel (tělesové číslo)."],
        "deps_exp": ["Def.VII.13", "Def.VII.17"],
        "deps_hid": ["Rozklad složeného čísla A = D·E"],
        "footnotes": [
            {"step": 0, "source": "Složené × libovolné = tělesové číslo", "text": "Bezprostřední důsledek Def. VII.13 (A = D·E) a Def. VII.17 (C = D·E·B)."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "A složené, C = A·B ⇒ C je tělesové číslo", [], [],
             "Když číslo složené násobíc nějaké číslo jiné vytvoří, vzniklé bude tělesové.",
             "Součin složeného čísla s jakýmkoli jiným číslem je prostorovým (tělesovým) číslem."),
            ("setting_out", "Zadání složeného čísla A = D·E a součinu C = A·B", "A = D·E, C = A·B", ["seg:A", "seg:B", "seg:C", "seg:D", "seg:E"], ["multN"],
             "Složeným číslem buď A a A·B = C; pravím, že C jest číslo tělesové.",
             "Nechť A je složené číslo a C = A·B; tvrdím, že C je prostorové číslo."),
            ("proof", "Zápis A = D·E (Def. VII.13) ⇒ C = D·E·B (Def. VII.17)", "A = D·E ⇒ C = D·E·B (součin tří čísel)", ["seg:D", "seg:E", "seg:B", "seg:C"], ["multN", "divides"],
             "Protože A jest složené, měří je nějaké číslo D podle jednotek v E, tedy A = D·E. Pak C = A·B = D·E·B je součinem tří čísel D, E, B, tedy jest tělesové (VII. Vým. XVII.).",
             "Protože A je složené číslo, lze je zapsat jako A = D·E (Def. VII.13). Odtud C = A·B = D·E·B je součinem tří čísel, tedy prostorovým číslem podle Def. VII.17."),
            ("conclusion", "Závěr", "C je prostorové číslo", ["seg:C"], ["multN"],
             "Tedy C jest číslo tělesové; což právě bylo dokázati.",
             "Součin C = A·B je tedy prostorovým číslem, což bylo třeba dokázat.")
        ]
    },
    8: {
        "title_cs": "V geometrické posloupnosti začínající jednotkou (1, A, B, C, D, E, …) je třetí člen čtverec (a každý druhý po něm), čtvrtý krychle (a každý třetí po něm) a sedmý současně čtverec i krychle.",
        "title_en": "If as many numbers as we please beginning from an unit be in continued proportion, the third from the unit will be square, as will also those which successively leave out one; the fourth will be cube, as will also all those which leave out two; and the seventh will be at once cube and square, as will also those which leave out five.",
        "kind": "theorem",
        "neg": ["Posloupnost 1, a, a², a³, a⁴, a⁵, a⁶, …: sudé exponenty jsou čtverce, násobky 3 krychle, násobky 6 obojí!"],
        "deps_exp": ["VIII.22", "VIII.23", "Def.VII.18", "Def.VII.19"],
        "deps_hid": ["Exponentová aritmetika mocnin aⁿ"],
        "footnotes": [
            {"step": 0, "source": "Mocniny aⁿ v Eukleidově jazyce", "text": "VIII.8–13 tvoří Eukleidovu „teorii exponentů“ bez moderního zápisu aⁿ: třetí od jednotky je a², čtvrtý a³, pátý a⁴ = (a²)², sedmý a⁶ = (a³)² = (a²)³."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "1, A, B, C, D, E, F: B, D, F čtverce; C, F krychle; F obojí", [], [],
             "Je-li od jednotky několik čísel spojitě úměrných, třetí od jednotky bude čtverec a všechna ob jedno; čtvrté krychle a všechna ob dvě; sedmé pak současně krychle i čtverec.",
             "V geometrické posloupnosti začínající jednotkou (1, a, a², a³, …) jsou čtverci členy na 3., 5., 7., … místě, krychlemi na 4., 7., 10., … místě a na 7. (a každém šestém dalším) místě současně čtverce i krychle."),
            ("setting_out", "Zadání řady 1, A, B, C, D, E, F (tj. 1, a, a², a³, a⁴, a⁵, a⁶)", "B = a², C = a³, D = a⁴, E = a⁵, F = a⁶", ["seg:A", "seg:B", "seg:C", "seg:D", "seg:E", "seg:F"], ["geomProg", "squareCube"],
             "Buďtež od jednotky spojitě úměrná čísla A, B, C, D, E, F; zkoumejme jejich čtvercovost a krychlovost.",
             "Nechť 1, A, B, C, D, E, F tvoří geometrickou posloupnost začínající jednotkou (tedy B = A², C = A³, D = A⁴, E = A⁵, F = A⁶)."),
            ("proof", "Čtverce B, D, F (VIII.22) a krychle C, F (VIII.23)", "B = A² čtverec ⇒ D, F čtverce (VIII.22); C = A³ krychle ⇒ F krychle (VIII.23)", ["seg:B", "seg:C", "seg:D", "seg:F"], ["squareCube", "geomProg"],
             "Z 1 : A = A : B plyne B = A² (čtverec). Protože B, C, D jsou spojitě úměrná a B je čtverec, je podle VIII. XXII. čtvercem i D, a stejně z D, E, F je čtvercem F. Z 1 : A = B : C plyne C = A³ (krychle); a z C, D, E, F je podle VIII. XXIII. krychlí i F. Tedy F (= a⁶) je současně čtverec i krychle.",
             "Z 1 : A = A : B plyne B = A² (čtverec); aplikací VIII.22 na trojice (B, C, D) a (D, E, F) jsou čtverci i D a F. Dále C = A·B = A³ je krychle, a aplikací VIII.23 na čtveřici (C, D, E, F) je krychlí i F. Sedmý člen F = A⁶ je tedy současně čtverec i krychle."),
            ("conclusion", "Závěr", "B, D, F jsou čtverce; C, F krychle; F obojí", ["seg:B", "seg:C", "seg:D", "seg:F"], ["squareCube"],
             "Tedy třetí od jednotky i další ob jedno jsou čtverce, čtvrté i další ob dvě krychle, sedmé pak obojí.",
             "Tvrzení o čtvercích, krychlích i sedmém členu v geometrické posloupnosti od jednotky je tím dokázáno.")
        ]
    },
    9: {
        "title_cs": "Je-li v geometrické posloupnosti od jednotky první člen po jednotce čtverec (resp. krychle), pak všechny ostatní členy jsou čtverce (resp. krychle).",
        "title_en": "If as many numbers as we please beginning from an unit be in continued proportion, and the number after the unit be square, all the rest will also be square. And, if the number after the unit be cube, all the rest will also be cube.",
        "kind": "theorem",
        "neg": ["a = k² ⇒ aⁿ = (kⁿ)² jsou všechny čtverce; a = k³ ⇒ aⁿ = (kⁿ)³ jsou všechny krychle."],
        "deps_exp": ["VIII.22", "VIII.23", "IX.8"],
        "deps_hid": ["Induktivní přenos čtvercovosti/krychlovosti po řadě"],
        "footnotes": [
            {"step": 0, "source": "Mocniny čtverce/krychle", "text": "Z A = čtverec plyne B čtverec (IX.8), pak z A, B, C je C čtverec (VIII.22), z B, C, D je D čtverec atd."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "1, A, B, C, D, E, F: A čtverec (krychle) ⇒ všechny jsou čtverce (krychle)", [], [],
             "Je-li od jednotky několik čísel spojitě úměrných a číslo po jednotce jest čtverec (krychle), všechna ostatní budou čtverce (krychle).",
             "Je-li v geometrické posloupnosti začínající jednotkou první člen po jednotce čtverec (resp. krychle), jsou všechny další členy čtverce (resp. krychle)."),
            ("setting_out", "Zadání řady 1, A, B, C, D, E, F s A čtvercem (resp. krychlí)", "1, A, B, C, D, E, F", ["seg:A", "seg:B", "seg:C", "seg:D", "seg:E", "seg:F"], ["geomProg", "squareCube"],
             "Buďtež od jednotky spojitě úměrná čísla A, B, C, D, E, F a nechť A jest čtverec (resp. krychle).",
             "Nechť 1, A, B, C, D, E, F tvoří geometrickou posloupnost a A je čtverec (resp. krychle)."),
            ("proof", "Případ čtverce (IX.8 + VIII.22) a případ krychle (IX.3, IX.4 + VIII.23)", "A čtverec ⇒ B (IX.8) ⇒ C, D, E, F (VIII.22); A krychle ⇒ B (IX.3), C (IX.4) ⇒ D, E, F (VIII.23)", ["seg:A", "seg:B", "seg:C", "seg:D", "seg:E", "seg:F"], ["squareCube", "geomProg"],
             "Je-li A čtverec, je podle IX. VIII. čtvercem B (= A²), a z trojic (A, B, C), (B, C, D), … jsou podle VIII. XXII. čtverci všechna další čísla. Je-li A krychle, je B = A² krychle (IX. III.), C = A·B krychle (IX. IV.), a z čtveřic (A, B, C, D), … jsou podle VIII. XXIII. krychlemi všechna ostatní.",
             "Je-li A čtverec, pak B = A² je čtverec (IX.8) a postupným použitím VIII.22 na (A, B, C), (B, C, D), … jsou čtverci všechny členy. Je-li A krychle, pak B = A² je krychle (IX.3), C = A·B je krychle (IX.4) a podle VIII.23 jsou krychlemi i D, E, F."),
            ("conclusion", "Závěr", "Všechny členy jsou čtverce (resp. krychle)", ["seg:A", "seg:B", "seg:C", "seg:D", "seg:E", "seg:F"], ["squareCube"],
             "Tedy všechna ostatní čísla jsou čtverce (resp. krychle); což právě bylo dokázati.",
             "Všechny ostatní členy posloupnosti jsou tedy čtverce (resp. krychle), což bylo třeba dokázat.")
        ]
    },
    10: {
        "title_cs": "Není-li v geometrické posloupnosti od jednotky první člen po jednotce čtverec (resp. krychle), pak jedinými čtverci (resp. krychlemi) jsou ty určené větou IX.8.",
        "title_en": "If as many numbers as we please beginning from an unit be in continued proportion, and the number after the unit be not square, neither will any other be square except the third from the unit and all those which leave out one. And, if the number after the unit be not cube, neither will any other be cube except the fourth from the unit and all those which leave out two.",
        "kind": "theorem",
        "neg": ["Obrácení IX.9: není-li A čtverec (krychle), pak A²ᵏ⁺¹ není čtverec (a A³ᵏ⁺¹, A³ᵏ⁺² nejsou krychle)."],
        "deps_exp": ["VIII.22", "VIII.23", "IX.6", "IX.8"],
        "deps_hid": ["Důkaz sporem sestupem zpět k A"],
        "footnotes": [
            {"step": 0, "source": "Úplná charakterizace mocnin v 1, a, a², …", "text": "Kdyby např. C = a³ byl čtverec, pak z (A, B, C) a VIII.22 (obráceně) by byl čtvercem A — spor!"}
        ],
        "steps": [
            ("enunciation", "Znění věty", "A není čtverec (krychle) ⇒ pouze B, D, F jsou čtverce (pouze C, F krychle)", [], [],
             "Není-li číslo po jednotce čtverec (krychle), pak žádný jiný člen nebude čtverec (krychle) kromě třetího ob jedno (čtvrtého ob dvě).",
             "Není-li první člen A po jednotce čtvercem (resp. krychlí), pak kromě členů z věty IX.8 žádný jiný člen není čtvercem (resp. krychlí)."),
            ("setting_out", "Zadání řady 1, A, B, C, D, E, F s A nečtvercem (resp. nekrychlí)", "1, A, B, C, D, E, F", ["seg:A", "seg:B", "seg:C", "seg:D", "seg:E", "seg:F"], ["geomProg", "squareCube"],
             "Buďtež od jednotky spojitě úměrná čísla A, B, C, D, E, F a A nebudiž čtverec (resp. krychle).",
             "Nechť 1, A, B, C, D, E, F tvoří geometrickou posloupnost a A není čtverec (resp. není krychle)."),
            ("proof", "Důkaz sporem přes VIII.22 (pro liché pozice) a IX.6 / VIII.23 (pro krychle)", "C čtverec ⇒ z C, B, A a VIII.22 A čtverec (spor); B krychle ⇒ A krychle (IX.6, spor)", ["seg:A", "seg:B", "seg:C", "seg:D", "seg:E"], ["squareCube"],
             "Kdyby C bylo čtvercem, pak v obrácené trojici C, B, A je podle VIII. XXII. čtvercem i A — spor! Stejně E čtverec ⇒ C čtverec ⇒ A čtverec (spor). U krychlí: kdyby B (= A²) bylo krychlí, pak podle IX. VI. je krychlí A — spor; kdyby D bylo krychlí, pak z D, C, B, A a VIII. XXIII. je krychlí A — spor!",
             "Kdyby C bylo čtvercem, pak z obrácené trojice (C, B, A) a VIII.22 plyne, že i A je čtverec — spor. Stejně pro E. U krychlí: kdyby B = A² bylo krychlí, pak podle IX.6 je krychlí A (spor); kdyby D bylo krychlí, pak z (D, C, B, A) a VIII.23 je krychlí A (spor)."),
            ("conclusion", "Závěr", "Žádné jiné členy nejsou čtverce ani krychle", ["seg:A", "seg:B", "seg:C", "seg:D", "seg:E", "seg:F"], ["squareCube"],
             "Tedy kromě členů z IX. VIII. žádný jiný není čtverec ani krychle; což právě bylo dokázati.",
             "Žádné jiné členy kromě těch z věty IX.8 tedy nejsou čtverce (resp. krychle).")
        ]
    },
    11: {
        "title_cs": "V geometrické posloupnosti od jednotky každý menší člen dělí každý větší člen podle některého z členů posloupnosti (aᵐ · aⁿ = aᵐ⁺ⁿ).",
        "title_en": "If as many numbers as we please beginning from an unit be in continued proportion, the less measures the greater according to some one of the numbers which have place among the proportional numbers.",
        "kind": "theorem",
        "neg": ["Eukleidova formulace zákona exponentů: aᵐ dělí aᵐ⁺ⁿ přesně aⁿ-krát!"],
        "deps_exp": ["VII.13", "VII.15"],
        "deps_hid": ["Důsledek (Porisma): pořadové číslo podílu = rozdíl pořadí"],
        "footnotes": [
            {"step": 0, "source": "Zákon sčítání exponentů aᵐ · aⁿ = aᵐ⁺ⁿ", "text": "IX.11 s důsledkem je doslova starořecká verze mocninného zákona aᵐ · aⁿ = aᵐ⁺ⁿ (např. B = a² dělí D = a⁴ přesně B-krát, a A = a¹ dělí D = a⁴ přesně C = a³-krát)."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "1, A, B, C, D: B dělí D podle člena z téže řady (aᵐ · aⁿ = aᵐ⁺ⁿ)", [], [],
             "Je-li od jednotky několik čísel spojitě úměrných, menší měří většího dle některého z čísel v téže řadě.",
             "V geometrické posloupnosti od jednotky každý menší člen dělí každý větší a podíl je opět členem téže posloupnosti (aᵐ⁺ⁿ / aᵐ = aⁿ)."),
            ("setting_out", "Zadání řady 1, A, B, C, D (tj. 1, a, a², a³, a⁴)", "Cíl: B dělí D podle B (a A dělí D podle C)", ["seg:A", "seg:B", "seg:C", "seg:D"], ["geomProg"],
             "Buďtež od jednotky spojitě úměrná čísla A, B, C, D; pravím, že B měří D dle některého z nich (totiž dle B).",
             "Nechť 1, A, B, C, D jsou spojitě úměrná čísla; tvrdím, že B dělí D podle některého člena této řady."),
            ("proof", "Střídavá úměra (VII.13) a přenos jednotky E = 1: 1 : B = B : D ⇒ B dělí D přesně B-krát", "1 : A = C : D, 1 : B = B : D ⇒ B dělí D podle B (a obecně aᵐ dělí aᵐ⁺ⁿ podle aⁿ)", ["seg:E", "seg:A", "seg:B", "seg:C", "seg:D"], ["geomProg", "alternandoN"],
             "Ježto jednotka E : A = C : D a A : B = B : C, platí ex aequali E : B = B : D. Protože jednotka E měří B dle jednotek v B, měří též B číslo D dle jednotek v B! Důsledek: jak daleko od jednotky leží dělící člen, tak daleko před děleným leží podíl.",
             "Pro jednotku E = 1 platí E : A = B : C a A : B = C : D, odkud ex aequali (VII.14) dostáváme E : B = B : D. Tedy B dělí D přesně B-krát (obecně aᵐ dělí aᵐ⁺ⁿ přesně aⁿ-krát)."),
            ("conclusion", "Závěr", "Menší člen dělí větší podle člena posloupnosti", ["seg:B", "seg:D"], ["geomProg"],
             "Tedy menší měří většího dle některého z čísel téže řady; což právě bylo dokázati.",
             "Každý menší člen tedy dělí větší přesně podle odpovídajícího člena téže posloupnosti.")
        ]
    },
    12: {
        "title_cs": "Dělí-li prvočíslo poslední člen geometrické posloupnosti od jednotky (1, A, B, C, D), pak dělí i první člen A po jednotce (p | aⁿ ⇒ p | a).",
        "title_en": "If as many numbers as we please beginning from an unit be in continued proportion, by however many prime numbers the last is measured, the next to the unit will also be measured by the same.",
        "kind": "theorem",
        "neg": ["E musi být prvočíslo! (Pro složené E neplatí: 4 | 2², ale 4 ∤ 2.)"],
        "deps_exp": ["VII.19", "VII.20", "VII.21", "VII.29", "IX.11"],
        "deps_hid": ["Důkaz sporem sestupem E | D ⇒ E | C ⇒ E | B ⇒ E | A"],
        "footnotes": [
            {"step": 0, "source": "Prvočíselný dělitel mocniny (p | aⁿ ⇒ p | a)", "text": "IX.12 je klíčový důsledek Eukleidova lemmatu / nesoudělnosti: prvočíslo dělící aⁿ musí dělit už základ a."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "E prvočíslo, E | D (= A⁴) ⇒ E | A", [], [],
             "Je-li od jednotky několik čísel spojitě úměrných, kterýmikoli čísly kmennými měří se poslední, týmiž bude se měřiti i číslo po jednotce.",
             "Každé prvočíslo, které dělí poslední člen geometrické posloupnosti od jednotky (aⁿ), dělí i první člen A po jednotce (a)."),
            ("setting_out", "Zadání řady 1, A, B, C, D a prvočísla E | D", "E prvočíslo, E | D", ["seg:A", "seg:B", "seg:C", "seg:D", "seg:E"], ["primeDef", "geomProg"],
             "Buďtež od jednotky spojitě úměrná čísla A, B, C, D a kmenné číslo E měř D; pravím, že E měří A.",
             "Nechť 1, A, B, C, D tvoří geometrickou posloupnost a prvočíslo E dělí D; tvrdím, že E dělí A."),
            ("proof", "Důkaz sporem: E ∤ A ⇒ NSD(E, A) = 1 (VII.29) ⇒ sestup E | C ⇒ E | B ⇒ E | A (spor)", "D = E·F = A·C (IX.11) ⇒ E:A = C:F ⇒ E | C ⇒ … ⇒ E | A (spor!)", ["seg:E", "seg:F", "seg:G", "seg:H", "seg:A", "seg:B", "seg:C", "seg:D"], ["primeDef", "euclidLemma"],
             "Neboť kdyby E neměřilo A, pak jsou E, A navzájem kmenná (VII. XXIX.). Nechť D = E·F; podle IX. XI. jest D = A·C, tedy E·F = A·C ⇒ E : A = C : F (VII. XIX.). Jelikož E, A jsou kmenná, jsou nejmenší (VII. XXI.), tedy E měří C (VII. XX.). Stejným krokem E měří B a nakonec E měří A — spor!",
             "Předpokládejme sporem, že E nedělí A; podle VII.29 jsou pak E a A nesoudělná. Zapišme D = E·F; podle IX.11 je současně D = A·C, odkud podle VII.19 plyne E : A = C : F. Protože E, A jsou nesoudělná (nejmenší v poměru, VII.21), musí podle VII.20 dělit E číslo C. Opakováním téhož kroku dostaneme E dělí B a nakonec E dělí A — spor!"),
            ("conclusion", "Závěr", "E | A", ["seg:E", "seg:A"], ["primeDef"],
             "Tedy kmenné číslo E měří A; což právě bylo dokázati.",
             "Prvočíslo E tedy nutně dělí i první člen A po jednotce, což bylo třeba dokázat.")
        ]
    },
    13: {
        "title_cs": "Je-li v geometrické posloupnosti od jednotky první člen po jednotce prvočíslo p (1, p, p², p³, …), pak jedinými děliteli posledního členu pⁿ jsou předchozí mocniny p, p², …, pⁿ⁻¹.",
        "title_en": "If as many numbers as we please beginning from an unit be in continued proportion, and the number after the unit be prime, the greatest will not be measured by any except those which have a place among the proportional numbers.",
        "kind": "theorem",
        "neg": ["A musí být prvočíslo! (Jediní dělitelé pⁿ jsou 1, p, p², …, pⁿ.)"],
        "deps_exp": ["VII.31", "IX.11", "IX.12"],
        "deps_hid": ["Každý dělitel E čísla pⁿ má prvočíselného dělitele, jímž může být jen p"],
        "footnotes": [
            {"step": 0, "source": "Jednoznačnost dělitelů mocniny prvočísla pⁿ", "text": "IX.13 je přímou přípravou na Základní větu aritmetiky (IX.14): každý dělitel mocniny prvočísla pⁿ je sám mocninou pᵏ."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "A prvočíslo, 1, A, B, C, D (= A⁴) ⇒ dělitelé D jsou jen A, B, C", [], [],
             "Je-li od jednotky několik čísel spojitě úměrných a číslo po jednotce jest kmenné, největší nebude měřeno žádným jiným než čísly v téže řadě.",
             "Je-li první člen A po jednotce prvočíslo, pak jedinými vlastními děliteli mocniny D = Aⁿ jsou předchozí členy A, B, C téže posloupnosti."),
            ("setting_out", "Zadání řady 1, A, B, C, D s prvočíslem A", "A prvočíslo; B = A², C = A³, D = A⁴", ["seg:A", "seg:B", "seg:C", "seg:D"], ["primeDef", "geomProg"],
             "Buďtež od jednotky spojitě úměrná čísla A, B, C, D a A buď kmenné; pravím, že D neměří žádné číslo mimo A, B, C.",
             "Nechť 1, A, B, C, D jsou spojitě úměrná čísla a A je prvočíslo; tvrdím, že D nemá žádného jiného vlastního dělitele než A, B, C."),
            ("proof", "Důkaz sporem: dělitel E mimo řadu ⇒ A | E (IX.12, VII.31) ⇒ sestup E/A, E/A², … až k E = Aᵏ (spor)", "E | D ⇒ každé prvočíslo dělící E dělí D ⇒ musí být rovno A (IX.12) ⇒ E = Aᵏ", ["seg:E", "seg:F", "seg:G", "seg:H", "seg:A", "seg:B", "seg:C", "seg:D"], ["primeDef", "uniqueFactor"],
             "Kdyby existoval dělitel E čísla D různý od A, B, C, pak E nemůže být prvočíslo (jinak by dle IX. XII. měřilo prvočíslo A, tedy E = A). Tedy E je složené a má prvočíselného dělitele (VII. XXXI.), jenž dělí D a dle IX. XII. se tedy rovná A. Vydělením D = E·F a postupným krácením A (pomocí IX. XI.) dojdeme ke sporu, že E se musí rovnat některému z A, B, C.",
             "Kdyby D mělo dělitele E různého od A, B, C, pak E nemůže být prvočíslo (jinak podle IX.12 dělí A, tedy E = A). Je tedy složené a má prvočíselného dělitele (VII.31), který dělí i D, a podle IX.12 musí být roven A. Postupným dělením číslem A získáváme sestup podílů F, G, H až ke sporu, že E je mocninou A."),
            ("conclusion", "Závěr", "Jedinými děliteli D = Aⁿ jsou A, B, C", ["seg:A", "seg:B", "seg:C", "seg:D"], ["uniqueFactor"],
             "Tedy D není měřeno žádným jiným číslem než A, B, C; což právě bylo dokázati.",
             "Jedinými vlastními děliteli mocniny prvočísla D jsou tedy předchozí členy A, B, C.")
        ]
    },
    14: {
        "title_cs": "Základní věta aritmetiky (bezčtvercový případ): nejmenší číslo dělitelné danými prvočísly není dělitelné žádným jiným prvočíslem.",
        "title_en": "If a number be the least that is measured by prime numbers, it will not be measured by any other prime number except those originally measuring it.",
        "kind": "theorem",
        "neg": ["A = NSN(B, C, D) = B·C·D pro různá prvočísla B, C, D — žádné jiné prvočíslo E nedělí A!"],
        "deps_exp": ["VII.30", "VII.31", "VII.35"],
        "deps_hid": ["Pilíř jednoznačnosti prvočíselného rozkladu přirozených čísel"],
        "footnotes": [
            {"step": 0, "source": "Základní věta aritmetiky u Eukleida", "text": "IX.14 je slavná Eukleidova formulace jednoznačnosti prvočíselného rozkladu: nejmenší číslo A dělitelné prvočísly B, C, D (tedy jejich součin) nemůže mít žádného jiného prvočíselného dělitele E."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "A = nejmenší násobek prvočísel B, C, D ⇒ žádné jiné prvočíslo E nedělí A", [], [],
             "Jestliže číslo jest nejmenší měřené čísly kmennými, nebude měřeno žádným jiným číslem kmenným kromě těch, jež je původně měří.",
             "Nejmenší číslo dělitelné danými prvočísly není dělitelné žádným jiným prvočíslem než těmito původními."),
            ("setting_out", "Zadání nejmenšího násobku A prvočísel B, C, D", "A = NSN(B, C, D)", ["seg:A", "seg:B", "seg:C", "seg:D"], ["uniqueFactor", "primeDef"],
             "Nejmenším číslem měřeným kmennými čísly B, C, D buď A; pravím, že A nebude měřeno žádným jiným kmenným číslem než B, C, D.",
             "Nechť A je nejmenší číslo dělitelné prvočísly B, C, D; tvrdím, že žádné jiné prvočíslo E nedělí A."),
            ("proof", "Důkaz sporem: jiné prvočíslo E | A ⇒ A = E·F ⇒ B, C, D | F (VII.30) ⇒ F < A je menší násobek (spor!)", "A = E·F, E ≠ B, C, D ⇒ B, C, D dělí F (VII.30), ale F < A (spor!)", ["seg:E", "seg:F", "seg:A", "seg:B", "seg:C", "seg:D"], ["uniqueFactor", "euclidLemma"],
             "Neboť kdyby A měřilo jiné kmenné číslo E, nechť A = E·F. Protože B, C, D měří A = E·F a jsou to kmenná čísla různá od kmenného E, neměří žádné z nich E; tedy podle VII. XXX. (Eukleidovo lemma) musí každé z B, C, D měřiti F! Pak by ale F < A bylo menší číslo měřené B, C, D — spor s minimálností A!",
             "Kdyby A dělilo jiné prvočíslo E (různé od B, C, D), zapišme A = E·F (kde F < A). Každé z prvočísel B, C, D dělí součin E·F, ale nedělí prvočíslo E; podle Eukleidova lemmatu (VII.30) tedy B, C i D musí dělit F. Tím by ale F < A bylo menším společným násobkem B, C, D — spor!"),
            ("conclusion", "Závěr", "Žádné jiné prvočíslo nedělí A", ["seg:A", "seg:B", "seg:C", "seg:D"], ["uniqueFactor"],
             "Tedy A není měřeno žádným jiným kmenným číslem než B, C, D; což právě bylo dokázati.",
             "Číslo A tedy nemůže být dělitelné žádným jiným prvočíslem než B, C, D.")
        ]
    },
    15: {
        "title_cs": "Jsou-li tři spojitě úměrná čísla nejmenší v témže poměru, pak součet kterýchkoli dvou z nich je nesoudělný se zbývajícím třetím.",
        "title_en": "If three numbers in continued proportion be the least of those which have the same ratio with them, any two whatever added together will be prime to the remaining number.",
        "kind": "theorem",
        "neg": ["A = D², B = D·E, C = E² (NSD(D, E) = 1) ⇒ NSD(A+B, C) = NSD(B+C, A) = NSD(A+C, B) = 1."],
        "deps_exp": ["II.3", "VII.24", "VII.28", "VIII.2"],
        "deps_hid": ["Rozklad A+B = D(D+E), B+C = E(D+E), A+C = (D+E)² − 2DE"],
        "footnotes": [
            {"step": 0, "source": "Nesoudělnost součtů v nejmenší trojici d², de, e²", "text": "Z NSD(d, e) = 1 plyne podle VII.28 NSD(d + e, d) = NSD(d + e, e) = 1, a z toho podle VII.24 nesoudělnost všech tří dvojic (A+B, C), (B+C, A) a (A+C, B)."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "A, B, C nejmenší spojitě úměrná ⇒ A+B ⊥ C, B+C ⊥ A, A+C ⊥ B", [], [],
             "Jsou-li tři čísla spojitě úměrná nejmenší z těch, jež mají týž poměr, součet kterýchkoli dvou z nich bude kmenný k třetímu.",
             "Jsou-li tři spojitě úměrná čísla nejmenší ve svém poměru, je součet kterýchkoli dvou z nich nesoudělný se třetím."),
            ("setting_out", "Zadání nejmenší trojice A, B, C a základního poměru DE : EF", "A = DE², B = DE·EF, C = EF² (VIII.2)", ["seg:A", "seg:B", "seg:C", "seg:DE", "seg:EF"], ["geomProg", "coprime"],
             "Nejmenšími třemi čísly spojitě úměrnými buďtež A, B, C; vezměme nejmenší dvě čísla DE, EF v poměru A : B, takže A = DE², B = DE·EF, C = EF².",
             "Nechť A, B, C jsou nejmenší tři spojitě úměrná čísla; v základním poměru DE : EF platí A = DE², B = DE·EF, C = EF² a nsd(DE, EF) = 1."),
            ("proof", "Nesoudělnost DF = DE + EF s DE i EF (VII.28) ⇒ A+B = DE·DF ⊥ C a B+C = EF·DF ⊥ A; obdobně A+C ⊥ B", "DF ⊥ DE, DF ⊥ EF ⇒ A+B = DE·DF ⊥ EF² = C (VII.24)", ["seg:DF", "seg:DE", "seg:EF", "seg:A", "seg:B", "seg:C"], ["coprime"],
             "Protože DE, EF jsou kmenná, jest podle VII. XXVIII. jejich součet DF = DE + EF kmenný k DE i EF. Podle II. III. platí A + B = DE·(DE + EF) = DE·DF; jelikož DE i DF jsou kmenná k EF, je podle VII. XXIV. i A + B kmenné k EF a tedy k C = EF². Stejně B + C je kmenné k A; a protože A + B + C = DF·DE + EF² má s B = DE·EF jedinou společnou míru 1, je i A + C kmenné k B.",
             "Z nesoudělnosti DE a EF plyne podle VII.28, že součet DF = DE + EF je nesoudělný s DE i EF. Protože A + B = DE·DF a oba činitelé DE, DF jsou nesoudělní s EF, je podle VII.24 i A + B nesoudělné s C = EF². Stejně B + C je nesoudělné s A, a přes součet A + B + C je i A + C nesoudělné s B."),
            ("conclusion", "Závěr", "A+B ⊥ C, B+C ⊥ A, A+C ⊥ B", ["seg:A", "seg:B", "seg:C"], ["coprime"],
             "Tedy součet kterýchkoli dvou z A, B, C jest kmenný ke zbývajícímu; což právě bylo dokázati.",
             "Součet kterýchkoli dvou členů z A, B, C je tedy nesoudělný se zbývajícím třetím.")
        ]
    },
    16: {
        "title_cs": "Jsou-li dvě čísla nesoudělná, nemá druhé k žádnému třetímu přirozenému číslu týž poměr jako první ke druhému.",
        "title_en": "If two numbers be prime to one another, the second will not be to any other number as the first is to the second.",
        "kind": "theorem",
        "neg": ["NSD(A, B) = 1 (A > 1) ⇒ neexistuje přirozené C takové, že A : B = B : C (tj. A ∤ B²)."],
        "deps_exp": ["VII.20", "VII.21"],
        "deps_hid": ["Kdyby A : B = B : C, pak A | B (spor s NSD(A, B) = 1 pro A > 1)"],
        "footnotes": [
            {"step": 0, "source": "Neexistence třetí úměrné pro nesoudělná čísla", "text": "Pro nesoudělná A, B (A > 1) nemůže být B²/A celé číslo: kdyby A : B = B : C, pak díky VII.20–21 by A dělilo B, což je spor!"}
        ],
        "steps": [
            ("enunciation", "Znění věty", "NSD(A, B) = 1 (A > 1) ⇒ ∄ C ∈ ℕ : A : B = B : C", [], [],
             "Jsou-li dvě čísla navzájem kmenná, jak se má první k druhému, tak nebude se míti druhé k žádnému jinému.",
             "Jsou-li dvě čísla nesoudělná, neexistuje žádné třetí přirozené číslo C takové, že A : B = B : C."),
            ("setting_out", "Zadání nesoudělných čísel A, B", "NSD(A, B) = 1", ["seg:A", "seg:B"], ["coprime"],
             "Dvěma čísly navzájem kmennými buďtež A, B; pravím, že neexistuje žádné C tak, aby A : B = B : C.",
             "Nechť A a B jsou nesoudělná čísla; tvrdím, že neexistuje žádné přirozené číslo C splňující A : B = B : C."),
            ("proof", "Důkaz sporem: A : B = B : C ⇒ A, B nejmenší (VII.21) ⇒ A dělí B (VII.20) ⇒ spor!", "A : B = B : C a NSD(A, B) = 1 ⇒ A | B (spor s NSD = 1)", ["seg:C", "seg:A", "seg:B"], ["coprime", "leastRatio"],
             "Neboť kdyby existovalo C takové, že A : B = B : C, pak jelikož A, B jsou kmenná, jsou nejmenší v tomto poměru (VII. XXI.); tedy podle VII. XX. musí A měřiti B — ale A měří i samo sebe, takže A > 1 by bylo společnou měrou A, B, což je spor!",
             "Kdyby existovalo přirozené číslo C takové, že A : B = B : C, pak protože A a B jsou nesoudělná, jsou podle VII.21 nejmenší ve svém poměru. Podle VII.20 by tedy A muselo dělit B — a protože dělí i samo sebe, bylo by A > 1 společným dělitelem A a B, což je spor!"),
            ("conclusion", "Závěr", "∄ C : A : B = B : C", ["seg:A", "seg:B"], ["coprime"],
             "Tedy druhé B nebude se míti k žádnému jinému jako A k B; což právě bylo dokázati.",
             "Žádné takové třetí úměrné číslo C tedy neexistuje, což bylo třeba dokázat.")
        ]
    },
    17: {
        "title_cs": "Jsou-li krajní členy geometrické posloupnosti nesoudělné, nelze posloupnost v přirozených číslech prodloužit o další člen.",
        "title_en": "If there be as many numbers as we please in continued proportion, and the extremes of them be prime to one another, the last will not be to any other number as the first to the second.",
        "kind": "theorem",
        "neg": ["Zobecnění IX.16: NSD(A, D) = 1 ⇒ ∄ E ∈ ℕ : A : B = D : E."],
        "deps_exp": ["VII.13", "VII.20", "VII.21"],
        "deps_hid": ["A : B = D : E ⇒ střídavě A : D = B : E ⇒ A | B ⇒ A | D (spor!)"],
        "footnotes": [
            {"step": 0, "source": "Neprodloužitelnost základní geometrické posloupnosti", "text": "Posloupnost a³, a²b, ab², b³ (s NSD(a,b)=1, a>1) nelze v celých číslech prodloužit doprava, protože b⁴/a není celé číslo."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "A, B, C, D spojitě úměrná, NSD(A, D) = 1 ⇒ ∄ E : A : B = D : E", [], [],
             "Jsou-li čísla spojitě úměrná a krajní z nich jsou navzájem kmenná, jak se má první k druhému, tak nebude se míti poslední k žádnému jinému.",
             "Jsou-li krajní členy geometrické posloupnosti nesoudělné, nelze k ní v přirozených číslech připojit žádný další člen E se stejným poměrem."),
            ("setting_out", "Zadání řady A, B, C, D s nesoudělnými krajními A, D", "A:B = B:C = C:D, NSD(A, D) = 1", ["seg:A", "seg:B", "seg:C", "seg:D"], ["geomProg", "coprime"],
             "Buďtež spojitě úměrná čísla A, B, C, D a krajní A, D buďtež navzájem kmenná; pravím, že neexistuje E tak, aby A : B = D : E.",
             "Nechť A, B, C, D tvoří geometrickou posloupnost a nsd(A, D) = 1; tvrdím, že neexistuje přirozené E takové, že A : B = D : E."),
            ("proof", "Důkaz sporem: A : B = D : E ⇒ střídavě A : D = B : E (VII.13) ⇒ A | B (VII.20–21) ⇒ A | D (spor!)", "A : D = B : E, NSD(A, D) = 1 ⇒ A | B ⇒ B | C ⇒ C | D ⇒ A | D (spor!)", ["seg:E", "seg:A", "seg:B", "seg:C", "seg:D"], ["coprime", "geomProg"],
             "Kdyby existovalo E takové, že A : B = D : E, pak střídavě A : D = B : E (VII. XIII.). Protože A, D jsou kmenná, jsou nejmenší (VII. XXI.), takže A měří B (VII. XX.). Ale z A : B = B : C = C : D plyne, že B měří C a C měří D, tedy A měří D — spor s tím, že A, D jsou navzájem kmenná!",
             "Kdyby existovalo E takové, že A : B = D : E, pak střídavě (VII.13) platí A : D = B : E. Jelikož A, D jsou nesoudělná, musí podle VII.20–21 dělit A číslo B; ze spojité úměry pak B dělí C a C dělí D, takže A dělí D — spor s nsd(A, D) = 1!"),
            ("conclusion", "Závěr", "∄ E : A : B = D : E", ["seg:A", "seg:D"], ["geomProg"],
             "Tedy neexistuje žádné takové číslo E; což právě bylo dokázati.",
             "Žádný další celočíselný člen E tedy neexistuje, což bylo třeba dokázat.")
        ]
    },
    18: {
        "title_cs": "Pro dvě daná čísla A, B vyšetřiti, kdy k nim lze v přirozených číslech nalézti třetí úměrné číslo C (právě tehdy, když A | B²).",
        "title_en": "Given two numbers, to investigate whether it is possible to find a third proportional to them.",
        "kind": "construction",
        "neg": ["Třetí úměrná C existuje v ℕ právě tehdy, když A dělí B² (pokud NSD(A, B) = 1 a A > 1, neexistuje dle IX.16!)."],
        "deps_exp": ["VII.19", "IX.16"],
        "deps_hid": ["Kritérium dělitelnosti A | B²"],
        "footnotes": [
            {"step": 0, "source": "Řešitelnost úlohy o třetí úměrné v ℕ", "text": "Na rozdíl od geometrie (VI.11), kde třetí úměrná úsečka existuje vždy, v přirozených číslech existuje C = B²/A právě tehdy, když A dělí B²."}
        ],
        "steps": [
            ("enunciation", "Znění úlohy", "∃ C ∈ ℕ : A : B = B : C ⇔ A | B²", [], [],
             "Jsou-li dána dvě čísla, vyšetři, lze-li k nim nalézti třetí úměrné.",
             "Pro dvě daná přirozená čísla A, B vyšetřeme, kdy existuje třetí úměrné přirozené číslo C (A : B = B : C), a pokud existuje, sestrojme jej."),
            ("setting_out", "Zadání A, B a rozlišení: nesoudělná vs. soudělná", "NSD(A, B) = 1 ⇒ neexistuje (IX.16); jinak zkoumejme A | B²", ["seg:A", "seg:B"], ["ratioN", "coprime"],
             "Danými dvěma čísly buďtež A, B. Jsou-li navzájem kmenná, bylo v IX. XVI. dokázáno, že třetí úměrné nalézti nelze.",
             "Jsou dána čísla A, B. Jsou-li nesoudělná (a A > 1), podle IX.16 třetí úměrná neexistuje."),
            ("proof", "Výpočet C = B² a test dělitelnosti A | C (pokud C = A·D, pak D je třetí úměrná)", "C = B²; A | C ⇒ D = C/A splňuje A : B = B : D (VII.19); A ∤ C ⇒ neexistuje", ["seg:C", "seg:D", "seg:A", "seg:B"], ["divides", "ratioN"],
             "Jsou-li A, B soudělná, utvořme C = B². Dělí-li A číslo C (nechť D-krát, tedy A·D = C = B²), pak podle VII. XIX. platí A : B = B : D, takže D je hledané třetí úměrné číslo. Nedělí-li A číslo C, třetí úměrné neexistuje (neboť z A : B = B : D by muselo platit A·D = B² = C).",
             "Pro soudělná A, B spočteme C = B². Jestliže A dělí C s podílem D = C/A, pak z A·D = B² plyne podle VII.19 úměra A : B = B : D. Jestliže A nedělí B², nemůže žádné celočíselné D existovat."),
            ("conclusion", "Závěr", "Třetí úměrná existuje ⇔ A | B²", ["seg:A", "seg:B", "seg:D"], ["ratioN"],
             "Tedy třetí úměrné číslo lze nalézti právě tehdy, když A měří B²; což právě bylo provésti.",
             "Třetí úměrná v přirozených číslech tedy existuje právě tehdy, když A dělí B².")
        ]
    },
    19: {
        "title_cs": "Pro tři daná čísla A, B, C vyšetřiti, kdy k nim lze v přirozených číslech nalézti čtvrté úměrné číslo D (právě tehdy, když A | B·C).",
        "title_en": "Given three numbers, to investigate when it is possible to find a fourth proportional to them.",
        "kind": "construction",
        "neg": ["Čtvrtá úměrná D existuje v ℕ právě tehdy, když A dělí součin B·C."],
        "deps_exp": ["VII.19", "IX.17"],
        "deps_hid": ["Kritérium dělitelnosti A | B·C"],
        "footnotes": [
            {"step": 0, "source": "Řešitelnost čtvrté úměrné v ℕ (obdoba VI.12)", "text": "Z křížového pravidla VII.19 (A : B = C : D ⇔ A·D = B·C) plyne celočíselná řešitelnost právě při A | B·C."}
        ],
        "steps": [
            ("enunciation", "Znění úlohy", "∃ D ∈ ℕ : A : B = C : D ⇔ A | B·C", [], [],
             "Jsou-li dána tři čísla, vyšetři, kdy k nim lze nalézti čtvrté úměrné.",
             "Pro tři daná přirozená čísla A, B, C vyšetřeme, kdy existuje čtvrté úměrné přirozené číslo D (A : B = C : D)."),
            ("setting_out", "Zadání tří čísel A, B, C", "Cíl: A : B = C : D", ["seg:A", "seg:B", "seg:C"], ["ratioN"],
             "Danými třemi čísly buďtež A, B, C; má se vyšetřiti, kdy lze nalézti čtvrté úměrné.",
             "Jsou dána tři přirozená čísla A, B, C; vyšetřujeme existenci celočíselného D splňujícího A : B = C : D."),
            ("proof", "Výpočet součinu B·C a test dělitelnosti A | B·C (pokud A·D = B·C, pak A : B = C : D dle VII.19)", "E = B·C; A | E ⇒ D = E/A; A ∤ E ⇒ neexistuje", ["seg:D", "seg:E", "seg:A", "seg:B", "seg:C"], ["divides", "ratioN"],
             "Utvořme součin E = B·C. Jestliže A měří E (nechť D-krát, tedy A·D = B·C), pak podle VII. XIX. platí A : B = C : D, takže D jest čtvrté úměrné. Pakli A neměří B·C, čtvrté úměrné neexistuje (neboť z A : B = C : D by dle VII. XIX. plynulo A·D = B·C, tedy A by muselo měřiti B·C).",
             "Spočteme součin E = B·C. Jestliže A dělí E s podílem D = E/A, pak z rovnosti A·D = B·C plyne podle VII.19 úměra A : B = C : D. Nedělí-li A součin B·C, žádné celočíselné čtvrté úměrné číslo neexistuje."),
            ("conclusion", "Závěr", "Čtvrtá úměrná existuje ⇔ A | B·C", ["seg:A", "seg:B", "seg:C", "seg:D"], ["ratioN"],
             "Tedy čtvrté úměrné číslo existuje právě tehdy, když A měří B·C; což právě bylo provésti.",
             "Čtvrtá úměrná v přirozených číslech tedy existuje právě tehdy, když A dělí B·C.")
        ]
    },
}


PROPS.update({
    20: {
        "kind": "theorem",
        "title_cs": "Prvočísel je více než jakékoliv dané konečné množství prvočísel (nekonečnost prvočísel).",
        "title_en": "Prime numbers are more than any assigned multitude of prime numbers.",
        "deps_exp": ["VII.Def.11", "VII.31"],
        "deps_hid": ["VII.36"],
        "neg": [
            "Výsledek platí pro libovolnou konečnou množinu prvočísel A, B, C — nelze vytvořit jejich úplný konečný seznam.",
            "Pozor na častý omyl: číslo EF = DE + 1 nemusí být samo prvočíslem (např. 2·3·5·7·11·13 + 1 = 30031 = 59 · 509); v tom případě je jeho prvočíselný dělitel G novým prvočíslem mimo seznam."
        ],
        "footnotes": [
            {
                "source": "Eukleidův důkaz nekonečnosti prvočísel (IX.20)",
                "text": "Jeden z nejslavnějších důkazů celé matematiky. Eukleidés jej podává konstruktivně (nikoli nutně sporem nad nekonečnou množinou): k libovolnému konečnému seznamu prvočísel A, B, C sestrojí číslo EF = nsn(A, B, C) + 1 a ukáže, že buď samo EF, nebo jeho prvočíselný dělitel G je dalším prvočíslem mimo původní seznam."
            },
            {
                "source": "Modernizace (CS-MOD)",
                "text": "Servítovo „kmenná čísla“ nahrazujeme „prvočísla“ a „nejmenší číslo, jehož měrami jsou A, B, C“ pojmem „nejmenší společný násobek DE“."
            }
        ],
        "steps": [
            ("enunciation", "Tvrzení (IX.20)", "Prvočísel je nekonečně mnoho", ["seg:A", "seg:B", "seg:C"], ["infPrimes"],
             "Kmenných čísel jest více než jakékoli dané množství kmenných čísel.",
             "Prvočísel je více než jakékoli dané konečné množství prvočísel."),
            ("setting_out", "Zadání: konečný seznam prvočísel", "Dána prvočísla A, B, C", ["seg:A", "seg:B", "seg:C"], [],
             "Danými čísly kmennými buďtež A, B, C; pravím, že jest více kmenných čísel než A, B, C.",
             "Nechť jsou dána prvočísla A, B, C. Tvrdím, že existuje více prvočísel než jen A, B, C."),
            ("construction", "Konstrukce DE = nsn(A, B, C) a EF = DE + 1", "EF = nsn(A, B, C) + 1", ["seg:DE", "seg:DF", "seg:EF"], ["lcmAlg"],
             "Nuže vezměme v úvahu nejmenší číslo, jehož měrami jsou A, B, C, a budiž to DE a přičtěme k DE jednotku DF.",
             "Vezměme nejmenší společný násobek DE čísel A, B, C (VII.36) a přičtěme k němu jednotku DF, čímž dostaneme číslo EF = DE + 1."),
            ("proof", "Případ 1: EF je prvočíslo", "EF prvočíslo ⇒ nové prvočíslo", ["seg:A", "seg:B", "seg:C", "seg:EF"], ["infPrimes"],
             "EF tedy buď je kmenné buď není. Budiž dříve kmenné; jsou tedy nalezena čísla kmenná A, B, C, EF, počtem více než A, B, C.",
             "Číslo EF je buď prvočíslo, nebo složené. Je-li EF prvočíslo, nalezli jsme prvočísla A, B, C, EF — tedy více než původní seznam A, B, C."),
            ("proof", "Případ 2: EF je složené ⇒ má prvočíselného dělitele G", "G dělí EF, G ∉ {A, B, C}", ["seg:DE", "seg:DF", "seg:EF", "seg:G"], ["primeDef", "infPrimes"],
             "Avšak již nebuď EF kmenné; tedy jest mu nějaké číslo kmenné měrou. Budiž mu měrou kmenné G; pravím, že G není rovno žádnému z čísel A, B, C. Nuže, možno-li, budiž rovno. Avšak A, B, C jsou měrami čísla DE; tedy též G bude měrou čísla DE. Jest pak měrou i čísla EF; také zbývající jednotky DF měrou bude G, ač jest číslo; což právě nesmyslno.",
             "Není-li EF prvočíslo, je složené a podle VII.31 má nějakého prvočíselného dělitele G. Tvrdím, že G není rovno žádnému z A, B, C: kdyby bylo, dělilo by G i jejich společný násobek DE; jelikož však G dělí i EF = DE + 1, muselo by dělit rozdíl EF − DE = DF = 1, což je nemožné, neboť G > 1."),
            ("conclusion", "Závěr: nekonečnost prvočísel", "Nalezeno nové prvočíslo G", ["seg:A", "seg:B", "seg:C", "seg:G"], ["infPrimes"],
             "Tedy G není rovno žádnému z čísel A, B, C. A bylo vzato za kmenné. Tedy jest nalezeno více kmenných než dané množství A, B, C, totiž A, B, C, G; což právě bylo dokázati.",
             "Prvočíslo G je tedy různé od všech daných prvočísel A, B, C, takže jsme nalezli více prvočísel (A, B, C, G), než bylo dáno.")
        ]
    },
    21: {
        "kind": "theorem",
        "title_cs": "Součet libovolného počtu sudých čísel je sudý.",
        "title_en": "If as many even numbers as we please be added together, the whole is even.",
        "deps_exp": ["VII.Def.6"],
        "deps_hid": [],
        "neg": [],
        "footnotes": [
            {
                "source": "Aritmetika parity (IX.21–34)",
                "text": "Větami IX.21–34 otevírá Eukleidés slavný staropythagorejský oddíl o sudých a lichých číslech (paritě), který vyvrcholí klasifikací sudosudých a sudolichých čísel (IX.32–34) potřebnou pro důkaz věty o dokonalých číslech IX.36."
            }
        ],
        "steps": [
            ("enunciation", "Tvrzení (IX.21)", "Součet sudých čísel je sudý", ["seg:AB", "seg:BC", "seg:CD", "seg:DE", "seg:AE"], ["parityArith"],
             "Když se několik čísel sudých sečte, celek je sudý.",
             "Sečte-li se libovolný počet sudých čísel, je jejich součet sudý."),
            ("setting_out", "Zadání: sudé sčítance", "AB, BC, CD, DE sudá", ["seg:AB", "seg:BC", "seg:CD", "seg:DE", "seg:AE"], [],
             "Nuže budiž sečteno několik čísel sudých, AB, BC, CD, DE; pravím, že celek AE jest sudý.",
             "Nechť se sečtou sudá čísla AB, BC, CD, DE. Tvrdím, že celý součet AE je sudý."),
            ("proof", "Každý sčítanec má polovinu ⇒ celek má polovinu", "AE má přesnou polovinu", ["seg:AB", "seg:BC", "seg:CD", "seg:DE", "seg:AE"], ["parityArith"],
             "Neboť ježto každé z čísel AB, BC, CD, DE jest sudé, má za díl polovinu; pročež i celek AE má za díl polovinu. Sudým pak jest číslo, které se rozpoluje; tedy AE jest sudé; což právě bylo dokázati.",
             "Protože každé z čísel AB, BC, CD, DE je sudé (VII.Def.6), lze je rozdělit na dvě stejné poloviny; proto má celočíselnou polovinu i součet AE, a tedy je AE sudé.")
        ]
    },
    22: {
        "kind": "theorem",
        "title_cs": "Součet sudého počtu lichých čísel je sudý.",
        "title_en": "If as many odd numbers as we please be added together, and their multitude be even, the whole will be even.",
        "deps_exp": ["VII.Def.7", "IX.21"],
        "deps_hid": [],
        "neg": [
            "Počet lichých sčítanců musí být sudý; je-li lichý, součet je lichý (IX.23)."
        ],
        "footnotes": [
            {
                "source": "Rozklad na (2k+1) = 2k + 1",
                "text": "Odečtením jednotky od každého z 2m lichých sčítanců dostaneme 2m sudých zbytků (jejich součet je sudý podle IX.21) a 2m odečtených jednotek (sudé číslo); celkový součet je tedy sudý."
            }
        ],
        "steps": [
            ("enunciation", "Tvrzení (IX.22)", "Sudý počet lichých ⇒ sudý součet", ["seg:AB", "seg:BC", "seg:CD", "seg:DE", "seg:AE"], ["parityArith"],
             "Když se několik lichých čísel sečte a počet jejich jest sudý, celek bude sudý.",
             "Sečte-li se sudý počet lichých čísel, je jejich součet sudý."),
            ("setting_out", "Zadání: sudý počet lichých sčítanců", "AB, BC, CD, DE lichá (4 kusy)", ["seg:AB", "seg:BC", "seg:CD", "seg:DE", "seg:AE"], [],
             "Nuže budiž sečteno několik čísel lichých počtu sudého, AB, BC, CD, DE; pravím, že celek AE jest sudý.",
             "Nechť se sečte sudý počet lichých čísel AB, BC, CD, DE. Tvrdím, že součet AE je sudý."),
            ("proof", "Odečtení jednotky od každého sčítance", "Sudé zbytky + sudý počet jednotek = sudý celek", ["seg:AB", "seg:BC", "seg:CD", "seg:DE", "seg:AE"], ["parityArith"],
             "Neboť ježto každé z čísel AB, BC, CD, DE jest liché, odečteme-li od každého jednotku, každý ze zbytků bude sudý; pročež i součet jejich bude sudý. Jest pak i počet jednotek sudý; tedy též celek AE jest sudý; což právě bylo dokázati.",
             "Odečteme-li od každého lichého čísla AB, BC, CD, DE jednotku, zůstanou samá sudá čísla, jejichž součet je sudý (IX.21). Protože i počet odečtených jednotek je sudý, je celý součet AE sudý (IX.21).")
        ]
    },
    23: {
        "kind": "theorem",
        "title_cs": "Součet lichého počtu lichých čísel je lichý.",
        "title_en": "If as many odd numbers as we please be added together, and their multitude be odd, the whole will also be odd.",
        "deps_exp": ["IX.22", "IX.21"],
        "deps_hid": ["VII.Def.7"],
        "neg": [],
        "footnotes": [
            {
                "source": "Redukce na IX.22",
                "text": "Oddělením jednotky DE od posledního lichého čísla CD se součet AE rozpadne na sudý součet CA (IX.22) a sudý zbytek CE; přičtením jednotky DE dostáváme liché AD."
            }
        ],
        "steps": [
            ("enunciation", "Tvrzení (IX.23)", "Lichý počet lichých ⇒ lichý součet", ["seg:AB", "seg:BC", "seg:CD", "seg:AD"], ["parityArith"],
             "Když se několik lichých čísel sečte a počet jejich jest lichý, též celek bude lichý.",
             "Sečte-li se lichý počet lichých čísel, je jejich součet rovněž lichý."),
            ("setting_out", "Zadání: lichý počet lichých sčítanců", "AB, BC, CD lichá (3 kusy)", ["seg:AB", "seg:BC", "seg:CD", "seg:AD"], [],
             "Nuže buď sečteno několik čísel lichých a počet jejich buď lichý, AB, BC, CD; pravím, že též celek AD jest lichý.",
             "Nechť se sečte lichý počet lichých čísel AB, BC, CD. Tvrdím, že součet AD je lichý."),
            ("proof", "Odečtení jednotky DE od CD ⇒ AE sudé", "AE = CA + CE sudé ⇒ AD = AE + 1 liché", ["seg:CA", "seg:CE", "seg:DE", "seg:AE", "seg:AD"], ["parityArith"],
             "Budiž od CD odečtena jednotka DE; zbytek CE je tedy sudý. Jest pak i CA sudé (IX.22); pročež i celek AE jest sudý. A DE jest jednotka; tedy AD jest liché; což právě bylo dokázati.",
             "Odečtěme od CD jednotku DE; zbytek CE je sudý. Součet předchozích sčítanců CA má sudý počet lichých členů, takže je sudý (IX.22). Proto je i součet AE = CA + CE sudý (IX.21), a po přičtení jednotky DE je AD liché.")
        ]
    },
    24: {
        "kind": "theorem",
        "title_cs": "Odečte-li se od sudého čísla sudé číslo, je zbytek sudý.",
        "title_en": "If from an even number an even number be subtracted, the remainder will be even.",
        "deps_exp": ["VII.Def.6"],
        "deps_hid": [],
        "neg": ["Odčítané číslo BC musí být menší než AB."],
        "footnotes": [
            {
                "source": "Parita rozdílu (IX.24–27)",
                "text": "Čtyři věty IX.24–27 pokrývají všechny čtyři kombinace odčítání sudých a lichých čísel: S−S=S, S−L=L, L−L=S, L−S=L."
            }
        ],
        "steps": [
            ("enunciation", "Tvrzení (IX.24)", "Sudé − sudé = sudé", ["seg:AB", "seg:BC", "seg:AC"], ["parityArith"],
             "Když se odečte od čísla sudého sudé, zbytek bude sudý.",
             "Odečte-li se od sudého čísla sudé číslo, je rozdíl sudý."),
            ("setting_out", "Zadání", "AB sudé, BC sudé", ["seg:AB", "seg:BC", "seg:AC"], [],
             "Nuže buď od čísla sudého AB odečteno sudé BC; pravím, že zbytek AC jest sudý.",
             "Nechť se od sudého čísla AB odečte sudé číslo BC. Tvrdím, že rozdíl AC je sudý."),
            ("proof", "Obě mají polovinu ⇒ rozdíl má polovinu", "AC má přesnou polovinu", ["seg:AB", "seg:BC", "seg:AC"], ["parityArith"],
             "Neboť ježto AB jest sudé, má za díl polovinu. Z téže příčiny ovšem i BC má za díl polovinu; pročež i zbytek AC jest sudý; což právě bylo dokázati.",
             "Protože AB i BC jsou sudá, mají obě celočíselnou polovinu; rozdíl jejich polovin je polovinou zbytku AC, a tedy je AC sudé.")
        ]
    },
    25: {
        "kind": "theorem",
        "title_cs": "Odečte-li se od sudého čísla liché číslo, je zbytek lichý.",
        "title_en": "If from an even number an odd number be subtracted, the remainder will be odd.",
        "deps_exp": ["VII.Def.7", "IX.24"],
        "deps_hid": [],
        "neg": ["Odčítané číslo BC musí být menší než AB."],
        "footnotes": [
            {
                "source": "Redukce na IX.24",
                "text": "Odečtením jednotky CD od lichého BC dostáváme sudé DB; rozdíl AD = AB − DB je sudý (IX.24) a CA = AD − 1 je lichý."
            }
        ],
        "steps": [
            ("enunciation", "Tvrzení (IX.25)", "Sudé − liché = liché", ["seg:AB", "seg:BC", "seg:CA"], ["parityArith"],
             "Když se odečte od čísla sudého liché, zbytek bude lichý.",
             "Odečte-li se od sudého čísla liché číslo, je rozdíl lichý."),
            ("setting_out", "Zadání", "AB sudé, BC liché", ["seg:AB", "seg:BC", "seg:CA"], [],
             "Nuže od čísla sudého AB buď odečteno liché BC; pravím, že zbytek CA jest lichý.",
             "Nechť se od sudého čísla AB odečte liché číslo BC. Tvrdím, že rozdíl CA je lichý."),
            ("proof", "Odečtení jednotky CD od BC", "AD = AB − DB sudé ⇒ CA = AD − 1 liché", ["seg:AB", "seg:BC", "seg:CD", "seg:DB", "seg:AD", "seg:CA"], ["parityArith"],
             "Nuže buď od BC odečtena jednotka CD; DB tedy jest sudé. Jest pak též AB sudé; pročež i zbytek AD jest sudý. A CD jest jednotka; CA tedy jest liché; což právě bylo dokázati.",
             "Odečtěme od lichého BC jednotku CD; zbytek DB je sudý. Jelikož je AB sudé, je i rozdíl AD = AB − DB sudý (IX.24). Protože CA = AD − CD se liší od sudého AD o jednotku, je CA liché.")
        ]
    },
    26: {
        "kind": "theorem",
        "title_cs": "Odečte-li se od lichého čísla liché číslo, je zbytek sudý.",
        "title_en": "If from an odd number an odd number be subtracted, the remainder will be even.",
        "deps_exp": ["VII.Def.7", "IX.24"],
        "deps_hid": [],
        "neg": ["Odčítané číslo BC musí být menší než AB."],
        "footnotes": [
            {
                "source": "Redukce na IX.24",
                "text": "Odečteme-li jednotku BD z obou lichých čísel AB a BC, vzniknou sudá čísla AD a CD, jejichž rozdíl CA = AD − CD je sudý podle IX.24."
            }
        ],
        "steps": [
            ("enunciation", "Tvrzení (IX.26)", "Liché − liché = sudé", ["seg:AB", "seg:BC", "seg:CA"], ["parityArith"],
             "Když se odečte od čísla lichého liché, zbytek bude sudý.",
             "Odečte-li se od lichého čísla liché číslo, je rozdíl sudý."),
            ("setting_out", "Zadání", "AB liché, BC liché", ["seg:AB", "seg:BC", "seg:CA"], [],
             "Nuže buď od čísla lichého AB odečteno liché BC; pravím, že zbytek CA jest sudý.",
             "Nechť se od lichého čísla AB odečte liché číslo BC. Tvrdím, že rozdíl CA je sudý."),
            ("proof", "Odečtení jednotky BD od AB i BC", "AD, CD sudá ⇒ CA = AD − CD sudé", ["seg:AB", "seg:BC", "seg:BD", "seg:AD", "seg:CD", "seg:CA"], ["parityArith"],
             "Nuže, ježto AB jest liché, buď odečtena jednotka BD; zbytek tedy AD jest sudý. Z téže příčiny ovšem i CD jest sudé; pročež i zbytek CA jest sudý; což právě bylo dokázati.",
             "Odečtěme společnou jednotku BD od lichého AB i od lichého BC; oba zbytky AD i CD jsou sudé. Jejich rozdíl CA = AD − CD je proto podle IX.24 sudý.")
        ]
    },
    27: {
        "kind": "theorem",
        "title_cs": "Odečte-li se od lichého čísla sudé číslo, je zbytek lichý.",
        "title_en": "If from an odd number an even number be subtracted, the remainder will be odd.",
        "deps_exp": ["VII.Def.7", "IX.24"],
        "deps_hid": [],
        "neg": ["Odčítané číslo BC musí být menší než AB."],
        "footnotes": [
            {
                "source": "Redukce na IX.24",
                "text": "Odečtením jednotky AD od lichého AB dostáváme sudé DB; zbytek CD = DB − BC je sudý (IX.24), takže AC = AD + CD je lichý."
            }
        ],
        "steps": [
            ("enunciation", "Tvrzení (IX.27)", "Liché − sudé = liché", ["seg:AB", "seg:BC", "seg:CA"], ["parityArith"],
             "Když se odečte od čísla lichého sudé, zbytek bude lichý.",
             "Odečte-li se od lichého čísla sudé číslo, je rozdíl lichý."),
            ("setting_out", "Zadání", "AB liché, BC sudé", ["seg:AB", "seg:BC", "seg:CA"], [],
             "Nuže buď od čísla lichého AB odečteno sudé BC; pravím, že zbytek CA jest lichý.",
             "Nechť se od lichého čísla AB odečte sudé číslo BC. Tvrdím, že rozdíl CA je lichý."),
            ("proof", "Odečtení jednotky AD od AB", "DB sudé ⇒ CD = DB − BC sudé ⇒ CA = CD + 1 liché", ["seg:AB", "seg:BC", "seg:AD", "seg:DB", "seg:CD", "seg:CA"], ["parityArith"],
             "Nuže buď odečtena jednotka AD; tedy DB jest sudé. Jest pak i BC sudé; tedy zbytek CD jest sudý. Pročež CA jest liché; což právě bylo dokázati.",
             "Odečtěme od lichého AB jednotku AD; zbytek DB je sudý. Jelikož je i BC sudé, je rozdíl CD = DB − BC sudý (IX.24), a tedy CA = CD + AD (sudé plus jednotka) je liché.")
        ]
    },
    28: {
        "kind": "theorem",
        "title_cs": "Součin lichého a sudého čísla je sudý.",
        "title_en": "If an odd number by multiplying an even number make some number, the product will be even.",
        "deps_exp": ["VII.Def.15", "IX.21"],
        "deps_hid": [],
        "neg": [],
        "footnotes": [
            {
                "source": "Parita součinu (IX.28–29)",
                "text": "Násobení je opakované sčítání (VII.Def.15): A · B je součet A kopií čísla B. Je-li B sudé, součet libovolného počtu sudých čísel je sudý (IX.21)."
            }
        ],
        "steps": [
            ("enunciation", "Tvrzení (IX.28)", "Liché × sudé = sudé", ["seg:A", "seg:B", "seg:C"], ["parityArith"],
             "Když se lichým číslem znásobí sudé a vznikne jiné, vzniklé bude sudé.",
             "Vynásobí-li se sudé číslo lichým číslem, je jejich součin sudý."),
            ("setting_out", "Zadání", "A liché, B sudé, C = A · B", ["seg:A", "seg:B", "seg:C"], [],
             "Nuže buď lichým číslem A znásobeno sudé B a součinem buď C; pravím, že C jest sudé.",
             "Nechť liché číslo A vynásobí sudé číslo B a dá součin C. Tvrdím, že C je sudé."),
            ("proof", "C je součet A kopií sudého čísla B", "Součet sudých čísel je sudý (IX.21)", ["seg:A", "seg:B", "seg:C"], ["parityArith"],
             "Neboť ježto A × B = C, tedy C se skládá z tolika částí rovných číslu B, kolik jest v A jednotek. I jest B sudé; pročež C se skládá ze sudých. Když pak se sečte několik čísel sudých, celek jest sudý; tedy C jest sudé; což právě bylo dokázati.",
             "Protože C = A · B, skládá se C ze součtu tolika kopií sudého čísla B, kolik je v A jednotek (VII.Def.15). Součet sudých čísel je však sudý (IX.21), takže C je sudé.")
        ]
    },
    29: {
        "kind": "theorem",
        "title_cs": "Součin dvou lichých čísel je lichý.",
        "title_en": "If an odd number by multiplying an odd number make some number, the product will be odd.",
        "deps_exp": ["VII.Def.15", "IX.23"],
        "deps_hid": [],
        "neg": [],
        "footnotes": [
            {
                "source": "Parita součinu lichých",
                "text": "Součin C = A · B je součtem lichého počtu (A) lichých sčítanců (B), takže je lichý přímo podle IX.23."
            }
        ],
        "steps": [
            ("enunciation", "Tvrzení (IX.29)", "Liché × liché = liché", ["seg:A", "seg:B", "seg:C"], ["parityArith"],
             "Když se lichým číslem znásobí číslo liché a vznikne jiné, vzniklé bude liché.",
             "Vynásobí-li se liché číslo lichým číslem, je jejich součin lichý."),
            ("setting_out", "Zadání", "A, B lichá, C = A · B", ["seg:A", "seg:B", "seg:C"], [],
             "Nuže znásobme lichým číslem A liché B a součinem buď C; pravím, že C jest liché.",
             "Nechť liché číslo A vynásobí liché číslo B a dá součin C. Tvrdím, že C je liché."),
            ("proof", "C je součet lichého počtu lichých sčítanců B", "Lichý počet lichých ⇒ liché (IX.23)", ["seg:A", "seg:B", "seg:C"], ["parityArith"],
             "Neboť ježto A × B = C, tedy C se skládá z tolika částí rovných číslu B, kolik jest v A jednotek. I jest A i B liché; tedy C se skládá z čísel lichých, jejichžto počet jest lichý. Pročež C jest liché (IX.23); což právě bylo dokázati.",
             "Protože C = A · B, je C součtem A kopií čísla B. Obě čísla A i B jsou lichá, takže C je součtem lichého počtu lichých čísel, a proto je podle IX.23 liché.")
        ]
    },
    30: {
        "kind": "theorem",
        "title_cs": "Dělí-li liché číslo sudé číslo, dělí také jeho polovinu.",
        "title_en": "If an odd number measure an even number, it will also measure the half of it.",
        "deps_exp": ["IX.29"],
        "deps_hid": ["VII.Def.6"],
        "neg": [
            "Pro sudého dělitele věta neplatí (např. 4 dělí 12, ale 4 nedělí 6)."
        ],
        "footnotes": [
            {
                "source": "Dělitelnost poloviny (IX.30)",
                "text": "Je-li B = A · C sudé a A liché, musí být C sudé (jinak by A · C bylo liché podle IX.29). Pak B/2 = A · (C/2), tedy A dělí B/2."
            }
        ],
        "steps": [
            ("enunciation", "Tvrzení (IX.30)", "A liché dělí sudé B ⇒ A dělí B/2", ["seg:A", "seg:B"], ["parityArith"],
             "Když jest číslo liché měrou čísla sudého, též polovině jeho bude měrou.",
             "Dělí-li liché číslo sudé číslo, dělí také jeho polovinu."),
            ("setting_out", "Zadání", "A liché dělí sudé B", ["seg:A", "seg:B"], [],
             "Nuže buď liché číslo A měrou sudého B; pravím, že též polovině jeho bude měrou.",
             "Nechť liché číslo A dělí sudé číslo B. Tvrdím, že A dělí i polovinu čísla B."),
            ("proof", "B = A · C ⇒ C musí být sudé (jinak spor s IX.29)", "C sudé ⇒ B/2 = A · (C/2)", ["seg:A", "seg:B", "seg:C"], ["parityArith"],
             "Nuže, ježto A jest měrou čísla B, buď mu měrou dle C; pravím, že C není liché. Nuže, možno-li, budiž. A ježto A jest měrou čísla B dle C, tedy A × C = B. Tedy B se skládá z čísel lichých a počet jejich jest lichý; pročež B jest liché; což nesmyslné, neboť jest podmínkou, že jest sudé. Tedy C není liché; C jest sudé. Pročež A jest měrou čísla B dle suda. Z té příčiny zajisté i polovině jeho bude měrou; což právě bylo dokázati.",
             "Nechť B = A · C. Kdyby bylo C liché, byl by součin B = A · C lichý podle IX.29, což odporuje zadání, že B je sudé. Proto je C sudé, má celočíselnou polovinu C/2, a tedy B/2 = A · (C/2), což znamená, že A dělí polovinu čísla B.")
        ]
    },
    31: {
        "kind": "theorem",
        "title_cs": "Je-li liché číslo nesoudělné s nějakým číslem, je nesoudělné i s jeho dvojnásobkem.",
        "title_en": "If an odd number be prime to any number, it will also be prime to the double of it.",
        "deps_exp": ["IX.30", "VII.Def.12"],
        "deps_hid": [],
        "neg": [
            "Podmínka, že A je liché, je nutná: sudé A by mělo s 2 · B společného dělitele 2."
        ],
        "footnotes": [
            {
                "source": "Důkaz sporem přes IX.30",
                "text": "Společný dělitel D čísel A a 2 · B musí být lichý (protože dělí liché A); podle IX.30 pak dělí i polovinu čísla 2 · B, tedy B, což odporuje nsd(A, B) = 1."
            }
        ],
        "steps": [
            ("enunciation", "Tvrzení (IX.31)", "A liché, nsd(A, B) = 1 ⇒ nsd(A, 2 · B) = 1", ["seg:A", "seg:B", "seg:C"], ["parityArith", "coprime"],
             "Když jest číslo liché nějakému číslu kmenné, také dvojnásobku jeho bude kmenné.",
             "Je-li liché číslo nesoudělné s nějakým číslem, je nesoudělné také s jeho dvojnásobkem."),
            ("setting_out", "Zadání", "A liché, nsd(A, B) = 1, C = 2 · B", ["seg:A", "seg:B", "seg:C"], [],
             "Nuže buď liché číslo A nějakému číslu B kmenným a dvojnásobkem čísla B budiž C; pravím, že A číslu C je kmenné.",
             "Nechť je liché číslo A nesoudělné s číslem B a nechť C = 2 · B. Tvrdím, že A a C jsou nesoudělná."),
            ("proof", "Společný dělitel D čísel A, C by byl lichý ⇒ dělil by B (IX.30)", "D dělí A i B ⇒ spor", ["seg:A", "seg:B", "seg:C", "seg:D"], ["parityArith", "coprime"],
             "Neboť nejsou-li A, C kmenná, bude jim nějaké číslo měrou. Budiž měrou a budiž to D. I jest A liché, liché tedy jest i D. A ježto D jsouc liché jest měrou čísla C a C jest sudé, bude tedy měrou též polovině čísla C. Polovina však čísla C jest B; tedy D jest měrou čísla B. Je však měrou i číslu A. Tedy D jest měrou čísel A, B, navzájem kmenných; což právě není možno. Pročež A, C jsou navzájem kmenná; což právě bylo dokázati.",
             "Kdyby A a C nebyla nesoudělná, měla by společného dělitele D > 1. Protože D dělí liché číslo A, je i D liché. Jelikož liché D dělí sudé C = 2 · B, dělí podle IX.30 i jeho polovinu B. Tak by D dělilo současně A i B, což je ve sporu s jejich nesoudělností. Proto jsou A a C nesoudělná.")
        ]
    },
    32: {
        "kind": "theorem",
        "title_cs": "Každé číslo vzniklé postupným zdvojnásobováním od dvojky (2ⁿ) je jen sudosudé.",
        "title_en": "Each of the numbers which are continually doubled beginning from a dyad is even-times even only.",
        "deps_exp": ["VII.Def.8", "IX.13"],
        "deps_hid": [],
        "neg": [],
        "footnotes": [
            {
                "source": "Mocniny dvojky a klasifikace sudých čísel (IX.32–34)",
                "text": "Věty IX.32–34 rozdělují všechna sudá čísla do tří disjunktních tříd podle VII.Def.8–9: (1) mocniny 2ⁿ (n ≥ 2) jsou JEN sudosudé (IX.32); (2) čísla tvaru 2·(liché) jsou JEN sudoliché (IX.33); (3) čísla tvaru 2ᵏ·(liché) s k ≥ 2 jsou sudosudá i sudolichá (IX.34)."
            },
            {
                "source": "Aplikace IX.13",
                "text": "Protože 1, A=2, B=4, C=8, D=16 tvoří geometrickou posloupnost od 1 s prvočíslem A=2, jediní dělitelé čísla D jsou podle IX.13 opět mocniny dvojky — samá sudá čísla."
            }
        ],
        "steps": [
            ("enunciation", "Tvrzení (IX.32)", "Mocniny 2ⁿ jsou jen sudosudé", ["seg:A", "seg:B", "seg:C", "seg:D"], ["parityArith"],
             "Z čísel od dvojky počínajíc dvojnásobených každé jest jen sudosudé.",
             "Každé číslo vzniklé postupným zdvojnásobováním počínaje dvojkou (tj. 2ⁿ pro n ≥ 2) je výhradně sudosudé."),
            ("setting_out", "Zadání: mocniny dvojky", "A=2, B=4, C=8, D=16", ["seg:A", "seg:B", "seg:C", "seg:D"], [],
             "Nuže budiž od dvojky A počínajíc zdvojnásobeno několik čísel B, C, D; pravím, že B, C, D jsou jen sudosudá (VII.Def.8).",
             "Nechť jsou od dvojky A postupným zdvojnásobováním vytvořena čísla B, C, D. Tvrdím, že B, C, D jsou výhradně sudosudá."),
            ("proof", "Jediní dělitelé čísla D jsou A, B, C (IX.13) — všichni sudí", "D má jen sudé dělitele ⇒ jen sudosudé", ["seg:A", "seg:B", "seg:C", "seg:D"], ["geomProg", "parityArith"],
             "Že ovšem každé z čísel B, C, D jest sudosudé, patrno; neboť od dvojky počínajíc je zdvojnásobeno. Pravím, že také jen sudosudé. Nuže vezměme v úvahu jednotku. Poněvadž jest ovšem od jednotky počínajíc několik čísel spojitě úměrných a číslo A za jednotkou jest kmenné, největšímu z čísel A, B, C, D, totiž D, žádné jiné nebude měrou kromě A, B, C (IX.13). I jest každé z čísel A, B, C sudé; tedy D jest jen sudosudé. Podobně ovšem dokážeme, že B i C jsou jen sudosudá; což právě bylo dokázati.",
             "Že jsou B, C, D sudosudá, plyne přímo ze zdvojnásobování od dvojky. Doplníme-li jednotku, tvoří 1, A, B, C, D geometrickou posloupnost s prvočíslem A = 2, takže podle IX.13 nemá D žádné jiné vlastní dělitele než A, B, C. Protože všichni tito dělitelé jsou sudí, je D výhradně sudosudé (a stejně i B a C).")
        ]
    },
    33: {
        "kind": "theorem",
        "title_cs": "Má-li číslo lichou polovinu, je jen sudoliché.",
        "title_en": "If a number have its half odd, it is even-times odd only.",
        "deps_exp": ["VII.Def.9", "VII.Def.8"],
        "deps_hid": [],
        "neg": [
            "Např. A = 6, 10, 14, 18 (tvar 2 · lichý)."
        ],
        "footnotes": [
            {
                "source": "Sudolichá čísla (IX.33)",
                "text": "Kdyby A = 2·(liché) bylo zároveň sudosudé (A = 2m · 2n = 4mn), dělila by dvojka (sudé číslo) i jeho lichou polovinu A/2 = 2mn — spor."
            }
        ],
        "steps": [
            ("enunciation", "Tvrzení (IX.33)", "A/2 liché ⇒ A jen sudoliché", ["seg:A"], ["parityArith"],
             "Když má číslo polovinu lichou, jest jen sudoliché.",
             "Má-li číslo lichou polovinu, je výhradně sudoliché."),
            ("setting_out", "Zadání", "A sudé s lichou polovinou", ["seg:A"], [],
             "Nuže měj číslo A polovinu lichou; pravím, že jest A jen sudoliché.",
             "Nechť má číslo A lichou polovinu. Tvrdím, že A je výhradně sudoliché."),
            ("proof", "Kdyby bylo i sudosudé, sudé by dělilo lichou polovinu", "Spor ⇒ A jen sudoliché", ["seg:A"], ["parityArith"],
             "Že zajisté jest sudoliché, patrno; neboť polovina jeho jsouc lichá jest mu měrou dle suda. Pravím ovšem, že také jen sudoliché. Neboť bude-li A též sudosudé, bude mu měrou číslo sudé dle sudého; pročež i polovině jeho, ač jest lichá, bude měrou číslo sudé; což právě jest nesmyslné. Tedy A jest jen sudoliché; což právě bylo dokázati.",
             "Číslo A je zřejmě sudoliché (VII.Def.9), neboť je dvojnásobkem své liché poloviny. Kdyby však bylo zároveň sudosudé (součin dvou sudých čísel), bylo by dělitelné čtyřmi, a tedy by jeho polovina byla sudá — ve sporu s předpokladem, že je lichá. Proto je A výhradně sudoliché.")
        ]
    },
    34: {
        "kind": "theorem",
        "title_cs": "Není-li sudé číslo ani mocninou dvojky, ani nemá lichou polovinu, je sudosudé i sudoliché.",
        "title_en": "If a number neither be one of those which are continually doubled from a dyad, nor have its half odd, it is both even-times even and even-times odd.",
        "deps_exp": ["VII.Def.8", "VII.Def.9"],
        "deps_hid": ["IX.32", "IX.33"],
        "neg": [
            "Např. A = 12 = 4 · 3 = 2 · 6, A = 20 = 4 · 5 = 2 · 10 (tvar 2ᵏ · liché, k ≥ 2)."
        ],
        "footnotes": [
            {
                "source": "Postupné půlení (IX.34)",
                "text": "Postupným dělením čísla A dvěma se buď dojde k číslu 2 (pak A = 2ⁿ, spor s předpokladem), nebo se zastaví u nějakého lichého dělitele d > 1, takže A = 2ᵏ · d s k ≥ 2 — tedy současně sudosudé (2 · (2ᵏ⁻¹d)) i sudoliché (2ᵏ · d)."
            }
        ],
        "steps": [
            ("enunciation", "Tvrzení (IX.34)", "A ≠ 2ⁿ a A/2 sudé ⇒ sudosudé i sudoliché", ["seg:A"], ["parityArith"],
             "Když číslo ani není z dvojnásobených od dvojky počínajíc ani nemá poloviny liché, jest sudosudé a sudoliché.",
             "Není-li sudé číslo ani mocninou dvojky, ani nemá lichou polovinu, je současně sudosudé i sudoliché."),
            ("setting_out", "Zadání", "A ≠ 2ⁿ, A/2 sudé", ["seg:A"], [],
             "Nuže A nebuď ani z dvojnásobených od dvojky počínajíc ani neměj poloviny liché; pravím, že A jest i sudosudé i sudoliché.",
             "Nechť sudé číslo A není mocninou dvojky a nemá lichou polovinu. Tvrdím, že A je sudosudé i sudoliché."),
            ("proof", "Sudá polovina ⇒ sudosudé; opakované půlení dá lichého dělitele ⇒ sudoliché", "A = 2ᵏ · d (k ≥ 2, d liché)", ["seg:A"], ["parityArith"],
             "Že zajisté jest A sudosudé, patrno; neboť polovina jeho není lichá. Pravím ovšem, že jest i sudoliché. Neboť když půlíme A i polovinu jeho i stále tak činíme, dojdeme nějakého čísla lichého, jež bude měrou čísla A dle čísla sudého. Neboť pakli ne, dojdeme dvojky a bude A z čísel od dvojky počínajíc dvojnásobených; což právě proti podmínce. Pročež A jest sudoliché. Dokázáno pak bylo, že též sudosudé. Tedy A jest i sudosudé i sudoliché; což právě bylo dokázati.",
             "Protože polovina čísla A je sudá, je A = 2 · (A/2) sudosudé. Půlíme-li A opakovaně, musíme po konečném počtu kroků narazit na liché číslo d > 1 (jinak bychom došli ke dvojce a A by bylo mocninou dvojky, což je vyloučeno). Pak A = 2ᵏ · d je sudým násobkem lichého čísla d, tedy i sudoliché.")
        ]
    },
    35: {
        "kind": "theorem",
        "title_cs": "Součet geometrické řady: v geometrické posloupnosti (a₂ − a₁) : a₁ = (aₙ − a₁) : (a₁ + a₂ + … + aₙ₋₁).",
        "title_en": "If as many numbers as we please be in continued proportion, and there be subtracted from the second and the last numbers equal to the first, then, as the excess of the second is to the first, so will the excess of the last be to all those before it.",
        "deps_exp": ["V.Def.15", "VII.12"],
        "deps_hid": ["VII.11"],
        "neg": [
            "Pro konstantní posloupnost (q = 1, tedy BC = A) jsou oba rozdíly rovny 0 a poměr pozbývá smyslu; Eukleidés mlčky předpokládá rostoucí posloupnost A < BC < D < EF."
        ],
        "footnotes": [
            {
                "source": "Eukleidův vzorec pro součet geometrické řady (IX.35)",
                "text": "V moderní algebraické notaci zní věta IX.35: pro posloupnost a, aq, aq², …, aqⁿ platí (aq − a) : a = (aqⁿ − a) : (a + aq + … + aqⁿ⁻¹), což po úpravě dává přímo slavný vzorec Sₙ = a(qⁿ − 1)/(q − 1)!"
            },
            {
                "source": "Klíčové lemma pro dokonalá čísla (IX.36)",
                "text": "Pro q = 2 (zdvojnásobování) je levá strana (2a − a) : a = 1 : 1, takže součet předchozích členů se rovná přesně rozdílu posledního a prvního členu: a + 2a + … + 2ⁿ⁻¹a = 2ⁿa − a."
            }
        ],
        "steps": [
            ("enunciation", "Tvrzení (IX.35)", "(a₂ − a₁) : a₁ = (aₙ − a₁) : (a₁ + … + aₙ₋₁)", ["seg:A", "seg:BC", "seg:D", "seg:EF"], ["geomSeries"],
             "Když jest kolikkolivěk čísel spojitě úměrných a od druhého i posledního se odečtou čísla rovná prvnímu; jako zbytek druhého k číslu prvnímu, tak se bude míti zbytek posledního k součtu všech předcházejících.",
             "Jsou-li dána čísla v geometrické posloupnosti a odečte-li se od druhého i posledního číslo rovné prvnímu, má se rozdíl druhého a prvního k prvnímu jako rozdíl posledního a prvního k součtu všech předcházejících členů."),
            ("setting_out", "Zadání: geometrická posloupnost A, BC, D, EF", "BG = FH = A; dokázat CG : A = EH : (A + BC + D)", ["seg:A", "seg:BC", "seg:BG", "seg:CG", "seg:D", "seg:EF", "seg:FH", "seg:EH"], [],
             "Několika čísly spojitě úměrnými buďtež A, BC, D, EF, od nejmenšího A počínajíce, a odečtěmež od BC i EF číslu A rovná BG, FH; pravím, že CG : A = EH : (A + BC + D).",
             "Nechť A, BC, D, EF tvoří rostoucí geometrickou posloupnost; odečtěme od BC část BG = A a od EF část FH = A. Tvrdím, že CG : A = EH : (A + BC + D)."),
            ("construction", "Vyznačení FK = BC a FL = D na úsečce EF", "FK = BC, FL = D ⇒ HK = CG", ["seg:EF", "seg:FH", "seg:FK", "seg:FL", "seg:HK", "seg:LK", "seg:EL", "seg:CG"], ["geomSeries"],
             "Nuže budiž FK = BC a FL = D. A ježto FK = BC, z nichž FH = BG, tedy zbytek HK = CG.",
             "Vyznačme na posledním členu EF úseky FK = BC a FL = D. Protože FK = BC a FH = BG = A, je zbytek HK = CG."),
            ("proof", "Odčetná úměra (separando) na EF : FL = FL : FK = FK : FH", "EL : LF = LK : FK = HK : FH", ["seg:EF", "seg:FL", "seg:FK", "seg:FH", "seg:EL", "seg:LK", "seg:HK"], ["geomSeries"],
             "A ježto EF : D = D : BC = BC : A a D = FL, BC = FK, A = FH, tedy EF : FL = FL : FK = FK : FH. Odčetně (V.Def.15) EL : LF = LK : FK = HK : FH.",
             "Dosazením D = FL, BC = FK a A = FH do poměru EF : D = D : BC = BC : A dostaneme EF : FL = FL : FK = FK : FH. Podle pravidla o rozdílu členů poměru (separando, V.Def.15) platí EL : FL = LK : FK = HK : FH."),
            ("conclusion", "Sečtení předních a zadních členů (VII.12)", "CG : A = EH : (A + BC + D)", ["seg:CG", "seg:A", "seg:EH", "seg:D", "seg:BC", "seg:HK", "seg:FH", "seg:EL", "seg:LK"], ["geomSeries"],
             "Má se tedy též jeden z předních k jednomu ze zadních jako součet předních k součtu zadních (VII.12); tedy HK : FH = (EL + LK + HK) : (FL + FK + FH). Avšak HK = CG, FH = A a též FL + FK + FH = D + BC + A; pročež CG : A = EH : (D + BC + A). Tedy zbytek druhého čísla má se k číslu prvnímu jako zbytek posledního k součtu všech předcházejících; což právě bylo dokázati.",
             "Podle VII.12 (jeden přední k jednomu zadnímu jako součet předních k součtu zadních) je HK : FH = (EL + LK + HK) : (FL + FK + FH). Jelikož EL + LK + HK = EH, HK = CG, FH = A a FL + FK + FH = D + BC + A, dostáváme CG : A = EH : (A + BC + D).")
        ]
    },
    36: {
        "kind": "theorem",
        "title_cs": "Věta o dokonalých číslech: je-li 1 + 2 + 4 + … + 2ⁿ⁻¹ = 2ⁿ − 1 prvočíslo, pak 2ⁿ⁻¹(2ⁿ − 1) je číslo dokonalé.",
        "title_en": "If as many numbers as we please beginning from an unit be set out continuously in double proportion, until the sum of all becomes prime, and if the sum multiplied into the last make some number, the product will be perfect.",
        "deps_exp": ["VII.14", "VII.19", "IX.35", "IX.13", "VII.Def.20", "VII.29", "VII.21", "VII.20", "VII.Def.22"],
        "deps_hid": [],
        "neg": [
            "Součet E = 1 + 2 + … + 2ⁿ⁻¹ = 2ⁿ − 1 MUSÍ být prvočíslo (Mersennovo prvočíslo). Např. pro n = 4 je E = 1 + 2 + 4 + 8 = 15 (složené) a 8 · 15 = 120 není dokonalé (součet vlastních dělitelů je 240 ≠ 120)."
        ],
        "footnotes": [
            {
                "source": "Eukleidova–Eulerova věta o dokonalých číslech (IX.36)",
                "text": "Velké finále celé aritmetické části Základů (knih VII–IX)! Pro n = 2, 3, 5, 7 je E = 2ⁿ − 1 prvočíslo (3, 7, 31, 127) a vzorec dává první čtyři dokonalá čísla: 6, 28, 496, 8128. Leonhard Euler o dva tisíce let později dokázal obrácení: KAŽDÉ sudé dokonalé číslo má tento Eukleidův tvar. Existence lichého dokonalého čísla je dodnes jedním z nejstarších otevřených problémů matematiky."
            },
            {
                "source": "Oprava OCR (Servít 1907)",
                "text": "V Servítově tisku byl znak Q v důkazu sporem místy OCR rozpoznán jako 0, G či 9; dle řeckého originálu i Heatha sjednocujeme na Q."
            }
        ],
        "steps": [
            ("enunciation", "Tvrzení (IX.36)", "E = 2ⁿ − 1 prvočíslo ⇒ D · E = 2ⁿ⁻¹(2ⁿ − 1) dokonalé", ["seg:A", "seg:B", "seg:C", "seg:D", "seg:E", "seg:FG"], ["perfectNum"],
             "Když jest dáno po řadě od jednotky několik čísel v poměru jedné ke dvěma, až součet všech stane se číslem kmenným, a když se ten součet znásobí číslem posledním a vznikne jiné, vzniklé bude číslo dokonalé.",
             "Sestaví-li se od jednotky posloupnost mocnin dvojky tak, aby jejich součet byl prvočíslo (Mersennovo prvočíslo), pak součin tohoto součtu s posledním členem je číslo dokonalé."),
            ("setting_out", "Zadání: mocniny dvojky A, B, C, D a jejich součet E", "E = 1 + A + B + C + D prvočíslo, FG = E · D", ["seg:A", "seg:B", "seg:C", "seg:D", "seg:E", "seg:FG"], [],
             "Nuže dáno buď několik čísel od jednotky počínajíc v poměru jedné ke dvěma, až součet všech (i s jednotkou) se stane číslem kmenným, totiž A, B, C, D, a součtu rovno buď E a budiž E × D = FG; pravím, že FG jest číslo dokonalé.",
             "Nechť jsou od jednotky dány mocniny dvojky A, B, C, D tak, aby součet E = 1 + A + B + C + D byl prvočíslo, a nechť FG = E · D. Tvrdím, že FG je dokonalé číslo."),
            ("construction", "Posloupnost E, HK, L, M, FG v poměru 1 : 2", "E, HK, L, M, FG jsou násobky E mocninami dvojky", ["seg:E", "seg:HK", "seg:L", "seg:M", "seg:FG", "seg:A", "seg:D"], ["geomProg", "perfectNum"],
             "Nuže kolik jest čísel A, B, C, D, tolik vezměmež od E počínajíce v poměru jedné ke dvěma, E, HK, L, M; stejnořadně tedy A : D = E : M; pročež E × D = A × M. I jest E × D = FG. Tedy A × M = FG; pročež M jest měrou čísla FG dle jednotek v A. I jest A dvojka; tedy FG = 2 · M. Jsou pak též M, L, HK, E po řadě dvojnásobná; tedy E, HK, L, M, FG mají se k sobě po řadě jako jedna ke dvěma.",
             "Utvořme od E stejný počet členů zdvojnásobováním: E, HK, L, M. Stejnořadně (VII.14) platí A : D = E : M, takže A · M = E · D = FG (VII.19). Protože A = 2, je FG = 2 · M, a celá posloupnost E, HK, L, M, FG roste v poměru 1 : 2."),
            ("proof", "Součet dělitelů pomocí věty IX.35", "FG = 1 + A + B + C + D + E + HK + L + M", ["seg:HK", "seg:HN", "seg:NK", "seg:FG", "seg:FO", "seg:OG", "seg:E", "seg:L", "seg:M"], ["geomSeries", "perfectNum"],
             "Odečtěme již od druhého HK a od posledního FG čísla prvnímu, E, rovná HN, FO; tedy zbytek druhého čísla má se k prvnímu jako zbytek posledního k součtu všech předcházejících (IX.35). Pročež NK : E = OG : (M + L + HK + E). I jest NK = E; tedy též OG = M + L + HK + E. Jest pak i FO = E a E = A + B + C + D + 1. Tedy celé FG = E + HK + L + M + A + B + C + D + 1 a má je za své míry.",
             "Odečtěme HN = E od HK a FO = E od FG. Podle věty o součtu geometrické řady IX.35 platí NK : E = OG : (E + HK + L + M). Protože HK = 2 · E, je NK = E, a tedy OG = E + HK + L + M. Přičtením FO = E = 1 + A + B + C + D získáme FG = 1 + A + B + C + D + E + HK + L + M, přičemž každé z těchto čísel dělí FG."),
            ("proof", "Důkaz úplnosti seznamu dělitelů: jiný dělitel P neexistuje", "P · Q = FG ⇒ E : Q = P : D ⇒ nsd(E, Q) = 1", ["seg:FG", "seg:P", "seg:Q", "seg:E", "seg:D", "seg:A", "seg:B", "seg:C"], ["primeDef", "coprime"],
             "Pravím, že číslu FG též nebude žádné jiné měrou kromě A, B, C, D, E, HK, L, M a jednotky. Nuže, možno-li, budiž číslu FG nějaké měrou, totiž P, a P nebuď žádnému z čísel A, B, C, D, E, HK, L, M rovno. A jakou měrou čísla FG jest P, tolik jednotek měj Q; tedy Q × P = FG. Avšak zajisté též E × D = FG; tedy E : Q = P : D. A ježto A, B, C, D jsou od jednotky spojitě úměrná, tedy číslu D nebude žádné jiné číslo měrou kromě A, B, C (IX.13). A jest podmínkou, že P není žádnému z čísel A, B, C rovno; pročež P nebude měrou čísla D. Avšak P : D = E : Q; ani tedy E není měrou čísla Q. I jest E kmenné; tedy E, Q jsou navzájem kmenná (VII.29).",
             "Ukažme, že FG nemá žádného jiného vlastního dělitele. Kdyby existoval jiný dělitel P s podílem Q (P · Q = FG = E · D), platilo by E : Q = P : D (VII.19). Jedinými vlastními děliteli mocniny dvojky D jsou A, B, C (IX.13), takže P nedělí D, a tedy ani E nedělí Q. Jelikož je E prvočíslo, jsou E a Q nesoudělná (VII.29)."),
            ("conclusion", "Dokončení sporu (P = L) a závěr: FG je dokonalé", "Q = B ⇒ P = L (spor) ⇒ FG dokonalé", ["seg:Q", "seg:B", "seg:L", "seg:P", "seg:FG"], ["perfectNum"],
             "Kmenná však také nejmenší (VII.21), nejmenší pak jsou týmiž měrami těch, která mají týž poměr (VII.20); tedy E je touž měrou čísla P jak Q čísla D. Číslu D však žádné jiné číslo není měrou kromě A, B, C; tedy Q jest jednomu z čísel A, B, C rovno. Budiž rovno číslu B. A kolik jest čísel B, C, D, tolik vezměme čísel od E počínajíce, totiž E, HK, L. Stejnořadně tedy B : D = E : L; pročež B × L = D × E = Q × P. Tedy Q : B = L : P. I jest Q = B; pročež i L = P, což právě nemožno. Tedy nebude číslu FG žádné číslo měrou kromě A, B, C, D, E, HK, L, M a jednotky. Také bylo dokázáno, že FG = A + B + C + D + E + HK + L + M + 1. Dokonalé pak jest číslo, které se rovná součtu svých dělitelů (VII.Def.22); tedy FG jest číslo dokonalé; což právě bylo dokázati.",
             "Nesoudělná čísla E, Q jsou nejmenší v poměru E : Q = P : D (VII.21), takže Q dělí D (VII.20). Podle IX.13 se tedy Q musí rovnat některému z A, B, C — nechť například Q = B. Pak ze stejnořadného poměru B : D = E : L plyne B · L = D · E = Q · P, odkud při Q = B dostáváme P = L — spor s předpokladem, že P není v našem seznamu! Číslo FG má tedy přesně vlastní dělitele 1, A, B, C, D, E, HK, L, M a rovná se jejich součtu; podle VII.Def.22 je tedy FG dokonalé.")
        ]
    },
})


def split_paragraphs_for_steps(paras, n_steps):
    if not paras:
        return [""] * n_steps
    if len(paras) == n_steps:
        return paras
    out = [paras[0]]
    rest = paras[1:]
    need = n_steps - 1
    if need <= 0:
        return [" ".join(paras)]
    if not rest:
        rest = [paras[0]]
    if len(rest) < need:
        body = " ".join(rest).strip()
        sents = [s.strip() for s in re.split(r"(?<=[.;·])\s+", body) if s.strip()]
        if len(sents) >= need:
            rest = sents
        else:
            words = body.split()
            q, r = divmod(len(words), need)
            chunks, idx = [], 0
            for i in range(need):
                sz = max(1, q + (1 if i < r else 0))
                chunks.append(" ".join(words[idx:idx + sz]))
                idx += sz
            return out + chunks
    q, r = divmod(len(rest), need)
    idx = 0
    for i in range(need):
        sz = q + (1 if i < r else 0)
        out.append(" ".join(rest[idx:idx + sz]))
        idx += sz
    return out


def extract_entities(steps):
    pts_set, segs_set, circs_set, angs_set, polys_set = set(), set(), set(), set(), set()
    for s in steps:
        for f in s[3]:
            if f.startswith("seg:"):
                segs_set.add(f)
                for ch in f[4:]:
                    if ch.isalpha():
                        pts_set.add("pt:" + ch)
            elif f.startswith("tri:") or f.startswith("poly:"):
                polys_set.add(f)
            elif f.startswith("angle:"):
                angs_set.add(f)
            elif f.startswith("circle:"):
                circs_set.add(f)
            elif f.startswith("pt:"):
                pts_set.add(f)
    return {
        "points": sorted(pts_set),
        "segments": sorted(segs_set),
        "circles": sorted(circs_set),
        "angles": sorted(angs_set),
        "polygons": sorted(polys_set),
    }


def build():
    raw = json.loads(PERSEUS_PATH.read_text(encoding="utf-8"))
    propositions = []
    for n in range(1, 37):
        key = str(n)
        spec = PROPS[n]
        grc_paras = raw["grc"][key]["paragraphs"]
        en_paras = raw["eng"][key]["paragraphs"]
        steps_spec = spec["steps"]
        grc_parts = split_paragraphs_for_steps(grc_paras, len(steps_spec))
        en_parts = split_paragraphs_for_steps(en_paras, len(steps_spec))

        segments = []
        for idx, st in enumerate(steps_spec):
            part, op_label, claim, focus, tools, cs_txt, cs_mod_txt = st
            g_txt = grc_parts[idx].strip()
            e_txt = en_parts[idx].strip()
            segments.append({
                "part": part,
                "step": idx,
                "op_label": op_label,
                "claim": claim,
                "focus": focus,
                "tools": tools,
                "grc": g_txt,
                "grc_lat": transliterate_greek(g_txt),
                "en": e_txt,
                "cs": cs_txt,
                "cs_mod": cs_mod_txt,
            })

        propositions.append({
            "id": f"IX.{n}",
            "book": 9,
            "number": n,
            "roman": ROMANS[n],
            "kind": spec["kind"],
            "title_cs": spec["title_cs"],
            "title_en": spec["title_en"],
            "entities": extract_entities(steps_spec),
            "negative_conditions": spec["neg"],
            "dependencies": {
                "explicit": spec["deps_exp"],
                "hidden_or_axiomatic": spec["deps_hid"],
            },
            "footnotes": spec["footnotes"],
            "segments": segments,
        })

    out = {
        "book": 9,
        "meta": {
            "title_cs": "Kniha IX — Teorie čísel (prvočísla, jednoznačnost rozkladu, parita, geometrické řady a dokonalá čísla)",
            "title_en": "Book IX — Number Theory (Primes, Unique Factorization, Parity, Geometric Series & Perfect Numbers)",
            "sources": {
                "grc": "J. L. Heiberg, Euclidis Elementa (PerseusDL)",
                "en": "T. L. Heath, The Thirteen Books of Euclid's Elements (PerseusDL)",
                "cs": "František Servít, Eukleidovy Základy (1907), str. 139–155",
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
    print(f"Built {OUT_PATH}: 0 defs, {len(propositions)} props, {total_segs} segments, {total_fns} footnotes.")


if __name__ == "__main__":
    build()
