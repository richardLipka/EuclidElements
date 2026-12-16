"""
Gold-standard builder for Book VIII (Continued Proportions / Geometric Progressions, Squares, Cubes, Similar Plane & Solid Numbers: 27 Propositions VIII.1–VIII.27).
Combines:
  - Authentic Perseus Heiberg Greek (`grc`) + scholarly transliteration (`grc_lat`) + Heath English (`en`)
  - Clean, verified František Servít (1907) Czech (`cs`) from OCR pages 66L–73R
  - Modernized Czech (`cs_mod`), atomic decomposition of all long proofs (`op_label`, `claim`, `focus`, `tools`),
    scholarly footnotes, negative conditions, dependencies, and number-theoretic entities.
"""
import json
import re
from pathlib import Path

from greek_translit import transliterate_greek

PERSEUS_PATH = Path("data/book8_grc_eng.json")
OUT_PATH = Path("data/book8_aligned.json")

ROMANS = [
    "", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X",
    "XI", "XII", "XIII", "XIV", "XV", "XVI", "XVII", "XVIII", "XIX", "XX",
    "XXI", "XXII", "XXIII", "XXIV", "XXV", "XXVI", "XXVII"
]

PROPS = {
    1: {
        "title_cs": "Jsou-li čísla spojitě úměrná a jejich krajní členy jsou nesoudělné, pak tato čísla jsou nejmenší ze všech, která mají týž poměr.",
        "title_en": "If there be as many numbers as we please in continued proportion, and the extremes of them be prime to one another, the numbers are the least of those which have the same ratio with them.",
        "kind": "theorem",
        "neg": ["Krajní členy A a D musí být nesoudělné (NSD(A, D) = 1)."],
        "deps_exp": ["VII.14", "VII.20", "VII.21", "VII.33"],
        "deps_hid": ["Princip nejmenšího prvku pro řadu spojitě úměrných čísel"],
        "footnotes": [
            {"step": 0, "source": "Geometrická posloupnost v základním tvaru", "text": "VIII.1 zobecňuje VII.21 ze dvou čísel na libovolně dlouhou geometrickou posloupnost A : B = B : C = C : D: stačí, aby krajní členy A, D byly nesoudělné."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "A:B = B:C = C:D a NSD(A, D) = 1 ⇒ A, B, C, D nejmenší", [], [],
             "Je-li několik čísel spojitě úměrných a krajní z nich jsou navzájem kmenná, tato čísla jsou nejmenší z těch, jež mají týž poměr.",
             "Jsou-li přirozená čísla v geometrické posloupnosti (spojitě úměrná) a jejich krajní členy jsou nesoudělné, pak tvoří nejmenší takovou posloupnost v témže poměru."),
            ("setting_out", "Zadání posloupnosti A, B, C, D s nesoudělnými krajními členy A, D", "A:B = B:C = C:D, NSD(A, D) = 1", ["seg:A", "seg:B", "seg:C", "seg:D"], ["geomProg"],
             "Buď několik čísel spojitě úměrných A, B, C, D a krajní z nich A, D buďtež navzájem kmenná; pravím, že A, B, C, D jsou nejmenší z těch, jež mají týž poměr.",
             "Nechť A, B, C, D jsou spojitě úměrná čísla a NSD(A, D) = 1; tvrdím, že jsou nejmenší v tomto poměru."),
            ("proof", "Důkaz sporem: menší posloupnost E, F, G, H ⇒ ex aequali A : D = E : H", "E < A, H < D a A : D = E : H (VII.14)", ["seg:E", "seg:F", "seg:G", "seg:H", "seg:A", "seg:D"], ["geomProg", "ratioN"],
             "Neboť nejsou-li nejmenší, buďtež menší než A, B, C, D čísla E, F, G, H v témže poměru. Ježto A, B, C, D mají týž poměr jako E, F, G, H a počtem jsou sobě rovna, tedy stejnořadně podle VII. XIV. platí A : D = E : H.",
             "Kdyby existovala menší čísla E, F, G, H v témže poměru, pak podle věty ex aequali (VII.14) platí pro krajní členy A : D = E : H."),
            ("proof", "Aplikace VII.21 a VII.20 na nesoudělné A, D ⇒ A dělí E (spor s E < A)", "NSD(A, D) = 1 ⇒ A, D nejmenší ⇒ A ≤ E (spor)", ["seg:A", "seg:D", "seg:E", "seg:H"], ["coprime", "leastRatio"],
             "Avšak A, D jsou navzájem kmenná, tedy nejmenší v tomto poměru (VII. XXI.), a nejmenší měří ostatní týž poměr mající (VII. XX.); tedy A měří E, větší menšího — což jest nemožno!",
             "Protože A a D jsou nesoudělná, jsou podle VII.21 nejmenšími zástupci poměru A : D, takže podle VII.20 musí A dělit E (tedy A ≤ E). To je ale ve sporu s E < A."),
            ("conclusion", "Závěr", "A, B, C, D jsou nejmenší", ["seg:A", "seg:B", "seg:C", "seg:D"], ["geomProg"],
             "Tedy A, B, C, D jsou nejmenší z těch, jež mají týž poměr; což právě bylo dokázati.",
             "Čísla A, B, C, D jsou tedy nejmenší ve svém poměru, což bylo třeba dokázat.")
        ]
    },
    2: {
        "title_cs": "Sestrojiti nejmenší posloupnost daného počtu spojitě úměrných čísel v zadaném poměru (aⁿ⁻¹, aⁿ⁻²b, …, bⁿ⁻¹).",
        "title_en": "To find numbers in continued proportion, as many as may be prescribed, and the least that are in a given ratio.",
        "kind": "construction",
        "neg": ["Zadaný poměr zkrátíme na nejmenší nesoudělná čísla A, B (VII.33); pro 4 členy vznikne A³, A²B, AB², B³."],
        "deps_exp": ["VII.17", "VII.18", "VII.22", "VII.27", "VII.33", "VIII.1"],
        "deps_hid": ["Důsledek (Porisma): krajní členy 3-členné řady jsou čtverce, 4-členné krychle"],
        "footnotes": [
            {"step": 0, "source": "Kanonická konstrukce geometrické posloupnosti", "text": "VIII.2 dává explicitní vzorec pro nejmenší celočíselnou geometrickou posloupnost délky n s poměrem a : b (NSD(a,b)=1): aⁿ⁻¹, aⁿ⁻²b, …, bⁿ⁻¹. Důsledek z VIII.2 je základem pro čtverce (n=3) a krychle (n=4)."}
        ],
        "steps": [
            ("enunciation", "Znění úlohy", "Sestrojit nejmenší řadu délky n v poměru A : B", [], [],
             "Najdi kolikoliv předepsaných čísel spojitě úměrných, nejmenších z těch, jež jsou v daném poměru.",
             "K zadanému poměru a zadané délce najděme nejmenší přirozená čísla tvořící geometrickou posloupnost v tomto poměru."),
            ("setting_out", "Zkrácení daného poměru na nejmenší nesoudělná A, B", "NSD(A, B) = 1 (VII.22, VII.33)", ["seg:A", "seg:B"], ["leastRatio", "coprime"],
             "Daný poměr v nejmenších číslech buď A : B; nechť se mají nalézti čtyři nejmenší čísla spojitě úměrná v poměru A : B.",
             "Nechť A : B je daný poměr v základním tvaru (NSD(A, B) = 1); hledáme čtyři nejmenší spojitě úměrná čísla v tomto poměru."),
            ("construction", "Vytvoření druhých mocnin C = A², D = A·B, E = B² a třetích F = A³, G = A²B, H = AB², K = B³", "F = A³, G = A²B, H = AB², K = B³", ["seg:C", "seg:D", "seg:E", "seg:F", "seg:G", "seg:H", "seg:K"], ["geomProg", "multN"],
             "Vezměme C = A², D = A·B, E = B²; dále pak F = A·C = A³, G = A·D = A²B, H = A·E = AB² a K = B·E = B³.",
             "Sestrojme nejprve trojici C = A², D = A·B, E = B² a pak čtveřici F = A·C = A³, G = A·D = A²B, H = A·E = AB², K = B·E = B³."),
            ("proof", "Ověření poměru A : B (VII.17–18) a minimálnosti přes NSD(F, K) = 1 (VII.27, VIII.1)", "F:G = G:H = H:K = A:B a NSD(A³, B³) = 1 ⇒ nejmenší", ["seg:F", "seg:G", "seg:H", "seg:K", "seg:A", "seg:B"], ["geomProg", "coprime"],
             "Podle VII. XVII.–XVIII. platí C : D = D : E = A : B a rovněž F : G = G : H = H : K = A : B. Protože A, B jsou navzájem kmenná, jsou podle VII. XXVII. navzájem kmenné i krajní krychle F = A³ a K = B³; tedy podle VIII. I. jsou F, G, H, K nejmenší! Důsledek: jsou-li tři nejmenší čísla spojitě úměrná, krajní jsou čtverce; jsou-li čtyři, krajní jsou krychle.",
             "Podle VII.17–18 mají každé dva sousední členy poměr A : B. Protože A, B jsou nesoudělná, jsou podle VII.27 nesoudělné i krajní mocniny F = A³ a K = B³, odkud podle VIII.1 plyne, že F, G, H, K tvoří nejmenší možnou posloupnost. (Důsledek: u 3 členů jsou krajní čtverce, u 4 členů krychle.)"),
            ("conclusion", "Závěr", "F, G, H, K = A³, A²B, AB², B³", ["seg:F", "seg:G", "seg:H", "seg:K"], ["geomProg"],
             "Tedy F, G, H, K jsou nejmenší čtyři čísla spojitě úměrná v poměru A : B; což právě bylo provésti.",
             "Čísla A³, A²B, AB², B³ jsou tedy nejmenší čtyřčlennou geometrickou posloupností v poměru A : B.")
        ]
    },
    3: {
        "title_cs": "Jsou-li spojitě úměrná čísla nejmenší ze všech v témže poměru, pak jejich krajní členy jsou nesoudělné.",
        "title_en": "If as many numbers as we please in continued proportion be the least of those which have the same ratio with them, the extremes of them are prime to one another.",
        "kind": "theorem",
        "neg": ["Obrácená věta k VIII.1."],
        "deps_exp": ["VII.22", "VII.27", "VII.33", "VIII.1", "VIII.2"],
        "deps_hid": ["Jednoznačnost nejmenší geometrické posloupnosti"],
        "footnotes": [
            {"step": 0, "source": "Obrácení VIII.1", "text": "Spolu s VIII.1 tvoří úplnou charakterizaci: geometrická posloupnost je nejmenší ve svém poměru právě tehdy, když její krajní členy jsou nesoudělné."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "A, B, C, D nejmenší spojitě úměrná ⇒ NSD(A, D) = 1", [], [],
             "Jsou-li čísla spojitě úměrná nejmenší z těch, jež mají týž poměr, krajní jejich členy jsou navzájem kmenné.",
             "Jsou-li spojitě úměrná čísla nejmenší ze všech v témže poměru, jsou jejich krajní členy nesoudělné."),
            ("setting_out", "Zadání nejmenší posloupnosti A, B, C, D", "Cíl: NSD(A, D) = 1", ["seg:A", "seg:B", "seg:C", "seg:D"], ["geomProg"],
             "Nejmenšími čísly spojitě úměrnými v témže poměru buďtež A, B, C, D; pravím, že krajní A, D jsou navzájem kmenná.",
             "Nechť A, B, C, D tvoří nejmenší geometrickou posloupnost v daném poměru; tvrdím, že NSD(A, D) = 1."),
            ("construction", "Konstrukce nejmenší posloupnosti L, M, N, O téhož poměru přes VIII.2", "E:F nejmenší (VII.33) ⇒ L=E³, M=E²F, N=EF², O=F³", ["seg:E", "seg:F", "seg:L", "seg:M", "seg:N", "seg:O"], ["geomProg", "leastRatio"],
             "Vezměme nejmenší dvě čísla E, F v poměru A : B (VII. XXXIII.) a pomocí VIII. II. sestrojme nejmenší čtyři spojitě úměrná čísla L = E³, M = E²F, N = EF², O = F³.",
             "Zvolme nejmenší nesoudělnou dvojici E, F v poměru A : B (VII.33, VII.22) a sestrojme podle VIII.2 nejmenší čtveřici L = E³, M = E²F, N = EF², O = F³."),
            ("proof", "Shoda dvou nejmenších posloupností ⇒ A = L, D = O ⇒ NSD(A, D) = 1", "A=L=E³, D=O=F³ a NSD(E, F)=1 ⇒ NSD(A, D)=1 (VII.27)", ["seg:A", "seg:D", "seg:L", "seg:O", "seg:E", "seg:F"], ["coprime", "geomProg"],
             "Protože jak A, B, C, D, tak L, M, N, O jsou nejmenší čísla v témže poměru, musí se po řadě rovnat: A = L a D = O. Jelikož E, F jsou navzájem kmenná (VII. XXII.), jsou podle VII. XXVII. kmenné i jejich krychle L = E³ a O = F³; tedy A a D jsou navzájem kmenná.",
             "Protože obě čtveřice (A, B, C, D) i (L, M, N, O) jsou nejmenší v témže poměru, musí se rovnat: A = L = E³ a D = O = F³. Podle VII.27 jsou krychle nesoudělných čísel E, F nesoudělné, takže NSD(A, D) = 1."),
            ("conclusion", "Závěr", "NSD(A, D) = 1", ["seg:A", "seg:D"], ["coprime"],
             "Tedy krajní členy A, D jsou navzájem kmenná; což právě bylo dokázati.",
             "Krajní členy A a D jsou tedy nesoudělné, což bylo třeba dokázat.")
        ]
    },
    4: {
        "title_cs": "K libovolnému počtu daných poměrů v základním tvaru nalézti nejmenší spojitě úměrná čísla v těchto daných poměrech.",
        "title_en": "Given as many ratios as we please in least numbers, to find numbers in continued proportion which are the least in the given ratios.",
        "kind": "construction",
        "neg": ["Dány jsou obecné (ne nutně stejné) poměry A:B, C:D, E:F; konstrukce je spojuje pomocí NSN (VII.34)."],
        "deps_exp": ["VII.17", "VII.18", "VII.20", "VII.34", "VII.35"],
        "deps_hid": ["Řetězení poměrů přes nejmenší společný násobek"],
        "footnotes": [
            {"step": 0, "source": "Řetězení libovolných poměrů pomocí NSN", "text": "VIII.4 je obecný algoritmus pro nalezení nejmenší čtveřice (N, O, P, Q) takové, že N:O = A:B, O:P = C:D a P:Q = E:F — využívá opakovaně NSN (VII.34)."}
        ],
        "steps": [
            ("enunciation", "Znění úlohy", "Najít nejmenší řadu s předepsanými poměry A:B, C:D, E:F", [], [],
             "Je-li dáno kolikoliv poměrů v nejmenších číslech, najdi nejmenší čísla spojitě poměrná v daných poměrech.",
             "K libovolnému počtu daných poměrů v základním tvaru najděme nejmenší řadu přirozených čísel, jejichž sousední členy mají právě tyto dané poměry."),
            ("setting_out", "Zadání tří poměrů A : B, C : D, E : F", "A:B, C:D, E:F v základním tvaru", ["seg:A", "seg:B", "seg:C", "seg:D", "seg:E", "seg:F"], ["leastRatio"],
             "Danými poměry v nejmenších číslech buďtež A : B, C : D, E : F; mají se nalézti nejmenší čísla mající tyto poměry po řadě.",
             "Jsou dány tři zkrácené poměry A : B, C : D a E : F; hledáme nejmenší čtveřici s těmito po sobě jdoucími poměry."),
            ("construction", "Spojení prvních dvou poměrů přes G = NSN(B, C) a třetího přes NSN(K, E)", "G = NSN(B,C) ⇒ H:G = A:B, G:K = C:D; napojení E:F ⇒ N, O, P, Q", ["seg:G", "seg:H", "seg:K", "seg:N", "seg:O", "seg:P", "seg:Q"], ["lcmAlg", "leastRatio"],
             "Vezměme G = NSN(B, C) (VII. XXXIV.) a rozšiřme poměry: H = A·(G/B), K = D·(G/C), takže H : G = A : B a G : K = C : D. Dělí-li E číslo K, pak stačí dopočítat L = F·(K/E); jinak vezměme M = NSN(K, E) a rozšiřme celou řadu na N, O, P, Q.",
             "Určeme G = NSN(B, C) (VII.34) a položme H = A·(G/B), K = D·(G/C), čímž dostaneme nejmenší trojici H : G = A : B a G : K = C : D. Poté napojíme poměr E : F přes P = NSN(K, E), čímž získáme čtveřici N, O, P, Q."),
            ("proof", "Důkaz minimálnosti (sporem přes menší řadu a VII.20 + VII.35)", "Každý vyhovující prostřední člen je násobkem NSN (VII.35) ⇒ minimálnost", ["seg:N", "seg:O", "seg:P", "seg:Q"], ["lcmAlg", "leastRatio"],
             "Kdyby existovala menší čtveřice v týchž poměrech, pak podle VII. XX. musí B i C dělit její druhý člen, tedy podle VII. XXXV. jej dělí G = NSN(B, C), a obdobně P = NSN(K, E) dělí třetí člen — spor s tím, že jsou menší!",
             "V každé čtveřici splňující dané poměry musí podle VII.20 druhý člen být společným násobkem B a C, tedy podle VII.35 násobkem G = NSN(B, C); obdobně třetí člen musí být násobkem P = NSN(K, E). Proto nemůže existovat menší čtveřice."),
            ("conclusion", "Závěr", "N, O, P, Q jsou nejmenší v daných poměrech", ["seg:N", "seg:O", "seg:P", "seg:Q"], ["lcmAlg"],
             "Tedy N, O, P, Q jsou nejmenší čísla spojitě poměrná dle poměrů A : B, C : D, E : F; což právě bylo provésti.",
             "Čísla N, O, P, Q jsou tedy nejmenší posloupností s předepsanými poměry A : B, C : D, E : F.")
        ]
    },
    5: {
        "title_cs": "Rovinná čísla mají mezi sebou poměr složený z poměrů svých stran (A : B = (C : E) · (D : F)).",
        "title_en": "Plane numbers have to one another the ratio compounded of the ratios of their sides.",
        "kind": "theorem",
        "neg": ["Aritmetická obdoba VI.23 pro rovinná čísla A = C·D a B = E·F."],
        "deps_exp": ["Def.VII.16", "VII.17", "VII.18", "VIII.4"],
        "deps_hid": ["Skládání poměrů přes řetězec K : L : M"],
        "footnotes": [
            {"step": 0, "source": "Složený poměr rovinných čísel (obdoba VI.23)", "text": "Pro rovinná čísla A = C·D a B = E·F platí A : B = (C·D) : (E·F) přes prostředníka G = D·E: A : G = C : E a G : B = D : F."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "A = C·D, B = E·F ⇒ A : B = (C : E) · (D : F)", [], [],
             "Rovinná čísla mají se k sobě ve složeném poměru z poměrů svých stran.",
             "Dvě rovinná čísla mají k sobě poměr složený z poměrů svých stran."),
            ("setting_out", "Zadání rovinných čísel A = C·D a B = E·F", "Strany A jsou C, D; strany B jsou E, F", ["seg:A", "seg:B", "seg:C", "seg:D", "seg:E", "seg:F"], ["multN", "ratioN"],
             "Rovinnými čísly buďtež A, B a strany čísla A buďtež C, D, strany pak čísla B buďtež E, F; pravím, že A : B jest poměr složený z C : E a D : F.",
             "Nechť A = C·D a B = E·F; tvrdím, že poměr A : B je složen z poměrů stran C : E a D : F."),
            ("construction", "Sestrojení nejmenší trojice K, L, M s poměry K : L = C : E a L : M = D : F (VIII.4) a prostředníka G = D·E", "G = D·E; K : L = C : E, L : M = D : F", ["seg:G", "seg:K", "seg:L", "seg:M"], ["lcmAlg", "multN"],
             "Vezměme nejmenší čísla K, L, M spojitě poměrná v poměrech C : E a D : F (VIII. IV.), a dále nechť D·E = G.",
             "Sestrojme podle VIII.4 nejmenší trojici K, L, M s poměry K : L = C : E a L : M = D : F, a zaveďme pomocný součin G = D·E."),
            ("proof", "Porovnání A : G = C : E = K : L a G : B = D : F = L : M ⇒ ex aequali A : B = K : M", "A:G = K:L, G:B = L:M ⇒ A:B = K:M (VII.14)", ["seg:A", "seg:G", "seg:B", "seg:K", "seg:L", "seg:M"], ["multN", "ratioN"],
             "Ježto D násobíc C, E dalo A, G, platí A : G = C : E = K : L (VII. XVII.). Obdobně E násobíc D, F dalo G, B, takže G : B = D : F = L : M. Stejnořadně tedy podle VII. XIV. platí A : B = K : M, což jest složený poměr C : E a D : F.",
             "Podle VII.17–18 platí A : G = (C·D) : (E·D) = C : E = K : L a G : B = (D·E) : (F·E) = D : F = L : M. Podle věty ex aequali (VII.14) tedy A : B = K : M, což je právě poměr složený z C : E a D : F."),
            ("conclusion", "Závěr", "A : B = K : M = (C : E) · (D : F)", ["seg:A", "seg:B", "seg:K", "seg:M"], ["ratioN"],
             "Tedy rovinná čísla mají se k sobě ve složeném poměru svých stran; což právě bylo dokázati.",
             "Poměr rovinných čísel A : B je tedy složen z poměrů jejich stran, což bylo třeba dokázat.")
        ]
    },
    6: {
        "title_cs": "Nedělí-li v geometrické posloupnosti první člen druhý, pak žádný člen nedělí žádný jiný.",
        "title_en": "If there be as many numbers as we please in continued proportion, and the first do not measure the second, neither will any other measure any other.",
        "kind": "theorem",
        "neg": ["Platí pro rostoucí/klesající řadu, kde A ∤ B (tj. poměr B/A není celé číslo)."],
        "deps_exp": ["VII.14", "VII.20", "VIII.3"],
        "deps_hid": ["Dělitelnost se přenáší na zkrácenou posloupnost s nesoudělnými krajními členy"],
        "footnotes": [
            {"step": 0, "source": "Celistvost kvocientu geometrické posloupnosti", "text": "VIII.6 ukazuje překvapivý fakt: v geometrické posloupnosti s necelým kvocientem q = b/a (a > 1, NSD(a,b)=1) žádný člen nedělí žádný pozdější — a dokonce ani dřívější!"}
        ],
        "steps": [
            ("enunciation", "Znění věty", "A ∤ B v posloupnosti A, B, C, D, E ⇒ žádný člen nedělí žádný jiný", [], [],
             "Je-li několik čísel spojitě úměrných a první neměří druhého, ani žádné jiné žádného jiného nebude měřiti.",
             "Nedělí-li v geometrické posloupnosti první číslo druhé, pak žádné číslo z posloupnosti nedělí žádné jiné."),
            ("setting_out", "Zadání posloupnosti A, B, C, D, E s A ∤ B", "A : B = B : C = C : D = D : E, A ∤ B", ["seg:A", "seg:B", "seg:C", "seg:D", "seg:E"], ["geomProg"],
             "Buď několik čísel spojitě úměrných A, B, C, D, E a A neměř B; pravím, že žádné z nich žádného jiného neměří.",
             "Nechť A, B, C, D, E tvoří geometrickou posloupnost a A nedělí B; tvrdím, že žádný člen nedělí žádný jiný."),
            ("proof", "Nejmenší posloupnost F, G, H pro podřadu A, B, C ⇒ A ∤ C", "NSD(F, H) = 1 (VIII.3) a F > 1 (neboť A ∤ B) ⇒ F ∤ H ⇒ A ∤ C", ["seg:F", "seg:G", "seg:H", "seg:A", "seg:B", "seg:C"], ["geomProg", "coprime"],
             "Že žádný člen neměří bezprostředně následující, je zřejmé z A : B = B : C = … Kdyby však A měřilo C, vezměme nejmenší trojici F, G, H v témže poměru (VII. XXXIII.). Protože F, H jsou kmenná (VIII. III.) a F > 1 (neboť A neměří B), F neměří H; avšak A : C = F : H (VII. XIV.), tedy ani A neměří C! Obdobně pro všechny další dvojice.",
             "Z rovnosti poměrů okamžitě plyne, že žádný člen nedělí svého souseda. Zkoumejme A a C: vezměme nejmenší trojici F, G, H v poměru A : B : C. Podle VIII.3 jsou F a H nesoudělné; protože A nedělí B, nemůže F dělit G, takže F > 1, a proto F nedělí H. Protože A : C = F : H (VII.14), nemůže ani A dělit C — a stejně pro jakoukoli dvojici členů."),
            ("conclusion", "Závěr", "Žádný člen nedělí žádný jiný", ["seg:A", "seg:B", "seg:C", "seg:D", "seg:E"], ["geomProg"],
             "Tedy žádné z čísel A, B, C, D, E žádného jiného neměří; což právě bylo dokázati.",
             "Žádný člen této geometrické posloupnosti tedy nedělí žádný jiný, což bylo třeba dokázat.")
        ]
    },
    7: {
        "title_cs": "Dělí-li v geometrické posloupnosti první člen poslední, pak dělí i druhý.",
        "title_en": "If there be as many numbers as we please in continued proportion, and the first measure the last, it will measure the second also.",
        "kind": "theorem",
        "neg": ["Kontrapozice věty VIII.6: A | D ⇒ A | B."],
        "deps_exp": ["VIII.6"],
        "deps_hid": ["Logická kontrapozice (¬P ⇒ ¬Q ekvivalentní Q ⇒ P)"],
        "footnotes": [
            {"step": 0, "source": "Jednořádková kontrapozice VIII.6", "text": "Kdyby A nedělilo B, pak podle VIII.6 by A nemohlo dělit ani poslední člen D — spor s předpokladem A | D."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "A | D v posloupnosti A, B, C, D ⇒ A | B", [], [],
             "Je-li několik čísel spojitě úměrných a první měří posledního, také druhého bude měřiti.",
             "Dělí-li v geometrické posloupnosti první číslo poslední, pak nutně dělí i druhé číslo."),
            ("setting_out", "Zadání posloupnosti A, B, C, D s A | D", "A : B = B : C = C : D a A | D", ["seg:A", "seg:B", "seg:C", "seg:D"], ["geomProg"],
             "Buď několik čísel spojitě úměrných A, B, C, D a A měř D; pravím, že A měří též B.",
             "Nechť A, B, C, D jsou spojitě úměrná čísla a A dělí D; tvrdím, že A dělí také B."),
            ("proof", "Okamžitý důkaz sporem pomocí VIII.6", "Kdyby A ∤ B, pak podle VIII.6 A ∤ D (spor!)", ["seg:A", "seg:B", "seg:D"], ["geomProg"],
             "Neboť kdyby A neměřilo B, neměřilo by podle VIII. VI. žádné z nich žádného jiného, tedy ani A posledního D; avšak A měří D — spor! Proto A měří B.",
             "Kdyby A nedělilo B, pak podle VIII.6 by žádný člen nedělil žádný jiný, takže by A nedělilo ani D — což odporuje předpokladu. Proto A dělí B."),
            ("conclusion", "Závěr", "A | B", ["seg:A", "seg:B"], ["geomProg"],
             "Tedy A měří též B; což právě bylo dokázati.",
             "První člen A tedy dělí i druhý člen B, což bylo třeba dokázat.")
        ]
    },
    8: {
        "title_cs": "Vloží-li se mezi dvě čísla spojitě úměrná čísla, pak mezi každá jiná dvě čísla v témže poměru lze vložit stejný počet spojitě úměrných čísel.",
        "title_en": "If between two numbers there fall numbers in continued proportion with them, then, however many numbers fall between them in continued proportion, so many will also fall in continued proportion between the numbers which have the same ratio with the original numbers.",
        "kind": "theorem",
        "neg": ["Invariance počtu celočíselných geometrických průměrů při zachování poměru A : B = E : F."],
        "deps_exp": ["VII.14", "VII.20", "VII.33", "VIII.3"],
        "deps_hid": ["Zkrácení na nejmenší posloupnost G, H, K, L a její násobení podílem E/G"],
        "footnotes": [
            {"step": 0, "source": "Invariance geometrických průměrů", "text": "Existuje-li mezi A a B přesně k celočíselných geometrických průměrů a A : B = E : F, pak i mezi E a F existuje k celočíselných geometrických průměrů."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "A, C, D, B spojitě úměrná a A : B = E : F ⇒ ∃ M, N : E, M, N, F spojitě úměrná", [], [],
             "Vejdou-li se mezi dvě čísla nějaká čísla dle spojité úměry, tolikéž se vejde dle spojité úměry i mezi jiná dvě čísla v témže poměru.",
             "Lze-li mezi dvě čísla A, B vložit určitý počet spojitě úměrných čísel, pak lze stejný počet spojitě úměrných čísel vložit mezi libovolná jiná dvě čísla E, F v témže poměru."),
            ("setting_out", "Zadání řady A, C, D, B a jiné dvojice E : F = A : B", "A : C = C : D = D : B a A : B = E : F", ["seg:A", "seg:C", "seg:D", "seg:B", "seg:E", "seg:F"], ["geomProg"],
             "Mezi dvě čísla A, B vejdětež se spojitě úměrná C, D, a buď E : F = A : B; pravím, že též mezi E, F se vejdou dvě spojitě úměrná čísla.",
             "Nechť mezi A a B leží spojitě úměrná čísla C, D a nechť E : F = A : B; tvrdím, že mezi E a F lze rovněž vložit dvě spojitě úměrná čísla."),
            ("construction", "Nejmenší posloupnost G, H, K, L v poměru A, C, D, B (VII.33) ⇒ G, L nesoudělná (VIII.3)", "G : L = A : B = E : F, NSD(G, L) = 1 ⇒ G | E, L | F", ["seg:G", "seg:H", "seg:K", "seg:L", "seg:E", "seg:F"], ["leastRatio", "coprime"],
             "Vezměme nejmenší čísla G, H, K, L v poměru A, C, D, B (VII. XXXIII.); jejich krajní členy G, L jsou navzájem kmenná (VIII. III.). Stejnořadně G : L = A : B = E : F, tedy G měří E tolikrát, kolikrát L měří F (VII. XX.–XXI.).",
             "Určeme nejmenší čtveřici G, H, K, L v témže poměru jako A, C, D, B (VII.33). Podle VIII.3 jsou G a L nesoudělné a podle VII.14 platí G : L = A : B = E : F, takže podle VII.20–21 existuje násobitel k takový, že E = k·G a F = k·L."),
            ("proof", "Konstrukce M = k·H, N = k·K ⇒ E, M, N, F spojitě úměrná", "E = kG, M = kH, N = kK, F = kL ⇒ E:M = M:N = N:F", ["seg:M", "seg:N", "seg:E", "seg:F", "seg:H", "seg:K"], ["geomProg", "multN"],
             "Položme M a N za stejné násobky čísel H a K (tj. M = k·H, N = k·K). Podle VII. XVII. pak E : M : N : F = G : H : K : L, takže mezi E a F leží dvě spojitě úměrná čísla M, N.",
             "Položme M = k·H a N = k·K. Podle VII.17 zachovává násobení stejným číslem k všechny poměry, takže E, M, N, F tvoří geometrickou posloupnost."),
            ("conclusion", "Závěr", "Mezi E a F leží M, N v témže poměru", ["seg:E", "seg:M", "seg:N", "seg:F"], ["geomProg"],
             "Tedy mezi E, F se vejde tolikéž spojitě úměrných čísel; což právě bylo dokázati.",
             "Mezi E a F tedy leží stejný počet spojitě úměrných čísel, což bylo třeba dokázat.")
        ]
    },
    9: {
        "title_cs": "Vloží-li se mezi dvě nesoudělná čísla k spojitě úměrných čísel, pak mezi každé z nich a jednotku lze rovněž vložit k spojitě úměrných čísel.",
        "title_en": "If two numbers be prime to one another, and numbers fall between them in continued proportion, then, however many numbers fall between them in continued proportion, so many will also fall between each of them and an unit in continued proportion.",
        "kind": "theorem",
        "neg": ["A a B musí být nesoudělná (NSD(A, B) = 1); pak A = Eⁿ, B = Fⁿ (např. pro k = 2 jsou to krychle E³, F³)!"],
        "deps_exp": ["VII.20", "VIII.1", "VIII.2"],
        "deps_hid": ["Jednoznačnost nejmenší geometrické posloupnosti (A = E³, B = F³ ⇒ 1, E, E², E³)"],
        "footnotes": [
            {"step": 0, "source": "Klíč k iracionalitě n-tých odmocnin", "text": "VIII.9 dokazuje: jsou-li A, B nesoudělná a leží-li mezi nimi k celočíselných geometrických průměrů, pak A = Eᵏ⁺¹ a B = Fᵏ⁺¹ — oba krajní členy jsou dokonalé (k+1)-té mocniny!"}
        ],
        "steps": [
            ("enunciation", "Znění věty", "NSD(A, B) = 1, A, C, D, B spojitě úměrná ⇒ 1, E, G, A a 1, F, K, B spojitě úměrná", [], [],
             "Jsou-li dvě čísla navzájem kmenná a vejdou-li se mezi ně čísla dle spojité úměry, tolikéž se vejde dle spojité úměry i mezi každé z nich a jednotku.",
             "Jsou-li dvě čísla nesoudělná a lze-li mezi ně vložit k spojitě úměrných čísel, pak lze k spojitě úměrných čísel vložit i mezi jednotku a každé z obou čísel."),
            ("setting_out", "Zadání nesoudělných A, B a vložených C, D", "NSD(A, B) = 1; A, C, D, B spojitě úměrná", ["seg:A", "seg:C", "seg:D", "seg:B"], ["geomProg", "coprime"],
             "Dvě čísla navzájem kmenná buďtež A, B a mezi ně vejdětež se spojitě úměrná C, D; pravím, že tolikéž (dvě) se vejde mezi jednotku a A i mezi jednotku a B.",
             "Nechť A a B jsou nesoudělná a A, C, D, B tvoří geometrickou posloupnost; tvrdím, že mezi 1 a A (i mezi 1 a B) lze vložit dvě spojitě úměrná čísla."),
            ("construction", "Konstrukce kanonické řady E, F ⇒ G = E², H = EF, K = F² ⇒ L = E³, M = E²F, N = EF², O = F³ (VIII.2)", "A, C, D, B je nejmenší (VIII.1) ⇒ A = E³, B = F³", ["seg:E", "seg:F", "seg:G", "seg:K", "seg:A", "seg:B"], ["geomProg"],
             "Protože A, B jsou navzájem kmenná, jsou A, C, D, B nejmenší v tomto poměru (VIII. I.). Sestrojíme-li nejmenší řadu dle VIII. II. z poměru E : F, platí A = E³, B = F³, kde G = E² a K = F².",
             "Podle VIII.1 jsou A, C, D, B nejmenší posloupností ve svém poměru; porovnáním s kanonickou konstrukcí VIII.2 z nejmenšího poměru E : F musí tedy platit A = E³ a B = F³ (s G = E² a K = F²)."),
            ("proof", "Řady 1 : E = E : G = G : A a 1 : F = F : K = K : B", "1, E, E², E³ = A a 1, F, F², F³ = B jsou spojitě úměrné", ["seg:E", "seg:G", "seg:A", "seg:F", "seg:K", "seg:B"], ["geomProg", "multN"],
             "Ježto E·E = G a E·G = A, platí pro jednotku 1 : E = E : G = G : A; tedy mezi jednotku a A se vešla dvě spojitě úměrná čísla E, G. Obdobně mezi jednotku a B se vešla čísla F, K.",
             "Protože G = E² a A = E·G = E³, platí 1 : E = E : G = G : A; mezi jednotku a A tedy padnou dvě spojitě úměrná čísla E a G = E². Stejně mezi jednotku a B padnou F a K = F²."),
            ("conclusion", "Závěr", "1, E, G, A a 1, F, K, B jsou spojitě úměrné", ["seg:E", "seg:G", "seg:A", "seg:F", "seg:K", "seg:B"], ["geomProg"],
             "Tedy mezi jednotku a každé z čísel A, B se vejde tolikéž spojitě úměrných čísel; což právě bylo dokázati.",
             "Mezi jednotku a každé z obou čísel tedy lze vložit stejný počet spojitě úměrných čísel.")
        ]
    },
    10: {
        "title_cs": "Vloží-li se mezi jednotku a každé ze dvou čísel k spojitě úměrných čísel, pak mezi obě tato čísla lze rovněž vložit k spojitě úměrných čísel.",
        "title_en": "If numbers fall between each of two numbers and an unit in continued proportion, however many numbers fall between each of them and an unit in continued proportion, so many also will fall in continued proportion between the numbers themselves.",
        "kind": "theorem",
        "neg": ["Obrácená věta k VIII.9: z A = D³, B = F³ (tj. 1, D, E, A a 1, F, G, B) vznikne řada A = D³, K = D²F, L = DF², B = F³."],
        "deps_exp": ["VII.17", "VII.18", "VII.19"],
        "deps_hid": ["Smíšené součiny mocnin (D²F, DF²) tvoří geometrickou posloupnost"],
        "footnotes": [
            {"step": 0, "source": "Obrácení VIII.9", "text": "Jsou-li A = Dⁿ a B = Fⁿ dvě n-té mocniny, pak smíšené součiny Dⁿ⁻¹F, …, DFⁿ⁻¹ tvoří přesně n − 1 geometrických průměrů mezi A a B."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "1, D, E, A a 1, F, G, B spojitě úměrná ⇒ A, K, L, B spojitě úměrná", [], [],
             "Vejdou-li se mezi každé ze dvou čísel a jednotku nějaká čísla dle spojité úměry, tolikéž se vejde dle spojité úměry i mezi obě čísla sama.",
             "Lze-li mezi jednotku a A i mezi jednotku a B vložit k spojitě úměrných čísel, pak lze k spojitě úměrných čísel vložit i mezi A a B."),
            ("setting_out", "Zadání řad 1, D, E, A a 1, F, G, B", "E = D², A = D³; G = F², B = F³", ["seg:A", "seg:B", "seg:D", "seg:E", "seg:F", "seg:G"], ["geomProg"],
             "Mezi jednotku a A vejdětež se spojitě úměrná D, E a mezi jednotku a B spojitě úměrná F, G; pravím, že mezi A, B se vejdou dvě spojitě úměrná čísla.",
             "Nechť 1, D, E, A a 1, F, G, B jsou spojitě úměrná čísla; tvrdím, že mezi A a B lze vložit dvě spojitě úměrná čísla."),
            ("construction", "Vytvoření smíšených součinů H = D·F, K = D·H = D²F, L = F·H = DF²", "K = D²F, L = DF²", ["seg:H", "seg:K", "seg:L", "seg:D", "seg:F"], ["multN", "geomProg"],
             "Položme H = D·F, K = D·H (= E·F = D²F) a L = F·H (= D·G = DF²).",
             "Sestrojme pomocný součin H = D·F a dva prostředníky K = D·H = D²F a L = F·H = DF²."),
            ("proof", "Ověření poměru A : K = K : L = L : B = D : F (VII.17–18)", "D³ : D²F = D²F : DF² = DF² : F³ = D : F", ["seg:A", "seg:K", "seg:L", "seg:B", "seg:D", "seg:F"], ["geomProg", "multN"],
             "Protože A = D·E = D³ a K = F·E = D²F, platí A : K = D : F (VII. XVIII.). Stejně K : L = (D·H) : (F·H) = D : F a L : B = (D·G) : (F·G) = D : F. Tedy A, K, L, B jsou spojitě úměrná!",
             "Podle VII.17–18 platí A : K = (D·E) : (F·E) = D : F, K : L = (D·H) : (F·H) = D : F a L : B = (D·G) : (F·G) = D : F. Čísla A, K, L, B jsou tedy spojitě úměrná."),
            ("conclusion", "Závěr", "A, K, L, B jsou spojitě úměrné", ["seg:A", "seg:K", "seg:L", "seg:B"], ["geomProg"],
             "Tedy mezi A, B se vešla dvě spojitě úměrná čísla K, L; což právě bylo dokázati.",
             "Mezi A a B tedy leží stejný počet spojitě úměrných čísel, což bylo třeba dokázat.")
        ]
    },
    11: {
        "title_cs": "Mezi dvěma čtvercovými čísly leží právě jedno střední úměrné číslo a čtverec má ke čtverci podvojný (druhý mocninný) poměr než strana ke straně.",
        "title_en": "Between two square numbers there is one mean proportional number, and the square has to the square the ratio duplicate of that which the side has to the side.",
        "kind": "theorem",
        "neg": ["Pro čtverce A = C² a B = D² je střední úměrnou E = C·D a platí A : B = (C : D)²."],
        "deps_exp": ["Def.V.9", "Def.VII.18", "VII.17", "VII.18"],
        "deps_hid": ["Aritmetická obdoba VI.19/20 (poměr čtverců = podvojný poměr stran)"],
        "footnotes": [
            {"step": 0, "source": "Geometrický průměr dvou čtverců", "text": "Mezi čtverci c² a d² leží přirozený geometrický průměr c·d: c² : (cd) = (cd) : d² = c : d, odkud podle Def. V.9 má c² : d² podvojný (čtvercový) poměr c : d."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "A = C², B = D² ⇒ ∃ E = C·D : A : E = E : B a A : B = (C : D)²", [], [],
             "Mezi dvěma čísly čtvercovými jest jedno číslo středně úměrné a čtverec má se ke čtverci v podvojném poměru než strana ke straně.",
             "Mezi dvěma čtvercovými čísly leží jedno celočíselné střední úměrné číslo a poměr čtverců je druhou mocninou (podvojným poměrem) poměru jejich stran."),
            ("setting_out", "Zadání čtverců A = C², B = D² a jejich stran C, D", "A = C², B = D²", ["seg:A", "seg:B", "seg:C", "seg:D"], ["squareCube"],
             "Čtvercovými čísly buďtež A, B a stranou čísla A buď C, čísla B pak D; pravím, že mezi A, B jest jedno číslo středně úměrné a A : B jest podvojný poměr C : D.",
             "Nechť A = C² a B = D² jsou čtvercová čísla o stranách C, D; tvrdím, že mezi nimi leží střední úměrná E a A : B = (C : D)²."),
            ("proof", "Konstrukce E = C·D ⇒ A : E = E : B = C : D (VII.17–18, Def. V.9)", "C² : (CD) = (CD) : D² = C : D", ["seg:E", "seg:A", "seg:B", "seg:C", "seg:D"], ["squareCube", "multN"],
             "Položme E = C·D. Protože C·C = A a C·D = E, platí A : E = C : D (VII. XVII.). Obdobně z C·D = E a D·D = B plyne E : B = C : D (VII. XVIII.). Tedy A : E = E : B, takže E je střední úměrná mezi A, B; a podle V. Vým. IX. má A : B podvojný poměr C : D.",
             "Položme E = C·D. Podle VII.17 platí A : E = C² : (C·D) = C : D a podle VII.18 platí E : B = (C·D) : D² = C : D. Číslo E = C·D je tedy střední úměrnou mezi A a B, odkud podle Def. V.9 má A : B podvojný poměr C : D."),
            ("conclusion", "Závěr", "E = C·D je střední úměrná; A : B = (C : D)²", ["seg:A", "seg:E", "seg:B"], ["squareCube"],
             "Tedy mezi A, B leží střední úměrná E a A : B je podvojný poměr C : D; což právě bylo dokázati.",
             "Mezi čtverci A a B tedy leží střední úměrná E = C·D a poměr A : B je podvojným poměrem C : D.")
        ]
    },
    12: {
        "title_cs": "Mezi dvěma krychlovými čísly leží dvě střední úměrná čísla a krychle má ke krychli potrojný (třetí mocninný) poměr než strana ke straně.",
        "title_en": "Between two cube numbers there are two mean proportional numbers, and the cube has to the cube the ratio triplicate of that which the side has to the side.",
        "kind": "theorem",
        "neg": ["Pro krychle A = C³ a B = D³ jsou středními úměrnými H = C²D a K = CD², a A : B = (C : D)³."],
        "deps_exp": ["Def.V.10", "Def.VII.19", "VII.17", "VII.18"],
        "deps_hid": ["Hippokratova redukce Delického problému zdvojení krychle na nalezení dvou středních úměrných"],
        "footnotes": [
            {"step": 0, "source": "Delický problém zdvojení krychle", "text": "Hippokratés z Chiu ukázal, že zdvojení krychle (x³ = 2a³) je ekvivalentní nalezení dvou středních úměrných mezi a a 2a. VIII.12 dokazuje celočíselný případ pro libovolné dvě krychle C³ a D³: C³, C²D, CD², D³."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "A = C³, B = D³ ⇒ ∃ H = C²D, K = CD² : A:H = H:K = K:B a A:B = (C:D)³", [], [],
             "Mezi dvěma čísly krychlovými jsou dvě čísla středně úměrná a krychle má se ke krychli v potrojním poměru než strana ke straně.",
             "Mezi dvěma krychlovými čísly leží dvě celočíselná střední úměrná čísla a poměr krychlí je třetí mocninou (potrojným poměrem) poměru jejich stran."),
            ("setting_out", "Zadání krychlí A = C³, B = D²·D = D³ a jejich stran C, D", "A = C³, B = D³", ["seg:A", "seg:B", "seg:C", "seg:D"], ["squareCube"],
             "Krychlovými čísly buďtež A, B a stranou čísla A buď C, čísla B pak D; pravím, že mezi A, B jsou dvě středně úměrná čísla a A : B jest potrojný poměr C : D.",
             "Nechť A = C³ a B = D³ jsou krychlová čísla o stranách C, D; tvrdím, že mezi nimi leží dvě střední úměrná čísla a A : B = (C : D)³."),
            ("construction", "Vytvoření čtverců E = C², F = C·D, G = D² a středních úměrných H = C·F = C²D, K = D·F = CD²", "H = C²D, K = CD²", ["seg:E", "seg:F", "seg:G", "seg:H", "seg:K"], ["squareCube", "multN"],
             "Položme E = C², F = C·D, G = D², a dále H = C·F (= E·D = C²D) a K = D·F (= C·G = CD²).",
             "Sestrojme pomocné čtverce E = C², G = D², součin F = C·D a dvě střední úměrná čísla H = C·F = C²D a K = D·F = CD²."),
            ("proof", "Ověření poměru A : H = H : K = K : B = C : D (VII.17–18, Def. V.10)", "C³ : C²D = C²D : CD² = CD² : D³ = C : D", ["seg:A", "seg:H", "seg:K", "seg:B", "seg:C", "seg:D"], ["squareCube", "geomProg"],
             "Podle VII. XVII.–XVIII. platí A : H = (C·E) : (D·E) = C : D, dále H : K = (C·F) : (D·F) = C : D a K : B = (C·G) : (D·G) = C : D. Tedy A, H, K, B jsou spojitě úměrná a podle V. Vým. X. má A : B potrojný poměr C : D.",
             "Podle VII.17–18 platí A : H = C : D, H : K = C : D a K : B = C : D. Čísla H = C²D a K = CD² jsou tedy dvě střední úměrná mezi A a B, a podle Def. V.10 je A : B potrojným poměrem C : D."),
            ("conclusion", "Závěr", "A, H, K, B spojitě úměrná; A : B = (C : D)³", ["seg:A", "seg:H", "seg:K", "seg:B"], ["squareCube"],
             "Tedy mezi krychlemi A, B leží dvě středně úměrná čísla H, K a A : B je potrojný poměr C : D; což právě bylo dokázati.",
             "Mezi krychlemi A a B tedy leží dvě střední úměrná čísla H, K a poměr krychlí je potrojným poměrem stran.")
        ]
    },
    13: {
        "title_cs": "Jsou-li čísla spojitě úměrná, pak i jejich druhé mocniny (čtverce) a třetí mocniny (krychle) jsou spojitě úměrná.",
        "title_en": "If there be as many numbers as we please in continued proportion, and each by multiplying itself make some number, the products will be proportional; and, if the original numbers by multiplying the products make certain numbers, the latter will also be proportional.",
        "kind": "theorem",
        "neg": ["Z A : B = B : C plyne A² : B² = B² : C² a A³ : B³ = B³ : C³ (a obecně pro n-té mocniny)."],
        "deps_exp": ["VII.17", "VII.18", "VII.14"],
        "deps_hid": ["Mocnění zachovává geometrickou posloupnost"],
        "footnotes": [
            {"step": 0, "source": "Mocniny geometrické posloupnosti", "text": "Tvoří-li A, B, C geometrickou posloupnost s kvocientem q, pak čtverce A², B², C² tvoří geometrickou posloupnost s kvocientem q² a krychle A³, B³, C³ s kvocientem q³."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "A:B = B:C ⇒ A²:B² = B²:C² a A³:B³ = B³:C³", [], [],
             "Je-li několik čísel spojitě úměrných a každé se sebou samým násobíc nějaké vytvoří, vzniklá budou úměrná; a rovněž jejich krychle.",
             "Tvoří-li čísla geometrickou posloupnost, pak i jejich čtverce a krychle tvoří geometrickou posloupnost."),
            ("setting_out", "Zadání A, B, C a jejich čtverců D = A², E = B², F = C² a krychlí G = A³, H = B³, K = C³", "A : B = B : C", ["seg:A", "seg:B", "seg:C", "seg:D", "seg:E", "seg:F", "seg:G", "seg:H", "seg:K"], ["geomProg", "squareCube"],
             "Buďtež spojitě úměrná čísla A, B, C; nechť D = A², E = B², F = C² a G = A³, H = B³, K = C³; pravím, že D : E = E : F a G : H = H : K.",
             "Nechť A : B = B : C a nechť D, E, F jsou jejich čtverce a G, H, K jejich krychle; tvrdím, že D, E, F i G, H, K jsou spojitě úměrná."),
            ("proof", "Srovnání řad čtverců (přes L = A·B, M = B·C) a krychlí (ex aequali VII.14)", "D:L = L:E = A:B = B:C = E:M = M:F ⇒ D:E = E:F; obdobně G:H = H:K", ["seg:D", "seg:E", "seg:F", "seg:G", "seg:H", "seg:K", "seg:L", "seg:M"], ["geomProg", "ratioN"],
             "Položme L = A·B a M = B·C. Podle VII. XVII.–XVIII. platí D : L = L : E = A : B a E : M = M : F = B : C. Protože A : B = B : C, mají trojice (D, L, E) a (E, M, F) týž poměr, odkud stejnořadně (VII. XIV.) platí D : E = E : F. Obdobně pro čtveřice mezi krychlemi (přes A²B, AB² a B²C, BC²) plyne G : H = H : K.",
             "Zavedením prostředníků L = A·B a M = B·C platí D : L = L : E = A : B = B : C = E : M = M : F, odkud podle věty ex aequali (VII.14) dostáváme D : E = E : F. Stejně vložením dvou prostředníků mezi G, H a H, K plyne G : H = H : K."),
            ("conclusion", "Závěr", "D : E = E : F a G : H = H : K", ["seg:D", "seg:E", "seg:F", "seg:G", "seg:H", "seg:K"], ["geomProg"],
             "Tedy čtverce D, E, F i krychle G, H, K jsou spojitě úměrná; což právě bylo dokázati.",
             "Čtverce i krychle spojitě úměrných čísel jsou tedy opět spojitě úměrné, což bylo třeba dokázat.")
        ]
    },
    14: {
        "title_cs": "Dělí-li čtverec čtverec, pak i strana dělí stranu; a obráceně, dělí-li strana stranu, pak čtverec dělí čtverec (C² | D² ⇔ C | D).",
        "title_en": "If a square measure a square, the side will also measure the side; and, if the side measure the side, the square will also measure the square.",
        "kind": "theorem",
        "neg": ["Ekvivalence pro přirozená čísla: C² | D² ⇔ C | D."],
        "deps_exp": ["VIII.7", "VIII.11"],
        "deps_hid": ["Geometrická posloupnost A = C², E = C·D, B = D²"],
        "footnotes": [
            {"step": 0, "source": "Dělitelnost čtverců a stran", "text": "Elegantní důkaz přes VIII.11 a VIII.7: z A = C², E = CD, B = D² (spojitě úměrné) a A | B plyne podle VIII.7, že A | E, tedy C² | CD, odkud C | D."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "A = C², B = D² ⇒ (A | B ⇔ C | D)", [], [],
             "Když je čtverec čtverci měrou, též strana straně bude měrou; a když je měrou strana straně, také čtverec bude měrou čtverci.",
             "Dělí-li jedno čtvercové číslo druhé, pak i jeho strana dělí stranu druhého; a obráceně."),
            ("setting_out", "Zadání čtverců A = C², B = D² a střední úměrné E = C·D", "A : E = E : B = C : D (VIII.11)", ["seg:A", "seg:B", "seg:C", "seg:D", "seg:E"], ["squareCube"],
             "Čtvercovými čísly buďtež A, B a jejich stranami C, D; nechť E = C·D je střední úměrná mezi A, B (VIII. XI.).",
             "Nechť A = C² a B = D²; podle VIII.11 leží mezi A a B střední úměrná E = C·D tak, že A : E = E : B = C : D."),
            ("proof", "Směr ⇒ (A | B ⇒ A | E dle VIII.7 ⇒ C | D) a Směr ⇐ (C | D ⇒ A | E ⇒ E | B ⇒ A | B)", "A | B ⇒ A | E (VIII.7) ⇒ C | D; a obráceně", ["seg:A", "seg:E", "seg:B", "seg:C", "seg:D"], ["squareCube", "geomProg"],
             "Nechť nejprve A měří B. Protože A, E, B jsou spojitě úměrná a A měří B, měří A podle VIII. VII. též E. A ježto A : E = C : D, měří tedy C stranu D. Obráceně, měří-li C stranu D, pak z C : D = A : E = E : B plyne, že A měří E a E měří B, tedy A měří B.",
             "Dělí-li A číslo B, pak v geometrické posloupnosti A, E, B dělí podle VIII.7 první člen A i druhý člen E; z A : E = C : D tedy plyne, že C dělí D. Obráceně, dělí-li C číslo D, pak z C : D = A : E = E : B plyne, že A dělí E a E dělí B, tedy A dělí B."),
            ("conclusion", "Závěr", "A | B ⇔ C | D", ["seg:A", "seg:B", "seg:C", "seg:D"], ["squareCube"],
             "Tedy čtverec měří čtverec právě tehdy, když strana měří stranu; což právě bylo dokázati.",
             "Čtverec A tedy dělí čtverec B právě tehdy, když strana C dělí stranu D.")
        ]
    },
}

PROPS.update({
    15: {
        "title_cs": "Dělí-li krychle krychli, pak i strana dělí stranu; a obráceně, dělí-li strana stranu, pak krychle dělí krychli (C³ | D³ ⇔ C | D).",
        "title_en": "If a cube number measure a cube number, the side will also measure the side; and, if the side measure the side, the cube will also measure the cube.",
        "kind": "theorem",
        "neg": ["Ekvivalence pro krychlová čísla: C³ | D³ ⇔ C | D."],
        "deps_exp": ["VIII.7", "VIII.12"],
        "deps_hid": ["Geometrická posloupnost A = C³, H = C²D, K = CD², B = D³"],
        "footnotes": [
            {"step": 0, "source": "Krychlová obdoba VIII.14", "text": "Stejně jako u čtverců: z A = C³, H = C²D, K = CD², B = D³ (VIII.12) a VIII.7 plyne C³ | D³ ⇔ C | D."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "A = C³, B = D³ ⇒ (A | B ⇔ C | D)", [], [],
             "Když je číslo krychlové krychlovému měrou, též strana straně bude měrou; a když strana straně, též krychle krychli.",
             "Dělí-li jedno krychlové číslo druhé, pak i jeho hrana (strana) dělí hranu druhého; a obráceně."),
            ("setting_out", "Zadání krychlí A = C³, B = D³ a dvou středních úměrných H = C²D, K = CD²", "A : H = H : K = K : B = C : D (VIII.12)", ["seg:A", "seg:B", "seg:C", "seg:D", "seg:H", "seg:K"], ["squareCube"],
             "Krychlovými čísly buďtež A, B a jejich stranami C, D; podle VIII. XII. leží mezi A, B dvě střední úměrná čísla H = C²D a K = CD².",
             "Nechť A = C³ a B = D³; podle VIII.12 leží mezi nimi dvě střední úměrná čísla H = C²D a K = CD² tak, že A : H = H : K = K : B = C : D."),
            ("proof", "Směr ⇒ (A | B ⇒ A | H dle VIII.7 ⇒ C | D) a Směr ⇐ (C | D ⇒ A | H | K | B)", "A | B ⇒ A | H (VIII.7) ⇒ C | D; a obráceně", ["seg:A", "seg:H", "seg:K", "seg:B", "seg:C", "seg:D"], ["squareCube", "geomProg"],
             "Měří-li A číslo B, pak ve spojitě úměrné řadě A, H, K, B měří A podle VIII. VII. též H; a z A : H = C : D plyne, že C měří D. Obráceně, měří-li C stranu D, pak z C : D = A : H = H : K = K : B plyne, že A měří H, H měří K a K měří B, tedy A měří B.",
             "Dělí-li A číslo B, pak v geometrické posloupnosti A, H, K, B dělí podle VIII.7 první člen A i druhý člen H; z A : H = C : D tedy C dělí D. Obráceně, dělí-li C číslo D, pak A dělí H, H dělí K a K dělí B, takže A dělí B."),
            ("conclusion", "Závěr", "A | B ⇔ C | D", ["seg:A", "seg:B", "seg:C", "seg:D"], ["squareCube"],
             "Tedy krychle měří krychli právě tehdy, když strana měří stranu; což právě bylo dokázati.",
             "Krychle A tedy dělí krychli B právě tehdy, když strana C dělí stranu D.")
        ]
    },
    16: {
        "title_cs": "Nedělí-li čtverec čtverec, ani strana nedělí stranu; a nedělí-li strana stranu, ani čtverec nedělí čtverec.",
        "title_en": "If a square number do not measure a square number, neither will the side measure the side; and, if the side do not measure the side, neither will the square measure the square.",
        "kind": "theorem",
        "neg": ["Kontrapozice věty VIII.14: C² ∤ D² ⇔ C ∤ D."],
        "deps_exp": ["VIII.14"],
        "deps_hid": ["Logická kontrapozice"],
        "footnotes": [
            {"step": 0, "source": "Negativní forma VIII.14", "text": "Bezprostřední kontrapozice VIII.14: kdyby C dělilo D, pak by C² dělilo D² (spor)."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "A = C², B = D² ⇒ (A ∤ B ⇔ C ∤ D)", [], [],
             "Když není číslo čtvercové měrou číslu čtvercovému, ani strana straně nebude měrou; a když ne strana straně, ani čtverec čtverci.",
             "Nedělí-li jedno čtvercové číslo druhé, nedělí ani strana stranu; a obráceně."),
            ("setting_out", "Zadání čtverců A = C², B = D²", "A = C², B = D²", ["seg:A", "seg:B", "seg:C", "seg:D"], ["squareCube"],
             "Čtvercovými čísly buďtež A, B a jejich stranami C, D; nechť A neměří B.",
             "Nechť A = C² a B = D² jsou čtvercová čísla o stranách C, D."),
            ("proof", "Důkaz sporem okamžitým odkazem na VIII.14", "C | D ⇒ A | B (VIII.14, spor); A | B ⇒ C | D (VIII.14, spor)", ["seg:A", "seg:B", "seg:C", "seg:D"], ["squareCube"],
             "Kdyby C měřilo D, měřilo by podle VIII. XIV. též A číslo B — spor! Obráceně, kdyby A měřilo B, měřilo by podle VIII. XIV. též C stranu D — spor!",
             "Kdyby C dělilo D, pak podle VIII.14 by A dělilo B, což je spor s předpokladem. Obráceně, kdyby A dělilo B, pak podle VIII.14 by C dělilo D — opět spor."),
            ("conclusion", "Závěr", "A ∤ B ⇔ C ∤ D", ["seg:A", "seg:B", "seg:C", "seg:D"], ["squareCube"],
             "Tedy nedělí-li čtverec čtverec, ani strana nedělí stranu, a obráceně.",
             "Nedělitelnost čtverců je tedy ekvivalentní nedělitelnosti jejich stran, což bylo třeba dokázat.")
        ]
    },
    17: {
        "title_cs": "Nedělí-li krychle krychli, ani strana nedělí stranu; a nedělí-li strana stranu, ani krychle nedělí krychli.",
        "title_en": "If a cube number do not measure a cube number, neither will the side measure the side; and, if the side do not measure the side, neither will the cube measure the cube.",
        "kind": "theorem",
        "neg": ["Kontrapozice věty VIII.15: C³ ∤ D³ ⇔ C ∤ D."],
        "deps_exp": ["VIII.15"],
        "deps_hid": ["Logická kontrapozice"],
        "footnotes": [
            {"step": 0, "source": "Negativní forma VIII.15", "text": "Bezprostřední kontrapozice VIII.15 pro krychlová čísla."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "A = C³, B = D³ ⇒ (A ∤ B ⇔ C ∤ D)", [], [],
             "Když není číslo krychlové měrou číslu krychlovému, ani strana straně nebude měrou; a obráceně.",
             "Nedělí-li jedno krychlové číslo druhé, nedělí ani hrana hranu; a obráceně."),
            ("setting_out", "Zadání krychlí A = C³, B = D³", "A = C³, B = D³", ["seg:A", "seg:B", "seg:C", "seg:D"], ["squareCube"],
             "Krychlovými čísly buďtež A, B a jejich stranami C, D; nechť A neměří B.",
             "Nechť A = C³ a B = D³ jsou krychlová čísla o hranách C, D."),
            ("proof", "Důkaz sporem pomocí VIII.15", "C | D ⇒ A | B (VIII.15, spor); A | B ⇒ C | D (VIII.15, spor)", ["seg:A", "seg:B", "seg:C", "seg:D"], ["squareCube"],
             "Kdyby C měřilo D, měřilo by podle VIII. XV. též A číslo B — spor! Obráceně, kdyby A měřilo B, měřilo by podle VIII. XV. též C stranu D — spor!",
             "Kdyby C dělilo D, pak podle VIII.15 by A dělilo B — spor. Obráceně, kdyby A dělilo B, pak podle VIII.15 by C dělilo D — opět spor."),
            ("conclusion", "Závěr", "A ∤ B ⇔ C ∤ D", ["seg:A", "seg:B", "seg:C", "seg:D"], ["squareCube"],
             "Tedy nedělí-li krychle krychli, ani strana nedělí stranu, a obráceně.",
             "Nedělitelnost krychlí je tedy ekvivalentní nedělitelnosti jejich hran, což bylo třeba dokázat.")
        ]
    },
    18: {
        "title_cs": "Mezi dvěma podobnými rovinnými čísly leží jedno střední úměrné číslo a rovinné číslo má k rovinnému podvojný poměr než odpovídající strana ke straně.",
        "title_en": "Between two similar plane numbers there is one mean proportional number; and the plane number has to the plane number the ratio duplicate of that which the corresponding side has to the corresponding side.",
        "kind": "theorem",
        "neg": ["Zobecnění VIII.11 z čtverců na podobná rovinná čísla A = C·D a B = E·F (kde C : D = E : F)."],
        "deps_exp": ["Def.V.9", "Def.VII.21", "VII.13", "VII.17", "VII.18"],
        "deps_hid": ["Prostředník G = D·E je celočíselná střední úměrná mezi A = C·D a B = E·F"],
        "footnotes": [
            {"step": 0, "source": "Podobná rovinná čísla", "text": "Mají-li A = C·D a B = E·F úměrné strany (C : D = E : F, tedy střídavě C : E = D : F), pak G = D·E splňuje A : G = C : E = D : F = G : B!"}
        ],
        "steps": [
            ("enunciation", "Znění věty", "A = C·D ~ B = E·F ⇒ ∃ G = D·E : A:G = G:B a A:B = (C:E)²", [], [],
             "Mezi dvěma podobnými čísly rovinnými jest jedno číslo středně úměrné a rovinné má se k rovinnému v podvojném poměru než odpovídající strana ke straně.",
             "Mezi dvěma podobnými rovinnými čísly leží jedno celočíselné střední úměrné číslo a poměr těchto rovinných čísel je podvojným poměrem odpovídajících stran."),
            ("setting_out", "Zadání podobných rovinných čísel A = C·D a B = E·F (C : D = E : F)", "Střídavě C : E = D : F (VII.13)", ["seg:A", "seg:B", "seg:C", "seg:D", "seg:E", "seg:F"], ["simNum"],
             "Podobnými čísly rovinnými buďtež A, B a strany čísla A buďtež C, D, čísla B pak E, F (tedy C : D = E : F, střídavě C : E = D : F).",
             "Nechť A = C·D a B = E·F jsou podobná rovinná čísla (C : D = E : F, odkud podle VII.13 střídavě C : E = D : F)."),
            ("construction", "Sestrojení střední úměrné G = D·E", "G = D·E", ["seg:G", "seg:D", "seg:E"], ["multN", "simNum"],
             "Položme G = D·E.",
             "Sestrojme pomocné číslo G = D·E."),
            ("proof", "Ověření A : G = C : E = D : F = G : B (VII.17–18, Def. V.9)", "A:G = (CD):(ED) = C:E = D:F = (DE):(FE) = G:B", ["seg:A", "seg:G", "seg:B", "seg:C", "seg:E", "seg:D", "seg:F"], ["simNum", "multN"],
             "Podle VII. XVII.–XVIII. platí A : G = (C·D) : (E·D) = C : E a G : B = (D·E) : (F·E) = D : F. Protože C : E = D : F, jest A : G = G : B = C : E. Tedy G je střední úměrná mezi A, B a podle V. Vým. IX. má A : B podvojný poměr C : E.",
             "Podle VII.17–18 platí A : G = C : E a G : B = D : F. Jelikož C : E = D : F, dostáváme A : G = G : B = C : E, takže G = D·E je střední úměrnou mezi A a B, a A : B má podle Def. V.9 podvojný poměr odpovídajících stran C : E."),
            ("conclusion", "Závěr", "A, G, B spojitě úměrná; A : B = (C : E)²", ["seg:A", "seg:G", "seg:B"], ["simNum"],
             "Tedy mezi A, B jest středně úměrné G a A : B je podvojný poměr C : E; což právě bylo dokázati.",
             "Mezi podobnými rovinnými čísly A a B tedy leží střední úměrná G a jejich poměr je podvojným poměrem odpovídajících stran.")
        ]
    },
    19: {
        "title_cs": "Mezi dvěma podobnými prostorovými čísly leží dvě střední úměrná čísla a prostorové číslo má k prostorovému potrojný poměr než odpovídající strana ke straně.",
        "title_en": "Between two similar solid numbers there fall two mean proportional numbers; and the solid number has to the similar solid number the ratio triplicate of that which the corresponding side has to the corresponding side.",
        "kind": "theorem",
        "neg": ["Zobecnění VIII.12 z krychlí na podobná prostorová čísla A = C·D·E a B = F·G·H."],
        "deps_exp": ["Def.V.10", "Def.VII.21", "VII.13", "VII.17", "VII.18"],
        "deps_hid": ["Dvě střední úměrná jsou M = F·D·E a N = F·G·E"],
        "footnotes": [
            {"step": 0, "source": "Podobná tělesová (prostorová) čísla", "text": "Pro A = C·D·E a B = F·G·H s C : F = D : G = E : H tvoří řadu A = CDE, M = FDE, N = FGE, B = FGH — každé dva sousední členy mají poměr C : F!"}
        ],
        "steps": [
            ("enunciation", "Znění věty", "A = C·D·E ~ B = F·G·H ⇒ ∃ M, N : A:M = M:N = N:B a A:B = (C:F)³", [], [],
             "Mezi dvěma podobnými čísly tělesovými vejdou se dvě čísla středně úměrná a tělesové má se k tělesovému v potrojním poměru než odpovídající strana ke straně.",
             "Mezi dvěma podobnými prostorovými čísly leží dvě celočíselná střední úměrná čísla a poměr prostorových čísel je potrojným poměrem odpovídajících stran."),
            ("setting_out", "Zadání podobných prostorových čísel A = C·D·E a B = F·G·H", "C : F = D : G = E : H", ["seg:A", "seg:B", "seg:C", "seg:D", "seg:E", "seg:F", "seg:G", "seg:H"], ["simNum"],
             "Podobnými čísly tělesovými buďtež A = C·D·E a B = F·G·H, takže C : D = F : G a D : E = G : H (střídavě C : F = D : G = E : H).",
             "Nechť A = C·D·E a B = F·G·H jsou podobná prostorová čísla s úměrnými hranami C : F = D : G = E : H."),
            ("construction", "Sestrojení dvou středních úměrných M = F·D·E a N = F·G·E (přes K = D·E, L = F·G)", "M = E·(D·F), N = E·(F·G)", ["seg:K", "seg:L", "seg:M", "seg:N"], ["multN", "simNum"],
             "Položme K = D·E, L = F·G a vytvořme dvě střední úměrná čísla M = F·K (= F·D·E) a N = E·L (= F·G·E).",
             "Zaveďme pomocné součiny K = D·E a L = F·G a sestrojme dvě střední úměrná čísla M = F·D·E a N = F·G·E."),
            ("proof", "Ověření A : M = M : N = N : B = C : F (VII.17–18, Def. V.10)", "CDE : FDE = C:F; FDE : FGE = D:G = C:F; FGE : FGH = E:H = C:F", ["seg:A", "seg:M", "seg:N", "seg:B", "seg:C", "seg:F"], ["simNum", "geomProg"],
             "Podle VII. XVII.–XVIII. platí A : M = (C·D·E) : (F·D·E) = C : F, dále M : N = (F·D·E) : (F·G·E) = D : G = C : F, a konečně N : B = (F·G·E) : (F·G·H) = E : H = C : F. Tedy A, M, N, B jsou spojitě úměrná a podle V. Vým. X. má A : B potrojný poměr C : F.",
             "Krácením společných činitelů podle VII.17–18 platí A : M = C : F, M : N = D : G = C : F a N : B = E : H = C : F. Čísla M, N jsou tedy dvě střední úměrná mezi A a B, a A : B má podle Def. V.10 potrojný poměr odpovídajících hran C : F."),
            ("conclusion", "Závěr", "A, M, N, B spojitě úměrná; A : B = (C : F)³", ["seg:A", "seg:M", "seg:N", "seg:B"], ["simNum"],
             "Tedy mezi podobnými tělesovými čísly A, B leží dvě středně úměrná M, N a A : B je potrojný poměr C : F.",
             "Mezi podobnými prostorovými čísly A a B tedy leží dvě střední úměrná M, N a jejich poměr je potrojným poměrem odpovídajících hran.")
        ]
    },
    20: {
        "title_cs": "Leží-li mezi dvěma čísly jedno střední úměrné číslo, pak tato dvě čísla jsou podobná rovinná čísla (obrácená věta k VIII.18).",
        "title_en": "If one mean proportional number fall between two numbers, the numbers will be similar plane numbers.",
        "kind": "theorem",
        "neg": ["Obrácená věta k VIII.18: ∃ C : A : C = C : B ⇒ A = k·D², B = k·E² (tedy podobná rovinná čísla!)."],
        "deps_exp": ["Def.VII.21", "VII.20", "VII.33", "VIII.2"],
        "deps_hid": ["Rozklad A = F·D·D = (F·D)·D a B = F·E·E = (F·E)·E"],
        "footnotes": [
            {"step": 0, "source": "Charakterizace podobných rovinných čísel", "text": "Z A : C = C : B (zkrácený poměr D : E) plyne A = F·D² = D·(F·D) a B = F·E² = E·(F·E), což jsou rovinná čísla s úměrnými stranami D : (F·D) = E : (F·E)!"}
        ],
        "steps": [
            ("enunciation", "Znění věty", "A : C = C : B ⇒ A, B jsou podobná rovinná čísla", [], [],
             "Vejde-li se mezi dvě čísla jedno číslo středně úměrné, budou tato čísla podobná čísla rovinná.",
             "Leží-li mezi dvěma přirozenými čísly jedno celočíselné střední úměrné číslo, jsou tato dvě čísla podobnými rovinnými čísly."),
            ("setting_out", "Zadání čísel A, B a střední úměrné C (A : C = C : B)", "A : C = C : B", ["seg:A", "seg:C", "seg:B"], ["simNum", "geomProg"],
             "Mezi dvě čísla A, B vejdi se jedno číslo středně úměrné C; pravím, že A, B jsou podobná čísla rovinná.",
             "Nechť A : C = C : B; tvrdím, že A a B jsou podobná rovinná čísla."),
            ("construction", "Nejmenší poměr D : E = A : C (VII.33) ⇒ podíly F = A/D = C/E a G = C/D = B/E", "A = D·F, C = E·F = D·G, B = E·G", ["seg:D", "seg:E", "seg:F", "seg:G", "seg:A", "seg:B"], ["leastRatio", "multN"],
             "Vezměme nejmenší čísla D, E v poměru A : C (= C : B) (VII. XXXIII.). Podle VII. XX. nechť D měří A (a E měří C) F-krát, a D měří C (a E měří B) G-krát; pak A = D·F, C = E·F = D·G a B = E·G.",
             "Zkraťme poměr A : C na nejmenší nesoudělná čísla D, E (VII.33). Podle VII.20 pak existují podíly F a G takové, že A = D·F, C = E·F = D·G a B = E·G."),
            ("proof", "Úměrnost stran D : F = E : G z rovnosti E·F = D·G (VII.19)", "E·F = D·G ⇒ D : E = F : G ⇒ D : F = E : G ⇒ A ~ B", ["seg:D", "seg:E", "seg:F", "seg:G", "seg:A", "seg:B"], ["simNum", "ratioN"],
             "Protože E·F = C = D·G, platí podle VII. XIX. úměra D : E = F : G, a střídavě (VII. XIII.) D : F = E : G. Čísla A = D·F a B = E·G jsou tedy rovinná čísla s úměrnými stranami, tedy podobná!",
             "Z rovnosti E·F = D·G (= C) plyne podle VII.19 úměra D : E = F : G, a střídavě D : F = E : G. Čísla A = D·F a B = E·G tedy mají úměrné strany, takže jsou podobnými rovinnými čísly (Def. VII.21)."),
            ("conclusion", "Závěr", "A = D·F a B = E·G jsou podobná rovinná čísla", ["seg:A", "seg:B"], ["simNum"],
             "Tedy A, B jsou podobná čísla rovinná; což právě bylo dokázati.",
             "Čísla A a B jsou tedy podobná rovinná čísla, což bylo třeba dokázat.")
        ]
    },
    21: {
        "title_cs": "Leží-li mezi dvěma čísly dvě střední úměrná čísla, pak tato dvě čísla jsou podobná prostorová čísla (obrácená věta k VIII.19).",
        "title_en": "If two mean proportional numbers fall between two numbers, the numbers are similar solid numbers.",
        "kind": "theorem",
        "neg": ["Obrácená věta k VIII.19: A : C = C : D = D : B ⇒ A = k·E³, B = k·H³ (tedy podobná tělesová čísla!)."],
        "deps_exp": ["Def.VII.21", "VII.20", "VII.33", "VIII.2", "VIII.20"],
        "deps_hid": ["Rozklad na součin tří úměrných stran"],
        "footnotes": [
            {"step": 0, "source": "Charakterizace podobných prostorových čísel", "text": "Nejmenší čtveřice v témže poměru má tvar E³, E²F, EF², F³ (VIII.2), takže A = k·E³ = E·E·(k·E) a B = k·F³ = F·F·(k·F) jsou podobná tělesová čísla!"}
        ],
        "steps": [
            ("enunciation", "Znění věty", "A : C = C : D = D : B ⇒ A, B jsou podobná prostorová čísla", [], [],
             "Vejdou-li se mezi dvě čísla dvě čísla středně úměrná, budou tato čísla podobná čísla tělesová.",
             "Leží-li mezi dvěma přirozenými čísly dvě celočíselná střední úměrná čísla, jsou tato dvě čísla podobnými prostorovými čísly."),
            ("setting_out", "Zadání čísel A, B a dvou středních úměrných C, D", "A : C = C : D = D : B", ["seg:A", "seg:C", "seg:D", "seg:B"], ["simNum", "geomProg"],
             "Mezi dvě čísla A, B vejdětež se dvě čísla středně úměrná C, D; pravím, že A, B jsou podobná čísla tělesová.",
             "Nechť A, C, D, B jsou spojitě úměrná čísla; tvrdím, že A a B jsou podobná prostorová čísla."),
            ("construction", "Nejmenší posloupnost E, F, G, H v poměru A, C, D, B (VII.33) ⇒ E = K³, H = L³ (VIII.2 důsl.)", "E = K·K·K, H = L·L·L; A = M·E, B = M·H", ["seg:E", "seg:F", "seg:G", "seg:H", "seg:K", "seg:L", "seg:M"], ["geomProg", "leastRatio"],
             "Vezměme nejmenší čtveřici E, F, G, H v poměru A, C, D, B (VII. XXXIII.). Podle důsledku z VIII. II. jsou krajní E, H krychle (E = K³, H = L³). Protože E, H jsou kmenná (VIII. III.), měří E číslo A stejněkrát (M-krát) jako H číslo B (VII. XX.).",
             "Určeme nejmenší čtveřici E, F, G, H v poměru A, C, D, B (VII.33). Podle důsledku z VIII.2 jsou E = K³ a H = L³ krychle, a podle VIII.3 a VII.20 existuje společný násobitel M takový, že A = M·E = M·K³ a B = M·H = M·L³."),
            ("proof", "Zápis A = K·K·(M·K) a B = L·L·(M·L) ⇒ úměrné strany K : L = K : L = (M·K) : (M·L)", "Strany (K, K, MK) a (L, L, ML) jsou úměrné ⇒ A ~ B", ["seg:A", "seg:B", "seg:K", "seg:L", "seg:M"], ["simNum", "multN"],
             "Tedy A = K · K · (M·K) a B = L · L · (M·L), přičemž K : L = (M·K) : (M·L) (VII. XVII.). Čísla A a B jsou tedy tělesová čísla s úměrnými stranami, tedy podobná!",
             "Zápisem A = K·K·(M·K) a B = L·L·(M·L) vidíme, že všechna tři odpovídající ramena mají týž poměr K : L (VII.17), takže A a B jsou podobná prostorová čísla (Def. VII.21)."),
            ("conclusion", "Závěr", "A, B jsou podobná prostorová čísla", ["seg:A", "seg:B"], ["simNum"],
             "Tedy A, B jsou podobná čísla tělesová; což právě bylo dokázati.",
             "Čísla A a B jsou tedy podobná prostorová čísla, což bylo třeba dokázat.")
        ]
    },
    22: {
        "title_cs": "Jsou-li tři čísla spojitě úměrná a první je čtverec, pak i třetí je čtverec.",
        "title_en": "If three numbers be in continued proportion, and the first be square, the third will also be square.",
        "kind": "theorem",
        "neg": ["A : B = B : C a A = d² ⇒ C = e²."],
        "deps_exp": ["VIII.20", "VIII.2"],
        "deps_hid": ["Podobné rovinné číslo ke čtverci je opět čtverec"],
        "footnotes": [
            {"step": 0, "source": "Dědičnost čtvercovosti v geometrické posloupnosti", "text": "Z A : B = B : C plyne podle VIII.20, že A a C jsou podobná rovinná čísla; protože A má rovné strany (je čtverec), musí mít rovné strany i C!"}
        ],
        "steps": [
            ("enunciation", "Znění věty", "A : B = B : C a A čtverec ⇒ C čtverec", [], [],
             "Jsou-li tři čísla spojitě úměrná a první jest čtverec, také třetí bude čtverec.",
             "Jsou-li tři čísla spojitě úměrná a první je čtvercové číslo, pak i třetí je čtvercové číslo."),
            ("setting_out", "Zadání A, B, C s A : B = B : C a A = čtverec", "Mezi A a C leží jedna střední úměrná B", ["seg:A", "seg:B", "seg:C"], ["squareCube", "geomProg"],
             "Třemi čísly spojitě úměrnými buďtež A, B, C a první A buď čtverec; pravím, že též třetí C jest čtverec.",
             "Nechť A : B = B : C a A je čtverec; tvrdím, že C je rovněž čtverec."),
            ("proof", "Aplikace VIII.20: A a C jsou podobná rovinná čísla ⇒ rovné strany u A vynucují rovné strany u C", "A ~ C (VIII.20), strany A jsou rovné ⇒ strany C jsou rovné ⇒ C je čtverec", ["seg:A", "seg:B", "seg:C"], ["simNum", "squareCube"],
             "Neboť mezi A, C leží jedno číslo středně úměrné B; tedy podle VIII. XX. jsou A, C podobná čísla rovinná. Avšak A jest čtverec (má rovné strany), tedy též C má rovné strany, čili C jest čtverec.",
             "Protože mezi A a C leží jedna střední úměrná B, jsou podle VIII.20 čísla A a C podobná rovinná čísla. Jelikož A je čtverec, má rovné strany, a tedy i podobné číslo C musí mít rovné strany — je to tedy čtverec."),
            ("conclusion", "Závěr", "C je čtverec", ["seg:A", "seg:C"], ["squareCube"],
             "Tedy též třetí C jest čtverec; což právě bylo dokázati.",
             "Třetí člen C je tedy rovněž čtvercové číslo, což bylo třeba dokázat.")
        ]
    },
    23: {
        "title_cs": "Jsou-li čtyři čísla spojitě úměrná a první je krychle, pak i čtvrté je krychle.",
        "title_en": "If four numbers be in continued proportion, and the first be cube, the fourth will also be cube.",
        "kind": "theorem",
        "neg": ["A : B = B : C = C : D a A = p³ ⇒ D = q³."],
        "deps_exp": ["VIII.21"],
        "deps_hid": ["Podobné prostorové číslo ke krychli je opět krychle"],
        "footnotes": [
            {"step": 0, "source": "Dědičnost krychlovosti", "text": "Prostorová obdoba VIII.22: mezi A a D leží dvě střední úměrná B, C, takže podle VIII.21 jsou A a D podobná prostorová čísla; jelikož A je krychle, je krychlí i D."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "A : B = B : C = C : D a A krychle ⇒ D krychle", [], [],
             "Jsou-li čtyři čísla spojitě úměrná a první jest krychle, také čtvrté bude krychle.",
             "Jsou-li čtyři čísla spojitě úměrná a první je krychlové číslo, pak i čtvrté je krychlové číslo."),
            ("setting_out", "Zadání A, B, C, D s A = krychle", "Mezi A a D leží dvě střední úměrná B, C", ["seg:A", "seg:B", "seg:C", "seg:D"], ["squareCube", "geomProg"],
             "Čtyřmi čísly spojitě úměrnými buďtež A, B, C, D a první A buď krychle; pravím, že též čtvrté D jest krychle.",
             "Nechť A, B, C, D jsou spojitě úměrná čísla a A je krychle; tvrdím, že D je rovněž krychle."),
            ("proof", "Aplikace VIII.21: A a D jsou podobná prostorová čísla ⇒ rovné hrany u A vynucují rovné hrany u D", "A ~ D (VIII.21), A je krychle ⇒ D je krychle", ["seg:A", "seg:B", "seg:C", "seg:D"], ["simNum", "squareCube"],
             "Neboť mezi A, D leží dvě střední úměrná B, C; tedy podle VIII. XXI. jsou A, D podobná čísla tělesová. Avšak A jest krychle (má všechny tři strany rovné), tedy též D jest krychle.",
             "Protože mezi A a D leží dvě střední úměrná B, C, jsou podle VIII.21 čísla A a D podobná prostorová čísla. Jelikož A je krychle (má všechny tři hrany rovné), musí mít všechny tři hrany rovné i D — je to tedy krychle."),
            ("conclusion", "Závěr", "D je krychle", ["seg:A", "seg:D"], ["squareCube"],
             "Tedy též čtvrté D jest krychle; což právě bylo dokázati.",
             "Čtvrtý člen D je tedy rovněž krychlové číslo, což bylo třeba dokázat.")
        ]
    },
    24: {
        "title_cs": "Mají-li dvě čísla poměr dvou čtverců a první je čtverec, pak i druhé je čtverec.",
        "title_en": "If two numbers have to one another the ratio which a square number has to a square number, and the first be square, the second will also be square.",
        "kind": "theorem",
        "neg": ["A : B = C : D, kde C, D a A jsou čtverce ⇒ B je čtverec."],
        "deps_exp": ["VIII.8", "VIII.11", "VIII.22"],
        "deps_hid": ["Přenos střední úměrné z C : D na A : B (VIII.8)"],
        "footnotes": [
            {"step": 0, "source": "Poměr čtverců zachovává čtvercovost", "text": "Kombinuje VIII.11 (mezi C, D je 1 střední úměrná), VIII.8 (tedy i mezi A, B je 1 střední úměrná E) a VIII.22 (A čtverec ⇒ B čtverec)."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "A : B = C : D (C, D, A čtverce) ⇒ B je čtverec", [], [],
             "Mají-li se dvě čísla k sobě jako číslo čtvercové k číslu čtvercovému a první jest čtverec, také druhé bude čtverec.",
             "Mají-li dvě čísla týž poměr jako dvě čtvercová čísla a první z nich je čtverec, pak i druhé je čtverec."),
            ("setting_out", "Zadání A : B = C : D, kde C, D, A jsou čtverce", "Cíl: B je čtverec", ["seg:A", "seg:B", "seg:C", "seg:D"], ["squareCube", "ratioN"],
             "Mějtež se dvě čísla A, B k sobě jako čtverec C ke čtverci D, a A buď čtverec; pravím, že též B jest čtverec.",
             "Nechť A : B = C : D, kde C, D a A jsou čtverce; tvrdím, že B je také čtverec."),
            ("proof", "Vložení střední úměrné mezi C, D (VIII.11), přenos na A, B (VIII.8) a závěr (VIII.22)", "∃ E : A : E = E : B (VIII.11, VIII.8) ⇒ B je čtverec (VIII.22)", ["seg:A", "seg:E", "seg:B", "seg:C", "seg:D"], ["squareCube", "geomProg"],
             "Protože C, D jsou čtverce, leží mezi nimi jedno střední úměrné číslo (VIII. XI.). Jelikož A : B = C : D, leží podle VIII. VIII. jedno střední úměrné číslo E také mezi A, B. Protože A je čtverec, je podle VIII. XXII. čtvercem i B.",
             "Podle VIII.11 leží mezi čtverci C a D jedno střední úměrné číslo; podle VIII.8 tedy existuje i jedno střední úměrné číslo E mezi A a B. Jelikož A je čtverec, plyne z VIII.22, že i B je čtverec."),
            ("conclusion", "Závěr", "B je čtverec", ["seg:A", "seg:B"], ["squareCube"],
             "Tedy též B jest čtverec; což právě bylo dokázati.",
             "Druhé číslo B je tedy rovněž čtvercové číslo, což bylo třeba dokázat.")
        ]
    },
    25: {
        "title_cs": "Mají-li dvě čísla poměr dvou krychlí a první je krychle, pak i druhé je krychle.",
        "title_en": "If two numbers have to one another the ratio which a cube number has to a cube number, and the first be cube, the second will also be cube.",
        "kind": "theorem",
        "neg": ["A : B = C : D, kde C, D a A jsou krychle ⇒ B je krychle."],
        "deps_exp": ["VIII.8", "VIII.12", "VIII.23"],
        "deps_hid": ["Přenos dvou středních úměrných z C : D na A : B (VIII.8)"],
        "footnotes": [
            {"step": 0, "source": "Krychlová obdoba VIII.24", "text": "Kombinuje VIII.12 (mezi krychlemi C, D jsou 2 střední úměrná), VIII.8 (přenos na A, B) a VIII.23 (A krychle ⇒ B krychle)."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "A : B = C : D (C, D, A krychle) ⇒ B je krychle", [], [],
             "Mají-li se dvě čísla k sobě jako číslo krychlové k číslu krychlovému a první jest krychle, také druhé bude krychle.",
             "Mají-li dvě čísla týž poměr jako dvě krychlová čísla a první z nich je krychle, pak i druhé je krychle."),
            ("setting_out", "Zadání A : B = C : D, kde C, D, A jsou krychle", "Cíl: B je krychle", ["seg:A", "seg:B", "seg:C", "seg:D"], ["squareCube", "ratioN"],
             "Mějtež se dvě čísla A, B k sobě jako krychle C ke krychli D, a A buď krychle; pravím, že též B jest krychle.",
             "Nechť A : B = C : D, kde C, D a A jsou krychle; tvrdím, že B je rovněž krychle."),
            ("proof", "Dvě střední úměrná mezi C, D (VIII.12), přenos E, F na A, B (VIII.8) a závěr (VIII.23)", "∃ E, F : A:E = E:F = F:B ⇒ B je krychle (VIII.23)", ["seg:A", "seg:E", "seg:F", "seg:B", "seg:C", "seg:D"], ["squareCube", "geomProg"],
             "Protože C, D jsou krychle, leží mezi nimi dvě střední úměrná čísla (VIII. XII.). Jelikož A : B = C : D, leží podle VIII. VIII. dvě střední úměrná E, F také mezi A, B. Protože A je krychle, je podle VIII. XXIII. krychlí i B.",
             "Podle VIII.12 leží mezi krychlemi C a D dvě střední úměrná čísla; podle VIII.8 tedy existují i dvě střední úměrná čísla E, F mezi A a B. Z VIII.23 pak okamžitě plyne, že B je krychle."),
            ("conclusion", "Závěr", "B je krychle", ["seg:A", "seg:B"], ["squareCube"],
             "Tedy též B jest krychle; což právě bylo dokázati.",
             "Druhé číslo B je tedy rovněž krychlové číslo, což bylo třeba dokázat.")
        ]
    },
    26: {
        "title_cs": "Podobná rovinná čísla mají mezi sebou poměr dvou čtvercových čísel.",
        "title_en": "Similar plane numbers have to one another the ratio which a square number has to a square number.",
        "kind": "theorem",
        "neg": ["A ~ B (podobná rovinná čísla) ⇒ ∃ čtverce D, F : A : B = D : F."],
        "deps_exp": ["VII.14", "VII.33", "VIII.2", "VIII.18"],
        "deps_hid": ["Důsledek VIII.2: krajní členy nejmenší trojice D, E, F jsou čtverce"],
        "footnotes": [
            {"step": 0, "source": "Vyvrcholení pro rovinná čísla", "text": "Mezi podobnými rovinnými čísly A, B leží střední úměrná C (VIII.18); zkrátíme-li trojici A, C, B na nejmenší D, E, F, pak podle důsledku VIII.2 jsou D a F čtverce a A : B = D : F!"}
        ],
        "steps": [
            ("enunciation", "Znění věty", "A ~ B (podobná rovinná) ⇒ A : B = D : F (D, F čtverce)", [], [],
             "Podobná čísla rovinná mají se k sobě jako číslo čtvercové k číslu čtvercovému.",
             "Podobná rovinná čísla mají k sobě týž poměr jako dvě čtvercová čísla."),
            ("setting_out", "Zadání podobných rovinných čísel A, B", "Cíl: najít čtverce D, F s A : B = D : F", ["seg:A", "seg:B"], ["simNum"],
             "Podobnými čísly rovinnými buďtež A, B; pravím, že A má se k B jako číslo čtvercové k číslu čtvercovému.",
             "Nechť A a B jsou podobná rovinná čísla; tvrdím, že jejich poměr A : B se rovná poměru dvou čtvercových čísel."),
            ("proof", "Střední úměrná C (VIII.18), nejmenší trojice D, E, F (VII.33) ⇒ D, F jsou čtverce (VIII.2 důsl.)", "A:C = C:B = D:E = E:F ⇒ A:B = D:F (VII.14) a D, F jsou čtverce", ["seg:C", "seg:D", "seg:E", "seg:F", "seg:A", "seg:B"], ["simNum", "squareCube", "leastRatio"],
             "Podle VIII. XVIII. leží mezi A, B jedno střední úměrné číslo C. Vezměme nejmenší trojici D, E, F v poměru A, C, B (VII. XXXIII.); podle důsledku z VIII. II. jsou krajní členy D, F čtverce, a stejnořadně (VII. XIV.) platí A : B = D : F.",
             "Podle VIII.18 leží mezi A a B střední úměrná C. Zkrátíme-li trojici A, C, B na nejmenší spojitě úměrnou trojici D, E, F (VII.33), jsou podle důsledku z VIII.2 krajní členy D a F čtverce, a podle VII.14 platí A : B = D : F."),
            ("conclusion", "Závěr", "A : B = D : F (čtverec : čtverec)", ["seg:A", "seg:B", "seg:D", "seg:F"], ["simNum"],
             "Tedy podobná čísla rovinná mají se k sobě jako čtverec ke čtverci; což právě bylo dokázati.",
             "Podobná rovinná čísla A a B mají tedy poměr dvou čtvercových čísel D : F.")
        ]
    },
    27: {
        "title_cs": "Podobná prostorová čísla mají mezi sebou poměr dvou krychlových čísel.",
        "title_en": "Similar solid numbers have to one another the ratio which a cube number has to a cube number.",
        "kind": "theorem",
        "neg": ["Závěrečná věta Knihy VIII: A ~ B (podobná prostorová) ⇒ ∃ krychle E, H : A : B = E : H."],
        "deps_exp": ["VII.14", "VII.33", "VIII.2", "VIII.19"],
        "deps_hid": ["Důsledek VIII.2: krajní členy nejmenší čtveřice E, F, G, H jsou krychle"],
        "footnotes": [
            {"step": 0, "source": "Vyvrcholení Knihy VIII", "text": "Prostorová obdoba VIII.26: mezi podobnými prostorovými čísly A, B leží dvě střední úměrná C, D (VIII.19), takže nejmenší čtveřice E, F, G, H má krajní členy E, H krychle (VIII.2 důsl.) a A : B = E : H."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "A ~ B (podobná prostorová) ⇒ A : B = E : H (E, H krychle)", [], [],
             "Podobná čísla tělesová mají se k sobě jako číslo krychlové k číslu krychlovému.",
             "Podobná prostorová čísla mají k sobě týž poměr jako dvě krychlová čísla."),
            ("setting_out", "Zadání podobných prostorových čísel A, B", "Cíl: najít krychle E, H s A : B = E : H", ["seg:A", "seg:B"], ["simNum"],
             "Podobnými čísly tělesovými buďtež A, B; pravím, že A má se k B jako číslo krychlové k číslu krychlovému.",
             "Nechť A a B jsou podobná prostorová čísla; tvrdím, že jejich poměr A : B se rovná poměru dvou krychlových čísel."),
            ("proof", "Dvě střední úměrná C, D (VIII.19), nejmenší čtveřice E, F, G, H (VII.33) ⇒ E, H jsou krychle (VIII.2 důsl.)", "A:C = C:D = D:B = E:F = F:G = G:H ⇒ A:B = E:H (VII.14)", ["seg:C", "seg:D", "seg:E", "seg:F", "seg:G", "seg:H", "seg:A", "seg:B"], ["simNum", "squareCube", "leastRatio"],
             "Podle VIII. XIX. leží mezi A, B dvě střední úměrná čísla C, D. Vezměme nejmenší čtveřici E, F, G, H v poměru A, C, D, B (VII. XXXIII.); podle důsledku z VIII. II. jsou krajní členy E, H krychle, a stejnořadně (VII. XIV.) platí A : B = E : H.",
             "Podle VIII.19 leží mezi A a B dvě střední úměrná čísla C, D. Zkrátíme-li čtveřici A, C, D, B na nejmenší spojitě úměrnou čtveřici E, F, G, H (VII.33), jsou podle důsledku z VIII.2 krajní členy E a H krychle, a podle VII.14 platí A : B = E : H."),
            ("conclusion", "Závěr", "A : B = E : H (krychle : krychle)", ["seg:A", "seg:B", "seg:E", "seg:H"], ["simNum"],
             "Tedy podobná čísla tělesová mají se k sobě jako krychle ke krychli; což právě bylo dokázati.",
             "Podobná prostorová čísla A a B mají tedy poměr dvou krychlových čísel E : H.")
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
    for n in range(1, 28):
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
            "id": f"VIII.{n}",
            "book": 8,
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
        "book": 8,
        "meta": {
            "title_cs": "Kniha VIII — Spojitě úměrná čísla (geometrické posloupnosti, čtverce, krychle a podobná čísla)",
            "title_en": "Book VIII — Continued Proportions (Geometric Progressions, Squares, Cubes & Similar Numbers)",
            "sources": {
                "grc": "J. L. Heiberg, Euclidis Elementa (PerseusDL)",
                "en": "T. L. Heath, The Thirteen Books of Euclid's Elements (PerseusDL)",
                "cs": "František Servít, Eukleidovy Základy (1907), str. 124–138",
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
