"""
Curates Book II (Propositions II.1–II.14) in data/book2_aligned.json:
  1. Re-extracts clean entities (points A-U, segments, 2/3/4-letter polygons, angles, circles)
     using the fixed case-sensitive extract_entities_from_en().
  2. Fixes minor Servít 1907 OCR / paragraph-split artifacts while preserving authentic 1907 Czech.
  3. Adds Book II Definitions (Def. 1: rectangle; Def. 2: gnomon / Servít's 'soudélník').
  4. Applies curated Gold modern Czech (cs_mod), mathematical/terminological footnotes,
     negative conditions, and explicit/axiomatic dependencies for all 14 propositions.
"""
import json
import os
import sys

sys.path.insert(0, os.path.abspath("scripts"))
from greek_translit import transliterate_greek
from process_book import extract_entities_from_en

BOOK2_GOLD = {
    "II.1": {
        "title_cs": "Distributivní zákon pro obdélníky (a(b + c + d) = ab + ac + ad)",
        "cs_fix": {
            "setting_out": "Buďte dvě přímky A, BC, a BC buď rozdělena jakkoli v bodech D, E; pravím, že pravoúhelník sevřený přímkami A, BC rovná se pravoúhelníkům sevřeným přímkami A, BD a A, DE a ještě A, EC.",
            "proof": "Nuže veďme z B k BC kolmici BF, a budiž BG = A, a z G veďme GH ∥ BC, a z D, E, C veďme DK, EL, CH rovnoběžně s BG. Patrně BH = BK + DL + EH. A BH jest z A, BC, neboť je sevřen přímkami GB, BC, a BG = A; BK jest z A, BD, neboť sevřen jest přímkami GB, BD, a BG = A; DL je z A, DE, neboť DK, t. j. BG = A. A podobně ještě EH je z A, EC; tedy pravoúhelník z A, BC rovná se pravoúhelníkům z A, BD a z A, DE a ještě z A, EC.",
        },
        "cs_mod": [
            "Jsou-li dány dvě úsečky a jedna z nich je rozdělena na libovolný počet částí, pak obdélník o stranách daných těmito dvěma úsečkami má stejný obsah jako součet obdélníků sestrojených z nerozdělené úsečky a každé jednotlivé části druhé úsečky.",
            "Nechť jsou dány dvě úsečky A a BC, přičemž úsečka BC je libovolně rozdělena v bodech D a E. Tvrdím, že obdélník o stranách A a BC má stejný obsah jako součet obdélníků o stranách A, BD, dále A, DE a A, EC.",
            "Z bodu B vztyčme k úsečce BC kolmici BF (I.11) a oddělme na ní úsečku BG rovnou A (I.3). Bodem G veďme rovnoběžku GH s BC (I.31) a body D, E, C veďme přímky DK, EL, CH rovnoběžné s BG. Pak celkový obdélník BH je roven součtu obsahů obdélníků BK, DL a EH. Obdélník BH má přitom strany GB a BC (kde BG = A), je tedy obdélníkem ze stran A a BC; obdélník BK má strany GB a BD (tj. A a BD); obdélník DL má strany DK a DE, přičemž DK = BG = A (I.34); a obdobně EH je obdélníkem ze stran A a EC.",
            "Obdélník o stranách A a BC má tedy stejný obsah jako součet obdélníků o stranách A, BD; A, DE a A, EC (Q.E.D.).",
        ],
        "negative_conditions": [
            "Body dělení D, E musí ležet striktně uvnitř úsečky BC a nesmějí splývat; jinak některý dílčí obdélník degeneruje na úsečku s nulovým obsahem.",
            "Úsečka A musí mít kladnou délku (A > 0), jinak se celý obdélník BH zhroutí do úsečky BC.",
        ],
        "dependencies": {
            "explicit": ["I.3 (přenesení úsečky)", "I.11 (vztyčení kolmice)", "I.31 (sestrojení rovnoběžky)", "I.34 (protější strany rovnoběžníku)"],
            "hidden_or_axiomatic": ["Aditivita obsahu disjunktních obdélníků (implicitně z CN 2 a rozkladu plochy)."],
        },
        "footnotes": [
            {"id": "fn_II.1_1", "step": 0, "source": "Geometrická algebra", "text": "Algebraicky tato věta vyjadřuje distributivní zákon a(b + c + d) = ab + ac + ad. Servítův termín „pravoúhelník sevřený přímkami“ je v moderní češtině převeden jako „obdélník o stranách“."},
        ],
    },
    "II.2": {
        "title_cs": "Rozklad čtverce na dva obdélníky (ab + ac = a² pro b + c = a)",
        "cs_fix": {
            "enunciation": "Když se přímka libovolně rozdělí, pravoúhelníky sevřené celou a oběma úsečkami rovnají se čtverci z celé.",
            "setting_out": "Nuže přímka AB buď libovolně rozdělena v bodě C; pravím, že pravoúhelník sevřený přímkami AB, BC i s pravoúhelníkem z BA, AC rovná se čtverci z AB.",
            "proof": "Nuže narýsujme z AB čtverec ADEB a z C veďme CF rovnoběžně s AD nebo BE. Je patrné, že AE rovná se AF + CE. I jest AE čtverec z AB; AF pak pravoúhelník z BA, AC, neboť je sevřen přímkami DA, AC, a AD = AB; CE pak je z AB, BC, neboť BE = AB. Tedy pravoúhelník z BA, AC spolu s pravoúhelníkem z AB, BC rovná se čtverci z AB.",
            "conclusion": "Když se tedy přímka libovolně rozdělí — —.",
        },
        "cs_mod": [
            "Je-li úsečka libovolně rozdělena bodem na dvě části, má součet obdélníků sestrojených z celé úsečky a každé z obou jejích částí stejný obsah jako čtverec nad celou úsečkou.",
            "Nechť je úsečka AB libovolně rozdělena v bodě C. Tvrdím, že součet obsahů obdélníku o stranách AB, BC a obdélníku o stranách BA, AC je roven obsahu čtverce nad AB.",
            "Nad úsečkou AB sestrojme čtverec ADEB (I.46) a bodem C veďme přímku CF rovnoběžnou s AD i BE (I.31). Pak je celý čtverec AE složen z obdélníků AF a CE. Čtverec AE je čtvercem nad AB; obdélník AF má strany DA a AC, kde AD = AB, je tedy obdélníkem ze stran BA a AC; a obdélník CE má strany BE a BC, kde BE = AB, je tedy obdélníkem ze stran AB a BC.",
            "Součet obdélníků o stranách BA, AC a AB, BC má tedy stejný obsah jako čtverec nad AB (Q.E.D.).",
        ],
        "negative_conditions": [
            "Bod C musí ležet uvnitř úsečky AB; leží-li vně, rozklad přechází na rozdíl obsahů místo součtu.",
        ],
        "dependencies": {
            "explicit": ["I.31 (rovnoběžka)", "I.46 (sestrojení čtverce)"],
            "hidden_or_axiomatic": ["Speciální případ II.1 pro A = BC a dvě části."],
        },
        "footnotes": [
            {"id": "fn_II.2_1", "step": 0, "source": "Geometrická algebra", "text": "Algebraicky: pro a = b + c platí ab + ac = a². Servít připojuje tuto algebraickou identitu jako poznámku pod čarou."},
        ],
    },
    "II.3": {
        "title_cs": "Obdélník z celé úsečky a části ((b + c)c = bc + c²)",
        "cs_fix": {
            "enunciation": "Když se přímka libovolně rozdělí, pravoúhelník celou přímkou a jednou úsečkou sevřený rovná se pravoúhelníku úsečkami sevřenému a čtverci z řečené úsečky.",
            "proof": "Nuže narýsujme z CB čtverec CDEB, prodlužme ED do F a z A veďme AF ∥ CD nebo BE. Patrně AE = AD + CE; a jest AE pravoúhelník z AB, BC, neboť sevřen je přímkami AB, BE a BE = BC. AD pak je z AC, CB, neboť DC = CB. DB pak je čtverec z CB. Tedy pravoúhelník z AB, BC rovná se pravoúhelníku z AC, CB se čtvercem z BC.",
        },
        "cs_mod": [
            "Je-li úsečka libovolně rozdělena na dvě části, má obdélník o stranách tvořených celou úsečkou a jednou z částí stejný obsah jako součet obdélníku z obou částí a čtverce nad vybranou částí.",
            "Nechť je úsečka AB libovolně rozdělena v bodě C. Tvrdím, že obdélník o stranách AB a BC má stejný obsah jako součet obdélníku o stranách AC, CB a čtverce nad BC.",
            "Nad úsečkou CB sestrojme čtverec CDEB (I.46), prodloužme stranu ED do bodu F a bodem A veďme přímku AF rovnoběžnou s CD i BE (I.31). Pak je celý obdélník AE složen z obdélníku AD a čtverce CE (DB). Přitom AE je obdélníkem ze stran AB a BC, neboť BE = BC.",
            "Obdélník AD má strany AC a DC = CB, a DB je čtverec nad CB. Obdélník o stranách AB a BC má tedy stejný obsah jako součet obdélníku o stranách AC, CB a čtverce nad BC (Q.E.D.).",
        ],
        "negative_conditions": [
            "Bod C musí ležet uvnitř úsečky AB; pokud by splynul s A nebo B, jedna část zanikne.",
        ],
        "dependencies": {
            "explicit": ["I.31 (rovnoběžka)", "I.46 (sestrojení čtverce)"],
            "hidden_or_axiomatic": ["Speciální případ II.1 pro obdélník (AC + CB) · CB."],
        },
        "footnotes": [
            {"id": "fn_II.3_1", "step": 0, "source": "Geometrická algebra", "text": "Algebraicky: (a + b)b = ab + b²."},
        ],
    },
    "II.4": {
        "title_cs": "Čtverec součtu ((a + b)² = a² + b² + 2ab)",
        "cs_fix": {
            "enunciation": "Když se přímka libovolně rozdělí, čtverec z celé rovná se čtvercům z úseček a dvojnásobnému pravoúhelníku úsečkami sevřenému.",
            "setting_out": "Nuže přímka AB buď libovolně rozdělena v C; pravím, že čtverec z AB rovná se čtvercům z AC a z CB a dvojnásobnému pravoúhelníku úsečkami AC, CB sevřenému.",
            "proof": "Nuže narýsujme z AB čtverec ADEB a veďme spojnici BD; z bodu C veďme přímku CF ∥ AD nebo BE a bodem G veďme přímku HK ∥ AB nebo DE. A ježto CF ∥ AD a protíná je BD, vnější úhel ∠CGB rovná se vnitřnímu protějšímu (souhlasnému) ∠ADB. Avšak ∠ADB = ∠ABD, ježto též strana BA = AD; tedy též ∠CGB = ∠GBC, a tak i strana BC = CG. Avšak CB = GK a CG = BK, tedy též GK = KB; tedy CGKB jest rovnostranný. Pravím ovšem, že jest také pravoúhlý. Neboť ježto CG ∥ BK a protíná je přímka CB, tedy ∠KBC + ∠GCB = 2R. Avšak ∠KBC jest pravý, pravým tedy též jest ∠BCG; a tak i protější ∠CGK a ∠GKB jsou pravé. Tedy CGKB jest pravoúhelník; dokázáno však, že i stejnostranný, jest to tedy čtverec, a je z CB. Z téže příčiny ovšem i HF jest čtverec, a jest z HG, t. j. AC. Tedy HF, KC jsou čtverce z AC, CB. A ježto AG = GE (I. XLIII.) a jest AG z AC, CB, neboť GC = CB, tedy též GE = AC × CB; tedy AG + GE = 2 AC × CB. Jsou pak HF, CK čtverce z AC, CB; tedy ty čtyři HF + CK + AG + GE = AC² + CB² + 2 AC × CB. Avšak HF, CK, AG, GE jest celý ADEB, což jest čtverec z AB; tedy AB² = AC² + CB² + 2 AC × CB.",
            "conclusion": "Když se tedy přímka libovolně rozdělí — —. [Důsledek: Z toho zajisté patrno, že ve čtvercích rovnoběžníky objímající úhlopříčku jsou čtverce.]",
        },
        "cs_mod": [
            "Je-li úsečka libovolně rozdělena na dvě části, má čtverec nad celou úsečkou stejný obsah jako součet čtverců nad oběma částmi a dvojnásobku obdélníku o stranách daných těmito částmi.",
            "Nechť je úsečka AB libovolně rozdělena v bodě C. Tvrdím, že obsah čtverce nad AB se rovná součtu obsahů čtverců nad AC a CB a dvojnásobku obdélníku o stranách AC a CB.",
            "Nad úsečkou AB sestrojme čtverec ADEB (I.46) a sestrojme jeho úhlopříčku BD. Bodem C veďme přímku CF rovnoběžnou s AD i EB a průsečíkem G veďme přímku HK rovnoběžnou s AB i DE (I.31). Protože CF ∥ AD a protíná je BD, rovná se vnější úhel ∠CGB vnitřnímu souhlasnému úhlu ∠ADB (I.29); protože však BA = AD, platí ∠ADB = ∠ABD (I.5), tedy ∠CGB = ∠GBC, odkud plyne BC = CG (I.6). Jelikož protější strany rovnoběžníku se rovnají (I.34), platí CB = GK a CG = KB, takže čtyřúhelník CGKB má všechny strany stejné. Dále z rovnoběžnosti CG ∥ BK plyne ∠KBC + ∠GCB = 2R (I.29), a protože ∠KBC je pravý, jsou pravé i úhly ∠BCG, ∠CGK a ∠GKB (I.34). Čtyřúhelník CGKB je tedy čtverec nad CB. Ze stejného důvodu je HF čtverec nad HG = AC. Doplňky AG a GE kolem úhlopříčky mají stejný obsah (I.43) a každý z nich je obdélníkem o stranách AC a CB (neboť GC = CB), takže AG + GE = 2 · (AC · CB). Dohromady všechny čtyři oblasti HF, CK, AG a GE tvoří celý čtverec ADEB nad AB.",
            "Čtverec nad AB má tedy stejný obsah jako součet čtverců nad AC a CB a dvojnásobku obdélníku o stranách AC a CB (Q.E.D.).",
        ],
        "negative_conditions": [
            "Bod C musí ležet uvnitř úsečky AB; leží-li vně, dostáváme místo čtverce součtu čtverec rozdílu (srov. II.7).",
        ],
        "dependencies": {
            "explicit": ["I.5", "I.6", "I.29", "I.31", "I.34", "I.43 (rovnost doplňků)", "I.46 (čtverec)"],
            "hidden_or_axiomatic": ["Porisma (důsledek): rovnoběžníky kolem úhlopříčky čtverce jsou samy čtverce."],
        },
        "footnotes": [
            {"id": "fn_II.4_1", "step": 0, "source": "Geometrická algebra", "text": "Slavná geometrická podoba binomického vzorce (a + b)² = a² + b² + 2ab. Eukleidés pečlivě dokazuje i to, že vnitřní díly CGKB a HF jsou skutečně čtverce (což shrnuje v porismatu na konci)."},
        ],
    },
    "II.5": {
        "title_cs": "Rozdíl čtverců pro vnitřní dělení ((a + b)(a − b) + b² = a²)",
        "cs_fix": {
            "setting_out": "Nuže rozdělme jakousi přímku AB na úsečky stejné v C a nestejné v D; pravím, že AD × DB + CD² = CB².",
            "proof": "Nuže narýsujme z CB čtverec CEFB a spojnici BE, a z D veďme DG ∥ CE nebo BF, z H pak KM ∥ AB nebo EF a dále z A veďme AK ∥ CL nebo BM. A ježto doplněk CH rovná se doplňku HF (I. XLIII.), společným přičtěme DM; tedy celý CM = DF. Avšak CM = AL, ježto též AC = CB (I. XXXVI.); tedy též AL = DF. Společným přičtěme CH; celý tedy AH rovná se soudélníku NOP. Avšak AH je z AD, DB, neboť DH = DB; tedy též soudélník NOP = AD × DB. Společným přičtěme LG, jenž jest čtverec z CD; tedy soudélník NOP + LG = AD × DB + CD². Avšak soudélník NOP + LG je celý čtverec CEFB, jenž jest z CB; tedy AD × DB + CD² = CB².",
        },
        "cs_mod": [
            "Je-li úsečka rozdělena jednou na dvě stejné a podruhé na dvě nestejné části, pak součet obdélníku z nestejných částí a čtverce nad úsečkou mezi oběma body dělení má stejný obsah jako čtverec nad polovinou celé úsečky.",
            "Nechť je úsečka AB rozdělena na dvě stejné části v bodě C a na dvě nestejné části v bodě D. Tvrdím, že obdélník o stranách AD, DB spolu se čtvercem nad CD má stejný obsah jako čtverec nad CB.",
            "Nad polovinou CB sestrojme čtverec CEFB (I.46) a úhlopříčku BE. Bodem D veďme DG rovnoběžnou s CE i BF, bodem H veďme KM rovnoběžnou s AB i EF a bodem A veďme AK rovnoběžnou s CL i BM (I.31). Doplňky CH a HF kolem úhlopříčky mají stejný obsah (I.43); přičtením obdélníku DM dostaneme CM = DF. Protože AC = CB, mají obdélníky CM a AL stejný obsah (I.36), takže AL = DF. Přičtením CH k oběma stranám získáme, že celý obdélník AH má stejný obsah jako gnómon NOP. Obdélník AH má přitom strany AD a DH = DB, takže gnómon NOP má obsah AD · DB. Přičtením čtverce LG nad CD k oběma stranám dostaneme, že gnómon NOP spolu s LG má stejný obsah jako obdélník AD, DB a čtverec nad CD.",
            "Gnómon NOP spolu se čtvercem LG však tvoří celý čtverec CEFB nad CB; obdélník o stranách AD, DB spolu se čtvercem nad CD má tedy stejný obsah jako čtverec nad CB (Q.E.D.).",
        ],
        "negative_conditions": [
            "Bod D musí ležet uvnitř úsečky AB a nesmí splývat se středem C (při D = C platí triviálně CD = 0 a AD · DB = CB²); leží-li D vně AB, přechází věta na II.6.",
        ],
        "dependencies": {
            "explicit": ["I.31", "I.36", "I.43 (rovnost doplňků)", "I.46", "II.4 (porisma: čtverce kolem úhlopříčky)"],
            "hidden_or_axiomatic": ["Rozklad čtverce CEFB na gnómon NOP a vnitřní čtverec LG."],
        },
        "footnotes": [
            {"id": "fn_II.5_1", "step": 0, "source": "Terminologie (gnómon / soudélník)", "text": "Řecký termín γνώμων (gnómon — útvar tvaru písmene L vzniklý odebráním menšího čtverce ze čtverce) překládá Servít roku 1907 krásným českým slovem „soudélník“. V moderní češtině používáme ustálený termín „gnómon“."},
            {"id": "fn_II.5_2", "step": 0, "source": "Geometrická algebra", "text": "Algebraicky: pro poloviční délku a = CB a odchylku b = CD platí (a + b)(a − b) + b² = a², tedy známý vzorec pro rozdíl čtverců a² − b² = (a + b)(a − b)."},
        ],
    },
    "II.6": {
        "title_cs": "Rozdíl čtverců pro vnější prodloužení ((2a + b)b + a² = (a + b)²)",
        "cs_fix": {
            "setting_out": "Nuže buď nějaká přímka AB rozpůlena v bodě C a k ní v přímém směru připojena přímka BD; pravím, že AD × DB + CB² = CD².",
            "proof": "Nuže buď narýsován z CD čtverec CEFD a spojnice DE, a z bodu B veďme BG ∥ EC nebo DF, a z bodu H veďme KM ∥ AB nebo EF a rovněž z A veďme přímku AK ∥ CL nebo DM. Ježto tedy AC = CB, též AL = CH (I. XXXVI.); avšak CH = HF (I. XLIII.); tedy též AL = HF. Společným přičtěme CM; celý tedy AM rovná se soudélníku NOP. Avšak AM je z AD, DB, neboť DM = DB; tedy též soudélník NOP = AD × DB. Společným přičtěmež LG = BC²; tedy AD × DB + CB² = NOP + LG. Avšak NOP + LG je čtverec CEFD celý, jenž jest z CD; tedy AD × DB + CB² = CD².",
        },
        "cs_mod": [
            "Je-li úsečka rozdělena v polovině a prodloužena v přímém směru o další úsečku, má obdélník ze součtu celé úsečky s připojenou a z připojené úsečky spolu se čtvercem nad polovinou stejný obsah jako čtverec nad úsečkou složenou z poloviny a připojené úsečky.",
            "Nechť je úsečka AB rozdělena na dvě stejné části v bodě C a v přímém směru prodloužena o úsečku BD.",
            "Tvrdím, že obdélník o stranách AD, DB spolu se čtvercem nad CB má stejný obsah jako čtverec nad CD. Nad CD sestrojme čtverec CEFD (I.46) a úhlopříčku DE; bodem B veďme BG rovnoběžnou s EC i DF, bodem H veďme KM rovnoběžnou s AB i EF a bodem A veďme AK rovnoběžnou s CL i DM (I.31). Protože AC = CB, mají rovnoběžníky AL a CH stejný obsah (I.36), a doplňky CH a HF kolem úhlopříčky jsou si rovny obsahem (I.43), tedy AL = HF. Přičtením obdélníku CM k oběma stranám dostaneme, že celý obdélník AM má stejný obsah jako gnómon NOP. Obdélník AM má přitom strany AD a DM = DB, takže gnómon NOP má obsah AD · DB. Přičtením čtverce LG nad BC k oběma stranám získáme rovnost obsahu obdélníku AD, DB se čtvercem nad CB a součtu gnómonu NOP s LG.",
            "Gnómon NOP spolu se čtvercem LG však tvoří celý čtverec CEFD nad CD; obdélník o stranách AD, DB spolu se čtvercem nad CB má tedy stejný obsah jako čtverec nad CD (Q.E.D.).",
        ],
        "negative_conditions": [
            "Bod D musí ležet na prodloužení úsečky AB za bodem B (BD > 0); leží-li uvnitř AB, platí věta II.5.",
        ],
        "dependencies": {
            "explicit": ["I.31", "I.36", "I.43", "I.46", "II.4 (porisma)"],
            "hidden_or_axiomatic": ["Slouží jako klíčový krok při konstrukci zlatého řezu v II.11."],
        },
        "footnotes": [
            {"id": "fn_II.6_1", "step": 0, "source": "Geometrická algebra", "text": "Algebraicky: pro a = CB a b = BD platí (2a + b)b + a² = (a + b)². Geometricky řeší kvadratickou rovnici x² + 2ax = c²."},
        ],
    },
    "II.7": {
        "title_cs": "Čtverec rozdílu (a² + b² = 2ab + (a − b)²)",
        "cs_fix": {
            "setting_out": "Nuže rozdělme nějakou přímku AB v bodě C; pravím, že AB² + BC² = 2 AB × BC + CA².",
            "proof": "Nuže narýsujme z AB čtverec ADEB a útvar budiž linkami vyznačen. Ježto zajisté AG = GE (I. XLIII.), společným přičtěme CF; tedy celý AF = CE; tedy AF + CE = 2 AF. Avšak AF + CE jest soudélník KLM a CF čtverec; tedy soudélník KLM + CF = 2 AF. Jest pak 2 AB × BC = 2 AF, neboť BF = BC; tedy soudélník KLM + CF = 2 AB × BC. Společným přičtěme DG, což je čtverec z AC; tedy soudélník KLM + BG + GD = 2 AB × BC + AC². Avšak KLM + BG + GD = ADEB + CF, což jsou čtverce z AB a BC; tedy AB² + BC² = 2 AB × BC + AC².",
            "conclusion": "Když se tedy přímka libovolně rozdělí — —.",
        },
        "cs_mod": [
            "Je-li úsečka libovolně rozdělena na dvě části, má součet čtverce nad celou úsečkou a čtverce nad jednou z částí stejný obsah jako součet dvojnásobku obdélníku z celé úsečky a této části a čtverce nad zbývající částí.",
            "Nechť je úsečka AB libovolně rozdělena v bodě C.",
            "Tvrdím, že součet obsahů čtverců nad AB a BC se rovná dvojnásobku obdélníku o stranách AB, BC spolu se čtvercem nad CA. Nad AB sestrojme čtverec ADEB (I.46) a doplňme pomocné rovnoběžky a úhlopříčku jako v II.4. Protože doplňky AG a GE mají stejný obsah (I.43), přičtením čtverce CF dostaneme rovnost obsahů AF = CE, a tedy AF + CE = 2 · AF. Součet AF + CE však tvoří gnómon KLM a čtverec CF (překrytý dvakrát), takže gnómon KLM + CF = 2 · AF. Protože BF = BC, je 2 · AF = 2 · (AB · BC), tedy gnómon KLM + CF = 2 · (AB · BC). Přičtením čtverce DG nad AC k oběma stranám dostaneme rovnost gnómonu KLM se čtverci BG a GD a dvojnásobku obdélníku AB, BC se čtvercem nad AC.",
            "Gnómon KLM spolu se čtverci BG a GD však tvoří celý čtverec ADEB nad AB a čtverec CF nad BC; součet čtverců nad AB a BC má tedy stejný obsah jako dvojnásobek obdélníku o stranách AB, BC spolu se čtvercem nad AC (Q.E.D.).",
        ],
        "negative_conditions": [
            "Bod C musí ležet uvnitř úsečky AB; překryv čtverce CF (BG) se v důkazu započítává dvakrát (jednou v AF, jednou v CE).",
        ],
        "dependencies": {
            "explicit": ["I.43", "I.46", "II.4 (konstrukce vnitřního rozkladu čtverce)"],
            "hidden_or_axiomatic": ["Základ pro důkaz kosinové věty pro ostroúhlé trojúhelníky v II.13."],
        },
        "footnotes": [
            {"id": "fn_II.7_1", "step": 0, "source": "Geometrická algebra", "text": "Algebraicky: a² + b² = 2ab + (a − b)², ekvivalentně (a − b)² = a² − 2ab + b². Protože antická matematika nepracuje se zápornými obsahy, zapisuje Eukleidés vzorec bez znaménka mínus."},
        ],
    },
    "II.8": {
        "title_cs": "Čtyřnásobek obdélníku a čtverec rozdílu (4ab + (a − b)² = (a + b)²)",
        "cs_fix": {
            "setting_out": "Nuže rozdělme libovolně nějakou přímku AB v bodě C; pravím, že čtyřnásobný pravoúhelník z AB, BC spolu s čtvercem z AC rovná se čtverci z AB, BC v jedno vzatých.",
            "proof": "Nuže veďme dále přímým směrem BD a budiž BD = CB, a narýsujme z AD čtverec AEFD, a útvar vyznačme dvojími linkami. Ježto tedy CB = BD, avšak CB = GK a BD = KN, tedy GK = KN. Z téže příčiny je patrně QR = RP. A ježto BC = BD a GK = KN, tedy též CK = KD a GR = RN (I. XXXVI.). Avšak CK = RN, neboť jsou to doplňky rovnoběžníku CP (I. XLIII.); tedy též KD = GR; tedy všecky čtyři DK, CK, GR, RN jsou si rovny. Ty čtyři tedy jsou čtyřikrát větší než CK. Ježto dále CB = BD, avšak BD = BK, t. j. CG, a CB = GK, t. j. GQ, tedy též CG = GQ. A ježto CG = GQ a QR = RP, též AG = MQ a QL = RF (I. XXXVI.). Avšak MQ = QL, neboť jsou to doplňky rovnoběžníku ML (I. XLIII.); tedy též AG = RF; tedy ty čtyři AG, MQ, QL, RF jsou si rovny; tedy ty čtyři jsou čtyřikrát větší než AG. Bylo pak dokázáno, že též čtyři CK, KD, GR, RN jsou čtyřikrát větší než CK; tedy všech osm obsahujících soudélník STU jest čtyřikrát větší než AK. A ježto AK jest z AB a BD, neboť BK = BD, tedy 4 AB × BD = 4 AK. Dokázáno však bylo, že též soudélník STU = 4 AK; tedy 4 AB × BD = STU. Společným přičtěme OH, což rovno čtverci z AC; tedy 4 AB × BD + AC² = STU + OH. Avšak STU + OH jest celý čtverec AEFD, jenž jest z AD; tedy 4 AB × BD + AC² = AD².",
            "conclusion": "BD však rovná se BC; tedy 4 AB × BC + AC² = AD², t. j. čtverci z AB a BC v jedno vzatých. Když se tedy přímka libovolně rozdělí — —.",
        },
        "cs_mod": [
            "Je-li úsečka libovolně rozdělena na dvě části, má čtyřnásobek obdélníku z celé úsečky a jedné z částí spolu se čtvercem nad zbývající částí stejný obsah jako čtverec nad úsečkou složenou z celé úsečky a vybrané části.",
            "Nechť je úsečka AB libovolně rozdělena v bodě C.",
            "Tvrdím, že čtyřnásobek obdélníku o stranách AB, BC spolu se čtvercem nad AC má stejný obsah jako čtverec nad součtem AB + BC. Prodloužme AB za bodem B o úsečku BD = CB, nad celou AD sestrojme čtverec AEFD (I.46) a doplňme dvojitou mřížku rovnoběžek. Protože CB = BD, platí GK = KN a obdobně QR = RP, odkud plyne rovnost obsahů CK = KD a GR = RN (I.36). Doplňky CK a RN v rovnoběžníku CP mají stejný obsah (I.43), takže všechny čtyři čtverce DK, CK, GR, RN jsou si rovny a jejich součet je čtyřnásobkem CK. Obdobně z CG = GQ a QR = RP plyne AG = MQ a QL = RF (I.36), a protože doplňky MQ a QL v rovnoběžníku ML jsou si rovny (I.43), mají všechny čtyři obdélníky AG, MQ, QL, RF stejný obsah a jejich součet je čtyřnásobkem AG. Všech osm částí tvořících gnómon STU má tedy dohromady čtyřnásobný obsah obdélníku AK = AB · BD (neboť BK = BD). Přičtením vnitřního čtverce OH nad AC k oběma stranám dostaneme 4 · (AB · BD) + AC² = STU + OH = čtverec AEFD nad AD.",
            "Protože BD = BC, má čtyřnásobek obdélníku o stranách AB, BC spolu se čtvercem nad AC stejný obsah jako čtverec nad AD, tj. nad součtem AB a BC (Q.E.D.).",
        ],
        "negative_conditions": [
            "Bod C musí ležet uvnitř AB a prodloužení BD musí mít přesně délku CB (BD = CB), aby všech osm částí gnómonu STU tvořilo přesně čtyřnásobek AK.",
        ],
        "dependencies": {
            "explicit": ["I.36", "I.43", "I.46", "II.4 (porisma)"],
            "hidden_or_axiomatic": ["Rozklad čtverce (a + b)² na vnitřní čtverec (a − b)² a osmikomorový gnómon STU o obsahu 4ab."],
        },
        "footnotes": [
            {"id": "fn_II.8_1", "step": 0, "source": "Geometrická algebra", "text": "Algebraicky: 4ab + (a − b)² = (a + b)² (kde a = AB, b = BC, a − b = AC). Nejsložitější mřížkový diagram celé Knihy II (využívá písmena až po U)."},
        ],
    },
    "II.9": {
        "title_cs": "Součet čtverců nestejných částí ((a + b)² + (a − b)² = 2(a² + b²))",
        "cs_fix": {
            "proof": "Nuže z C vedena buď přímka CE kolmo k AB a buď CE = AC nebo CB, a spojnice EA, EB, a z D veďme DF ∥ EC a z F přímku FG ∥ AB a spojnici AF. A ježto AC = CE, též ∠EAC = ∠AEC; a ježto úhel při C jest pravý, tedy ostatní ∠EAC + ∠AEC = R a jsou stejné; tedy každý z úhlů ∠CEA, ∠CAE jest polovina pravého. Z téže příčiny ovšem ∠CEB i ∠EBC jsou každý polovina pravého; celý tedy ∠AEB = R. A ježto ∠GEF = R/2 a ∠EGF = R, neboť se rovná vnitřnímu souhlasnému ∠ECB, tedy zbývající ∠EFG = R/2; a tak též strana EG = GF. Ježto dále úhel při B jest R/2 a ∠FDB = R, neboť se rovná opět vnitřnímu souhlasnému ∠ECB, tedy zbývající ∠BFD = R/2; tedy ∠B = ∠DFB, a tak též strana FD = DB. A ježto AC = CE, také AC² = CE²; tedy AC² + CE² = 2 AC². Avšak AC² + CE² = EA², neboť ∠ACE = R; tedy EA² = 2 AC². Dále, ježto EG = GF, také EG² + GF² = 2 GF². Avšak EG² + GF² = EF²; tedy EF² = 2 GF². GF však se rovná CD; tedy EF² = 2 CD². Jest pak i EA² = 2 AC²; tedy AE² + EF² = 2(AC² + CD²). Avšak AE² + EF² = AF², neboť ∠AEF = R; tedy AF² = 2(AC² + CD²). Též AF² = AD² + DF², neboť ∠D = R; tedy AD² + DF² = 2(AC² + CD²).",
            "conclusion": "DF však rovná se DB; tedy AD² + DB² = 2(AC² + CD²). Když se tedy rozdělí přímka na úsečky stejné a nestejné — —.",
        },
        "cs_mod": [
            "Je-li úsečka rozdělena jednou na dvě stejné a podruhé na dvě nestejné části, má součet čtverců nad nestejnými částmi dvojnásobný obsah oproti součtu čtverce nad polovinou a čtverce nad úsečkou mezi oběma body dělení.",
            "Nechť je úsečka AB rozdělena na dvě stejné části v bodě C a na dvě nestejné části v bodě D.",
            "Tvrdím, že AD² + DB² = 2(AC² + CD²). Z bodu C vztyčme k AB kolmici CE délky AC = CB (I.11, I.3), spojme EA, EB, bodem D veďme DF ∥ EC, bodem F veďme FG ∥ AB (I.31) a spojme AF. V rovnoramenném pravoúhlém trojúhelníku △ACE (s pravým úhlem ∠ACE) jsou úhly ∠CAE a ∠CEA rovny polovině pravého úhlu (I.5, I.32), stejně tak ∠CEB a ∠EBC, takže celý ∠AEB je pravý. Protože ∠GEF = 45° a ∠EGF = ∠ECB = 90° (I.29), je i ∠EFG = 45° (I.32), odkud EG = GF (I.6). Obdobně v △FDB je ∠FDB = 90° a ∠B = 45°, tedy ∠BFD = 45° a FD = DB. Podle Pythagorovy věty (I.47) platí EA² = AC² + CE² = 2 AC² a EF² = EG² + GF² = 2 GF² = 2 CD² (neboť GF = CD podle I.34). Jelikož ∠AEF = 90°, dostaneme opět z I.47 rovnost AF² = AE² + EF² = 2(AC² + CD²), a protože ∠ADF = 90°, platí také AF² = AD² + DF², tedy AD² + DF² = 2(AC² + CD²).",
            "Jelikož DF = DB, platí AD² + DB² = 2(AC² + CD²) (Q.E.D.).",
        ],
        "negative_conditions": [
            "Bod D musí ležet uvnitř úsečky AB; leží-li D na prodloužení AB vně, platí obdobná věta II.10.",
        ],
        "dependencies": {
            "explicit": ["I.5", "I.6", "I.29", "I.31", "I.32", "I.34", "I.47 (Pythagorova věta)"],
            "hidden_or_axiomatic": ["První věta Knihy II, která místo rozkladu na obdélníky využívá opakovaně Pythagorovu větu I.47."],
        },
        "footnotes": [
            {"id": "fn_II.9_1", "step": 0, "source": "Geometrická algebra", "text": "Algebraicky: (a + b)² + (a − b)² = 2(a² + b²) (paralelogramový zákon pro jednorozměrné úsečky)."},
        ],
    },
    "II.10": {
        "title_cs": "Součet čtverců při vnějším prodloužení ((2a + b)² + b² = 2(a² + (a + b)²))",
        "cs_fix": {
            "setting_out": "Nuže buď nějaká přímka AB rozpůlena v C a k ní ve směru přímém připojena jiná BD; pravím, že AD² + DB² = 2(AC² + CD²).",
            "proof": "Nuže z bodu C veďme CE kolmou na AB a buď CE = AC nebo CB, a spojme EA, EB, a z E veďme EF ∥ AD a z D veďme přímku FD ∥ CE. A ježto rovnoběžky EC, FD protíná nějaká přímka EF, tedy ∠CEF + ∠EFD = 2R; tedy ∠FEB + ∠EFD < 2R; přímky však při menších úhlech než jsou dva pravé, prodlouženy jsouce, se stýkají (Post. 5); tedy EB, FD, prodlouženy jsouce směrem k B, D, se setkají. Buďte prodlouženy a stýkejte se v G, a spojme AG. A ježto AC = CE, též ∠EAC = ∠AEC = R/2. Z téže příčiny ovšem ∠CEB = ∠EBC = R/2, tedy ∠AEB = R. A ježto ∠EBC = R/2, tedy též ∠DBG = R/2 (I. XV.). Jest pak i ∠BDG = R, neboť je stejný s ∠DCE, totiž střídavý; tedy zbývající ∠DGB = R/2, pročež ∠DGB = ∠DBG; a tak i strana BD = GD. Dále, ježto ∠EGF = R/2 a úhel při F = R, neboť se rovná protějšímu při C, tedy zbývající ∠FEG = R/2; tedy ∠EGF = ∠FEG; a tak i strana GF = EF. A ježto EC = CA, tedy EC² + CA² = 2 CA². Avšak EC² + CA² = EA²; tedy EA² = 2 AC². Ježto dále FG = EF, také FG² + FE² = 2 EF². Avšak GF² + FE² = EG²; tedy EG² = 2 EF². Avšak EF = CD; tedy EG² = 2 CD². Bylo pak dokázáno, že též EA² = 2 AC²; tedy AE² + EG² = 2(AC² + CD²); avšak AE² + EG² = AG²; tedy AG² = 2(AC² + CD²). Čtverec pak AG² = AD² + DG²; tedy AD² + DG² = 2(AC² + CD²).",
            "conclusion": "DG pak = DB; tedy AD² + DB² = 2(AC² + CD²). Když se tedy přímka rozpůlí a připojí se — —.",
        },
        "cs_mod": [
            "Je-li úsečka rozdělena v polovině a prodloužena v přímém směru o další úsečku, má součet čtverce nad celou prodlouženou úsečkou a čtverce nad připojenou úsečkou dvojnásobný obsah oproti součtu čtverce nad polovinou a čtverce nad úsečkou složenou z poloviny a připojené úsečky.",
            "Nechť je úsečka AB rozdělena na dvě stejné části v bodě C a v přímém směru prodloužena o úsečku BD.",
            "Tvrdím, že AD² + DB² = 2(AC² + CD²). Z bodu C vztyčme kolmici CE délky AC = CB (I.11, I.3), spojme EA, EB, bodem E veďme EF ∥ AD a bodem D veďme FD ∥ CE (I.31). Protože EF protíná rovnoběžky EC a FD, platí ∠CEF + ∠EFD = 2R (I.29), takže ∠FEB + ∠EFD < 2R; podle 5. postulátu se proto polopřímky EB a FD protnou v nějakém bodě G; spojme AG. Stejně jako v II.9 jsou úhly ∠EAC, ∠AEC, ∠CEB, ∠EBC rovny polovině pravého úhlu (45°) a ∠AEB je pravý. Vrcholový úhel ∠DBG je také 45° (I.15) a střídavý úhel ∠BDG = ∠DCE = 90° (I.29), takže ∠DGB = 45° (I.32) a BD = GD (I.6). V △EFG je ∠F = ∠C = 90° (I.34) a ∠EGF = 45°, takže ∠FEG = 45° a GF = EF. Opakovaným použitím Pythagorovy věty (I.47) dostaneme EA² = 2 AC², EG² = 2 EF² = 2 CD², AG² = AE² + EG² = 2(AC² + CD²) a konečně AD² + DG² = AG² = 2(AC² + CD²).",
            "Protože DG = DB, platí AD² + DB² = 2(AC² + CD²) (Q.E.D.).",
        ],
        "negative_conditions": [
            "Bod D musí ležet na prodloužení AB za bodem B; pro vnitřní bod D platí věta II.9.",
        ],
        "dependencies": {
            "explicit": ["Post. 5 (postulát o rovnoběžkách)", "I.5", "I.6", "I.15", "I.29", "I.31", "I.32", "I.34", "I.47"],
            "hidden_or_axiomatic": ["Explicitní použití 5. postulátu pro existenci průsečíku G."],
        },
        "footnotes": [
            {"id": "fn_II.10_1", "step": 0, "source": "Geometrická algebra", "text": "Algebraicky: (2a + b)² + b² = 2(a² + (a + b)²). Všimněte si, že Eukleidés zde výslovně aplikuje 5. postulát k důkazu existence průsečíku G."},
        ],
    },
    "II.11": {
        "title_cs": "Rozdělení úsečky ve zlatém řezu (AB · BH = AH²)",
        "cs_fix": {
            "proof": "Nuže narýsujme z AB čtverec ABDC a rozpolme AC v bodě E i spojme BE a prodlužme CA do F, a buď EF = BE, a narýsujme z AF čtverec FH a prodlužme GH do K; pravím, že AB jest rozdělena v H, takže činí pravoúhelník z AB, BH rovným čtverci z AH. Neboť AC rozpůlena jest v E a připojena k ní FA, tedy CF × FA + AE² = EF² (II. VI.). Avšak EF = EB; tedy CF × FA + AE² = EB²; ale EB² = BA² + AE², neboť úhel při A je pravý (I. XLVII.); tedy CF × FA + AE² = BA² + AE². Odečtěme společný AE², tedy zbývající CF × FA = AB². I jest FK = CF × FA, neboť AF = FG; a AD = AB²; tedy FK = AD. Odečten buď společný AK, zbývající tedy FH = HD.",
            "conclusion": "Jest HD = AB × BH, neboť AB = BD; a FH = AH²; tedy pravoúhelník z AB, BH rovná se čtverci z HA. Tedy daná přímka AB rozdělena je v H, takže pravoúhelník AB a BH činí rovným čtverci z HA; což právě bylo vykonati.",
        },
        "cs_mod": [
            "Rozdělme danou úsečku na dvě části tak, aby obdélník ze stran tvořených celou úsečkou a jednou z částí měl stejný obsah jako čtverec nad zbývající částí.",
            "Nechť je dána úsečka AB. Máme ji rozdělit tak, aby obdélník z celé úsečky AB a jedné z částí měl stejný obsah jako čtverec nad druhou částí.",
            "Nad úsečkou AB sestrojme čtverec ABDC (I.46), rozpolme stranu AC v bodě E (I.10) a spojme BE. Prodloužme stranu CA za bod A do bodu F tak, aby EF = BE (I.3), nad AF sestrojme čtverec FH (AFGH) a prodloužme GH do bodu K na CD. Tvrdím, že bod H dělí úsečku AB v požadovaném poměru (AB · BH = AH²). Protože úsečka AC je rozpůlena v E a prodloužena o FA, platí podle II.6 rovnost CF · FA + AE² = EF². Jelikož EF = EB a v pravoúhlém trojúhelníku △BAE platí podle I.47 rovnost EB² = BA² + AE², dostaneme CF · FA + AE² = BA² + AE². Odečtením společného čtverce AE² plyne CF · FA = AB². Přitom obdélník FK má obsah CF · FA (neboť AF = FG) a čtverec AD má obsah AB², takže FK = AD. Odečtením společného obdélníku AK získáme rovnost obsahů zbývajících útvarů FH = HD.",
            "Obdélník HD má přitom strany AB (= BD) a BH a čtverec FH má stranu AH; platí tedy AB · BH = AH². Úsečka AB byla tedy bodem H rozdělena v požadovaném poměru (Q.E.F.).",
        ],
        "negative_conditions": [
            "Úsečka AB musí mít kladnou délku; bod H vždy padne dovnitř úsečky AB, neboť EF = BE = (√5/2)·AB > AE = (1/2)·AB, takže AH = AF = ((√5 − 1)/2)·AB ≈ 0,618·AB < AB.",
        ],
        "dependencies": {
            "explicit": ["I.3", "I.10", "I.46", "I.47 (Pythagorova věta)", "II.6"],
            "hidden_or_axiomatic": ["Geometrická konstrukce zlatého řezu (v Knize VI zvaného dělení v krajním a středním poměru), klíčová pro sestrojení pravidelného pětiúhelníku v Knize IV."],
        },
        "footnotes": [
            {"id": "fn_II.11_1", "step": 0, "source": "Zlatý řez", "text": "Geometrické řešení kvadratické rovnice x² + ax = a², jejíž kladný kořen je x = a·(√5 − 1)/2 ≈ 0,618·a (zlatý řez)."},
        ],
    },
    "II.12": {
        "title_cs": "Kosinová věta pro tupoúhlý trojúhelník (BC² = BA² + AC² + 2 CA · AD)",
        "cs_fix": {
            "enunciation": "V trojúhelnících tupoúhlých čtverec strany proti úhlu tupému větší jest nežli čtverce stran tupý úhel svírajících o dvojnásobný pravoúhelník sevřený jedním ramenem úhlu tupého, na něž dopadá kolmice, a vnější úsečkou při úhlu tupém, již kolmice omezuje.",
            "setting_out": "Tupoúhlým trojúhelníkem budiž ABC a měj tupý úhel BAC, a vedena buď z bodu B na prodlouženou CA kolmice BD; pravím, že BC² jest větší než BA² + AC² o 2 CA × AD.",
            "proof": "Neboť ježto přímka CD nahodile rozdělena v bodě A, tedy DC² = CA² + AD² + 2 CA × AD (II. IV.). Společným přičtěme DB²; tedy CD² + DB² = CA² + AD² + DB² + 2 CA × AD. Avšak CD² + DB² = CB², neboť ∠D = R (I. XLVII.); avšak AD² + DB² = AB²; tedy CB² = CA² + AB² + 2 CA × AD; a tak CB² jest větší než CA² + AB² o 2 CA × AD.",
        },
        "cs_mod": [
            "V tupoúhlém trojúhelníku je obsah čtverce nad stranou ležící proti tupému úhlu větší než součet čtverců nad stranami svírajícími tupý úhel o dvojnásobek obdélníku ze strany, na jejíž prodloužení dopadá výška, a vnější úsečky odříznuté patou této výšky u tupého úhlu.",
            "Nechť je △ABC tupoúhlý trojúhelník s tupým úhlem ∠BAC a nechť je z bodu B spuštěna kolmice BD na prodloužení strany CA.",
            "Tvrdím, že BC² je větší než BA² + AC² o dvojnásobek obdélníku ze stran CA a AD. Protože je úsečka CD rozdělena bodem A, platí podle II.4 rovnost DC² = CA² + AD² + 2 · (CA · AD). Přičtením čtverce DB² k oběma stranám dostaneme CD² + DB² = CA² + AD² + DB² + 2 · (CA · AD).",
            "Protože úhel při D je pravý, platí podle Pythagorovy věty (I.47) rovnosti CD² + DB² = CB² a AD² + DB² = AB². Odtud plyne CB² = CA² + AB² + 2 · (CA · AD), takže čtverec nad CB je větší než součet čtverců nad CA a AB o dvojnásobek obdélníku ze stran CA a AD (Q.E.D.).",
        ],
        "negative_conditions": [
            "Úhel ∠BAC musí být tupý (> 90°), aby pata kolmice D ležela vně úsečky CA za vrcholem A; pro pravý úhel se věta redukuje na Pythagorovu větu I.47 (AD = 0), pro ostrý úhel platí II.13.",
        ],
        "dependencies": {
            "explicit": ["I.12 (spuštění kolmice)", "I.47 (Pythagorova věta)", "II.4 (čtverec součtu)"],
            "hidden_or_axiomatic": ["Předpokládá se, že u tupého úhlu ∠BAC padne pata kolmice D na prodloužení CA za vrchol A (plyne z I.17)."],
        },
        "footnotes": [
            {"id": "fn_II.12_1", "step": 0, "source": "Kosinová věta", "text": "Zobecnění Pythagorovy věty pro tupoúhlé trojúhelníky: c² = a² + b² − 2ab cos γ (pro γ > 90° je cos γ < 0, takže člen +2·CA·AD má kladné znaménko)."},
        ],
    },
    "II.13": {
        "title_cs": "Kosinová věta pro ostroúhlý trojúhelník (AC² = CB² + BA² − 2 CB · BD)",
        "cs_fix": {
            "setting_out": "Ostroúhlým trojúhelníkem budiž ABC a měj ostrý úhel při B, a vedena buď z bodu A na BC kolmice AD; pravím, že AC² jest menší než CB² + BA² o 2 CB × BD.",
            "proof": "Neboť ježto přímka CB jest nahodile rozdělena v D, tedy CB² + BD² = 2 CB × BD + DC² (II. VII.). Společným přičtěme DA²; tedy CB² + BD² + DA² = 2 CB × BD + AD² + DC². Avšak BD² + DA² = AB², neboť ∠D = R (I. XLVII.); čtverce pak AD² + DC² = AC²; tedy CB² + BA² = AC² + 2 CB × BD.",
            "conclusion": "A tak pouhý AC² jest menší než CB² + BA² o dvojnásobný pravoúhelník z CB, BD. Tedy v trojúhelnících ostroúhlých — —.",
        },
        "cs_mod": [
            "V ostroúhlém trojúhelníku je obsah čtverce nad stranou ležící proti ostrému úhlu menší než součet čtverců nad stranami svírajícími tento ostrý úhel o dvojnásobek obdélníku ze strany, na niž dopadá výška, a vnitřní úsečky odříznuté patou výšky u tohoto ostrého úhlu.",
            "Nechť je △ABC ostroúhlý trojúhelník s ostrým úhlem při vrcholu B a nechť je z bodu A spuštěna kolmice AD na stranu BC.",
            "Tvrdím, že AC² je menší než CB² + BA² o dvojnásobek obdélníku ze stran CB a BD. Protože je úsečka CB rozdělena bodem D, platí podle II.7 rovnost CB² + BD² = 2 · (CB · BD) + DC². Přičtením čtverce DA² k oběma stranám dostaneme CB² + BD² + DA² = 2 · (CB · BD) + AD² + DC². Protože úhel při D je pravý, platí podle Pythagorovy věty (I.47) rovnosti BD² + DA² = AB² a AD² + DC² = AC², odkud plyne CB² + BA² = AC² + 2 · (CB · BD).",
            "Samotný čtverec nad AC je tedy menší než součet čtverců nad CB a BA o dvojnásobek obdélníku ze stran CB a BD (Q.E.D.).",
        ],
        "negative_conditions": [
            "Úhel při B musí být ostrý (< 90°) a Eukleidův důkaz předpokládá, že pata D leží uvnitř úsečky BC (tedy i úhel při C je ostrý); případ tupého úhlu při C se řeší obdobně.",
        ],
        "dependencies": {
            "explicit": ["I.12 (spuštění kolmice)", "I.47 (Pythagorova věta)", "II.7 (čtverec rozdílu)"],
            "hidden_or_axiomatic": ["Pata výšky D leží na úsečce BC (vyžaduje ostroúhlost při B i C)."],
        },
        "footnotes": [
            {"id": "fn_II.13_1", "step": 0, "source": "Kosinová věta", "text": "Zobecnění Pythagorovy věty pro ostroúhlý úhel: b² = a² + c² − 2ac cos β (zde bez znaménka mínus zapsáno jako CB² + BA² = AC² + 2·CB·BD)."},
        ],
    },
    "II.14": {
        "title_cs": "Kvadratura mnohoúhelníku (sestrojení čtverce rovného danému útvaru)",
        "cs_fix": {
            "enunciation": "Sestroj čtverec rovný danému útvaru přímkovému.",
            "setting_out": "Daným útvarem přímkovým budiž A; má se tedy sestrojiti čtverec útvaru přímkovému A rovný.",
            "proof": "Nuže budiž sestrojen útvaru přímkovému A rovný obdélník BD (I. XLV.). Jestliže ovšem BE = ED, byl by úkol vykonán; neboť sestrojen jest čtverec BD rovný útvaru přímkovému A; pakli ne, jest BE nebo ED větší. Buď větší BE a prodloužena buď do F, a buď ED = EF, a rozpolme BF v G a ze středu G narýsujme poloměrem GB nebo GF polokruh BHF a prodlužme DE do H. Veďme spojnici GH. Ježto tedy přímka BF rozdělena v G na díly stejné, na nestejné pak v E, tedy BE × EF + EG² = GF² (II. V.). GF však = GH; tedy BE × EF + GE² = GH². Tomu však se rovnají čtverce HE² + EG² (I. XLVII.); tedy pravoúhelník BE × EF + GE² = HE² + EG². Odečtěme společný GE²; tedy zbývající pravoúhelník BE × EF = EH². Avšak BE × EF = BD, neboť EF = ED, tedy BD = HE². BD však jest rovno útvaru přímkovému A. Tedy též útvar přímkový A rovná se čtverci, jenž bude narýsován z EH.",
            "conclusion": "Tedy danému útvaru přímkovému A rovný čtverec, jenž bude narýsován z EH, jest sestrojen; což právě bylo vykonati.",
        },
        "cs_mod": [
            "K danému mnohoúhelníku sestrojme čtverec se stejným obsahem.",
            "Nechť je dán mnohoúhelník A. Máme sestrojit čtverec o stejném obsahu, jaký má mnohoúhelník A.",
            "Podle I.45 sestrojme obdélník BD o stejném obsahu jako mnohoúhelník A. Pokud platí BE = ED, je úkol splněn, neboť BD je hledaný čtverec. Jinak je jedna ze stran větší — nechť je větší BE. Prodloužme BE za bod E o úsečku EF = ED (I.3), rozpolme úsečku BF v bodě G (I.10) a se středem G a poloměrem GB (= GF) sestrojme půlkružnici BHF. Prodloužme stranu DE až do průsečíku H s půlkružnicí a spojme GH. Protože je úsečka BF rozdělena na stejné části v G a na nestejné v E, platí podle II.5 rovnost BE · EF + EG² = GF². Jelikož GF = GH (poloměry téže půlkružnice) a v pravoúhlém trojúhelníku △HEG platí podle I.47 rovnost GH² = HE² + EG², dostaneme BE · EF + GE² = HE² + EG². Odečtením společného čtverce GE² získáme BE · EF = EH². Protože však EF = ED, je obdélník BE · EF roven obdélníku BD a ten má stejný obsah jako mnohoúhelník A; čtverec nad úsečkou EH má tedy stejný obsah jako mnohoúhelník A.",
            "K danému mnohoúhelníku A byl tedy sestrojen čtverec nad stranou EH o stejném obsahu (Q.E.F.).",
        ],
        "negative_conditions": [
            "Pokud již obdélník BD splňuje BE = ED, konstrukce půlkružnice není nutná (E splývá se středem G).",
            "Průsečík H polopřímky DE s půlkružnicí BHF existuje, protože E leží striktně uvnitř průměru BF (EG < GF = GH).",
        ],
        "dependencies": {
            "explicit": ["I.3", "I.10", "I.45 (přeměna mnohoúhelníku na obdélník)", "I.47 (Pythagorova věta)", "II.5"],
            "hidden_or_axiomatic": ["Geometrická konstrukce geometrického průměru EH = √(BE · ED), tedy Eukleidova věta o výšce v půlkružnici."],
        },
        "footnotes": [
            {"id": "fn_II.14_1", "step": 0, "source": "Kvadratura mnohoúhelníku", "text": "Vyvrcholení Knihy II: každý mnohoúhelník lze pomocí pravítka a kružítka převést na čtverec téhož obsahu (konstrukcí geometrického průměru x = √(ab)). Odtud pramenila antická otázka kvadratury kruhu."},
        ],
    },
}


def main():
    with open("data/book2_aligned.json", "r", encoding="utf-8") as f:
        data = json.load(f)
    with open("data/book2_grc_eng.json", "r", encoding="utf-8") as f:
        perseus = json.load(f)

    # Populate Book II Definitions (Def. 1 & Def. 2)
    defs = []
    def_cs = {
        "1": (
            "O každém pravoúhlém rovnoběžníku se říká, že jest sevřen dvěma přímkami pravý úhel svírajícími.",
            "O každém obdélníku říkáme, že je určen (sevřen) dvěma stranami, které svírají pravý úhel.",
        ),
        "2": (
            "V každém pak útvaru rovnoběžníkovém každý z rovnoběžníků při úhlopříčce s oběma doplňky slove soudélník (gnómon).",
            "V každém rovnoběžníku nazýváme kterýkoli ze dvou rovnoběžníků ležících podél úhlopříčky spolu s oběma doplňky gnómonem.",
        ),
    }
    for k in ("1", "2"):
        g_txt = " ".join(perseus["grc_definitions"].get(k, {}).get("paragraphs", []))
        e_txt = " ".join(perseus["eng_definitions"].get(k, {}).get("paragraphs", []))
        c_txt, cm_txt = def_cs[k]
        defs.append({
            "id": f"II.Def.{k}",
            "number": int(k),
            "grc": g_txt,
            "grc_lat": transliterate_greek(g_txt),
            "en": e_txt,
            "cs": c_txt,
            "cs_mod": cm_txt,
        })
    data["definitions"] = defs

    for prop in data["propositions"]:
        pid = prop["id"]
        spec = BOOK2_GOLD[pid]

        # 1. Re-extract clean entities (fixed case-sensitive regex!)
        en_full = " ".join(s.get("en", "") for s in prop["segments"])
        prop["entities"] = extract_entities_from_en(en_full)

        # 2. Apply Servít CS boundary/OCR fixes + Gold CS-MOD
        cs_fixes = spec.get("cs_fix", {})
        for idx, seg in enumerate(prop["segments"]):
            part = seg["part"]
            if part in cs_fixes:
                seg["cs"] = cs_fixes[part]
            seg["cs_mod"] = spec["cs_mod"][idx]
            seg.pop("cs_mod_note", None)

        # 3. Title, negative conditions, dependencies, footnotes
        prop["title_cs"] = spec["title_cs"]
        prop["negative_conditions"] = spec["negative_conditions"]
        prop["dependencies"] = spec["dependencies"]
        prop["footnotes"] = spec["footnotes"]

    with open("data/book2_aligned.json", "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
    print(f"Curated Book II Gold dataset -> data/book2_aligned.json ({len(data['propositions'])} props, {len(defs)} defs)")


if __name__ == "__main__":
    main()
