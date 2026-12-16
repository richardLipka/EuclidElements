"""
Gold-standard builder for Book V (Eudoxus' Theory of Proportions: 18 Definitions + 25 Propositions V.1–V.25).
Combines:
  - Authentic Perseus Heiberg Greek (`grc`) + academic transliteration (`grc_lat`) + Heath English (`en`)
  - Clean, verified František Servít (1907) Czech (`cs`) from OCR pages 38L–45R
  - Modernized Czech (`cs_mod`), atomic step decomposition (`op_label`, `claim`, `focus`, `tools`),
    scholarly footnotes, negative conditions, dependencies, and full geometric/magnitude entities.
"""
import json
import re
from pathlib import Path

from greek_translit import transliterate_greek

PERSEUS_PATH = Path("data/book5_grc_eng.json")
OUT_PATH = Path("data/book5_aligned.json")

ROMANS = [
    "", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X",
    "XI", "XII", "XIII", "XIV", "XV", "XVI", "XVII", "XVIII", "XIX", "XX",
    "XXI", "XXII", "XXIII", "XXIV", "XXV"
]

# 18 Book V Definitions (verified 1907 Servít + modernized Czech)
DEFS_CS = {
    1: (
        "Dílem veličiny větší jest veličina menší, když veličinu větší doměřuje.",
        "Menší veličina je dílem (dělitelem) větší veličiny, jestliže větší veličinu beze zbytku měří (tj. větší je celočíselným násobkem menší)."
    ),
    2: (
        "Násobkem pak veličiny menší jest větší, když ji menší doměřuje.",
        "Větší veličina je násobkem menší veličiny, jestliže ji menší veličina beze zbytku měří."
    ),
    3: (
        "Poměrem jest nějaký vztah dvou stejnorodých veličin dle jejich kolikosti.",
        "Poměr je vzájemný vztah dvou veličin téhož druhu (např. dvou délek či dvou obsahů) vzhledem k jejich velikosti."
    ),
    4: (
        "Pravíme, že k sobě mají poměr veličiny, které násobeny jsouce mohou býti jedna druhé větší.",
        "Dvě veličiny mají k sobě poměr, jestliže každá z nich může po vhodném celočíselném znásobení převýšit druhou (Archimedův axiom)."
    ),
    5: (
        "Pravíme, že jsou veličiny v témž poměru k sobě, první ke druhé, a třetí ke čtvrté, když stejné násobky veličiny první a třetí nad stejné násobky druhé a čtvrté jsou dle jakékoli násobnosti buď jeden nad druhý zároveň větší buď zároveň stejné buď zároveň menší, jsouce vzaty ve vzájemném pořádku.",
        "První veličina má ke druhé stejný poměr jako třetí ke čtvrté (A : B = C : D), jestliže pro libovolná přirozená čísla m, n platí současně: m·A > n·B ⇔ m·C > n·D, m·A = n·B ⇔ m·C = n·D a m·A < n·B ⇔ m·C < n·D (Eudoxovo kritérium rovnosti poměrů)."
    ),
    6: (
        "Veličiny mající týž poměr nazývejme úměrou (úměrnými).",
        "Veličiny, které mají stejný poměr, nazýváme úměrnými (tvoří úměru)."
    ),
    7: (
        "Když ze stejných násobků násobek veličiny první jest větší než násobek druhé, násobek třetí však není větší než násobek čtvrté, tehdy pravíme, že první ke druhé jest v poměru větším než třetí ke čtvrté.",
        "Existují-li přirozená čísla m, n taková, že m·A > n·B, avšak současně m·C ≤ n·D, říkáme, že první veličina má ke druhé větší poměr než třetí ke čtvrté (A : B > C : D)."
    ),
    8: (
        "Úměra o trojím členství jest nejmenší.",
        "Nejmenší možná úměra má tři členy (spojitá úměra A : B = B : C)."
    ),
    9: (
        "Když jsou tři veličiny úměrou, pravíme, že se má první ke třetí jako dvojmoc první ke dvojmoci druhé.",
        "Jsou-li tři veličiny spojitě úměrné (A : B = B : C), říkáme, že první má ke třetí dvojnásobný (kvadratický) poměr než ke druhé (A : C = A² : B²)."
    ),
    10: (
        "Když pak jsou čtyři veličiny (spojitě) úměrou, první má se ke čtvrté jako trojmoc první k trojmoci druhé, a tak stále po řadě týmž způsobem, jakoukoli máme úměru.",
        "Jsou-li čtyři veličiny spojitě úměrné (A : B = B : C = C : D), má první ke čtvrté trojnásobný (kubický) poměr než ke druhé (A : D = A³ : B³), a obdobně pro libovolný počet členů."
    ),
    11: (
        "Pravíme, že souhlasnými veličinami (členy) jsou přední s předními a zadní se zadními.",
        "Odpovídajícími (homologními) členy úměry A : B = C : D nazýváme přední členy (A, C) navzájem a zadní členy (B, D) navzájem."
    ),
    12: (
        "Střídavým poměrem je sdružení členu předního s předním a zadního se zadním.",
        "Střídavý poměr (alternando) vznikne z úměry A : B = C : D spojením předního členu s předním a zadního se zadním: A : C = B : D."
    ),
    13: (
        "Zpětným poměrem je sdružení zadního na místě předním s předním na místě zadním.",
        "Obrácený poměr (invertendo) vznikne z A : B = C : D záměnou předního a zadního členu: B : A = D : C."
    ),
    14: (
        "Součetným poměrem je sdružení předního a spolu zadního se zadním samým.",
        "Součtový poměr (componendo) spojuje součet předního a zadního členu se zadním členem: (A + B) : B = (C + D) : D."
    ),
    15: (
        "Rozdílovým poměrem jest sdružení rozdílu, oč přední člen je větší zadního, se zadním samým.",
        "Rozdílový poměr (separando) spojuje přebytek předního členu nad zadním se zadním členem: (A − B) : B = (C − D) : D."
    ),
    16: (
        "Zvratným poměrem je sdružení členu prvního s rozdílem, oč přední člen je větší zadního.",
        "Zvratný poměr (convertendo) spojuje přední člen s jeho přebytkem nad zadním členem: A : (A − B) = C : (C − D)."
    ),
    17: (
        "Stejnořadným poměrem jest, jest-li více členův a jiné jim počtem rovné a berou-li se po dvou v témž poměru, když se má jako v prvních členech první k poslednímu, tak ve druhých členech první k poslednímu; nebo jinak: sdružení krajních s vypuštěním středních.",
        "Poměr krajních členů (ex aequali): máme-li dvě řady stejně mnoha veličin A, B, C a D, E, F se stejnými poměry sousedních dvojic (A : B = D : E, B : C = E : F), vyjadřuje poměr prvního členu k poslednímu v obou řadách (A : C = D : F)."
    ),
    18: (
        "Nestejnořadným poměrem jest, když jsou tři členy a jiné jim počtem rovné a jako v prvních členech má se přední k zadnímu, tak ve druhých členech přední k zadnímu a jako v prvních členech zadní k jinému, tak ve druhých členech jiný ku přednímu.",
        "Překřížená (nestejnořadná) úměra nastává u dvou trojic A, B, C a D, E, F tehdy, když A : B = E : F a B : C = D : E."
    ),
}

# Curated Gold Book V Propositions (V.1–V.25)
# Each entry: title_cs, title_en, kind, neg, deps_exp, deps_hid, footnotes, steps: list of (part, op_label, claim, focus, tools, cs, cs_mod)
PROPS = {
    1: {
        "title_cs": "Jsou-li jakékoli veličiny stejnými násobky stejně mnoha jiných veličin, je jejich součet týmž násobkem součtu těchto veličin (distributivita m·E + m·F = m·(E + F)).",
        "title_en": "If any number of magnitudes be equimultiples of as many other magnitudes, their sum is the same multiple of the sum of the others.",
        "kind": "theorem",
        "neg": ["Veličiny musí být stejnorodé, aby je bylo možno sčítat.", "Násobnost m musí být stejné kladné celé číslo pro všechny dvojice."],
        "deps_exp": ["Def.V.2"],
        "deps_hid": ["I.C.N.2"],
        "footnotes": [
            {"step": 0, "source": "Matematická poznámka", "text": "Moderně věta vyjadřuje distributivní zákon násobení celým číslem vůči sčítání veličin: m·E + m·F = m·(E + F)."},
            {"step": 2, "source": "Servít (1907)", "text": "Servít znázorňuje obecné veličiny vodorovnými úsečkami AB, CD a jejich díly E, F; rozdělením na stejně mnoho dílů dokazuje rovnost násobnosti bez použití moderní algebry."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "m·E + m·F = m·(E + F)", [], [],
             "Když několik veličin několika veličin počtem stejných jest každá každé stejným násobkem, jakým násobkem jest jedna jedné, takým bude i součet součtu.",
             "Jsou-li jakékoli veličiny po řadě stejnými násobky stejně mnoha jiných veličin, je součet prvních veličin týmž násobkem součtu druhých veličin."),
            ("setting_out", "Zadání veličin AB, CD a E, F", "AB = m·E, CD = m·F", ["seg:AB", "seg:CD", "seg:E", "seg:F"], ["equimultiple"],
             "Buď několik veličin AB, CD několika veličin počtem stejných E, F každá každé stejným násobkem; pravím, že, jakým násobkem jest AB veličiny E, takovým bude AB + CD součtu E + F.",
             "Nechť jsou veličiny AB a CD stejnými násobky veličin E a F; tvrdím, že součet AB + CD je týmž násobkem součtu E + F, jakým je AB veličiny E."),
            ("construction", "Rozdělení na stejné díly", "AB = AG + GB, CD = CH + HD", ["seg:AG", "seg:GB", "seg:CH", "seg:HD"], ["equimultiple"],
             "Neboť ježto AB je stejným násobkem veličiny E jako CD veličiny F, tedy kolik v AB jest veličin stejných s E, tolik i v CD stejných s F. Rozdělme AB na veličiny stejné s E, totiž AG, GB; CD pak na veličiny stejné s F, totiž CH, HD; bude zajisté počet veličin AG, GB počtu CH, HD roven.",
             "Protože AB a CD jsou stejnými násobky E a F, obsahuje AB stejně mnoho dílů rovných E jako CD dílů rovných F. Rozdělme AB na díly AG, GB rovné E a CD na díly CH, HD rovné F; obě rozdělení mají týž počet dílů."),
            ("proof", "Párování a sčítání dílů", "AG + CH = E + F, GB + HD = E + F", ["seg:AG", "seg:CH", "seg:GB", "seg:HD", "seg:E", "seg:F"], ["equimultiple"],
             "A ježto AG = E a CH = F, tedy AG + CH = E + F. Z téže příčiny GB = E a GB + HD = E + F. Tedy kolik veličin jest v AB stejných s E, tolikéž i v AB + CD stejných s E + F. Tedy jakým násobkem jest AB veličiny E, takovým bude též AB + CD veličiny E + F.",
             "Protože AG = E a CH = F, platí AG + CH = E + F (C.N.2); obdobně GB + HD = E + F. V součtu AB + CD je tedy přesně tolik dvojic rovných E + F, kolik dílů rovných E je v AB."),
            ("conclusion", "Závěr", "AB + CD = m·(E + F)", ["seg:AB", "seg:CD", "seg:E", "seg:F"], ["equimultiple"],
             "Tedy když několik veličin několika veličin — —.",
             "Součet AB + CD je tedy týmž násobkem součtu E + F, jakým je AB veličiny E, což bylo třeba dokázat.")
        ]
    },
    2: {
        "title_cs": "Je-li první veličina týmž násobkem druhé jako třetí čtvrté a pátá týmž násobkem druhé jako šestá čtvrté, je i součet první a páté týmž násobkem druhé jako součet třetí a šesté čtvrté.",
        "title_en": "If a first magnitude be the same multiple of a second that a third is of a fourth, and a fifth also be the same multiple of the second that a sixth is of the fourth, the sum of the first and fifth will also be the same multiple of the second that the sum of the third and sixth is of the fourth.",
        "kind": "theorem",
        "neg": ["První a pátá veličina musí být násobky téže druhé veličiny C; třetí a šestá téže čtvrté veličiny F."],
        "deps_exp": ["Def.V.2"],
        "deps_hid": ["I.C.N.2"],
        "footnotes": [
            {"step": 0, "source": "Matematická poznámka", "text": "Algebraicky jde o distributivitu násobnosti: (m·C + n·C) = (m + n)·C současně s (m·F + n·F) = (m + n)·F."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "(m + n)·C a (m + n)·F jsou stejné násobky", [], [],
             "Když první veličina je stejným násobkem druhé jako třetí čtvrté a pátá stejným násobkem druhé jako šestá čtvrté, též součet prvé s pátou bude stejným násobkem druhé jako součet třetí se šestou čtvrté.",
             "Je-li první veličina týmž násobkem druhé jako třetí čtvrté a pátá týmž násobkem druhé jako šestá čtvrté, pak i součet první a páté je týmž násobkem druhé jako součet třetí a šesté čtvrté."),
            ("setting_out", "Zadání násobků AB, BG a DE, EH", "AB = m·C, DE = m·F; BG = n·C, EH = n·F", ["seg:AB", "seg:BG", "seg:DE", "seg:EH", "seg:C", "seg:F"], ["equimultiple"],
             "Nuže buď první AB stejným násobkem druhé C jako třetí DE čtvrté veličiny F a buď také pátá BG stejným násobkem druhé veličiny C jako šestá EH čtvrté F; pravím, že též součet první a páté AG bude stejným násobkem veličiny druhé C jako součet třetí a šesté DH veličiny čtvrté F.",
             "Nechť AB je týmž násobkem C jako DE veličiny F, a nechť BG je týmž násobkem C jako EH veličiny F; tvrdím, že celek AG = AB + BG je týmž násobkem C jako celek DH = DE + EH veličiny F."),
            ("proof", "Sečtení počtu dílů v celcích AG a DH", "Počet dílů C v AG = počet dílů F v DH", ["seg:AG", "seg:DH", "seg:C", "seg:F"], ["equimultiple"],
             "Neboť ježto AB je stejným násobkem veličiny C jako DE veličiny F, tedy kolik dílů má AB stejných s C, tolik též DE stejných s F. Z téže příčiny ovšem kolik má jich BG stejných s C, tolik též EH stejných s F; tedy kolik je v celku AG stejných s C, tolik též v celku DH stejných s F; jakým tedy násobkem jest AG veličiny C, takovým bude též DH veličiny F.",
             "Protože AB obsahuje stejně mnoho dílů rovných C jako DE dílů rovných F a totéž platí pro BG a EH, obsahuje po sečtení celý úsek AG přesně tolik dílů rovných C, kolik dílů rovných F obsahuje celý úsek DH."),
            ("conclusion", "Závěr", "AG = (m+n)·C, DH = (m+n)·F", ["seg:AG", "seg:DH", "seg:C", "seg:F"], ["equimultiple"],
             "Tedy též součet první a páté AG bude stejným násobkem veličiny C jako třetí a šesté DH veličiny F. Když tedy první veličina je stejným násobkem — —.",
             "Součet AG je tedy týmž násobkem veličiny C jako součet DH veličiny F, což bylo třeba dokázat.")
        ]
    },
    3: {
        "title_cs": "Je-li první veličina týmž násobkem druhé jako třetí čtvrté a vezmeme-li stejné násobky první a třetí, jsou tyto nové násobky opět stejnými násobky druhé a čtvrté.",
        "title_en": "If a first magnitude be the same multiple of a second that a third is of a fourth, and if equimultiples be taken of the first and third, then also ex aequali the magnitudes taken will be equimultiples respectively, the one of the second and the other of the fourth.",
        "kind": "theorem",
        "neg": ["Násobnosti k i m musí být kladná celá čísla."],
        "deps_exp": ["V.2"],
        "deps_hid": ["Def.V.2"],
        "footnotes": [
            {"step": 0, "source": "Matematická poznámka", "text": "Algebraicky jde o asociativitu celočíselného násobení: k·(m·B) = (k·m)·B současně s k·(m·D) = (k·m)·D."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "k·(m·B) a k·(m·D) jsou stejné násobky B a D", [], [],
             "Když první veličina je stejným násobkem druhé jako třetí čtvrté a vezmeme stejný násobek první a třetí, bude též z obdržených po řadě násobků první stejným násobkem druhé jako druhý čtvrté.",
             "Je-li první veličina týmž násobkem druhé jako třetí čtvrté a vezmeme-li stejné násobky první a třetí, jsou i výsledné veličiny po řadě stejnými násobky druhé a čtvrté."),
            ("setting_out", "Zadání A = m·B, C = m·D a násobků EF, GH", "EF = k·A, GH = k·C", ["seg:A", "seg:B", "seg:C", "seg:D", "seg:EF", "seg:GH"], ["equimultiple"],
             "Nuže buď první A stejným násobkem druhé B jako třetí C čtvrté D a za stejné násobky veličin A, C vezměme EF, GH; pravím, že EF je stejným násobkem veličiny B jako GH veličiny D.",
             "Nechť A je týmž násobkem B jako C veličiny D, a nechť EF a GH jsou stejnými násobky A a C; tvrdím, že EF je týmž násobkem B jako GH veličiny D."),
            ("construction", "Rozdělení EF a GH na díly A a C", "EF = EK + KF, GH = GL + LH", ["seg:EK", "seg:KF", "seg:GL", "seg:LH"], ["equimultiple"],
             "Neboť ježto EF je stejným násobkem veličiny A jako GH veličiny C, tedy kolik dílů má EF stejných s A, tolik též GH stejných s C. Rozdělme EF na EK, KF stejné s A, GH pak na GL, LH stejné s C; bude zajisté počet EK, KF s počtem GL, LH stejný.",
             "Rozdělme EF na díly EK, KF rovné A a GH na stejně mnoho dílů GL, LH rovných C."),
            ("proof", "Opakované použití věty V.2", "EF = (k·m)·B, GH = (k·m)·D", ["seg:EF", "seg:GH", "seg:B", "seg:D"], ["equimultiple"],
             "A ježto A je stejným násobkem veličiny B jako C veličiny D, avšak EK = A a GL = C, tedy EK je stejným násobkem veličiny B jako GL veličiny D. Z téže příčiny ovšem KF je stejným násobkem veličiny B jako LH veličiny D. Ježto tedy první EK je stejným násobkem veličiny druhé B jako třetí GL čtvrté D, jest pak i pátá KF stejným násobkem druhé B jako šestá LH čtvrté D, tedy též součet první a páté EF je stejným násobkem druhé B jako součet třetí a šesté GH čtvrté D (V. II.).",
             "Každý díl EK (= A) je týmž násobkem B jako odpovídající díl GL (= C) veličiny D, a totéž platí pro KF a LH. Opakovaným použitím věty V.2 jsou proto celé součty EF a GH stejnými násobky B a D."),
            ("conclusion", "Závěr", "EF : B = GH : D (stejná násobnost)", ["seg:EF", "seg:GH", "seg:B", "seg:D"], ["equimultiple"],
             "Když tedy první veličina je stejným násobkem — —.",
             "Násobky EF a GH jsou tedy po řadě stejnými násobky veličin B a D, což bylo třeba dokázat.")
        ]
    },
    4: {
        "title_cs": "Platí-li A : B = C : D, mají i libovolné stejné násobky předních členů ke stejným násobkům zadních členů týž poměr (m·A : n·B = m·C : n·D).",
        "title_en": "If a first magnitude have to a second the same ratio as a third to a fourth, any equimultiples whatever of the first and third will also have the same ratio to any equimultiples whatever of the second and fourth respectively.",
        "kind": "theorem",
        "neg": ["Pro první dva a pro druhé dva členy musí být použity stejné násobnosti (m pro A, C a n pro B, D)."],
        "deps_exp": ["Def.V.5", "V.3"],
        "deps_hid": [],
        "footnotes": [
            {"step": 0, "source": "Matematická poznámka", "text": "První věta Knihy V využívající přímo Eudoxovo kritérium rovnosti poměrů (Def. V.5): z A : B = C : D plyne (m·A) : (n·B) = (m·C) : (n·D)."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "A : B = C : D ⇒ m·A : n·B = m·C : n·D", [], [],
             "Když se má první veličina ke druhé jako třetí ke čtvrté, též stejné násobky první a třetí ke stejným násobkům druhé a čtvrté dle jakékoli násobnosti budou, po řadě vzaty jsouce, míti týž poměr.",
             "Má-li první veličina ke druhé týž poměr jako třetí ke čtvrté, mají i libovolné stejné násobky první a třetí k libovolným stejným násobkům druhé a čtvrté opět týž poměr."),
            ("setting_out", "Zadání A : B = C : D a násobků E, F, G, H", "E = m·A, F = m·C; G = n·B, H = n·D", ["seg:A", "seg:B", "seg:C", "seg:D", "seg:E", "seg:F", "seg:G", "seg:H"], ["equimultiple"],
             "Nuže buď A : B = C : D a vezměme veličin A, C stejné násobky E, F a veličin B, D jiné jakékoli stejné násobky G, H; pravím, že E : G = F : H.",
             "Nechť A : B = C : D; vezměme stejné násobky E, F veličin A, C a jiné libovolné stejné násobky G, H veličin B, D. Tvrdím, že E : G = F : H."),
            ("construction", "Vytvoření násobků K, L a M, N pro test Def. V.5", "K = p·E, L = p·F; M = q·G, N = q·H", ["seg:K", "seg:L", "seg:M", "seg:N"], ["equimultiple"],
             "Nuže vezměme veličin E, F stejné násobky K, L a veličin G, H jiné jakékoli stejné násobky M, N.",
             "Pro ověření poměru podle Def. V.5 vezměme libovolné stejné násobky K, L veličin E, F a jiné libovolné stejné násobky M, N veličin G, H."),
            ("proof", "Složení násobků (V.3) a Eudoxovo kritérium (Def. V.5)", "K ⋚ M ⇔ L ⋚ N ⇒ E : G = F : H", ["seg:K", "seg:L", "seg:M", "seg:N", "seg:E", "seg:F", "seg:G", "seg:H"], ["equimultiple", "ratioDef5"],
             "A ježto E je stejným násobkem veličiny A jako F veličiny C a za stejné násobky veličin E, F jsme vzali K, L, tedy stejnými násobky jsou K veličiny A a L veličiny C. Z téže příčiny ovšem je stejným násobkem M veličiny B jako N veličiny D. A ježto A : B = C : D a K, L vzaty jsou za stejné násobky veličin A, C a za jiné jakékoli stejné násobky veličin B, D vzaty M, N, jest-li ovšem K > M, je též L > N, pakli stejné ono, stejné toto, pakli menší ono, menší toto. I jsou K, L veličin E, F stejnými násobky, jako M, N jinými nahodilými stejnými násobky veličin G, H; tedy E : G = F : H (srv. V. III.).",
             "Podle věty V.3 jsou K, L stejnými násobky A, C a M, N stejnými násobky B, D. Protože A : B = C : D, platí podle Def. V.5 současně K > M ⇔ L > N, K = M ⇔ L = N a K < M ⇔ L < N. Tím splňují E, G, F, H kritérium Def. V.5, takže E : G = F : H."),
            ("conclusion", "Závěr", "E : G = F : H", ["seg:E", "seg:G", "seg:F", "seg:H"], ["ratioDef5"],
             "Když se má tedy první veličina ke druhé — —.",
             "Stejné násobky E, F mají tedy k násobkům G, H týž poměr, což bylo třeba dokázat.")
        ]
    },
    5: {
        "title_cs": "Je-li veličina týmž násobkem druhé veličiny jako odečtená část odečtené části, je i zbytek týmž násobkem zbytku (m·CD − m·CF = m·(CD − CF)).",
        "title_en": "If a magnitude be the same multiple of a magnitude that a part subtracted is of a part subtracted, the remainder will also be the same multiple of the remainder that the whole is of the whole.",
        "kind": "theorem",
        "neg": ["Odečtené části AE a CF musí být ostře menší než celky AB a CD."],
        "deps_exp": ["V.1"],
        "deps_hid": ["I.C.N.3"],
        "footnotes": [
            {"step": 0, "source": "Matematická poznámka", "text": "Distributivita násobení vůči rozdílu: je-li AB = m·CD a AE = m·CF, pak EB = m·FD. Eukleides se vyhýbá záporným veličinám zavedením pomocné veličiny CG (takové, že EB = m·CG) a využitím věty V.1."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "m·CD − m·CF = m·FD", [], [],
             "Když jest veličina veličiny stejným násobkem jako část odečtená odečtené, též zbytek zbytku bude stejným násobkem jakým celá celé.",
             "Je-li celek týmž násobkem celku jako odečtená část odečtené části, pak je i zbytek týmž násobkem zbytku jako celek celku."),
            ("setting_out", "Zadání AB = m·CD, AE = m·CF", "EB = AB − AE, FD = CD − CF", ["seg:AB", "seg:AE", "seg:EB", "seg:CD", "seg:CF", "seg:FD"], ["equimultiple"],
             "Nuže buď AB veličiny CD stejným násobkem jako část odečtená AE odečtené CF; pravím, že též zbytek EB bude stejným násobkem zbytku FD jako celek AB celku CD.",
             "Nechť AB je týmž násobkem CD jako odečtená část AE části CF; tvrdím, že zbytek EB je týmž násobkem zbytku FD jako celek AB celku CD."),
            ("construction", "Pomocná veličina CG pro zbytek EB", "EB = m·CG ⇒ AB = m·GF", ["seg:CG", "seg:GF", "seg:EB"], ["equimultiple"],
             "Nuže jakým násobkem jest AE veličiny CF, takovým násobkem buď též EB veličiny CG.",
             "Zvolme pomocnou veličinu CG tak, aby zbytek EB byl týmž násobkem CG, jakým je AE veličiny CF."),
            ("proof", "Aplikace V.1 a rovnost GC = FD", "GF = CD ⇒ GC = FD ⇒ EB = m·FD", ["seg:GF", "seg:CD", "seg:CG", "seg:FD", "seg:EB"], ["equimultiple"],
             "A ježto AE je stejným násobkem veličiny CF jako EB veličiny GC, tedy AE je stejným násobkem veličiny CF jako AB veličiny GF (V. I.). Jest pak AE vzato za stejný násobek veličiny CF jako AB veličiny CD. Tedy AB je stejným násobkem veličiny GF i CD; tedy GF = CD. Odečtěme společné CF; tedy zbývající GC = FD. A ježto AE je stejným násobkem veličiny CF jako EB veličiny GC a GC = DF, tedy AE bude stejným násobkem veličiny CF jako EB veličiny FD. AE však vzato za stejný násobek veličiny CF jako AB veličiny CD; tedy EB je stejným násobkem veličiny FD jako AB veličiny CD.",
             "Podle věty V.1 je pak celek AB (= AE + EB) týmž násobkem součtu GF (= GC + CF) jako AE veličiny CF. Jelikož však AB je týmž násobkem i celku CD, musí platit GF = CD. Odečtením společné části CF dostaneme GC = FD (C.N.3), a tedy EB je týmž násobkem zbytku FD jako AB celku CD."),
            ("conclusion", "Závěr", "EB = m·FD", ["seg:EB", "seg:FD", "seg:AB", "seg:CD"], ["equimultiple"],
             "Tedy také zbytek EB bude stejným násobkem veličiny FD jako celek AB celku CD. Když je tedy veličina veličiny stejným násobkem — —.",
             "Zbytek EB je tedy týmž násobkem zbytku FD jako celek AB celku CD, což bylo třeba dokázat.")
        ]
    },
    6: {
        "title_cs": "Jsou-li dvě veličiny stejnými násobky dvou jiných veličin a odečtené části jsou rovněž stejnými násobky týchž veličin, jsou zbytky buď rovny těmto veličinám, nebo jsou jejich stejnými násobky.",
        "title_en": "If two magnitudes be equimultiples of two magnitudes, and any magnitudes subtracted from them be equimultiples of the same, the remainders also are either equal to the same or equimultiples of them.",
        "kind": "theorem",
        "neg": ["Násobnost odečtené části musí být ostře menší než násobnost celku (m > n)."],
        "deps_exp": ["V.2"],
        "deps_hid": ["I.C.N.3"],
        "footnotes": [
            {"step": 0, "source": "Matematická poznámka", "text": "Algebraicky: (m·E − n·E) = (m − n)·E současně s (m·F − n·F) = (m − n)·F. Případ m − n = 1 Eukleides odděluje, protože 1 nepokládal za násobek v užším smyslu."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "m·E − n·E a m·F − n·F jsou buď E, F nebo (m−n)·E, (m−n)·F", [], [],
             "Když jsou dvě veličiny dvou veličin stejnými násobky a nějaké části od nich odečtené jsou týchž veličin (druhých) stejnými násobky, též zbytky týmž (druhým) veličinám buď jsou rovny nebo jsou stejnými jejich násobky.",
             "Jsou-li dvě veličiny stejnými násobky dvou jiných veličin a odečtené části jsou také stejnými násobky týchž veličin, pak jsou i zbytky buď těmto veličinám rovny, nebo jsou jejich stejnými násobky."),
            ("setting_out", "Zadání AB = m·E, CD = m·F; AG = n·E, CH = n·F", "Zbytky GB = AB − AG, HD = CD − CH", ["seg:AB", "seg:AG", "seg:GB", "seg:CD", "seg:CH", "seg:HD", "seg:E", "seg:F"], ["equimultiple"],
             "Nuže buďte dvě veličiny AB, CD dvou veličin E, F stejnými násobky a části odečtené AG, CH buďte stejnými násobky týchž veličin E, F; pravím, že též zbytky GB, HD veličinám E, F buď jsou rovny buď jsou stejnými jejich násobky.",
             "Nechť AB, CD jsou stejnými násobky E, F a odečtené části AG, CH rovněž stejnými násobky E, F; tvrdím, že zbytky GB, HD jsou buď rovny E, F, nebo jsou jejich stejnými násobky."),
            ("proof", "Případ GB = E (pomocí CK = F a věty V.2)", "KH = CD ⇒ KC = HD ⇒ HD = F", ["seg:GB", "seg:HD", "seg:CK", "seg:KH", "seg:E", "seg:F"], ["equimultiple"],
             "Nuže buď dříve GB = E; pravím, že též HD = F. Nuže buď CK = F. Ježto AG je stejným násobkem veličiny E jako CH veličiny F a GB veličiny E jako KC veličiny F, tedy AB je stejným násobkem veličiny E jako KH veličiny F. Vzali jsme však AB za stejný násobek veličiny E jako CD veličiny F; tedy KH je stejným násobkem veličiny F jako CD veličiny F. Ježto tedy KH i CD jsou stejnými násobky veličiny F, tedy KH = CD. Společným odečteno buď CH, tedy zbývající KC = HD. Avšak F = KC, tedy též HD = F. Pročež jest-li GB = E, bude též HD = F.",
             "Nechť nejprve GB = E a položme CK = F. Podle V.2 je pak celek AB (= AG + GB) týmž násobkem E jako součet KH (= KC + CH) veličiny F. Protože AB je týmž násobkem E jako CD veličiny F, musí být KH = CD. Odečtením CH dostaneme HD = KC = F."),
            ("proof", "Obecný případ (GB je k-násobkem E)", "GB = k·E ⇒ HD = k·F", ["seg:GB", "seg:HD", "seg:E", "seg:F"], ["equimultiple"],
             "Podobně ovšem dokážeme, i když GB je násobkem veličiny E, že též HD je týmž násobkem veličiny F.",
             "Zcela obdobně se dokáže i případ, kdy GB je libovolným násobkem veličiny E: pak je i HD týmž násobkem veličiny F."),
            ("conclusion", "Závěr", "GB, HD jsou stejné násobky (či rovny) E, F", ["seg:GB", "seg:HD", "seg:E", "seg:F"], ["equimultiple"],
             "Když jsou tedy dvě veličiny dvou veličin — —.",
             "Zbytky GB a HD jsou tedy buď rovny E a F, nebo jsou jejich stejnými násobky, což bylo třeba dokázat.")
        ]
    },
    7: {
        "title_cs": "Rovné veličiny mají k téže veličině týž poměr a táž veličina má k rovným veličinám týž poměr (A = B ⇒ A : C = B : C a C : A = C : B).",
        "title_en": "Equal magnitudes have to the same the same ratio, as also has the same to equal magnitudes.",
        "kind": "theorem",
        "neg": ["Veličiny A, B a C musí být stejnorodé a kladné."],
        "deps_exp": ["Def.V.5"],
        "deps_hid": ["I.C.N.1"],
        "footnotes": [
            {"step": 4, "source": "Porisma (důsledek)", "text": "Z věty V.7 připojuje Eukleides slavný důsledek (porisma) o obráceném poměru (invertendo): z A : B = C : D plyne B : A = D : C."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "A = B ⇒ A : C = B : C ∧ C : A = C : B", [], [],
             "Stejné veličiny k témuž mají stejný poměr i totéž stejný k veličinám stejným.",
             "Rovné veličiny mají k téže veličině stejný poměr, a rovněž táž veličina má k rovným veličinám stejný poměr."),
            ("setting_out", "Zadání A = B a C; násobky D, E a F", "D = m·A, E = m·B, F = n·C", ["seg:A", "seg:B", "seg:C", "seg:D", "seg:E", "seg:F"], ["equimultiple"],
             "Stejnými veličinami buďtež A, B, jinou pak jakoukoli veličinou C; pravím, že A i B má k C týž poměr i C k A jako k B. Nuže vezměme D, E za stejné násobky veličin A, B a za jiný jakýkoli násobek veličiny C vezměme F.",
             "Nechť A = B a C je libovolná třetí veličina. Vezměme stejné násobky D, E veličin A, B a libovolný násobek F veličiny C."),
            ("proof", "První část: A : C = B : C (Def. V.5)", "D = E ⇒ (D ⋚ F ⇔ E ⋚ F)", ["seg:D", "seg:E", "seg:F", "seg:A", "seg:B", "seg:C"], ["ratioDef5"],
             "Ježto tedy D je stejným násobkem veličiny A jako E veličiny B a A = B, tedy též D = E. A jinou veličinou jakoukoli jest F. Jest-li tedy D > F, též E > F, a pakli D = F, též E = F, pakli D < F, též E < F. I jsou D, E stejné násobky veličin A, B; F pak jiným jakýmkoli násobkem veličiny C; tedy A : C = B : C.",
             "Protože A = B a D, E jsou jejich stejné násobky, platí D = E. Porovnáním s násobkem F proto současně platí D > F ⇔ E > F, D = F ⇔ E = F a D < F ⇔ E < F, takže podle Def. V.5 je A : C = B : C."),
            ("proof", "Druhá část: C : A = C : B", "F ⋚ D ⇔ F ⋚ E ⇒ C : A = C : B", ["seg:F", "seg:D", "seg:E", "seg:C", "seg:A", "seg:B"], ["ratioDef5"],
             "Pravím, že též C k A i B má týž poměr. Neboť vykonajíce touž úpravu podobně dokážeme, že D = E. A jinou veličinou jest F; jest-li tedy F > D, též F > E, pakli F = D, též F = E, pakli F < D, též F < E. I jest F násobkem veličiny C, a D, E jinými jakýmikoli stejnými násobky veličin A, B; tedy C : A = C : B.",
             "Stejnou úvahou v opačném pořadí platí F > D ⇔ F > E (a obdobně pro = a <), takže podle Def. V.5 je také C : A = C : B."),
            ("conclusion", "Závěr a důsledek (invertendo)", "A : C = B : C, C : A = C : B; obrácená úměra", ["seg:A", "seg:B", "seg:C"], ["ratioDef5"],
             "Stejné tedy veličiny k témuž mají — —. Důsledek. Z toho zajisté patrno, že veličiny, když mají nějaký poměr k sobě, též opačně budou úměrny; což právě bylo dokázati.",
             "Platí tedy A : C = B : C i C : A = C : B. V důsledku (porisma) plyne, že jsou-li veličiny úměrné, jsou úměrné i obráceně (invertendo), což bylo třeba dokázat.")
        ]
    },
    8: {
        "title_cs": "Ze dvou nerovných veličin má větší k téže třetí veličině větší poměr než menší; a táž třetí veličina má k menší větší poměr než k větší.",
        "title_en": "Of unequal magnitudes, the greater has to the same a greater ratio than the less has; and the same has to the less a greater ratio than it has to the greater.",
        "kind": "theorem",
        "neg": ["Veličiny AB, C, D musí být kladné a stejnorodé (Archimedův axiom Def. V.4 zaručuje existenci násobku převyšujícího D)."],
        "deps_exp": ["Def.V.4", "Def.V.7", "V.1"],
        "deps_hid": ["I.C.N.8"],
        "footnotes": [
            {"step": 2, "source": "Archimedův axiom (Def. V.4)", "text": "Toto je nejdelší a technicky nejhlubší důkaz Knihy V: Eukleides konstruuje svědecké násobky m, n (podle Def. V.7) pomocí Archimedovy vlastnosti (Def. V.4) tak, aby m·AB > n·D, avšak m·C ≤ n·D."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "AB > C ⇒ AB : D > C : D ∧ D : C > D : AB", [], [],
             "Z nestejných veličin větší k témuž má poměr větší než veličina menší; a totéž k menší má větší poměr nežli k větší.",
             "Ze dvou nerovných veličin má větší k téže třetí veličině větší poměr než menší; naopak táž třetí veličina má k menší větší poměr než k větší."),
            ("setting_out", "Zadání AB > C a oddělení BE = C", "AB = AE + EB, EB = C", ["seg:AB", "seg:AE", "seg:EB", "seg:C", "seg:D"], ["transferSeg"],
             "Nestejnými veličinami buďtež AB, C a buď AB > C, jinou pak jakoukoli buď D; pravím, že AB : D > C : D a D : C > D : AB. Neboť ježto AB > C, budiž BE = C.",
             "Nechť AB > C a D je libovolná třetí veličina; oddělme z AB část BE = C, takže zbytek AE = AB − C > 0."),
            ("construction", "Konstrukce násobků FG, GH, K a L, M, N (případ AE < EB)", "FG = m·AE > D, GH = m·EB = K = m·C; N = n·D první > K", ["seg:FG", "seg:GH", "seg:FH", "seg:K", "seg:L", "seg:M", "seg:N"], ["equimultiple"],
             "Menší zajisté veličina z AE, EB násobena jsouc bude někdy větší než D. Buď dříve AE < EB, i buď AE znásobena, a násobkem jejím buď FG, větším než D, a učiňmež, aby FG : AE = GH : EB = K : C, a buď L = 2 D, M = 3 D a dále vždy o D více, až veličina bude násobkem veličiny D, a to prvním větším než K. I budiž to N a buď čtyřnásobkem veličiny D, a to prvním větším než K.",
             "Menší z obou částí AE, EB po vhodném znásobení převýší D (Def. V.4). Nechť nejprve AE < EB; zvolme násobek FG = m·AE > D a stejně velké násobky GH = m·EB a K = m·C. Poté zvolme nejmenší násobek N = n·D, který převyšuje K, a předchozí násobek M = (n−1)·D ≤ K."),
            ("proof", "Ověření svědeckých nerovností FH > N a K ≤ N", "FH = FG + GH > D + M = N ≥ K ⇒ AB : D > C : D a D : C > D : AB", ["seg:FH", "seg:N", "seg:K", "seg:M", "seg:D"], ["equimultiple", "ratioDef7"],
             "Ježto tedy K jest menší než první N, tedy není K < M. A ježto FG : AE = GH : EB, tedy FG : AE = FH : AB, avšak FG : AE = K : C, tedy FH : AB = K : C. Tedy FH, K jsou stejné násobky veličin AB, C. Dále, ježto GH : EB = K : C a EB = C, tedy GH = K. Avšak není K < M, tedy není ani GH < M. Avšak FG > D, tedy celá FH > (D + M). Ale D + M = N, tedy FH > N. K však není větší než N. Jsou pak FH, K stejnými násobky veličin AB, C a N jiným jakýmkoli násobkem veličiny D; tedy AB : D > C : D. Pravím ovšem, že též D : C > D : AB. Neboť stejnou úpravu vykonajíce podobně dokážeme, že N > K, nikoli však N > FH. I jest N násobkem veličiny D a FH, K jinými jakýmikoli stejnými násobky veličin AB, C; tedy D : C > D : AB.",
             "Podle V.1 jsou FH (= FG + GH) a K stejnými m-násobky AB a C. Protože GH = K ≥ M a FG > D, platí FH = FG + GH > D + M = N, zatímco K < N (tedy K nepřevyšuje N). Podle Def. V.7 proto platí AB : D > C : D, a zároveň (protože N > K, ale N ≯ FH) i D : C > D : AB."),
            ("proof", "Druhý případ: AE ≥ EB", "GH = m·EB > D ⇒ FH > D + M = N ≥ K", ["seg:AE", "seg:EB", "seg:GH", "seg:FG", "seg:FH", "seg:N", "seg:K"], ["equimultiple", "ratioDef7"],
             "Ale již buď AE > EB. Menší zajisté EB znásobena jsouc bude někdy větší než D. Buď znásobena, a buď GH násobkem veličiny EB, větším však než D; a buď GH : EB = FG : AE = K : C. Podobně ovšem dokážeme, že FH, K jsou stejnými násobky veličin AB, C; a vezměme podobně N za násobek veličiny D, první větší než FG; pročež opět není FG < M. Avšak GH > D. Tedy celá FH > (D + M), tj. FH > N. K však není větší než N, ježto právě též FG, větší jsouc než GH, tj. K, není větší než N. A rovněž jako svrchu postupujíce dokončíme důkaz.",
             "V případě AE ≥ EB znásobíme menší část EB tak, aby GH = m·EB > D, a vezmeme N = n·D jako první násobek D větší než FG. Pak FG ≥ M a GH > D, takže opět FH = FG + GH > M + D = N, zatímco K = GH ≤ FG < N — důkaz se uzavře stejným způsobem podle Def. V.7."),
            ("conclusion", "Závěr", "AB : D > C : D ∧ D : C > D : AB", ["seg:AB", "seg:C", "seg:D"], ["ratioDef7"],
             "Tedy z nestejných veličin větší k témuž — —.",
             "Větší veličina AB má tedy k D větší poměr než menší C, a D má k menší C větší poměr než k větší AB, což bylo třeba dokázat.")
        ]
    },
    9: {
        "title_cs": "Veličiny, které mají k téže veličině týž poměr, jsou si rovny; a veličiny, ke kterým má táž veličina týž poměr, jsou si rovny.",
        "title_en": "Magnitudes which have the same ratio to the same are equal to one another; and magnitudes to which the same has the same ratio are equal.",
        "kind": "theorem",
        "neg": ["Jedná se o obrácení věty V.7; vyžaduje kladné stejnorodé veličiny."],
        "deps_exp": ["V.8"],
        "deps_hid": [],
        "footnotes": [
            {"step": 0, "source": "Logika důkazu", "text": "Krátký důkaz sporem přímo z věty V.8: kdyby A ≠ B, měla by jedna z nich k C větší poměr."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "A : C = B : C ⇒ A = B; C : A = C : B ⇒ A = B", [], [],
             "Veličiny mající k témuž týž poměr jsou si rovny a ke kterým totéž má týž poměr, ty jsou si rovny.",
             "Veličiny, které mají k téže veličině stejný poměr, jsou si rovny; stejně tak veličiny, ke kterým má táž veličina stejný poměr, jsou si rovny."),
            ("setting_out", "Zadání A : C = B : C", "A, B k C v témž poměru", ["seg:A", "seg:B", "seg:C"], ["ratioDef5"],
             "Nuže měj každá z veličin A, B k C týž poměr; pravím, že A = B.",
             "Nechť mají veličiny A a B k veličině C týž poměr; tvrdím, že A = B."),
            ("proof", "Důkaz sporem pro obě části pomocí V.8", "A ≠ B ⇒ nerovné poměry (spor s V.8)", ["seg:A", "seg:B", "seg:C"], ["ratioDef7"],
             "Neboť nebýti tak, neměla by každá z veličin A, B k C poměru téhož; má však; tedy A = B. Měj již opět C k A i k B týž poměr; pravím, že A = B. Neboť nebýti tak, nebyla by C k A i B v poměru témž; jest však, tedy A = B.",
             "Kdyby A ≠ B, musela by podle V.8 jedna z veličin mít k C větší poměr než druhá, což odporuje předpokladu; tedy A = B. Stejným sporem z V.8 plyne A = B i z předpokladu C : A = C : B."),
            ("conclusion", "Závěr", "A = B", ["seg:A", "seg:B", "seg:C"], ["ratioDef5"],
             "Tedy veličiny mající k témuž týž poměr — —.",
             "Veličiny A a B jsou si tedy v obou případech rovny, což bylo třeba dokázat.")
        ]
    },
    10: {
        "title_cs": "Z veličin majících poměr k téže veličině je větší ta, která má větší poměr; a ke které má táž veličina větší poměr, ta je menší.",
        "title_en": "Of magnitudes which have a ratio to the same, that which has a greater ratio is greater; and that to which the same has a greater ratio is less.",
        "kind": "theorem",
        "neg": ["Jedná se o obrácení věty V.8 (trichotomie: A = B, A < B nebo A > B)."],
        "deps_exp": ["V.7", "V.8"],
        "deps_hid": [],
        "footnotes": [
            {"step": 0, "source": "Matematická poznámka", "text": "Důkaz trichotomií: vyloučením rovnosti (V.7) a opačné nerovnosti (V.8) zůstává jediná možnost."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "A : C > B : C ⇒ A > B; C : B > C : A ⇒ B < A", [], [],
             "Z veličin k témuž poměr majících ta, jež má větší poměr, jest větší; ke které však totéž má větší poměr, ta jest menší.",
             "Ze dvou veličin majících poměr k téže třetí veličině je větší ta, která má větší poměr; naopak ta, ke které má třetí veličina větší poměr, je menší."),
            ("setting_out", "Zadání A : C > B : C", "Porovnání A a B přes C", ["seg:A", "seg:B", "seg:C"], ["ratioDef7"],
             "Nuže buď A : C > B : C; pravím, že A > B.",
             "Nechť A : C > B : C; tvrdím, že A > B."),
            ("proof", "První část: vyloučení A = B (V.7) a A < B (V.8)", "A ≠ B ∧ A ≮ B ⇒ A > B", ["seg:A", "seg:B", "seg:C"], ["ratioDef5", "ratioDef7"],
             "Neboť není-li tak, jest buď A = B buď A < B. Není ovšem A = B, neboť A i B by měla k C týž poměr (V. VII.); nemá však; tedy není A = B. Ani zajisté není A < B, neboť A by měla k C menší poměr než B k C (V. VIII.); nemá však; tedy není A < B. Dokázáno však, že nejsou ani stejné; tedy A > B.",
             "Kdyby nebylo A > B, muselo by být buď A = B (pak by podle V.7 platilo A : C = B : C — spor), nebo A < B (pak by podle V.8 platilo A : C < B : C — spor). Proto musí platit A > B."),
            ("proof", "Druhá část: C : B > C : A ⇒ B < A", "B ≠ A ∧ B ≯ A ⇒ B < A", ["seg:C", "seg:B", "seg:A"], ["ratioDef5", "ratioDef7"],
             "Buď již opět C : B > C : A; pravím, že B < A. Neboť není-li tak, buď B = A buď B > A. Není ovšem B = A, neboť C by měla k A i B týž poměr; nemá však, tedy není B = A. Ani zajisté není B > A, neboť by bylo C : B < C : A (V. VIII.); avšak není tak. Tedy není B > A. Dokázáno však, že ani stejné nejsou; tedy B < A.",
             "Obdobně je-li C : B > C : A, nemůže být B = A (spor s V.7) ani B > A (spor s V.8); musí tedy platit B < A."),
            ("conclusion", "Závěr", "A > B (resp. B < A)", ["seg:A", "seg:B", "seg:C"], ["ratioDef7"],
             "Tedy z veličin k témuž poměr majících — —.",
             "Většímu poměru k C tedy odpovídá větší veličina A a většímu poměru od C menší veličina B, což bylo třeba dokázat.")
        ]
    },
    11: {
        "title_cs": "Poměry, které jsou stejné s týmž poměrem, jsou si navzájem rovny (tranzitivita rovnosti poměrů).",
        "title_en": "Ratios which are the same with the same ratio are also the same with one another.",
        "kind": "theorem",
        "neg": ["První dvojice A, B, druhá C, D a třetí E, F mohou být i různého druhu (např. délky, plochy, úhly)."],
        "deps_exp": ["Def.V.5"],
        "deps_hid": [],
        "footnotes": [
            {"step": 0, "source": "Matematická poznámka", "text": "Eukleides zde nepoužívá I.C.N.1, protože poměr není veličina, ale relace definovaná kritériem Def. V.5 — tranzitivitu je proto nutné dokázat přímo přes ekvimultiply."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "A : B = C : D ∧ C : D = E : F ⇒ A : B = E : F", [], [],
             "Poměry témuž poměru rovné jsou si též navzájem rovny.",
             "Poměry, které se rovnají témuž poměru, se rovnají i sobě navzájem."),
            ("setting_out", "Zadání tří dvojic A:B, C:D, E:F", "A : B = C : D a C : D = E : F", ["seg:A", "seg:B", "seg:C", "seg:D", "seg:E", "seg:F"], ["ratioDef5"],
             "Nuže buď A : B = C : D a C : D = E : F; pravím, že A : B = E : F.",
             "Nechť A : B = C : D a C : D = E : F; tvrdím, že A : B = E : F."),
            ("construction", "Stejné násobky G, H, K a L, M, N", "G=mA, H=mC, K=mE; L=nB, M=nD, N=nF", ["seg:G", "seg:H", "seg:K", "seg:L", "seg:M", "seg:N"], ["equimultiple"],
             "Nuže vezměme veličin A, C, E stejné násobky G, H, K, veličin pak B, D, F jiné jakékoli stejné násobky L, M, N.",
             "Vezměme libovolné stejné násobky G, H, K veličin A, C, E a jiné libovolné stejné násobky L, M, N veličin B, D, F."),
            ("proof", "Zřetězení Eudoxova kritéria (Def. V.5)", "G ⋚ L ⇔ H ⋚ M ⇔ K ⋚ N ⇒ A : B = E : F", ["seg:G", "seg:H", "seg:K", "seg:L", "seg:M", "seg:N"], ["ratioDef5", "ratioTrans"],
             "A ježto A : B = C : D a za stejné násobky veličin A, C vzali jsme G, H, veličin pak B, D jiné jakékoli stejné násobky L, M, jest-li tedy G > L, je též H > M, a jest-li G = L, je H = M, a jest-li G < L, je H < M. Ježto dále C : D = E : F a za stejné násobky veličin C, E vzali jsme H, K, veličin pak D, F jiné jakékoli stejné násobky M, N, jest-li tedy H > M, je též K > N, a jest-li H = M, je K = N, a jest-li H < M, je K < N. Pročež také jest-li G > L, je též K > N, pakli G = L, též K = N, pakli G < L, též K < N. A G, K jsou stejnými násobky veličin A, E a L, N jinými jakýmikoli stejnými násobky veličin B, F; tedy A : B = E : F.",
             "Z A : B = C : D plyne podle Def. V.5 ekvivalence G ⋚ L ⇔ H ⋚ M; z C : D = E : F obdobně H ⋚ M ⇔ K ⋚ N. Dohromady tedy platí G ⋚ L ⇔ K ⋚ N pro libovolné násobnosti, a proto podle Def. V.5 platí A : B = E : F."),
            ("conclusion", "Závěr", "A : B = E : F", ["seg:A", "seg:B", "seg:E", "seg:F"], ["ratioTrans"],
             "Tedy poměry témuž poměru rovné — —.",
             "Poměry A : B a E : F jsou si tedy rovny, což bylo třeba dokázat.")
        ]
    },
    12: {
        "title_cs": "Je-li několik veličin úměrných, má se jeden přední člen ke svému zadnímu jako součet všech předních členů k součtu všech zadních členů.",
        "title_en": "If any number of magnitudes be proportional, as one of the antecedents is to one of the consequents, so will all the antecedents be to all the consequents.",
        "kind": "theorem",
        "neg": ["Všechny veličiny musí být stejnorodé, aby existovaly součty A + C + E a B + D + F."],
        "deps_exp": ["Def.V.5", "V.1"],
        "deps_hid": [],
        "footnotes": [
            {"step": 0, "source": "Matematická poznámka", "text": "Z A : B = C : D = E : F plyne A : B = (A + C + E) : (B + D + F). Klíčová věta pro důkaz V.15 a pro skládání obsahů v Knize VI."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "A:B = C:D = E:F ⇒ A:B = (A+C+E):(B+D+F)", [], [],
             "Když jest několik veličin úměrou, jako se má jeden člen přední ke svému zadnímu, tak se bude míti součet předních k součtu zadních.",
             "Je-li několik dvojic veličin ve stejném poměru, má se jeden přední člen ke svému zadnímu jako součet všech předních k součtu všech zadních."),
            ("setting_out", "Zadání A:B = C:D = E:F", "A : B = C : D = E : F", ["seg:A", "seg:B", "seg:C", "seg:D", "seg:E", "seg:F"], ["ratioDef5"],
             "Buď úměrou několik veličin A, B, C, D, E, F, aby bylo A : B = C : D = E : F; pravím, že A : B = (A + C + E) : (B + D + F).",
             "Nechť jsou veličiny A, B, C, D, E, F úměrné, tj. A : B = C : D = E : F; tvrdím, že A : B = (A + C + E) : (B + D + F)."),
            ("construction", "Vytvoření stejných násobků G, H, K a L, M, N", "G, H, K = m·(A, C, E); L, M, N = n·(B, D, F)", ["seg:G", "seg:H", "seg:K", "seg:L", "seg:M", "seg:N"], ["equimultiple"],
             "Nuže za stejné násobky veličin A, C, E vezměme G, H, K a veličin B, D, F jiné jakékoli stejné násobky L, M, N.",
             "Vezměme stejné násobky G, H, K předních členů A, C, E a jiné stejné násobky L, M, N zadních členů B, D, F."),
            ("proof", "Sečtení nerovností a věta V.1", "G ⋚ L ⇔ (G+H+K) ⋚ (L+M+N)", ["seg:G", "seg:H", "seg:K", "seg:L", "seg:M", "seg:N"], ["equimultiple", "ratioDef5"],
             "A ježto A : B = C : D = E : F a za stejné násobky veličin A, C, E vzali jsme G, H, K a veličin B, D, F jiné jakékoli stejné násobky L, M, N, tedy jest-li G > L, je též H > M a K > N; pakli G = L, je též H = M a K = N; pakli G < L, též H < M, K < N. Pročež také jest-li G > L, je též (G + H + K) > (L + M + N), pakli G = L, jsou součty stejné, pakli G < L, je první součet menší. I jsou G jakož i G + H + K stejnými násobky veličin A i A + C + E (V. I.). Z téže příčiny ovšem též L a L + M + N jsou stejnými násobky veličin B a B + D + F; tedy A : B = (A + C + E) : (B + D + F).",
             "Podle Def. V.5 platí G > L ⇔ H > M ∧ K > N, a tedy po sečtení G > L ⇔ (G + H + K) > (L + M + N) (a obdobně pro = a <). Podle V.1 jsou G a G + H + K stejnými násobky A a A + C + E, stejně jako L a L + M + N veličin B a B + D + F. Podle Def. V.5 tedy A : B = (A + C + E) : (B + D + F)."),
            ("conclusion", "Závěr", "A : B = (A + C + E) : (B + D + F)", ["seg:A", "seg:B", "seg:C", "seg:D", "seg:E", "seg:F"], ["ratioDef5"],
             "Když jest tedy několik veličin úměrou — —.",
             "Přední člen A má tedy ke svému zadnímu B stejný poměr jako součet předních k součtu zadních, což bylo třeba dokázat.")
        ]
    },
    13: {
        "title_cs": "Platí-li A : B = C : D a C : D > E : F, pak také A : B > E : F (substituce rovného poměru do nerovnosti).",
        "title_en": "If a first magnitude have to a second the same ratio as a third to a fourth, and the third have to the fourth a greater ratio than a fifth has to a sixth, the first will also have to the second a greater ratio than the fifth to the sixth.",
        "kind": "theorem",
        "neg": ["Svědecké násobky m, n zaručuje definice většího poměru Def. V.7."],
        "deps_exp": ["Def.V.5", "Def.V.7"],
        "deps_hid": [],
        "footnotes": [
            {"step": 0, "source": "Matematická poznámka", "text": "Obdoba V.11 pro ostrou nerovnost poměrů: umožňuje nahradit poměr rovným poměrem v nerovnosti."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "A : B = C : D ∧ C : D > E : F ⇒ A : B > E : F", [], [],
             "Když bude míti veličina první ke druhé týž poměr jako třetí ke čtvrté, třetí pak ke čtvrté bude míti poměr větší než pátá k šesté, též první ke druhé bude míti poměr větší než pátá k šesté.",
             "Má-li první veličina ke druhé týž poměr jako třetí ke čtvrté a třetí ke čtvrté má větší poměr než pátá k šesté, pak má i první ke druhé větší poměr než pátá k šesté."),
            ("setting_out", "Zadání A:B = C:D a C:D > E:F", "A : B = C : D > E : F", ["seg:A", "seg:B", "seg:C", "seg:D", "seg:E", "seg:F"], ["ratioDef5", "ratioDef7"],
             "Budiž A : B = C : D, avšak C : D > E : F; pravím, že též A : B > E : F.",
             "Nechť A : B = C : D a C : D > E : F; tvrdím, že A : B > E : F."),
            ("construction", "Svědecké násobky G, H, K, L a odpovídající M, N", "G > K ∧ H ≯ L; M = m·A, N = n·B", ["seg:G", "seg:H", "seg:K", "seg:L", "seg:M", "seg:N"], ["equimultiple", "ratioDef7"],
             "Neboť ježto C, E mají nějaké stejné násobky a D, F jiné jakékoli stejné násobky a násobek veličiny C jest větší než veličiny D, násobek však veličiny E není větší než veličiny F, vezměme stejné násobky veličin C, E a buďte jimi G, H, veličin pak D, F jinými jakýmikoli stejnými násobky K, L, tak aby bylo G > K a nikoli H > L, a jakým násobkem jest G veličiny C, takovým buď též M veličiny A, a jakým K veličiny D, takovým buď též N veličiny B.",
             "Z nerovnosti C : D > E : F existují podle Def. V.7 stejné násobky G, H veličin C, E a jiné stejné násobky K, L veličin D, F takové, že G > K, ale H ≯ L. Vezměme týmž způsobem násobek M veličiny A (stejný jako G z C) a násobek N veličiny B (stejný jako K z D)."),
            ("proof", "Přenos nerovnosti přes A : B = C : D", "G > K ⇒ M > N ∧ H ≯ L ⇒ A : B > E : F", ["seg:M", "seg:N", "seg:G", "seg:K", "seg:H", "seg:L"], ["ratioDef5", "ratioDef7"],
             "A ježto A : B = C : D a za stejné násobky veličin A, C vzaty M, G a veličin B, D za jiné jakékoli stejné násobky N, K, tedy jest-li M > N, je též G > K, pakli M = N, též G = K, pakli M < N, též G < K. Avšak G > K, tedy též M > N. Není však H > L; a M, H jsou stejné násobky veličin A, E a N, L jiné jakékoli stejné násobky veličin B, F. Tedy A : B > E : F.",
             "Protože A : B = C : D, plyne z G > K podle Def. V.5 také M > N. Současně však H ≯ L, takže podle Def. V.7 platí A : B > E : F."),
            ("conclusion", "Závěr", "A : B > E : F", ["seg:A", "seg:B", "seg:E", "seg:F"], ["ratioDef7"],
             "Když tedy bude míti veličina první ke druhé — —.",
             "Poměr A : B je tedy větší než poměr E : F, což bylo třeba dokázat.")
        ]
    },
    14: {
        "title_cs": "Platí-li A : B = C : D (u stejnorodých veličin), pak z A > C plyne B > D, z A = C plyne B = D a z A < C plyne B < D.",
        "title_en": "If a first magnitude have to a second the same ratio as a third has to a fourth, and the first be greater than the third, the second will also be greater than the fourth; if equal, equal; and if less, less.",
        "kind": "theorem",
        "neg": ["Všechny čtyři veličiny A, B, C, D musí být stejnorodé, aby šlo porovnávat A s C a B s D."],
        "deps_exp": ["V.7", "V.8", "V.10", "V.13"],
        "deps_hid": [],
        "footnotes": [
            {"step": 0, "source": "Matematická poznámka", "text": "Klíčové lemma pro důkaz střídavé úměry (V.16): porovnání předních členů přenáší na zadní členy."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "A : B = C : D ⇒ (A ⋚ C ⇔ B ⋚ D)", [], [],
             "Když bude míti veličina první ke druhé týž poměr jako třetí ke čtvrté, první však bude větší než třetí, též druhá bude větší čtvrté; a když stejná, bude stejná, a když menší, bude menší.",
             "Platí-li A : B = C : D a první veličina je větší než třetí, je i druhá větší než čtvrtá; je-li rovna, je rovna; je-li menší, je menší."),
            ("setting_out", "Zadání A : B = C : D a A > C", "A > C ⇒ B > D", ["seg:A", "seg:B", "seg:C", "seg:D"], ["ratioDef5"],
             "Nuže buď A : B = C : D a buď A > C; pravím, že též B > D.",
             "Nechť A : B = C : D a A > C; tvrdím, že B > D."),
            ("proof", "Použití V.8, V.13 a V.10", "A > C ⇒ A:B > C:B ⇒ C:D > C:B ⇒ D < B", ["seg:A", "seg:B", "seg:C", "seg:D"], ["ratioDef7"],
             "Neboť ježto A > C a jinou jakoukoli veličinou jest B, tedy A : B > C : B (V. VIII.). Avšak A : B = C : D, tedy též C : D > C : B. K čemu však totéž má větší poměr, to jest menší; tedy D < B; pročež B > D. Podobně ovšem dokážeme, když A = C, že též B = D, a když A < C, že též B < D.",
             "Z A > C plyne podle V.8 nerovnost A : B > C : B. Dosazením A : B = C : D podle V.13 dostaneme C : D > C : B, odkud podle V.10 plyne D < B, tj. B > D. Obdobně se z V.7 a V.9 (resp. V.8 a V.10) dokážou případy A = C a A < C."),
            ("conclusion", "Závěr", "A ⋚ C ⇒ B ⋚ D", ["seg:A", "seg:B", "seg:C", "seg:D"], ["ratioDef5"],
             "Když tedy bude míti veličina první ke druhé — —.",
             "Vztah uspořádání mezi A a C se tedy v úměře přenáší na B a D, což bylo třeba dokázat.")
        ]
    },
    15: {
        "title_cs": "Části mají týž poměr jako jejich stejné násobky (C : F = m·C : m·F).",
        "title_en": "Parts have the same ratio as the same multiples of them taken in corresponding order.",
        "kind": "theorem",
        "neg": ["Násobnost m musí být stejné kladné celé číslo pro obě veličiny C a F."],
        "deps_exp": ["V.7", "V.12"],
        "deps_hid": [],
        "footnotes": [
            {"step": 0, "source": "Matematická poznámka", "text": "Krácení/rozšiřování poměru týmž přirozeným číslem: C : F = (m·C) : (m·F)."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "C : F = m·C : m·F", [], [],
             "Části mají po řadě vzaty jsouce týž poměr jako stejné násobky.",
             "Dvě veličiny mají stejný poměr jako jejich stejné násobky."),
            ("setting_out", "Zadání AB = m·C, DE = m·F", "C : F = AB : DE", ["seg:AB", "seg:DE", "seg:C", "seg:F"], ["equimultiple"],
             "Nuže buď AB stejným násobkem veličiny C jako DE veličiny F; pravím, že C : F = AB : DE.",
             "Nechť AB je týmž násobkem C jako DE veličiny F; tvrdím, že C : F = AB : DE."),
            ("construction", "Rozdělení na stejné díly", "AB = AG + GH + HB, DE = DK + KL + LE", ["seg:AG", "seg:GH", "seg:HB", "seg:DK", "seg:KL", "seg:LE"], ["equimultiple"],
             "Neboť ježto AB je stejným násobkem veličiny C a DE veličiny F, tedy kolik veličin jest v AB stejných s C, tolikéž v DE stejných s F. Rozdělme AB v části AG, GH, HB stejné s C a DE v části DK, KL, LE stejné s F. Bude zajisté počet veličin AG, GH, HB stejný s počtem veličin DK, KL, LE.",
             "Rozdělme AB na stejně mnoho dílů AG, GH, HB rovných C a DE na stejně mnoho dílů DK, KL, LE rovných F."),
            ("proof", "Aplikace V.7 a V.12", "AG:DK = GH:KL = HB:LE ⇒ AG:DK = AB:DE", ["seg:AG", "seg:DK", "seg:AB", "seg:DE", "seg:C", "seg:F"], ["ratioDef5"],
             "A ježto AG = GH = HB, i je též DK = KL = LE; tedy AG : DK = GH : KL = HB : LE. Tedy jako se má jedna veličina přední ke své zadní, tak též součet předních k součtu zadních (V. XII.); tedy AG : DK = AB : DE. Avšak AG = C a DK = F. Tedy C : F = AB : DE.",
             "Protože všechny díly AG, GH, HB jsou si rovny a rovněž DK, KL, LE jsou si rovny, platí podle V.7 rovnost poměrů AG : DK = GH : KL = HB : LE. Podle V.12 má pak jeden přední člen ke svému zadnímu týž poměr jako součet předních k součtu zadních: C : F = AG : DK = AB : DE."),
            ("conclusion", "Závěr", "C : F = AB : DE", ["seg:C", "seg:F", "seg:AB", "seg:DE"], ["ratioDef5"],
             "Tedy části mají po řadě vzaty jsouce — —.",
             "Veličiny C a F mají tedy týž poměr jako jejich stejné násobky AB a DE, což bylo třeba dokázat.")
        ]
    },
    16: {
        "title_cs": "Jsou-li čtyři stejnorodé veličiny úměrné, jsou úměrné také střídavě (alternando: A : B = C : D ⇒ A : C = B : D).",
        "title_en": "If four magnitudes be proportional, they will also be proportional alternately.",
        "kind": "theorem",
        "neg": ["Všechny čtyři veličiny A, B, C, D musí být téhož druhu (jinak poměr A : C ani B : D neexistuje!)."],
        "deps_exp": ["Def.V.5", "Def.V.12", "V.11", "V.14", "V.15"],
        "deps_hid": [],
        "footnotes": [
            {"step": 0, "source": "Omezení na stejnorodost", "text": "Na rozdíl od V.4 nebo V.11 vyžaduje střídavá úměra (alternando), aby všechny čtyři veličiny byly téhož druhu (nelze tvořit poměr délky k obsahu)."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "A : B = C : D ⇒ A : C = B : D", [], [],
             "Když jsou čtyři veličiny úměrou, také střídavě budou úměrou (srv. vým. 12).",
             "Jsou-li čtyři stejnorodé veličiny úměrné, jsou úměrné také střídavě (alternando)."),
            ("setting_out", "Zadání A : B = C : D a násobků E, F, G, H", "E=mA, F=mB; G=nC, H=nD", ["seg:A", "seg:B", "seg:C", "seg:D", "seg:E", "seg:F", "seg:G", "seg:H"], ["equimultiple"],
             "Buďtež úměrou čtyři veličiny A, B, C, D, totiž A : B = C : D; pravím, že též střídavě bude A : C = B : D. Nuže za stejné násobky veličin A, B vezměme E, F, veličin pak C, D za jiné jakékoli stejné násobky G, H.",
             "Nechť A : B = C : D; tvrdím, že také A : C = B : D. Vezměme libovolné stejné násobky E, F veličin A, B a jiné libovolné stejné násobky G, H veličin C, D."),
            ("proof", "Rovnost E : F = G : H (V.15, V.11)", "E : F = A : B = C : D = G : H", ["seg:E", "seg:F", "seg:G", "seg:H"], ["equimultiple", "ratioTrans"],
             "A ježto E je stejným násobkem veličiny A jako F veličiny B a části mají týž poměr jako stejné násobky (V. XV.), tedy A : B = E : F. Avšak A : B = C : D, tedy též C : D = E : F. Dále, ježto G, H jsou stejné násobky veličin C, D, tedy C : D = G : H. Také však C : D = E : F, tedy též E : F = G : H.",
             "Podle V.15 platí E : F = A : B a G : H = C : D. Protože A : B = C : D, plyne tranzitivitou (V.11) rovnost E : F = G : H."),
            ("proof", "Aplikace V.14 a Def. V.5", "E ⋚ G ⇔ F ⋚ H ⇒ A : C = B : D", ["seg:E", "seg:G", "seg:F", "seg:H", "seg:A", "seg:C", "seg:B", "seg:D"], ["ratioDef5", "alternando"],
             "Když pak čtyři veličiny jsou úměrou, první však je větší než třetí, též druhá bude větší nežli čtvrtá; pakli stejná, stejná; pakli menší, menší. Jest-li tedy E > G, též F > H; pakli stejná, stejná; pakli menší, menší. I jsou E, F stejnými násobky veličin A, B a G, H jinými jakýmikoli stejnými násobky veličin C, D; tedy A : C = B : D.",
             "Podle V.14 tedy z E : F = G : H plyne současně E > G ⇔ F > H, E = G ⇔ F = H a E < G ⇔ F < H. Protože E, F jsou stejnými násobky A, B a G, H stejnými násobky C, D, platí podle Def. V.5 střídavá úměra A : C = B : D."),
            ("conclusion", "Závěr", "A : C = B : D", ["seg:A", "seg:C", "seg:B", "seg:D"], ["alternando"],
             "Když jsou tedy čtyři veličiny úměrou — —.",
             "Čtyři veličiny A, B, C, D jsou tedy úměrné i střídavě (A : C = B : D), což bylo třeba dokázat.")
        ]
    },
    17: {
        "title_cs": "Jsou-li veličiny úměrné součtově, jsou úměrné i rozdílově (separando: AB : BE = CD : DF ⇒ AE : EB = CF : FD).",
        "title_en": "If magnitudes be proportional componendo, they will also be proportional separando.",
        "kind": "theorem",
        "neg": ["Přední členy AB, CD musí být větší než zadní BE, DF, aby existovaly kladné rozdíly AE a CF."],
        "deps_exp": ["Def.V.5", "Def.V.14", "Def.V.15", "V.1", "V.2"],
        "deps_hid": ["I.C.N.3"],
        "footnotes": [
            {"step": 0, "source": "Servítova terminologie", "text": "Servít překládá componendo jako ‚součetně úměrou‘ a separando jako ‚rozdílově úměrou‘. Moderně: z (a+b) : b = (c+d) : d plyne a : b = c : d."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "(AE + EB) : EB = (CF + FD) : FD ⇒ AE : EB = CF : FD", [], [],
             "Když jsou veličiny součetně úměrou, budou též rozdílově úměrou.",
             "Jsou-li veličiny úměrné součtově (componendo), jsou úměrné také rozdílově (separando)."),
            ("setting_out", "Zadání AB : BE = CD : DF", "AB = AE + EB, CD = CF + FD", ["seg:AB", "seg:AE", "seg:EB", "seg:CD", "seg:CF", "seg:FD"], ["ratioDef5"],
             "Buďte součetně úměrnými veličinami AB, BE, CD, DF, totiž AB : BE = CD : DF; pravím, že též rozdílově bude AE : EB = CF : DF.",
             "Nechť jsou veličiny AB, BE, CD, DF úměrné součtově, tj. AB : BE = CD : DF; tvrdím, že platí i rozdílová úměra AE : EB = CF : FD."),
            ("construction", "Vytvoření násobků GH, HK, LM, MN a KO, NP", "GH=m·AE, HK=m·EB, LM=m·CF, MN=m·FD; KO=n·EB, NP=n·FD", ["seg:GH", "seg:HK", "seg:GK", "seg:LM", "seg:MN", "seg:LN", "seg:KO", "seg:NP", "seg:HO", "seg:MP"], ["equimultiple"],
             "Nuže za stejné násobky veličin AE, EB, CF, FD vezměme GH, HK, LM, MN, veličin pak EB, FD za jiné jakékoli stejné násobky KO, NP.",
             "Vezměme stejné m-násobky GH, HK, LM, MN veličin AE, EB, CF, FD a jiné libovolné n-násobky KO, NP veličin EB, FD."),
            ("proof", "Složení násobků GK, LN (V.1) a HO, MP (V.2)", "GK=m·AB, LN=m·CD; HO=(m+n)·EB, MP=(m+n)·FD", ["seg:GK", "seg:LN", "seg:HO", "seg:MP"], ["equimultiple"],
             "A ježto GH je stejným násobkem veličiny AE jako HK veličiny EB, tedy GH je stejným násobkem veličiny AE jako GK veličiny AB, a GH je stejným násobkem veličiny AE jako LM veličiny CF, tedy GK je stejným násobkem veličiny AB jako LM veličiny CF. Dále, ježto LM je stejným násobkem veličiny CF jako MN veličiny FD, tedy LM je stejným násobkem veličiny CF jako LN veličiny CD. Tedy GK, LN jsou stejné násobky veličin AB, CD. Dále, ježto HK je stejným násobkem veličiny EB jako MN veličiny FD a též KO stejným veličiny EB jako NP veličiny FD, též HO je stejným násobkem veličiny EB jako MP veličiny FD.",
             "Podle V.1 jsou GK (= GH + HK) a LN (= LM + MN) stejnými m-násobky celků AB a CD. Podle V.2 jsou HO (= HK + KO) a MP (= MN + NP) stejnými (m+n)-násobky zadních členů EB a FD."),
            ("proof", "Odečtení společných HK, MN a Def. V.5", "GK ⋚ HO ⇔ LN ⋚ MP ⇒ GH ⋚ KO ⇔ LM ⋚ NP", ["seg:GH", "seg:KO", "seg:LM", "seg:NP", "seg:AE", "seg:EB", "seg:CF", "seg:FD"], ["ratioDef5", "separando"],
             "A ježto AB : BE = CD : DF a za stejné násobky veličin AB, CD vzali jsme GK, LN a HO, MP za stejné násobky veličin EB, FD, tedy jest-li GK > HO, též LN > MP; pakli stejná, stejná; pakli menší, menší. Nuže budiž GK > HO, a odečteme-li společnou HK, tedy též GH > KO. Ale bylo-li GK > HO, byla též LN > MP; a odečteme-li společnou MN, tedy též LM > NP. Podobně ovšem dokážeme, když GH = KO, že bude též LM = NP, pakli menší, bude menší. A GH, LM jsou stejné násobky veličin AE, CF a KO, NP veličin EB, FD jiné jakékoli stejné násobky. Tedy AE : EB = CF : FD.",
             "Z předpokladu AB : BE = CD : DF plyne podle Def. V.5 ekvivalence GK ⋚ HO ⇔ LN ⋚ MP. Odečtením HK z první a MN z druhé relace dostaneme GH ⋚ KO ⇔ LM ⋚ NP, a tedy podle Def. V.5 rozdílovou úměru AE : EB = CF : FD."),
            ("conclusion", "Závěr", "AE : EB = CF : FD", ["seg:AE", "seg:EB", "seg:CF", "seg:FD"], ["separando"],
             "Když tedy jsou veličiny součetně úměrou — —.",
             "Veličiny AE, EB, CF, FD jsou tedy úměrné i rozdílově, což bylo třeba dokázat.")
        ]
    },
    18: {
        "title_cs": "Jsou-li veličiny úměrné rozdílově, jsou úměrné i součtově (componendo: AE : EB = CF : FD ⇒ AB : BE = CD : DF).",
        "title_en": "If magnitudes be proportional separando, they will also be proportional componendo.",
        "kind": "theorem",
        "neg": ["Eukleides zde tiše předpokládá existenci čtvrté úměrné DG (dokazuje se pro úsečky až v VI.12)."],
        "deps_exp": ["V.11", "V.14", "V.17"],
        "deps_hid": ["Existence čtvrté úměrné veličiny (pro obecné veličiny nedokázaná v Knize V)"],
        "footnotes": [
            {"step": 2, "source": "Slavná mezera v Eukleidově důkazu", "text": "Eukleidův důkaz sporem tiše předpokládá, že existuje čtvrtá úměrná DG taková, že AB : BE = CD : DG. Pro úsečky se tato existence dokazuje až v VI.12; přímý důkaz bez tohoto předpokladu lze provést obdobně jako v V.17."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "AE : EB = CF : FD ⇒ AB : BE = CD : DF", [], [],
             "Když jsou veličiny rozdílově úměrou, budou též součetně úměrou.",
             "Jsou-li veličiny úměrné rozdílově (separando), jsou úměrné také součtově (componendo)."),
            ("setting_out", "Zadání AE : EB = CF : FD", "AB = AE + EB, CD = CF + FD", ["seg:AE", "seg:EB", "seg:AB", "seg:CF", "seg:FD", "seg:CD"], ["ratioDef5"],
             "Rozdílově úměrou buďte veličiny AE, EB, CF, FD, totiž AE : EB = CF : FD; pravím, že budou též součetně úměrou, totiž AB : BE = CD : FD.",
             "Nechť AE : EB = CF : FD; tvrdím, že platí i součtová úměra AB : BE = CD : DF."),
            ("proof", "Důkaz sporem (předpoklad DG < DF)", "AB : BE = CD : DG ⇒ CG : GD = CF : FD (spor s V.14)", ["seg:CG", "seg:GD", "seg:CF", "seg:FD"], ["separando", "ratioTrans"],
             "Neboť není-li AB : BE = CD : DF, bude se míti AB k BE jako CD buď k něčemu menšímu než DF nebo většímu. Měj se prve k menšímu DG. A ježto AB : BE = CD : DG, veličiny součetně jsou úměrou, pročež i rozdílově budou úměrou. Tedy AE : EB = CG : GD. Je však podmínkou, že též AE : EB = CF : FD; také tedy CG : GD = CF : FD. Avšak první člen CG je větší než třetí CF; tedy též druhý GD větší než čtvrtý FD. Ale též menší, což právě jest nemožno.",
             "Kdyby neplatilo AB : BE = CD : DF, platilo by AB : BE = CD : DG pro nějaké DG menší (nebo větší) než DF. Nechť nejprve DG < DF: podle V.17 (rozdílově) pak AE : EB = CG : GD, a tedy podle V.11 CG : GD = CF : FD. Protože však CG > CF, muselo by podle V.14 být GD > FD — spor s GD < FD."),
            ("proof", "Symetrické vyloučení DG > DF", "DG ≮ DF ∧ DG ≯ DF ⇒ AB : BE = CD : DF", ["seg:AB", "seg:BE", "seg:CD", "seg:DF"], ["componendo"],
             "Tedy AB k BE nemá se jako CD k menšímu než FD. Podobně ovšem dokážeme, že ani k většímu; tedy právě k FD.",
             "Stejným sporem se vyloučí i případ DG > DF; musí tedy platit přesně AB : BE = CD : DF."),
            ("conclusion", "Závěr", "AB : BE = CD : DF", ["seg:AB", "seg:BE", "seg:CD", "seg:DF"], ["componendo"],
             "Když jsou tedy veličiny rozdílově úměrou — —.",
             "Veličiny AB, BE, CD, DF jsou tedy úměrné součtově, což bylo třeba dokázat.")
        ]
    },
    19: {
        "title_cs": "Má-li se celek k celku jako odečtená část k odečtené části, má se i zbytek ke zbytku jako celek k celku (a důsledek: zvratná úměra — convertendo).",
        "title_en": "If, as a whole is to a whole, so is a part subtracted to a part subtracted, the remainder will also be to the remainder as whole to whole.",
        "kind": "theorem",
        "neg": ["Všechny čtyři veličiny musí být stejnorodé (využívá se střídavá úměra V.16)."],
        "deps_exp": ["V.11", "V.16", "V.17"],
        "deps_hid": [],
        "footnotes": [
            {"step": 3, "source": "Porisma (convertendo)", "text": "Důsledek přináší zvratnou úměru (Def. V.16): z AB : BE = CD : DF plyne AB : AE = CD : CF."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "AB : CD = AE : CF ⇒ EB : FD = AB : CD", [], [],
             "Když se má část k části jako celek k celku, též zbytek bude se míti ke zbytku jako celek k celku.",
             "Má-li se celek k celku jako odečtená část k odečtené části, má se i zbytek ke zbytku jako celek k celku."),
            ("setting_out", "Zadání AB : CD = AE : CF", "Zbytky EB = AB − AE, FD = CD − CF", ["seg:AB", "seg:AE", "seg:EB", "seg:CD", "seg:CF", "seg:FD"], ["ratioDef5"],
             "Nuže buď AE : CF = AB : CD; pravím, že bude též EB : FD = AB : CD.",
             "Nechť AB : CD = AE : CF; tvrdím, že také zbytek EB se má ke zbytku FD jako celek AB k celku CD."),
            ("proof", "Střídavá (V.16), rozdílová (V.17) a opět střídavá úměra", "BA:AE = DC:CF ⇒ BE:EA = DF:FC ⇒ BE:DF = EA:FC = AB:CD", ["seg:AB", "seg:AE", "seg:EB", "seg:CD", "seg:CF", "seg:FD"], ["alternando", "separando", "ratioTrans"],
             "Neboť ježto AE : CF = AB : CD, také střídavě BA : AE = DC : CF. A ježto součetně veličiny jsou úměrné, též rozdílově budou úměrné, totiž BE : EA = DF : FC, a střídavě BE : DF = EA : FC. Avšak podmínkou jest, že AB : CD = AE : CF, tedy též zbytek EB bude se míti ke zbytku FD jako celek AB k celku CD.",
             "Z AB : CD = AE : CF dostaneme střídavě (V.16) BA : AE = DC : CF. Odtud rozdílově (V.17) plyne BE : EA = DF : FC a opět střídavě (V.16) BE : DF = EA : FC. Podle V.11 tedy EB : FD = AB : CD."),
            ("conclusion", "Závěr a důsledek (convertendo)", "EB : FD = AB : CD; zvratná úměra", ["seg:EB", "seg:FD", "seg:AB", "seg:CD"], ["separando"],
             "Když se tedy má část k části jako celek k celku — —. Důsledek. Z toho zajisté patrno, když jsou veličiny součetně úměrou, že též zvratně budou úměrou.",
             "Zbytek EB se tedy má ke zbytku FD jako celek AB k celku CD (a v důsledku platí i zvratná úměra AB : AE = CD : CF), což bylo třeba dokázat.")
        ]
    },
    20: {
        "title_cs": "Mají-li dvě trojice veličin stejné poměry po dvou (A : B = D : E, B : C = E : F), pak z A > C plyne D > F (a obdobně pro = a <).",
        "title_en": "If there be three magnitudes, and others equal to them in multitude, which taken two and two are in the same ratio, and if ex aequali the first be greater than the third, the fourth will also be greater than the sixth; if equal, equal; and if less, less.",
        "kind": "theorem",
        "neg": ["Trojice A, B, C musí být stejnorodá a trojice D, E, F musí být stejnorodá (navzájem se druhy mohou lišit)."],
        "deps_exp": ["V.7", "V.8", "V.10", "V.13"],
        "deps_hid": [],
        "footnotes": [
            {"step": 0, "source": "Úloha v Knize V", "text": "Klíčové lemma pro důkaz věty V.22 (stejnořadný poměr ex aequali)."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "A:B = D:E ∧ B:C = E:F ⇒ (A ⋚ C ⇔ D ⋚ F)", [], [],
             "Když jsou tři veličiny a jiné jim počtem rovné a jsou po dvou brány jsouce také v témž poměru, první však po řadě větší jest než třetí, také čtvrtá bude větší než šestá, a když stejná bude stejná a když menší bude menší.",
             "Mají-li dvě trojice veličin po řadě stejné poměry po dvou, pak je-li první větší než třetí, je i čtvrtá větší než šestá (a stejně pro rovnost a menšost)."),
            ("setting_out", "Zadání trojic A, B, C a D, E, F", "A : B = D : E, B : C = E : F, A > C", ["seg:A", "seg:B", "seg:C", "seg:D", "seg:E", "seg:F"], ["ratioDef5"],
             "Třemi veličinami buďtež A, B, C a jinými jim počtem rovnými D, E, F a buďte po dvou brány jsouce v témž poměru, totiž A : B = D : E a B : C = E : F a buď po řadě A > C; pravím, že bude též D > F, a když A = C, též D = F, a když A < C, též D < F.",
             "Nechť A : B = D : E, B : C = E : F a A > C; tvrdím, že D > F (a analogicky pro A = C a A < C)."),
            ("proof", "Přenos nerovnosti přes V.8, obrácený poměr, V.13 a V.10", "A:B > C:B ⇒ D:E > F:E ⇒ D > F", ["seg:A", "seg:B", "seg:C", "seg:D", "seg:E", "seg:F"], ["ratioDef7", "exAequali"],
             "Neboť ježto A > C a jinou nějakou veličinou jest B, větší k témuž má větší poměr než veličina menší, tedy A : B > C : B. Avšak A : B = D : E a obráceně C : B = F : E, tedy též D : E > F : E. Z veličin však k témuž poměr majících která má větší poměr, jest větší; tedy D > F. Podobně ovšem dokážeme, když A = C, že bude též D = F, a když A < C, též D < F.",
             "Z A > C plyne podle V.8 nerovnost A : B > C : B. Protože A : B = D : E a obráceně (důsledek V.7) C : B = F : E, dostaneme podle V.13 nerovnost D : E > F : E, odkud podle V.10 plyne D > F. Stejně plynou případy A = C (V.7, V.9) a A < C."),
            ("conclusion", "Závěr", "A ⋚ C ⇒ D ⋚ F", ["seg:A", "seg:C", "seg:D", "seg:F"], ["exAequali"],
             "Když tedy jsou tři veličiny a jiné jim počtem rovné — —.",
             "Uspořádání krajních členů A, C se tedy přenáší na D, F, což bylo třeba dokázat.")
        ]
    },
    21: {
        "title_cs": "Tvoří-li dvě trojice veličin překříženou úměru (A : B = E : F, B : C = D : E), pak z A > C plyne D > F (a obdobně pro = a <).",
        "title_en": "If there be three magnitudes, and others equal to them in multitude, which taken two and two together are in the same ratio, and the proportion of them be perturbed, then, if ex aequali the first magnitude is greater than the third, the fourth will also be greater than the sixth; if equal, equal; and if less, less.",
        "kind": "theorem",
        "neg": ["První trojice A, B, C i druhá trojice D, E, F musí být uvnitř stejnorodé."],
        "deps_exp": ["Def.V.18", "V.7", "V.8", "V.10", "V.13"],
        "deps_hid": [],
        "footnotes": [
            {"step": 0, "source": "Úloha v Knize V", "text": "Překřížená (nestejnořadná) obdoba věty V.20; slouží jako lemma pro důkaz věty V.23."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "A:B = E:F ∧ B:C = D:E ⇒ (A ⋚ C ⇔ D ⋚ F)", [], [],
             "Když jsou tři veličiny a jiné jim počtem rovné po dvou brány jsouce také v témž poměru a jest úměra jejich nestejnořadná, po řadě však jest první větší než třetí, také čtvrtá bude větší než šestá a když stejná, bude stejná, a když menší, bude menší.",
             "Tvoří-li dvě trojice veličin překříženou úměru (A : B = E : F a B : C = D : E), pak z A > C plyne D > F (a stejně pro rovnost a menšost)."),
            ("setting_out", "Zadání překřížené úměry", "A : B = E : F, B : C = D : E, A > C", ["seg:A", "seg:B", "seg:C", "seg:D", "seg:E", "seg:F"], ["ratioDef5"],
             "Třemi veličinami buďtež A, B, C, a jinými jim počtem rovnými D, E, F a po dvou brány jsouce také v témž poměru, buď však úměra jejich nestejnořadná, totiž A : B = E : F a B : C = D : E a po řadě buď A > C; pravím, že bude též D > F, a když stejná, bude stejná, a když menší, bude menší.",
             "Nechť A : B = E : F, B : C = D : E a A > C; tvrdím, že D > F (a obdobně pro = a <)."),
            ("proof", "Přenos nerovnosti přes V.8, obrácený poměr, V.13 a V.10", "A:B > C:B ⇒ E:F > E:D ⇒ F < D", ["seg:A", "seg:B", "seg:C", "seg:D", "seg:E", "seg:F"], ["ratioDef7", "exAequali"],
             "Neboť ježto A > C, jinou pak nějakou veličinou B, tedy A : B > C : B. Avšak A : B = E : F a obráceně C : B = E : D. Tedy též E : F > E : D. K čemu však totéž má větší poměr, to jest menší; tedy F < D, pročež D > F. Podobně ovšem dokážeme, když A = C, že též D = F, a když A < C, že též D < F.",
             "Z A > C plyne podle V.8 nerovnost A : B > C : B. Dosazením A : B = E : F a obráceného poměru C : B = E : D (důsledek V.7) dostaneme podle V.13 nerovnost E : F > E : D, z níž podle V.10 plyne F < D, tj. D > F. Obdobně plynou případy A = C a A < C."),
            ("conclusion", "Závěr", "A ⋚ C ⇒ D ⋚ F", ["seg:A", "seg:C", "seg:D", "seg:F"], ["exAequali"],
             "Když jsou tedy tři veličiny a jiné jim počtem rovné — —.",
             "I v překřížené úměře tedy z A ⋚ C plyne D ⋚ F, což bylo třeba dokázat.")
        ]
    },
    22: {
        "title_cs": "Mají-li dvě řady stejně mnoha veličin stejné poměry po dvou, mají stejný poměr i krajní členy (ex aequali: A : B = D : E, B : C = E : F ⇒ A : C = D : F).",
        "title_en": "If there be any number of magnitudes whatever, and others equal to them in multitude, which taken two and two together are in the same ratio, they will also be in the same ratio ex aequali.",
        "kind": "theorem",
        "neg": ["Platí pro libovolný počet členů v obou řadách (indukcí ze tří členů)."],
        "deps_exp": ["Def.V.5", "Def.V.17", "V.4", "V.20"],
        "deps_hid": [],
        "footnotes": [
            {"step": 0, "source": "Matematická poznámka", "text": "Jedna z nejpoužívanějších vět celých Základů (skládání poměrů ‚ex aequali‘): odpovídá násobení zlomků (A/B)·(B/C) = A/C."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "A:B = D:E ∧ B:C = E:F ⇒ A:C = D:F", [], [],
             "Když jest několik veličin a jiné jim počtem rovné po dvou brány jsouce také v témž poměru, též stejnořadně budou v témž poměru.",
             "Mají-li dvě řady stejně mnoha veličin po dvou stejné poměry, mají stejný poměr i jejich krajní členy (ex aequali)."),
            ("setting_out", "Zadání A : B = D : E, B : C = E : F", "A : C = D : F", ["seg:A", "seg:B", "seg:C", "seg:D", "seg:E", "seg:F"], ["ratioDef5"],
             "Buď několik veličin A, B, C a jiné jim počtem rovné D, E, F po dvou brány jsouce v témž poměru, totiž A : B = D : E a B : C = E : F; pravím, že též stejnořadně budou v témž poměru.",
             "Nechť A : B = D : E a B : C = E : F; tvrdím, že také A : C = D : F."),
            ("construction", "Vytvoření tří dvojic násobků G, H; K, L; M, N", "G,H = m·(A,D); K,L = p·(B,E); M,N = n·(C,F)", ["seg:G", "seg:H", "seg:K", "seg:L", "seg:M", "seg:N"], ["equimultiple"],
             "Nuže za stejné násobky veličin A, D vezměme G, H, veličin B, E za jiné jakékoli stejné násobky K, L a ještě M, N za jiné jakékoli násobky veličin C, F.",
             "Vezměme stejné násobky G, H veličin A, D, jiné stejné násobky K, L veličin B, E a ještě další stejné násobky M, N veličin C, F."),
            ("proof", "Aplikace V.4, V.20 a Def. V.5", "G:K = H:L, K:M = L:N ⇒ (G ⋚ M ⇔ H ⋚ N) ⇒ A:C = D:F", ["seg:G", "seg:H", "seg:K", "seg:L", "seg:M", "seg:N", "seg:A", "seg:C", "seg:D", "seg:F"], ["ratioDef5", "exAequali"],
             "A ježto A : B = D : E a G, H vzaty za stejné násobky veličin A, D a K, L za jiné jakékoli stejné násobky veličin B, E, tedy G : K = H : L. Z téže příčiny ovšem též K : M = L : N. Ježto tedy jsou tři veličiny G, K, M a jiné jim počtem rovné H, L, N po dvou brány jsouce také v témž poměru, tedy po řadě, jest-li G > M, též H > N, pakli stejná, bude stejná, pakli menší, bude menší. I jsou G, H veličin A, D stejnými násobky a M, N jinými jakýmikoli stejnými násobky veličin C, F; tedy A : C = D : F.",
             "Podle V.4 platí G : K = H : L a K : M = L : N. Trojice G, K, M a H, L, N tak splňují předpoklady věty V.20, odkud plyne G ⋚ M ⇔ H ⋚ N. Protože G, H jsou libovolné stejné násobky A, D a M, N libovolné stejné násobky C, F, platí podle Def. V.5 rovnost A : C = D : F."),
            ("conclusion", "Závěr", "A : C = D : F", ["seg:A", "seg:C", "seg:D", "seg:F"], ["exAequali"],
             "Když jest tedy několik veličin a jiné jim počtem rovné — —.",
             "Krajní členy tedy mají týž poměr A : C = D : F, což bylo třeba dokázat.")
        ]
    },
    23: {
        "title_cs": "Tvoří-li dvě trojice veličin překříženou úměru (A : B = E : F, B : C = D : E), mají stejný poměr i krajní členy (A : C = D : F).",
        "title_en": "If there be three magnitudes, and others equal to them in multitude, which taken two and two together are in the same ratio, and the proportion of them be perturbed, they will also be in the same ratio ex aequali.",
        "kind": "theorem",
        "neg": ["Vyžaduje V.16 (střídavou úměru), takže použité ekvimultiply musí být stejnorodé."],
        "deps_exp": ["Def.V.5", "Def.V.18", "V.11", "V.15", "V.16", "V.21"],
        "deps_hid": [],
        "footnotes": [
            {"step": 0, "source": "Matematická poznámka", "text": "Překřížená obdoba V.22: z A/B = E/F a B/C = D/E plyne (A/B)·(B/C) = (E/F)·(D/E) = D/F."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "A:B = E:F ∧ B:C = D:E ⇒ A:C = D:F", [], [],
             "Když jsou tři veličiny a jiné jim počtem rovné po dvou brány jsouce v témž poměru a mají úměru nestejnořadnou, také stejnořadně v témž poměru budou.",
             "Tvoří-li dvě trojice veličin překříženou (nestejnořadnou) úměru, mají stejný poměr i jejich krajní členy."),
            ("setting_out", "Zadání A : B = E : F, B : C = D : E", "A : C = D : F", ["seg:A", "seg:B", "seg:C", "seg:D", "seg:E", "seg:F"], ["ratioDef5"],
             "Buďte tři veličiny A, B, C a jiné jim počtem rovné po dvou brány jsouce v témž poměru D, E, F a mějtež úměru nestejnořadnou, totiž A : B = E : F a B : C = D : E; pravím, že A : C = D : F.",
             "Nechť A : B = E : F a B : C = D : E; tvrdím, že A : C = D : F."),
            ("construction", "Stejné násobky G, H, K a L, M, N", "G,H,K = m·(A,B,D); L,M,N = n·(C,E,F)", ["seg:G", "seg:H", "seg:K", "seg:L", "seg:M", "seg:N"], ["equimultiple"],
             "Vezměme G, H, K za stejné násobky veličin A, B, D a L, M, N za jiné jakékoli stejné násobky veličin C, E, F.",
             "Vezměme stejné násobky G, H, K veličin A, B, D a jiné stejné násobky L, M, N veličin C, E, F."),
            ("proof", "Převod na překříženou úměru G:H = M:N a H:L = K:M", "V.15 + V.11 + V.16 ⇒ G:H = M:N, H:L = K:M", ["seg:G", "seg:H", "seg:K", "seg:L", "seg:M", "seg:N"], ["equimultiple", "ratioTrans", "alternando"],
             "A ježto G, H jsou stejné násobky veličin A, B a části mají se stejnými násobky týž poměr (V. XV.), tedy A : B = G : H. Z téže příčiny ovšem též E : F = M : N; i jest A : B = E : F; tedy též G : H = M : N. A ježto B : C = D : E, též střídavě B : D = C : E. A ježto H, K jsou stejné násobky veličin B, D, tedy B : D = H : K; avšak B : D = C : E, tedy též H : K = C : E. Dále, ježto L, M jsou stejné násobky veličin C, E, tedy C : E = L : M; avšak C : E = H : K, tedy též H : K = L : M a střídavě H : L = K : M.",
             "Podle V.15 a V.11 platí G : H = A : B = E : F = M : N. Z B : C = D : E dostaneme střídavě (V.16) B : D = C : E, a podle V.15 a V.11 tedy H : K = B : D = C : E = L : M, odkud opět střídavě (V.16) H : L = K : M."),
            ("proof", "Aplikace V.21 a Def. V.5", "G ⋚ L ⇔ K ⋚ N ⇒ A : C = D : F", ["seg:G", "seg:L", "seg:K", "seg:N", "seg:A", "seg:C", "seg:D", "seg:F"], ["ratioDef5", "exAequali"],
             "Bylo pak dokázáno, že G : H = M : N. Ježto tedy jsou tři veličiny G, H, L a jiné jim počtem rovné K, M, N po dvou brány jsouce v témž poměru a mají úměru nestejnořadnou, stejnořadně tedy, jest-li G > L, je též K > N, pakli stejná, stejná, pakli menší, menší. I jsou G, K stejnými násobky veličin A, D a L, N veličin C, F. Tedy A : C = D : F.",
             "Trojice G, H, L a K, M, N tedy tvoří překříženou úměru, z níž podle V.21 plyne G ⋚ L ⇔ K ⋚ N. Podle Def. V.5 tak platí A : C = D : F."),
            ("conclusion", "Závěr", "A : C = D : F", ["seg:A", "seg:C", "seg:D", "seg:F"], ["exAequali"],
             "Když tedy jsou tři veličiny a jiné jim počtem rovné — —.",
             "Krajní členy tedy mají týž poměr A : C = D : F, což bylo třeba dokázat.")
        ]
    },
    24: {
        "title_cs": "Platí-li AB : C = DE : F a BG : C = EH : F, pak platí i pro součty (AB + BG) : C = (DE + EH) : F.",
        "title_en": "If a first magnitude have to a second the same ratio as a third has to a fourth, and also a fifth have to the second the same ratio as a sixth to the fourth, the first and fifth added together will have to the second the same ratio as the third and sixth have to the fourth.",
        "kind": "theorem",
        "neg": ["Obdoba věty V.2 pro obecné poměry (nemusí jít o celočíselné násobky)."],
        "deps_exp": ["V.7", "V.18", "V.22"],
        "deps_hid": [],
        "footnotes": [
            {"step": 0, "source": "Matematická poznámka", "text": "Algebraicky sčítání zlomků se stejným jmenovatelem: z a/c = d/f a b/c = e/f plyne (a + b)/c = (d + e)/f."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "AB:C = DE:F ∧ BG:C = EH:F ⇒ AG:C = DH:F", [], [],
             "Když první veličina má ke druhé týž poměr jako třetí ke čtvrté a též pátá ke druhé má týž poměr jako šestá ke čtvrté, také součet první s pátou bude míti ke druhé týž poměr jako součet třetí se šestou ke čtvrté.",
             "Má-li první veličina ke druhé týž poměr jako třetí ke čtvrté a pátá ke druhé týž poměr jako šestá ke čtvrté, pak i součet první a páté má ke druhé týž poměr jako součet třetí a šesté ke čtvrté."),
            ("setting_out", "Zadání AB:C = DE:F a BG:C = EH:F", "AG = AB + BG, DH = DE + EH", ["seg:AB", "seg:BG", "seg:AG", "seg:C", "seg:DE", "seg:EH", "seg:DH", "seg:F"], ["ratioDef5"],
             "Nuže buď AB : C = DE : F a též BG : C = EH : F; pravím, že též AG : C = DH : F.",
             "Nechť AB : C = DE : F a BG : C = EH : F; tvrdím, že také (AB + BG) : C = (DE + EH) : F, tj. AG : C = DH : F."),
            ("proof", "Obrácený poměr (V.7 důsl.), V.22, součtově (V.18) a opět V.22", "AB:BG = DE:EH ⇒ AG:GB = DH:HE ⇒ AG:C = DH:F", ["seg:AB", "seg:BG", "seg:AG", "seg:C", "seg:DE", "seg:EH", "seg:DH", "seg:F"], ["componendo", "exAequali"],
             "Neboť ježto BG : C = EH : F, tedy obráceně C : BG = F : EH. Ježto tedy AB : C = DE : F a C : BG = F : EH, tedy po řadě AB : BG = DE : EH. A ježto veličiny jsou úměrné rozdílově, též součetně budou úměrné (V. XVIII.); tedy AG : GB = DH : HE. I jest také BG : C = EH : F, tedy po řadě AG : C = DH : F (V. XXII.).",
             "Obrácením druhého poměru (důsledek V.7) dostaneme C : BG = F : EH. Složení s AB : C = DE : F dává podle V.22 rovnost AB : BG = DE : EH. Odtud součtově (V.18) plyne AG : GB = DH : HE, a opětovným složením s BG : C = EH : F podle V.22 dostaneme AG : C = DH : F."),
            ("conclusion", "Závěr", "AG : C = DH : F", ["seg:AG", "seg:C", "seg:DH", "seg:F"], ["componendo"],
             "Když tedy první veličina má ke druhé týž poměr — —.",
             "Součty AG a DH tedy mají k veličinám C a F týž poměr, což bylo třeba dokázat.")
        ]
    },
    25: {
        "title_cs": "Jsou-li čtyři stejnorodé veličiny úměrné, je součet největší a nejmenší z nich větší než součet zbývajících dvou.",
        "title_en": "If four magnitudes be proportional, the greatest and the least are greater than the remaining two.",
        "kind": "theorem",
        "neg": ["Všechny čtyři veličiny musí být téhož druhu a nesmí být všechny stejné (AB > CD a AB > E, odkud CD > F)."],
        "deps_exp": ["V.14", "V.19"],
        "deps_hid": ["I.C.N.2"],
        "footnotes": [
            {"step": 0, "source": "Geometrický a algebraický význam", "text": "Pro spojitou úměru a : b = b : c (tj. b = √(ac)) dává V.25 slavnou nerovnost mezi aritmetickým a geometrickým průměrem: a + c > 2b, tedy (a + c)/2 > √(ac)!"}
        ],
        "steps": [
            ("enunciation", "Znění věty", "AB:CD = E:F (AB max, F min) ⇒ AB + F > CD + E", [], [],
             "Když jsou čtyři veličiny úměrou, největší s nejmenší jest větší než dvě ostatní.",
             "Jsou-li čtyři stejnorodé veličiny úměrné, je součet největší a nejmenší z nich větší než součet zbývajících dvou."),
            ("setting_out", "Zadání AB : CD = E : F a oddělení AG = E, CH = F", "AB > CD, AB > E ⇒ CD > F; AG = E, CH = F", ["seg:AB", "seg:CD", "seg:E", "seg:F", "seg:AG", "seg:CH", "seg:GB", "seg:HD"], ["transferSeg"],
             "Čtyřmi veličinami úměrnými buďtež AB, CD, E, F, totiž buď AB : CD = E : F, a největší z nich buď AB, nejmenší pak F; pravím, že (AB + F) > (CD + E). Nuže dejme tomu, že E = AG a F = CH.",
             "Nechť AB : CD = E : F, přičemž AB je největší a F nejmenší ze všech čtyř veličin; tvrdím, že AB + F > CD + E. Oddělme z AB část AG = E a z CD část CH = F."),
            ("proof", "Použití V.19 a V.14 na zbytky GB, HD", "GB : HD = AB : CD ∧ AB > CD ⇒ GB > HD", ["seg:GB", "seg:HD", "seg:AB", "seg:CD"], ["separando", "ratioDef5"],
             "Ježto AB : CD = E : F a E = AG a F = CH, tedy AB : CD = AG : CH. A ježto celek AB má se k celku CD jako část AG k části CH, tedy zbytek GB bude se míti ke zbytku HD jako celek AB k celku CD (V. XIX.). Avšak AB > CD, tedy GB > HD (V. XIV.).",
             "Protože AB : CD = E : F = AG : CH, platí podle V.19 pro zbytky GB : HD = AB : CD. Jelikož AB > CD, plyne podle V.14 nerovnost GB > HD."),
            ("proof", "Přičtení rovných součtů AG + F = E + CH", "GB + (AG + F) > HD + (CH + E) ⇒ AB + F > CD + E", ["seg:AB", "seg:F", "seg:CD", "seg:E", "seg:GB", "seg:HD"], ["separando"],
             "A ježto AG = E a CH = F, tedy AG + F = E + CH. A když GB, HD jsou nestejné a GB > HD a ku GB přičteme AG + F, k HD pak přičteme CH + E, vychází z toho (AB + F) > (CD + E).",
             "Protože AG = E a F = CH, platí rovnost součtů AG + F = CH + E. Přičtením k nerovnosti GB > HD dostaneme GB + AG + F > HD + CH + E, tedy AB + F > CD + E."),
            ("conclusion", "Závěr", "AB + F > CD + E", ["seg:AB", "seg:F", "seg:CD", "seg:E"], ["separando"],
             "Když jsou tedy čtyři veličiny úměrou — —.",
             "Součet největší a nejmenší veličiny AB + F je tedy větší než součet zbývajících dvou CD + E, což bylo třeba dokázat.")
        ]
    }
}


def split_paras_to_n(paras, n):
    """Distribute list of paragraphs across n steps cleanly."""
    if not paras:
        return [""] * n
    if len(paras) == n:
        return list(paras)
    if len(paras) < n:
        # Split longest paragraph by sentences until len == n
        out = list(paras)
        while len(out) < n:
            idx = max(range(len(out)), key=lambda i: len(out[i]))
            sents = re.split(r"(?<=[.;·!?])\s+", out[idx].strip())
            if len(sents) >= 2:
                mid = max(1, len(sents) // 2)
                out[idx : idx + 1] = [" ".join(sents[:mid]), " ".join(sents[mid:])]
            else:
                out.append(out[-1])
        return out
    # len(paras) > n: keep first (enunciation) and last (conclusion), group middle evenly
    if n == 1:
        return [" ".join(paras)]
    if n == 2:
        return [paras[0], " ".join(paras[1:])]
    first = paras[0]
    last = paras[-1]
    mid = paras[1:-1]
    k = n - 2
    chunks = []
    for i in range(k):
        a = (i * len(mid)) // k
        b = ((i + 1) * len(mid)) // k
        chunks.append(" ".join(mid[a:b]) if b > a else "")
    return [first] + chunks + [last]


def clean_perseus_en(txt: str) -> str:
    txt = txt.replace("ltcontinuouslygt", "⟨continuously⟩")
    txt = re.sub(r"\s+", " ", txt).strip()
    return txt


def build():
    raw = json.loads(PERSEUS_PATH.read_text(encoding="utf-8"))

    # 1. Build 18 Definitions
    definitions = []
    for num in range(1, 19):
        k = str(num)
        grc = " ".join(raw["grc_definitions"][k]["paragraphs"]).strip()
        en = clean_perseus_en(" ".join(raw["eng_definitions"][k]["paragraphs"]))
        cs, cs_mod = DEFS_CS[num]
        definitions.append({
            "id": f"Def.V.{num}",
            "short_id": f"Def. V.{num}",
            "number": num,
            "grc": grc,
            "grc_lat": transliterate_greek(grc),
            "en": en,
            "cs": cs,
            "cs_mod": cs_mod,
        })

    # 2. Build 25 Propositions
    propositions = []
    for num in range(1, 26):
        k = str(num)
        spec = PROPS[num]
        grc_paras = raw["grc"][k]["paragraphs"]
        en_paras = [clean_perseus_en(p) for p in raw["eng"][k]["paragraphs"]]
        n_steps = len(spec["steps"])
        grc_aligned = split_paras_to_n(grc_paras, n_steps)
        en_aligned = split_paras_to_n(en_paras, n_steps)

        segments = []
        pts_set = set()
        segs_set = set()
        for idx, (part, op_label, claim, focus, tools, cs, cs_mod) in enumerate(spec["steps"]):
            for f in focus:
                if f.startswith("seg:"):
                    segs_set.add(f)
                    raw_s = f[4:]
                    if len(raw_s) == 2:
                        pts_set.add("pt:" + raw_s[0])
                        pts_set.add("pt:" + raw_s[1])
                    else:
                        pts_set.add("pt:" + raw_s)
                elif f.startswith("pt:"):
                    pts_set.add(f)
            seg_obj = {
                "step": idx,
                "part": part,
                "grc": grc_aligned[idx],
                "grc_lat": transliterate_greek(grc_aligned[idx]),
                "en": en_aligned[idx],
                "cs": cs,
                "cs_mod": cs_mod,
                "focus": focus,
            }
            if part in ("construction", "proof"):
                seg_obj["op_label"] = op_label
                seg_obj["claim"] = claim
            if tools:
                seg_obj["tools"] = tools
            segments.append(seg_obj)

        propositions.append({
            "id": f"V.{num}",
            "book": 5,
            "number": num,
            "roman": ROMANS[num],
            "kind": spec["kind"],
            "title_cs": spec["title_cs"],
            "title_en": spec["title_en"],
            "negative_conditions": spec["neg"],
            "dependencies": {
                "explicit": spec["deps_exp"],
                "hidden_or_axiomatic": spec["deps_hid"],
            },
            "footnotes": spec["footnotes"],
            "entities": {
                "points": sorted(pts_set),
                "segments": sorted(segs_set),
                "circles": [],
                "angles": [],
                "polygons": [],
            },
            "segments": segments,
        })

    out = {
        "book": 5,
        "title_cs": "Kniha V — Eudoxova teorie poměrů a úměrnosti obecných veličin",
        "title_en": "Book V — Eudoxus' Theory of Ratios and Proportions of General Magnitudes",
        "foundations": {
            "definitions": definitions,
            "postulates": [],
            "common_notions": [],
        },
        "propositions": propositions,
    }
    OUT_PATH.write_text(json.dumps(out, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Built {OUT_PATH}: {len(definitions)} definitions, {len(propositions)} propositions, {sum(len(p['segments']) for p in propositions)} segments, {sum(len(p['footnotes']) for p in propositions)} footnotes.")


if __name__ == "__main__":
    build()
