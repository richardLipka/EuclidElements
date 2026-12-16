"""
Systematic, verified cleanup of Servít 1907 (`cs`) texts in Book I and Book II.
Restores missing enunciations, removes OCR garbles, stray diagram letters,
leaked footnotes/page numbers, broken splits, Cyrillic characters, and normalizes
Servít mathematical notation (∠, △, ∥, =, +, >).
"""
import json
import re
from pathlib import Path

BOOK1_PATH = Path("data/book1_all48_aligned.json")
BOOK2_PATH = Path("data/book2_aligned.json")

# Exact verified segment-level Servít (`cs`) replacements for Book I
BOOK1_FIXES = {
    "I.12": {
        2: "Nuže, vezměme na druhé straně přímky AB kterýkoli bod D a ze středu C poloměrem CD opišme kruh EFG a rozpolme přímku EG v H a veďme spojnice CG, CH, CE; pravím, že na danou přímku neomezenou AB z daného mimo ni bodu C spuštěna jest kolmice CH.",
        3: "Neboť ježto GH = HE, HC pak společná, patrně obě přímky GH, HC rovny jsou jednotlivě oběma EH, CH, též základna CG = CE; tedy úhel CHG = EHC. Když pak se postaví přímka na přímku tak, že tvoří vedlejší úhly navzájem stejné, každý z těch stejných úhlů jest pravý, a postavená přímka zove se kolmicí té, na které stojí.",
        4: "K dané tedy přímce neomezené AB z daného mimo ni bodu C spuštěna jest kolmice CH; což právě bylo vykonati.",
    },
    "I.17": {
        1: "Trojúhelníkem budiž ABC; pravím, že v trojúhelníku ABC součet kterýchkoli dvou úhlů jest menší dvou pravých.",
        2: "Nuže budiž BC prodloužena do D. A ježto v △ABC vnějším úhlem jest ACD, jest větší vnitřního a protějšího ABC, spolu pak přičtěme ACB; tedy (ACD + ACB) > (ABC + BCA). Avšak ACD + ACB = 2R; tedy (ABC + BCA) < 2R. Podobně ovšem dokážeme, že i (BAC + ACB) < 2R a rovněž CAB + ABC.",
    },
    "I.21": {
        0: "Když sestavíme v trojúhelníku od mezných bodů jedné strany uvnitř dvě přímky, sestavené budou kratší než ostatní dvě strany trojúhelníku, budou však svírati větší úhel.",
        1: "Nuže sestavme v △ABC na jedné straně BC od mezných bodů B, C uvnitř dvě přímky BD, DC;",
        2: "pravím, že BD a DC jsou kratší než ostatní dvě strany trojúhelníku BA a AC, avšak svírají úhel BDC větší než BAC. Nuže prodlužme BD do E. A ježto v každém trojúhelníku dvě strany jsou delší než zbývající, tedy v △ABE strany AB a AE jsou větší než BE;",
        4: "Dále, ježto v △CED dvě strany CE a ED jsou větší než CD, spolu přibeřme DB; tedy (CE + EB) > (CD + DB). Avšak ukázalo se, že (BA + AC) > (BE + EC);",
    },
    "I.22": {
        0: "Ze tří přímek, jež se rovnají třem daným přímkám, má se sestrojiti trojúhelník; nutno však, aby kterékoli dvě spolu byly větší než zbývající.",
        1: "Buďte danými třemi přímkami A, B, C, z nichž dvě kterékoli spolu větší buďte než zbývající, tedy (A + B) > C, (A + C) > B a též (B + C) > A; tož má se z přímek délkám A, B, C rovných sestrojiti trojúhelník.",
        2: "Mějme nějakou přímku DE, při D omezenou, při E pak neomezenou a odřízněme DF = A, FG = B, GH = C, a ze středu F poloměrem FD opišme kruh DKL; dále ze středu G poloměrem GH opišme kruh KLH a veďme spojnice KF, KG;",
        3: "pravím, že ze tří přímek, stejných s A, B, C, je sestrojen trojúhelník KFG. Neboť ježto F je středem kruhu DKL, jest FD = FK; avšak FD = A; tedy i KF = A.",
        4: "Dále, ježto G je středem kruhu LKH, jest GH = GK; avšak GH = C, tedy i GK = C. Avšak i FG = B; tedy tři přímky KF, FG, GK stejné jsou s A, B, C.",
        5: "Tedy ze tří přímek KF, FG, GK, jež se rovnají třem daným přímkám A, B, C, je sestrojen △KFG; což právě bylo vykonati.",
    },
    "I.23": {
        2: "tož má se na dané přímce AB a v bodě na ní A sestrojiti úhel přímkový danému úhlu přímkovému DCE rovný. Vezměme na obou CD, CE kterékoli body D, E a veďme spojnici DE a ze tří přímek, jež se rovnají přímkám CD, DE, CE, sestrojme trojúhelník AFG (I. XXII.) tak, aby CD = AF, CE = AG a rovněž DE = FG.",
    },
    "I.24": {
        0: "Když mají dva trojúhelníky dvě strany dvěma stranám střídavě sobě rovné, úhel však stejnými přímkami sevřený jeden větší než druhý, bude také základna jednoho delší než druhého.",
        1: "Dvěma trojúhelníky buďtež ABC, DEF a dvě strany AB, AC buďte střídavě stejné s DE, DF, totiž AB = DE, AC = DF, úhel pak buď při A větší než při D; pravím, že též základna BC je delší základny EF.",
        2: "Neboť ježto BAC > EDF, sestrojme na přímce DE a z bodu D na ní ∠EDG = ∠BAC a veďme DG = AC = DF a spojnice EG, FG. Ježto tedy AB = DE a AC = DG, tož obě BA, AC oběma ED, DG střídavě rovny jsou;",
        3: "také úhel BAC = EDG; tedy základna BC = EG. Dále, ježto DF = DG, totiž též úhel DGF = DFG; tedy úhel DFG > EGF, tedy mnohem větší jest úhel EFG než EGF. A ježto trojúhelník EFG má úhel EFG větší než EGF a proti většímu úhlu jest delší strana, tedy též strana EG je delší než EF.",
    },
    "I.25": {
        0: "Když mají dva trojúhelníky dvě strany dvěma stranám střídavě rovné, základnu však jeden delší než druhý, bude též úhel stejnými stranami sevřený v jednom větší než ve druhém.",
        1: "Dvěma trojúhelníky buďtež ABC, DEF a mějte dvě strany AB, AC střídavě rovné dvěma stranám DE, DF, totiž AB = DE, AC = DF, základna však BC buď delší než EF; pravím, že též ∠BAC > ∠EDF.",
        2: "Neboť není-li tomu tak, buď jest mu roven buď menší; stejný ovšem není ∠BAC jako ∠EDF, neboť byla by též základna BC = EF (I. IV.); není však. Tedy není ∠BAC = ∠EDF. Ani zajisté ∠BAC < ∠EDF, neboť byla by též základna BC < EF (I. XXIV.); není však. Tedy není ∠BAC < ∠EDF. Bylo však dokázáno, že ani stejné nejsou; tedy ∠BAC > ∠EDF.",
    },
    "I.26": {
        0: "Když mají dva trojúhelníky dva úhly dvěma úhlům jednotlivě rovné a jednu stranu jedné straně rovnou buď při stejných úhlech nebo proti jednomu ze stejných úhlů, budou míti též ostatní strany rovné ostatním stranám a zbývající úhel úhlu zbývajícímu.",
        1: "Dvěma trojúhelníky buďtež ABC, DEF a mějtež úhly ABC, BCA dvěma úhlům DEF, EFD střídavě rovné, totiž ∠ABC = ∠DEF a ∠BCA = ∠EFD a mějtež i jednu stranu jedné straně rovnou, nejprve při stejných úhlech, tj. BC = EF; pravím, že budou míti střídavě i ostatní strany ostatním stranám rovné, totiž AB = DE, AC = DF, i zbývající úhel úhlu zbývajícímu, totiž ∠BAC = ∠EDF.",
        2: "Neboť není-li AB = DE, jedna z nich jest větší. Buď větší AB a buď BG = DE a vedena buď spojnice GC. Ježto tedy BG = DE, jakož i BC = EF, obě ovšem BG, BC s DE, EF jsou střídavě stejné, též ∠GBC = ∠DEF; základna tedy GC = DF a △GBC = △DEF, i zbývající úhly budou rovny zbývajícím úhlům, proti nimž leží stejné strany, tedy ∠GCB = ∠DFE; avšak ∠DFE vzat za stejný s ∠BCA, tedy též ∠BCG = ∠BCA, menší většímu; což právě nemožno. Tedy AB není nestejná s DE;",
        3: "tedy stejná. Jest pak též BC = EF; tož obě AB, BC oběma DE, EF jednotlivě rovny jsou, i ∠ABC = ∠DEF; základna tedy AC = DF, i zbývající ∠BAC roven zbývajícímu ∠EDF (I. IV.). Avšak již dále buďte strany proti rovným úhlům ležící stejné, na př. AB s DE;",
        4: "pravím opět, že též zbývající strany zbývajícím stranám budou rovny, tj. AC = DF, BC = EF, a rovněž zbývající úhel ∠BAC = ∠EDF. Neboť není-li BC = EF, jedna z nich jest větší. Větší buď, možno-li, BC, a dejme tomu, že BH = EF, a veďme spojnici AH. A ježto BH = EF, AB = DE, tož obě AB, BH oběma DE, EF střídavě rovny jsou, též úhly svírají stejné; tedy základna AH = DF a △ABH = △DEF, i zbývající úhly rovny budou zbývajícím úhlům, proti nimž leží stejné strany, tedy ∠BHA = ∠EFD. Avšak ∠EFD = ∠BCA;",
        5: "tož v △AHC vnější ∠BHA rovná se vnitřnímu protějšímu ∠BCA; což právě nemožno (I. XVI.). Tedy BC není nestejná s EF. Avšak AB = DE. Obě patrně AB, BC jsou střídavě stejné s oběma DE, EF, také svírají stejné úhly; tedy základna AC = DF a △ABC = △DEF i zbývající ∠BAC = ∠EDF.",
    },
    "I.27": {
        1: "Nuže přímka EF protínajíc dvě přímky AB, CD tvoř úhly střídavé AEF, EFD navzájem stejné; pravím, že AB ∥ CD.",
        2: "Neboť jinak AB, CD prodlouženy jsouce setkají se buď na straně B, D buď na straně A, C. Buďte prodlouženy a stýkejte se na straně B, D v G. V △GEF ovšem vnější ∠AEF rovná se vnitřnímu protějšímu ∠EFG, což nemožno; tedy AB, CD jsouce prodlouženy nesetkají se na straně B, D. Podobně se dokáže, že ani na straně A, C; přímky však na žádné straně se nestýkající jsou rovnoběžné (I. vým. 23.); tedy AB, CD jsou rovnoběžky. Když tedy přímka protínajíc přímky dvě — —.",
    },
    "I.28": {
        2: "pravím, že AB ∥ CD. Neboť ježto ∠EGB = ∠GHD a ∠EGB = ∠AGH, tedy též ∠AGH = ∠GHD, a jsou střídavé; tedy AB ∥ CD (I. XXVII.). Dále, ježto BGH + GHD = 2 R, jsou pak též AGH + BGH = 2 R, tedy AGH + BGH = BGH + GHD; odečtěme společný BGH, zbývající tedy AGH = GHD, a jsou střídavé;",
        3: "tedy AB ∥ CD.",
    },
    "I.29": {
        2: "Neboť není-li ∠AGH = ∠GHD, jeden z nich jest větší. Větším buď AGH; společným buď BGH; tedy (AGH + BGH) > (BGH + GHD). Avšak AGH + BGH = 2R.",
        4: "tedy roven. Avšak AGH = EGB; tedy též EGB = GHD. Společným buď BGH; tedy EGB + BGH = BGH + GHD.",
    },
    "I.31": {
        1: "Daným bodem buď A, danou pak přímkou BC; tož má se bodem A vésti rovnoběžka s BC.",
        2: "Vezměme na BC kterýkoli bod D a veďme spojnici AD; a sestrojen buď na přímce DA a v bodě na ní A ∠DAE = ∠ADC a přímka EA prodloužena buď o AF. A ježto AD protínajíc dvě přímky BC, EF tvoří úhly střídavé EAD, ADC navzájem rovné, tedy EAF ∥ BC.",
        3: "Tedy daným bodem A vedena jest přímka EAF s BC rovnoběžná; což právě bylo vykonati.",
    },
    "I.33": {
        2: "pravím, že též AC, BD jsou stejné a rovnoběžné. Veďme spojnici BC. A ježto AB ∥ CD a je protíná BC, jsou střídavé úhly ABC, BCD sobě rovny.",
        3: "A ježto AB = CD a společnou BC, tož obě strany AB, BC rovnají se oběma stranám BC, CD, a úhel ABC = úhlu BCD; základna tedy AC rovná se základně BD a trojúhelník ABC = trojúhelníku BCD, i zbývající úhly budou jednotlivě rovny úhlům zbývajícím, proti nimž leží stejné strany, tedy úhel ACB = úhlu CBD. A ježto přímka BC protínajíc obě přímky AC, BD tvoří střídavé úhly navzájem stejné, tedy AC ∥ BD.",
    },
    "I.34": {
        2: "Neboť ježto AB ∥ CD a je protíná přímka BC, střídavé úhly ABC, BCD jsou si rovny. Dále, ježto AC ∥ BD a je protíná BC, střídavé úhly ACB, CBD jsou si rovny.",
        3: "Oba zajisté trojúhelníky ABC, BCD mají dva úhly ABC, BCA dvěma BCD, CBD jednotlivě stejné a jednu stranu jedné straně rovnou, totiž společnou BC při stejných úhlech; tedy též zbývající strany zbývajícím stranám jednotlivě budou míti rovné a zbývající úhel úhlu zbývajícímu; tedy strana AB = CD, AC = BD, a rovněž ∠BAC = ∠CDB. A ježto ∠ABC = ∠BCD a ∠CBD = ∠ACB, tedy celý ∠ABD roven celému ∠ACD. Bylo pak dokázáno, že též ∠BAC = ∠CDB. Tedy rovnoběžníky mají protější strany i úhly navzájem stejné. Pravím ovšem, že též úhlopříčka je půlí. Neboť ježto AB = CD a společnou BC, tož obě AB, BC oběma CD, BC jsou jednotlivě rovny; též ∠ABC = ∠BCD. Tedy též základna AC = DB a △ABC = △BCD.",
        4: "Tedy úhlopříčka BC rovnoběžník ACDB půlí; což právě bylo dokázati.",
    },
    "I.35": {
        0: "Rovnoběžníky na téže základně a mezi týmiž rovnoběžkami jsou si rovny.",
        1: "Rovnoběžníky buďtež ABCD, EBCF na téže základně BC a mezi týmiž rovnoběžkami AF, BC; pravím, že ABCD jest rovno EBCF.",
        2: "Neboť ježto ABCD jest rovnoběžník, AD jest rovno BC, z téže příčiny ovšem též EF = BC, a tak i AD = EF a společnou jest DE. Celá tedy AE jest rovna DF. Také však AB jest rovno DC; obě tedy EA, AB jednotlivě rovnají se oběma FD, DC a ∠FDC jest roven ∠EAB, vnější vnitřnímu (souhlasnému), tedy základna EB jest rovna FC, a △EAB bude roven △DFC.",
    },
    "I.36": {
        0: "Rovnoběžníky na stejných základnách a mezi týmiž rovnoběžkami jsou si rovny.",
        1: "Buďtež ABCD, EFGH rovnoběžníky na stejných základnách BC, FG a mezi týmiž rovnoběžkami AH, BG; pravím, že rovnoběžník ABCD jest roven EFGH.",
        2: "Nuže veďme spojnice BE, CH, a ježto BC = FG, avšak FG = EH, tedy BC = EH. Jsou pak též rovnoběžné, a spojují je EB, HC; přímky pak, jež spojují stejné a rovnoběžné na téže straně, jsou stejné a rovnoběžné (I. XXXIII.). Tedy EBCH jest rovnoběžník a je roven ABCD (I. XXXV.), neboť i základnu BC touž má i jest mezi týmiž rovnoběžkami BC, AH.",
        3: "Z téže příčiny ovšem též EFGH = EBCH; a tak i rovnoběžník ABCD = EFGH.",
    },
    "I.37": {
        0: "Trojúhelníky na téže základně a mezi týmiž rovnoběžkami jsou si rovny.",
        1: "Buďtež ABC, DBC trojúhelníky na téže základně BC a mezi týmiž rovnoběžkami AD, BC;",
        2: "pravím, že trojúhelník ABC jest roven trojúhelníku DBC. Prodlužme AD na obě strany do E, F a z B veďme BE ∥ CA, z C pak veďme CF ∥ BD; tedy EBCA i DBCF jsou rovnoběžníky a jsou stejné, neboť jsou na téže základně BC a mezi týmiž rovnoběžkami BC, EF; a trojúhelník ABC jest polovina rovnoběžníku EBCA, neboť úhlopříčka AB jej půlí (I. XXXIV.); a trojúhelník DBC jest polovina rovnoběžníku DBCF, neboť úhlopříčka DC jej půlí.",
    },
    "I.38": {
        2: "pravím, že trojúhelník ABC jest roven trojúhelníku DEF. Nuže prodlužme AD na obě strany do G, H a z B veďme BG ∥ CA, z F pak veďme FH ∥ DE. Tedy GBCA i DEFH jsou rovnoběžníky, a GBCA = DEFH, neboť jsou na stejných základnách BC, EF a mezi týmiž rovnoběžkami BF, GH; a polovina rovnoběžníku GBCA jest trojúhelník ABC, neboť úhlopříčka AB jej půlí. Polovina pak rovnoběžníku DEFH jest trojúhelník FED, neboť úhlopříčka DF jej půlí.",
    },
    "I.39": {
        2: "pravím, že jsou též mezi týmiž rovnoběžkami. Nuže veďme spojnici AD; pravím, že AD ∥ BC. Neboť není-li, buď z bodu A vedena přímka AE ∥ BC a spojnice EC; tedy ABC = EBC, neboť jsou na téže základně BC a mezi týmiž rovnoběžkami. Avšak ABC = DBC, tedy DBC = EBC, totiž větší menšímu; což právě nemožno. Tedy AE není s BC rovnoběžná. Podobně ovšem dokážeme, že ani žádná jiná kromě AD;",
        3: "tedy AD ∥ BC.",
    },
    "I.40": {
        2: "Nuže veďme spojnici AD; pravím, že AD ∥ BE. Neboť není-li, buď z A vedena AF ∥ BE a spojnice FE. Tedy trojúhelník ABC jest roven trojúhelníku FCE, neboť jsou na stejných základnách BC, CE a mezi týmiž rovnoběžkami BE, AF. Avšak trojúhelník ABC jest roven trojúhelníku DCE, tedy též trojúhelník DCE jest roven trojúhelníku FCE, totiž větší menšímu, což právě nemožno. Tedy není AF ∥ BE.",
        3: "Podobně dokážeme, že ani žádná jiná kromě AD; tedy AD ∥ BE.",
    },
    "I.41": {
        1: "Nuže rovnoběžník ABCD měj s trojúhelníkem EBC touž základnu BC a buď mezi týmiž rovnoběžkami BC, AE;",
        2: "pravím, že rovnoběžník ABCD je dvakrát větší než trojúhelník BEC. Nuže veďme spojnici AC. Stejný zajisté je trojúhelník ABC s trojúhelníkem EBC, neboť jest na téže základně BC a mezi týmiž rovnoběžkami BC, AE (I. XXXVII.). Avšak rovnoběžník ABCD jest dvakrát ABC; neboť úhlopříčka AC jej půlí;",
    },
    "I.42": {
        2: "Rozpolme BC v E a veďme spojnici AE a sestrojme na přímce EC a v bodě na ní E ∠CEF = D a z A veďme AG ∥ EC, z C pak veďme CG ∥ EF; tedy FECG jest rovnoběžník.",
        3: "A ježto BE = EC, též trojúhelník ABE = AEC. Je však také rovnoběžník FECG = 2 AEC, neboť má touž základnu a jest mezi týmiž rovnoběžkami (I. XLI.); tedy rovnoběžník FECG = trojúhelníku ABC. Také má úhel CEF rovný danému D.",
        4: "Tedy na úhlu CEF, jenž je stejný s D, sestrojen jest rovnoběžník FECG rovný danému trojúhelníku ABC; což právě bylo vykonati.",
    },
    "I.44": {
        0: "K dané přímce přistav daným úhlem přímkovým rovnoběžník rovný danému trojúhelníku.",
        2: "Sestrojen buď rovnoběžník BEFG = △C úhlem EBG, který jest stejný s D; i položen buď tak, aby BE s AB bylo v přímce, a prodloužena buď FG k H, a z bodu A vedena buď AH s kteroukoli ze stran BG, EF rovnoběžná, i spojnice HB. A ježto rovnoběžky AH, EF proťala přímka HF, tedy ∠AHF + ∠HFE = 2 R. Pročež ∠BHG + ∠GFE < 2 R;",
        3: "tedy přímky při úhlech menších než dva pravé, prodlužují-li se do nekonečna, setkávají se; tedy se HB, FE prodlužovány jsouce setkají. Buďte prodlouženy a stýkejte se v K, a z bodu K vedena buď KL rovnoběžná s EA nebo FH, a prodlouženy buďte HA, GB do bodů L, M.",
        4: "Tedy HLKF jest rovnoběžníkem a HK jeho úhlopříčkou, a tuto HK objímají rovnoběžníky AG, ME, a tak řečené doplňky jsou LB, BF; tedy LB = BF (I. XLIII.). Avšak BF = △C; tedy též LB = △C. A ježto ∠GBE = ∠ABM, avšak ∠GBE = D, tedy též ∠ABM = D.",
        5: "K dané tedy přímce AB daným úhlem ABM, který jest stejný s D, přistaven jest rovnoběžník rovný danému △C; což právě bylo vykonati.",
    },
    "I.45": {
        3: "Společným buď úhel KHG; tedy úhly FKH + KHG = KHG + GHM. Avšak FKH + KHG = 2R; tedy též KHG + GHM = 2R. Tedy KH, HM jsou v přímce (I. XIV.); a ježto rovnoběžky KM, FG proťala přímka HG, úhly střídavé MHG, HGF jsou si rovny. Společným buď úhel HGL; tedy MHG + HGL = HGF + HGL = 2R.",
    },
    "I.46": {
        1: "Danou přímkou buď AB; má se tedy na přímce AB narýsovati čtverec.",
        2: "Veďme ku přímce AB z bodu na ní A kolmici AC, a buď AD = AB; a z bodu D veďme DE ∥ AB, z bodu B pak veďme BE ∥ AD. Tedy ADEB jest rovnoběžník; tedy AB = DE, AD = BE; ale AB = AD; tedy všecky čtyři, BA, AD, DE, EB, jsou si rovny; pročež rovnoběžník ADEB je stejnostranný.",
    },
    "I.47": {
        0: "V pravoúhlých trojúhelnících čtverec na straně proti úhlu pravému ležící rovná se čtvercům na stranách pravý úhel svírajících („věta Pythagorova“).",
    },
    "I.48": {
        0: "Když v trojúhelníku čtverec na jedné ze stran rovná se čtvercům na dvou ostatních stranách trojúhelníku, úhel ostatními dvěma stranami trojúhelníku sevřený jest pravý.",
        1: "Nuže v △ABC čtverec na jedné straně BC buď roven součtu čtverců na BA, AC; pravím, že ∠BAC jest pravý.",
        2: "Nuže veďme z bodu A ku přímce AC kolmici AD, a buď BA = AD, a veďme spojnici DC. Ježto DA = AB, také čtverec na DA roven čtverci na AB.",
        4: "A ježto DA = AB, a AC jest společnou, patrně obě strany DA, AC jsou oběma stranám BA, AC jednotlivě rovny; a základna DC = BC; tedy ∠DAC = ∠BAC. Úhel však DAC jest pravý;",
    },
}

BOOK2_FIXES = {
    "II.10": {
        2: "Nuže z bodu C veďme CE kolmou na AB a buď CE = AC nebo CB, a spojme EA, EB, a z E veďme EF ∥ AD a z D veďme přímku FD ∥ CE. A ježto rovnoběžky EC, FD protíná nějaká přímka EF, tedy ∠CEF + ∠EFD = 2R; tedy ∠FEB + ∠EFD < 2R; přímky však při menších úhlech než jsou dva pravé, prodlouženy jsouce, se stýkají (Post. 5); tedy EB, FD, prodlouženy jsouce směrem k B, D, se setkají. Buďte prodlouženy a stýkejte se v G, a spojme AG.",
        3: "A ježto AC = CE, též ∠EAC = ∠AEC = R/2. Z téže příčiny ovšem ∠CEB = ∠EBC = R/2, tedy ∠AEB = R. A ježto ∠EBC = R/2, tedy též ∠DBG = R/2 (I. XV.). Jest pak i ∠BDG = R, neboť je stejný s ∠DCE, totiž střídavý.",
    },
}


def apply_fixes(path: Path, fixes: dict):
    d = json.loads(path.read_text(encoding="utf-8"))
    n_cs = 0
    n_mod = 0
    for p in d["propositions"]:
        pid = p["id"]
        fmap = fixes.get(pid, {})
        for s in p["segments"]:
            st = s["step"]
            if st in fmap:
                s["cs"] = fmap[st]
                n_cs += 1
            # Also fix duplicate "což bylo třeba sestrojit, což bylo třeba sestrojit." in cs_mod if present
            if s.get("cs_mod") and "což bylo třeba sestrojit, což bylo třeba sestrojit." in s["cs_mod"]:
                s["cs_mod"] = s["cs_mod"].replace("což bylo třeba sestrojit, což bylo třeba sestrojit.", "což bylo třeba sestrojit.")
                n_mod += 1
    path.write_text(json.dumps(d, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Updated {path.name}: {n_cs} Servít segments fixed, {n_mod} cs_mod duplicate phrases cleaned.")


if __name__ == "__main__":
    apply_fixes(BOOK1_PATH, BOOK1_FIXES)
    apply_fixes(BOOK2_PATH, BOOK2_FIXES)
