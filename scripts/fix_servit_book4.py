"""
Systematic, verified cleanup of Servít 1907 (`cs`) texts in Book IV (IV.1–IV.16).
Removes all Tesseract OCR artifacts, diagram letter leaks, two-column text bleed
(IV.7 -> IV.8), leaked footnotes (IV.15), broken splits (IV.5, IV.7), and restores
Servít's authentic mathematical notation (∠, △, ², ×, ∥, =, +, >, R).
"""
import json
from pathlib import Path

BOOK4_PATH = Path("data/book4_aligned.json")

BOOK4_FIXES = {
    "IV.1": {
        1: "Daným kruhem buď ABC, danou pak přímkou ne větší než průměr kruhu buď D; má se tedy do kruhu ABC zapustiti přímka přímce D rovná.",
        2: "Veďme v kruhu ABC průměr BC. Jest-li ovšem BC = D, byla by úloha vykonána; zapuštěna zajisté do kruhu ABC přímka BC stejná s D. Pakli BC > D, buď CE = D, a z C rozpětím CE narýsujme kruh EAF a veďme spojnici CA.",
        3: "Ježto tedy bod C je středem kruhu EAF, jest CA = CE. Avšak CE = D; tedy též D = CA.",
        4: "Tedy do kruhu daného ABC — —.",
    },
    "IV.2": {
        1: "Daným kruhem buď ABC, daným pak trojúhelníkem DEF; má se tedy do kruhu ABC vepsati trojúhelník s daným trojúhelníkem stejnoúhlý.",
        2: "Veďme ke kruhu ABC tečnou GH v A a sestrojme na přímce AH a v bodě na ní A ∠HAC = ∠DEF, na AG v bodě na ní A ∠GAB = ∠DFE a spojnici BC.",
        3: "Ježto tedy kruhu ABC dotýká se nějaká přímka GH a z bodu dotyčného A do kruhu vedena přímka AC, tedy ∠HAC = ∠ABC střídavě v úseči kruhu (III. XXXII.). Avšak ∠HAC = ∠DEF, tedy též ∠ABC = ∠DEF. Z téže příčiny ovšem též ∠ACB = ∠DFE; tedy také zbývající ∠BAC = ∠EDF; tedy △ABC je stejnoúhlý s trojúhelníkem daným a jest vepsán do kruhu ABC.",
    },
    "IV.3": {
        1: "Daným kruhem buď ABC, daným trojúhelníkem DEF; má se tedy kolem kruhu ABC opsati trojúhelník s trojúhelníkem DEF stejnoúhlý.",
        2: "Prodlužme EF na obě strany do bodů G, H a za střed kruhu ABC vezměme K a veďme libovolně přímku KB a sestrojme na přímce KB v bodě na ní K ∠BKA = ∠DEG a ∠BKC = ∠DFH a v bodech A, B, C veďme ke kruhu ABC tečné LAM, MBN, NCL. A ježto LM, MN, NL kruhu ABC se dotýkají v bodech A, B, C a ze středu K k bodům A, B, C vedeny jsou KA, KB, KC, tedy úhly při bodech A, B, C jsou pravé.",
        3: "A ježto ve čtyřúhelníku AMBK čtyři úhly rovnají se čtyřem pravým a úhly KAM, KBM jsou pravé, tedy zbývající ∠AKB + ∠AMB = 2 R. Jsou pak též ∠DEG + ∠DEF = 2 R; tedy ∠AKB + ∠AMB = ∠DEG + ∠DEF, z nichž ∠AKB = ∠DEG; tedy zbývající ∠AMB = ∠DEF. Podobně ovšem se dokáže, že též ∠LNB = ∠DFE; tedy zbývající ∠MLN = ∠EDF. Tedy △LMN je stejnoúhlý s △DEF a jest opsán kolem kruhu ABC.",
        4: "Kolem daného tedy kruhu jest opsán — —.",
    },
    "IV.4": {
        2: "Úhly ABC, ACB buďte rozpůleny přímkami BD, CD a ty stýkejte se v bodě D, a vedeny buďte z D k AB, BC, CA kolmice DE, DF, DG. A ježto ∠ABD = ∠CBD, jest pak i ∠BED = ∠BFD = R; oba tedy trojúhelníky EBD, FBD mají po dvou úhlech stejných a jednu stranu rovnou jedné straně, tj. BD, která ležíc proti jednomu ze stejných úhlů jest jim společná; tedy též ostatní strany budou míti stejné se stranami ostatními; tedy DE = DF. Z téže příčiny ovšem též DG = DF.",
        3: "Tedy tři přímky DE, DF, DG jsou navzájem stejné; pročež kruh rýsovaný ze středu D rozpětím E (tj. DE), F nebo G půjde též ostatními body a dotkne se přímek AB, BC, CA, ježto úhly při E, F, G jsou pravé. Neboť bude-li je protínati, dopadne kolmice na konci průměru kruhu sestrojená dovnitř kruhu; což, jak dokázáno (III. XVI.), jest nemožno; tedy kruh rýsovaný ze středu D rozpětím E neb F nebo G nebude protínati přímek AB, BC, CA; tedy se jich bude dotýkati a bude to kruh vepsaný do ABC. Vepsán buď jako EFG.",
        4: "Tedy do daného trojúhelníku ABC jest vepsán — —.",
    },
    "IV.5": {
        0: "Kolem daného trojúhelníku opiš kruh.",
        1: "Daným trojúhelníkem buď ABC; má se tedy kolem daného △ABC opsati kruh.",
        2: "Přímky AB, AC buďte rozpůleny v bodech D, E a z bodů D, E k AB, AC vedeny kolmice DF, EF; tož se setkají buď uvnitř trojúhelníku nebo na přímce BC nebo vně BC. a) Setkejte se nejprve uvnitř v F, a veďme spojnice FB, FC, FA.",
        3: "A ježto AD = DB, společnou pak kolmice DF, tedy třetí AF = FB. Podobně ovšem dokážeme, že CF = AF, a tak též FB = FC, tedy všecky tři FA, FB, FC jsou si rovny. Tedy kruh rýsovaný ze středu F rozpětím A (tj. FA) nebo B neb C půjde též ostatními body a jest opsán kolem △ABC. Buď opsán jako ABC. b) Avšak již stýkejte se DF, EF na přímce BC v F, jak naznačuje vyobr. druhé, a veďme spojnici AF. Podobně zajisté dokážeme, že bod F je středem kruhu rýsovaného kolem △ABC. c) Avšak již stýkejte se DF, EF vně trojúhelníku ABC opět v F, jak naznačuje vyobr. třetí, a veďme spojnice AF, BF, CF.",
        4: "A ježto opět AD = DB, společnou pak kolmice DF, tedy třetí AF = BF. Podobně ovšem dokážeme, že též CF = AF, a tak též BF = FC; tedy kruh ze středu F rozpětím FA neb FB neb FC rýsovaný půjde též ostatními body i bude opsán kolem trojúhelníku ABC. Tedy kolem daného trojúhelníku jest opsán kruh; což právě bylo vykonati.",
        5: "I jest patrno, že, když dopadá střed kruhu dovnitř trojúhelníku, ∠BAC, jsa právě v úseči nad polokruh větší, jest menší než pravý; když pak dopadá střed na přímku BC, ∠BAC jsa právě v polokruží je pravý; když pak střed kruhu dopadá vně trojúhelníku, ∠BAC, jsa právě v úseči nad polokruh menší, jest větší než pravý.",
    },
    "IV.6": {
        0: "Vpiš do kruhu daného čtverec.",
        2: "Veďme v kruhu ABCD dva průměry navzájem kolmé AC, BD a spojnice AB, BC, CD, DA. A ježto BE = ED, neboť E je střed, a společnou kolmice EA, tedy třetí AB = AD. Z téže příčiny ovšem též BC, CD jednotlivě stejné jsou s AB, AD; tedy čtyřúhelník ABCD je stejnostranný. Pravím ovšem, že též pravoúhlý.",
        3: "Neboť ježto přímka BD je průměrem kruhu ABCD, tedy BAD jest polokruhem, pročež ∠BAD = R. Z téže ovšem příčiny také každý z úhlův ABC, BCD, CDA jest pravý; tedy čtyřúhelník ABCD je pravoúhlý, dokázáno pak bylo, že též stejnostranný; je to tedy čtverec. Též je vepsán do kruhu ABCD.",
    },
    "IV.7": {
        0: "Opiš kolem kruhu daného čtverec.",
        1: "Daným kruhem buď ABCD; má se tedy kolem kruhu ABCD opsati čtverec.",
        2: "Veďme v kruhu ABCD dva průměry navzájem kolmé AC, BD a v bodech A, B, C, D veďme ke kruhu ABCD tečné FG, GH, HK, KF. Ježto tedy FG se dotýká kruhu ABCD a ze středu E k bodu dotyčnému A vedena spojnice EA, tedy úhly při A jsou pravé. Z téže příčiny ovšem též úhly při bodech B, C, D jsou pravé. A ježto ∠AEB = R a též ∠EBG = R, tedy GH ∥ AC. Z téže příčiny ovšem též AC ∥ FK, pročež GH ∥ FK.",
        3: "Podobně ovšem dokážeme, že také GF, HK jsou s BD rovnoběžné. Tedy GK, GC, AK, FB, BK jsou rovnoběžníky; tedy GF = HK, GH = FK. A ježto AC = BD, avšak též AC = GH = FK a BD = GF = HK, tedy čtyřúhelník FGHK je stejnostranný. Pravím ovšem, že též pravoúhlý. Neboť ježto GBEA jest rovnoběžník a ∠AEB = R, tedy též ∠AGB = R. Podobně ovšem dokážeme, že též úhly při H, K, F jsou pravé. Tedy FGHK je pravoúhelník. Dokázáno však bylo, že také stejnostranný, tedy jest to čtverec. A opsán jest kolem kruhu ABCD.",
    },
    "IV.8": {
        2: "Buďtež AD, AB rozpůleny v bodech E, F, a z bodu E veďme EH ∥ AB nebo CD, z bodu F pak veďme FK ∥ AD nebo BC; tedy AK, KB, AH, HD, AG, GC, BG, GD jsou samé rovnoběžníky a jejich protější strany patrně stejné. A ježto AD = AB a polovinou AD jest AE, polovinou pak AB jest AF, tedy AE = AF, a tak i protější; tedy FG = GE. Podobně ovšem dokážeme, že GH, GK jsou jednotlivě stejné s FG, GE; tedy GE = GF = GH = GK.",
        3: "Kruh tedy ze středu G rozpětím E, F, H neb K rýsovaný půjde též ostatními body a přímek AB, BC, CD, DA bude se dotýkati, ježto úhly při E, F, H, K jsou pravé; neboť bude-li kruh AB, BC, CD, DA protínati, přímka na konci průměru kruhu kolmo vedená dopadne dovnitř kruhu, což právě, jak bylo dokázáno, nemožno (III. XVI.).",
        4: "Tedy kruh ze středu G rozpětím E, F, H neb K rýsovaný nebude protínati přímek AB, BC, CD, DA. Bude se jich tedy dotýkati a bude vepsán do čtverce ABCD. Tedy do čtverce daného jest vepsán — —.",
    },
    "IV.9": {
        2: "Nuže protínejte se spojnice AC, BD v E. A ježto DA = AB, společnou pak AC, obě tedy DA, AC = BA, AC a základna DC = BC; tedy ∠DAC = ∠BAC; tedy ∠DAB přímkou AC je rozpůlen. Podobně ovšem dokážeme, že též každý z úhlův ABC, BCD, CDA je rozpůlen přímkami AC, DB.",
        3: "A ježto ∠DAB = ∠ABC a ∠EAB = ½∠DAB, ∠EBA = ½∠ABC, tedy též ∠EAB = ∠EBA; a tak též strana EA = EB. Podobně ovšem dokážeme, že též EA = EC = ED, EB = EC = ED. Tedy EA = EB = EC = ED. Tedy kruh rýsován jsa ze středu E rozpětím A, B, C neb D půjde též ostatními body a bude opsán kolem čtverce ABCD. Buď opsán jako ABCD.",
    },
    "IV.10": {
        1: "Stranou buď nějaká přímka AB a buď rozdělena v bodě C tak, aby pravoúhelník AB × BC = CA² (dle II. XI.); a ze středu A rozpětím AB buď narýsován kruh BDE a zapuštěna buď do kruhu BDE přímka BD rovná přímce AC, ne větší než průměr kruhu BDE; i veďme spojnice AD, DC a opišme kolem △ACD kruh ACD.",
        2: "A ježto AB × BC = AC² a AC = BD, tedy AB × BC = BD². A ježto vzat jest nějaký bod B mimo kruh ACD a z B na kruh ACD dopadají dvě přímky BA, BD, a jedna z nich jej seče, druhá ho dosahuje a AB × BC = BD², tedy BD je tečná kruhu ACD (III. XXXVII.).",
        3: "A ježto tedy BD je tečná a z bodu dotyčného D vedena jest DC, tedy ∠BDC = ∠DAC střídavě v úseči kruhu (III. XXXII.). Ježto tedy ∠BDC = ∠DAC, společným přičtěme ∠CDA; tedy celý ∠BDA = ∠CDA + ∠DAC. Avšak ∠CDA + ∠DAC = ∠BCD vnějšímu; tedy též ∠BDA = ∠BCD.",
        4: "Avšak ∠BDA = ∠CBD, ježto také strana AD = AB; a tak též ∠DBA = ∠BCD. Tedy ∠BDA = ∠DBA = ∠BCD. A ježto ∠DBC = ∠BCD, též strana BD = DC. Avšak BD vzata za stejnou s CA; tedy též CA = CD; a tak také ∠CDA = ∠DAC, tedy ∠CDA + ∠DAC = 2 ∠DAC. Úhel však BCD = ∠CDA + ∠DAC; tedy též ∠BCD = 2 ∠CAD. Úhel však BCD = ∠BDA = ∠DBA. Tedy ∠BDA = 2 ∠DAB = ∠DBA.",
        5: "Tedy je sestrojen rovnoramenný △ABD mající — —.",
    },
    "IV.11": {
        2: "Vedle buď trojúhelník rovnoramenný FGH mající úhly při G, H jednotlivě dvakrát větší úhlu při F; a vpišme do kruhu ABCDE △ACD s △FGH stejnoúhlý, tak aby ∠F = ∠CAD a ∠G, ∠H byly stejné s ∠ACD, ∠CDA; tedy též ∠ACD, ∠CDA jsou jednotlivě dvakrát větší než ∠CAD.",
        3: "Tož úhly ACD, CDA rozpolme přímkami CE, DB a veďme spojnice AB, BC, DE, EA. Ježto tedy ∠ACD, ∠CDA jsou jednotlivě dvakrát větší než ∠CAD a jsou přímkami CE, DB rozpůleny, jest tedy pět úhlů DAC, ACE, ECD, CDB, BDA navzájem sobě rovných. Stejné však úhly (zde všecky obvodové) stojí na stejných obloucích (III. XXVI.); tedy oblouky AB, BC, CD, DE, EA jsou si rovny.",
        4: "Stejným však obloukům náleží stejné tětivy; tedy tětivy AB, BC, CD, DE, EA jsou si rovny; pročež pětiúhelník ABCDE je stejnostranný. Pravím ovšem, že též stejnoúhlý. Neboť ježto obl. AB = DE, společným buď obl. BCD; tedy celý oblouk ABCD = EDCB a na oblouku ABCD stojí ∠AED, na obl. EDCB ∠BAE; tedy též ∠BAE = ∠AED. Z téže příčiny ovšem též každý z ∠ABC, ∠BCD, ∠CDE rovná se kterémukoli z úhlů BAE, AED; tedy pětiúhelník ABCDE je stejnoúhlý. Dokázáno pak bylo, že též stejnostranný.",
        5: "Tedy do kruhu daného vepsán jest — —.",
    },
    "IV.12": {
        1: "Daným kruhem buď ABCDE; má se tedy kolem kruhu ABCDE opsati pětiúhelník stejnostranný a stejnoúhlý.",
        2: "Dejme tomu, že v pětiúhelníku vepsaném jsou body úhlů (vrcholy) A, B, C, D, E, tak aby oblouky AB, BC, CD, DE, EA byly stejné; a body A, B, C, D, E veďme tečné kruhu GH, HK, KL, LM, MG a za střed kruhu ABCDE vezměme F a veďme spojnice FB, FK, FC, FL, FD. A ježto přímka KL dotýká se kruhu ABCDE v C a ze středu F k bodu dotyčnému C vedena spojnice FC, tedy FC ⊥ KL; pročež oba úhly při C jsou pravé. Z téže příčiny ovšem též úhly při bodech B, D jsou pravé. A ježto ∠FCK = R, tedy FK² = FC² + CK². Z téže příčiny ovšem též FK² = FB² + BK², takže FC² + CK² = FB² + BK², z nichž FC² = FB²;",
        3: "zbývající tedy CK² = BK². Tedy BK = CK. A ježto FB = FC a společná FK, tedy BF, FK = CF, FK a základna BK = CK, tedy ∠BFK = ∠KFC a ∠BKF = ∠FKC, tedy ∠BFC = 2 ∠KFC a ∠BKC = 2 ∠FKC. Z téže příčiny ovšem též ∠CFD = 2 ∠CFL a ∠DLC = 2 ∠FLC. A ježto obl. BC = CD, též ∠BFC = ∠CFD. I jest ∠BFC = 2 ∠KFC a ∠DFC = 2 ∠LFC; tedy ∠KFC = ∠LFC; avšak též ∠FCK = ∠FCL. Oba zajisté △FKC a △FLC mají po dvou úhlech stejných a jednu stranu stejnou společnou FC; tedy též ostatní strany jejich budou rovny ostatním stranám a zbývající úhel úhlu zbývajícímu.",
        4: "Tedy KC = CL a ∠FKC = ∠FLC. A ježto KC = CL, tedy KL = 2 KC. Týmž způsobem zajisté se dokáže, že též HK = 2 BK. I jest BK = KC, tedy též HK = KL. Podobně ovšem dokážeme, že i každá ze stran HG, GM, ML každé ze stran GH, KL se rovná; tedy pětiúhelník GHKLM je stejnostranný. Pravím ovšem, že též stejnoúhlý. Neboť ježto ∠FKC = ∠FLC a dokázáno, že ∠HKL = 2 ∠FKC a ∠KLM = 2 ∠FLC; tedy též ∠HKL = ∠KLM. Podobně ovšem dokážeme, že každý z úhlů KHG, HGM, GML roven každému z úhlů HKL, KLM; tedy ∠GHK = ∠HKL = ∠KLM = ∠LMG = ∠MGH. Tedy pětiúhelník GHKLM je stejnoúhlý. Dokázáno však, že i stejnostranný, a opsán je kolem kruhu ABCDE.",
        5: "Tedy kolem daného kruhu opsán jest — —.",
    },
    "IV.13": {
        0: "Do daného pětiúhelníku stejnostranného a stejnoúhlého vpiš kruh.",
        2: "Nuže rozpolme ∠BCD a ∠CDE dvěma přímkami CF, DF a z bodu F, v němž přímky CF, DF se stýkají, veďme spojnice FB, FA, FE. A ježto BC = DC, společnou pak CF, tedy BC, CF = DC, CF i ∠BCF = ∠DCF, tedy základna BF = DF a △BCF = △DCF, i ostatní úhly budou rovny ostatním úhlům, proti nimž leží stejné strany; tedy ∠CBF = ∠CDF. A ježto ∠CDE = 2 ∠CDF a ∠CDE = ∠ABC, ∠CDF = ∠CBF, tedy též ∠CBA = 2 ∠CBF; tedy ∠ABF = ∠FBC; pročež ∠ABC přímkou BF je rozpůlen. Podobně ovšem dokážeme, že též úhly BAE, AED přímkami FA, FE jsou rozpůleny. Veďme již z bodu F ku přímkám AB, BC, CD, DE, EA kolmice FG, FH, FK, FL, FM. A ježto ∠HCF = ∠KCF a pravý ∠FHC = ∠FKC, tedy oba trojúhelníky FHC, FKC mají po dvou úhlech stejných a stejnou jednu společnou stranu FC proti jednomu ze stejných úhlů ležící;",
        3: "tedy též ostatní strany budou míti rovné ostatním stranám; tedy kolmice FH = FK. Podobně ovšem dokážeme, že též každá z kolmic FL, FM, FG každé z kolmic FH, FK se rovná; tedy FG = FH = FK = FL = FM. Tedy kruh z bodu F rozpětím G, H, K, L neb M rýsovaný půjde též ostatními body a bude se dotýkati přímek AB, BC, CD, DE, EA, ježto úhly při G, H, K, L, M jsou pravé. Neboť nebude-li se jich dotýkati, nýbrž bude je protínati, stane se, že kolmice vedená na konci průměru kruhu padne dovnitř kruhu; což dokázáno nemožným. Tedy kruh rýsovaný ze středu F a rozpětím G, H, K, L neb M nebude protínati přímek AB, BC, CD, DE, EA; tedy se jich bude dotýkati. Buď narýsován jako GHKLM.",
        4: "Tedy do daného pětiúhelníku stejnostranného — —.",
    },
    "IV.14": {
        2: "Rozpolme tedy úhly BCD, CDE přímkami CF, DF a z bodu F, v němž se přímky stýkají, k bodům B, A, E veďme spojnice FB, FA, FE. Podobně ovšem jako předešle (XIII.) dokážeme, že též úhly CBA, BAE, AED rozpolují přímky FB, FA, FE. A ježto ∠BCD = ∠CDE a ∠FCD = ½∠BCD a ∠FDC = ½∠CDE, tedy ∠FCD = ∠FDC;",
        3: "a tak též strana FC = FD. Podobně ovšem dokážeme, že též FB, FA, FE každá je stejná s FC i FD, tedy FA = FB = FC = FD = FE. Tedy kruh rýsovaný z bodu F a rozpětím FA, FB, FC, FD neb FE půjde též ostatními body a bude opsán. Buď opsán a budiž to ABCDE.",
    },
    "IV.15": {
        2: "Veďme v kruhu ABCDEF průměr AD a vezměme za střed kruhu G a ze středu D rozpětím DG narýsujme kruh EGCH a spojnice EG, CG prodlužme do bodů B, F a veďme spojnice AB, BC, CD, DE, EF, FA; pravím, že ABCDEF je šestiúhelník stejnostranný i stejnoúhlý. Neboť ježto bod G je středem kruhu ABCDEF, GE = GD. Dále, ježto bod D je středem kruhu EGCH, DE = DG. Avšak dokázáno, že GE = GD, tedy též GE = ED; tedy △EGD je stejnostranný; pročež také tři úhly jeho EGD, GDE, DEG jsou navzájem rovny, poněvadž v trojúhelnících rovnoramenných (I. V.) úhly při základně jsou stejné;",
        3: "a tři úhly v trojúhelníku rovnají se dvěma pravým; tedy ∠EGD = 2R/3. Podobně ovšem dokážeme, že též ∠DGC = 2R/3. A ježto CG na EB postavena jsouc, činí úhly stýkavé EGC + CGB = 2 R, tedy též zbývající ∠CGB = 2R/3; tedy úhly EGD, DGC, CGB jsou si rovny; pročež také příslušné vrcholové úhly BGA, AGF, FGE jsou stejné. Tedy ∠EGD = ∠DGC = ∠CGB = ∠BGA = ∠AGF = ∠FGE. Stejné však úhly (středové) stojí na stejných obloucích; tedy oblouky AB, BC, CD, DE, EF, FA jsou stejné.",
        4: "Na stejných však obloucích jsou stejné tětivy; tedy šestiúhelník ABCDEF je stejnostranný. Pravím ovšem, že též stejnoúhlý. Neboť ježto obl. FA = ED, společným přičtěmež obl. ABCD; tedy celý FABCD = EDCBA; a na obl. FABCD stojí ∠FED (obvodový) a na obl. EDCBA ∠AFE, tedy ∠AFE = ∠DEF. Podobně ovšem dokážeme, že též ostatní úhly šestiúhelníku ABCDEF jednotlivě stejné jsou s ∠AFE i s ∠FED; tedy šestiúhelník ABCDEF je stejnoúhlý. Dokázáno však bylo, že také stejnostranný; i jest vepsán do kruhu ABCDEF. Tedy do daného kruhu vepsán šestiúhelník — —. Důsledek. Z toho zajisté patrno, že strana šestiúhelníku (pravidelného) rovná se poloměru kruhu.",
        5: "Podobně pak, jako při pětiúhelníku, když vedeme v bodech kružnici rozdělujících ke kruhu tečné, opíšeme kolem kruhu šestiúhelník stejnostranný i stejnoúhlý tak, jak pověděno jest při pětiúhelníku (IV. XII.). A také způsobem podobným tomu, co řečeno při pětiúhelníku (IV. XIII., XIV.), do daného šestiúhelníku vpíšeme i kolem něho opíšeme kruh; což právě bylo vykonati.",
    },
    "IV.16": {
        1: "Daným kruhem buď ABCD; má se tedy do kruhu ABCD vepsati patnáctiúhelník stejnostranný i stejnoúhlý.",
        2: "Vpišme do kruhu ABCD stranu AC trojúhelníku stejnostranného do kruhu vpisovaného (srv. IV. II.), stranu pak AB pětiúhelníku stejnostranného; jakých tedy úsečí má kruh ABCD patnáct, takových obl. ABC, jsa třetinou kruhu, bude míti pět a obl. AB, jsa pětinou kruhu, bude míti tři, tedy zbývající BC stejných dvé.",
        3: "Rozpolme BC v E; tedy obl. BE i CE jest patnáctinou kruhu ABCD. Když tedy spojíce B, E a E, C zapustíme nepřetržitě přímky jim rovné do kruhu ABCD, bude do něho vepsán patnáctiúhelník stejnostranný i stejnoúhlý; což právě bylo vykonati.",
    },
}


def main():
    d = json.loads(BOOK4_PATH.read_text(encoding="utf-8"))
    n_cs = 0
    for p in d["propositions"]:
        fmap = BOOK4_FIXES.get(p["id"], {})
        for s in p["segments"]:
            if s["step"] in fmap:
                s["cs"] = fmap[s["step"]]
                n_cs += 1
    BOOK4_PATH.write_text(json.dumps(d, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Updated {BOOK4_PATH.name}: {n_cs} Servít segments fixed across {len(BOOK4_FIXES)} propositions.")


if __name__ == "__main__":
    main()
