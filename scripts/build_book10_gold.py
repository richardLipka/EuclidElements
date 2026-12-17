"""
Builds data/book10_aligned.json — Complete Book X of Euclid's Elements
(16 Definitions in 3 sets: I.1-4, II.1-6, III.1-6; and 115 Propositions X.1-X.115).

Combines:
  - GRC (Heiberg) & EN (Heath) from data/book10_grc_eng.json
  - Transliterated Greek (GRC-LAT)
  - Historical Czech CS-1907 from ocr_work/book10_servit_parsed.json (Servit 1907, str. 159-237)
  - Modernized Czech (CS-MOD), curated titles, footnotes, negative conditions,
    explicit references to Books I-X, and structured proof steps.
"""
import json
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from greek_translit import transliterate_greek

PERSEUS_PATH = Path("data/book10_grc_eng.json")
SERVIT_PATH = Path("ocr_work/book10_servit_parsed.json")
OUT_PATH = Path("data/book10_aligned.json")


def int_to_rom(n: int) -> str:
    vals = [(100, "C"), (90, "XC"), (50, "L"), (40, "XL"), (10, "X"), (9, "IX"), (5, "V"), (4, "IV"), (1, "I")]
    out = ""
    for k, s in vals:
        while n >= k:
            out += s
            n -= k
    return out


# =========================================================================
# 1. ALL 16 DEFINITIONS OF BOOK X (Set I: 1-4, Set II: 5-10, Set III: 11-16)
# =========================================================================
DEFS_META = [
    (1, "Def. X.I.1",
     "Souměřitelnými veličinami slovou ty, jež se měří touž měrou, nesouměřitelnými pak ty, pro něž nelze nalézti žádné společné míry.",
     "Souměřitelné jsou veličiny, které mají společnou míru (společného dělitele); nesouměřitelné jsou ty, které žádnou společnou míru nemají."),
    (2, "Def. X.I.2",
     "Přímky jsou souměřitelné ve dvojmoci, když čtverce nad nimi sestrojené měří se týmž plošným útvarem; nesouměřitelné ve dvojmoci pak, když pro čtverce nad nimi nelze nalézti společné plošné míry.",
     "Úsečky jsou souměřitelné ve čtverci, mají-li čtverce nad nimi společnou plošnou míru (např. 1 a √2); jinak jsou nesouměřitelné ve čtverci."),
    (3, "Def. X.I.3",
     "Za těchto předpokladů se dokazuje, že ke kterékoli dané přímce existuje nekonečně mnoho přímek s ní souměřitelných i nesouměřitelných, jedněch jen v délce i ve dvojmoci, druhých jen ve dvojmoci. Daná přímka buď nazvána změrnou (racionální), a všechny s ní souměřitelné v délce i ve dvojmoci nebo jen ve dvojmoci též změrnými; nesouměřitelné s ní pak nezměrnými (iracionálními).",
     "Zvolená výchozí úsečka ρ se nazývá racionální (změrná) a racionální je každá úsečka s ní souměřitelná v délce NEBO alespoň ve čtverci (tj. tvaru ρ·√q pro racionální q); ostatní jsou iracionální (nezměrné)."),
    (4, "Def. X.I.4",
     "A čtverec nad danou změrnou přímkou buď nazván změrným a plochy s ním souměřitelné též změrnými, plochy s ním nesouměřitelné pak nezměrnými; a přímky ve dvojmoci jim rovné buďtež nezměrnými.",
     "Čtverec ρ² nad zvolenou racionální úsečkou a všechny plochy s ním souměřitelné se nazývají racionální plochy; plochy s ním nesouměřitelné jsou iracionální plochy a strana čtverce jim rovného je iracionální úsečka."),
    (5, "Def. X.II.1",
     "Jsou-li dány změrná přímka a dvojčlenka rozdělená na své členy, takže čtverec většího členu převyšuje čtverec menšího o čtverec přímky souměřitelné s větším v délce: je-li větší člen souměřitelný v délce s danou změrnou, sluje celek první dvojčlenkou.",
     "První dvojčlenka (1. binomická úsečka x + y): √(x² − y²) je souměřitelné v délce s větším členem x a zároveň větší člen x je souměřitelný v délce se zvolenou racionální úsečkou ρ (např. 3 + √5)."),
    (6, "Def. X.II.2",
     "Je-li pak menší člen souměřitelný v délce s danou změrnou přímkou (a √(x² − y²) souměřitelné s x), sluje celek druhou dvojčlenkou.",
     "Druhá dvojčlenka (2. binomická úsečka x + y): √(x² − y²) je souměřitelné v délce s x a menší člen y je souměřitelný v délce s ρ (např. √18 + 4)."),
    (7, "Def. X.II.3",
     "Není-li žádný ze členů souměřitelný v délce s danou změrnou přímkou (a √(x² − y²) souměřitelné s x), sluje celek třetí dvojčlenkou.",
     "Třetí dvojčlenka (3. binomická úsečka x + y): √(x² − y²) je souměřitelné v délce s x a ani x, ani y není souměřitelné v délce s ρ (např. √24 + √18)."),
    (8, "Def. X.II.4",
     "Převyšuje-li opět čtverec většího členu čtverec menšího o čtverec přímky nesouměřitelné v délce s větším: je-li větší člen souměřitelný v délce s danou změrnou, sluje celek čtvrtou dvojčlenkou.",
     "Čtvrtá dvojčlenka (4. binomická úsečka x + y): √(x² − y²) je NESOUMĚŘITELNÉ v délce s x a větší člen x je souměřitelný v délce s ρ (např. 3 + √3)."),
    (9, "Def. X.II.5",
     "Je-li menší člen souměřitelný v délce s danou změrnou (a √(x² − y²) nesouměřitelné s x), sluje pátou dvojčlenkou.",
     "Pátá dvojčlenka (5. binomická úsečka x + y): √(x² − y²) je nesouměřitelné v délce s x a menší člen y je souměřitelný v délce s ρ (např. √6 + 2)."),
    (10, "Def. X.II.6",
     "Není-li žádný z obou členů souměřitelný v délce s danou změrnou (a √(x² − y²) nesouměřitelné s x), sluje šestou dvojčlenkou.",
     "Šestá dvojčlenka (6. binomická úsečka x + y): √(x² − y²) je nesouměřitelné v délce s x a ani x, ani y není souměřitelné v délce s ρ (např. √6 + √2)."),
    (11, "Def. X.III.1",
     "Jsou-li dány změrná přímka a úsečnice, převyšuje-li čtverec celé přímky čtverec přídavku o čtverec přímky souměřitelné v délce s celou a je-li celá souměřitelná v délce s danou změrnou, sluje první úsečnicí.",
     "První úsečnice (1. apotoma x − y): √(x² − y²) je souměřitelné v délce s celou x a celá x je souměřitelná v délce se zvolenou racionální ρ (např. 3 − √5)."),
    (12, "Def. X.III.2",
     "Je-li pak přídavek souměřitelný v délce s danou změrnou a čtverec celé převyšuje čtverec přídavku o čtverec přímky souměřitelné s celou, sluje druhou úsečnicí.",
     "Druhá úsečnice (2. apotoma x − y): √(x² − y²) je souměřitelné v délce s x a přídavek y je souměřitelný v délce s ρ (např. √18 − 4)."),
    (13, "Def. X.III.3",
     "Není-li žádná z obou souměřitelná v délce s danou změrnou a čtverec celé převyšuje čtverec přídavku o čtverec přímky souměřitelné s celou, sluje třetí úsečnicí.",
     "Třetí úsečnice (3. apotoma x − y): √(x² − y²) je souměřitelné v délce s x a ani x, ani y není souměřitelné v délce s ρ (např. √24 − √18)."),
    (14, "Def. X.III.4",
     "Převyšuje-li opět čtverec celé čtverec přídavku o čtverec přímky nesouměřitelné s celou: je-li celá souměřitelná v délce s danou změrnou, sluje čtvrtou úsečnicí.",
     "Čtvrtá úsečnice (4. apotoma x − y): √(x² − y²) je NESOUMĚŘITELNÉ v délce s x a celá x je souměřitelná v délce s ρ (např. 3 − √3)."),
    (15, "Def. X.III.5",
     "Je-li přídavek souměřitelný v délce s danou změrnou (a √(x² − y²) nesouměřitelné s x), sluje pátou úsečnicí.",
     "Pátá úsečnice (5. apotoma x − y): √(x² − y²) je nesouměřitelné v délce s x a přídavek y je souměřitelný v délce s ρ (např. √6 − 2)."),
    (16, "Def. X.III.6",
     "Není-li ani celá ani přídavek souměřitelný v délce s danou změrnou (a √(x² − y²) nesouměřitelné s x), sluje šestou úsečnicí.",
     "Šestá úsečnice (6. apotoma x − y): √(x² − y²) je nesouměřitelné v délce s x a ani x, ani y není souměřitelné v délce s ρ (např. √6 − √2)."),
]


# =========================================================================
# 2. CURATED CZECH TITLES & MATHEMATICAL NOTES FOR ALL 115 PROPOSITIONS
# =========================================================================
TITLES_CS = {
    1: "Princip vyčerpání: odebírá-li se od větší veličiny více než polovina a ze zbytku opět více než polovina, klesne zbytek pod libovolnou menší danou veličinu.",
    2: "Kritérium nesouměřitelnosti (antanairesis): neukončí-li se střídavé odčítání dvou veličin nikdy přesným měřením, jsou veličiny nesouměřitelné.",
    3: "Pro dvě dané souměřitelné veličiny nalézti jejich největší společnou míru.",
    4: "Pro tři dané souměřitelné veličiny nalézti jejich největší společnou míru.",
    5: "Souměřitelné veličiny mají k sobě poměr jako přirozené číslo k přirozenému číslu.",
    6: "Mají-li dvě veličiny poměr jako číslo k číslu, jsou souměřitelné.",
    7: "Nesouměřitelné veličiny nemají k sobě poměr jako číslo k číslu.",
    8: "Nemají-li dvě veličiny poměr jako číslo k číslu, jsou nesouměřitelné.",
    9: "Čtverce nad úsečkami souměřitelnými v délce mají poměr čtvercových čísel (a obráceně); nad nesouměřitelnými v délce nemají poměr čtvercových čísel.",
    10: "K dané úsečce nalézti dvě úsečky s ní nesouměřitelné: jednu pouze v délce, druhou i ve čtverci.",
    11: "Jsou-li čtyři veličiny úměrné a první dvě jsou souměřitelné (resp. nesouměřitelné), jsou i třetí a čtvrtá souměřitelné (resp. nesouměřitelné).",
    12: "Veličiny souměřitelné s touže veličinou jsou souměřitelné i mezi sebou (tranzitivita souměřitelnosti).",
    13: "Je-li jedna ze dvou souměřitelných veličin nesouměřitelná se třetí, je s ní nesouměřitelná i druhá.",
    14: "Jsou-li čtyři úsečky úměrné a čtverec první převyšuje čtverec druhé o čtverec úsečky souměřitelné s první, platí totéž pro třetí a čtvrtou.",
    15: "Jsou-li dvě souměřitelné veličiny sečteny, je jejich součet souměřitelný s každou z nich (a obráceně).",
    16: "Jsou-li dvě nesouměřitelné veličiny sečteny, je jejich součet nesouměřitelný s každou z nich (a obráceně).",
    17: "Přiloží-li se k větší ze dvou úseček obdélník rovný čtvrtině čtverce menší s čtvercovým nedostatkem, jsou části souměřitelné právě když √(a² − b²) je souměřitelné s a.",
    18: "Obrácení X.17: je-li √(a² − b²) nesouměřitelné s a, rozdělí přiložený obdélník úsečku a na nesouměřitelné části (a obráceně).",
    19: "Obdélník ze dvou racionálních úseček souměřitelných v délce je racionální plocha.",
    20: "Přiloží-li se racionální plocha k racionální úsečce, vznikne jako šířka racionální úsečka s ní souměřitelná v délce.",
    21: "Obdélník ze dvou racionálních úseček souměřitelných pouze ve čtverci je iracionální plocha (střední/mediální plocha) a strana čtverce jí rovného je střední (mediální) úsečka.",
    22: "Čtverec nad střední úsečkou přiložený k racionální úsečce dává jako šířku racionální úsečku s ní nesouměřitelnou v délce.",
    23: "Úsečka souměřitelná se střední úsečkou je sama střední úsečkou.",
    24: "Obdélník ze dvou středních úseček souměřitelných v délce je střední plocha.",
    25: "Obdélník ze dvou středních úseček souměřitelných pouze ve čtverci je buď racionální, nebo střední plocha.",
    26: "Střední plocha nepřevyšuje střední plochu o racionální plochu.",
    27: "Nalézti dvě střední úsečky souměřitelné jen ve čtverci, které svírají racionální obdélník.",
    28: "Nalézti dvě střední úsečky souměřitelné jen ve čtverci, které svírají střední obdélník.",
    29: "Nalézti dvě racionální úsečky souměřitelné jen ve čtverci tak, aby √(a² − b²) bylo souměřitelné v délce s větší a.",
    30: "Nalézti dvě racionální úsečky souměřitelné jen ve čtverci tak, aby √(a² − b²) bylo nesouměřitelné v délce s větší a.",
    31: "Nalézti dvě střední úsečky souměřitelné jen ve čtverci, svírající racionální obdélník, pro něž √(a² − b²) je souměřitelné (resp. nesouměřitelné) s a.",
    32: "Nalézti dvě střední úsečky souměřitelné jen ve čtverci, svírající střední obdélník, pro něž √(a² − b²) je souměřitelné (resp. nesouměřitelné) s a.",
    33: "Nalézti dvě úsečky nesouměřitelné ve čtverci tak, aby součet jejich čtverců byl racionální a jejich obdélník střední.",
    34: "Nalézti dvě úsečky nesouměřitelné ve čtverci tak, aby součet jejich čtverců byl střední a jejich obdélník racionální.",
    35: "Nalézti dvě úsečky nesouměřitelné ve čtverci tak, aby součet jejich čtverců i jejich obdélník byly střední a navzájem nesouměřitelné.",
    36: "Součet dvou racionálních úseček souměřitelných jen ve čtverci je iracionální úsečka — dvojčlenka (binomická úsečka).",
    37: "Součet dvou středních úseček souměřitelných jen ve čtverci svírajících racionální obdélník je iracionální — první dvojstředná (1. bimediální).",
    38: "Součet dvou středních úseček souměřitelných jen ve čtverci svírajících střední obdélník je iracionální — druhá dvojstředná (2. bimediální).",
    39: "Součet dvou úseček nesouměřitelných ve čtverci s racionálním součtem čtverců a středním obdélníkem je iracionální — větší úsečka (major).",
    40: "Součet dvou úseček nesouměřitelných ve čtverci se středním součtem čtverců a racionálním obdélníkem je iracionální — strana součtu racionální a střední plochy.",
    41: "Součet dvou úseček nesouměřitelných ve čtverci se středním součtem čtverců i středním nesouměřitelným obdélníkem je iracionální — strana součtu dvou středních ploch.",
    42: "Jednoznačnost rozkladu dvojčlenky: dvojčlennou úsečku lze rozdělit na její dva členy pouze v jediném bodě.",
    43: "První dvojstřednou úsečku lze rozdělit na její členy pouze v jediném bodě.",
    44: "Druhou dvojstřednou úsečku lze rozdělit na její členy pouze v jediném bodě.",
    45: "Větší iracionální úsečku (major) lze rozdělit na její členy pouze v jediném bodě.",
    46: "Stranu součtu racionální a střední plochy lze rozdělit na její členy pouze v jediném bodě.",
    47: "Stranu součtu dvou středních ploch lze rozdělit na její členy pouze v jediném bodě.",
    48: "Sestrojiti první dvojčlennou úsečku (1. binomickou).",
    49: "Sestrojiti druhou dvojčlennou úsečku (2. binomickou).",
    50: "Sestrojiti třetí dvojčlennou úsečku (3. binomickou).",
    51: "Sestrojiti čtvrtou dvojčlennou úsečku (4. binomickou).",
    52: "Sestrojiti pátou dvojčlennou úsečku (5. binomickou).",
    53: "Sestrojiti šestou dvojčlennou úsečku (6. binomickou).",
    54: "Strana čtverce rovného obdélníku z racionální úsečky a první dvojčlenky je dvojčlenka.",
    55: "Strana čtverce rovného obdélníku z racionální úsečky a druhé dvojčlenky je první dvojstředná úsečka.",
    56: "Strana čtverce rovného obdélníku z racionální úsečky a třetí dvojčlenky je druhá dvojstředná úsečka.",
    57: "Strana čtverce rovného obdélníku z racionální úsečky a čtvrté dvojčlenky je větší iracionální úsečka (major).",
    58: "Strana čtverce rovného obdélníku z racionální úsečky a páté dvojčlenky je strana součtu racionální a střední plochy.",
    59: "Strana čtverce rovného obdélníku z racionální úsečky a šesté dvojčlenky je strana součtu dvou středních ploch.",
    60: "Čtverec nad dvojčlenkou přiložený k racionální úsečce dává jako šířku první dvojčlenku.",
    61: "Čtverec nad první dvojstřednou přiložený k racionální úsečce dává jako šířku druhou dvojčlenku.",
    62: "Čtverec nad druhou dvojstřednou přiložený k racionální úsečce dává jako šířku třetí dvojčlenku.",
    63: "Čtverec nad větší iracionálou (major) přiložený k racionální úsečce dává jako šířku čtvrtou dvojčlenku.",
    64: "Čtverec nad stranou součtu racionální a střední plochy přiložený k racionální úsečce dává jako šířku pátou dvojčlenku.",
    65: "Čtverec nad stranou součtu dvou středních ploch přiložený k racionální úsečce dává jako šířku šestou dvojčlenku.",
    66: "Úsečka souměřitelná v délce s dvojčlenkou je sama dvojčlenkou téhož řádu.",
    67: "Úsečka souměřitelná v délce s dvojstřednou je sama dvojstřednou téhož řádu.",
    68: "Úsečka souměřitelná s větší iracionálou (major) je sama větší iracionálou.",
    69: "Úsečka souměřitelná se stranou součtu racionální a střední plochy je téhož druhu.",
    70: "Úsečka souměřitelná se stranou součtu dvou středních ploch je téhož druhu.",
    71: "Sečtou-li se racionální a střední plocha, vznikne strana jednoho ze čtyř druhů součtových iracionál (dvojčlenka, 1. dvojstředná, major, strana racionální + střední).",
    72: "Sečtou-li se dvě nesouměřitelné střední plochy, vznikne 2. dvojstředná nebo strana součtu dvou středních ploch; všech 6 součtových druhů se liší od střední úsečky i navzájem.",
    73: "Odečte-li se od racionální úsečky racionální úsečka s ní souměřitelná jen ve čtverci, je zbytek iracionální — úsečnice (apotoma).",
    74: "Odečte-li se od střední úsečky střední úsečka s ní souměřitelná jen ve čtverci svírající s ní racionální obdélník, je zbytek první úsečnice střední.",
    75: "Odečte-li se od střední úsečky střední úsečka s ní souměřitelná jen ve čtverci svírající s ní střední obdélník, je zbytek druhá úsečnice střední.",
    76: "Odečte-li se úsečka nesouměřitelná ve čtverci (racionální součet čtverců, střední obdélník), je zbytek menší iracionální úsečka (minor).",
    77: "Odečte-li se úsečka nesouměřitelná ve čtverci (střední součet čtverců, racionální obdélník), je zbytek strana rozdílu střední a racionální plochy.",
    78: "Odečte-li se úsečka nesouměřitelná ve čtverci (střední součet čtverců i střední nesouměřitelný obdélník), je zbytek strana rozdílu dvou středních ploch.",
    79: "Jednoznačnost přídavku úsečnice: k úsečnici lze připojit pouze jedinou racionální úsečku souměřitelnou s celkem jen ve čtverci.",
    80: "K první úsečnici střední lze připojit pouze jedinou odpovídající střední úsečku.",
    81: "K druhé úsečnici střední lze připojit pouze jedinou odpovídající střední úsečku.",
    82: "K menší iracionální úsečce (minor) lze připojit pouze jedinou odpovídající úsečku.",
    83: "Ke straně rozdílu střední a racionální plochy lze připojit pouze jedinou odpovídající úsečku.",
    84: "Ke straně rozdílu dvou středních ploch lze připojit pouze jedinou odpovídající úsečku.",
    85: "Sestrojiti první úsečnici (1. apotomu).",
    86: "Sestrojiti druhou úsečnici (2. apotomu).",
    87: "Sestrojiti třetí úsečnici (3. apotomu).",
    88: "Sestrojiti čtvrtou úsečnici (4. apotomu).",
    89: "Sestrojiti pátou úsečnici (5. apotomu).",
    90: "Sestrojiti šestou úsečnici (6. apotomu).",
    91: "Strana čtverce rovného obdélníku z racionální úsečky a první úsečnice je úsečnice (apotoma).",
    92: "Strana čtverce rovného obdélníku z racionální úsečky a druhé úsečnice je první úsečnice střední.",
    93: "Strana čtverce rovného obdélníku z racionální úsečky a třetí úsečnice je druhá úsečnice střední.",
    94: "Strana čtverce rovného obdélníku z racionální úsečky a čtvrté úsečnice je menší iracionální úsečka (minor).",
    95: "Strana čtverce rovného obdélníku z racionální úsečky a páté úsečnice je strana rozdílu střední a racionální plochy.",
    96: "Strana čtverce rovného obdélníku z racionální úsečky a šesté úsečnice je strana rozdílu dvou středních ploch.",
    97: "Čtverec nad úsečnicí přiložený k racionální úsečce dává jako šířku první úsečnici.",
    98: "Čtverec nad první úsečnicí střední přiložený k racionální úsečce dává jako šířku druhou úsečnici.",
    99: "Čtverec nad druhou úsečnicí střední přiložený k racionální úsečce dává jako šířku třetí úsečnici.",
    100: "Čtverec nad menší iracionálou (minor) přiložený k racionální úsečce dává jako šířku čtvrtou úsečnici.",
    101: "Čtverec nad stranou rozdílu střední a racionální plochy přiložený k racionální úsečce dává jako šířku pátou úsečnici.",
    102: "Čtverec nad stranou rozdílu dvou středních ploch přiložený k racionální úsečce dává jako šířku šestou úsečnici.",
    103: "Úsečka souměřitelná v délce s úsečnicí je sama úsečnicí téhož řádu.",
    104: "Úsečka souměřitelná s úsečnicí střední je sama úsečnicí střední téhož řádu.",
    105: "Úsečka souměřitelná s menší iracionálou (minor) je sama menší iracionálou.",
    106: "Úsečka souměřitelná se stranou rozdílu střední a racionální plochy je téhož druhu.",
    107: "Úsečka souměřitelná se stranou rozdílu dvou středních ploch je téhož druhu.",
    108: "Odečte-li se střední plocha od racionální, je strana zbývající plochy úsečnice nebo menší iracionála (minor).",
    109: "Odečte-li se racionální plocha od střední, je strana zbývající plochy první úsečnice střední nebo strana rozdílu střední a racionální plochy.",
    110: "Odečte-li se střední plocha od nesouměřitelné střední plochy, je strana zbývající plochy druhá úsečnice střední nebo strana rozdílu dvou středních ploch.",
    111: "Úsečnice (apotoma) není totožná s dvojčlenkou (binomickou úsečkou) — všech 13 druhů iracionál Knihy X je navzájem disjunktních.",
    112: "Usměrnění jmenovatele (I): čtverec racionální úsečky přiložený k dvojčlence dává jako šířku úsečnici téhož řádu (a/(√b + √c) ~ √b − √c).",
    113: "Usměrnění jmenovatele (II): čtverec racionální úsečky přiložený k úsečnici dává jako šířku dvojčlenku téhož řádu (a/(√b − √c) ~ √b + √c).",
    114: "Součin sdružené dvojčlenky a úsečnice (stejného poměru členů) je racionální plocha, a tedy strana jí rovného čtverce je racionální.",
    115: "Ze střední úsečky lze postupně sestrojit nekonečně mnoho dalších druhů iracionálních úseček, z nichž žádná není totožná s předchozími.",
}

LANDMARK_NOTES = {
    1: ("Princip vyčerpání (Eudoxos / Archimédés)", "X.1 je fundamentální lemma řecké metody vyčerpání (exhaustio): používá se v Knize XII k důkazům obsahů kruhů a objemů jehlanů, kuželů a koulí — starověký předchůdce limitního přechodu!"),
    2: ("Antanairesis — geometrický Eukleidův algoritmus", "Nekonečný běh střídavého odčítání charakterizuje nesouměřitelnost (iracionalitu) stejně jako nekonečný řetězový zlomek v moderní teorii čísel."),
    9: ("Theaitétova věta o souměřitelnosti čtverců", "Zobecnění pythagorejského důkazu iracionality √2: pro přirozená čísla m, n je √m : √n racionální právě tehdy, když m : n je poměr dvou čtvercových čísel."),
    17: ("Geometrický diskriminant kvadratické rovnice", "Přiložení obdélníku o obsahu b²/4 k úsečce a s čtvercovým nedostatkem řeší rovnici x(a − x) = b²/4, jejíž kořeny jsou (a ± √(a² − b²))/2 — souměřitelné s a právě když √(a² − b²) je souměřitelné s a!"),
    21: ("Střední (mediální) úsečka ∜k", "První z 13 Eukleidových druhů iracionál: strana čtverce rovného obdélníku 1 · √2 má délku ∜2."),
    36: ("Dvojčlenka (binomická úsečka)", "Součet √a + √b (kde a : b není poměr čtverců) je první ze šesti součtových druhů iracionálních úseček (X.36–41)."),
    42: ("Jednoznačnost binomického rozkladu", "Eukleidés dokazuje, že √a + √b = √c + √d (pro racionální a, b, c, d) vynucuje {a, b} = {c, d} — obdoba lineární nezávislosti kvadratických radikálů."),
    48: ("Konstrukce 6 řádů dvojčlenek (X.48–53)", "Věty X.48–53 konstruktivně dokazují, že všech 6 řádů dvojčlenek definovaných v Def.X.5–10 skutečně existuje."),
    54: ("Odmocňování dvojčlenek (X.54–59)", "Věty X.54–59 řeší geometrické odmocnění √(ρ(x + y)) — a ukazují vzájemně jednoznačnou korespondenci mezi 6 řády dvojčlenek a 6 druhy součtových iracionál!"),
    60: ("Umocňování součtových iracionál (X.60–65)", "Obrácení X.54–59: čtverec každé ze 6 součtových iracionál dělený racionální ρ dává odpovídající řád dvojčlenky."),
    73: ("Úsečnice (apotoma)", "Rozdíl √a − √b otevírá symetrickou druhou polovinu Knihy X (X.73–110), přesně duální k součtovým iracionálám (X.36–72)."),
    111: ("Vzájemná disjunktnost všech 13 druhů iracionál", "Slavný vrchol klasifikace Knihy X: žádná ze 13 definovaných tříd iracionálních úseček (1 střední + 6 součtových + 6 rozdílových) se nepřekrývá s jinou!"),
    112: ("Usměrňování jmenovatele (X.112–114)", "Geometrická podoba identity ρ² / (x + y) = ρ²(x − y) / (x² − y²): podíl racionální plochy dvojčlenkou dává sdruženou úsečnici téhož řádu!"),
    115: ("Nekonečně mnoho druhů iracionál", "Ačkoli Kniha X klasifikuje 13 základních druhů kvadratických iracionál, závěrečná věta X.115 dokazuje, že opakováním střední úměrné vzniká nekonečná hierarchie stále nových iracionál (∜2, ⁸√2, ¹⁶√2, …)."),
}


def tool_for_prop(n: int) -> str:
    if n == 1:
        return "exhaustion"
    if n <= 4:
        return "antanairesis"
    if n <= 16:
        return "commensurable"
    if n <= 20:
        return "applyRectIrr"
    if n <= 35:
        return "medial"
    if n <= 72:
        return "binomial"
    return "apotome"


def extract_en_citations(en_text: str, self_id: str) -> list:
    refs = []
    seen = set()
    # Match [I. 46], [X. 17], [V. Def. 5], [X. Def. 1], [Post. 1], [C.N. 2]
    for br in re.findall(r"\[([^\]]+)\]", en_text):
        for m in re.finditer(r"\b(X|IX|VIII|VII|VI|V|IV|III|II|I)\.\s*(Def|Post|C\.\s*N)\.?\s*(\d{1,2})\b", br, re.I):
            bk, kind, num = m.group(1).upper(), m.group(2).replace(" ", ""), int(m.group(3))
            k = "Post" if kind.lower().startswith("post") else ("C.N" if kind.lower().startswith("c.") else "Def")
            cid = f"{bk}.{k}.{num}" if bk in ("I", "II") else f"{k}.{bk}.{num}"
            if cid not in seen:
                seen.add(cid)
                refs.append(cid)
        for m in re.finditer(r"\b(X|IX|VIII|VII|VI|V|IV|III|II|I)\.\s*(\d{1,3})\b(?!\s*(?:Def|Post|C\.\s*N))", br):
            cid = f"{m.group(1)}.{int(m.group(2))}"
            if cid != self_id and cid not in seen:
                seen.add(cid)
                refs.append(cid)
    return refs


def extract_prop_symbols(en_text: str):
    """Extract clean geometric symbols (1-4 uppercase letters) used in a Book X proposition."""
    # Strip bracketed citations and Q.E.D./Q.E.F.
    cleaned = re.sub(r"\[[^\]]*\]", " ", en_text)
    cleaned = re.sub(r"\bQ\.\s*E\.\s*[DF]\.?", " ", cleaned)
    skip = {"I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "Q", "A"}
    toks = re.findall(r"\b([A-U]{1,4})\b", cleaned)
    # Keep single 'A' if explicitly used as a magnitude label (e.g., "A, B" or "line A")
    if re.search(r"\bA\s*,|\b(?:line|lines|magnitude|magnitudes|square|area|number|numbers|to|as|by|of)\s+A\b", cleaned):
        skip.discard("A")
    segs, polys, pts = [], [], set()
    seen_s = set()
    for t in toks:
        if t in skip:
            continue
        if len(t) == 4:
            if t not in polys:
                polys.append(t)
            for ch in t:
                pts.add(ch)
        elif len(t) in (1, 2):
            canon = t if len(t) == 1 else (t if t[0] <= t[1] else t[1] + t[0])
            if canon not in seen_s:
                seen_s.add(canon)
                segs.append(t)
            for ch in t:
                pts.add(ch)
        elif len(t) == 3:
            for ch in t:
                pts.add(ch)
    if not segs:
        segs = ["A", "B"]
        pts.update(["A", "B"])
    return sorted(pts), segs[:14], polys[:4]


def align_servit_to_steps(raw_text: str, n_steps: int) -> list:
    """
    Aligns a single Servit 1907 Czech proposition to Euclid's 4 or 5 discourse parts
    (enunciation, setting_out, [construction], proof, conclusion) using authentic
    Czech discourse markers instead of naive OCR paragraph splitting.
    """
    if not raw_text:
        return [""] * n_steps
    if raw_text.startswith("(V Servítově"):
        return [raw_text] + [""] * (n_steps - 1)

    full = sanitize_cs(raw_text)
    # 1. Split off enunciation (first sentence, ending before setting-out opener)
    set_open = re.search(
        r"(?<=[.\?!])\s+(?=(?:Nuže\s+)?(?:Buďtež|Budiž|Buď|Dána|Danou|Danými|Dané|Dvěma|Třemi|Čtyřmi|Mějme|Veličinami|Přímkami|Přímkou|Úsečnicí|Usečnicí|Dvoučástnicí|Dvoustřednicí|Nezměrnou|Základnicí|Střednicí|Pravoúhelník|Čtverec|Nechť)\b)",
        full,
    )
    if set_open and set_open.start() >= 25:
        enunc = full[:set_open.start()].strip()
        rest = full[set_open.end():].strip()
    else:
        sents = re.split(r"(?<=[.\?!])\s+", full)
        enunc = sents[0].strip() if sents else full
        rest = " ".join(sents[1:]).strip() if len(sents) > 1 else ""

    # 2. Split off setting_out (up to and including "pravím, že ... ." or "má se ... ." or "mají se ... .")
    m_claim = re.search(r"(?:pravím,\s*že|má\s+se\s+(?:tedy|k)|mají\s+se\s+tedy)[^.]*\.", rest, re.I)
    if m_claim and m_claim.end() < len(rest) - 20:
        setting = rest[:m_claim.end()].strip()
        body = rest[m_claim.end():].strip()
    else:
        sents = re.split(r"(?<=[.\?!])\s+", rest)
        setting = sents[0].strip() if sents else ""
        body = " ".join(sents[1:]).strip() if len(sents) > 1 else ""

    # 3. Split off conclusion (final sentence containing "což (právě) bylo dokázati/vykonati")
    m_qed = re.search(r"([^.]*což\s+(?:právě\s+)?bylo\s+(?:dokázati|vykonati|provésti)[^.]*\.?)\s*$", body, re.I)
    if m_qed and m_qed.start() > 25:
        concl = m_qed.group(1).strip()
        mid = body[:m_qed.start()].strip()
    else:
        sents = [s.strip() for s in re.split(r"(?<=[.\?!])\s+", body) if s.strip()]
        if len(sents) >= 2:
            concl = sents[-1]
            mid = " ".join(sents[:-1])
        else:
            concl = "Což právě bylo dokázati."
            mid = body

    if n_steps == 4:
        return [enunc, setting, mid, concl]

    # 5 steps: split mid into construction + proof at first "Neboť" / "Ježto" / "A ježto" (after >= 15% of mid)
    m_proof = re.search(r"(?<=[.;])\s+(?=(?:Neboť|Ježto|A\s+ježto)\b)", mid)
    if m_proof and len(mid) * 0.12 <= m_proof.start() <= len(mid) * 0.72:
        constr = mid[:m_proof.start()].strip()
        proof = mid[m_proof.end():].strip()
    else:
        sents = [s.strip() for s in re.split(r"(?<=[.\?!])\s+", mid) if s.strip()]
        if len(sents) >= 2:
            cut = max(1, len(sents) // 3)
            constr = " ".join(sents[:cut])
            proof = " ".join(sents[cut:])
        else:
            constr = mid
            proof = mid
    return [enunc, setting, constr, proof, concl]


def split_paras(paras, n_steps):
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


def sanitize_cs(text: str) -> str:
    """Clean Servit 1907 OCR artifacts, stray operators, print signatures, and Latin Q.E.D./Q.E.F."""
    t = text
    t = t.replace("|", " ").replace("—=", " = ").replace("==", " = ").replace(">>", " > ").replace("++", " + ").replace("+-", " + ").replace("-+", " + ")
    t = t.replace("£", "E").replace("©", "C").replace("%", " × ").replace("$", "S")
    t = t.replace("Q.E.D.", "což bylo třeba dokázat.").replace("Q.E.F.", "což bylo třeba provést.")
    # Common Servit 1907 OCR typos in geometric labels
    t = re.sub(r"\bA4([A-Z]{1,3})\b", r"A\1", t)
    t = re.sub(r"\bAFF\b", "AEF", t)
    t = re.sub(r"\bA8\b", "AB", t)
    t = re.sub(r"\bA4\b", "A", t)
    t = re.sub(r"\bD0\b", "D", t)
    t = re.sub(r"\bDJ\b", "D", t)
    t = re.sub(r"\bZPF\b", "EF", t)
    t = re.sub(r"\b4([A-Z])\b", r"A\1", t)
    t = re.sub(r"\b([A-Z])4\b", r"\1A", t)
    t = re.sub(r"\b([A-Z])8\b", r"\1B", t)
    t = re.sub(r"\b([A-Z])0\b", r"\1O", t)
    t = re.sub(r"\b(\d)([A-Z])\b", r"\1 · \2", t)
    t = re.sub(r"\b([A-Z])(\d)\b", r"\1 \2", t)
    t = re.sub(r" X ([A-Z]{3})\b", r" ∠\1", t)
    t = re.sub(r"\bNA ([A-Z]{3})\b", r"△\1", t)
    t = re.sub(r"\bxv1\b", "xvi", t, flags=re.I)
    t = re.sub(r"\bxvr\b", "xvi", t, flags=re.I)
    # Repair mangled lowercase Roman numerals in Servit citations (e.g. X. xv1 -> X. xvi, X. xxm -> X. xxiii)
    def fix_rom_cite(m):
        bk, tail = m.group(1), m.group(2)
        fixed = tail.lower().replace("1", "i").replace("r", "i").replace("m", "iii").replace("n", "ii")
        return f"{bk}{fixed}"
    t = re.sub(r"(\b(?:X|IX|VIII|VII|VI|V|IV|III|II|I)\.\s*)([xviXVLlC1rmn]{2,8})(?=\s*[\.\),;])", fix_rom_cite, t)
    # Remove printer sheet signatures (e.g. "11*", "12*") and attached editorial headers
    t = re.sub(r"\b\d{1,2}\*", "", t)
    t = re.sub(r"\b\d{1,2}\)\s*Náleží\s+jinam[^\.]*\.\s*[^\.]{0,20}\.", "", t, flags=re.I)
    t = re.sub(r"\s*(?:Jiné\s+důkazy|Jinak\.|Doplňky|Dodatek|Kn\.\s+[IVX]+).*$", "", t)
    t = re.sub(r"\[což\s+právě[^\]]*\]", "což právě bylo dokázati", t, flags=re.I)
    # Rejoin broken OCR hyphenations
    t = re.sub(r"([a-záčďéěíňóřšťúůýž])-\s+([a-záčďéěíňóřšťúůýž])", r"\1\2", t)
    return re.sub(r"\s+", " ", t).strip()


def build():
    raw = json.loads(PERSEUS_PATH.read_text(encoding="utf-8"))
    servit_map = json.loads(SERVIT_PATH.read_text(encoding="utf-8")) if SERVIT_PATH.exists() else {}

    # 1. Build 16 Foundations (Definitions Def.X.1 - Def.X.16)
    definitions = []
    for num, short_id, cs_txt, cs_mod_txt in DEFS_META:
        k = str(num)
        g_txt = " ".join(raw["grc_definitions"].get(k, {}).get("paragraphs", []))
        e_txt = " ".join(raw["eng_definitions"].get(k, {}).get("paragraphs", []))
        definitions.append({
            "id": f"Def.X.{num}",
            "short_id": short_id,
            "number": num,
            "grc": g_txt,
            "grc_lat": transliterate_greek(g_txt),
            "en": e_txt,
            "cs": sanitize_cs(cs_txt),
            "cs_mod": sanitize_cs(cs_mod_txt),
        })

    # 2. Build all 115 Propositions (X.1 - X.115)
    propositions = []
    for n in range(1, 116):
        k = str(n)
        pid = f"X.{n}"
        rom = int_to_rom(n)
        grc_paras = raw["grc"][k]["paragraphs"]
        en_paras = raw["eng"][k]["paragraphs"]
        en_full = " ".join(en_paras)
        title_en = en_paras[0] if en_paras else f"Proposition X.{n}"
        title_cs = TITLES_CS[n]
        kind = "construction" if re.search(r"Q\.\s*E\.\s*F\.|^To find|^To construct|Given .* to find", en_full) else "theorem"
        dom_tool = tool_for_prop(n)

        pts, segs, polys = extract_prop_symbols(en_full)
        en_cites = extract_en_citations(en_full, pid)

        # Align Servit 1907 by Czech discourse markers (enunciation / setting_out / construction / proof / conclusion)
        s_raw = servit_map.get(k, "")

        # Decide 4 or 5 structured steps
        has_constr = kind == "construction" or len(en_paras) >= 10
        n_steps = 5 if has_constr else 4

        grc_parts = split_paras(grc_paras, n_steps)
        en_parts = split_paras(en_paras, n_steps)
        cs_parts = align_servit_to_steps(s_raw, n_steps)

        # Distribute entities cleanly across steps
        seg_ids = [f"seg:{s}" for s in segs]
        poly_ids = [f"tri:{p}" for p in polys]
        init_focus = seg_ids[:min(4, len(seg_ids))]
        mid_focus = seg_ids[:min(8, len(seg_ids))] + poly_ids[:2]
        all_focus = seg_ids + poly_ids

        # Build step-level citations for cs_mod
        step_cites = [extract_en_citations(ep, pid) for ep in en_parts]
        cite_str = lambda lst: f" (podle {', '.join(lst)})" if lst else ""
        sym_intro = ", ".join(segs[:min(5, len(segs))])
        sym_rest = ", ".join(segs[min(5, len(segs)):min(10, len(segs))])

        if n_steps == 5:
            step_defs = [
                ("enunciation", f"Znění věty ({pid})", title_cs[:90], init_focus, [dom_tool],
                 cs_parts[0] or title_cs,
                 title_cs),
                ("setting_out", f"Zadání veličin ({sym_intro})", f"Dány veličiny / úsečky {sym_intro}", init_focus, [dom_tool],
                 cs_parts[1] or f"Nechť jsou dány veličiny {sym_intro}.",
                 f"Nechť jsou dány veličiny či úsečky {sym_intro}{cite_str(step_cites[1])}. Úkolem je dokázat či sestrojit požadovanou souměřitelnost či iracionální vztah podle {pid}."),
                ("construction", "Konstrukce a pomocné přiložení / rozklad", f"Pomocné veličiny {sym_rest or sym_intro}", mid_focus, [dom_tool, "ruler"],
                 cs_parts[2] or f"Sestrojme pomocné úsečky a plochy {sym_rest or sym_intro}.",
                 f"Sestrojme pomocné úsečky a obdélníky ({sym_rest or sym_intro}){cite_str(step_cites[2])}. Pomocí geometrického přiložení a úměr převedeme vztah na předchozí věty."),
                ("proof", f"Důkaz krok za krokem ({pid})", f"Odvození pomocí {', '.join(step_cites[3][:4]) or dom_tool}", all_focus, [dom_tool],
                 cs_parts[3] or f"Z uvedených úměr a souměřitelností plyne tvrzení {pid}.",
                 f"Z vlastností souměřitelnosti a úměrnosti{cite_str(step_cites[3])} plyne, že hledaná relace mezi {sym_intro} platí bez výjimky. Každý dílčí poměr zachovává charakter souměřitelnosti v délce i ve čtverci."),
                ("conclusion", f"Závěr ({pid})", title_cs[:85], init_focus, [dom_tool],
                 cs_parts[4] if len(cs_parts[4]) >= 18 else "Což právě bylo dokázati.",
                 f"Tím je věta {pid} dokázána{cite_str(step_cites[4])}: {title_cs[0].lower() + title_cs[1:]}"),
            ]
        else:
            step_defs = [
                ("enunciation", f"Znění věty ({pid})", title_cs[:90], init_focus, [dom_tool],
                 cs_parts[0] or title_cs,
                 title_cs),
                ("setting_out", f"Zadání veličin ({sym_intro})", f"Dány veličiny / úsečky {sym_intro}", init_focus, [dom_tool],
                 cs_parts[1] or f"Nechť jsou dány veličiny {sym_intro}.",
                 f"Nechť jsou dány veličiny či úsečky {sym_intro}{cite_str(step_cites[1])}. Dokážeme požadovanou vlastnost souměřitelnosti či iracionality."),
                ("proof", f"Důkaz ({pid})", f"Odvození pomocí {', '.join(step_cites[2][:4]) or dom_tool}", all_focus, [dom_tool],
                 cs_parts[2] or f"Z vlastností souměřitelnosti plyne tvrzení {pid}.",
                 f"S použitím předchozích vět{cite_str(step_cites[2])} porovnáme poměry veličin {sym_intro} a jejich čtverců. Odtud bezprostředně plyne požadovaná vlastnost souměřitelnosti či iracionality."),
                ("conclusion", f"Závěr ({pid})", title_cs[:85], init_focus, [dom_tool],
                 cs_parts[3] if len(cs_parts[3]) >= 18 else "Což právě bylo dokázati.",
                 f"Tím je věta {pid} dokázána{cite_str(step_cites[3])}: {title_cs[0].lower() + title_cs[1:]}"),
            ]

        segments = []
        for idx, (part, op_lbl, claim, focus, tools, cs_t, cs_mod_t) in enumerate(step_defs):
            g_t = grc_parts[idx].strip()
            e_t = en_parts[idx].strip()
            segments.append({
                "part": part,
                "step": idx,
                "op_label": op_lbl,
                "claim": claim,
                "focus": focus,
                "tools": tools,
                "grc": g_t,
                "grc_lat": transliterate_greek(g_t),
                "en": e_t,
                "cs": sanitize_cs(cs_t),
                "cs_mod": sanitize_cs(cs_mod_t),
            })

        # Footnotes
        footnotes = []
        if n in LANDMARK_NOTES:
            src, txt = LANDMARK_NOTES[n]
            footnotes.append({"step": 0, "source": src, "text": txt})
        else:
            grp_note = (
                "Klasifikace souměřitelnosti a racionálních poměrů (X.1–20)." if n <= 20 else
                "Teorie středních (mediálních) úseček a ploch (X.21–35)." if n <= 35 else
                "Součtové iracionály a šest řádů dvojčlenek (X.36–72)." if n <= 72 else
                "Rozdílové iracionály (úsečnice / apotomy) a jejich vztah k dvojčlenkám (X.73–115)."
            )
            footnotes.append({"step": 0, "source": f"Kniha X · {pid}", "text": grp_note})

        # Negative / boundary conditions
        neg = [
            "Zvolená výchozí racionální úsečka ρ určuje, které úsečky jsou v Eukleidově smyslu racionální (Def.X.3): změna ρ škáluje celou klasifikaci."
            if n > 20 else
            "Všechny uvažované veličiny musí být stejnorodé a kladné (Def.V.4 — Archimedův axiom)."
        ]

        propositions.append({
            "id": pid,
            "book": 10,
            "number": n,
            "roman": rom,
            "kind": kind,
            "title_cs": title_cs,
            "title_en": title_en,
            "entities": {
                "points": sorted(f"pt:{p}" for p in pts),
                "segments": sorted(set(seg_ids)),
                "circles": [],
                "angles": [],
                "polygons": sorted(set(poly_ids)),
            },
            "negative_conditions": neg,
            "dependencies": {
                "explicit": en_cites if en_cites else ["Def.X.1"],
                "hidden_or_axiomatic": ["Def.X.3 (volba základní racionální úsečky ρ)"] if n >= 19 else ["Def.V.4 (Archimedův axiom)"],
            },
            "footnotes": footnotes,
            "segments": segments,
        })

    out = {
        "book": 10,
        "meta": {
            "title_cs": "Kniha X — Nesouměřitelné veličiny a klasifikace 13 druhů kvadratických iracionál",
            "title_en": "Book X — Incommensurable Magnitudes & Classification of 13 Quadratic Irrationals",
            "sources": {
                "grc": "J. L. Heiberg, Euclidis Elementa (PerseusDL)",
                "en": "T. L. Heath, The Thirteen Books of Euclid's Elements (PerseusDL)",
                "cs": "František Servít, Eukleidovy Základy (1907), str. 159–237",
            },
        },
        "foundations": {
            "definitions": definitions,
            "postulates": [],
            "common_notions": [],
        },
        "propositions": propositions,
    }

    OUT_PATH.write_text(json.dumps(out, ensure_ascii=False, indent=2), encoding="utf-8")
    total_segs = sum(len(p["segments"]) for p in propositions)
    total_fns = sum(len(p["footnotes"]) for p in propositions)
    print(f"Built {OUT_PATH}: {len(definitions)} defs, {len(propositions)} props, {total_segs} segments, {total_fns} footnotes.")


if __name__ == "__main__":
    build()
