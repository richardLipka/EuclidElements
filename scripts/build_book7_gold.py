"""
Gold-standard builder for Book VII (Elementary Number Theory: 22 Definitions + 39 Propositions VII.1–VII.39).
Combines:
  - Authentic Perseus Heiberg Greek (`grc`) + scholarly transliteration (`grc_lat`) + Heath English (`en`)
  - Clean, verified František Servít (1907) Czech (`cs`) from OCR pages 55R–65R
  - Modernized Czech (`cs_mod`), atomic decomposition of all long proofs (`op_label`, `claim`, `focus`, `tools`),
    scholarly footnotes, negative conditions, dependencies, and number-theoretic entities.
"""
import json
import re
from pathlib import Path

from greek_translit import transliterate_greek

PERSEUS_PATH = Path("data/book7_grc_eng.json")
OUT_PATH = Path("data/book7_aligned.json")

ROMANS = [
    "", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X",
    "XI", "XII", "XIII", "XIV", "XV", "XVI", "XVII", "XVIII", "XIX", "XX",
    "XXI", "XXII", "XXIII", "XXIV", "XXV", "XXVI", "XXVII", "XXVIII", "XXIX", "XXX",
    "XXXI", "XXXII", "XXXIII", "XXXIV", "XXXV", "XXXVI", "XXXVII", "XXXVIII", "XXXIX"
]

DEFS_CS = {
    1: (
        "Jednotka jest, dle níž každé věci říká se jedna.",
        "Jednotka (monas) je to, na základě čeho se každá ze jsoucích věcí nazývá jednou."
    ),
    2: (
        "Číslo pak je množství složené z jednotek.",
        "Přirozené číslo je množství složené z jednotek (v Eukleidově pojetí n ≥ 2; samotná jednotka není považována za číslo)."
    ),
    3: (
        "Díl čísla většího jest číslo menší, když se jím větší doměřuje.",
        "Menší číslo je dílem (vlastním dělitelem) většího čísla, jestliže větší číslo dělí beze zbytku (d | n, d < n)."
    ),
    4: (
        "Díly pak, když se nedoměřuje.",
        "Menší číslo je díly (vlastním zlomkem p/q, p > 1) většího čísla, jestliže jej nedělí beze zbytku, nýbrž se skládá z několika stejných dílů většího čísla."
    ),
    5: (
        "Násobek čísla menšího je číslo větší, když se menším doměřuje.",
        "Větší číslo je násobkem menšího čísla, jestliže je jím dělitelné beze zbytku (n = k·d)."
    ),
    6: (
        "Sudé jest číslo, když se půlí.",
        "Sudé číslo je číslo dělitelné dvěma (n = 2k)."
    ),
    7: (
        "Liché pak, které se nepůlí neboli které jednotkou se liší od sudého.",
        "Liché číslo je číslo nedělitelné dvěma, tedy číslo lišící se o jednotku od sudého čísla (n = 2k + 1)."
    ),
    8: (
        "Sudosudé jest číslo, které se měří číslem sudým dle čísla sudého.",
        "Sudosudé číslo je číslo, které je součinem dvou sudých čísel (tedy dělitelné 4)."
    ),
    9: (
        "Sudoliché pak, které se měří číslem sudým dle čísla lichého.",
        "Sudoliché číslo je sudé číslo, jehož polovina (či podíl sudým dělitelem) je lichá."
    ),
    10: (
        "Licholiché pak, které se měří číslem lichým dle čísla lichého.",
        "Licholiché číslo je číslo, které je součinem dvou lichých čísel (tedy liché složené číslo)."
    ),
    11: (
        "Kmenné jest číslo (prvočíslo), které měří jednotka jediná.",
        "Prvočíslo (kmenné číslo) je přirozené číslo p > 1, které nemá žádného jiného menšího dělitele než jednotku."
    ),
    12: (
        "Kmenná navzájem jsou čísla, jež měří jednotka jediná jakožto míra společná.",
        "Nesoudělná čísla jsou čísla, jejichž jediným společným dělitelem je jednotka, tedy NSD(a, b) = 1."
    ),
    13: (
        "Složené jest číslo, které se nějakým číslem doměřuje.",
        "Složené číslo je číslo, které má nějakého vlastního dělitele většího než 1 (n = a·b, a, b ≥ 2)."
    ),
    14: (
        "Složená pak navzájem jsou čísla, jež se doměřují nějakým číslem jakožto měrou společnou.",
        "Soudělná čísla jsou čísla, která mají společného dělitele většího než 1, tedy NSD(a, b) > 1."
    ),
    15: (
        "Pravíme, že číslo číslem se násobí, když násobené (násobenec) tolikrát se složí, kolik v druhém jest jednotek, a nějaké vznikne.",
        "Číslo a se násobí číslem b, když se číslo b sečte tolikrát, kolik je jednotek v a, čímž vznikne součin a·b."
    ),
    16: (
        "Když se dvě čísla vespolek znásobí a dají číslo, vzniklé zove se rovinným (rovinou), stranami pak jeho (jejími) čísla vespolek znásobená.",
        "Rovinné číslo je součin dvou čísel a·b; činitele a, b se nazývají jeho stranami."
    ),
    17: (
        "Když pak se tři čísla vespolek znásobí a dají číslo, vzniklé jest tělesové, stranami pak jeho jsou čísla vespolek znásobená.",
        "Prostorové (tělesové) číslo je součin tří čísel a·b·c; činitele a, b, c jsou jeho stranami (hranami)."
    ),
    18: (
        "Čtvercové jest číslo tolikéžkrát stejné neboli které je násobkem dvou stejných čísel.",
        "Čtvercové číslo (druhá mocnina) je součin dvou stejných čísel: n = a·a = a²."
    ),
    19: (
        "Krychlové jest číslo tolikéžkrát stejné tolikéžkrát neboli které je násobkem tří stejných čísel.",
        "Krychlové číslo (třetí mocnina) je součin tří stejných čísel: n = a·a·a = a³."
    ),
    20: (
        "Čísla jsou úměrná, když první je stejným násobkem druhého jako třetí čtvrtého nebo týmž dílem nebo týmiž díly.",
        "Čtyři čísla a, b, c, d jsou úměrná (a : b = c : d), jestliže první je týmž násobkem, dílem nebo týmiž díly druhého jako třetí čtvrtého (diskrétní aritmetická definice úměrnosti)."
    ),
    21: (
        "Podobná jsou čísla rovinná a tělesová, která mají strany úměrné.",
        "Podobná rovinná (resp. prostorová) čísla jsou taková, jejichž odpovídající strany jsou navzájem úměrné (a₁ : b₁ = a₂ : b₂)."
    ),
    22: (
        "Plné jest číslo, jež se rovná součtu svých dílů.",
        "Dokonalé číslo (plné číslo) je přirozené číslo rovné součtu všech svých vlastních dělitelů (např. 6 = 1 + 2 + 3, 28 = 1 + 2 + 4 + 7 + 14)."
    ),
}

PROPS = {
    1: {
        "title_cs": "Když ze dvou nestejných čísel střídavě odčítáme menší od většího a žádný zbytek nedělí předchozí, až zbude jednotka, jsou počáteční čísla nesoudělná.",
        "title_en": "Two unequal numbers being set out, and the less being continually subtracted in turn from the greater, if the number which is left never measures the one before it until an unit is left, the original numbers will be prime to one another.",
        "kind": "theorem",
        "neg": ["Obě čísla AB, CD musí být různá kladná celá čísla; algoritmus končí v konečném počtu kroků díky dobrému uspořádání přirozených čísel."],
        "deps_exp": ["Def.VII.12"],
        "deps_hid": ["Princip nejmenšího prvku (konečnost klesající posloupnosti přirozených čísel)"],
        "footnotes": [
            {"step": 0, "source": "Antanairesis / Eukleidův algoritmus", "text": "VII.1 formuluje kritérium nesoudělnosti pomocí střídavého odčítání (řecky ἀνθυφαίρεσις, anthyphairesis), tedy první polovinu slavného Eukleidova algoritmu."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "Střídavé odčítání vede k 1 ⇒ NSD(AB, CD) = 1", [], [],
             "Jsou-li dána dvě čísla nestejná a odčítá-li se střídavě vždy menší od většího, když zbývající předcházejícího nikdy nedoměřuje, dokud nezbude jednotka, počáteční čísla budou navzájem kmenná.",
             "Jsou-li dána dvě nestejná čísla a odčítá-li se střídavě vždy menší od většího, přičemž žádný zbytek nedělí předchozí, až zůstane jednotka, pak jsou původní čísla nesoudělná."),
            ("setting_out", "Zadání dvou čísel AB, CD", "AB > CD, zbytky klesají až k jednotce", ["seg:AB", "seg:CD"], ["euclidAlg"],
             "Nuže ze dvou čísel AB, CD, odčítá-li se střídavě vždy menší od většího, zbývající nikdy nedoměřuj předcházejícího, dokud nezbude jednotka; pravím, že AB, CD jsou navzájem čísla kmenná, tj. že AB, CD doměřuje jednotka jediná.",
             "Nechť při střídavém odčítání čísel AB, CD žádný zbytek nedělí předchozí, dokud nezůstane jednotka; tvrdím, že AB a CD jsou nesoudělná (jejich jediným společným dělitelem je 1)."),
            ("proof", "Předpoklad sporu: společný dělitel E > 1 a řetězec dělení", "E | AB, E | CD ⇒ E | FA ⇒ E | GC ⇒ E | HA = 1", ["seg:E", "seg:BF", "seg:FA", "seg:DG", "seg:GC", "seg:FH", "seg:HA"], ["euclidAlg", "divides"],
             "Neboť nejsou-li AB, CD čísla navzájem kmenná, bude je měřiti nějaké číslo. Měř je a buď to E; a CD měříc BF ostavuj menší sebe FA, AF pak měříc DG ostavuj menší sebe GC a GC měříc FH ostavuj jednotku HA.",
             "Předpokládejme sporem, že AB a CD nejsou nesoudělná; pak je dělí nějaké číslo E > 1. Nechť při postupném dělení CD dává v AB zbytek FA, FA dává v CD zbytek GC a GC dává v FA zbytek HA = 1."),
            ("proof", "Sestup dělitele E až k jednotce HA — spor", "E | 1, ačkoliv E je číslo > 1 (spor)", ["seg:E", "seg:FA", "seg:GC", "seg:HA"], ["divides"],
             "Ježto tedy E měří CD, CD pak měří BF, tedy též E měří BF; měří však též celou veličinu BA; tedy též zbytek AF bude měřiti. AF pak měří DG; tedy též E měří veličinu DG; jest však měrou i celému DC; tedy též zbytku CG bude měrou. CG však měří FH; tedy též E bude měřiti veličinu FH; jest však měrou též celému FA, tedy též zbývající jednotce AH bude měrou, ač je číslem; což právě nemožno.",
             "Protože E dělí CD a CD dělí BF, dělí E i BF; a protože dělí celé BA, dělí i rozdíl AF = BA − BF. Stejně E dělí DG a celé DC, tedy i rozdíl CG; a konečně dělí FH i celé FA, tedy i zbytek AH = 1, což je pro číslo E > 1 nemožné."),
            ("conclusion", "Závěr", "NSD(AB, CD) = 1", ["seg:AB", "seg:CD"], ["euclidAlg"],
             "Tedy čísel AB, CD nebude měřiti žádné číslo; pročež AB, CD jsou čísla navzájem kmenná; což právě bylo dokázati.",
             "Čísla AB a CD tedy nemá žádné společné číslo jako dělitele, takže jsou nesoudělná, což bylo třeba dokázat.")
        ]
    },
    2: {
        "title_cs": "K dvěma soudělným číslům nalézti jejich největšího společného dělitele (Eukleidův algoritmus).",
        "title_en": "Given two numbers not prime to one another, to find their greatest common measure.",
        "kind": "construction",
        "neg": ["Jsou-li AB, CD nesoudělná, algoritmus skončí jednotkou (VII.1); pro soudělná čísla najde poslední nenulový zbytek CF = NSD(AB, CD)."],
        "deps_exp": ["VII.1", "Def.VII.14"],
        "deps_hid": ["Konečnost klesající posloupnosti přirozených čísel"],
        "footnotes": [
            {"step": 0, "source": "Nejstarší dochovaný algoritmus", "text": "VII.2 je slavný Eukleidův algoritmus pro výpočet NSD(a, b). Důsledek (Porisma) na konci věty navíc dokazuje univerzální vlastnost: každý společný dělitel dvou čísel dělí jejich NSD."}
        ],
        "steps": [
            ("enunciation", "Znění úlohy", "Najít NSD(AB, CD) pro soudělná AB, CD", [], [],
             "Jsou-li dána dvě čísla navzájem nekmenná, najdi největší jejich společnou míru.",
             "K dvěma daným soudělným číslům sestrojme (určeme) jejich největšího společného dělitele."),
            ("setting_out", "Zadání soudělných čísel AB, CD (a triviální případ CD | AB)", "Jestliže CD | AB, pak NSD(AB, CD) = CD", ["seg:AB", "seg:CD"], ["euclidAlg"],
             "Danými dvěma čísly navzájem nekmennými buďtež AB, CD; má se tedy nalézti čísel AB, CD největší společná míra. Jestliže ovšem CD měří veličinu AB a je též samo sobě měrou, tedy CD je společnou měrou čísel CD, AB, i zřejmo, že též největší, neboť žádné nad CD větší nebude čísla CD měřiti.",
             "Jsou dána dvě soudělná čísla AB, CD. Jestliže CD dělí AB beze zbytku, je CD samo jejich společným dělitelem, a zjevně i největším, protože žádné číslo větší než CD nemůže dělit CD."),
            ("construction", "Střídavé odčítání až k poslednímu nenulovému zbytku CF", "CD ∤ AB ⇒ zbytky AE, CF, až CF | AE", ["seg:AB", "seg:CD", "seg:AE", "seg:CF", "seg:BE", "seg:DF"], ["euclidAlg"],
             "Pakli CD neměří čísla AB, budeme-li z čísel AB, CD střídavě vždy menší od většího odčítati, zbude nějaké číslo, jež bude měrou předcházejícího. Jednotka zajisté nezbude, sice budou AB, CD navzájem kmenná, což právě nebylo dáno. Zbude tedy nějaké číslo měřící předcházející. A CD měříc BE ostavuj menší sebe EA, EA pak měříc DF ostavuj menší sebe FC a CF buď měrou čísla AE.",
             "Nedělí-li CD číslo AB, odečítejme střídavě menší od většího. Protože AB a CD nejsou nesoudělná, nemůže zbýt jednotka (VII.1), takže nakonec zbude číslo CF, které dělí předchozí zbytek AE (kde CD dává v AB zbytek EA a EA dává v CD zbytek FC)."),
            ("proof", "CF je společným dělitelem AB a CD", "CF | AE ⇒ CF | DF ⇒ CF | CD ⇒ CF | BE ⇒ CF | AB", ["seg:CF", "seg:AE", "seg:CD", "seg:AB"], ["divides"],
             "Ježto tedy CF měří AE, AE však měří DF, tedy též CF měří DF; avšak měří též samo sebe; tedy bude měřiti i celé CD. CD však měří BE; tedy též CF měří BE; měří však též EA; tedy bude měřiti též celé BA; měří však též CD; tedy CF jest společnou měrou čísel AB, CD.",
             "Protože CF dělí AE a AE dělí DF, dělí CF i DF; a protože dělí samo sebe, dělí i součet CD = DF + FC. Protože CD dělí BE, dělí CF i BE, a s přičtením EA dělí i celé BA. Číslo CF je tedy společným dělitelem AB a CD."),
            ("proof", "Maximálnost CF (a Důsledek: každý společný dělitel G dělí CF)", "G | AB, G | CD ⇒ G | AE ⇒ G | CF ⇒ G ≤ CF", ["seg:G", "seg:CF", "seg:AB", "seg:CD"], ["euclidAlg", "divides"],
             "Pravím tedy, že též největší. Neboť není-li CF největší společnou měrou čísel AB, CD, bude nějaké číslo větší než CF měřiti čísla AB, CD. Měř je a buď to G. A ježto G měří CD, CD pak měří BE, tedy též G měří BE; měří však též celé BA; tedy též zbytek AE bude měřiti. AE však měří DF; tedy též G měří DF; měří však též celé DC; tedy též zbytek CF bude měřiti, větší menšího; což právě nemožno. Důsledek: Z toho patrno, že když číslo dvě čísla doměřuje, též největší společnou jejich míru bude měřiti.",
             "Kdyby existoval větší společný dělitel G > CF čísel AB a CD, pak by G postupně dělilo BE, zbytek AE = BA − BE, násobek DF a nakonec zbytek CF = DC − DF — větší číslo by dělilo menší, což je spor. (Důsledek: každý společný dělitel dvou čísel dělí jejich NSD.)"),
            ("conclusion", "Závěr", "CF = NSD(AB, CD)", ["seg:CF", "seg:AB", "seg:CD"], ["euclidAlg"],
             "Tedy CF jest největší společná míra čísel AB, CD; což právě bylo provésti.",
             "Číslo CF je tedy největším společným dělitelem čísel AB a CD, což bylo třeba najít.")
        ]
    },
    3: {
        "title_cs": "K třem soudělným číslům nalézti jejich největšího společného dělitele.",
        "title_en": "Given three numbers not prime to one another, to find their greatest common measure.",
        "kind": "construction",
        "neg": ["Čísla A, B, C musí mít společného dělitele většího než 1."],
        "deps_exp": ["VII.2"],
        "deps_hid": ["Asociativita NSD: NSD(A, B, C) = NSD(NSD(A, B), C)"],
        "footnotes": [
            {"step": 0, "source": "Redukce NSD(A, B, C)", "text": "VII.3 dokazuje základní vlastnost NSD(A, B, C) = NSD(NSD(A, B), C) pomocí důsledku z VII.2."}
        ],
        "steps": [
            ("enunciation", "Znění úlohy", "NSD(A, B, C) = NSD(NSD(A, B), C)", [], [],
             "Jsou-li dána tři čísla navzájem nekmenná, najdi největší jejich společnou míru.",
             "K třem daným soudělným číslům určeme jejich největšího společného dělitele."),
            ("setting_out", "Zadání tří soudělných čísel A, B, C", "Najít NSD(A, B, C)", ["seg:A", "seg:B", "seg:C"], ["euclidAlg"],
             "Danými třemi čísly navzájem nekmennými buďtež A, B, C; má se tedy nalézti čísel A, B, C největší společná míra.",
             "Jsou dána tři soudělná čísla A, B, C; máme určit jejich největšího společného dělitele."),
            ("construction", "Výpočet D = NSD(A, B) a případ D | C nebo E = NSD(D, C)", "D = NSD(A, B); pokud D ∤ C, pak E = NSD(D, C)", ["seg:D", "seg:E", "seg:A", "seg:B", "seg:C"], ["euclidAlg"],
             "Nuže vezměme dvou čísel A, B největší společnou míru a buď to D (VII. II.); tedy D čísla C buďto jest měrou buďto není. Nechť nejdříve jest měrou. Měří-li D číslo C, jest D společnou měrou A, B, C i zřejmě největší (VII. II. důsl.). Pakli D není měrou čísla C, vezměme D, C největší společnou míru E.",
             "Určeme D = NSD(A, B) pomocí VII.2. Jestliže D dělí C, je D největším společným dělitelem A, B, C. Jestliže D nedělí C, pak D a C jsou soudělná (protože společný dělitel A, B, C dělí D i C), takže pomocí VII.2 najdeme E = NSD(D, C)."),
            ("proof", "Důkaz, že E = NSD(A, B, C) (sporem s F > E)", "F | A, B, C ⇒ F | D ⇒ F | E (spor s F > E)", ["seg:E", "seg:F", "seg:D", "seg:A", "seg:B", "seg:C"], ["euclidAlg", "divides"],
             "Ježto tedy E měří D, D pak měří A, B, tedy též E měří A, B; měří však též C; tedy E měří A, B, C. Pravím, že je největší: neboť měří-li nějaké číslo F > E čísla A, B, C, měří též A, B, tedy i jejich největší společnou míru D (VII. II. důsl.); měří též C, tedy měří i D, C největší společnou míru E, větší menšího; což nemožno.",
             "Protože E dělí D a D dělí A, B, dělí E všechna tři čísla A, B, C. Kdyby existoval větší společný dělitel F > E čísel A, B, C, musel by podle důsledku z VII.2 dělit D = NSD(A, B), a protože dělí i C, musel by dělit E = NSD(D, C), což je spor."),
            ("conclusion", "Závěr", "E = NSD(A, B, C)", ["seg:E", "seg:A", "seg:B", "seg:C"], ["euclidAlg"],
             "Tedy E jest největší společná míra čísel A, B, C; což právě bylo provésti.",
             "Číslo E (resp. D v případě, že D dělí C) je tedy největším společným dělitelem čísel A, B, C.")
        ]
    },
    4: {
        "title_cs": "Každé menší číslo je buď dílem, nebo díly každého většího čísla.",
        "title_en": "Any number is either a part or parts of any number, the less of the greater.",
        "kind": "theorem",
        "neg": ["Číslo A musí být ostře menší než BC (A < BC)."],
        "deps_exp": ["Def.VII.3", "Def.VII.4", "VII.2"],
        "deps_hid": ["Dělení na jednotky (každé číslo je složeno z jednotek)"],
        "footnotes": [
            {"step": 0, "source": "Racionální poměr dvou celých čísel", "text": "VII.4 formalizuje, že poměr A/BC pro A < BC je buď kmenný zlomek 1/n („díl“), nebo obecný zlomek m/n („díly“) se společným dělitelem D = NSD(A, BC) (nebo jednotkou)."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "A < BC ⇒ A je buď 1/n z BC, nebo m/n z BC", [], [],
             "Každé číslo menší každého čísla většího jest buďto dílem buďto díly.",
             "Každé menší přirozené číslo je buď jedním dílem, nebo několika díly každého většího čísla."),
            ("setting_out", "Zadání čísel A < BC", "Rozlišení: nesoudělná vs. soudělná", ["seg:A", "seg:BC"], ["divides"],
             "Dvěma čísly buďtež A, BC a menším buď BC; pravím, že BC čísla A jest buďto dílem buďto díly.",
             "Nechť jsou dána dvě čísla A a BC, z nichž BC je menší; tvrdím, že BC je buď dílem, nebo díly čísla A."),
            ("proof", "Případ 1 (nesoudělná) a Případ 2 (soudělná přes D = NSD)", "NSD=1 ⇒ jednotky jsou díly; NSD=D ⇒ dělení po D", ["seg:A", "seg:BC", "seg:D", "seg:BE", "seg:EF", "seg:FC"], ["euclidAlg", "divides"],
             "Neboť A, BC jsou buďto kmenná navzájem buďto nekmenná. Nechť nejdříve jsou navzájem kmenná; rozdělíme-li BC na jednotky v něm obsažené, každá jednotka v BC bude nějaký díl čísla A, takže BC jest díly čísla A. Pakli A, BC nejsou kmenná, buďto BC měří A (pak je dílem), anebo vezměme jejich největší společnou míru D a rozdělme BC na díly BE, EF, FC rovné D; každý z nich je díl čísla A, takže BC jest díly čísla A.",
             "Jsou-li A a BC nesoudělná, každá jednotka v BC je jedním dílem (1/A) čísla A, takže BC se skládá z několika stejných dílů čísla A. Jsou-li soudělná, pak buď BC dělí A (je jedním dílem), nebo má s A společného dělitele D = NSD(A, BC) (VII.2); rozdělením BC na bloky BE, EF, FC o velikosti D dostáváme, že každý blok je 1/(A/D) čísla A, takže BC je několika díly čísla A."),
            ("conclusion", "Závěr", "BC je dílem nebo díly A", ["seg:A", "seg:BC"], ["divides"],
             "Tedy každé číslo menší každého čísla většího jest buďto dílem buďto díly.",
             "Každé menší číslo je tedy buď dílem, nebo díly většího čísla, což bylo třeba dokázat.")
        ]
    },
    5: {
        "title_cs": "Je-li jedno číslo dílem druhého a třetí týmž dílem čtvrtého, pak součet prvního a třetího je týmž dílem součtu druhého a čtvrtého.",
        "title_en": "If a number be a part of a number, and another be the same part of another, the sum will also be the same part of the sum that the one is of the one.",
        "kind": "theorem",
        "neg": ["Oba díly musí mít téhož jmenovatele (A = BC/n, D = EF/n)."],
        "deps_exp": ["Def.VII.3", "Def.VII.5"],
        "deps_hid": ["Distributivita násobení přirozených čísel"],
        "footnotes": [
            {"step": 0, "source": "Aritmetická distributivita", "text": "VII.5 je diskrétní obdoba V.1: z BC = n·A a EF = n·D plyne BC + EF = n·(A + D), tedy (A + D) je 1/n ze součtu (BC + EF)."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "A = (1/n)BC, D = (1/n)EF ⇒ (A+D) = (1/n)(BC+EF)", [], [],
             "Když jest číslo čísla dílem a jiné jiného týmž dílem, též obě dohromady obou dohromady budou týmž dílem, jakým jedno jednoho.",
             "Je-li první číslo určitým dílem druhého a třetí týmž dílem čtvrtého, pak součet prvního a třetího je týmž dílem součtu druhého a čtvrtého."),
            ("setting_out", "Zadání čísel A, BC a D, EF", "BC = n·A, EF = n·D", ["seg:A", "seg:BC", "seg:D", "seg:EF"], ["divides"],
             "Budiž číslo A dílem čísla BC a jiné D jiného EF týmž dílem, jakým A čísla BC; pravím, že též A + D jest týmž dílem součtu BC + EF, jakým A čísla BC.",
             "Nechť A = (1/n)·BC a D = (1/n)·EF; tvrdím, že A + D = (1/n)·(BC + EF)."),
            ("proof", "Rozdělení BC a EF na n stejných dílů a párování", "BC = BG+GC, EF = EH+HF ⇒ BG+EH = A+D", ["seg:BG", "seg:GC", "seg:EH", "seg:HF", "seg:A", "seg:D"], ["equimultiple", "divides"],
             "Neboť ježto jakým dílem jest A čísla BC, takým jest též D čísla EF, kolik tedy jest v BC čísel rovných A, tolik jest také v EF čísel rovných D. Rozdělme BC na čísla rovná A, totiž BG, GC, a EF na čísla rovná D, totiž EH, HF; množství BG, GC bude rovno množství EH, HF. Proto BG + EH = A + D a GC + HF = A + D, tedy celkem BC + EF obsahuje tolikrát (A + D), kolikrát BC obsahuje A.",
             "Rozdělme BC na díly BG, GC rovné A a EF na stejný počet dílů EH, HF rovných D. Sečtením odpovídajících dvojic dostáváme BG + EH = A + D a GC + HF = A + D, takže celý součet BC + EF se rozpadá na stejný počet dílů rovných A + D."),
            ("conclusion", "Závěr", "(A + D) = (1/n)(BC + EF)", ["seg:A", "seg:D", "seg:BC", "seg:EF"], ["divides"],
             "Tedy A + D jest týmž dílem součtu BC + EF, jakým A čísla BC.",
             "Součet A + D je tedy týmž dílem součtu BC + EF, což bylo třeba dokázat.")
        ]
    },
    6: {
        "title_cs": "Je-li jedno číslo díly druhého a třetí týmiž díly čtvrtého, pak součet prvního a třetího je týmiž díly součtu druhého a čtvrtého.",
        "title_en": "If a number be parts of a number, and another be the same parts of another, the sum will also be the same parts of the sum that the one is of the one.",
        "kind": "theorem",
        "neg": ["Oba zlomky musí být rovny témuž k/n (AB = (k/n)C, DE = (k/n)F)."],
        "deps_exp": ["Def.VII.4", "VII.5"],
        "deps_hid": ["Rozklad k/n na součet k kmenných zlomků 1/n"],
        "footnotes": [
            {"step": 0, "source": "Zobecnění VII.5 na obecné zlomky", "text": "Rozložíme-li AB na k stejných dílů AG, GB a DE na k stejných dílů DH, HE, aplikujeme VII.5 na každý díl zvlášť."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "AB = (k/n)C, DE = (k/n)F ⇒ AB+DE = (k/n)(C+F)", [], [],
             "Když jest číslo čísla díly a jiné jiného týmiž díly, též obě dohromady obou dohromady budou týmiž díly, jakými jedno jednoho.",
             "Je-li první číslo určitými díly druhého a třetí týmiž díly čtvrtého, pak jejich součet je týmiž díly součtu druhého a čtvrtého."),
            ("setting_out", "Zadání čísel AB, C a DE, F", "AB = (k/n)C, DE = (k/n)F", ["seg:AB", "seg:C", "seg:DE", "seg:F"], ["divides"],
             "Nuže buď číslo AB díly čísla C a jiné DE jiného F týmiž díly, jakými AB čísla C; pravím, že též AB + DE jest týmiž díly součtu C + F, jakými AB čísla C.",
             "Nechť AB je týmiž díly (k/n) čísla C jako DE čísla F; tvrdím, že AB + DE je týmiž díly součtu C + F."),
            ("proof", "Rozklad AB = AG + GB, DE = DH + HE a použití VII.5", "AG+DH = (1/n)(C+F), GB+HE = (1/n)(C+F)", ["seg:AG", "seg:GB", "seg:DH", "seg:HE", "seg:C", "seg:F"], ["divides"],
             "Rozdělme AB na díly AG, GB čísla C a DE na stejný počet dílů DH, HE čísla F. Podle VII. V. jest AG + DH týmž dílem součtu C + F jako AG čísla C, a stejně GB + HE týmž dílem součtu C + F jako GB čísla C. Tedy součet AB + DE jest týmiž díly součtu C + F.",
             "Rozdělme AB na jednotlivé stejné díly AG, GB čísla C a DE na týž počet odpovídajících dílů DH, HE čísla F. Podle VII.5 je AG + DH týmž dílem z C + F jako AG z C, a totéž platí pro GB + HE; sečtením tedy AB + DE tvoří tytéž díly z C + F."),
            ("conclusion", "Závěr", "AB + DE = (k/n)(C + F)", ["seg:AB", "seg:DE", "seg:C", "seg:F"], ["divides"],
             "Tedy AB + DE jest týmiž díly součtu C + F, jakými AB čísla C.",
             "Součet AB + DE je tedy týmiž díly součtu C + F, což bylo třeba dokázat.")
        ]
    },
    7: {
        "title_cs": "Je-li celé číslo týmž dílem celého jako odečtená část odečtené části, pak i zbytek je týmž dílem zbytku.",
        "title_en": "If a number be that part of a number, which a number subtracted is of a number subtracted, the remainder will also be the same part of the remainder that the whole is of the whole.",
        "kind": "theorem",
        "neg": ["Musí platit AE < AB a CF < CD (aby zbytky EB, FD byly kladná čísla)."],
        "deps_exp": ["VII.5"],
        "deps_hid": ["Odečtení stejných dílů"],
        "footnotes": [
            {"step": 0, "source": "Rozdílová obdoba VII.5", "text": "Aritmetická verze V.5: z AB = (1/n)CD a AE = (1/n)CF plyne EB = (1/n)FD."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "AB = (1/n)CD, AE = (1/n)CF ⇒ EB = (1/n)FD", [], [],
             "Když jest číslo čísla týmž dílem, jakým odečtené odečteného, též zbytek zbytku bude týmž dílem, jakým celé celého.",
             "Je-li celé číslo týmž dílem druhého celého čísla jako odečtené číslo odečteného, pak i zbytek je týmž dílem zbytku."),
            ("setting_out", "Zadání AB, CD a odečtených AE, CF", "Zbytky EB = AB − AE, FD = CD − CF", ["seg:AB", "seg:AE", "seg:EB", "seg:CD", "seg:CF", "seg:FD"], ["divides"],
             "Budiž číslo AB týmž dílem čísla CD, jakým odečtené AE odečteného CF; pravím, že též zbytek EB jest týmž dílem zbytku FD, jakým celé AB celého CD.",
             "Nechť AB = (1/n)CD a AE = (1/n)CF; tvrdím, že zbytek EB = (1/n)FD."),
            ("proof", "Konstrukce CG (AE = (1/n)CG) a porovnání přes VII.5", "AB = (1/n)(CG+GF) = (1/n)CD ⇒ CG = CF ⇒ GF = FD", ["seg:CG", "seg:GF", "seg:FD", "seg:EB", "seg:AE"], ["divides"],
             "Neboť jakým dílem jest EB čísla CG, takým budiž AE čísla CF; tedy podle VII. V. celé AB jest týmž dílem součtu GC + CF = GF jako AE čísla CF. Avšak AB jest týmž dílem čísla CD; tedy GF = CD. Odečteme-li společné CF, zbude GC = FD, a tedy EB jest týmž dílem čísla FD.",
             "Zvolme číslo CG tak, aby EB bylo týmž dílem CG jako AE z CF. Podle VII.5 je pak celé AB = AE + EB týmž dílem součtu CF + CG = GF. Protože AB je týmž dílem CD, musí být GF = CD; po odečtení společného CF dostáváme CG = FD, tedy EB je týmž dílem FD."),
            ("conclusion", "Závěr", "EB = (1/n)FD", ["seg:EB", "seg:FD"], ["divides"],
             "Tedy zbytek EB jest týmž dílem zbytku FD, jakým celé AB celého CD.",
             "Zbytek EB je tedy týmž dílem zbytku FD, což bylo třeba dokázat.")
        ]
    },
    8: {
        "title_cs": "Je-li celé číslo týmiž díly celého jako odečtená část odečtené části, pak i zbytek je týmiž díly zbytku.",
        "title_en": "If a number be the same parts of a number that a number subtracted is of a number subtracted, the remainder will also be the same parts of the remainder that the whole is of the whole.",
        "kind": "theorem",
        "neg": ["Musí platit AE < AB a CF < CD."],
        "deps_exp": ["VII.7"],
        "deps_hid": ["Rozklad k/n na součet k dílů 1/n"],
        "footnotes": [
            {"step": 0, "source": "Rozdílová obdoba VII.6", "text": "Eukleides převádí rozdíl k/n na jednotlivé díly 1/n pomocí pomocné kopie GH = AB a opakované aplikace VII.7."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "AB = (k/n)CD, AE = (k/n)CF ⇒ EB = (k/n)FD", [], [],
             "Když jest číslo čísla týmiž díly, jakými odečtené odečteného, též zbytek zbytku bude týmiž díly, jakými celé celého.",
             "Je-li celé číslo týmiž díly druhého celého jako odečtená část odečtené části, pak i zbytek je týmiž díly zbytku."),
            ("setting_out", "Zadání AB, CD a odečtených AE, CF", "AB = (k/n)CD, AE = (k/n)CF", ["seg:AB", "seg:AE", "seg:EB", "seg:CD", "seg:CF", "seg:FD"], ["divides"],
             "Budiž číslo AB týmiž díly čísla CD, jakými odečtené AE odečteného CF; pravím, že též zbytek EB jest týmiž díly zbytku FD, jakými celé AB celého CD.",
             "Nechť AB je týmiž díly (k/n) čísla CD jako odečtené AE odečteného CF; tvrdím, že zbytek EB je týmiž díly zbytku FD."),
            ("construction", "Kopie GH = AB rozdělená na díly GK, KH a odečtení GM, KN", "GH = GK + KH; GM = (1/n)CF, KN = (1/n)CF", ["seg:GH", "seg:GK", "seg:KH", "seg:GM", "seg:MK", "seg:KN", "seg:NH"], ["divides"],
             "Nuže mějme GH rovno AB a rozdělme GH na díly GK, KH čísla CD; obdobně rozdělme AE na díly AL, LE čísla CF. Odečtěme z GK díl GM rovný AL a z KH díl KN rovný LE.",
             "Vezměme kopii GH = AB a rozdělme ji na jednotlivé díly GK, KH čísla CD a stejně AE na díly AL, LE čísla CF. Z GK oddělme GM = AL a z KH oddělme KN = LE."),
            ("proof", "Aplikace VII.7 na každý díl a součet zbytků", "MK = (1/n)FD, NH = (1/n)FD ⇒ EB = MK+NH = (k/n)FD", ["seg:MK", "seg:NH", "seg:EB", "seg:FD"], ["divides"],
             "Podle VII. VII. zbytek MK jest týmž dílem zbytku FD jako GK čísla CD, a stejně zbytek NH jest týmž dílem zbytku FD jako KH čísla CD. Sečtením MK + NH = GH − (GM + KN) = AB − AE = EB jest tedy EB týmiž díly zbytku FD.",
             "Podle VII.7 platí pro každý díl zvlášť, že zbytky MK a NH jsou týmiž díly (1/n) zbytku FD. Jejich součet MK + NH se rovná AB − AE = EB, takže zbytek EB je týmiž díly (k/n) zbytku FD."),
            ("conclusion", "Závěr", "EB = (k/n)FD", ["seg:EB", "seg:FD"], ["divides"],
             "Tedy zbytek EB jest týmiž díly zbytku FD, jakými celé AB celého CD.",
             "Zbytek EB je tedy týmiž díly zbytku FD, což bylo třeba dokázat.")
        ]
    },
    9: {
        "title_cs": "Je-li první číslo týmž dílem druhého jako třetí čtvrtého, pak střídavě první je týmž dílem (nebo díly) třetího jako druhé čtvrtého.",
        "title_en": "If a number be a part of a number, and another be the same part of another, alternately also, whatever part or parts the first is of the third, the same part, or the same parts, will the second also be of the fourth.",
        "kind": "theorem",
        "neg": ["Platí pro A < D (jsou-li A = D, pak BC = EF)."],
        "deps_exp": ["VII.4", "VII.5", "VII.6"],
        "deps_hid": ["Komutativita počtu dílů"],
        "footnotes": [
            {"step": 0, "source": "Alternando pro díly (1/n)", "text": "VII.9 je klíčový stavební kámen pro střídavou úměru přirozených čísel (VII.13): z A/BC = D/EF = 1/n plyne A/D = BC/EF."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "A = (1/n)BC, D = (1/n)EF ⇒ A : D = BC : EF", [], [],
             "Když jest číslo čísla dílem a jiné jiného týmž dílem, též střídavě, jakým dílem nebo díly jest první třetího, týmž dílem nebo týmiž díly bude druhé čtvrtého.",
             "Je-li první číslo týmž dílem druhého jako třetí čtvrtého, pak i střídavě je první týmž dílem (nebo díly) třetího jako druhé čtvrtého."),
            ("setting_out", "Zadání A = (1/n)BC a D = (1/n)EF (A < D)", "Cíl: A : D = BC : EF", ["seg:A", "seg:BC", "seg:D", "seg:EF"], ["divides"],
             "Budiž číslo A dílem čísla BC a jiné D jiného EF týmž dílem, jakým A čísla BC; pravím, že střídavě, jakým dílem nebo díly jest A čísla D, týmž dílem nebo týmiž díly bude BC čísla EF.",
             "Nechť A = (1/n)BC a D = (1/n)EF (s A < D); tvrdím, že jakým dílem či díly je A čísla D, týmž je BC čísla EF."),
            ("proof", "Rozklad BC = BG + GC, EF = EH + HF a použití VII.5–6", "BG = A, EH = D ⇒ BG+GC : EH+HF = A : D", ["seg:BG", "seg:GC", "seg:EH", "seg:HF", "seg:A", "seg:D"], ["divides"],
             "Rozdělme BC na díly BG, GC rovné A a EF na stejný počet dílů EH, HF rovných D. Protože BG = A a EH = D, jest BG týmž dílem nebo díly čísla EH jako A čísla D, a totéž platí pro GC a HF. Podle VII. V. nebo VII. VI. jest pak celý součet BC = BG + GC týmž dílem nebo díly celého EF = EH + HF.",
             "Rozdělme BC na n bloků BG, GC rovných A a EF na n bloků EH, HF rovných D. Každý pár (BG, EH), (GC, HF) má týž vztah dílu či dílů jako (A, D). Podle VII.5 (pro jeden díl) nebo VII.6 (pro více dílů) má tedy i součet BC = BG + GC týž vztah k součtu EF = EH + HF."),
            ("conclusion", "Závěr", "A : D = BC : EF", ["seg:A", "seg:D", "seg:BC", "seg:EF"], ["alternandoN"],
             "Tedy střídavě, jakým dílem nebo díly jest A čísla D, týmž dílem nebo týmiž díly jest BC čísla EF.",
             "Střídavě je tedy BC týmž dílem či díly čísla EF jako A čísla D, což bylo třeba dokázat.")
        ]
    },
    10: {
        "title_cs": "Je-li první číslo týmiž díly druhého jako třetí čtvrtého, pak střídavě první je týmž dílem (nebo díly) třetího jako druhé čtvrtého.",
        "title_en": "If a number be parts of a number, and another be the same parts of another, alternately also, whatever parts or part the first is of the third, the same parts, or the same part, will the second also be of the fourth.",
        "kind": "theorem",
        "neg": ["Platí pro AB < DE."],
        "deps_exp": ["VII.5", "VII.6", "VII.9"],
        "deps_hid": ["Rozklad k/n na součet k dílů 1/n"],
        "footnotes": [
            {"step": 0, "source": "Alternando pro díly (k/n)", "text": "Zobecnění VII.9 z kmenných zlomků 1/n na obecné zlomky k/n."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "AB = (k/n)C, DE = (k/n)F ⇒ AB : DE = C : F", [], [],
             "Když jest číslo čísla díly a jiné jiného týmiž díly, též střídavě, jakými díly nebo dílem jest první třetího, týmiž díly nebo týmž dílem bude druhé čtvrtého.",
             "Je-li první číslo týmiž díly druhého jako třetí čtvrtého, pak i střídavě má první k třetímu týž vztah jako druhé ke čtvrtému."),
            ("setting_out", "Zadání AB = (k/n)C a DE = (k/n)F", "Cíl: AB : DE = C : F", ["seg:AB", "seg:C", "seg:DE", "seg:F"], ["divides"],
             "Budiž číslo AB díly čísla C a jiné DE jiného F týmiž díly; pravím, že střídavě, jakými díly nebo dílem jest AB čísla DE, týmiž jest C čísla F.",
             "Nechť AB = (k/n)C a DE = (k/n)F; tvrdím, že AB má k DE týž poměr dílů jako C k F."),
            ("proof", "Rozklad AB = AG + GB, DE = DH + HE a aplikace VII.9 + VII.5–6", "AG : DH = C : F, GB : HE = C : F ⇒ AB : DE = C : F", ["seg:AG", "seg:GB", "seg:DH", "seg:HE", "seg:C", "seg:F"], ["alternandoN", "divides"],
             "Rozdělme AB na díly AG, GB čísla C a DE na stejný počet dílů DH, HE čísla F. Podle VII. IX. jest AG týmž dílem (díly) čísla DH jako C čísla F, a stejně GB čísla HE. Podle VII. V.–VI. tedy součet AB = AG + GB jest týmž dílem (díly) součtu DE = DH + HE jako C čísla F.",
             "Rozdělme AB na k jednotlivých dílů AG, GB čísla C a DE na k odpovídajících dílů DH, HE čísla F. Podle VII.9 má každý díl AG k DH (i GB k HE) týž vztah jako C k F; podle VII.5–6 má tedy i součet AB = AG + GB týž vztah k DE = DH + HE."),
            ("conclusion", "Závěr", "AB : DE = C : F", ["seg:AB", "seg:DE", "seg:C", "seg:F"], ["alternandoN"],
             "Tedy střídavě, jakými díly nebo dílem jest AB čísla DE, týmiž jest C čísla F.",
             "Střídavě tedy AB má k DE týž vztah dílů jako C k F, což bylo třeba dokázat.")
        ]
    },
    11: {
        "title_cs": "Je-li celé k celému jako odečtené k odečtenému, pak i zbytek ke zbytku má týž poměr jako celé k celému.",
        "title_en": "If, as whole is to whole, so is a number subtracted to a number subtracted, the remainder will also be to the remainder as whole to whole.",
        "kind": "theorem",
        "neg": ["Odečtené části AE < AB, CF < CD musí být kladné a ostře menší než celky."],
        "deps_exp": ["Def.VII.20", "VII.7", "VII.8"],
        "deps_hid": ["Definice úměrnosti čísel (násobek / díl / díly)"],
        "footnotes": [
            {"step": 0, "source": "Aritmetická verze V.19", "text": "Z AB : CD = AE : CF plyne (AB − AE) : (CD − CF) = AB : CD, tedy EB : FD = AB : CD."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "AB : CD = AE : CF ⇒ EB : FD = AB : CD", [], [],
             "Má-li se celé k celému jako odečtené k odečtenému, také zbytek ke zbytku bude se míti jako celé k celému.",
             "Má-li se celé číslo k celému jako odečtené k odečtenému, pak se i zbytek má ke zbytku jako celé k celému."),
            ("setting_out", "Zadání AB : CD = AE : CF", "Zbytky EB, FD", ["seg:AB", "seg:CD", "seg:AE", "seg:CF", "seg:EB", "seg:FD"], ["ratioN"],
             "Měj se celé AB k celému CD jako odečtené AE k odečtenému CF; pravím, že též zbytek EB má se ke zbytku FD jako celé AB k celému CD.",
             "Nechť AB : CD = AE : CF; tvrdím, že i pro zbytky platí EB : FD = AB : CD."),
            ("proof", "Převod přes Def. VII.20 a aplikace VII.7–8", "AB/CD = AE/CF (díl či díly) ⇒ EB/FD = AB/CD", ["seg:EB", "seg:FD", "seg:AB", "seg:CD"], ["ratioN", "divides"],
             "Neboť ježto AB : CD = AE : CF, jakým dílem nebo díly jest AB čísla CD, týmž jest AE čísla CF (Vým. XX.). Tedy podle VII. VII.–VIII. též zbytek EB jest týmž dílem nebo díly zbytku FD, jakým celé AB celého CD; pročež EB : FD = AB : CD.",
             "Podle Def. VII.20 znamená úměra AB : CD = AE : CF, že AB je týmž dílem nebo díly čísla CD jako AE čísla CF (případně násobkem, což se převede obráceně). Podle VII.7–8 je tedy i zbytek EB týmž dílem či díly zbytku FD, tedy EB : FD = AB : CD."),
            ("conclusion", "Závěr", "EB : FD = AB : CD", ["seg:EB", "seg:FD", "seg:AB", "seg:CD"], ["ratioN"],
             "Tedy zbytek EB má se ke zbytku FD jako celé AB k celému CD.",
             "Zbytek EB se tedy má ke zbytku FD jako celé AB k celému CD, což bylo třeba dokázat.")
        ]
    },
    12: {
        "title_cs": "Je-li libovolný počet čísel v úměře, pak jeden z předchůdců k svému následníku má týž poměr jako součet všech předchůdců k součtu všech následníků.",
        "title_en": "If there be as many numbers as we please in proportion, then, as one of the antecedents is to one of the consequents, so will all the antecedents be to all the consequents.",
        "kind": "theorem",
        "neg": ["Všechny poměry musí být stejné: A : B = C : D."],
        "deps_exp": ["Def.VII.20", "VII.5", "VII.6"],
        "deps_hid": ["Součet úměrných čísel"],
        "footnotes": [
            {"step": 0, "source": "Aritmetická verze V.12", "text": "Z A : B = C : D plyne A : B = (A + C) : (B + D)."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "A : B = C : D ⇒ A : B = (A + C) : (B + D)", [], [],
             "Je-li kolikoliv čísel úměrných, jak jeden z předních členů k jednomu ze zadních, tak všechny přední ke všem zadním budou se míti.",
             "Je-li libovolný počet čísel v téže úměře, pak jeden předchůdce k svému následníku má týž poměr jako součet všech předchůdců k součtu všech následníků."),
            ("setting_out", "Zadání úměrných čísel A : B = C : D", "Cíl: A : B = (A + C) : (B + D)", ["seg:A", "seg:B", "seg:C", "seg:D"], ["ratioN"],
             "Buď několik čísel úměrných A, B, C, D, aby A : B = C : D; pravím, že A : B = (A + C) : (B + D).",
             "Nechť A : B = C : D; tvrdím, že A : B = (A + C) : (B + D)."),
            ("proof", "Aplikace Def. VII.20 a VII.5–6", "A = (k/n)B, C = (k/n)D ⇒ A+C = (k/n)(B+D)", ["seg:A", "seg:B", "seg:C", "seg:D"], ["ratioN", "divides"],
             "Neboť ježto A : B = C : D, jakým dílem nebo díly jest A čísla B, týmž jest C čísla D. Tedy podle VII. V.–VI. též A + C jest týmž dílem nebo díly součtu B + D; pročež A : B = (A + C) : (B + D).",
             "Podle Def. VII.20 je A týmž dílem či díly čísla B jako C čísla D. Podle VII.5–6 je tedy i součet A + C týmž dílem či díly součtu B + D, odkud podle Def. VII.20 plyne A : B = (A + C) : (B + D)."),
            ("conclusion", "Závěr", "A : B = (A + C) : (B + D)", ["seg:A", "seg:B", "seg:C", "seg:D"], ["ratioN"],
             "Tedy jak jeden z předních členů k jednomu ze zadních, tak všechny přední ke všem zadním se mají.",
             "Poměr jednoho předchůdce k následníku je tedy roven poměru součtu všech předchůdců k součtu všech následníků.")
        ]
    },
    13: {
        "title_cs": "Jsou-li čtyři čísla úměrná, budou úměrná i střídavě.",
        "title_en": "If four numbers be proportional, they will also be proportional alternately.",
        "kind": "theorem",
        "neg": ["Platí pro jakákoli čtyři kladná celá čísla splňující A : B = C : D."],
        "deps_exp": ["Def.VII.20", "VII.9", "VII.10"],
        "deps_hid": ["Symetrie úměrnosti"],
        "footnotes": [
            {"step": 0, "source": "Střídavá úměra (alternando) pro čísla", "text": "Aritmetická obdoba V.16: z A : B = C : D plyne A : C = B : D. Eukleides ji dokazuje nezávisle na Knize V pomocí VII.9–10."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "A : B = C : D ⇒ A : C = B : D", [], [],
             "Jsou-li čtyři čísla úměrná, také střídavě budou úměrná.",
             "Jsou-li čtyři čísla úměrná (A : B = C : D), jsou úměrná i střídavě (A : C = B : D)."),
            ("setting_out", "Zadání úměry A : B = C : D", "Cíl: A : C = B : D", ["seg:A", "seg:B", "seg:C", "seg:D"], ["alternandoN"],
             "Čtyřmi čísly úměrnými buďtež A, B, C, D, aby A : B = C : D; pravím, že také střídavě A : C = B : D.",
             "Nechť pro čtyři čísla platí A : B = C : D; tvrdím, že platí i střídavá úměra A : C = B : D."),
            ("proof", "Aplikace Def. VII.20 a VII.9–10", "A/B = C/D ⇒ střídavě A/C = B/D", ["seg:A", "seg:B", "seg:C", "seg:D"], ["alternandoN", "ratioN"],
             "Neboť ježto A : B = C : D, jakým dílem nebo díly jest A čísla B, týmž jest C čísla D. Tedy podle VII. IX.–X. střídavě, jakým dílem nebo díly jest A čísla C, týmž jest B čísla D; pročež A : C = B : D.",
             "Podle Def. VII.20 má A k B týž vztah dílu či dílů jako C k D. Podle VII.9–10 má tedy střídavě A k C týž vztah dílu či dílů jako B k D, což podle Def. VII.20 znamená A : C = B : D."),
            ("conclusion", "Závěr", "A : C = B : D", ["seg:A", "seg:B", "seg:C", "seg:D"], ["alternandoN"],
             "Tedy také střídavě A : C = B : D; což právě bylo dokázati.",
             "Čtyři úměrná čísla jsou tedy úměrná i střídavě, což bylo třeba dokázat.")
        ]
    },
    14: {
        "title_cs": "Jsou-li dvě řady čísel stejného počtu po dvou v témže poměru, pak i jejich krajní členy jsou v témže poměru (ex aequali).",
        "title_en": "If there be as many numbers as we please, and others equal to them in multitude, which taken two and two are in the same ratio, they will also be in the same ratio ex aequali.",
        "kind": "theorem",
        "neg": ["Oba seznamy musí mít stejný počet prvků (A, B, C a D, E, F)."],
        "deps_exp": ["VII.13"],
        "deps_hid": ["Tranzitivita rovnosti poměrů"],
        "footnotes": [
            {"step": 0, "source": "Ex aequali pro čísla", "text": "Aritmetická obdoba V.22: z A : B = D : E a B : C = E : F plyne A : C = D : F (stačí opakované použití VII.13!)."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "A:B = D:E, B:C = E:F ⇒ A:C = D:F", [], [],
             "Je-li kolikoliv čísel a jiných počtem jim rovných, která po dvou jsou v témže poměru, také stejnořadně budou v témže poměru.",
             "Jsou-li dvě řady čísel téhož počtu po dvou v témže poměru, pak jsou v témže poměru i jejich krajní členy (ex aequali)."),
            ("setting_out", "Zadání dvou trojic A, B, C a D, E, F", "A : B = D : E a B : C = E : F", ["seg:A", "seg:B", "seg:C", "seg:D", "seg:E", "seg:F"], ["ratioN"],
             "Buď několik čísel A, B, C a jiných počtem jim rovných D, E, F, tak že A : B = D : E a B : C = E : F; pravím, že také stejnořadně A : C = D : F.",
             "Nechť A : B = D : E a B : C = E : F; tvrdím, že platí i A : C = D : F."),
            ("proof", "Střídavá úměra (VII.13) a tranzitivita", "A:D = B:E a B:E = C:F ⇒ A:D = C:F ⇒ A:C = D:F", ["seg:A", "seg:B", "seg:C", "seg:D", "seg:E", "seg:F"], ["alternandoN", "ratioN"],
             "Neboť ježto A : B = D : E, tedy střídavě A : D = B : E (VII. XIII.). Stejně z B : C = E : F plyne střídavě B : E = C : F. Tedy A : D = C : F, a opět střídavě A : C = D : F.",
             "Podle VII.13 z A : B = D : E plyne střídavě A : D = B : E, a z B : C = E : F plyne střídavě B : E = C : F. Tranzitivitou tedy A : D = C : F, odkud opět podle VII.13 dostáváme A : C = D : F."),
            ("conclusion", "Závěr", "A : C = D : F", ["seg:A", "seg:C", "seg:D", "seg:F"], ["ratioN"],
             "Tedy také stejnořadně A : C = D : F; což právě bylo dokázati.",
             "Krajní členy jsou tedy v témže poměru A : C = D : F, což bylo třeba dokázat.")
        ]
    },
    15: {
        "title_cs": "Měří-li jednotka číslo a jiné číslo měří jiné tolikrát, pak střídavě jednotka měří třetí číslo tolikrát, kolikrát druhé měří čtvrté.",
        "title_en": "If an unit measure any number, and another number measure any other number the same number of times, alternately also, the unit will measure the third number the same number of times that the second measures the fourth.",
        "kind": "theorem",
        "neg": ["A je jednotka (A = 1), BC = n, D = m, EF = n·m."],
        "deps_exp": ["Def.VII.1", "Def.VII.15", "VII.9"],
        "deps_hid": ["Rozklad na jednotky"],
        "footnotes": [
            {"step": 0, "source": "Příprava pro komutativitu násobení", "text": "VII.15 je klíčové lemma pro důkaz komutativity násobení a·b = b·a v následující větě VII.16!"}
        ],
        "steps": [
            ("enunciation", "Znění věty", "1 : BC = D : EF ⇒ 1 : D = BC : EF", [], [],
             "Jestliže jednotka měří nějaké číslo a jiné číslo měří jiné tolikéžkrát, také střídavě jednotka bude měřiti třetí číslo tolikéžkrát, kolikrát druhé čtvrté.",
             "Dělí-li jednotka číslo BC tolikrát, kolikrát D dělí EF (tj. EF = BC·D), pak jednotka dělí D tolikrát, kolikrát BC dělí EF."),
            ("setting_out", "Zadání jednotky A = 1 a čísel BC, D, EF", "EF = BC·D", ["seg:A", "seg:BC", "seg:D", "seg:EF"], ["multN"],
             "Měř jednotka A číslo BC a jiné číslo D měř jiné EF tolikéžkrát; pravím, že střídavě jednotka A měří číslo D tolikéžkrát, kolikrát BC měří EF.",
             "Nechť jednotka A dělí BC tolikrát, kolikrát D dělí EF; tvrdím, že A dělí D tolikrát, kolikrát BC dělí EF."),
            ("proof", "Rozdělení BC na jednotky BG, GH, HC a EF na kopie D (EK, KL, LF)", "1 = BG : EK = 1 : D ⇒ BC : EF = 1 : D (VII.9)", ["seg:BG", "seg:GH", "seg:HC", "seg:EK", "seg:KL", "seg:LF", "seg:D"], ["alternandoN", "divides"],
             "Rozdělme BC na jednotky BG, GH, HC rovné A a EF na stejný počet čísel EK, KL, LF rovných D. Protože BG = A a EK = D, kolikrát A měří D, tolikrát BG měří EK, a stejně GH měří KL a HC měří LF. Podle VII. V. tedy BC = BG + GH + HC měří EF = EK + KL + LF tolikrát, kolikrát A měří D.",
             "Rozložme BC na jednotky BG, GH, HC (každá = A = 1) a EF na stejný počet bloků EK, KL, LF (každý = D). Každá jednotka v BC dělí odpovídající blok v EF tolikrát, kolikrát jednotka A dělí D; součtem (VII.5) tedy celé BC dělí celé EF přesně tolikrát, kolikrát 1 dělí D."),
            ("conclusion", "Závěr", "BC dělí EF přesně D-krát", ["seg:A", "seg:D", "seg:BC", "seg:EF"], ["multN"],
             "Tedy jednotka A měří číslo D tolikéžkrát, kolikrát BC měří EF.",
             "Jednotka tedy dělí D tolikrát, kolikrát BC dělí EF, což bylo třeba dokázat.")
        ]
    },
}

PROPS.update({
    16: {
        "title_cs": "Násobí-li se dvě čísla navzájem, vzniklé součiny si jsou rovny (komutativita násobení: A·B = B·A).",
        "title_en": "If two numbers by multiplying one another make certain numbers, the numbers so produced will be equal to one another.",
        "kind": "theorem",
        "neg": ["Platí pro libovolná dvě kladná celá čísla A, B."],
        "deps_exp": ["Def.VII.15", "VII.15"],
        "deps_hid": ["Jednoznačnost násobku daného počtu jednotek"],
        "footnotes": [
            {"step": 0, "source": "První formální důkaz komutativity násobení", "text": "VII.16 dokazuje a·b = b·a bez geometrických obdélníků — čistě z definice násobení (Def. VII.15) a lemmatu VII.15."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "A·B = B·A", [], [],
             "Když se dvě čísla vespolek násobíce nějaká vytvoří, vzniklá čísla si budou rovna.",
             "Násobí-li se dvě čísla navzájem v opačném pořadí, vzniklé součiny si jsou rovny (A·B = B·A)."),
            ("setting_out", "Zadání dvou čísel A, B a součinů C = A·B, D = B·A", "C = A·B, D = B·A; cíl: C = D", ["seg:A", "seg:B", "seg:C", "seg:D"], ["multN"],
             "Dvěma čísly buďtež A, B a A násobíc B vytvoř C, B pak násobíc A vytvoř D; pravím, že C = D.",
             "Nechť C = A·B a D = B·A; tvrdím, že C = D."),
            ("proof", "Aplikace Def. VII.15 a střídavého dělení jednotkou E = 1 (VII.15)", "1:A = B:C ⇒ 1:B = A:C; 1:B = A:D ⇒ C = D", ["seg:E", "seg:A", "seg:B", "seg:C", "seg:D"], ["multN", "divides"],
             "Neboť ježto A násobíc B vytvořilo C, tedy B měří C dle jednotek v A. Avšak též jednotka E měří A dle jednotek v něm; tedy jednotka E měří A tolikrát, kolikrát B měří C. Střídavě tedy jednotka E měří B tolikrát, kolikrát A měří C (VII. XV.). Opět ježto B násobíc A vytvořilo D, měří A číslo D dle jednotek v B, tedy kolikrát E měří B. A tedy A měří C i D tolikéžkrát; pročež C = D.",
             "Protože C = A·B, dělí B číslo C tolikrát, kolikrát jednotka E = 1 dělí A. Podle VII.15 pak střídavě A dělí C tolikrát, kolikrát E dělí B. Protože D = B·A, dělí A také číslo D přesně B-krát; obě čísla C i D jsou tedy týmž B-násobkem čísla A, takže C = D."),
            ("conclusion", "Závěr", "C = D (A·B = B·A)", ["seg:C", "seg:D"], ["multN"],
             "Tedy C = D; což právě bylo dokázati.",
             "Součiny A·B a B·A jsou si tedy rovny, což bylo třeba dokázat.")
        ]
    },
    17: {
        "title_cs": "Násobí-li jedno číslo dvě jiná čísla, mají vzniklé součiny týž poměr jako násobená čísla (A·B : A·C = B : C).",
        "title_en": "If a number by multiplying two numbers make certain numbers, the numbers so produced will have the same ratio as the numbers multiplied.",
        "kind": "theorem",
        "neg": ["Číslo A musí být kladné (A ≥ 1)."],
        "deps_exp": ["Def.VII.15", "Def.VII.20", "VII.13"],
        "deps_hid": ["Rozšiřování poměru stejným činitelem"],
        "footnotes": [
            {"step": 0, "source": "Rozšiřování a krácení poměru", "text": "VII.17 dokazuje (A·B) : (A·C) = B : C — základ pro krácení zlomků!"}
        ],
        "steps": [
            ("enunciation", "Znění věty", "D = A·B, E = A·C ⇒ B : C = D : E", [], [],
             "Když číslo dvě čísla násobíc nějaká vytvoří, vzniklá budou míti týž poměr jako násobená.",
             "Násobí-li jedno číslo dvě jiná čísla, mají vzniklé součiny týž poměr jako původní čísla: (A·B) : (A·C) = B : C."),
            ("setting_out", "Zadání A, B, C a součinů D = A·B, E = A·C", "D = A·B, E = A·C", ["seg:A", "seg:B", "seg:C", "seg:D", "seg:E"], ["multN"],
             "Číslo A násobíc dvě čísla B, C vytvoř D, E; pravím, že B : C = D : E.",
             "Nechť D = A·B a E = A·C; tvrdím, že B : C = D : E."),
            ("proof", "Poměr k jednotce F = 1 a střídavá úměra (VII.13)", "1 : A = B : D a 1 : A = C : E ⇒ B : D = C : E ⇒ B : C = D : E", ["seg:F", "seg:A", "seg:B", "seg:C", "seg:D", "seg:E"], ["multN", "alternandoN"],
             "Neboť ježto A násobíc B vytvořilo D, měří B číslo D dle jednotek v A, tedy 1 : A = B : D. Z téže příčiny 1 : A = C : E. Proto B : D = C : E, a střídavě podle VII. XIII. platí B : C = D : E.",
             "Protože D = A·B, platí pro jednotku F = 1 úměra F : A = B : D; obdobně z E = A·C plyne F : A = C : E. Odtud B : D = C : E, a střídavě (VII.13) dostáváme B : C = D : E."),
            ("conclusion", "Závěr", "B : C = D : E", ["seg:B", "seg:C", "seg:D", "seg:E"], ["ratioN"],
             "Tedy B : C = D : E; což právě bylo dokázati.",
             "Součiny D a E mají tedy týž poměr jako čísla B a C, což bylo třeba dokázat.")
        ]
    },
    18: {
        "title_cs": "Násobí-li dvě čísla totéž číslo, mají vzniklé součiny týž poměr jako násobící čísla (A·C : B·C = A : B).",
        "title_en": "If two numbers by multiplying any number make certain numbers, the numbers so produced will have the same ratio as the multipliers.",
        "kind": "theorem",
        "neg": ["Číslo C musí být kladné (C ≥ 1)."],
        "deps_exp": ["VII.16", "VII.17"],
        "deps_hid": ["Komutativita násobení"],
        "footnotes": [
            {"step": 0, "source": "Pravostranné násobení poměru", "text": "Důsledek VII.16 (komutativity) a VII.17: (A·C) : (B·C) = (C·A) : (C·B) = A : B."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "D = A·C, E = B·C ⇒ A : B = D : E", [], [],
             "Když dvě čísla nějaké číslo násobíce jiná vytvoří, vzniklá budou míti týž poměr jako násobící.",
             "Násobí-li dvě čísla totéž číslo C, mají vzniklé součiny týž poměr jako původní dvě čísla: (A·C) : (B·C) = A : B."),
            ("setting_out", "Zadání A, B, C a součinů D = A·C, E = B·C", "D = A·C, E = B·C", ["seg:A", "seg:B", "seg:C", "seg:D", "seg:E"], ["multN"],
             "Dvě čísla A, B násobíce číslo C vytvoř D, E; pravím, že A : B = D : E.",
             "Nechť D = A·C a E = B·C; tvrdím, že A : B = D : E."),
            ("proof", "Převod komutativitou (VII.16) na VII.17", "D = C·A, E = C·B ⇒ A : B = D : E", ["seg:A", "seg:B", "seg:C", "seg:D", "seg:E"], ["multN", "ratioN"],
             "Neboť podle VII. XVI. jest A·C = C·A = D a B·C = C·B = E. Tedy číslo C násobíc dvě čísla A, B vytvořilo D, E; pročež podle VII. XVII. platí A : B = D : E.",
             "Podle komutativity násobení (VII.16) je D = C·A a E = C·B. Aplikací VII.17 na číslo C násobící A a B okamžitě plyne A : B = D : E."),
            ("conclusion", "Závěr", "A : B = D : E", ["seg:A", "seg:B", "seg:D", "seg:E"], ["ratioN"],
             "Tedy A : B = D : E; což právě bylo dokázati.",
             "Součiny D a E mají tedy týž poměr jako násobící čísla A a B, což bylo třeba dokázat.")
        ]
    },
    19: {
        "title_cs": "Čtyři čísla jsou úměrná právě tehdy, když součin krajních členů se rovná součinu středních (A : B = C : D ⇔ A·D = B·C).",
        "title_en": "If four numbers be proportional, the number produced from the first and fourth will be equal to the number produced from the second and third; and, if the number produced from the first and fourth be equal to that produced from the second and third, the four numbers will be proportional.",
        "kind": "theorem",
        "neg": ["Platí pro jakákoli čtyři kladná celá čísla A, B, C, D."],
        "deps_exp": ["VII.17", "VII.18", "V.7", "V.9"],
        "deps_hid": ["Jednoznačnost rovnosti poměrů se stejným předchůdcem"],
        "footnotes": [
            {"step": 0, "source": "Křížové pravidlo úměry (obdoba VI.16)", "text": "VII.19 je aritmetická obdoba VI.16 (součin krajních = součin středních). Spojuje teorii poměrů přímo s rovností součinů a·d = b·c."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "A : B = C : D ⇔ A·D = B·C", [], [],
             "Jsou-li čtyři čísla úměrná, číslo ze součinu prvního a čtvrtého bude rovno číslu ze součinu druhého a třetího; a obráceně.",
             "Čtyři čísla jsou úměrná právě tehdy, když součin prvního a čtvrtého se rovná součinu druhého a třetího (A : B = C : D ⇔ A·D = B·C)."),
            ("setting_out", "Zadání A, B, C, D a součinů E = A·D, F = B·C, G = A·C", "Pomocný součin G = A·C", ["seg:A", "seg:B", "seg:C", "seg:D", "seg:E", "seg:F", "seg:G"], ["multN"],
             "Čtyřmi čísly buďtež A, B, C, D a nechť E = A·D, F = B·C; vezměme též G = A·C.",
             "Nechť jsou dána čísla A, B, C, D a součiny E = A·D, F = B·C; přidejme pomocný součin G = A·C."),
            ("proof", "Směr ⇒: z A : B = C : D plyne G : F = G : E ⇒ E = F", "A:B = G:F (VII.18), C:D = G:E (VII.17) ⇒ E = F", ["seg:G", "seg:E", "seg:F", "seg:A", "seg:B", "seg:C", "seg:D"], ["multN", "ratioN"],
             "Ježto A násobíc C, D dalo G, E, tedy C : D = G : E (VII. XVII.). Avšak A : B = C : D, tedy A : B = G : E. Opět A, B násobíce C daly G, F, tedy A : B = G : F (VII. XVIII.). Proto G : E = G : F, a tedy E = F.",
             "Podle VII.17 platí C : D = A·C : A·D = G : E, a podle VII.18 platí A : B = A·C : B·C = G : F. Protože A : B = C : D, dostáváme G : E = G : F, odkud plyne E = F."),
            ("proof", "Směr ⇐: z E = F plyne G : E = G : F ⇒ A : B = C : D", "E = F ⇒ C:D = G:E = G:F = A:B", ["seg:E", "seg:F", "seg:G", "seg:A", "seg:B", "seg:C", "seg:D"], ["multN", "ratioN"],
             "Obráceně nechť E = F. Pak G : E = G : F; avšak G : E = C : D (VII. XVII.) a G : F = A : B (VII. XVIII.), tedy A : B = C : D.",
             "Obráceně, je-li E = F, pak G : E = G : F. Protože G : E = C : D (VII.17) a G : F = A : B (VII.18), plyne odtud A : B = C : D."),
            ("conclusion", "Závěr", "A : B = C : D ⇔ A·D = B·C", ["seg:A", "seg:B", "seg:C", "seg:D"], ["ratioN"],
             "Tedy čtyři čísla jsou úměrná právě tehdy, když součin krajních rovná se součinu středních.",
             "Čtyři čísla jsou tedy úměrná právě tehdy, když A·D = B·C, což bylo třeba dokázat.")
        ]
    },
    20: {
        "title_cs": "Nejmenší čísla z těch, jež mají týž poměr, dělí libovolná jiná čísla v témže poměru stejněkrát (větší větší a menší menší).",
        "title_en": "The least numbers of those which have the same ratio with them measure those which have the same ratio the same number of times, the greater the greater and the less the less.",
        "kind": "theorem",
        "neg": ["CD, EF musí být nejmenší dvojice přirozených čísel s poměrem CD : EF."],
        "deps_exp": ["Def.VII.20", "VII.13", "VII.11"],
        "deps_hid": ["Princip nejmenšího prvku (minimálnost CD, EF)"],
        "footnotes": [
            {"step": 0, "source": "Základní věta o zkráceném zlomku", "text": "VII.20 dokazuje, že je-li zlomek CD/EF v základním tvaru (nejmenší zástupci poměru), pak každý rovný zlomek A/B je jeho celočíselným násobkem: A = k·CD, B = k·EF."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "CD:EF nejmenší a CD:EF = A:B ⇒ CD | A, EF | B (stejný podíl k)", [], [],
             "Nejmenší čísla z těch, která mají týž poměr, měří ostatní týž poměr mající tolikéžkrát, větší většího a menší menšího.",
             "Nejmenší čísla z těch, jež mají týž poměr, dělí libovolná jiná čísla v témže poměru stejněkrát (A = k·CD, B = k·EF)."),
            ("setting_out", "Zadání nejmenších CD, EF a jiné dvojice A, B v témže poměru", "CD : EF = A : B", ["seg:CD", "seg:EF", "seg:A", "seg:B"], ["leastRatio"],
             "Nejmenšími čísly z těch, která mají týž poměr jako A, B, buďtež CD, EF; pravím, že CD měří A tolikrát, kolikrát EF měří B.",
             "Nechť CD, EF jsou nejmenší čísla se stejným poměrem jako A, B; tvrdím, že CD dělí A stejněkrát, jako EF dělí B."),
            ("proof", "Důkaz sporem, že CD není pouhými „díly“ (k/n, k > 1) čísla A", "Kdyby CD = CG+GD = (k/n)A, pak CG:EH = CD:EF < CD, EF (spor)", ["seg:CD", "seg:CG", "seg:GD", "seg:EF", "seg:EH", "seg:HF", "seg:A", "seg:B"], ["leastRatio", "alternandoN"],
             "Neboť CD není díly čísla A: kdyby totiž bylo díly, bylo by též EF týmiž díly čísla B (VII. XIII., Vým. XX.). Rozdělíme-li CD na díly CG, GD čísla A a EF na stejný počet dílů EH, HF čísla B, pak CG : EH = CD : EF (VII. XII.), přičemž CG < CD a EH < EF — spor s tím, že CD, EF jsou nejmenší! Tedy CD je jedním dílem čísla A a EF týmž dílem čísla B.",
             "Podle VII.13 platí CD : A = EF : B. Kdyby CD nebylo jediným dílem (dělitelem) čísla A, bylo by podle VII.4 několika díly CG, GD (k ≥ 2), a EF stejnými díly EH, HF čísla B. Pak ale jednotlivý díl splňuje CG : EH = CD : EF s CG < CD a EH < EF, což je spor s minimálností CD, EF! Proto CD dělí A stejněkrát jako EF dělí B."),
            ("conclusion", "Závěr", "A = k·CD, B = k·EF", ["seg:CD", "seg:EF", "seg:A", "seg:B"], ["leastRatio"],
             "Tedy CD měří A tolikéžkrát, kolikrát EF měří B; což právě bylo dokázati.",
             "Nejmenší čísla CD, EF tedy dělí A, B stejněkrát, což bylo třeba dokázat.")
        ]
    },
    21: {
        "title_cs": "Nesoudělná čísla jsou nejmenší ze všech čísel, která mají týž poměr.",
        "title_en": "Numbers prime to one another are the least of those which have the same ratio with them.",
        "kind": "theorem",
        "neg": ["A a B musí být nesoudělná: NSD(A, B) = 1."],
        "deps_exp": ["Def.VII.12", "VII.20"],
        "deps_hid": ["Každý poměr má své nejmenší přirozené zástupce"],
        "footnotes": [
            {"step": 0, "source": "Nesoudělnost ⇒ základní tvar", "text": "Spolu s VII.22 tvoří ekvivalenci: dvojice (A, B) má základní tvar poměru právě tehdy, když NSD(A, B) = 1."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "NSD(A, B) = 1 ⇒ A, B jsou nejmenší v poměru A : B", [], [],
             "Čísla navzájem kmenná jsou nejmenší z těch, jež mají týž poměr.",
             "Nesoudělná čísla jsou nejmenší ze všech čísel, která mají týž poměr."),
            ("setting_out", "Zadání nesoudělných čísel A, B", "NSD(A, B) = 1", ["seg:A", "seg:B"], ["coprime"],
             "Čísly navzájem kmennými buďtež A, B; pravím, že A, B jsou nejmenší z těch, jež mají týž poměr.",
             "Nechť A a B jsou nesoudělná; tvrdím, že jsou nejmenší v poměru A : B."),
            ("proof", "Důkaz sporem přes VII.20 a společného dělitele E > 1", "C < A, D < B s C:D = A:B ⇒ A = E·C, B = E·D ⇒ E | A, B (spor)", ["seg:C", "seg:D", "seg:E", "seg:A", "seg:B"], ["leastRatio", "coprime"],
             "Neboť nejsou-li nejmenší, budou nějaká menší C, D v témže poměru s A, B. Podle VII. XX. tedy C měří A tolikrát, kolikrát D měří B; nechť tolikrát je číslo E (> 1, neboť C < A). Pak E měří A dle jednotek v C a B dle jednotek v D, takže E > 1 jest společnou měrou čísel A, B — spor s tím, že A, B jsou navzájem kmenná.",
             "Kdyby existovala menší čísla C < A, D < B s poměrem C : D = A : B, zvolme nejmenší takovou dvojici. Podle VII.20 pak C dělí A stejněkrát (řekněme E-krát, kde E ≥ 2) jako D dělí B. Číslo E > 1 by tedy dělilo A i B, což je spor s nesoudělností A a B."),
            ("conclusion", "Závěr", "A, B jsou nejmenší v poměru A : B", ["seg:A", "seg:B"], ["leastRatio"],
             "Tedy A, B jsou nejmenší z těch, jež mají týž poměr; což právě bylo dokázati.",
             "Nesoudělná čísla A, B jsou tedy nejmenší ve svém poměru, což bylo třeba dokázat.")
        ]
    },
    22: {
        "title_cs": "Nejmenší čísla z těch, jež mají týž poměr, jsou navzájem nesoudělná.",
        "title_en": "The least numbers of those which have the same ratio with them are prime to one another.",
        "kind": "theorem",
        "neg": ["Obrácená věta k VII.21."],
        "deps_exp": ["Def.VII.12", "VII.17"],
        "deps_hid": ["Vydělení společným dělitelem zmenší obě čísla při zachování poměru"],
        "footnotes": [
            {"step": 0, "source": "Základní tvar ⇒ nesoudělnost", "text": "Kdyby nejmenší zástupci A, B měli společného dělitele C > 1, vydělením A = C·D, B = C·E bychom dostali menší dvojici D, E s týmž poměrem (VII.17)."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "A, B nejmenší v poměru ⇒ NSD(A, B) = 1", [], [],
             "Nejmenší čísla z těch, jež mají týž poměr, jsou navzájem kmenná.",
             "Nejmenší čísla z těch, která mají týž poměr, jsou nesoudělná."),
            ("setting_out", "Zadání nejmenších čísel A, B v daném poměru", "Cíl: NSD(A, B) = 1", ["seg:A", "seg:B"], ["leastRatio"],
             "Nejmenšími čísly z těch, jež mají týž poměr, buďtež A, B; pravím, že A, B jsou navzájem kmenná.",
             "Nechť A, B jsou nejmenší čísla v daném poměru; tvrdím, že A a B jsou nesoudělná."),
            ("proof", "Důkaz sporem přes společného dělitele C > 1 a podíly D, E", "A = C·D, B = C·E ⇒ D:E = A:B (VII.17), D < A, E < B (spor)", ["seg:C", "seg:D", "seg:E", "seg:A", "seg:B"], ["coprime", "multN"],
             "Neboť nejsou-li navzájem kmenná, bude je měřiti nějaké číslo C > 1. Kolikrát C měří A, tolik jednotek buď v D, a kolikrát C měří B, tolik v E. Pak C·D = A a C·E = B, tedy podle VII. XVII. jest D : E = A : B, ačkoliv D < A a E < B — spor!",
             "Kdyby A a B nebyla nesoudělná, existoval by jejich společný dělitel C > 1, takže A = C·D a B = C·E. Podle VII.17 pak platí D : E = A : B s D < A a E < B, což odporuje předpokladu, že A, B jsou nejmenší."),
            ("conclusion", "Závěr", "NSD(A, B) = 1", ["seg:A", "seg:B"], ["coprime"],
             "Tedy A, B jsou čísla navzájem kmenná; což právě bylo dokázati.",
             "Nejmenší zástupci poměru A, B jsou tedy nesoudělní, což bylo třeba dokázat.")
        ]
    },
    23: {
        "title_cs": "Jsou-li dvě čísla nesoudělná, pak každý dělitel jednoho z nich je nesoudělný s druhým.",
        "title_en": "If two numbers be prime to one another, the number which measures the one of them will be prime to the remaining number.",
        "kind": "theorem",
        "neg": ["NSD(A, B) = 1 a C | A ⇒ NSD(C, B) = 1."],
        "deps_exp": ["Def.VII.12", "Def.VII.14"],
        "deps_hid": ["Tranzitivita dělitelnosti (D | C a C | A ⇒ D | A)"],
        "footnotes": [
            {"step": 0, "source": "Dědičnost nesoudělnosti na dělitele", "text": "Kdyby D > 1 dělilo C i B, pak díky C | A by D dělilo i A a B — spor s NSD(A, B) = 1."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "NSD(A, B) = 1, C | A ⇒ NSD(C, B) = 1", [], [],
             "Jsou-li dvě čísla navzájem kmenná, číslo, jež měří jedno z nich, bude kmenné ke druhému.",
             "Jsou-li dvě čísla nesoudělná, pak libovolný dělitel jednoho z nich je nesoudělný s druhým."),
            ("setting_out", "Zadání nesoudělných A, B a dělitele C | A", "Cíl: NSD(C, B) = 1", ["seg:A", "seg:B", "seg:C"], ["coprime"],
             "Dvěma čísly navzájem kmennými buďtež A, B a nějaké číslo C měř A; pravím, že též C, B jsou navzájem kmenná.",
             "Nechť A a B jsou nesoudělná a C dělí A; tvrdím, že C a B jsou nesoudělná."),
            ("proof", "Důkaz sporem přes společného dělitele D > 1", "D | C, D | B a C | A ⇒ D | A, D | B (spor)", ["seg:D", "seg:C", "seg:A", "seg:B"], ["coprime", "divides"],
             "Neboť nejsou-li C, B navzájem kmenná, bude je měřiti nějaké číslo D > 1. Ježto D měří C a C měří A, tedy D měří též A; měří však též B — tedy D jest společnou měrou čísel A, B, spor!",
             "Kdyby C a B měla společného dělitele D > 1, pak z toho, že D dělí C a C dělí A, plyne, že D dělí A; číslo D > 1 by tedy dělilo A i B, což je spor s NSD(A, B) = 1."),
            ("conclusion", "Závěr", "NSD(C, B) = 1", ["seg:C", "seg:B"], ["coprime"],
             "Tedy C, B jsou navzájem kmenná; což právě bylo dokázati.",
             "Dělitel C a číslo B jsou tedy nesoudělná, což bylo třeba dokázat.")
        ]
    },
    24: {
        "title_cs": "Jsou-li dvě čísla obě nesoudělná s třetím číslem, pak i jejich součin je nesoudělný s tímto třetím číslem.",
        "title_en": "If two numbers be prime to any number, their product also will be prime to the same.",
        "kind": "theorem",
        "neg": ["NSD(A, C) = 1 a NSD(B, C) = 1 ⇒ NSD(A·B, C) = 1."],
        "deps_exp": ["VII.19", "VII.20", "VII.21", "VII.23"],
        "deps_hid": ["Součin zachovává nesoudělnost"],
        "footnotes": [
            {"step": 0, "source": "Multiplikativnost nesoudělnosti", "text": "VII.24 je klíčový krok směrem k Eukleidovu lemmatu (VII.30): z NSD(A, C) = 1 a NSD(B, C) = 1 plyne NSD(A·B, C) = 1."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "NSD(A, C) = 1, NSD(B, C) = 1 ⇒ NSD(A·B, C) = 1", [], [],
             "Jsou-li dvě čísla k nějakému číslu kmenná, také jejich součin k němu bude kmenný.",
             "Jsou-li dvě čísla obě nesoudělná s třetím číslem, je i jejich součin nesoudělný s tímto třetím číslem."),
            ("setting_out", "Zadání A, B nesoudělných s C a součinu D = A·B", "Cíl: NSD(D, C) = 1", ["seg:A", "seg:B", "seg:C", "seg:D"], ["coprime", "multN"],
             "Dvě čísla A, B buďtež k nějakému číslu C kmenná a A·B = D; pravím, že C, D jsou navzájem kmenná.",
             "Nechť A i B jsou nesoudělná s C a nechť D = A·B; tvrdím, že C a D jsou nesoudělná."),
            ("proof", "Důkaz sporem: společný dělitel E | C, E | D ⇒ E | B", "D = E·F = A·B ⇒ E:A = B:F; NSD(E,A)=1 ⇒ E | B ⇒ E | B, C (spor)", ["seg:E", "seg:F", "seg:A", "seg:B", "seg:C", "seg:D"], ["coprime", "leastRatio", "multN"],
             "Neboť nejsou-li C, D navzájem kmenná, měř je nějaké číslo E > 1. Ježto C, A jsou kmenná a E měří C, tedy E, A jsou kmenná (VII. XXIII.). Nechť E měří D dle jednotek v F, tedy E·F = D = A·B, odkud podle VII. XIX. platí E : A = B : F. Avšak E, A jsou kmenná, tedy nejmenší (VII. XXI.), takže podle VII. XX. E měří B. Ale E měří též C — spor s tím, že B, C jsou kmenná!",
             "Kdyby C a D měla společného dělitele E > 1, zapišme D = E·F. Protože E dělí C a NSD(A, C) = 1, jsou podle VII.23 nesoudělná i E a A. Z rovnosti E·F = A·B plyne podle VII.19 úměra E : A = B : F; jelikož E, A jsou nesoudělná, jsou podle VII.21 nejmenší v poměru, takže podle VII.20 musí E dělit B. Číslo E > 1 by tedy dělilo B i C, což je spor!"),
            ("conclusion", "Závěr", "NSD(A·B, C) = 1", ["seg:C", "seg:D"], ["coprime"],
             "Tedy C, D jsou navzájem kmenná; což právě bylo dokázati.",
             "Součin D = A·B je tedy nesoudělný s C, což bylo třeba dokázat.")
        ]
    },
    25: {
        "title_cs": "Jsou-li dvě čísla nesoudělná, pak čtverec jednoho z nich je nesoudělný s druhým.",
        "title_en": "If two numbers be prime to one another, the product of one of them into itself will be prime to the remaining one.",
        "kind": "theorem",
        "neg": ["Speciální případ VII.24 pro B = A: NSD(A, B) = 1 ⇒ NSD(A², B) = 1."],
        "deps_exp": ["VII.24"],
        "deps_hid": ["Zavedení pomocné kopie C = A"],
        "footnotes": [
            {"step": 0, "source": "Mocnina a nesoudělnost", "text": "Okamžitý důsledek VII.24 položením C = A: NSD(A, B) = 1 ⇒ NSD(A², B) = 1."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "NSD(A, B) = 1 ⇒ NSD(A², B) = 1", [], [],
             "Jsou-li dvě čísla navzájem kmenná, součin jednoho se sebou samým bude kmenný k druhému.",
             "Jsou-li dvě čísla nesoudělná, pak druhá mocnina jednoho z nich je nesoudělná s druhým."),
            ("setting_out", "Zadání nesoudělných A, B a čtverce D = A²", "D = A·A", ["seg:A", "seg:B", "seg:D"], ["coprime", "multN"],
             "Dvěma čísly navzájem kmennými buďtež A, B a A·A = D; pravím, že B, D jsou navzájem kmenná.",
             "Nechť A a B jsou nesoudělná a D = A²; tvrdím, že D a B jsou nesoudělná."),
            ("proof", "Položení C = A a aplikace VII.24", "NSD(A,B)=1, NSD(C,B)=1 ⇒ NSD(A·C, B) = 1", ["seg:A", "seg:C", "seg:B", "seg:D"], ["coprime"],
             "Vezměme C = A. Pak A i C jsou kmenná k B, takže podle VII. XXIV. jejich součin A·C = D jest kmenný k B.",
             "Položme C = A. Protože jak A, tak C jsou nesoudělná s B, je podle VII.24 nesoudělný s B i jejich součin D = A·C = A²."),
            ("conclusion", "Závěr", "NSD(A², B) = 1", ["seg:B", "seg:D"], ["coprime"],
             "Tedy B, D jsou navzájem kmenná; což právě bylo dokázati.",
             "Čtverec A² je tedy nesoudělný s B, což bylo třeba dokázat.")
        ]
    },
    26: {
        "title_cs": "Jsou-li dvě čísla každé s každým nesoudělná se dvěma jinými čísly, pak i jejich součiny jsou navzájem nesoudělné.",
        "title_en": "If two numbers be prime to two numbers, both to each, their products also will be prime to one another.",
        "kind": "theorem",
        "neg": ["Všechny 4 dvojice (A,C), (A,D), (B,C), (B,D) musí být nesoudělné."],
        "deps_exp": ["VII.24"],
        "deps_hid": ["Dvojnásobné použití VII.24"],
        "footnotes": [
            {"step": 0, "source": "Nesoudělnost součinů", "text": "Z NSD(A, C)=NSD(A, D)=NSD(B, C)=NSD(B, D)=1 plyne nejprve NSD(A·B, C)=NSD(A·B, D)=1 a pak NSD(A·B, C·D)=1."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "A, B nesoudělná s C, D ⇒ NSD(A·B, C·D) = 1", [], [],
             "Jsou-li dvě čísla ke dvěma číslům obě ke každému kmenná, také jejich součiny budou navzájem kmenné.",
             "Jsou-li dvě čísla A, B obě nesoudělná s oběma čísly C, D, jsou nesoudělné i jejich součiny A·B a C·D."),
            ("setting_out", "Zadání A, B a C, D a součinů E = A·B, F = C·D", "E = A·B, F = C·D", ["seg:A", "seg:B", "seg:C", "seg:D", "seg:E", "seg:F"], ["coprime", "multN"],
             "Dvě čísla A, B buďtež kmenná ke dvěma C, D a nechť E = A·B, F = C·D; pravím, že E, F jsou navzájem kmenná.",
             "Nechť každé z A, B je nesoudělné s každým z C, D a nechť E = A·B, F = C·D; tvrdím, že NSD(E, F) = 1."),
            ("proof", "Dvojí použití VII.24", "NSD(E, C) = 1 a NSD(E, D) = 1 ⇒ NSD(E, C·D) = 1", ["seg:E", "seg:F", "seg:C", "seg:D"], ["coprime"],
             "Neboť ježto A, B jsou kmenná k C, jest i E = A·B kmenné k C (VII. XXIV.). Z téže příčiny jest E kmenné k D. Tedy C, D jsou obě kmenná k E, pročež podle VII. XXIV. i jejich součin F = C·D jest kmenný k E.",
             "Podle VII.24 je E = A·B nesoudělné s C a stejně tak E = A·B je nesoudělné s D. Opětovným použitím VII.24 na C a D vůči E plyne, že i F = C·D je nesoudělné s E."),
            ("conclusion", "Závěr", "NSD(A·B, C·D) = 1", ["seg:E", "seg:F"], ["coprime"],
             "Tedy E, F jsou navzájem kmenná; což právě bylo dokázati.",
             "Součiny E = A·B a F = C·D jsou tedy nesoudělné, což bylo třeba dokázat.")
        ]
    },
    27: {
        "title_cs": "Jsou-li dvě čísla nesoudělná, pak i jejich libovolné mocniny (čtverce, krychle, …) jsou navzájem nesoudělné.",
        "title_en": "If two numbers be prime to one another, and each by multiplying itself make a certain number, the products will be prime to one another; and, if the original numbers by multiplying the products make certain numbers, the latter will also be prime to one another (and this is always the case with the extremes).",
        "kind": "theorem",
        "neg": ["NSD(A, B) = 1 ⇒ NSD(A², B²) = 1, NSD(A³, B³) = 1, obecně NSD(Aⁿ, Bᵐ) = 1."],
        "deps_exp": ["VII.25", "VII.26"],
        "deps_hid": ["Induktivní krok pro libovolnou mocninu"],
        "footnotes": [
            {"step": 0, "source": "Nesoudělnost mocnin", "text": "VII.27 ukazuje, že NSD(a, b) = 1 implikuje NSD(aⁿ, bⁿ) = 1 — klíčová věta pro důkazy iracionality odmocnin v Knize X!"}
        ],
        "steps": [
            ("enunciation", "Znění věty", "NSD(A, B) = 1 ⇒ NSD(A², B²) = 1 a NSD(A³, B³) = 1", [], [],
             "Jsou-li dvě čísla navzájem kmenná a každé se sebou samým násobíc nějaké vytvoří, vzniklá budou navzájem kmenná; a rovněž jejich další mocniny.",
             "Jsou-li dvě čísla nesoudělná, jsou nesoudělné i jejich druhé mocniny, třetí mocniny i jakékoli vyšší mocniny."),
            ("setting_out", "Zadání nesoudělných A, B, čtverců C = A², E = B² a krychlí D = A³, F = B³", "C = A², D = A³, E = B², F = B³", ["seg:A", "seg:B", "seg:C", "seg:D", "seg:E", "seg:F"], ["coprime", "multN"],
             "Dvěma čísly navzájem kmennými buďtež A, B; nechť C = A·A, D = A·C, E = B·B, F = B·E; pravím, že C, E i D, F jsou navzájem kmenná.",
             "Nechť NSD(A, B) = 1 a C = A², D = A³, E = B², F = B³; tvrdím, že C, E i D, F jsou nesoudělná."),
            ("proof", "Aplikace VII.25 a VII.26 na čtverce a krychle", "NSD(C,B)=1, NSD(A,E)=1 ⇒ NSD(C,E)=1 ⇒ NSD(D,F)=1", ["seg:C", "seg:E", "seg:D", "seg:F", "seg:A", "seg:B"], ["coprime"],
             "Neboť ježto A, B jsou kmenná a C = A², jest C kmenné k B (VII. XXV.). Proto A, C jsou kmenná k B; a stejně B, E jsou kmenná k A. Z toho podle VII. XXVI. plyne, že C, E jsou kmenná, a opět podle VII. XXVI. pro dvojice (A, C) a (B, E) jsou kmenné i jejich součiny D = A·C a F = B·E.",
             "Podle VII.25 je C = A² nesoudělné s B a E = B² nesoudělné s A; opět podle VII.25 je C nesoudělné s E = B². Tím je každé z dvojice (A, C) nesoudělné s každým z (B, E), takže podle VII.26 jsou nesoudělné i součiny D = A·C = A³ a F = B·E = B³ (a indukčně jakékoli mocniny)."),
            ("conclusion", "Závěr", "NSD(A², B²) = 1 a NSD(A³, B³) = 1", ["seg:C", "seg:E", "seg:D", "seg:F"], ["coprime"],
             "Tedy C, E i D, F jsou navzájem kmenná; což právě bylo dokázati.",
             "Čtverce C, E i krychle D, F jsou tedy navzájem nesoudělné, což bylo třeba dokázat.")
        ]
    },
    28: {
        "title_cs": "Jsou-li dvě čísla nesoudělná, je i jejich součet nesoudělný s každým z nich; a obráceně.",
        "title_en": "If two numbers be prime to one another, the sum will also be prime to each of them; and, if the sum of two numbers be prime to any one of them, the original numbers will also be prime to one another.",
        "kind": "theorem",
        "neg": ["Platí pro libovolná dvě kladná celá čísla AB, BC."],
        "deps_exp": ["Def.VII.12", "Def.VII.14"],
        "deps_hid": ["Dělitel součtu a jednoho sčítance dělí i druhý sčítanec"],
        "footnotes": [
            {"step": 0, "source": "Ekvivalence NSD(a, b) = 1 ⇔ NSD(a + b, a) = 1", "text": "Elementární, ale mimořádně užitečné kritérium nesoudělnosti součtu (ekvivalentní jednomu kroku Eukleidova algoritmu)."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "NSD(AB, BC) = 1 ⇔ NSD(AC, AB) = 1 (a NSD(AC, BC) = 1)", [], [],
             "Jsou-li dvě čísla navzájem kmenná, také jejich součet ke každému z nich bude kmenný; a obráceně.",
             "Jsou-li dvě čísla nesoudělná, je i jejich součet nesoudělný s každým z nich; a obráceně, je-li součet nesoudělný s jedním ze sčítanců, jsou původní čísla nesoudělná."),
            ("setting_out", "Zadání dvou čísel AB, BC a jejich součtu AC = AB + BC", "AC = AB + BC", ["seg:AB", "seg:BC", "seg:AC"], ["coprime"],
             "Dvěma čísly buďtež AB, BC a jejich součtem AC; zkoumejme kmennost AB, BC a AC.",
             "Nechť jsou dána dvě čísla AB, BC a jejich součet AC = AB + BC."),
            ("proof", "Směr ⇒: kdyby D > 1 dělilo AC a AB, pak D | BC (spor)", "D | AC, D | AB ⇒ D | (AC − AB) = BC", ["seg:D", "seg:AC", "seg:AB", "seg:BC"], ["coprime", "divides"],
             "Nechť AB, BC jsou navzájem kmenná. Kdyby AC, AB nebyla kmenná, měřilo by je nějaké číslo D > 1. Pak D měří celé AC i část AB, tedy měří i zbytek BC — spor s tím, že AB, BC jsou kmenná! Stejně pro AC a BC.",
             "Předpokládejme NSD(AB, BC) = 1. Kdyby AC a AB měla společného dělitele D > 1, pak D dělí i rozdíl BC = AC − AB, takže D > 1 dělí AB i BC — spor! Obdobně pro AC a BC."),
            ("proof", "Směr ⇐: kdyby E > 1 dělilo AB a BC, pak E | AC (spor)", "E | AB, E | BC ⇒ E | (AB + BC) = AC", ["seg:E", "seg:AB", "seg:BC", "seg:AC"], ["coprime", "divides"],
             "Obráceně nechť AC, AB jsou navzájem kmenná. Kdyby AB, BC měřilo nějaké číslo E > 1, měřilo by E též jejich součet AC, tedy i AC a AB — spor!",
             "Obráceně, je-li NSD(AC, AB) = 1, pak případný společný dělitel E > 1 čísel AB a BC by dělil i součet AC = AB + BC, což by bylo ve sporu s NSD(AC, AB) = 1."),
            ("conclusion", "Závěr", "NSD(AB, BC) = 1 ⇔ NSD(AC, AB) = 1", ["seg:AB", "seg:BC", "seg:AC"], ["coprime"],
             "Tedy součet dvou čísel je kmenný k oběma právě tehdy, když obě čísla jsou navzájem kmenná.",
             "Součet dvou čísel je tedy nesoudělný s každým z nich právě tehdy, jsou-li původní čísla nesoudělná.")
        ]
    },
    29: {
        "title_cs": "Každé prvočíslo je nesoudělné s každým číslem, které nedělí.",
        "title_en": "Any prime number is prime to any number which it does not measure.",
        "kind": "theorem",
        "neg": ["A musí být prvočíslo a A ∤ B."],
        "deps_exp": ["Def.VII.11", "Def.VII.12"],
        "deps_hid": ["Jediným vlastním dělitelem prvočísla A je jednotka"],
        "footnotes": [
            {"step": 0, "source": "Základní vlastnost prvočísel", "text": "Pro prvočíslo p a libovolné n platí alternativa: buď p | n, nebo NSD(p, n) = 1."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "A prvočíslo, A ∤ B ⇒ NSD(A, B) = 1", [], [],
             "Každé číslo kmenné ke každému číslu, jehož neměří, jest kmenné.",
             "Každé prvočíslo je nesoudělné s každým číslem, které nedělí beze zbytku."),
            ("setting_out", "Zadání prvočísla A a čísla B (A ∤ B)", "A je prvočíslo, A ∤ B", ["seg:A", "seg:B"], ["primeDef"],
             "Kmenným číslem buď A a neměř čísla B; pravím, že A, B jsou navzájem kmenná.",
             "Nechť A je prvočíslo a A nedělí B; tvrdím, že A a B jsou nesoudělná."),
            ("proof", "Důkaz sporem přes společného dělitele C > 1", "C | A, C | B ⇒ C = A (neboť A je prvočíslo) ⇒ A | B (spor)", ["seg:C", "seg:A", "seg:B"], ["primeDef", "coprime"],
             "Neboť nejsou-li A, B navzájem kmenná, bude je měřiti nějaké číslo C > 1. Ježto C měří prvočíslo A a A neměří B, nemůže býti C = A; tedy C < A měří prvočíslo A, což odporuje definici prvočísla!",
             "Kdyby A a B měla společného dělitele C > 1, pak C dělí prvočíslo A. Protože jedinými děliteli prvočísla A jsou 1 a A, muselo by být C = A; pak by ale A dělilo B, což je spor s předpokladem A ∤ B."),
            ("conclusion", "Závěr", "NSD(A, B) = 1", ["seg:A", "seg:B"], ["coprime"],
             "Tedy A, B jsou navzájem kmenná; což právě bylo dokázati.",
             "Prvočíslo A a číslo B jsou tedy nesoudělná, což bylo třeba dokázat.")
        ]
    },
    30: {
        "title_cs": "Eukleidovo lemma: dělí-li prvočíslo součin dvou čísel, pak dělí alespoň jedno z nich.",
        "title_en": "If two numbers by multiplying one another make some number, and any prime number measure the product, it will also measure one of the original numbers.",
        "kind": "theorem",
        "neg": ["C musí být prvočíslo! Pro složené C věta neplatí (např. 6 | 4·3 = 12, ale 6 ∤ 4 a 6 ∤ 3)."],
        "deps_exp": ["VII.19", "VII.20", "VII.21", "VII.29"],
        "deps_hid": ["Jednoznačnost prvočíselného rozkladu (klíčový pilíř)"],
        "footnotes": [
            {"step": 0, "source": "Slavné Eukleidovo lemma (pilíř Základní věty aritmetiky)", "text": "VII.30 je nejslavnější věta Knihy VII: p | a·b ⇒ p | a nebo p | b. Bez ní nelze dokázat jednoznačnost rozkladu přirozeného čísla na prvočísla (IX.14)."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "C prvočíslo, C | A·B ⇒ C | A nebo C | B", [], [],
             "Když dvě čísla vespolek se násobíce nějaké číslo vytvoří a nějaké číslo kmenné vzniklé měří, také jedno z počátečních bude měřiti.",
             "Dělí-li prvočíslo součin dvou čísel, pak dělí alespoň jedno z těchto dvou čísel."),
            ("setting_out", "Zadání čísel A, B, součinu D = A·B a prvočísla C | D", "C prvočíslo, C | D = A·B", ["seg:A", "seg:B", "seg:D", "seg:C"], ["euclidLemma"],
             "Dvě čísla A, B vespolek se násobíce vytvoř D a nějaké číslo kmenné C měř D; pravím, že C měří jedno z čísel A, B.",
             "Nechť D = A·B a prvočíslo C dělí D; tvrdím, že C dělí A nebo C dělí B."),
            ("proof", "Předpoklad C ∤ A ⇒ NSD(C, A) = 1 (VII.29) a přepis přes VII.19", "D = C·E = A·B ⇒ C : A = B : E", ["seg:C", "seg:A", "seg:B", "seg:D", "seg:E"], ["primeDef", "multN", "ratioN"],
             "Neboť neměř C čísla A; ježto C jest kmenné, tedy C, A jsou navzájem kmenná (VII. XXIX.). Kolikrát pak C měří D, tolik jednotek buď v E; tedy C·E = D = A·B, odkud podle VII. XIX. platí C : A = B : E.",
             "Předpokládejme, že C nedělí A. Protože C je prvočíslo, jsou podle VII.29 čísla C a A nesoudělná. Nechť D = C·E; z rovnosti C·E = A·B pak podle VII.19 plyne úměra C : A = B : E."),
            ("proof", "Nejmenší zástupci (VII.21) a dělitelnost (VII.20) ⇒ C | B", "C, A nejmenší v poměru ⇒ C | B", ["seg:C", "seg:A", "seg:B", "seg:E"], ["leastRatio", "euclidLemma"],
             "Avšak C, A jsou kmenná, tedy nejmenší z těch, jež mají týž poměr (VII. XXI.), a nejmenší měří ostatní týž poměr mající (VII. XX.); tedy C měří B.",
             "Jelikož jsou C a A nesoudělná, tvoří podle VII.21 nejmenší dvojici ve svém poměru. Podle VII.20 tedy C musí dělit B (stejněkrát, jako A dělí E)."),
            ("conclusion", "Závěr", "C | A nebo C | B", ["seg:C", "seg:A", "seg:B"], ["euclidLemma"],
             "Tedy kmenné číslo C měří jedno z čísel A, B; což právě bylo dokázati.",
             "Prvočíslo C tedy nutně dělí A nebo B, což bylo třeba dokázat.")
        ]
    },
})

PROPS.update({
    31: {
        "title_cs": "Každé složené číslo je dělitelné nějakým prvočíslem.",
        "title_en": "Any composite number is measured by some prime number.",
        "kind": "theorem",
        "neg": ["A musí být složené číslo (A ≥ 4); důkaz používá metodu nekonečného sestupu."],
        "deps_exp": ["Def.VII.11", "Def.VII.13"],
        "deps_hid": ["Princip dobrého uspořádání přirozených čísel (neexistence nekonečné klesající posloupnosti)"],
        "footnotes": [
            {"step": 0, "source": "Metoda nekonečného sestupu", "text": "VII.31 je jeden z nejstarších dochovaných důkazů metodou nekonečného sestupu (Fermat ji o dva tisíce let později proslavil v teorii čísel)."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "A složené ⇒ ∃ prvočíslo p : p | A", [], [],
             "Každé číslo složené měří se nějakým číslem kmenným.",
             "Každé složené číslo je dělitelné alespoň jedním prvočíslem."),
            ("setting_out", "Zadání složeného čísla A", "A je složené (∃ B < A : B | A)", ["seg:A"], ["primeDef"],
             "Složeným číslem buď A; pravím, že A měří se nějakým číslem kmenným.",
             "Nechť A je složené číslo; tvrdím, že existuje prvočíslo, které A dělí."),
            ("proof", "Sestupná řada dělitelů A > B > C > … končí prvočíslem", "B | A; není-li B prvočíslo, ∃ C < B : C | B | A ⇒ nekonečný sestup nemožný", ["seg:A", "seg:B", "seg:C"], ["primeDef", "divides"],
             "Neboť ježto A jest složené, měří je nějaké číslo B (< A). Jestliže B jest kmenné, stalo se, co se požadovalo. Pakli jest složené, měří je nějaké číslo C (< B), jež tedy měří též A. Není-li ani C kmenné, najdeme další menší dělitele — a kdyby to tak pokračovalo donekonečna, vznikla by nekonečná řada stále menších čísel měřících A, což je u přirozených čísel nemožné! Musí se tedy narazit na nějaké kmenné číslo, které měří A.",
             "Protože A je složené, má vlastního dělitele B < A. Je-li B prvočíslo, důkaz je hotov. Není-li, má B vlastního dělitele C < B, a tranzitivitou C dělí A. Pokračováním bychom získali klesající řadu přirozených čísel A > B > C > …, která se u přirozených čísel nemůže táhnout donekonečna; proces tedy musí skončit prvočíslem, které dělí A."),
            ("conclusion", "Závěr", "∃ prvočíslo dělící A", ["seg:A", "seg:C"], ["primeDef"],
             "Tedy každé složené číslo měří se nějakým číslem kmenným; což právě bylo dokázati.",
             "Každé složené číslo je tedy dělitelné nějakým prvočíslem, což bylo třeba dokázat.")
        ]
    },
    32: {
        "title_cs": "Každé číslo je buď prvočíslo, nebo je dělitelné nějakým prvočíslem.",
        "title_en": "Any number either is prime or is measured by some prime number.",
        "kind": "theorem",
        "neg": ["Platí pro každé přirozené číslo A ≥ 2."],
        "deps_exp": ["Def.VII.11", "Def.VII.13", "VII.31"],
        "deps_hid": ["Každé číslo n ≥ 2 je buď prvočíslo, nebo složené"],
        "footnotes": [
            {"step": 0, "source": "Existence prvočíselného dělitele", "text": "Bezprostřední důsledek VII.31: v Knize IX.20 slouží přímo k důkazu, že prvočísel je nekonečně mnoho!"}
        ],
        "steps": [
            ("enunciation", "Znění věty", "∀ A ≥ 2: A je prvočíslo ∨ (∃ p prvočíslo : p | A)", [], [],
             "Každé číslo jest buďto kmenné, buďto měří se nějakým číslem kmenným.",
             "Každé přirozené číslo (≥ 2) je buď prvočíslo, nebo je dělitelné nějakým prvočíslem."),
            ("setting_out", "Zadání libovolného čísla A", "Rozdělení na dva případy", ["seg:A"], ["primeDef"],
             "Číslem buď A; pravím, že A jest buďto kmenné, buďto měří se nějakým číslem kmenným.",
             "Nechť A je libovolné přirozené číslo; tvrdím, že je buď prvočíslo, nebo má prvočíselného dělitele."),
            ("proof", "Dichotomie: buď prvočíslo, nebo složené (pak VII.31)", "A složené ⇒ podle VII.31 ∃ prvočíslo dělící A", ["seg:A"], ["primeDef"],
             "Jestliže zajisté A jest kmenné, stalo se, co bylo uloženo. Pakli jest složené, měří se podle VII. XXXI. nějakým číslem kmenným.",
             "Je-li A prvočíslo, tvrzení platí přímo. Není-li prvočíslo, je složené a podle VII.31 je dělitelné nějakým prvočíslem."),
            ("conclusion", "Závěr", "A je prvočíslo nebo má prvočíselného dělitele", ["seg:A"], ["primeDef"],
             "Tedy každé číslo jest buďto kmenné, buďto měří se nějakým kmenným.",
             "Každé číslo je tedy buď prvočíslo, nebo je dělitelné nějakým prvočíslem, což bylo třeba dokázat.")
        ]
    },
    33: {
        "title_cs": "K libovolnému počtu daných čísel nalézti nejmenší čísla z těch, která s nimi mají týž poměr.",
        "title_en": "Given as many numbers as we please, to find the least of those which have the same ratio with them.",
        "kind": "construction",
        "neg": ["Výsledná trojice E, F, G má NSD(E, F, G) = 1 (zkrácený poměr A : B : C)."],
        "deps_exp": ["VII.3", "VII.17", "VII.21"],
        "deps_hid": ["Zkrácení poměru vydělením NSD"],
        "footnotes": [
            {"step": 0, "source": "Krácení poměru více čísel na základní tvar", "text": "Pro trojici (A, B, C) stačí najít D = NSD(A, B, C) (VII.3) a vydělit: E = A/D, F = B/D, G = C/D."}
        ],
        "steps": [
            ("enunciation", "Znění úlohy", "Najít nejmenší E : F : G = A : B : C", [], [],
             "Je-li dáno kolikoliv čísel, najdi nejmenší z těch, která s nimi mají týž poměr.",
             "K daným číslům určeme nejmenší přirozená čísla, která mají týž poměr jako daná čísla."),
            ("setting_out", "Zadání čísel A, B, C", "Jsou-li nesoudělná, jsou už nejmenší; jinak hledejme D = NSD", ["seg:A", "seg:B", "seg:C"], ["leastRatio"],
             "Danými čísly buďtež A, B, C; má se nalézti nejmenší z těch, jež mají s A, B, C týž poměr. Jsou-li A, B, C navzájem kmenná, jsou již sama nejmenší.",
             "Jsou dána čísla A, B, C. Jestliže mají NSD(A, B, C) = 1, jsou již sama nejmenšími zástupci svého poměru."),
            ("construction", "Výpočet D = NSD(A, B, C) (VII.3) a podílů E = A/D, F = B/D, G = C/D", "A = D·E, B = D·F, C = D·G", ["seg:D", "seg:E", "seg:F", "seg:G", "seg:A", "seg:B", "seg:C"], ["euclidAlg", "leastRatio"],
             "Pakli nejsou kmenná, vezměme jejich největší společnou míru D (VII. III.), a kolikrát D měří A, B, C, tolik jednotek buď v E, F, G. Pak E : F : G = A : B : C (VII. XVII.).",
             "Mají-li společného dělitele > 1, najděme D = NSD(A, B, C) (VII.3) a určeme podíly E = A/D, F = B/D, G = C/D. Podle VII.17 mají E, F, G týž poměr jako A, B, C."),
            ("proof", "Důkaz minimálnosti E, F, G (sporem přes H, K, L a větší společný dělitel M > D)", "H < E ⇒ ∃ M = D·N > D dělící A, B, C (spor s D = NSD)", ["seg:H", "seg:K", "seg:L", "seg:M", "seg:D", "seg:E", "seg:F", "seg:G"], ["leastRatio", "euclidAlg"],
             "Pravím, že E, F, G jsou nejmenší. Kdyby totiž existovala menší H, K, L v témže poměru, pak H dělí A stejněkrát jako K dělí B a L dělí C (nechť M-krát). Pak M > D, neboť H < E a H·M = A = D·E — tedy M > D by bylo společnou měrou čísel A, B, C, spor s maximálností D!",
             "Kdyby existovala menší čísla H, K, L s poměrem A : B : C, existoval by společný násobitel M takový, že A = M·H, B = M·K, C = M·L. Protože H < E a M·H = D·E, muselo by být M > D, takže M by byl větší společný dělitel čísel A, B, C než D = NSD(A, B, C) — spor!"),
            ("conclusion", "Závěr", "E, F, G jsou nejmenší v poměru A : B : C", ["seg:E", "seg:F", "seg:G"], ["leastRatio"],
             "Tedy E, F, G jsou nejmenší čísla v poměru A, B, C; což právě bylo provésti.",
             "Podíly E = A/D, F = B/D, G = C/D jsou tedy nejmenší čísla v témže poměru jako A, B, C.")
        ]
    },
    34: {
        "title_cs": "K dvěma daným číslům nalézti jejich nejmenší společný násobek (NSN).",
        "title_en": "Given two numbers, to find the least number which they measure.",
        "kind": "construction",
        "neg": ["Platí klíčový vztah NSN(A, B) · NSD(A, B) = A · B."],
        "deps_exp": ["VII.19", "VII.20", "VII.21", "VII.33"],
        "deps_hid": ["Rozlišení případu NSD(A, B) = 1 vs. NSD(A, B) > 1"],
        "footnotes": [
            {"step": 0, "source": "Algoritmus pro NSN(a, b) = a·b / NSD(a, b)", "text": "VII.34 konstruuje nejmenší společný násobek dvou čísel: pro nesoudělná je NSN = A·B, pro soudělná zkrátí poměr A:B na nejmenší E:F (VII.33) a vezme NSN = A·F = B·E."}
        ],
        "steps": [
            ("enunciation", "Znění úlohy", "Najít NSN(A, B)", [], [],
             "Jsou-li dána dvě čísla, najdi nejmenší číslo, jehož jsou měrami.",
             "K dvěma daným číslům určeme jejich nejmenší společný násobek (NSN)."),
            ("setting_out", "Zadání dvou čísel A, B", "Dva případy: nesoudělná vs. soudělná", ["seg:A", "seg:B"], ["lcmAlg"],
             "Danými dvěma čísly buďtež A, B; má se tedy nalézti nejmenší číslo, jehož jsou měrami.",
             "Jsou dána dvě čísla A, B; máme sestrojit (určit) jejich nejmenší společný násobek."),
            ("construction", "Případ 1 (NSD = 1 ⇒ C = A·B) a Případ 2 (soudělná ⇒ zkrácený poměr E : F, G = A·F = B·E)", "NSD=1 ⇒ C=A·B; NSD>1 ⇒ E:F = A:B nejmenší, G = A·F = B·E", ["seg:A", "seg:B", "seg:C", "seg:E", "seg:F", "seg:G"], ["lcmAlg", "leastRatio", "multN"],
             "Jsou-li A, B navzájem kmenná, vezměme C = A·B; pak A i B měří C. Pakli A, B nejsou kmenná, najděme nejmenší čísla E, F v témže poměru (VII. XXXIII.); podle VII. XIX. platí A·F = B·E = G, takže A i B měří G.",
             "Jsou-li A a B nesoudělná, položme C = A·B. Jsou-li soudělná, najděme nejmenší čísla E, F v témže poměru (VII.33) a položme G = A·F = B·E (rovnost plyne z VII.19). V obou případech je zkonstruované číslo společným násobkem A i B."),
            ("proof", "Důkaz minimálnosti (sporem přes menší násobek D < C resp. H < G)", "H = A·K = B·L < G ⇒ A:B = L:K ⇒ E:F = L:K ⇒ F | K ⇒ G | H (spor s H < G)", ["seg:D", "seg:H", "seg:C", "seg:G", "seg:E", "seg:F"], ["lcmAlg", "leastRatio"],
             "Kdyby existovalo menší číslo H < G, jež měří A i B, pak H = A·K = B·L, tedy A : B = L : K (VII. XIX.), odkud E : F = L : K. Protože E, F jsou nejmenší, měří F číslo K (VII. XX.), a tedy G = A·F měří H = A·K — větší menšího, což je spor! Totéž platí pro C = A·B v nesoudělném případě.",
             "Kdyby existoval menší společný násobek H < G, zapišme H = A·K = B·L; podle VII.19 pak E : F = A : B = L : K. Protože E, F jsou nejmenší, musí podle VII.20 dělit F číslo K (F ≤ K), odkud G = A·F ≤ A·K = H — spor! Stejný argument platí pro C = A·B u nesoudělných čísel."),
            ("conclusion", "Závěr", "C (resp. G) = NSN(A, B)", ["seg:C", "seg:G", "seg:A", "seg:B"], ["lcmAlg"],
             "Tedy C (resp. G) jest nejmenší číslo, jehož A, B jsou měrami; což právě bylo provésti.",
             "Číslo A·B (pro nesoudělná), resp. A·F = B·E (pro soudělná), je tedy nejmenším společným násobkem A a B.")
        ]
    },
    35: {
        "title_cs": "Dělí-li dvě čísla nějaké číslo, pak toto číslo dělí i jejich nejmenší společný násobek.",
        "title_en": "If two numbers measure any number, the least number measured by them will also measure the same.",
        "kind": "theorem",
        "neg": ["Dělení se zbytkem: kdyby CD ∤ E, zbytek DF < CD by byl menším společným násobkem A, B (spor)."],
        "deps_exp": ["VII.34"],
        "deps_hid": ["Dělení se zbytkem (E = q·CD + DF, 0 ≤ DF < CD)"],
        "footnotes": [
            {"step": 0, "source": "Univerzální vlastnost NSN", "text": "VII.35 dokazuje duální vlastnost k důsledku VII.2: každý společný násobek dvou čísel je násobkem jejich NSN."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "A | E, B | E ⇒ NSN(A, B) | E", [], [],
             "Jestliže dvě čísla měří nějaké číslo, také nejmenší číslo jimi měřené bude měřiti totéž.",
             "Dělí-li dvě čísla libovolné číslo E, pak E dělí i jejich nejmenší společný násobek."),
            ("setting_out", "Zadání A, B, společného násobku E a NSN CD = NSN(A, B)", "A | E, B | E; CD = NSN(A, B)", ["seg:A", "seg:B", "seg:CD", "seg:E"], ["lcmAlg"],
             "Dvě čísla A, B měř nějaké číslo E a nejmenší číslo jimi měřené buď CD; pravím, že CD měří E.",
             "Nechť A a B dělí E a nechť CD = NSN(A, B); tvrdím, že CD dělí E."),
            ("proof", "Důkaz sporem dělením se zbytkem: E = q·CD + DF (0 < DF < CD)", "A | E, A | CF ⇒ A | DF a B | DF, ale DF < CD (spor)", ["seg:CD", "seg:CF", "seg:DF", "seg:E", "seg:A", "seg:B"], ["lcmAlg", "divides"],
             "Neboť neměří-li CD čísla E, nechť CD měříc CF ostaví menší sebe DF. Ježto A, B měří CD, měří též CF; měří však též celé E, tedy měří i zbytek DF, jenž jest menší než CD — spor s tím, že CD jest nejmenší společný násobek!",
             "Kdyby CD nedělilo E beze zbytku, vydělme E číslem CD se zbytkem: E = CF + DF, kde CD dělí CF a 0 < DF < CD. Protože A a B dělí CD, dělí i CF, a protože dělí celé E, dělí i zbytek DF = E − CF. Tím by DF < CD bylo menším společným násobkem A a B — spor!"),
            ("conclusion", "Závěr", "CD | E", ["seg:CD", "seg:E"], ["lcmAlg"],
             "Tedy CD měří E; což právě bylo dokázati.",
             "Nejmenší společný násobek CD tedy nutně dělí E, což bylo třeba dokázat.")
        ]
    },
    36: {
        "title_cs": "K třem daným číslům nalézti jejich nejmenší společný násobek.",
        "title_en": "Given three numbers, to find the least number which they measure.",
        "kind": "construction",
        "neg": ["NSN(A, B, C) = NSN(NSN(A, B), C)."],
        "deps_exp": ["VII.34", "VII.35"],
        "deps_hid": ["Asociativita NSN"],
        "footnotes": [
            {"step": 0, "source": "Redukce NSN(A, B, C)", "text": "Duální věta k VII.3: nejprve určíme D = NSN(A, B) (VII.34) a pak E = NSN(D, C) (VII.34); minimálnost plyne okamžitě z VII.35."}
        ],
        "steps": [
            ("enunciation", "Znění úlohy", "NSN(A, B, C) = NSN(NSN(A, B), C)", [], [],
             "Jsou-li dána tři čísla, najdi nejmenší číslo, jehož jsou měrami.",
             "K třem daným číslům určeme jejich nejmenší společný násobek."),
            ("setting_out", "Zadání tří čísel A, B, C", "Najít NSN(A, B, C)", ["seg:A", "seg:B", "seg:C"], ["lcmAlg"],
             "Danými třemi čísly buďtež A, B, C; má se nalézti nejmenší číslo, jehož jsou měrami.",
             "Jsou dána tři čísla A, B, C; máme nalézt jejich nejmenší společný násobek."),
            ("construction", "Výpočet D = NSN(A, B) a případ C | D nebo E = NSN(D, C)", "D = NSN(A, B); pokud C ∤ D, pak E = NSN(D, C)", ["seg:D", "seg:E", "seg:A", "seg:B", "seg:C"], ["lcmAlg"],
             "Vezměme nejmenší číslo D měřené čísly A, B (VII. XXXIV.). Jestliže C měří D, jest D nejmenší číslo měřené A, B, C. Pakli C neměří D, vezměme nejmenší číslo E měřené čísly D, C (VII. XXXIV.).",
             "Určeme D = NSN(A, B) pomocí VII.34. Jestliže C dělí D, je D hledaným NSN(A, B, C). Nedělí-li C číslo D, určeme E = NSN(D, C) opět pomocí VII.34."),
            ("proof", "Důkaz minimálnosti E (sporem s F < E přes VII.35)", "A,B,C | F ⇒ D | F a C | F ⇒ E | F (spor s F < E)", ["seg:E", "seg:F", "seg:D", "seg:A", "seg:B", "seg:C"], ["lcmAlg", "divides"],
             "Ježto A, B měří D a D měří E, měří A, B, C číslo E. Kdyby existovalo menší číslo F < E měřené čísly A, B, C, pak podle VII. XXXV. měří D číslo F; měří je též C, tedy opět podle VII. XXXV. měří E číslo F — větší menšího, spor!",
             "Protože A, B dělí D, D dělí E a C dělí E, je E společným násobkem A, B, C. Kdyby existoval menší společný násobek F < E, pak z toho, že A, B dělí F, plyne podle VII.35, že D dělí F; a z toho, že D i C dělí F, opět podle VII.35 plyne, že E dělí F, což je pro F < E spor."),
            ("conclusion", "Závěr", "E = NSN(A, B, C)", ["seg:E", "seg:A", "seg:B", "seg:C"], ["lcmAlg"],
             "Tedy E (resp. D) jest nejmenší číslo měřené čísly A, B, C; což právě bylo provésti.",
             "Číslo E (resp. D, pokud C dělí D) je tedy nejmenším společným násobkem čísel A, B, C.")
        ]
    },
    37: {
        "title_cs": "Je-li číslo dělitelné nějakým číslem, pak má díl stejnojmenný s tímto dělitelem (B | A ⇒ A má díl 1/B).",
        "title_en": "If a number be measured by any number, the number which is measured will have a part called by the same name as the measuring number.",
        "kind": "theorem",
        "neg": ["B | A s podílem C = A/B ⇒ C je (1/B)-tina čísla A."],
        "deps_exp": ["Def.VII.3", "VII.15"],
        "deps_hid": ["Dualita dělitele a kmenného zlomku (B | A ⇔ A/B ∈ ℕ)"],
        "footnotes": [
            {"step": 0, "source": "Řecké „stejnojmenný díl“ (homōnymon meros)", "text": "Řečtina tvoří zlomky z řadových číslovek: dělí-li číslo 3 číslo 12 (3 | 12), má 12 „třetinu“ (4). VII.37 a VII.38 dokazují ekvivalenci mezi dělitelností a existencí kmenného dílu 1/B."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "B | A ⇒ A má díl 1/B (tj. C = A/B)", [], [],
             "Měří-li nějaké číslo číslo jiné, měřené bude míti díl stejnojmenný s měřícím.",
             "Je-li číslo A dělitelné číslem B, pak A má přirozený díl rovný své B-tině (1/B)."),
            ("setting_out", "Zadání B | A a podílu C = A/B", "A = B·C", ["seg:A", "seg:B", "seg:C"], ["divides"],
             "Číslo A měř se nějakým číslem B; pravím, že A má díl stejnojmenný s B.",
             "Nechť B dělí A; tvrdím, že A má díl stejnojmenný s B (tj. A/B je přirozené číslo)."),
            ("proof", "Střídavé dělení jednotkou D = 1 (VII.15) ⇒ C je (1/B) z A", "1 : C = B : A ⇒ 1 : B = C : A ⇒ C = (1/B)A", ["seg:D", "seg:C", "seg:B", "seg:A"], ["divides", "multN"],
             "Kolikrát B měří A, tolik jednotek buď v C. Tedy jednotka D měří C tolikrát, kolikrát B měří A. Střídavě podle VII. XV. jednotka D měří B tolikrát, kolikrát C měří A; tedy jakým dílem jest jednotka D čísla B, týmž dílem jest C čísla A — tj. C jest díl čísla A stejnojmenný s B.",
             "Nechť B dělí A přesně C-krát, tedy 1 : C = B : A (pro jednotku D = 1). Podle VII.15 pak střídavě 1 : B = C : A, takže C je přesně (1/B)-tinou čísla A."),
            ("conclusion", "Závěr", "C = (1/B)A je díl A stejnojmenný s B", ["seg:C", "seg:A", "seg:B"], ["divides"],
             "Tedy A má díl C stejnojmenný s B; což právě bylo dokázati.",
             "Číslo A má tedy díl C stejnojmenný s dělitelem B, což bylo třeba dokázat.")
        ]
    },
    38: {
        "title_cs": "Má-li číslo libovolný díl, pak je dělitelné číslem stejnojmenným s tímto dílem (obrácená věta k VII.37).",
        "title_en": "If a number have any part whatever, it will be measured by a number called by the same name as the part.",
        "kind": "theorem",
        "neg": ["B = (1/C)A ⇒ C | A."],
        "deps_exp": ["Def.VII.3", "VII.15"],
        "deps_hid": ["Obrácená aplikace VII.15"],
        "footnotes": [
            {"step": 0, "source": "Obrácená věta k VII.37", "text": "Má-li A například pětinu B, pak A je dělitelné pěti (5 | A)."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "B = (1/C)A ⇒ C | A", [], [],
             "Má-li číslo jakýkoli díl, bude se měřiti číslem stejnojmenným s tímto dílem.",
             "Má-li číslo A přirozený díl 1/C, pak je A dělitelné číslem C."),
            ("setting_out", "Zadání čísla A, dílu B a jmenovatele C", "B = (1/C)A", ["seg:A", "seg:B", "seg:C"], ["divides"],
             "Měj číslo A jakýkoli díl B a C buď číslo stejnojmenné s dílem B; pravím, že C měří A.",
             "Nechť B je (1/C)-tinou čísla A; tvrdím, že C dělí A."),
            ("proof", "Střídavé dělení jednotkou D = 1 (VII.15) ⇒ C | A", "1 : C = B : A ⇒ 1 : B = C : A ⇒ C | A", ["seg:D", "seg:C", "seg:B", "seg:A"], ["divides", "multN"],
             "Neboť ježto B jest díl čísla A stejnojmenný s C, a jednotka D jest díl čísla C stejnojmenný s C, tedy D měří C tolikrát, kolikrát B měří A. Střídavě podle VII. XV. jednotka D měří B tolikrát, kolikrát C měří A; tedy C měří A.",
             "Protože B je (1/C)-tinou čísla A, platí pro jednotku D = 1 úměra D : C = B : A. Podle VII.15 pak střídavě D : B = C : A, takže C dělí A (přesně B-krát)."),
            ("conclusion", "Závěr", "C | A", ["seg:C", "seg:A"], ["divides"],
             "Tedy C měří A; což právě bylo dokázati.",
             "Číslo A je tedy dělitelné číslem C, což bylo třeba dokázat.")
        ]
    },
    39: {
        "title_cs": "Nalézti nejmenší číslo, které má dané díly (např. 1/D, 1/E, 1/F ⇒ NSN(D, E, F)).",
        "title_en": "To find the number which is the least that will have given parts.",
        "kind": "construction",
        "neg": ["Závěrečná věta Knihy VII: hledání společného jmenovatele daných kmenných zlomků."],
        "deps_exp": ["VII.36", "VII.37", "VII.38"],
        "deps_hid": ["Spojení dělitelnosti a existence dílů"],
        "footnotes": [
            {"step": 0, "source": "Vyvrcholení Knihy VII: společný jmenovatel zlomků", "text": "VII.39 uzavírá Knihu VII praktickou konstrukcí společného jmenovatele: nejmenší číslo, které má přirozené díly 1/D, 1/E, 1/F, je přesně G = NSN(D, E, F) (VII.36)."}
        ],
        "steps": [
            ("enunciation", "Znění úlohy", "Najít nejmenší G mající díly A = 1/D, B = 1/E, C = 1/F", [], [],
             "Najdi nejmenší číslo, které má dané díly.",
             "Určeme nejmenší přirozené číslo, které má zadané díly (kmenné zlomky 1/D, 1/E, 1/F)."),
            ("setting_out", "Zadání daných dílů A, B, C a jejich stejnojmenných čísel D, E, F", "Jmenovatelé D, E, F", ["seg:D", "seg:E", "seg:F"], ["lcmAlg"],
             "Danými díly buďtež A, B, C a čísly s nimi stejnojmennými D, E, F; má se nalézti nejmenší číslo, jež má díly A, B, C.",
             "Nechť zadané díly mají jmenovatele D, E, F; hledáme nejmenší číslo G, které má všechny tři díly 1/D, 1/E, 1/F."),
            ("construction", "Výpočet G = NSN(D, E, F) (VII.36) a ověření přes VII.37", "G = NSN(D, E, F) ⇒ D, E, F | G ⇒ G má díly 1/D, 1/E, 1/F", ["seg:G", "seg:D", "seg:E", "seg:F"], ["lcmAlg", "divides"],
             "Vezměme nejmenší číslo G, jehož D, E, F jsou měrami (VII. XXXVI.). Ježto D, E, F měří G, má G podle VII. XXXVII. díly A, B, C stejnojmenné s D, E, F.",
             "Sestrojme G = NSN(D, E, F) podle VII.36. Protože D, E i F dělí G, má G podle VII.37 všechny požadované díly 1/D, 1/E, 1/F."),
            ("proof", "Důkaz minimálnosti G (sporem přes H < G a VII.38)", "H má díly 1/D, 1/E, 1/F ⇒ D, E, F | H (VII.38), ale H < G = NSN (spor)", ["seg:H", "seg:G", "seg:D", "seg:E", "seg:F"], ["lcmAlg", "divides"],
             "Kdyby existovalo menší číslo H < G mající díly A, B, C, měřila by je podle VII. XXXVIII. čísla D, E, F — tedy H < G by bylo menším společným násobkem čísel D, E, F, spor!",
             "Kdyby existovalo menší číslo H < G, které má díly 1/D, 1/E, 1/F, pak by podle VII.38 čísla D, E, F dělila H; číslo H < G by tedy bylo menším společným násobkem D, E, F než G — spor!"),
            ("conclusion", "Závěr", "G = NSN(D, E, F)", ["seg:G", "seg:D", "seg:E", "seg:F"], ["lcmAlg"],
             "Tedy G jest nejmenší číslo, které má dané díly A, B, C; což právě bylo provésti.",
             "Nejmenší číslo mající dané díly 1/D, 1/E, 1/F je tedy G = NSN(D, E, F).")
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
        # Split body into sentences so every step receives authentic GRC/EN text
        body = " ".join(rest).strip()
        sents = [s.strip() for s in re.split(r"(?<=[.;·])\s+", body) if s.strip()]
        if len(sents) >= need:
            rest = sents
        else:
            # Split by commas or proportional character chunks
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

    # Foundations: 22 definitions
    defs = []
    for n in range(1, 23):
        key = str(n)
        grc = " ".join(raw["grc_definitions"][key]["paragraphs"]).strip()
        en = " ".join(raw["eng_definitions"][key]["paragraphs"]).strip()
        cs, cs_mod = DEFS_CS[n]
        defs.append({
            "id": f"Def.VII.{n}",
            "short_id": f"Def. VII.{n}",
            "number": n,
            "grc": grc,
            "grc_lat": transliterate_greek(grc),
            "en": en,
            "cs": cs,
            "cs_mod": cs_mod,
        })

    # Propositions: VII.1–VII.39
    propositions = []
    for n in range(1, 40):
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
            "id": f"VII.{n}",
            "book": 7,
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
        "book": 7,
        "meta": {
            "title_cs": "Kniha VII — Základy teorie čísel (dělitelnost, NSD, prvočísla, NSN)",
            "title_en": "Book VII — Elementary Number Theory (Divisibility, GCD, Primes, LCM)",
            "sources": {
                "grc": "J. L. Heiberg, Euclidis Elementa (PerseusDL)",
                "en": "T. L. Heath, The Thirteen Books of Euclid's Elements (PerseusDL)",
                "cs": "František Servít, Eukleidovy Základy (1907), str. 103–123",
            },
        },
        "foundations": {
            "definitions": defs,
            "postulates": [],
            "common_notions": [],
        },
        "propositions": propositions,
    }

    OUT_PATH.write_text(json.dumps(out, ensure_ascii=False, indent=2), encoding="utf-8")
    total_segs = sum(len(p["segments"]) for p in propositions)
    total_fns = sum(len(p["footnotes"]) for p in propositions)
    print(f"Built {OUT_PATH}: {len(defs)} defs, {len(propositions)} props, {total_segs} segments, {total_fns} footnotes.")


if __name__ == "__main__":
    build()
