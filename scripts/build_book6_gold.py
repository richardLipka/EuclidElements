"""
Gold-standard builder for Book VI (Plane Similarity & Applications of Proportions: 4 Definitions + 33 Propositions VI.1–VI.33).
Combines:
  - Authentic Perseus Heiberg Greek (`grc`) + scholarly transliteration (`grc_lat`) + Heath English (`en`)
  - Clean, verified František Servít (1907) Czech (`cs`) from OCR pages 45R–55R
  - Modernized Czech (`cs_mod`), atomic decomposition of all long proofs (`op_label`, `claim`, `focus`, `tools`),
    scholarly footnotes, negative conditions, dependencies, and geometric entities.
"""
import json
import re
from pathlib import Path

from greek_translit import transliterate_greek

PERSEUS_PATH = Path("data/book6_grc_eng.json")
OUT_PATH = Path("data/book6_aligned.json")

ROMANS = [
    "", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X",
    "XI", "XII", "XIII", "XIV", "XV", "XVI", "XVII", "XVIII", "XIX", "XX",
    "XXI", "XXII", "XXIII", "XXIV", "XXV", "XXVI", "XXVII", "XXVIII", "XXIX", "XXX",
    "XXXI", "XXXII", "XXXIII"
]

DEFS_CS = {
    1: (
        "Útvary přímkové jsou si podobny, které mají úhly jednotlivě stejné a strany při stejných úhlech úměrné.",
        "Dva mnohoúhelníky jsou si podobné, jestliže mají odpovídající úhly po řadě shodné a strany přilehlé ke shodným úhlům úměrné."
    ),
    2: (
        "Zvratné (reciproké) jsou útvary, když v jednom i druhém z nich přední i zadní poměry jsou.",
        "Dva útvary jsou v obrácené úměrnosti (reciproké), jestliže jejich odpovídající strany tvoří úměru s prohozeným pořadím (a₁ : a₂ = b₂ : b₁); moderní edice tuto definici považují za pozdní vsuvku."
    ),
    3: (
        "Pravíme, že přímka jest rozdělena poměrem krajním a středním, když větší úsečka má se k menší jako celá k větší.",
        "Úsečka je rozdělena v krajním a středním poměru (zlatým řezem), jestliže celá úsečka má k větší části stejný poměr jako větší část k menší: AB : AE = AE : EB."
    ),
    4: (
        "Výškou každého útvaru jest kolmice vedená od temene k základně.",
        "Výškou rovinného útvaru je kolmice spuštěná z jeho vrcholu (temene) na přímku základny."
    ),
}

# Curated Gold Book VI Propositions (VI.1–VI.33)
PROPS = {
    1: {
        "title_cs": "Trojúhelníky a rovnoběžníky o téže výšce mají obsahy v poměru svých základen.",
        "title_en": "Triangles and parallelograms which are under the same height are to one another as their bases.",
        "kind": "theorem",
        "neg": ["Trojúhelníky a rovnoběžníky musí mít shodnou výšku (ležet mezi týmiž rovnoběžkami)."],
        "deps_exp": ["Def.V.5", "I.34", "I.38", "V.11", "V.15"],
        "deps_hid": ["I.3"],
        "footnotes": [
            {"step": 0, "source": "Klíčový most mezi Knihou V a VI", "text": "VI.1 je první aplikací Eudoxova kritéria (Def. V.5) v geometrii: platí i pro nesouměřitelné základny bez nutnosti společné míry."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "△ABC : △ACD = BC : CD = EC : CF", [], [],
             "Trojúhelníky a rovnoběžníky mající stejnou výšku mají se k sobě jako základny.",
             "Trojúhelníky a rovnoběžníky o téže výšce mají obsahy v témže poměru jako jejich základny."),
            ("setting_out", "Zadání trojúhelníků ABC, ACD a rovnoběžníků EC, CF", "Stejná výška, základny BC, CD", ["tri:ABC", "tri:ACD", "tri:EC", "tri:CF", "seg:BC", "seg:CD"], ["ruler"],
             "Buďtež trojúhelníky ABC, ACD a rovnoběžníky EC, CF o téže výšce AC; pravím, že základna BC má se k CD jako △ABC k △ACD a rovnoběžník EC k rovnoběžníku CF.",
             "Nechť trojúhelníky ABC, ACD a rovnoběžníky EC, CF mají tutéž výšku; tvrdím, že BC : CD = △ABC : △ACD = EC : CF."),
            ("construction", "Nanesení násobků základen BG, GH a DK, KL", "HC = m·BC, CL = n·CD", ["seg:BG", "seg:GH", "seg:DK", "seg:KL", "seg:AG", "seg:AH", "seg:AK", "seg:AL"], ["ruler", "transferSeg", "equimultiple"],
             "Nuže prodlužme BD na obě strany do bodů H, L a mějme BG, GH za rovné základně BC a několik základně CD za rovné, tj. DK, KL, a veďme spojnice AG, AH, AK, AL.",
             "Prodlužme základnu BD na obě strany do H a L, nanesme libovolný počet úseček BG, GH rovných BC a jiný libovolný počet DK, KL rovných CD (I.3) a spojme AG, AH, AK, AL."),
            ("proof", "Eudoxovo kritérium (Def. V.5) pro △AHC a △ALC", "HC ⋚ CL ⇔ △AHC ⋚ △ALC ⇒ BC : CD = △ABC : △ACD", ["tri:AHC", "tri:ALC", "seg:HC", "seg:CL"], ["equimultiple", "ratioDef5"],
             "A ježto CB = BG = GH, také △AHG = △AGB = △ABC (I. XXXVIII.). Tedy jakým násobkem základny BC je základna HC, takovým násobkem trojúhelníku ABC je též △AHC. Z téže příčiny ovšem, jakým násobkem základny CD jest LC, takovým násobkem trojúhelníku ACD je též △ALC; a jest-li HC = CL, též △AHC = △ACL, a jest-li HC > CL, též △AHC > △ACL, a jest-li HC < CL, též △AHC < △ACL. Tedy BC : CD = △ABC : △ACD.",
             "Podle I.38 mají trojúhelníky na shodných základnách mezi týmiž rovnoběžkami stejný obsah, takže △AHC a HC jsou stejnými násobky △ABC a BC, a obdobně △ALC a LC stejnými násobky △ACD a CD. Současně platí HC ⋚ CL ⇔ △AHC ⋚ △ALC, odkud podle Def. V.5 plyne BC : CD = △ABC : △ACD."),
            ("proof", "Přenos na rovnoběžníky EC a CF (I.34, V.15)", "EC = 2·△ABC, CF = 2·△ACD ⇒ BC : CD = EC : CF", ["tri:EC", "tri:CF", "tri:ABC", "tri:ACD"], ["ratioTrans"],
             "A ježto EC = 2 △ABC a FC = 2 △ACD (I. XXXIV.) a části mají se k sobě jako stejné násobky, tedy △ABC : △ACD = EC : FC. Ježto ovšem bylo dokázáno, že BC : CD = △ABC : △ACD a △ABC : △ACD = EC : CF, tedy též BC : CD = EC : FC.",
             "Protože podle I.34 platí EC = 2·△ABC a CF = 2·△ACD, mají podle V.15 i rovnoběžníky týž poměr EC : CF = △ABC : △ACD, a podle V.11 tedy BC : CD = EC : CF."),
            ("conclusion", "Závěr", "BC : CD = △ABC : △ACD = EC : CF", ["seg:BC", "seg:CD", "tri:ABC", "tri:ACD"], ["ratioDef5"],
             "Tedy trojúhelníky a rovnoběžníky mající stejnou výšku — —.",
             "Trojúhelníky a rovnoběžníky o téže výšce mají tedy obsahy v témže poměru jako jejich základny, což bylo třeba dokázat.")
        ]
    },
    2: {
        "title_cs": "Rovnoběžka vedená v trojúhelníku k jedné straně dělí zbývající dvě strany úměrně; a obráceně, dělí-li přímka dvě strany úměrně, je rovnoběžná se třetí stranou.",
        "title_en": "If a straight line be drawn parallel to one of the sides of a triangle, it will cut the sides of the triangle proportionally; and, if the sides of the triangle be cut proportionally, the line joining the points of section will be parallel to the remaining side of the triangle.",
        "kind": "theorem",
        "neg": ["V obrácené větě musí dělicí body D, E ležet na stranách AB, AC ve stejnolehlém pořadí."],
        "deps_exp": ["I.37", "I.39", "V.7", "V.9", "V.11", "VI.1"],
        "deps_hid": [],
        "footnotes": [
            {"step": 0, "source": "Základní věta o podobnosti", "text": "Tato věta (často zvaná věta o dělení stran trojúhelníku rovnoběžkou) je bezprostředním pilířem celé teorie podobnosti v Knize VI."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "DE ∥ BC ⇔ BD : DA = CE : EA", [], [],
             "Když se v trojúhelníku zřídí k jedné straně rovnoběžka, protne strany (druhé) trojúhelníku úměrně; a když se strany trojúhelníku protnou úměrně, spojnice průsečíků bude rovnoběžkou (třetí) strany trojúhelníku.",
             "Přímka rovnoběžná s jednou stranou trojúhelníku dělí ostatní dvě strany úměrně; a naopak, dělí-li přímka dvě strany trojúhelníku úměrně, je rovnoběžná se třetí stranou."),
            ("setting_out", "Zadání △ABC a rovnoběžky DE ∥ BC", "Spojení pomocných úseček BE, CD", ["tri:ABC", "seg:DE", "seg:BC", "seg:BE", "seg:CD"], ["ruler", "parallel"],
             "Nuže veďme v △ABC k jedné straně BC rovnoběžku DE; pravím, že BD : DA = CE : EA. Nuže veďme spojnice BE, CD.",
             "Nechť v trojúhelníku ABC je DE ∥ BC; spojme BE a CD. Tvrdím, že BD : DA = CE : EA."),
            ("proof", "Přímý směr: DE ∥ BC ⇒ BD : DA = CE : EA", "△BDE = △CDE (I.37) ⇒ BD : DA = CE : EA (VI.1)", ["tri:BDE", "tri:CDE", "tri:ADE", "seg:BD", "seg:DA", "seg:CE", "seg:EA"], ["thalesParallel", "ratioTrans"],
             "Tedy △BDE = △CDE, neboť jsou na téže základně DE a mezi týmiž rovnoběžkami DE, BC. Jiná pak jakási veličina jest △ADE. Stejné však veličiny mají k témuž týž poměr; tedy △BDE : △ADE = △CDE : △ADE. Avšak △BDE : △ADE = BD : DA; neboť majíce touž výškou kolmici vedenou z E k AB mají se k sobě jako základny. Z téže příčiny ovšem △CDE : △ADE = CE : EA; tedy též BD : DA = CE : EA.",
             "Protože DE ∥ BC, mají △BDE a △CDE stejný obsah (I.37), takže podle V.7 platí △BDE : △ADE = △CDE : △ADE. Podle VI.1 (společná výška) však △BDE : △ADE = BD : DA a △CDE : △ADE = CE : EA; tedy podle V.11 je BD : DA = CE : EA."),
            ("proof", "Obrácený směr: BD : DA = CE : EA ⇒ DE ∥ BC", "△BDE = △CDE (V.9) ⇒ DE ∥ BC (I.39)", ["tri:BDE", "tri:CDE", "seg:DE", "seg:BC"], ["thalesParallel"],
             "Ale buďte již strany AB, AC trojúhelníku ABC proťaty úměrně, BD : DA = CE : EA, a vedena spojnice DE; pravím, že jest DE ∥ BC. Neboť vykonáme-li touž úpravu, ježto BD : DA = CE : EA, avšak BD : DA = △BDE : △ADE a CE : EA = △CDE : △ADE, tedy též △BDE : △ADE = △CDE : △ADE. Tedy △BDE i △CDE mají k △ADE týž poměr. Tedy △BDE = △CDE; a jsou na téže základně DE. Stejné však trojúhelníky a na téže základně jsou též mezi týmiž rovnoběžkami. Tedy DE ∥ BC.",
             "Naopak platí-li BD : DA = CE : EA, pak podle VI.1 a V.11 platí △BDE : △ADE = △CDE : △ADE, odkud podle V.9 mají △BDE a △CDE stejný obsah. Protože leží na téže základně DE a na téže straně, je podle I.39 DE ∥ BC."),
            ("conclusion", "Závěr", "DE ∥ BC ⇔ BD : DA = CE : EA", ["seg:DE", "seg:BC"], ["thalesParallel"],
             "Když se tedy v trojúhelníku zřídí k jedné straně — —.",
             "Přímka DE je tedy rovnoběžná se stranou BC právě tehdy, když dělí strany AB a AC úměrně, což bylo třeba dokázat.")
        ]
    },
    3: {
        "title_cs": "Osa vnitřního úhlu trojúhelníku dělí protější stranu v poměru přilehlých stran (a obráceně).",
        "title_en": "If an angle of a triangle be bisected and the straight line cutting the angle cut the base also, the segments of the base will have the same ratio as the remaining sides of the triangle; and, if the segments of the base have the same ratio as the remaining sides of the triangle, the straight line joined from the vertex to the point of section will bisect the angle of the triangle.",
        "kind": "theorem",
        "neg": ["Platí pro každý vnitřní úhel trojúhelníku ABC (při AE = AC)."],
        "deps_exp": ["I.6", "I.29", "I.31", "V.9", "VI.2"],
        "deps_hid": [],
        "footnotes": [
            {"step": 0, "source": "Věta o ose úhlu", "text": "Klasická věta o ose úhlu trojúhelníku: BD : DC = BA : AC."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "∠BAD = ∠CAD ⇔ BD : DC = BA : AC", [], [],
             "Když se úhel trojúhelníku (na temeni) rozpůlí a přímka úhel rozpolující seče též základnu, úsečky základny budou míti týž poměr jako zbývající strany trojúhelníku; a mají-li úsečky základny týž poměr jako zbývající strany trojúhelníku, přímka vedená od vrcholu k průsečíku bude úhel trojúhelníku rozpolovati.",
             "Osa úhlu trojúhelníku dělí protější stranu na úsečky v témže poměru, jako jsou přilehlé strany; a obráceně, dělí-li přímka z vrcholu základnu v poměru přilehlých stran, půlí tento úhel."),
            ("setting_out", "Zadání △ABC, osy AD a rovnoběžky CE ∥ DA", "CE ∥ AD, prodloužení BA do E", ["tri:ABC", "seg:AD", "seg:CE", "seg:AE", "angle:BAD", "angle:CAD"], ["bisectAngle", "parallel", "ruler"],
             "Trojúhelníkem buď ABC a ∠BAC buď přímkou AD rozpůlen; pravím, že BD : CD = BA : AC. Nuže veďme z bodu C k DA rovnoběžku CE a prodlužme BA do E.",
             "Nechť AD půlí úhel ∠BAC v trojúhelníku ABC. Bodem C veďme přímku CE rovnoběžnou s AD (I.31) a prodlužme BA do průsečíku E."),
            ("proof", "Přímý směr: AE = AC ⇒ BD : DC = BA : AC", "∠ACE = ∠AEC ⇒ AE = AC; VI.2 ⇒ BD : DC = BA : AC", ["seg:AE", "seg:AC", "seg:BD", "seg:DC", "seg:BA"], ["parallelAngles", "thalesParallel"],
             "A ježto rovnoběžky AD, EC proťala přímka AC, tedy ∠ACE = ∠CAD. Avšak ∠CAD vzat za stejný s ∠BAD, tedy též ∠BAD = ∠ACE. Dále, ježto rovnoběžky AD, EC proťala přímka BAE, vnější ∠BAD = ∠AEC vnitřnímu. Dokázáno pak, že též ∠ACE = ∠BAD, tedy též ∠ACE = ∠AEC; pročež i strana AE = AC. A ježto v △BCE k jedné straně EC vedena rovnoběžka AD, tedy BD : DC = BA : AE (VI. II.). Avšak AE = AC; tedy BD : DC = BA : AC.",
             "Podle I.29 platí pro střídavé úhly ∠ACE = ∠CAD a pro souhlasné ∠AEC = ∠BAD. Protože ∠BAD = ∠CAD, je ∠ACE = ∠AEC, tedy AE = AC (I.6). V △BCE je AD ∥ CE, takže podle VI.2 platí BD : DC = BA : AE = BA : AC."),
            ("proof", "Obrácený směr: BD : DC = BA : AC ⇒ ∠BAD = ∠CAD", "BA : AC = BA : AE ⇒ AC = AE ⇒ ∠BAD = ∠CAD", ["seg:AC", "seg:AE", "angle:BAD", "angle:CAD"], ["thalesParallel", "parallelAngles"],
             "Ale buď již BD : DC = BA : AC a veďme spojnici AD; pravím, že přímka AD ∠BAC půlí. Neboť vykonáme-li touž úpravu, ježto BD : DC = BA : AC, ale též BD : DC = BA : AE, neboť v △BCE jest EC ∥ AD; tedy BA : AC = BA : AE. Tedy AC = AE; pročež i ∠AEC = ∠ACE. Avšak ∠AEC = ∠BAD vnějšímu. Úhel však ∠ACE = ∠CAD střídavému; tedy též ∠BAD = ∠CAD. Tedy přímkou AD ∠BAC rozpůlen.",
             "Naopak platí-li BD : DC = BA : AC, pak z VI.2 plyne BA : AE = BD : DC = BA : AC, odkud podle V.9 je AE = AC, tedy ∠AEC = ∠ACE (I.5), a podle I.29 proto ∠BAD = ∠CAD."),
            ("conclusion", "Závěr", "∠BAD = ∠CAD ⇔ BD : DC = BA : AC", ["seg:AD", "seg:BD", "seg:DC"], ["thalesParallel"],
             "Když se tedy (na temeni) úhel v trojúhelníku rozpůlí — —.",
             "Přímka AD tedy půlí úhel ∠BAC právě tehdy, když dělí základnu BC v poměru přilehlých stran BA : AC, což bylo třeba dokázat.")
        ]
    },
    4: {
        "title_cs": "V rovnoúhlých trojúhelnících jsou odpovídající strany při stejných úhlech úměrné (věta uu o podobnosti trojúhelníků).",
        "title_en": "In equiangular triangles the sides about the equal angles are proportional, and those are corresponding sides which subtend the equal angles.",
        "kind": "theorem",
        "neg": ["Trojúhelníky musí mít shodné všechny tři dvojice úhlů (postačí dvě dvojice podle I.32)."],
        "deps_exp": ["I.Post.5", "I.17", "I.28", "I.34", "V.16", "V.22", "VI.2"],
        "deps_hid": [],
        "footnotes": [
            {"step": 0, "source": "Věta uu o podobnosti", "text": "Základní kritérium podobnosti trojúhelníků: stačí shodnost úhlů, úměrnost stran pak plyne z rovnoběžnosti a VI.2."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "△ABC ~ △DCE (uu) ⇒ AB : BC = DC : CE", [], [],
             "V stejnoúhlých trojúhelnících úměrné jsou strany při stejných úhlech i stejnolehlé, které leží proti stejným úhlům.",
             "V trojúhelnících se shodnými úhly jsou strany při shodných úhlech úměrné a odpovídají si strany ležící proti shodným úhlům."),
            ("setting_out", "Zadání rovnoúhlých △ABC a △DCE", "∠B = ∠DCE, ∠A = ∠D, ∠ACB = ∠E", ["tri:ABC", "tri:DCE"], ["ruler"],
             "Stejnoúhlými trojúhelníky buďtež ABC, DCE a buď ∠ABC = ∠DCE, ∠BAC = ∠CDE, ∠ACB = ∠CED; pravím, že v trojúhelnících ABC, DCE úměrné jsou strany při stejných úhlech i stejnolehlé, které leží proti stejným úhlům.",
             "Nechť trojúhelníky ABC a DCE mají po řadě shodné úhly; tvrdím, že strany při shodných úhlech jsou úměrné."),
            ("construction", "Přiložení BC, CE v přímce a prodloužení BA, ED do F", "Průsečík F podle Post. 5", ["seg:BC", "seg:CE", "seg:BF", "seg:EF"], ["ruler"],
             "Nuže BC buď s CE v přímce. A ježto (∠ABC + ∠ACB) < 2 R a ∠ACB = ∠DEC, tedy (∠ABC + ∠DEC) < 2 R, pročež BA, ED prodloužením se setkají. Buďte prodlouženy a stýkejte se v F.",
             "Přiložme trojúhelníky tak, aby BC a CE ležely v přímce. Protože ∠ABC + ∠DEC < 2R (I.17), protnou se podle Post. 5 prodloužené přímky BA a ED v bodě F."),
            ("proof", "Rovnoběžník FACD a aplikace VI.2 v △FBE", "BF ∥ CD, AC ∥ FE ⇒ FA = DC, AC = FD ⇒ AB:BC = DC:CE", ["tri:FACD", "seg:FA", "seg:DC", "seg:AC", "seg:FD", "seg:AB", "seg:BC", "seg:CE", "seg:DE"], ["thalesParallel", "alternando", "exAequali", "simAA"],
             "A ježto ∠DCE = ∠ABC, jest BF ∥ CD. Dále, ježto ∠ACB = ∠DEC, jest AC ∥ FE. Tedy FACD jest rovnoběžník; pročež FA = DC, AC = FD. A ježto v △FBE vedena k FE rovnoběžka AC, tedy BA : AF = BC : CE. Avšak AF = CD; tedy BA : CD = BC : CE a střídavě AB : BC = DC : CE. Dále, ježto CD ∥ BF, tedy BC : CE = FD : DE. Avšak FD = AC, tedy BC : CE = AC : DE a střídavě BC : CA = CE : ED. Ježto tedy dokázáno, že AB : BC = DC : CE a BC : CA = CE : ED, stejnořadně tedy BA : AC = CD : DE (V. XXII.).",
             "Podle I.28 platí BF ∥ CD a AC ∥ FE, takže FACD je rovnoběžník s FA = DC a AC = FD (I.34). Podle VI.2 v △FBE platí BA : AF = BC : CE, tedy BA : CD = BC : CE a střídavě (V.16) AB : BC = DC : CE. Obdobně z CD ∥ BF plyne BC : CA = CE : ED, a podle V.22 (ex aequali) i BA : AC = CD : DE."),
            ("conclusion", "Závěr", "AB:BC = DC:CE, BC:CA = CE:ED, BA:AC = CD:DE", ["tri:ABC", "tri:DCE"], ["simAA"],
             "Tedy v stejnoúhlých trojúhelnících úměrné jsou strany — —.",
             "Strany rovnoúhlých trojúhelníků při shodných úhlech jsou tedy úměrné, což bylo třeba dokázat.")
        ]
    },
    5: {
        "title_cs": "Mají-li dva trojúhelníky úměrné všechny tři páry stran, jsou si podobné (věta sss o podobnosti trojúhelníků).",
        "title_en": "If two triangles have their sides proportional, the triangles will be equiangular and will have those angles equal which the corresponding sides subtend.",
        "kind": "theorem",
        "neg": ["Poměry všech tří dvojic stran musí být stejné: AB : DE = BC : EF = CA : FD."],
        "deps_exp": ["I.8", "I.23", "I.32", "V.9", "V.11", "VI.4"],
        "deps_hid": [],
        "footnotes": [
            {"step": 0, "source": "Věta sss o podobnosti", "text": "Obrácení věty VI.4: nad stranou EF sestrojíme pomocný trojúhelník △GEF rovnoúhlý s △ABC a dokážeme, že je shodný s △DEF (I.8)."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "AB:BC = DE:EF ∧ BC:CA = EF:FD ⇒ △ABC ~ △DEF", [], [],
             "Když mají dva trojúhelníky strany úměrné, budou ty trojúhelníky stejnoúhlé a budou míti ty úhly stejné, proti nimž leží stejnolehlé strany.",
             "Mají-li dva trojúhelníky úměrné strany, jsou rovnoúhlé (podobné) a shodné úhly leží proti odpovídajícím stranám."),
            ("setting_out", "Zadání △ABC a △DEF s úměrnými stranami", "AB:BC = DE:EF, BC:CA = EF:FD, BA:AC = ED:DF", ["tri:ABC", "tri:DEF"], ["ratioDef5"],
             "Buďtež ABC, DEF trojúhelníky majícími úměrné strany, totiž AB : BC = DE : EF a BC : CA = EF : FD a též BA : AC = ED : DF; pravím, že △ABC je stejnoúhlý s △DEF.",
             "Nechť △ABC a △DEF mají úměrné všechny tři páry stran; tvrdím, že mají shodné odpovídající úhly."),
            ("construction", "Sestrojení pomocného △GEF na EF (I.23)", "∠FEG = ∠ABC, ∠EFG = ∠ACB ⇒ ∠G = ∠A", ["tri:GEF", "seg:EF", "seg:EG", "seg:FG"], ["copyAngle"],
             "Nuže sestrojme na přímce EF v bodech na ní E, F ∠FEG = ∠ABC a ∠EFG = ∠ACB; tedy zbývající ∠A = ∠G.",
             "Na straně EF sestrojme podle I.23 pomocný trojúhelník △GEF s úhly ∠FEG = ∠ABC a ∠EFG = ∠ACB (tedy i ∠G = ∠A podle I.32)."),
            ("proof", "Porovnání přes VI.4 a shodnost sss (I.8)", "GE = DE, GF = DF ⇒ △DEF ≅ △GEF ⇒ △ABC ~ △DEF", ["tri:DEF", "tri:GEF", "seg:DE", "seg:GE", "seg:DF", "seg:GF"], ["simAA", "congrSSS", "simSSS"],
             "Tedy △ABC je stejnoúhlý s △EGF. Pročež v trojúhelnících ABC, EGF strany při stejných úhlech jsou úměrné; tedy AB : BC = GE : EF. Avšak dáno jest, že AB : BC = DE : EF; tedy DE : EF = GE : EF. Pročež DE = GE. Z téže příčiny ovšem i DF = GF. Ježto tedy DE = GE a společnou EF a základna DF = FG, tedy △DEF = △GEF i ostatní úhly rovny ostatním úhlům; tedy ∠ABC = ∠DEF, ∠ACB = ∠DFE a ∠A = ∠D.",
             "Podle VI.4 platí AB : BC = GE : EF; protože však AB : BC = DE : EF, plyne z V.11 a V.9 rovnost DE = GE, a obdobně DF = GF. Trojúhelníky △DEF a △GEF jsou proto shodné podle I.8 (sss), takže △DEF má stejné úhly jako △GEF, tedy i jako △ABC."),
            ("conclusion", "Závěr", "△ABC ~ △DEF (sss)", ["tri:ABC", "tri:DEF"], ["simSSS"],
             "Když tedy mají dva trojúhelníky strany úměrné — —.",
             "Trojúhelníky ABC a DEF jsou tedy rovnoúhlé a podobné, což bylo třeba dokázat.")
        ]
    },
    6: {
        "title_cs": "Mají-li dva trojúhelníky jeden úhel shodný a strany, které jej svírají, úměrné, jsou si podobné (věta sus o podobnosti).",
        "title_en": "If two triangles have one angle equal to one angle and the sides about the equal angles proportional, the triangles will be equiangular and will have those angles equal which the corresponding sides subtend.",
        "kind": "theorem",
        "neg": ["Shodný úhel musí být sevřen právě úměrnými stranami."],
        "deps_exp": ["I.4", "I.23", "I.32", "V.9", "VI.4"],
        "deps_hid": [],
        "footnotes": [
            {"step": 0, "source": "Věta sus o podobnosti", "text": "Obdoba věty I.4 pro podobnost: pomocný trojúhelník △DGF sestrojený na DF je shodný s △DEF podle I.4 (sus)."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "∠A = ∠D ∧ BA : AC = ED : DF ⇒ △ABC ~ △DEF", [], [],
             "Když mají dva trojúhelníky po jednom úhlu stejném a strany při stejných úhlech úměrné, ty trojúhelníky budou stejnoúhlé a budou míti ty úhly stejné, proti nimž leží stejnolehlé strany.",
             "Mají-li dva trojúhelníky jeden úhel shodný a strany přilehlé k němu úměrné, jsou si podobné."),
            ("setting_out", "Zadání △ABC, △DEF s ∠A = ∠D a BA:AC = ED:DF", "Shodný úhel a úměrné přilehlé strany", ["tri:ABC", "tri:DEF"], ["ratioDef5"],
             "Buďtež ABC, DEF trojúhelníky majícími jeden úhel BAC jednomu úhlu EDF rovný a při stejných úhlech úměrné strany, tak že BA : AC = ED : DF; pravím, že △ABC je s △DEF stejnoúhlý.",
             "Nechť ∠BAC = ∠EDF a BA : AC = ED : DF; tvrdím, že △ABC a △DEF jsou rovnoúhlé."),
            ("construction", "Sestrojení pomocného △DGF na DF (I.23)", "∠FDG = ∠BAC, ∠DFG = ∠ACB", ["tri:DGF", "seg:DF", "seg:DG", "seg:GF"], ["copyAngle"],
             "Nuže buď sestrojen na přímce DF a v bodech na ní D, F ∠FDG = ∠BAC a ∠DFG = ∠ACB; tedy zbývající ∠B = ∠G.",
             "Na straně DF sestrojme pomocný △DGF s úhly ∠FDG = ∠BAC a ∠DFG = ∠ACB (I.23)."),
            ("proof", "Poměr přes VI.4 a shodnost sus (I.4)", "GD = ED ⇒ △DEF ≅ △DGF ⇒ △ABC ~ △DEF", ["tri:DEF", "tri:DGF", "seg:ED", "seg:GD"], ["simAA", "congrSAS", "simSAS"],
             "Tedy △ABC je s △DGF stejnoúhlý. Tedy BA : AC = GD : DF. Dáno však, že BA : AC = ED : DF; tedy též ED : DF = GD : DF. Pročež ED = DG a společnou DF i ∠EDF = ∠GDF; tedy základna EF = GF a △DEF = △DGF i ostatní úhly rovny ostatním; tedy ∠ACB = ∠DFE a ∠B = ∠E.",
             "Podle VI.4 platí BA : AC = GD : DF = ED : DF, odkud podle V.9 je GD = ED. Protože navíc DF je společná a ∠EDF = ∠GDF, jsou △DEF a △DGF shodné podle I.4 (sus), takže △DEF má stejné úhly jako △ABC."),
            ("conclusion", "Závěr", "△ABC ~ △DEF (sus)", ["tri:ABC", "tri:DEF"], ["simSAS"],
             "Když tedy mají dva trojúhelníky po jednom úhlu — —.",
             "Trojúhelníky ABC a DEF jsou tedy rovnoúhlé a podobné, což bylo třeba dokázat.")
        ]
    },
    7: {
        "title_cs": "Mají-li dva trojúhelníky jeden úhel shodný, strany při jiném úhlu úměrné a zbývající úhly oba ostré (nebo oba neostré), jsou si podobné (věta ssu o podobnosti).",
        "title_en": "If two triangles have one angle equal to one angle, the sides about other angles proportional, and the remaining angles either both less or both not less than a right angle, the triangles will be equiangular and will have those angles equal, the sides about which are proportional.",
        "kind": "theorem",
        "neg": ["Bez podmínky, že oba zbývající úhly C, F jsou ostré nebo oba ≥ 90°, existují dva nepodobné trojúhelníky (dvojznačný případ ssu)."],
        "deps_exp": ["I.5", "I.13", "I.17", "I.23", "V.9", "VI.4"],
        "deps_hid": [],
        "footnotes": [
            {"step": 0, "source": "Podmínka jednoznačnosti ssu", "text": "Věta VI.7 ošetřuje klasický dvojznačný případ ssu tím, že vyloučí, aby jeden z úhlů C, F byl ostrý a druhý tupý."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "∠A = ∠D, AB:BC = DE:EF, C,F oba < R (či ≥ R) ⇒ △ABC ~ △DEF", [], [],
             "Když mají dva trojúhelníky po jednom úhlu stejném, strany pak při jiných úhlech úměrné, z ostatních pak úhlů jeden i druhý zároveň buď menší nebo nemenší pravého, stejnoúhlé budou ty trojúhelníky a stejné budou míti ty úhly, při nichž úměrné jsou strany.",
             "Mají-li dva trojúhelníky jeden úhel shodný, strany při druhém úhlu úměrné a zbývající třetí úhly jsou buď oba ostré, nebo oba neostré, pak jsou tyto trojúhelníky podobné."),
            ("setting_out", "Zadání △ABC, △DEF a spor ∠ABC > ∠DEF", "Sestrojení ∠ABG = ∠DEF na AB", ["tri:ABC", "tri:DEF", "tri:ABG", "seg:BG", "angle:ABC", "angle:DEF"], ["copyAngle"],
             "Buďtež ABC, DEF trojúhelníky majícími ∠BAC = ∠EDF, AB : BC = DE : EF, z ostatních pak úhlů C, F dříve oba zároveň menší pravého; pravím, že △ABC s △DEF je stejnoúhlý. Neboť není-li ∠ABC = ∠DEF, jeden z nich je větší. Větším buď ∠ABC i sestrojme na přímce AB a v bodě na ní B ∠ABG = ∠DEF.",
             "Nechť ∠A = ∠D, AB : BC = DE : EF a nejprve nechť ∠C, ∠F < 90°. Kdyby ∠ABC ≠ ∠DEF, nechť je ∠ABC větší; sestrojme u B úhel ∠ABG = ∠DEF (I.23)."),
            ("proof", "1. případ: oba úhly C, F ostré", "BC = BG ⇒ ∠BGC < R ⇒ ∠AGB = ∠F > R (spor)", ["tri:ABG", "seg:BC", "seg:BG", "angle:AGB", "angle:BGC"], ["simAA"],
             "A ježto ∠A = ∠D a ∠ABG = ∠DEF, tedy zbývající ∠AGB = ∠DFE. Tedy △ABG je s △DEF stejnoúhlý; pročež AB : BG = DE : EF = AB : BC; tedy BC = BG. Protož i ∠C = ∠BGC. Dáno však, že ∠C < R; tedy též ∠BGC < R; pročež úhel jeho vedlejší ∠AGB > R. I dokázáno, že roven úhlu F; tedy též ∠F > R — nesrovnalost.",
             "Trojúhelníky △ABG a △DEF jsou rovnoúhlé, takže podle VI.4 platí AB : BG = DE : EF = AB : BC, odkud BC = BG (V.9). V rovnoramenném △BCG je tedy ∠BGC = ∠C < 90°, takže vedlejší úhel ∠AGB = ∠F > 90° (I.13) — spor s ∠F < 90°."),
            ("proof", "2. případ: oba úhly C, F ≥ 90°", "∠C ≥ R ∧ ∠BGC ≥ R ⇒ v △BGC součet ≥ 2R (spor s I.17)", ["tri:ABG", "seg:BC", "seg:BG"], ["angleSum"],
             "Nuže již dejme tomu, že zase i ∠C i ∠F není pravého menší; vykonáme-li touž úpravu, podobně dokážeme, že BC = BG; pročež i ∠C = ∠BGC. Avšak ∠C není menší než pravý, tedy ani ∠BGC není pravého menší. Tedy v △BGC dva úhly nejsou menší dvou pravých; což právě nemožno.",
             "Jsou-li oba úhly ∠C, ∠F ≥ 90°, dostaneme stejným postupem BC = BG, tedy ∠C = ∠BGC ≥ 90° — v △BGC by součet dvou úhlů byl ≥ 2R, což odporuje I.17."),
            ("conclusion", "Závěr", "△ABC ~ △DEF", ["tri:ABC", "tri:DEF"], ["simAA"],
             "Tedy opět ∠ABC = ∠DEF a ∠C = ∠F. Pročež △ABC a △DEF jsou stejnoúhlé. Když tedy mají dva trojúhelníky — —.",
             "V obou případech tedy platí ∠ABC = ∠DEF a trojúhelníky ABC a DEF jsou podobné, což bylo třeba dokázat.")
        ]
    },
    8: {
        "title_cs": "Výška spuštěná z vrcholu pravého úhlu na přeponu dělí pravoúhlý trojúhelník na dva trojúhelníky podobné původnímu i sobě navzájem (Eukleidovy věty o výšce a odvěsně).",
        "title_en": "If in a right-angled triangle a perpendicular be drawn from the right angle to the base, the triangles adjoining the perpendicular are similar both to the whole and to one another.",
        "kind": "theorem",
        "neg": ["Úhel ∠BAC musí být pravý a AD kolmá na přeponu BC."],
        "deps_exp": ["I.12", "I.32", "VI.4"],
        "deps_hid": [],
        "footnotes": [
            {"step": 3, "source": "Eukleidova věta o výšce (Porisma)", "text": "Z důsledku (porisma) plyne slavná Eukleidova věta o výšce: BD : AD = AD : DC, tedy AD² = BD·DC, a obdobně věty o odvěsnách AB² = BC·BD a AC² = BC·CD."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "△ABD ~ △ABC ~ △ADC; AD² = BD·DC", [], [],
             "Když se v pravoúhlém trojúhelníku vede od pravého úhlu na základnu kolmice, trojúhelníky při kolmici jsou podobny celému i navzájem.",
             "Výška spuštěná v pravoúhlém trojúhelníku na přeponu jej dělí na dva trojúhelníky podobné celému trojúhelníku i sobě navzájem."),
            ("setting_out", "Zadání pravoúhlého △ABC a výšky AD ⊥ BC", "∠BAC = R, AD ⊥ BC", ["tri:ABC", "seg:AD", "seg:BC", "angle:BAC"], ["perpDrop"],
             "Pravoúhlým trojúhelníkem buď ABC a jeho pravým úhlem BAC a veďme z A k BC kolmici AD; pravím, že △ABD i △ADC jsou podobny trojúhelníku ABC i také navzájem.",
             "Nechť △ABC je pravoúhlý s pravým úhlem ∠BAC a AD je kolmice na přeponu BC (I.12)."),
            ("proof", "Podobnost △ABD ~ △ABC a △ADC ~ △ABC", "Společný úhel B a pravý úhel ⇒ △ABD ~ △ABC (VI.4)", ["tri:ABD", "tri:ADC", "tri:ABC"], ["simAA", "euclidAlt"],
             "Neboť ježto ∠BAC = ∠ADB, oba pravé, a společným obou trojúhelníkův ABC i ABD jest ∠B, tedy zbývající ∠ACB = ∠BAD; tedy △ABC s △ABD je stejnoúhlý, a podle VI.4 tedy △ABC ~ △ABD. Podobně ovšem dokážeme, že též △ADC ~ △ABC.",
             "Trojúhelníky △ABC a △ABD mají společný úhel ∠B a po jednom pravém úhlu, takže třetí úhly jsou také shodné (I.32) a podle VI.4 platí △ABD ~ △ABC. Obdobně se společným úhlem ∠C platí △ADC ~ △ABC."),
            ("proof", "Vzájemná podobnost △ABD ~ △ADC a porisma o výšce", "BD : AD = AD : DC (výška je střední úměrná)", ["tri:ABD", "tri:ADC", "seg:BD", "seg:AD", "seg:DC"], ["simAA", "euclidAlt"],
             "Pravím ovšem, že △ABD a △ADC jsou si také navzájem podobny. Neboť ježto ∠BDA = R = ∠ADC a dokázáno, že též ∠BAD = ∠C, tedy také zbývající ∠B = ∠DAC; pročež △ABD ~ △ADC, a tedy BD : DA = AD : DC. Důsledek: kolmice AD je střední úměrnou úseček základny BD, DC.",
             "Protože ∠BDA = ∠ADC = 90° a ∠BAD = ∠C, platí i ∠B = ∠DAC, takže △ABD ~ △ADC (VI.4). Z úměrnosti odpovídajících stran plyne důsledek: BD : AD = AD : DC (výška AD je střední úměrnou úseček přepony)."),
            ("conclusion", "Závěr", "△ABD ~ △ABC ~ △ADC, BD : AD = AD : DC", ["tri:ABD", "tri:ADC", "seg:AD"], ["euclidAlt"],
             "Když se tedy v pravoúhlém trojúhelníku — —.",
             "Oba dílčí trojúhelníky jsou tedy podobné celému trojúhelníku i sobě navzájem a výška AD je střední úměrnou úseček BD a DC, což bylo třeba dokázat.")
        ]
    },
    9: {
        "title_cs": "Od dané úsečky oddělit požadovaný n-tý díl (konstrukce dělení úsečky na stejné díly).",
        "title_en": "From a given straight line to cut off a prescribed part.",
        "kind": "construction",
        "neg": ["Požadovaný díl 1/n vyžaduje přirozené číslo n ≥ 2 (v Eukleidově ukázce n = 3)."],
        "deps_exp": ["I.3", "I.31", "V.18", "VI.2"],
        "deps_hid": [],
        "footnotes": [
            {"step": 0, "source": "Dělení úsečky na n dílů", "text": "Klasická školní konstrukce dělení úsečky na stejné díly pomocí pomocné polopřímky a rovnoběžky."}
        ],
        "steps": [
            ("enunciation", "Znění úlohy", "Oddělit 1/n dané úsečky AB", [], [],
             "Od přímky dané odřízni určenou několikátou část.",
             "Od dané úsečky oddělit požadovaný n-tý díl (např. třetinu)."),
            ("setting_out", "Zadání úsečky AB", "Úkol: oddělit AF = AB / 3", ["seg:AB"], ["ruler"],
             "Danou přímkou buď AB; má se tedy od přímky AB určená několikátá část odříznouti.",
             "Nechť je dána úsečka AB; úkolem je oddělit od ní předepsanou část (např. jednu třetinu)."),
            ("construction", "Pomocná polopřímka AC, 3 shodné díly a rovnoběžka DF ∥ BC", "AD = DE = EC, DF ∥ BC", ["seg:AC", "seg:AD", "seg:DE", "seg:EC", "seg:BC", "seg:DF"], ["ruler", "transferSeg", "parallel", "cutPart"],
             "Určena tedy buď třetina. Veďme z A nějakou přímku AC, aby s AB svírala jakýkoliv úhel, a vezměme na AC jakýkoli bod D a buď AD = DE = EC, i veďme spojnici BC a z D rovnoběžku k ní DF.",
             "Veďme z bodu A libovolnou pomocnou polopřímku AC, nanesme na ni tři stejně dlouhé úsečky AD = DE = EC (I.3), spojme B s C a bodem D veďme přímku DF rovnoběžnou s BC (I.31)."),
            ("proof", "Ověření pomocí VI.2", "CD = 2·DA ⇒ BF = 2·FA ⇒ AB = 3·AF", ["seg:AF", "seg:FB", "seg:AB"], ["thalesParallel"],
             "Ježto tedy v △ABC k jedné straně BC vedena rovnoběžka FD, tedy CD : DA = BF : FA, avšak CD = 2 DA, tedy též BF = 2 FA; pročež BA = 3 AF.",
             "Protože v △ABC je DF ∥ BC, platí podle VI.2 rovnost BF : FA = CD : DA = 2 : 1, tedy BF = 2·FA a celá úsečka AB = 3·AF."),
            ("conclusion", "Závěr", "AF = AB / 3", ["seg:AF", "seg:AB"], ["cutPart"],
             "Tedy od přímky dané AB odříznuta — —.",
             "Od dané úsečky AB je tedy oddělena požadovaná třetina AF, což bylo třeba sestrojit.")
        ]
    },
    10: {
        "title_cs": "Rozdělit danou nerozdělenou úsečku podobně (ve stejném poměru) jako danou rozdělenou úsečku.",
        "title_en": "To cut a given uncut straight line similarly to a given cut straight line.",
        "kind": "construction",
        "neg": ["Obě úsečky AB a AC musí vycházet ze společného bodu A pod nenulovým úhlem."],
        "deps_exp": ["I.31", "I.34", "VI.2"],
        "deps_hid": [],
        "footnotes": [
            {"step": 0, "source": "Přenesení dělení úsečky", "text": "Zobecnění VI.9 pro libovolné (i nerovné) rozdělení vzorové úsečky AC v bodech D, E."}
        ],
        "steps": [
            ("enunciation", "Znění úlohy", "Přenesení dělení AC (body D, E) na AB (body F, G)", [], [],
             "Danou přímku nerozdělenou rozděl podobně dané rozdělené.",
             "Danou nerozdělenou úsečku rozdělit ve stejném poměru jako danou rozdělenou úsečku."),
            ("setting_out", "Zadání úsečky AB a rozdělené AC (v D, E)", "AB a AC svírají úhel v A", ["seg:AB", "seg:AC", "pt:D", "pt:E"], ["ruler"],
             "Danou přímkou nerozdělenou buď AB, AC pak rozdělenou v bodech D, E a postaveny buďte tak, aby svíraly jakýkoliv úhel;",
             "Nechť AB je nerozdělená úsečka a AC úsečka rozdělená body D, E, přiložená k A pod libovolným úhlem."),
            ("construction", "Rovnoběžky DF, EG ∥ BC a DHK ∥ AB", "DF ∥ EG ∥ BC, DHK ∥ AB", ["seg:BC", "seg:DF", "seg:EG", "seg:DK"], ["ruler", "parallel", "cutPart"],
             "a vedena buď spojnice CB a z D, E vedeny buďte rovnoběžky s BC, totiž DF, EG, a z D rovnoběžná s AB, tj. DHK.",
             "Spojme B s C, body D a E veďme rovnoběžky DF, EG s BC a bodem D veďme přímku DHK rovnoběžnou s AB (I.31)."),
            ("proof", "Rovnoběžníky FH, HB a dvojí aplikace VI.2", "CE : ED = BG : GF a ED : DA = GF : FA", ["seg:AF", "seg:FG", "seg:GB", "seg:AD", "seg:DE", "seg:EC"], ["thalesParallel"],
             "Tedy FH i HB jsou rovnoběžníky; pročež DH = FG, HK = GB. A ježto v △DKC k jedné straně KC vedena rovnoběžka HE, tedy CE : ED = KH : HD = BG : GF. Dále ježto v △AGE k jedné straně GE vedena rovnoběžka FD, tedy ED : DA = GF : FA.",
             "V rovnoběžnících FH a HB platí DH = FG a HK = GB (I.34). Podle VI.2 v △DKC platí CE : ED = KH : HD = BG : GF a v △AGE platí ED : DA = GF : FA."),
            ("conclusion", "Závěr", "AF : FG : GB = AD : DE : EC", ["seg:AB", "seg:AC"], ["cutPart"],
             "Tedy daná přímka nerozdělená AB rozdělena jest — —.",
             "Úsečka AB je tedy rozdělena body F a G ve stejném poměru jako AC body D a E, což bylo třeba sestrojit.")
        ]
    },
    11: {
        "title_cs": "Ke dvěma daným úsečkám sestrojit třetí úměrnou (AB : AC = AC : CE).",
        "title_en": "To two given straight lines to find a third proportional.",
        "kind": "construction",
        "neg": ["Zvláštní případ čtvrté úměrné (VI.12) pro spojitou úměru a : b = b : x."],
        "deps_exp": ["I.3", "I.31", "VI.2"],
        "deps_hid": [],
        "footnotes": [
            {"step": 0, "source": "Třetí úměrná", "text": "Algebraicky sestrojuje x = b² / a čistě pravítkem a kružítkem."}
        ],
        "steps": [
            ("enunciation", "Znění úlohy", "K AB, AC najít CE tak, aby AB : AC = AC : CE", [], [],
             "Dány-li dvě přímky, najdi třetí s nimi úměrnou.",
             "Ke dvěma daným úsečkám sestrojit třetí úměrnou."),
            ("setting_out", "Zadání BA, AC pod úhlem v A", "Úkol: najít CE", ["seg:AB", "seg:AC"], ["ruler"],
             "Danými dvěma přímkami buďte BA, AC a buďte sestaveny, aby svíraly jakýkoliv úhel. Má se tedy ku přímkám BA, AC nalézti třetí úměrná.",
             "Nechť dané úsečky AB a AC vycházejí z bodu A pod libovolným úhlem."),
            ("construction", "Prodloužení, nanesení BD = AC a rovnoběžka DE ∥ BC", "BD = AC, DE ∥ BC", ["seg:BD", "seg:BC", "seg:DE", "seg:CE"], ["ruler", "transferSeg", "parallel", "fourthProp"],
             "Nuže prodlužme je do bodů D, E a buď AC = BD a veďme spojnici BC a z D k ní rovnoběžku DE.",
             "Prodlužme AB do D tak, aby BD = AC (I.3), spojme B s C a bodem D veďme rovnoběžku DE s BC (I.31), která protne prodlouženou AC v bodě E."),
            ("proof", "Aplikace VI.2 v △ADE", "AB : BD = AC : CE ∧ BD = AC ⇒ AB : AC = AC : CE", ["seg:AB", "seg:AC", "seg:CE"], ["thalesParallel", "fourthProp"],
             "Ježto tedy v △ADE k jedné straně DE vedena rovnoběžka BC, AB : BD = AC : CE. A BD = AC; tedy AB : AC = AC : CE.",
             "Protože v △ADE je BC ∥ DE, platí podle VI.2 rovnost AB : BD = AC : CE. Jelikož BD = AC, dostáváme AB : AC = AC : CE."),
            ("conclusion", "Závěr", "AB : AC = AC : CE", ["seg:AB", "seg:AC", "seg:CE"], ["fourthProp"],
             "Dány-li tedy dvě přímky AB, AC nalezena — —.",
             "Úsečka CE je tedy hledanou třetí úměrnou k AB a AC, což bylo třeba sestrojit.")
        ]
    },
    12: {
        "title_cs": "Ke třem daným úsečkám sestrojit čtvrtou úměrnou (A : B = C : HF).",
        "title_en": "To three given straight lines to find a fourth proportional.",
        "kind": "construction",
        "neg": ["Tato konstrukce dodatečně pro úsečky dokazuje existenci čtvrté úměrné, kterou Eukleides tiše použil v V.18."],
        "deps_exp": ["I.3", "I.31", "VI.2"],
        "deps_hid": [],
        "footnotes": [
            {"step": 0, "source": "Čtvrtá úměrná", "text": "Algebraicky sestrojuje x = (b·c) / a — základ geometrického násobení a dělení úseček (Descartes)."}
        ],
        "steps": [
            ("enunciation", "Znění úlohy", "K A, B, C najít HF tak, aby A : B = C : HF", [], [],
             "Ke třem daným přímkám najdi úměrnou čtvrtou.",
             "Ke třem daným úsečkám sestrojit čtvrtou úměrnou."),
            ("setting_out", "Zadání tří úseček A, B, C", "Úkol: A : B = C : HF", ["seg:A", "seg:B", "seg:C"], ["ruler"],
             "Danými třemi přímkami buďtež A, B, C; má se tedy k A, B, C nalézti čtvrtá úměrná.",
             "Nechť jsou dány tři úsečky A, B, C; máme sestrojit čtvrtou úsečku HF tak, aby A : B = C : HF."),
            ("construction", "Úhel ∠EDF, nanesení DG=A, GE=B, DH=C a rovnoběžka EF ∥ GH", "EF ∥ GH určuje HF", ["seg:DG", "seg:GE", "seg:DH", "seg:HF", "seg:GH", "seg:EF"], ["ruler", "transferSeg", "parallel", "fourthProp"],
             "Stranou buďte dvě přímky DE, DF a svírejte úhel EDF, a buď A = DG, B = GE, C = DH; a ke spojnici GH buď vedena z E rovnoběžka EF.",
             "Zvolme libovolný úhel ∠EDF, nanesme na jedno rameno za sebou DG = A a GE = B, na druhé rameno DH = C (I.3), spojme G s H a bodem E veďme rovnoběžku EF s GH (I.31)."),
            ("proof", "Aplikace VI.2 v △DEF", "DG : GE = DH : HF ⇒ A : B = C : HF", ["seg:A", "seg:B", "seg:C", "seg:HF"], ["thalesParallel", "fourthProp"],
             "Ježto tedy v △DEF k jedné straně EF vedena rovnoběžka GH, tedy DG : GE = DH : HF. Avšak DG = A, GE = B a DH = C; tedy A : B = C : HF.",
             "Protože v △DEF je GH ∥ EF, platí podle VI.2 rovnost DG : GE = DH : HF, a po dosazení A : B = C : HF."),
            ("conclusion", "Závěr", "A : B = C : HF", ["seg:A", "seg:B", "seg:C", "seg:HF"], ["fourthProp"],
             "Ke třem tedy daným přímkám A, B, C nalezena — —.",
             "Úsečka HF je tedy hledanou čtvrtou úměrnou k A, B, C, což bylo třeba sestrojit.")
        ]
    },
    13: {
        "title_cs": "Ke dvěma daným úsečkám sestrojit střední úměrnou (geometrický průměr BD = √(AB·BC)).",
        "title_en": "To two given straight lines to find a mean proportional.",
        "kind": "construction",
        "neg": ["Obě úsečky AB, BC se přiloží za sebe v jedné přímce; průměrem půlkruhu je jejich součet AC."],
        "deps_exp": ["I.10", "I.11", "III.31", "VI.8"],
        "deps_hid": [],
        "footnotes": [
            {"step": 0, "source": "Geometrická odmocnina", "text": "Slavná konstrukce geometrického průměru √(a·b) pomocí Thaletovy kružnice (III.31) a Eukleidovy věty o výšce (VI.8) — přímé zjednodušení kvadratury II.14."}
        ],
        "steps": [
            ("enunciation", "Znění úlohy", "K AB, BC najít BD tak, aby AB : BD = BD : BC", [], [],
             "Ke dvěma daným přímkám najdi střední úměrnou.",
             "Ke dvěma daným úsečkám sestrojit střední úměrnou (geometrický průměr)."),
            ("setting_out", "Zadání úseček AB a BC v jedné přímce", "AC = AB + BC", ["seg:AB", "seg:BC", "seg:AC"], ["ruler"],
             "Danými dvěma přímkami buďtež AB, BC; má se tedy k AB, BC nalézti střední úměrná.",
             "Nechť jsou dány dvě úsečky AB a BC položené za sebou v jedné přímce AC."),
            ("construction", "Půlkruh ADC nad AC a kolmice BD v bodě B", "Půlkruh ADC, BD ⊥ AC", ["circle:ADC", "seg:BD", "seg:AD", "seg:DC"], ["bisectSeg", "compass", "perpAt", "meanProp"],
             "Buďte v přímce, a na AC narýsujme polokruh ADC a veďme z bodu B na přímce AC kolmici BD a spojnice AD, DC.",
             "Nad průměrem AC sestrojme půlkruh ADC (I.10, Post. 3), v bodě B vztyčme kolmici BD k AC (I.11) až k průsečíku D s půlkruhem a spojme AD, DC."),
            ("proof", "Thaletova věta (III.31) a Eukleidova věta o výšce (VI.8)", "∠ADC = R ⇒ AB : BD = BD : BC", ["angle:ADC", "seg:BD", "seg:AB", "seg:BC"], ["thales", "euclidAlt", "meanProp"],
             "Ježto ∠ADC je v polokruží, jest pravý. A ježto v pravoúhlém △ADC od pravého úhlu na základnu vedena kolmice, tedy DB je střední úměrnou úseček základny AB, BC (VI. VIII. důsl.).",
             "Podle Thaletovy věty (III.31) je obvodový úhel ∠ADC v půlkruhu pravý. Podle důsledku VI.8 je pak výška BD střední úměrnou úseček přepony: AB : BD = BD : BC."),
            ("conclusion", "Závěr", "AB : BD = BD : BC (BD = √(AB·BC))", ["seg:BD", "seg:AB", "seg:BC"], ["meanProp"],
             "Ke dvěma tedy daným přímkám AB, BC nalezena — —.",
             "Úsečka BD je tedy hledanou střední úměrnou k AB a BC, což bylo třeba sestrojit.")
        ]
    },
    14: {
        "title_cs": "V rovnoběžnících se stejným obsahem a shodnými úhly jsou strany při shodných úhlech v obráceném poměru (a obráceně).",
        "title_en": "In equal and equiangular parallelograms the sides about the equal angles are reciprocally proportional; and equiangular parallelograms in which the sides about the equal angles are reciprocally proportional are equal.",
        "kind": "theorem",
        "neg": ["Rovnoběžníky AB a BC musí mít shodný úhel při společném vrcholu B."],
        "deps_exp": ["I.14", "V.7", "V.9", "V.11", "VI.1"],
        "deps_hid": [],
        "footnotes": [
            {"step": 0, "source": "Obrácená úměrnost stran", "text": "Algebraicky: AB = BC (stejný obsah při shodném úhlu) ⇔ DB·BF = BE·GB ⇔ DB : BE = GB : BF."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "AB = BC (obsah) ⇔ DB : BE = GB : BF", [], [],
             "Ve stejných a stejnoúhlých rovnoběžnících strany při stejných úhlech jsou k sobě v poměru obráceném; a rovnoběžníky stejnoúhlé, jichž strany při stejných úhlech jsou k sobě v poměru obráceném, jsou si rovny.",
             "V rovnoběžnících se stejným obsahem a shodnými úhly jsou strany při shodných úhlech v obráceném poměru; a obráceně, mají-li rovnoúhlé rovnoběžníky strany v obráceném poměru, mají stejný obsah."),
            ("setting_out", "Přiložení AB, BC u vrcholu B a doplnění rovnoběžníku FE", "DB, BE v přímce; FB, BG v přímce; doplnění FE", ["tri:AB", "tri:BC", "tri:FE", "seg:DB", "seg:BE", "seg:FB", "seg:BG"], ["ruler", "parallel"],
             "Stejnými a stejnoúhlými rovnoběžníky buďtež AB, BC a mějte stejné úhly při B, a DB, BE buďte v přímce, tedy v přímce jsou též FB, BG. Pravím, že DB : BE = GB : BF. Nuže doplňme rovnoběžník FE.",
             "Přiložme rovnoúhlé rovnoběžníky AB a BC vrcholem B tak, aby DB a BE (a tedy podle I.14 i FB a BG) ležely v přímce, a doplňme pomocný rovnoběžník FE."),
            ("proof", "Přímý směr: AB = BC ⇒ DB : BE = GB : BF", "AB:FE = BC:FE ⇒ DB:BE = GB:BF (VI.1)", ["tri:AB", "tri:BC", "tri:FE"], ["ratioDef5", "ratioTrans"],
             "Ježto tedy AB = BC a jest mimo to FE, tedy AB : FE = BC : FE. Avšak AB : FE = DB : BE a BC : FE = GB : BF (VI. I.). Pročež také DB : BE = GB : BF.",
             "Protože AB = BC, platí podle V.7 rovnost AB : FE = BC : FE. Podle VI.1 je však AB : FE = DB : BE a BC : FE = GB : BF, takže podle V.11 platí DB : BE = GB : BF."),
            ("proof", "Obrácený směr: DB : BE = GB : BF ⇒ AB = BC", "AB:FE = BC:FE ⇒ AB = BC (V.9)", ["tri:AB", "tri:BC", "tri:FE"], ["ratioTrans"],
             "Avšak buď již DB : BE = GB : BF; pravím, že AB = BC. Neboť ježto DB : BE = GB : BF, avšak DB : BE = AB : FE a GB : BF = BC : FE, tedy též AB : FE = BC : FE; pročež AB = BC.",
             "Naopak z DB : BE = GB : BF plyne podle VI.1 a V.11 rovnost AB : FE = BC : FE, odkud podle V.9 mají rovnoběžníky AB a BC stejný obsah."),
            ("conclusion", "Závěr", "AB = BC ⇔ DB : BE = GB : BF", ["tri:AB", "tri:BC"], ["ratioDef5"],
             "Tedy ve stejných a stejnoúhlých rovnoběžnících — —.",
             "Rovnoúhlé rovnoběžníky mají tedy stejný obsah právě tehdy, když jsou jejich strany v obráceném poměru, což bylo třeba dokázat.")
        ]
    },
    15: {
        "title_cs": "V trojúhelnících se stejným obsahem a jedním shodným úhlem jsou strany při tomto úhlu v obráceném poměru (a obráceně).",
        "title_en": "In equal triangles which have one angle equal to one angle the sides about the equal angles are reciprocally proportional; and those triangles which have one angle equal to one angle, and in which the sides about the equal angles are reciprocally proportional, are equal.",
        "kind": "theorem",
        "neg": ["Trojúhelníky △ABC a △ADE musí mít shodný úhel při společném vrcholu A."],
        "deps_exp": ["I.14", "V.7", "V.9", "V.11", "VI.1"],
        "deps_hid": [],
        "footnotes": [
            {"step": 0, "source": "Trojúhelníková obdoba VI.14", "text": "Moderně: ½·AB·AC·sin α = ½·AD·AE·sin α ⇔ CA : AD = EA : AB."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "△ABC = △ADE (∠A shodný) ⇔ CA : AD = EA : AB", [], [],
             "Ve stejných trojúhelnících, jež mají po jednom úhlu stejném, strany při stejných úhlech mají poměr obrácený; a trojúhelníky, jež mají po jednom úhlu stejném a jichž strany při stejných úhlech mají poměr obrácený, jsou si rovny.",
             "Trojúhelníky s jedním shodným úhlem mají stejný obsah právě tehdy, když jsou strany sevřené tímto úhlem v obráceném poměru."),
            ("setting_out", "Přiložení △ABC, △ADE u A a spojnice BD", "CA, AD v přímce; EA, AB v přímce; pomocný △BAD", ["tri:ABC", "tri:ADE", "tri:BAD", "seg:BD"], ["ruler"],
             "Stejnými trojúhelníky buďtež ABC, ADE a buď ∠BAC = ∠DAE; pravím, že CA : AD = EA : AB. Nuže buďte položeny tak, aby CA s AD byla v přímce; v přímce je tedy též EA s AB. I veďme spojnici BD.",
             "Přiložme △ABC a △ADE u společného vrcholu A tak, aby CA, AD (a tedy podle I.14 i EA, AB) ležely v přímce, a spojme B s D."),
            ("proof", "Přímý směr: △ABC = △ADE ⇒ CA : AD = EA : AB", "△CAB:△BAD = △EAD:△BAD ⇒ CA:AD = EA:AB", ["tri:ABC", "tri:ADE", "tri:BAD"], ["ratioDef5", "ratioTrans"],
             "Ježto △ABC = △ADE a jiný jest △BAD, tedy △CAB : △BAD = △EAD : △BAD. Avšak △CAB : △BAD = CA : AD a △EAD : △BAD = EA : AB. Tedy CA : AD = EA : AB.",
             "Protože △ABC = △ADE, platí podle V.7 rovnost △ABC : △BAD = △ADE : △BAD. Podle VI.1 jsou však tyto poměry rovny CA : AD a EA : AB; tedy CA : AD = EA : AB."),
            ("proof", "Obrácený směr: CA : AD = EA : AB ⇒ △ABC = △ADE", "△ABC:△BAD = △ADE:△BAD ⇒ △ABC = △ADE (V.9)", ["tri:ABC", "tri:ADE", "tri:BAD"], ["ratioTrans"],
             "Nuže již buďte v △ABC, △ADE strany v obráceném poměru, a to CA : AD = EA : AB; pravím, že △ABC = △ADE. Neboť vedeme-li opět spojnici BD, ježto CA : AD = EA : AB, avšak CA : AD = △BAC : △BAD a EA : AB = △EAD : △BAD; tedy △ABC : △BAD = △EAD : △BAD. Tedy △ABC = △EAD.",
             "Obráceně z CA : AD = EA : AB plyne podle VI.1 a V.11 rovnost △ABC : △BAD = △ADE : △BAD, odkud podle V.9 platí △ABC = △ADE."),
            ("conclusion", "Závěr", "△ABC = △ADE ⇔ CA : AD = EA : AB", ["tri:ABC", "tri:ADE"], ["ratioDef5"],
             "Tedy ve stejných trojúhelnících, jež mají — —.",
             "Trojúhelníky s jedním shodným úhlem tedy mají stejný obsah právě tehdy, když strany při něm jsou v obráceném poměru, což bylo třeba dokázat.")
        ]
    },
    16: {
        "title_cs": "Jsou-li čtyři úsečky úměrné, má obdélník ze stran krajních stejný obsah jako obdélník ze stran středních (AB : CD = E : F ⇔ AB·F = CD·E).",
        "title_en": "If four straight lines be proportional, the rectangle contained by the extremes is equal to the rectangle contained by the means; and, if the rectangle contained by the extremes be equal to the rectangle contained by the means, the four straight lines will be proportional.",
        "kind": "theorem",
        "neg": ["Základní ekvivalence úměry a rovnosti součinů (křížové násobení) v geometrické podobě."],
        "deps_exp": ["I.3", "I.11", "I.31", "VI.14"],
        "deps_hid": [],
        "footnotes": [
            {"step": 0, "source": "Geometrické křížové násobení", "text": "Převádí úměru AB : CD = E : F na rovnost obsahů obdélníků AB·F = CD·E pomocí věty VI.14."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "AB : CD = E : F ⇔ AB × F = CD × E", [], [],
             "Když jsou čtyři přímky úměrou, pravoúhelník objímaný krajními rovná se pravoúhelníku objímanému středními; a když pravoúhelník objímaný krajními rovná se pravoúhelníku objímanému středními, ty čtyři přímky budou úměrou.",
             "Čtyři úsečky jsou úměrné právě tehdy, když obdélník ze dvou krajních úseček má stejný obsah jako obdélník ze dvou středních úseček."),
            ("setting_out", "Zadání čtyř úseček AB, CD, E, F", "AB : CD = E : F", ["seg:AB", "seg:CD", "seg:E", "seg:F"], ["ratioDef5"],
             "Buďtež úměrou čtyři přímky AB, CD, E, F, totiž AB : CD = E : F; pravím, že pravoúhelník z AB, F rovná se pravoúhelníku z CD, E.",
             "Nechť jsou čtyři úsečky AB, CD, E, F úměrné (AB : CD = E : F); tvrdím, že obdélník AB·F se rovná obdélníku CD·E."),
            ("construction", "Sestrojení obdélníků BG = AB·F a DH = CD·E", "AG = F ⊥ AB, CH = E ⊥ CD", ["tri:BG", "tri:DH", "seg:AG", "seg:CH"], ["perpAt", "transferSeg", "parallel"],
             "Veďme z bodů A, C ku přímkám AB, CD kolmice AG, CH a buď AG = F a CH = E, i doplňme rovnoběžníky BG, DH.",
             "Vztyčme kolmice AG = F na AB a CH = E na CD (I.11, I.3) a doplňme obdélníky BG (= AB·F) a DH (= CD·E)."),
            ("proof", "Přímý a obrácený směr přes VI.14", "AB : CD = CH : AG ⇔ BG = DH", ["tri:BG", "tri:DH", "seg:AB", "seg:CD", "seg:AG", "seg:CH"], ["ratioDef5"],
             "A ježto AB : CD = E : F a E = CH, F = AG, tedy AB : CD = CH : AG. Tedy v rovnoběžnících BG, DH strany při stejných úhlech jsou k sobě v poměru obráceném; tedy BG = DH (VI. XIV.), tedy AB × F = CD × E. Avšak již buď AB × F = CD × E; tedy BG = DH, a jsou stejnoúhlé, pročež podle VI. XIV. AB : CD = CH : AG = E : F.",
             "Rovnost AB : CD = E : F je totéž jako AB : CD = CH : AG — strany pravoúhlých rovnoběžníků BG a DH jsou tedy v obráceném poměru, což podle VI.14 platí právě tehdy, když mají stejný obsah BG = DH, tj. AB·F = CD·E."),
            ("conclusion", "Závěr", "AB : CD = E : F ⇔ AB·F = CD·E", ["tri:BG", "tri:DH"], ["ratioDef5"],
             "Když jsou tedy čtyři přímky úměrou, pravoúhelník — —.",
             "Obdélník z krajních členů má tedy stejný obsah jako obdélník ze středních členů právě tehdy, když jsou čtyři úsečky úměrné, což bylo třeba dokázat.")
        ]
    },
    17: {
        "title_cs": "Jsou-li tři úsečky spojitě úměrné (A : B = B : C), má obdélník z krajních stejný obsah jako čtverec nad střední (A·C = B²) — a obráceně.",
        "title_en": "If three straight lines be proportional, the rectangle contained by the extremes is equal to the square on the mean; and, if the rectangle contained by the extremes be equal to the square on the mean, the three straight lines will be proportional.",
        "kind": "theorem",
        "neg": ["Zvláštní případ věty VI.16 pro D = B."],
        "deps_exp": ["VI.16"],
        "deps_hid": [],
        "footnotes": [
            {"step": 0, "source": "Spojitá úměra a čtverec", "text": "Důsledek VI.16 pro případ tří členů: A : B = B : C ⇔ A·C = B²."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "A : B = B : C ⇔ A × C = B²", [], [],
             "Když jsou tři přímky úměrou, pravoúhelník objímaný krajními rovná se čtverci ze střední; a když pravoúhelník objímaný krajními rovná se čtverci ze střední, ty tři přímky budou úměrou.",
             "Tři úsečky jsou spojitě úměrné právě tehdy, když obdélník z krajních má stejný obsah jako čtverec nad střední úsečkou."),
            ("setting_out", "Zadání A, B, C a pomocné D = B", "D = B převádí úlohu na VI.16", ["seg:A", "seg:B", "seg:C", "seg:D"], ["transferSeg"],
             "Buďtež úměrou tři přímky A, B, C, tj. A : B = B : C; pravím, že pravoúhelník z A, C rovná se čtverci z B. Buď D = B.",
             "Nechť A : B = B : C; položme čtvrtou úsečku D = B."),
            ("proof", "Aplikace VI.16 v obou směrech", "A:B = D:C ⇔ A·C = B·D = B²", ["seg:A", "seg:B", "seg:C", "seg:D"], ["ratioDef5"],
             "A ježto A : B = B : C a B = D, tedy A : B = D : C. Podle VI. XVI. tedy A × C = B × D = B². Avšak již buď A × C = B²; tedy A × C = B × D, pročež podle VI. XVI. A : B = D : C = B : C.",
             "Protože D = B, je A : B = B : C ekvivalentní s A : B = D : C, což podle VI.16 platí právě tehdy, když A·C = B·D = B²."),
            ("conclusion", "Závěr", "A : B = B : C ⇔ A·C = B²", ["seg:A", "seg:B", "seg:C"], ["ratioDef5"],
             "Když jsou tedy tři přímky úměrou, pravoúhelník — —.",
             "Obdélník z A, C se tedy rovná čtverci nad B právě tehdy, když A : B = B : C, což bylo třeba dokázat.")
        ]
    },
    18: {
        "title_cs": "Nad danou úsečkou sestrojit mnohoúhelník podobný a podobně položený k danému mnohoúhelníku.",
        "title_en": "On a given straight line to describe a rectilineal figure similar and similarly situated to a given rectilineal figure.",
        "kind": "construction",
        "neg": ["Mnohoúhelník se rozloží úhlopříčkou na trojúhelníky a postupně se přenášejí dvojice úhlů (I.23)."],
        "deps_exp": ["I.23", "I.32", "V.11", "V.22", "VI.4"],
        "deps_hid": [],
        "footnotes": [
            {"step": 0, "source": "Triangulace mnohoúhelníku", "text": "Eukleides ukazuje postup na čtyřúhelníku CDEF rozděleném úhlopříčkou DF na dva trojúhelníky; metoda funguje pro libovolný n-úhelník."}
        ],
        "steps": [
            ("enunciation", "Znění úlohy", "Nad AB sestrojit AGHB ~ CDEF", [], [],
             "Na dané přímce narýsuj útvar přímkový danému útvaru přímkovému podobný a podobně položený (stejnolehlý).",
             "Nad danou úsečkou sestrojit mnohoúhelník podobný a podobně položený k danému mnohoúhelníku."),
            ("setting_out", "Zadání úsečky AB a čtyřúhelníku CDEF", "Rozdělení CDEF úhlopříčkou DF", ["seg:AB", "tri:CDEF", "seg:DF"], ["ruler"],
             "Danou přímkou buď AB a daným útvarem přímkovým CE; má se tedy na přímce AB narýsovati útvar přímkový, útvaru CE podobný a podobně položený. Veďme spojnici DF;",
             "Nechť je dána úsečka AB a čtyřúhelník CDEF; rozdělme jej úhlopříčkou DF na trojúhelníky CDF a FDE."),
            ("construction", "Přenesení úhlů na AB (△GAB) a na BG (△GBH)", "∠GAB = ∠C, ∠ABG = ∠CDF; ∠BGH = ∠DFE, ∠GBH = ∠FDE", ["tri:GAB", "tri:GBH", "tri:AGHB"], ["copyAngle", "simPoly"],
             "a zřiďme na přímce AB a v bodech na ní A, B ∠GAB = ∠C a ∠ABG = ∠CDF. Opět zřiďme na přímce BG a v bodech na ní B, G ∠BGH = ∠DFE a ∠GBH = ∠FDE.",
             "Nad AB sestrojme podle I.23 trojúhelník △GAB s úhly ∠GAB = ∠C a ∠ABG = ∠CDF, a nad stranou BG druhý trojúhelník △GBH s úhly ∠BGH = ∠DFE a ∠GBH = ∠FDE."),
            ("proof", "Ověření rovnoúhlosti a úměrnosti stran (VI.4, V.22)", "△FCD ~ △GAB ∧ △FDE ~ △GBH ⇒ AGHB ~ CDEF", ["tri:AGHB", "tri:CDEF"], ["simAA", "exAequali", "simPoly"],
             "Tedy △FCD je s △GAB stejnoúhlý a △FDE s △GBH stejnoúhlý; tedy FD : GB = FC : GA = CD : AB a FD : GB = FE : GH = ED : HB; tedy FC : AG = CD : AB = FE : GH = ED : HB. A ježto ∠CFD = ∠AGB a ∠DFE = ∠BGH, tedy celý ∠CFE = ∠AGH a obdobně ∠CDE = ∠ABH. Tedy AH je podoben CE.",
             "Podle I.32 a VI.4 platí △FCD ~ △GAB i △FDE ~ △GBH. Všechny odpovídající vnitřní úhly čtyřúhelníků AGHB a CDEF jsou shodné (součtem u vrcholů G, B) a ze společného poměru FD : GB plynou úměrnosti všech čtyř stran (V.11)."),
            ("conclusion", "Závěr", "AGHB ~ CDEF", ["tri:AGHB", "tri:CDEF"], ["simPoly"],
             "Tedy na dané přímce AB narýsován útvar přímkový — —.",
             "Nad úsečkou AB je tedy sestrojen čtyřúhelník AGHB podobný danému CDEF, což bylo třeba sestrojit.")
        ]
    },
    19: {
        "title_cs": "Poměr obsahů podobných trojúhelníků se rovná dvojnásobnému poměru (druhé mocnině poměru) jejich odpovídajících stran (△ABC : △DEF = BC² : EF²).",
        "title_en": "Similar triangles are to one another in the duplicate ratio of the corresponding sides.",
        "kind": "theorem",
        "neg": ["Trojúhelníky musí být podobné a srovnávané strany BC, EF musí ležet proti shodným úhlům."],
        "deps_exp": ["Def.V.9", "V.11", "V.16", "VI.1", "VI.11", "VI.15"],
        "deps_hid": [],
        "footnotes": [
            {"step": 0, "source": "Kvadratické škálování obsahu", "text": "Zdvojnásobíme-li délku stran trojúhelníku, obsah se zvětší 4×; Eukleides to dokazuje pomocí třetí úměrné BG (BC : EF = EF : BG) a věty VI.15."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "△ABC ~ △DEF ⇒ △ABC : △DEF = BC² : EF²", [], [],
             "Podobné trojúhelníky mají se k sobě jako dvojmoci stejnolehlých stran.",
             "Poměr obsahů podobných trojúhelníků je roven druhé mocnině poměru odpovídajících stran."),
            ("setting_out", "Zadání podobných △ABC ~ △DEF", "∠B = ∠E, AB : BC = DE : EF", ["tri:ABC", "tri:DEF", "seg:BC", "seg:EF"], ["simAA"],
             "Podobnými trojúhelníky buďtež ABC, DEF a buď ∠B = ∠E a AB : BC = DE : EF, takže BC je stejnolehlá s EF; pravím, že △ABC : △DEF = BC² : EF².",
             "Nechť △ABC ~ △DEF s odpovídajícími stranami BC a EF; tvrdím, že △ABC : △DEF = BC² : EF²."),
            ("construction", "Sestrojení třetí úměrné BG na BC (VI.11)", "BC : EF = EF : BG, spojnice AG", ["tri:ABG", "seg:BG", "seg:AG"], ["fourthProp", "ruler"],
             "Nuže vezměme k BC, EF za třetí úměrnou BG, tak aby bylo BC : EF = EF : BG, a veďme spojnici AG.",
             "Nanesme na BC třetí úměrnou BG tak, aby BC : EF = EF : BG (VI.11), a spojme A s G."),
            ("proof", "Rovnost obsahů △ABG = △DEF (VI.15) a poměr přes VI.1", "AB : DE = EF : BG ⇒ △ABG = △DEF ⇒ △ABC : △DEF = BC : BG = BC² : EF²", ["tri:ABG", "tri:DEF", "tri:ABC", "seg:BC", "seg:BG"], ["alternando", "simArea"],
             "Ježto tedy AB : BC = DE : EF, tedy střídavě AB : DE = BC : EF = EF : BG; tedy v trojúhelnících ABG, DEF strany při stejných úhlech jsou k sobě v obráceném poměru, tedy △ABG = △DEF (VI. XV.). A ježto BC : EF = EF : BG, tedy BC : BG = BC² : EF² (V. vým. 9.). Avšak BC : BG = △ABC : △ABG = △ABC : △DEF; tedy △ABC : △DEF = BC² : EF².",
             "Z AB : BC = DE : EF plyne střídavě (V.16) AB : DE = BC : EF = EF : BG. Trojúhelníky △ABG a △DEF tak mají shodný úhel ∠B = ∠E a obráceně úměrné strany, takže podle VI.15 mají stejný obsah. Podle VI.1 a Def. V.9 tedy △ABC : △DEF = △ABC : △ABG = BC : BG = BC² : EF²."),
            ("conclusion", "Závěr a důsledek", "△ABC : △DEF = BC² : EF²", ["tri:ABC", "tri:DEF"], ["simArea"],
             "Tedy podobné trojúhelníky mají se k sobě — —. Důsledek: když tři přímky jsou úměrou, první má se ke třetí jako útvar z první k útvaru z druhé podobnému.",
             "Obsahy podobných trojúhelníků jsou tedy v poměru čtverců odpovídajících stran (a při BC : EF = EF : BG je BC : BG rovno poměru podobných útvarů nad BC a EF), což bylo třeba dokázat.")
        ]
    },
    20: {
        "title_cs": "Podobné mnohoúhelníky lze rozložit na stejný počet podobných trojúhelníků a jejich obsahy jsou v poměru druhých mocnin odpovídajících stran.",
        "title_en": "Similar polygons are divided into similar triangles, and into triangles equal in multitude and in the same ratio as the wholes, and the polygon has to the polygon a ratio duplicate of that which the corresponding side has to the corresponding side.",
        "kind": "theorem",
        "neg": ["Zobecnění věty VI.19 z trojúhelníků na libovolné podobné n-úhelníky."],
        "deps_exp": ["V.12", "V.22", "VI.6", "VI.19"],
        "deps_hid": [],
        "footnotes": [
            {"step": 0, "source": "Nejdelší důkaz Knihy VI", "text": "S téměř 5000 znaky jde o nejdelší důkaz Knihy VI; jeho důsledek (porisma) rozšiřuje kvadratické škálování obsahů na všechny podobné mnohoúhelníky a stojí za zobecněnou Pythagorovou větou VI.31."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "ABCDE ~ FGHKL ⇒ △ABE~△FGL, △EBC~△LGH, △ECD~△LHK a ABCDE : FGHKL = AB² : FG²", [], [],
             "Podobné mnohoúhelníky rozdělují se v trojúhelníky podobné a počtem rovné i s celky stejnolehlé; a mnohoúhelník má se k mnohoúhelníku (podobnému) jako dvojmoci stejnolehlých stran.",
             "Podobné mnohoúhelníky se rozkládají na stejný počet podobných trojúhelníků a poměr jejich obsahů se rovná druhé mocnině poměru odpovídajících stran."),
            ("setting_out", "Zadání podobných pětiúhelníků ABCDE, FGHKL a úhlopříček", "Úhlopříčky BE, EC a GL, LH", ["tri:ABCDE", "tri:FGHKL", "seg:BE", "seg:EC", "seg:GL", "seg:LH"], ["ruler"],
             "Podobnými mnohoúhelníky buďtež ABCDE, FGHKL a buď AB stejnolehlou s FG; pravím, že se rozdělují v trojúhelníky podobné a počtem rovné a že ABCDE : FGHKL = AB² : FG². Veďme BE, EC, GL, LH.",
             "Nechť pětiúhelníky ABCDE a FGHKL jsou podobné s odpovídajícími stranami AB a FG; rozdělme je úhlopříčkami BE, EC a GL, LH na trojice trojúhelníků."),
            ("proof", "Podobnost jednotlivých dvojic trojúhelníků (VI.6, V.22)", "△ABE ~ △FGL, △EBC ~ △LGH, △ECD ~ △LHK", ["tri:ABE", "tri:FGL", "tri:EBC", "tri:LGH", "tri:ECD", "tri:LHK"], ["simSAS", "exAequali"],
             "A ježto ABCDE ~ FGHKL, ∠BAE = ∠GFL a BA : AE = GF : FL; tedy △ABE ~ △FGL (VI. VI.). Jest pak i celý ∠ABC = ∠FGH, tedy zbývající ∠EBC = ∠LGH, a z EB : BA = LG : GF a AB : BC = FG : GH plyne po řadě EB : BC = LG : GH; tedy △EBC ~ △LGH. Z téže příčiny ovšem též △ECD ~ △LHK.",
             "Podle VI.6 (sus) jsou podobné krajní trojúhelníky △ABE ~ △FGL. Odečtením shodných úhlů dostaneme ∠EBC = ∠LGH a složením poměrů (V.22) EB : BC = LG : GH, takže podle VI.6 platí i △EBC ~ △LGH, a stejně △ECD ~ △LHK."),
            ("proof", "Stejný poměr obsahů dílčích trojúhelníků a sečtení (V.12, VI.19)", "△ABE:△FGL = △EBC:△LGH = △ECD:△LHK = ABCDE:FGHKL = AB²:FG²", ["tri:ABCDE", "tri:FGHKL", "seg:AB", "seg:FG"], ["simArea", "ratioDef5"],
             "A ježto △ABE : △FGL = △EBC : △LGH = △ECD : △LHK (neboť každá dvojice má dle VI. XIX. poměr čtverců společných stran BE : GL, EC : LH), tedy podle V. XII. jako jeden přední k jednomu zadnímu, tak součet předních k součtu zadních: △ABE : △FGL = ABCDE : FGHKL. Avšak △ABE : △FGL = AB² : FG²; tedy ABCDE : FGHKL = AB² : FG².",
             "Podle VI.19 je poměr obsahů každé dvojice roven čtverci poměru odpovídajících stran — a protože trojúhelníky sdílejí úhlopříčky BE, EC (resp. GL, LH), mají všechny tři dvojice týž poměr AB² : FG². Podle V.12 má tedy týž poměr i součet obsahů celých pětiúhelníků: ABCDE : FGHKL = AB² : FG²."),
            ("conclusion", "Závěr a důsledek pro libovolné podobné útvary", "ABCDE : FGHKL = AB² : FG²", ["tri:ABCDE", "tri:FGHKL"], ["simArea"],
             "Tedy podobné mnohoúhelníky rozdělují se — —. Důsledek: i vůbec podobné útvary přímkové mají se k sobě jako čtverce stejnolehlých stran; což právě bylo dokázati.",
             "Podobné mnohoúhelníky se tedy rozkládají na podobné trojúhelníky a jejich obsahy jsou v poměru čtverců odpovídajících stran, což bylo třeba dokázat.")
        ]
    },
    21: {
        "title_cs": "Mnohoúhelníky podobné témuž mnohoúhelníku jsou podobné i sobě navzájem (tranzitivita podobnosti).",
        "title_en": "Figures which are similar to the same rectilineal figure are also similar to one another.",
        "kind": "theorem",
        "neg": ["Platí pro libovolné mnohoúhelníky s týmž počtem vrcholů."],
        "deps_exp": ["Def.VI.1", "I.C.N.1", "V.11"],
        "deps_hid": [],
        "footnotes": [
            {"step": 0, "source": "Tranzitivita podobnosti", "text": "Spojuje tranzitivitu rovnosti úhlů (I.C.N.1) a tranzitivitu rovnosti poměrů stran (V.11)."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "A ~ C ∧ B ~ C ⇒ A ~ B", [], [],
             "Útvary témuž útvaru přímkovému podobné jsou též navzájem podobné.",
             "Mnohoúhelníky podobné témuž mnohoúhelníku jsou podobné i sobě navzájem."),
            ("setting_out", "Zadání útvarů A ~ C a B ~ C", "A, B oba podobné C", ["tri:A", "tri:B", "tri:C"], ["simAA"],
             "Nuže buďtež oba útvary přímkové A, B útvaru C podobny; pravím, že též A ~ B.",
             "Nechť jsou útvary A a B oba podobné útvaru C; tvrdím, že A ~ B."),
            ("proof", "Tranzitivita úhlů (C.N.1) a poměrů stran (V.11)", "Stejné úhly a úměrné strany ⇒ A ~ B", ["tri:A", "tri:B", "tri:C"], ["ratioTrans", "simAA"],
             "Ježto totiž A ~ C, jsou stejnoúhlé a mají strany při stejných úhlech úměrné. Dále, ježto B ~ C, jsou stejnoúhlé a mají strany při stejných úhlech úměrné. Tedy A i B jsou s C stejnoúhlé a mají s ním strany při stejných úhlech úměrné; pročež i A s B je stejnoúhlý a mají při stejných úhlech úměrné strany. Tedy A ~ B.",
             "Z A ~ C a B ~ C podle Def. VI.1 plyne, že A i B mají úhly shodné s C (tedy podle C.N.1 i navzájem) a poměry stran rovné poměrům v C (tedy podle V.11 i navzájem); proto A ~ B."),
            ("conclusion", "Závěr", "A ~ B", ["tri:A", "tri:B"], ["simAA"],
             "Tedy A ~ B, což právě bylo dokázati.",
             "Útvary A a B jsou si tedy navzájem podobné, což bylo třeba dokázat.")
        ]
    },
    22: {
        "title_cs": "Jsou-li čtyři úsečky úměrné, jsou úměrné i podobné mnohoúhelníky nad nimi sestrojené — a obráceně.",
        "title_en": "If four straight lines be proportional, the rectilineal figures similar and similarly described upon them will also be proportional; and, if the rectilineal figures similar and similarly described upon them be proportional, the straight lines will themselves also be proportional.",
        "kind": "theorem",
        "neg": ["Podobné útvary KAB ~ LCD a MF ~ NH mohou být v obou dvojicích různého tvaru (např. trojúhelníky a čtverce)."],
        "deps_exp": ["V.9", "V.11", "V.22", "VI.11", "VI.12", "VI.18", "VI.20"],
        "deps_hid": [],
        "footnotes": [
            {"step": 0, "source": "Algebraický obsah", "text": "AB : CD = EF : GH ⇔ AB² : CD² = EF² : GH², obecně pro libovolné dvojice podobných útvarů nad těmito úsečkami."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "AB : CD = EF : GH ⇔ KAB : LCD = MF : NH", [], [],
             "Když jsou čtyři přímky úměrou, též přímkové útvary na nich podobné a podobně sestrojené budou úměrou; a když přímkové útvary na nich podobné a podobně sestrojené budou úměrou, též přímky samy budou úměrou.",
             "Čtyři úsečky jsou úměrné právě tehdy, když jsou úměrné obsahy podobných a podobně položených mnohoúhelníků nad nimi sestrojených."),
            ("setting_out", "Zadání úseček AB, CD, EF, GH a útvarů KAB, LCD, MF, NH", "KAB ~ LCD, MF ~ NH", ["seg:AB", "seg:CD", "seg:EF", "seg:GH", "tri:KAB", "tri:LCD", "tri:MF", "tri:NH"], ["simPoly"],
             "Čtyřmi přímkami úměrnými buďtež AB, CD, EF, GH, totiž AB : CD = EF : GH, a narýsujme na AB, CD útvary přímkové podobné KAB, LCD a na EF, GH podobné MF, NH; pravím, že KAB : LCD = MF : NH.",
             "Nechť AB : CD = EF : GH, nad AB, CD jsou podobné útvary KAB, LCD a nad EF, GH podobné útvary MF, NH."),
            ("proof", "Přímý směr přes třetí úměrné O, P (VI.11, V.22, VI.20)", "AB : O = EF : P ⇒ KAB : LCD = MF : NH", ["tri:KAB", "tri:LCD", "tri:MF", "tri:NH"], ["fourthProp", "exAequali", "simArea"],
             "Nuže za třetí úměrnou přímek AB, CD vezměmež O a přímek EF, GH za třetí úměrnou P. A ježto AB : CD = EF : GH a CD : O = GH : P, tedy po řadě AB : O = EF : P (V. XXII.). Avšak AB : O = KAB : LCD a EF : P = MF : NH (VI. XIX. důsl.); tedy KAB : LCD = MF : NH.",
             "Sestrojme třetí úměrné O k AB, CD a P k EF, GH (VI.11). Pak AB : CD = EF : GH a CD : O = GH : P dávají podle V.22 rovnost AB : O = EF : P. Podle důsledku VI.19/20 je však AB : O = KAB : LCD a EF : P = MF : NH, tedy KAB : LCD = MF : NH."),
            ("proof", "Obrácený směr přes čtvrtou úměrnou QR (VI.12, V.9)", "KAB : LCD = MF : NH ⇒ NH = SR ⇒ GH = QR ⇒ AB : CD = EF : GH", ["seg:AB", "seg:CD", "seg:EF", "seg:GH"], ["fourthProp", "simArea"],
             "Avšak buď již KAB : LCD = MF : NH; pravím, že též AB : CD = EF : GH. Neboť není-li, buď AB : CD = EF : QR a narýsujme na QR útvar SR podobný MF. Pak KAB : LCD = MF : SR = MF : NH; tedy NH = SR, a protože jsou podobné, QR = GH, tedy AB : CD = EF : GH.",
             "Obráceně zvolme čtvrtou úměrnou QR tak, aby AB : CD = EF : QR (VI.12), a nad QR sestrojme útvar SR ~ NH (VI.18). Podle první části platí MF : SR = KAB : LCD = MF : NH, takže podle V.9 mají podobné útvary SR a NH stejný obsah, tedy QR = GH a AB : CD = EF : GH."),
            ("conclusion", "Závěr", "AB : CD = EF : GH ⇔ KAB : LCD = MF : NH", ["tri:KAB", "tri:LCD", "tri:MF", "tri:NH"], ["simArea"],
             "Když jsou tedy čtyři přímky úměrou, též přímkové — —.",
             "Úsečky jsou tedy úměrné právě tehdy, když jsou úměrné podobné útvary nad nimi, což bylo třeba dokázat.")
        ]
    },
    23: {
        "title_cs": "Rovnoúhlé rovnoběžníky mají obsahy v poměru složeném z poměrů jejich stran (AC : CF = (BC : CG) · (DC : CE)).",
        "title_en": "Equiangular parallelograms have to one another the ratio compounded of the ratios of their sides.",
        "kind": "theorem",
        "neg": ["Rovnoběžníky AC a CF musí mít shodný úhel ∠BCD = ∠ECG."],
        "deps_exp": ["I.14", "V.11", "V.22", "VI.1", "VI.12"],
        "deps_hid": [],
        "footnotes": [
            {"step": 0, "source": "Skládání poměrů", "text": "Pomocná trojice úseček K, L, M převádí součin poměrů (BC/CG)·(DC/CE) na jediný poměr K : M."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "AC : CF = (BC : CG) ∘ (DC : CE)", [], [],
             "Stejnoúhlé rovnoběžníky mají se k sobě jako poměry jejich stran (složené).",
             "Obsahy rovnoúhlých rovnoběžníků jsou v poměru složeném z poměrů jejich přilehlých stran."),
            ("setting_out", "Zadání rovnoúhlých rovnoběžníků AC, CF", "∠BCD = ∠ECG", ["tri:AC", "tri:CF"], ["ruler"],
             "Stejnoúhlými rovnoběžníky buďtež AC, CF, tak že ∠BCD = ∠ECG; pravím, že AC má se k CF jako poměry jejich stran složené.",
             "Nechť AC a CF jsou rovnoúhlé rovnoběžníky s ∠BCD = ∠ECG; tvrdím, že AC : CF je poměr složený z poměrů jejich stran."),
            ("construction", "Přiložení u C, doplnění CH a pomocné úsečky K, L, M", "BC:CG = K:L, DC:CE = L:M", ["tri:CH", "seg:K", "seg:L", "seg:M"], ["ruler", "fourthProp"],
             "Nuže buď BC s CG v přímce; tedy v přímce je též DC s CE. I doplňme rovnoběžník CH a buď vedle nějaká přímka K a buď BC : CG = K : L a DC : CE = L : M.",
             "Přiložme AC a CF u vrcholu C a doplňme pomocný rovnoběžník CH. Sestrojme úsečky K, L, M (VI.12) tak, aby K : L = BC : CG a L : M = DC : CE."),
            ("proof", "Zřetězení poměrů přes VI.1 a V.22", "AC : CH = K : L ∧ CH : CF = L : M ⇒ AC : CF = K : M", ["tri:AC", "tri:CH", "tri:CF", "seg:K", "seg:M"], ["exAequali", "ratioTrans"],
             "A ježto BC : CG = AC : CH, avšak BC : CG = K : L, tedy též K : L = AC : CH. Dále, ježto DC : CE = CH : CF, avšak DC : CE = L : M, tedy též L : M = CH : CF. Ježto tedy dokázáno, že K : L = AC : CH a L : M = CH : CF, tedy po řadě K : M = AC : CF. Avšak K k M má poměr složený z poměrů stran; tedy též AC k CF má poměr složený z poměrů stran.",
             "Podle VI.1 platí AC : CH = BC : CG = K : L a CH : CF = DC : CE = L : M. Podle V.22 (ex aequali) tedy AC : CF = K : M, což je právě poměr složený z poměrů stran."),
            ("conclusion", "Závěr", "AC : CF = K : M = (BC:CG)∘(DC:CE)", ["tri:AC", "tri:CF"], ["exAequali"],
             "Tedy stejnoúhlé rovnoběžníky mají se k sobě jako poměry jejich stran.",
             "Rovnoúhlé rovnoběžníky AC a CF tedy mají obsahy v poměru složeném z poměrů jejich stran, což bylo třeba dokázat.")
        ]
    },
    24: {
        "title_cs": "V každém rovnoběžníku jsou oba rovnoběžníky kolem úhlopříčky podobné celému rovnoběžníku i sobě navzájem.",
        "title_en": "In any parallelogram the parallelograms about the diameter are similar both to the whole and to one another.",
        "kind": "theorem",
        "neg": ["Rovnoběžníky EG a HK musí mít vrchol F ležící přesně na úhlopříčce AC."],
        "deps_exp": ["I.29", "V.16", "V.18", "V.22", "VI.2", "VI.4", "VI.21"],
        "deps_hid": [],
        "footnotes": [
            {"step": 0, "source": "Rovnoběžníky kolem úhlopříčky", "text": "Tato věta a její obrácení (VI.26) jsou klíčem pro přikládání ploch v VI.27–VI.29."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "EG ~ ABCD, HK ~ ABCD, EG ~ HK", [], [],
             "V každém rovnoběžníku jsou rovnoběžníky, jimiž prochází úhlopříčka, podobny celému i sobě navzájem.",
             "Rovnoběžníky ležící kolem úhlopříčky daného rovnoběžníku jsou podobné celému rovnoběžníku i sobě navzájem."),
            ("setting_out", "Zadání rovnoběžníku ABCD s úhlopříčkou AC a EG, HK", "Bod F na úhlopříčce AC", ["tri:ABCD", "tri:EG", "tri:HK", "seg:AC"], ["ruler"],
             "Buď rovnoběžníkem ABCD, úhlopříčkou jeho AC a rovnoběžníky, jimiž AC prochází, buďtež EG, HK; pravím, že EG i HK jsou podobny celému ABCD i sobě navzájem.",
             "Nechť ABCD je rovnoběžník s úhlopříčkou AC a EG, HK jsou rovnoběžníky kolem úhlopříčky se společným bodem F."),
            ("proof", "Úměrnost stran kolem společného úhlu A (VI.2, V.18, V.16)", "BE : EA = CF : FA = DG : GA ⇒ BA : AD = EA : AG", ["tri:EG", "tri:ABCD", "seg:AC"], ["thalesParallel", "componendo", "alternando"],
             "Neboť ježto v △ABC k jedné straně BC vedena rovnoběžka EF, BE : EA = CF : FA. Dále v △ACD vedena FG ∥ CD, tedy CF : FA = DG : GA; tedy BE : EA = DG : GA, součetně BA : AE = DA : AG a střídavě BA : AD = EA : AG.",
             "Z rovnoběžek EF ∥ BC a FG ∥ CD plyne podle VI.2 rovnost BE : EA = CF : FA = DG : GA; odtud součtově (V.18) a střídavě (V.16) platí BA : AD = EA : AG."),
            ("proof", "Rovnoúhlost a tranzitivita podobnosti (VI.4, VI.21)", "EG ~ ABCD, HK ~ ABCD ⇒ EG ~ HK", ["tri:EG", "tri:HK", "tri:ABCD"], ["simAA"],
             "Rovněž △ADC ~ △AGF a △ACB ~ △AFE, tedy ABCD je s EG stejnoúhlý a po řadě DC : CB = GF : FE; tedy ABCD ~ EG. Z téže příčiny ABCD ~ HK, a podle VI. XXI. tedy EG ~ HK.",
             "Z rovnoúhlých trojúhelníků △ADC ~ △AGF a △ACB ~ △AFE (I.29, VI.4) plyne rovnoúhlost a úměrnost zbývajících stran, tedy EG ~ ABCD, obdobně HK ~ ABCD, a podle VI.21 i EG ~ HK."),
            ("conclusion", "Závěr", "EG ~ ABCD ~ HK", ["tri:EG", "tri:HK", "tri:ABCD"], ["simAA"],
             "V každém tedy rovnoběžníku jsou — —.",
             "Rovnoběžníky EG a HK jsou tedy podobné celému ABCD i sobě navzájem, což bylo třeba dokázat.")
        ]
    },
    25: {
        "title_cs": "Sestrojit mnohoúhelník podobný prvnímu danému mnohoúhelníku a zároveň rovný obsahem druhému danému mnohoúhelníku.",
        "title_en": "To construct one and the same figure similar to a given rectilineal figure and equal to another given rectilineal figure.",
        "kind": "construction",
        "neg": ["Plutarchos vypráví, že Pythagoras za tento objev (tvar jednoho, obsah druhého) obětoval vola."],
        "deps_exp": ["I.44", "I.45", "V.11", "V.16", "VI.1", "VI.13", "VI.18", "VI.20"],
        "deps_hid": [],
        "footnotes": [
            {"step": 0, "source": "Slavná konstrukce tvaru a obsahu", "text": "Tato konstrukce (přikládání ploch I.44–45 + střední úměrná VI.13 + podobná kopie VI.18) je klíčovým nástrojem pro řešení kvadratických úloh v VI.28–VI.29."}
        ],
        "steps": [
            ("enunciation", "Znění úlohy", "Sestrojit KGH ~ ABC s obsahem KGH = D", [], [],
             "Sestav útvar přímkový danému podobný a jinému danému spolu rovný.",
             "Sestrojit mnohoúhelník podobný prvnímu danému mnohoúhelníku a rovný obsahem druhému danému mnohoúhelníku."),
            ("setting_out", "Zadání △ABC (tvar) a útvaru D (obsah)", "Úkol: KGH ~ ABC ∧ KGH = D", ["tri:ABC", "tri:D"], ["ruler"],
             "Daným útvarem přímkovým, jemuž má se podobný sestaviti, buď ABC, a kterému rovný, buď D; má se tedy sestaviti útvaru ABC podobný a zároveň útvaru D rovný.",
             "Nechť △ABC určuje požadovaný tvar a mnohoúhelník D požadovaný obsah."),
            ("construction", "Rovnoběžníky BE = ABC, EF = D, střední úměrná GH a △KGH", "BC : GH = GH : CF; KGH ~ ABC", ["tri:BE", "tri:EF", "seg:GH", "tri:KGH"], ["meanProp", "simPoly"],
             "Nuže přistavme si k BC rovnoběžník BE stejný s △ABC a k CE rovnoběžník CM stejný s D v ∠FCE = ∠CBL. A k BC, CF buď střední úměrnou GH, a na GH narýsujme △KGH trojúhelníku ABC podobný a podobně položený.",
             "K BC přiložme rovnoběžník BE o obsahu △ABC (I.44) a k CE rovnoběžník EF o obsahu D (I.45) se stejným úhlem, takže BC a CF leží v přímce. Sestrojme střední úměrnou GH k BC a CF (VI.13) a nad GH sestrojme △KGH ~ △ABC (VI.18)."),
            ("proof", "Ověření obsahu KGH = D (VI.19 důsl., VI.1, V.16)", "BC : CF = △ABC : △KGH = BE : EF ⇒ △KGH = EF = D", ["tri:KGH", "tri:ABC", "tri:BE", "tri:EF"], ["simArea", "alternando"],
             "A ježto BC : GH = GH : CF, tedy podle VI. XIX. důsl. BC : CF = △ABC : △KGH. Avšak též BC : CF = BE : EF; tedy △ABC : △KGH = BE : EF, a střídavě △ABC : BE = △KGH : EF. Avšak △ABC = BE, tedy též △KGH = EF = D. A jest i △KGH ~ △ABC.",
             "Protože BC : GH = GH : CF, platí podle důsledku VI.19/20 rovnost BC : CF = △ABC : △KGH. Zároveň podle VI.1 je BC : CF = BE : EF, takže △ABC : △KGH = BE : EF, a střídavě (V.16) △ABC : BE = △KGH : EF. Protože △ABC = BE, je △KGH = EF = D."),
            ("conclusion", "Závěr", "KGH ~ ABC ∧ KGH = D", ["tri:KGH", "tri:ABC"], ["simPoly"],
             "Tedy sestaven jest útvar přímkový danému podobný — —.",
             "Trojúhelník KGH je tedy podobný △ABC a má stejný obsah jako D, což bylo třeba sestrojit.")
        ]
    },
    26: {
        "title_cs": "Oddělí-li se od rovnoběžníku podobný a podobně položený rovnoběžník se společným úhlem, leží oba kolem téže úhlopříčky.",
        "title_en": "If from a parallelogram there be taken away a parallelogram similar and similarly situated to the whole and having a common angle with it, it is about the same diameter with the whole.",
        "kind": "theorem",
        "neg": ["Obrácení věty VI.24; oba rovnoběžníky musí sdílet společný úhel ∠DAB."],
        "deps_exp": ["I.31", "V.9", "V.11", "VI.24"],
        "deps_hid": [],
        "footnotes": [
            {"step": 0, "source": "Obrácení VI.24", "text": "Důkaz sporem: kdyby úhlopříčka AC neprocházela bodem F, rovnoběžník KG kolem úhlopříčky by dal spor AE = AK."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "AF ~ ABCD (společný ∠DAB) ⇒ A, F, C leží na jedné úhlopříčce", [], [],
             "Když se od rovnoběžníku oddělí rovnoběžník celému podobný a podobně položený, mající s ním společný úhel, má s celým touž úhlopříčku.",
             "Oddělí-li se od rovnoběžníku podobný a podobně položený rovnoběžník se společným úhlem, má s celým rovnoběžníkem společnou úhlopříčku."),
            ("setting_out", "Zadání ABCD a podobného AF se společným ∠DAB", "Spor: úhlopříčka AHC mimo F", ["tri:ABCD", "tri:AF", "seg:AC"], ["ruler"],
             "Nuže od rovnoběžníku ABCD oddělme rovnoběžník AF celému ABCD podobný a podobně položený, mající ∠DAB s ním společný; pravím, že ABCD má s AF touž úhlopříčku.",
             "Nechť od rovnoběžníku ABCD je oddělen podobný rovnoběžník AF se společným úhlem ∠DAB; tvrdím, že F leží na úhlopříčce AC."),
            ("proof", "Důkaz sporem pomocí VI.24 a V.9", "GA : AK = DA : AB = GA : AE ⇒ AK = AE (spor)", ["tri:ABCD", "tri:AF", "seg:HK", "seg:AE", "seg:AK"], ["parallel", "ratioTrans"],
             "Nuže nebuď tak, nýbrž, možno-li, budiž úhlopříčkou AHC, a prodloužíce GF veďme do H a bodem H veďme HK ∥ AD. Ježto tedy ABCD má s KG touž úhlopříčku, tedy DA : AB = GA : AK (VI. XXIV.). Avšak ABCD ~ EG a proto DA : AB = GA : AE; tedy též GA : AK = GA : AE. Tedy AE = AK, menší stejná s větší, což právě nemožno.",
             "Kdyby úhlopříčka AC neprocházela bodem F, protnula by přímku GF v jiném bodě H; veďme HK ∥ AD (I.31). Podle VI.24 je pak rovnoběžník KG podobný ABCD, takže GA : AK = DA : AB = GA : AE. Podle V.9 tedy AK = AE — spor."),
            ("conclusion", "Závěr", "ABCD a AF mají společnou úhlopříčku AC", ["tri:ABCD", "tri:AF", "seg:AC"], ["simAA"],
             "Když se tedy od rovnoběžníku oddělí — —.",
             "Rovnoběžník AF má tedy s rovnoběžníkem ABCD tutéž úhlopříčku AC, což bylo třeba dokázat.")
        ]
    },
    27: {
        "title_cs": "Ze všech rovnoběžníků přiložených k téže úsečce s deficitem podobným rovnoběžníku na její polovině má největší obsah ten, který je sestrojen na polovině (diorismos pro VI.28).",
        "title_en": "Of all the parallelograms applied to the same straight line and deficient by parallelogrammic figures similar and similarly situated to that described on the half of the straight line, that parallelogram is greatest which is applied to the half of the straight line and is similar to the defect.",
        "kind": "theorem",
        "neg": ["Algebraický význam: funkce f(x) = x·(a − x) nabývá maxima v x = a/2 s hodnotou a²/4 (podmínka řešitelnosti kvadratické rovnice v VI.28!)."],
        "deps_exp": ["I.36", "I.43", "VI.26"],
        "deps_hid": ["I.C.N.8"],
        "footnotes": [
            {"step": 0, "source": "První extremální věta (maximum)", "text": "VI.27 je nejstarší známý důkaz maxima kvadratické funkce x(a − x) ≤ (a/2)² — slouží jako podmínka řešitelnosti (diorismos) pro eliptické přiložení plochy v VI.28."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "Max obsah AD = na polovině AC úsečky AB", [], [],
             "Ze všech rovnoběžníků k téže přímce přistavených, jimž scházejí doplňovací rovnoběžníky podobné a stejnolehlé s tím, jenž sestrojen jest na polovině, největší jest rovnoběžník přistavený k polovině, podobný doplňku.",
             "Ze všech rovnoběžníků přiložených k úsečce AB s deficitem podobným rovnoběžníku DB na její polovině má největší obsah rovnoběžník AD na polovině AC."),
            ("setting_out", "Zadání rozpůlené AB v C, AD na polovině a jiného AF", "AC = CB, DB ~ FB", ["seg:AB", "tri:AD", "tri:DB", "tri:AF", "tri:FB"], ["bisectSeg"],
             "Přímkou buď AB a buď rozpůlena v C, a ku přímce AB buď přistaven rovnoběžník AD, tak aby mu scházel doplňovací rovnoběžník DB, sestrojený na polovině CB; a přistavme jiný rovnoběžník AF s deficitem FB ~ DB; pravím, že AD > AF.",
             "Nechť C je střed AB, AD je rovnoběžník na polovině AC (s deficitem DB na CB) a AF je jiný rovnoběžník s deficitem FB ~ DB; tvrdím, že AD > AF."),
            ("proof", "Společná úhlopříčka DB (VI.26) a doplňky (I.43)", "AF = gnómon LMN < DB = AD", ["seg:DB", "tri:AD", "tri:AF", "tri:DB"], ["complements", "applyDeficit"],
             "Neboť ježto DB ~ FB, mají touž úhlopříčku (VI. XXVI.). Veďme jejich úhlopříčku DB. Ježto tedy CF = FE (I. XLIII.), společným pak FB, tedy celý CH = KE. Avšak CH = CG, ježto též AC = CB. Tedy též CG = KE. Společným buď CF; tedy AF roven je soudélníku LMN; pročež DB, tj. AD > AF.",
             "Podle VI.26 mají podobné rovnoběžníky DB a FB společnou úhlopříčku. Podle I.43 se rovnají doplňky CF = FE, po přičtení FB tedy CH = KE; protože AC = CB, platí podle I.36 i CG = CH = KE. Přičtením CF dostaneme, že obsah AF se rovná gnómonu v DB, který je ostře menší než celý DB (= AD)."),
            ("conclusion", "Závěr", "AD > AF (maximum na polovině)", ["tri:AD", "tri:AF"], ["applyDeficit"],
             "Ze všech tedy rovnoběžníků k téže přímce — —.",
             "Rovnoběžník AD na polovině úsečky AB má tedy ze všech takových rovnoběžníků největší obsah, což bylo třeba dokázat.")
        ]
    },
    28: {
        "title_cs": "K dané úsečce přiložit rovnoběžník rovný obsahem danému mnohoúhelníku s deficitem podobným danému rovnoběžníku (geometrické řešení ax − x² = c).",
        "title_en": "To a given straight line to apply a parallelogram equal to a given rectilineal figure and deficient by a parallelogrammic figure similar to a given one: thus the given rectilineal figure must not be greater than the parallelogram described on the half of the straight line and similar to the defect.",
        "kind": "construction",
        "neg": ["Diorismos (podmínka řešitelnosti z VI.27): daný obsah C nesmí být větší než obsah rovnoběžníku na polovině AB (tj. diskriminant a²/4 − c ≥ 0!)."],
        "deps_exp": ["I.10", "I.36", "I.43", "VI.18", "VI.25", "VI.26", "VI.27"],
        "deps_hid": [],
        "footnotes": [
            {"step": 0, "source": "Geometrická kvadratická rovnice (elipsa)", "text": "Klasické ‚eliptické přiložení plochy‘ (elleipsis = deficit): pro čtverec D řeší rovnici x(a − x) = c, tedy x = a/2 − √((a/2)² − c)."}
        ],
        "steps": [
            ("enunciation", "Znění úlohy a podmínka řešitelnosti", "Přiložit TS = C s deficitem ~ D (podmínka C ≤ EBFG)", [], [],
             "Přistav k dané přímce rovnoběžník útvaru danému přímkovému rovný, aby mu scházel doplňovací rovnoběžník danému podobný; daný však útvar přímkový nesmí býti větší než útvar sestrojený na polovině, doplňku podobný.",
             "K dané úsečce přiložit rovnoběžník o obsahu rovného danému mnohoúhelníku C s deficitem podobným danému rovnoběžníku D (při podmínce, že C nepřevyšuje rovnoběžník na polovině úsečky)."),
            ("setting_out", "Zadání AB, obsahu C a tvaru D; půlení AB v E", "AE = EB, rovnoběžník EBFG ~ D na polovině EB", ["seg:AB", "tri:C", "tri:D", "tri:EBFG", "tri:AG"], ["bisectSeg", "simPoly"],
             "Danou přímkou buď AB, daným útvarem C (≤ na polovině) a D; rozpolme AB v bodě E a narýsujme na EB rovnoběžník EBFG útvaru D podobný a podobně položený a doplňme rovnoběžník AG.",
             "Nechť je dána úsečka AB, obsah C a tvar D. Rozpůlme AB v E (I.10), nad EB sestrojme EBFG ~ D (VI.18) a doplňme AG."),
            ("construction", "Sestrojení KLMN ~ D o obsahu EBFG − C a vložení GQ", "GQ ≅ KLMN v rohu G, společná úhlopříčka GB", ["tri:GQ", "tri:TS", "seg:GB"], ["applyDeficit", "simPoly"],
             "Jest-li AG = C, úkol je vykonán. Jinak GB > C; rozdílu GB − C rovný a D podobný sestavme KLMN (VI. XXV.). Nanesme GO = KL a GP = LM a doplňme rovnoběžník OGPQ; pročež GQ ~ GB a mají touž úhlopříčku GB (VI. XXVI.).",
             "Je-li AG = C, máme řešení. Jinak sestrojme podle VI.25 rovnoběžník KLMN ~ D o obsahu GB − C a vložme jeho shodnou kopii OGPQ do rohu G rovnoběžníku EBFG; podle VI.26 leží Q na úhlopříčce GB."),
            ("proof", "Rovnost obsahu TS = gnómon = C (I.43, I.36)", "TS = gnómon UXV = GB − GQ = C", ["tri:TS", "tri:GQ", "tri:EBFG"], ["complements", "applyDeficit"],
             "Ježto tedy GB = C + KM a GQ = KM, tedy zbývající soudélník UXV = C. A ježto PR = OS (I. XLIII.), společným buď QB; tedy celý PB = OB = TE (I. XXXVI.). Společným buď OS; tedy celý TS rovná se soudélníku UXV = C.",
             "Zbývající gnómon v EBFG má obsah GB − GQ = C. Podle I.43 a I.36 se rovná levý pás TE pravému PB, takže po přičtení OS má přiložený rovnoběžník TS přesně obsah gnómonu, tedy C (a jeho deficit QB ~ D)."),
            ("conclusion", "Závěr", "TS = C, deficit QB ~ D", ["tri:TS"], ["applyDeficit"],
             "Tedy k dané přímce AB přistaven rovnoběžník — —.",
             "K úsečce AB je tedy přiložen rovnoběžník TS o obsahu C s deficitem podobným D, což bylo třeba sestrojit.")
        ]
    },
    29: {
        "title_cs": "K dané úsečce přiložit rovnoběžník rovný obsahem danému mnohoúhelníku s přesahem podobným danému rovnoběžníku (geometrické řešení ax + x² = c).",
        "title_en": "To a given straight line to apply a parallelogram equal to a given rectilineal figure and exceeding by a parallelogrammic figure similar to a given one.",
        "kind": "construction",
        "neg": ["Na rozdíl od VI.28 má tato úloha (hyperbolické přiložení plochy: ax + x² = c) kladné řešení vždy, bez horní meze na C!"],
        "deps_exp": ["I.10", "I.36", "I.43", "VI.18", "VI.25", "VI.26"],
        "deps_hid": [],
        "footnotes": [
            {"step": 0, "source": "Geometrická kvadratická rovnice (hyperbola)", "text": "Hyperbolické přiložení plochy (hyperbolé = přesah): řeší x(a + x) = c, tedy x = √((a/2)² + c) − a/2. Hned v VI.30 se používá pro zlatý řez!"}
        ],
        "steps": [
            ("enunciation", "Znění úlohy", "Přiložit AO = C s přesahem PO ~ D", [], [],
             "Přistav k dané přímce rovnoběžník obrazci danému přímkovému rovný, přesahující o útvar rovnoběžníku danému podobný.",
             "K dané úsečce přiložit rovnoběžník o obsahu rovného danému mnohoúhelníku C s přesahem podobným danému rovnoběžníku D."),
            ("setting_out", "Zadání AB, obsahu C a tvaru D; půlení AB v E", "AE = EB, rovnoběžník EL ~ D na polovině EB", ["seg:AB", "tri:C", "tri:D", "tri:EL"], ["bisectSeg", "simPoly"],
             "Danou přímkou buď AB, daným útvarem C a D; rozpolme AB v E a narýsujme na EB rovnoběžník EL útvaru D podobný a podobně položený.",
             "Nechť je dána úsečka AB, obsah C a tvar D. Rozpůlme AB v E (I.10) a nad EB sestrojme rovnoběžník EL ~ D (VI.18)."),
            ("construction", "Sestrojení GH ~ D o obsahu EL + C a zvětšení na MN", "MN ≅ GH kolem společné úhlopříčky FO", ["tri:MN", "tri:AO", "seg:FO"], ["applyDeficit", "simPoly"],
             "Zřiďme GH rovný součtu EL + C a zároveň útvaru D podobný (VI. XXV.). Prodlužme FL, FE tak, aby FM = KH a FN = KG, a doplňme MN; tedy MN ~ EL a mají touž úhlopříčku FO (VI. XXVI.).",
             "Sestrojme podle VI.25 rovnoběžník GH ~ D o obsahu EL + C a přenesme jej od vrcholu F jako MN; podle VI.26 mají EL a MN společnou úhlopříčku FO."),
            ("proof", "Rovnost obsahu AO = gnómon = C (I.43, I.36)", "AO = gnómon UXV = MN − EL = C", ["tri:AO", "tri:EL", "tri:MN"], ["complements", "applyDeficit"],
             "Ježto GH = EL + C a GH = MN, odečtením EL zbývající soudélník UXV = C. A ježto AE = EB, též AN = NB = LP (I. XXXVI., I. XLIII.). Společným přičtěme EO; tedy celý AO rovná se soudélníku UXV = C.",
             "Gnómon MN − EL má obsah C. Podle I.36 a I.43 platí AN = NB = LP; přičtením společného EO dostaneme, že celý rovnoběžník AO má obsah C a přesahuje o PO ~ D."),
            ("conclusion", "Závěr", "AO = C, přesah PO ~ D", ["tri:AO"], ["applyDeficit"],
             "Tedy k dané přímce AB přistaven rovnoběžník — —.",
             "K úsečce AB je tedy přiložen rovnoběžník AO o obsahu C s přesahem podobným D, což bylo třeba sestrojit.")
        ]
    },
    30: {
        "title_cs": "Rozdělit danou úsečku v krajním a středním poměru (zlatý řez pomocí VI.29).",
        "title_en": "To cut a given finite straight line in extreme and mean ratio.",
        "kind": "construction",
        "neg": ["Druhá (proporcionální) konstrukce zlatého řezu v Základech — oproti II.11 využívá přímo VI.29 a VI.14."],
        "deps_exp": ["Def.VI.3", "I.46", "VI.14", "VI.29"],
        "deps_hid": [],
        "footnotes": [
            {"step": 0, "source": "Zlatý řez (AB : AE = AE : EB)", "text": "Zlatý poměr φ = (1 + √5)/2 ≈ 1,618. Na rozdíl od II.11 (kde se formuluje rovností obsahů) je zde definován přímo jako úměra Def. VI.3."}
        ],
        "steps": [
            ("enunciation", "Znění úlohy", "Rozdělit AB v E tak, aby AB : AE = AE : EB", [], [],
             "Rozděl danou přímku omezenou poměrem krajním a středním (VI. vým. 3.).",
             "Rozdělit danou úsečku v krajním a středním poměru (zlatým řezem)."),
            ("setting_out", "Zadání úsečky AB a čtverce BC", "Čtverec BC nad AB", ["seg:AB", "tri:BC"], ["squareOn"],
             "Danou přímkou omezenou buď AB; má se tedy přímka AB rozděliti poměrem krajním a středním. Narýsujme na AB čtverec BC;",
             "Nechť je dána úsečka AB; nad AB sestrojme čtverec BC (I.46)."),
            ("construction", "Přiložení obdélníku CD = BC s čtvercovým přesahem AD (VI.29)", "CD = BC, přesah AD je čtverec", ["tri:CD", "tri:AD", "pt:E"], ["applyDeficit", "goldenCut"],
             "a přistavme k AC rovnoběžník CD čtverci BC rovný, přesahující útvarem AD čtverci BC podobným (VI. XXIX.). Jest pak BC čtverec, tedy též AD je čtverec.",
             "K straně AC přiložme podle VI.29 obdélník CD o obsahu čtverce BC přesahující o čtverec AD; tím se určí dělicí bod E na AB."),
            ("proof", "Odečtení CE a obrácená úměrnost (VI.14)", "BF = AD ⇒ FE : ED = AE : EB ⇒ AB : AE = AE : EB", ["tri:BF", "tri:AD", "seg:AB", "seg:AE", "seg:EB"], ["ratioDef5", "goldenCut"],
             "A ježto BC = CD, společným odečtěme CE; tedy zbývající BF = AD. Jest pak s ním i stejnoúhlý; tedy podle VI. XIV. FE : ED = AE : EB. Avšak FE = AB a ED = AE; tedy BA : AE = AE : EB. I jest AB > AE, tedy též AE > EB.",
             "Odečtením společného obdélníku CE od rovných obsahů BC = CD dostaneme BF = AD. Podle VI.14 jsou jejich strany v obráceném poměru: FE : ED = AE : EB. Protože FE = AB a ED = AE, platí AB : AE = AE : EB."),
            ("conclusion", "Závěr", "AB : AE = AE : EB (zlatý řez)", ["seg:AB", "seg:AE", "seg:EB"], ["goldenCut"],
             "Tedy přímka AB rozdělena jest v E poměrem krajním a středním a větší její úsečkou jest AE; což právě bylo vykonati.",
             "Úsečka AB je tedy bodem E rozdělena v krajním a středním poměru (zlatým řezem), což bylo třeba sestrojit.")
        ]
    },
    31: {
        "title_cs": "V pravoúhlém trojúhelníku se obsah libovolného mnohoúhelníku nad přeponou rovná součtu obsahů podobných a podobně položených mnohoúhelníků nad odvěsnami (zobecněná Pythagorova věta).",
        "title_en": "In right-angled triangles the figure on the side subtending the right angle is equal to the similar and similarly described figures on the sides containing the right angle.",
        "kind": "theorem",
        "neg": ["Platí nejen pro čtverce (I.47), ale pro jakékoli podobné útvary (rovnostranné trojúhelníky, pětiúhelníky, dokonce i půlkruhy!)."],
        "deps_exp": ["I.12", "V.24", "VI.8", "VI.20"],
        "deps_hid": [],
        "footnotes": [
            {"step": 0, "source": "Zobecněná Pythagorova věta", "text": "Mnohem kratší a obecnější důkaz než I.47: využívá pouze výšku na přeponu (VI.8) a kvadratické škálování obsahů (VI.20)."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "Útvar(BC) = Útvar(AB) + Útvar(AC)", [], [],
             "V trojúhelnících pravoúhlých útvar sestrojený na přeponě rovná se součtu útvarů podobných a stejnolehlých, sestrojených na odvěsnách.",
             "V každém pravoúhlém trojúhelníku má mnohoúhelník nad přeponou stejný obsah jako součet podobných a podobně položených mnohoúhelníků nad oběma odvěsnami."),
            ("setting_out", "Zadání pravoúhlého △ABC a výšky AD ⊥ BC", "∠BAC = R, AD ⊥ BC, podobné útvary nad BC, AB, AC", ["tri:ABC", "seg:AD", "seg:BC", "seg:AB", "seg:AC", "tri:FBC", "tri:FAB", "tri:FAC"], ["perpDrop"],
             "Trojúhelníkem pravoúhlým buď ABC a měj pravý úhel BAC; pravím, že útvar na BC rovná se součtu útvarů podobných a stejnolehlých, sestrojených na BA, AC. Veďme kolmici AD.",
             "Nechť △ABC je pravoúhlý s pravým úhlem ∠BAC a nad jeho stranami jsou sestrojeny podobné útvary; spusťme výšku AD na přeponu BC (I.12)."),
            ("proof", "Aplikace VI.8, důsledku VI.20 a součtu V.24", "BD:BC = Útvar(AB):Útvar(BC), CD:BC = Útvar(AC):Útvar(BC) ⇒ součet = 1", ["seg:BD", "seg:DC", "seg:BC", "tri:FBC", "tri:FAB", "tri:FAC"], ["euclidAlt", "simArea", "genPythagoras"],
             "Ježto tedy v pravoúhlém △ABC vedena kolmice AD, tedy △ABD ~ △ABC ~ △ADC (VI. VIII.); tedy CB : BA = AB : BD. Podle VI. XX. důsl. tedy CB : BD jako útvar na CB k útvaru na BA. Z téže příčiny ovšem též BC : CD jako útvar na BC k útvaru na CA. Pročež podle V. XXIV. také BC : (BD + DC) jako útvar na BC k součtu útvarů na BA, AC. Avšak BC = BD + DC; tedy též útvar na BC rovná se součtu útvarů na BA, AC.",
             "Podle VI.8 platí BC : AB = AB : BD a BC : AC = AC : CD. Podle důsledku VI.20 se tedy poměr úseček BD : BC rovná poměru obsahu útvaru nad AB k obsahu útvaru nad BC, a CD : BC poměru útvaru nad AC k útvaru nad BC. Sečtením podle V.24 platí (BD + DC) : BC = (Útvar(AB) + Útvar(AC)) : Útvar(BC); jelikož BD + DC = BC, rovnají se i obsahy."),
            ("conclusion", "Závěr", "Útvar(BC) = Útvar(AB) + Útvar(AC)", ["tri:FBC", "tri:FAB", "tri:FAC"], ["genPythagoras"],
             "Tedy v trojúhelnících pravoúhlých útvar na přeponě — —.",
             "Obsah útvaru nad přeponou BC se tedy rovná součtu obsahů podobných útvarů nad odvěsnami AB a AC, což bylo třeba dokázat.")
        ]
    },
    32: {
        "title_cs": "Přiloží-li se dva trojúhelníky s úměrnými dvěma stranami vrcholem k sobě tak, že odpovídající strany jsou rovnoběžné, leží zbývající dvě strany v jedné přímce.",
        "title_en": "If two triangles having two sides proportional to two sides be placed together at one angle so that their corresponding sides are also parallel, the remaining sides of the triangles will be in a straight line.",
        "kind": "theorem",
        "neg": ["Pomocné lemma používané v Knize XIII při konstrukci pravidelných mnohostěnů (dvanáctistěnu a dvacetistěnu)."],
        "deps_exp": ["I.14", "I.29", "I.32", "VI.6"],
        "deps_hid": [],
        "footnotes": [
            {"step": 0, "source": "Význam pro Knihu XIII", "text": "Tato na první pohled nenápadná věta se používá při důkazu kolinearity vrcholů ve XIII.17."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "AB:AC = DC:DE, AB∥DC, AC∥DE ⇒ B, C, E v přímce", [], [],
             "Když se dva trojúhelníky mající dvě a dvě strany úměrné sestaví úhlem k úhlu tak, aby souhlasné strany byly též rovnoběžné, zbývající strany těch trojúhelníků budou v přímce.",
             "Přiloží-li se dva trojúhelníky se dvěma úměrnými stranami k sobě vrcholem tak, že odpovídající strany jsou rovnoběžné, leží třetí strany v jedné přímce."),
            ("setting_out", "Zadání △ABC a △DCE s AB ∥ DC, AC ∥ DE", "AB : AC = DC : DE", ["tri:ABC", "tri:DCE", "seg:AB", "seg:DC", "seg:AC", "seg:DE", "seg:BC", "seg:CE"], ["parallel"],
             "Dvěma trojúhelníky buďtež ABC, DCE a mějte AB : AC = DC : DE, a AB ∥ DC, AC ∥ DE; pravím, že BC je s CE v přímce.",
             "Nechť v trojúhelnících ABC a DCE platí AB : AC = DC : DE a současně AB ∥ DC, AC ∥ DE; tvrdím, že B, C, E leží v jedné přímce."),
            ("proof", "Podobnost VI.6, součet úhlů (I.32) a kolinearita (I.14)", "∠ACE + ∠ACB = 2R ⇒ BC a CE v přímce", ["angle:BAC", "angle:ACD", "angle:CDE", "angle:ACB", "angle:DCE"], ["parallelAngles", "simSAS", "angleSum"],
             "Neboť ježto AB ∥ DC a protíná je přímka AC, střídavé úhly ∠BAC = ∠ACD. Z téže příčiny ovšem též ∠CDE = ∠ACD; pročež také ∠BAC = ∠CDE. Tedy podle VI. VI. △ABC ~ △DCE; tedy ∠ABC = ∠DCE. Celý tedy ∠ACE = ∠ABC + ∠BAC. Společným buď ∠ACB; tedy ∠ACE + ∠ACB = ∠ABC + ∠BAC + ∠ACB = 2 R; tedy BC s CE jsou v přímce (I. XIV.).",
             "Podle I.29 platí ∠BAC = ∠ACD = ∠CDE. Protože AB : AC = DC : DE, jsou trojúhelníky podobné podle VI.6 (sus), odkud ∠ABC = ∠DCE. Součet ∠ACE + ∠ACB = (∠ACD + ∠DCE) + ∠ACB = ∠BAC + ∠ABC + ∠ACB = 2R (I.32), takže podle I.14 leží BC a CE v jedné přímce."),
            ("conclusion", "Závěr", "B, C, E leží v jedné přímce", ["seg:BC", "seg:CE"], ["simSAS"],
             "Když se tedy dva trojúhelníky mající dvě a dvě — —.",
             "Strany BC a CE tedy leží v jedné přímce, což bylo třeba dokázat.")
        ]
    },
    33: {
        "title_cs": "Ve shodných kružnicích mají středové i obvodové úhly týž poměr jako oblouky, na kterých stojí.",
        "title_en": "In equal circles angles have the same ratio as the circumferences on which they stand, whether they stand at the centres or at the circumferences.",
        "kind": "theorem",
        "neg": ["Zobecnění III.26–27 na obecné (i nesouměřitelné) poměry pomocí Eudoxova kritéria Def. V.5 — základ obloukové míry (radiánů)!"],
        "deps_exp": ["Def.V.5", "III.20", "III.27", "V.15"],
        "deps_hid": [],
        "footnotes": [
            {"step": 0, "source": "Základ radiánové míry úhlu", "text": "Závěrečná věta Knihy VI dokazuje přímou úměrnost mezi úhlem a délkou oblouku pomocí téže Eudoxovy metody ekvimultiplů jako VI.1."}
        ],
        "steps": [
            ("enunciation", "Znění věty", "∠BGC : ∠EHF = obl. BC : obl. EF = ∠BAC : ∠EDF", [], [],
             "Ve stejných kruzích úhly mají se k sobě jak oblouky, na nichž stojí, ať jsou středové, ať obvodové.",
             "Ve shodných kružnicích jsou středové i obvodové úhly přímo úměrné délkám oblouků, na kterých stojí."),
            ("setting_out", "Zadání shodných kružnic ABC, DEF a úhlů", "Středové ∠BGC, ∠EHF a obvodové ∠BAC, ∠EDF", ["circle:ABC", "circle:DEF", "angle:BGC", "angle:EHF", "angle:BAC", "angle:EDF", "arc:BC", "arc:EF"], ["compass"],
             "Stejnými kruhy buďtež ABC, DEF a úhly středovými při G, H buďte BGC, EHF, obvodovými pak BAC, EDF; pravím, že ∠BGC : ∠EHF = obl. BC : obl. EF = ∠BAC : ∠EDF.",
             "Nechť ABC a DEF jsou shodné kružnice se středy G a H, středovými úhly ∠BGC, ∠EHF a obvodovými ∠BAC, ∠EDF."),
            ("construction", "Nanesení násobků oblouků CK, KL a FM, MN", "obl. BL = m·BC, obl. EN = n·EF", ["arc:CK", "arc:KL", "arc:FM", "arc:MN", "seg:GK", "seg:GL", "seg:HM", "seg:HN"], ["equimultiple", "ruler"],
             "Nuže budiž oblouku BC rovných po řadě několik CK, KL, oblouku pak EF rovných několik FM, MN, a veďme spojnice GK, GL, HM, HN.",
             "Nanesme za sebou několik oblouků CK, KL shodných s BC a jiný libovolný počet oblouků FM, MN shodných s EF a spojme poloměry GK, GL, HM, HN."),
            ("proof", "Eudoxovo kritérium (Def. V.5) a přenos na obvodové úhly (III.20, V.15)", "obl. BL ⋚ obl. EN ⇔ ∠BGL ⋚ ∠EHN ⇒ ∠BGC : ∠EHF = obl. BC : obl. EF = ∠BAC : ∠EDF", ["angle:BGC", "angle:EHF", "angle:BAC", "angle:EDF", "arc:BC", "arc:EF"], ["equimultiple", "ratioDef5"],
             "Ježto tedy obl. BC = CK = KL, též ∠BGC = ∠CGK = ∠KGL (III. XXVII.); tedy jakým násobkem oblouku BC jest BL, takovým násobkem úhlu BGC jest ∠BGL, a obdobně EN a ∠EHN z EF a ∠EHF. Jest-li tedy obl. BL ⋚ EN, je též ∠BGL ⋚ ∠EHN; tedy obl. BC : obl. EF = ∠BGC : ∠EHF. Avšak ∠BGC : ∠EHF = ∠BAC : ∠EDF (V. XV., III. XX.); tedy obl. BC : obl. EF = ∠BGC : ∠EHF = ∠BAC : ∠EDF.",
             "Podle III.27 jsou k rovným obloukům přiřazeny rovné středové úhly, takže oblouk BL a ∠BGL jsou stejnými násobky oblouku BC a ∠BGC (a obdobně EN, ∠EHN z EF, ∠EHF). Současně platí obl. BL ⋚ EN ⇔ ∠BGL ⋚ ∠EHN, odkud podle Def. V.5 plyne obl. BC : obl. EF = ∠BGC : ∠EHF. Protože středové úhly jsou dvojnásobky obvodových (III.20), platí podle V.15 totéž i pro obvodové úhly ∠BAC : ∠EDF."),
            ("conclusion", "Závěr", "obl. BC : obl. EF = ∠BGC : ∠EHF = ∠BAC : ∠EDF", ["angle:BGC", "angle:EHF", "arc:BC", "arc:EF"], ["ratioDef5"],
             "Tedy ve stejných kruzích úhly mají se k sobě, jak oblouky, na nichž stojí, ať jsou středové, ať obvodové; což právě bylo dokázati.",
             "Úhly ve shodných kružnicích (středové i obvodové) mají tedy týž poměr jako oblouky, na kterých stojí, což bylo třeba dokázat.")
        ]
    }
}


def split_paras_to_n(paras, n):
    if not paras:
        return [""] * n
    if len(paras) == n:
        return list(paras)
    if len(paras) < n:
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
    if n == 1:
        return [" ".join(paras)]
    if n == 2:
        return [paras[0], " ".join(paras[1:])]
    first, last, mid = paras[0], paras[-1], paras[1:-1]
    k = n - 2
    chunks = []
    for i in range(k):
        a = (i * len(mid)) // k
        b = ((i + 1) * len(mid)) // k
        chunks.append(" ".join(mid[a:b]) if b > a else "")
    return [first] + chunks + [last]


def clean_perseus_en(txt: str) -> str:
    txt = re.sub(r"\s+", " ", txt).strip()
    return txt


def build():
    raw = json.loads(PERSEUS_PATH.read_text(encoding="utf-8"))

    definitions = []
    for num in range(1, 5):
        k = str(num)
        grc = " ".join(raw["grc_definitions"][k]["paragraphs"]).strip()
        en = clean_perseus_en(" ".join(raw["eng_definitions"][k]["paragraphs"]))
        cs, cs_mod = DEFS_CS[num]
        definitions.append({
            "id": f"Def.VI.{num}",
            "short_id": f"Def. VI.{num}",
            "number": num,
            "grc": grc,
            "grc_lat": transliterate_greek(grc),
            "en": en,
            "cs": cs,
            "cs_mod": cs_mod,
        })

    propositions = []
    for num in range(1, 34):
        k = str(num)
        spec = PROPS[num]
        grc_paras = raw["grc"][k]["paragraphs"]
        en_paras = [clean_perseus_en(p) for p in raw["eng"][k]["paragraphs"]]
        n_steps = len(spec["steps"])
        grc_aligned = split_paras_to_n(grc_paras, n_steps)
        en_aligned = split_paras_to_n(en_paras, n_steps)

        segments = []
        pts_set, segs_set, polys_set, angs_set, circs_set = set(), set(), set(), set(), set()
        for idx, (part, op_label, claim, focus, tools, cs, cs_mod) in enumerate(spec["steps"]):
            for f in focus:
                if f.startswith("seg:"):
                    segs_set.add(f)
                    for ch in f[4:]:
                        pts_set.add("pt:" + ch)
                elif f.startswith("tri:"):
                    polys_set.add(f)
                    for ch in f[4:]:
                        pts_set.add("pt:" + ch)
                elif f.startswith("angle:"):
                    angs_set.add(f)
                    for ch in f[6:]:
                        pts_set.add("pt:" + ch)
                elif f.startswith("circle:"):
                    circs_set.add(f)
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
            "id": f"VI.{num}",
            "book": 6,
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
                "circles": sorted(circs_set),
                "angles": sorted(angs_set),
                "polygons": sorted(polys_set),
            },
            "segments": segments,
        })

    out = {
        "book": 6,
        "title_cs": "Kniha VI — Podobnost rovinných útvarů a aplikace poměrů",
        "title_en": "Book VI — Similarity of Plane Figures and Applications of Proportions",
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
