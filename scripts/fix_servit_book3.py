"""
Systematic, verified cleanup of Servít 1907 (`cs`) texts in Book III (III.1–III.37).
Removes all Tesseract OCR artifacts, diagram letter leaks, leaked footnotes
(III.4, III.14, III.26), broken splits (III.8, III.26, III.27, III.29, III.30, III.34),
and restores Servít's authentic mathematical notation (∠, △, ², ×, ⊥, ∥, =, +, >, <, R).
"""
import json
from pathlib import Path

BOOK3_PATH = Path("data/book3_aligned.json")

BOOK3_FIXES = {
    "III.1": {
        2: "Veďme v něm libovolně nějakou přímku AB a rozpolme ji v bodě D a z D veďme DC ⊥ AB a prodlužme do E a rozpolme CE v F; pravím, že F je střed kruhu ABC. Nuže, nebuď jím, nýbrž, možno-li, buď jím G, a veďme spojnice GA, GD, GB. A ježto AD = DB, společnou pak DG, obě patrně AD, DG jednotlivě stejné jsou s GD, DB, a základna GA = GB, neboť jdou ze středu;",
        3: "tedy ∠ADG = ∠GDB. Když pak přímka na přímce postavena jsouc tvoří stýkavé úhly navzájem sobě rovné, jest každý ten úhel pravý; tedy ∠GDB = R. Jest pak i ∠FDB = R; tedy ∠FDB = ∠GDB, větší menšímu, což právě jest nemožno. Tedy bod G není středem kruhu ABC. Podobně ovšem dokážeme, že ani žádný jiný kromě F. Tedy bod F je středem kruhu ABC.",
        4: "Z toho zajisté patrno, že když v kruhu nějaká přímka přímku nějakou v polovici a kolmo protíná, střed kruhu jest na přímce protínající. — Což právě bylo vykonati.",
    },
    "III.2": {
        0: "Když se vezmou na obvodě kruhu kterékoli dva body, přímka ty body spojující padne dovnitř kruhu.",
        2: "Nuže nebuď tak, nýbrž, možno-li, padni vně jako AEB, a za střed kruhu vezměme D a veďme spojnice DA, DB a prodlužme DF do E. Ježto tedy DA = DB, tedy ∠DAE = ∠DBE; a ježto v △DAE jedna strana, totiž AEB, jest prodloužena, tedy ∠DEB (vnější) > ∠DAE (vnitřní protější, I. XVI.).",
        3: "Avšak ∠DAE = ∠DBE, tedy ∠DEB > ∠DBE. Proti většímu však úhlu leží delší strana; tedy DB > DE. DB však = DF, tedy DF > DE, kratší nad delší; což právě nemožno. Tedy přímka spojující A s B nepadne vně kruhu. Podobně ovšem dokážeme, že ani na obvod; tedy dovnitř.",
    },
    "III.3": {
        0: "Když nějaká přímka v kruhu středem jdouc jinou přímku mimostřednou půlí, též kolmo ji protíná; když pak ji protíná kolmo, též ji půlí.",
        1: "Kruhem buď ABC a v něm nějaká přímka CD středem jdouc rozpoluj nějakou přímku mimostřednou AB v bodě F; pravím, že též kolmo ji protíná.",
        2: "Nuže vezměme střed kruhu ABC, a tím buď E, a veďme spojnice EA, EB. A ježto AF = FB, společnou pak FE, dvě jsou rovny dvěma, a základna EA = BE, tedy ∠AFE = ∠BFE (I. VIII.). Když pak přímka na přímce postavena jsouc tvoří stýkavé úhly navzájem rovné, každý z těch stejných úhlů jest pravý. Tedy CD středem jdouc a rozpolujíc mimostřednou AB též kolmo ji protíná.",
        3: "Nuže nyní CD protínej přímku AB kolmo; pravím, že ji též půlí, tj. že AF = FB. Neboť když touž úpravu vykonáme, ježto EA = EB, též ∠EAF = ∠EBF; jest pak pravý ∠AFE = ∠BFE; tedy oba trojúhelníky EAF i EFB mají dva a dva úhly stejné a jednu společnou stranu EF proti jednomu ze stejných úhlů ležící stejnou; tedy též",
        4: "zbývající strany zbývajícím stranám budou míti rovné; tedy AF = FB. Když tedy nějaká přímka v kruhu — —.",
    },
    "III.4": {
        1: "Kruhem buď ABCD a v něm dvě mimostředné přímky AC, BD navzájem se protínejte v E; pravím, že se navzájem nerozpolují.",
        2: "Nuže, možno-li, rozpolujte se navzájem, tak aby bylo AE = EC, BE = ED, a vezměme střed kruhu ABCD, a buď jím F, a veďme spojnici FE. Ježto tedy přímka nějaká středem jdoucí FE nějakou přímku AC mimostřednou rozpoluje, též kolmo ji protíná (III. III.); tedy ∠FEA = R; dále, ježto přímka nějaká FE přímku nějakou BD půlí, též kolmo ji protíná; tedy ∠FEB = R. Dokázáno však bylo, že též ∠FEA = R; tedy ∠FEA = ∠FEB, menší většímu; což právě nemožno. Tedy AC, BD se navzájem nerozpolují.",
    },
    "III.5": {
        2: "Neboť, možno-li, buď jím E a vedena buď spojnice CE a prodloužena buď EFG jakkoli. A ježto bod E je středem kruhu ABC, jest EC = EF. Dále, ježto E je středem kruhu CDG, jest EC = EG; dokázáno však, že též EC = EF; tedy také EF = EG, kratší stejná s delší; což právě nemožno. Tedy bod E není středem kruhů ABC, CDG.",
    },
    "III.6": {
        1: "Nuže dva kruhy ABC, CDE dotýkejte se navzájem v bodě C; pravím, že nebude střed jejich týž.",
        2: "Neboť, možno-li, buď jím F a vedena buď spojnice FC a prodloužena libovolně FEB. Ježto tedy bod F je středem kruhu ABC, jest FC = FB. Dále, ježto bod F je středem kruhu CDE, jest FC = FE. Dokázáno však, že FC = FB, tedy též FE = FB, kratší stejná s delší; což právě nemožno. Tedy bod F není středem kruhů ABC, CDE.",
    },
    "III.7": {
        0: "Když se na průměru kruhu vezme nějaký bod, jenž není středem kruhu, z toho pak bodu na kružnici budou dopadati nějaké přímky, nejdelší bude ta, na níž střed, nejkratší pak úsečka zbývající, z ostatních však, kterákoli je blíže přímky středové, delší jest než která dále, a pouze dvě (a dvě) stejné z toho bodu padnou na kružnici s obou stran úsečky nejkratší.",
        1: "Kruhem buď ABCD, průměrem jeho buď AD, a na AD vezměme nějaký bod F, jenž není středem kruhu, středem pak kruhu buď E, a z bodu F na kružnici ABCD dopadejte přímky nějaké BF, FC, FG; pravím, že nejdelší jest FA, nejkratší pak FD, z ostatních pak FB > FC, FC > FG.",
        2: "Nuže veďme spojnice BE, CE, GE; a ježto v každém trojúhelníku dvě strany delší jsou než třetí, tedy (EB + EF) > BF. Avšak BE = AE, tedy AF > BF. Dále, ježto BE = CE a společnou FE, tož BE, EF = CE, EF. Ale též ∠BEF > ∠CEF, tedy základna BF > CF. Z téže ovšem příčiny také CF > FG. Dále, ježto (GF + FE) > EG, EG pak = ED, tedy (GF + FE) > ED.",
        3: "Odečtěme společnou EF; tedy zbývající GF > FD; nejkratší pak jest FD, FB však > FC, a FC > FG. Pravím také, že z bodu F pouze dvě (a dvě) stejné dopadnou na kružnici ABCD na obou stranách úsečky nejkratší FD. Nuže sestrojen buď na přímce EF a z bodu na ní E ∠FEH rovný úhlu GEF a spojnice FH. Ježto tedy GE = EH, společnou pak EF, tož GE, EF = HE, EF;",
        4: "též ∠GEF = ∠HEF; tedy základna FG = FH. Pravím ovšem, že jiná stejná s FG nedopadne na kružnici z bodu F. Neboť, možno-li, dopadej FK. A ježto FK = FG, avšak FG = FH, tedy též FK = FH, bližší úsečky středové je stejná se vzdálenější, což právě nemožno. Tedy z bodu F žádná jiná nedopadne na kružnici stejná s GF (kromě FH); tedy jedna jediná.",
    },
    "III.8": {
        0: "Když se vezme nějaký bod vně kruhu a z toho bodu ke kruhu se vedou nějaké přímky, z nichž jedna středem, ostatní pak jakkoli, z přímek dopadajících na dutou část kružnice nejdelší jest, která jde středem, z ostatních pak vždy, která je středové bližší, je delší než která je vzdálenější, z přímek pak dopadajících na vypuklou část kružnice nejkratší jest mezi bodem a průměrem, z ostatních pak vždy, která je bližší úsečky nejkratší, jest kratší než která je vzdálenější, a pouze dvě (a dvě) stejné dopadnou z bodu na kružnici s obou stran úsečky nejkratší.",
        1: "Kruhem buď ABC, a vezměme vně kruhu ABC nějaký bod D a z něho veďme nějaké přímky DA, DE, DF, DC, středem pak jdi DA; pravím, že z přímek na dutou část kružnice AEFC dopadajících nejdelší je středová DA a DE > DF, DF > DC, z přímek pak na vypuklou část kružnice HLKG dopadajících nejkratší jest DG mezi bodem a průměrem AG, a která jest úsečky DG bližší, je kratší než která je vzdálenější, DK < DL, DL < DH.",
        2: "Nuže vezměme střed kruhu ABC, a buď jím M, a veďme spojnice ME, MF, MC, MK, ML, MH. A ježto MA = EM, společnou přičtěme MD, tedy AD = EM + MD, avšak (EM + MD) > ED; tedy AD > ED. Dále, ježto ME = MF, společná pak MD, tedy EM, MD = FM, MD, a ∠EMD > ∠FMD. Tedy základna ED > FD. Podobně ovšem dokážeme, že FD > CD; tedy nejdelší je DA, DE pak > DF, DF > DC.",
        3: "A ježto (MK + KD) > MD, MG = MK, tedy zbývající KD > GD, a tak GD < KD, a ježto v △MLD na jedné straně MD uvnitř byly sestrojeny dvě přímky, totiž MK, KD, tedy (MK + KD) < (ML + LD) (I. XXI.); MK = ML; zbývající tedy DK < DL. Podobně ovšem dokážeme, že též DL < DH; tedy nejkratší jest DG, DK pak < DL, DL < DH. Pravím, že též pouze dvě (a dvě) stejné z bodu dopadnou na kružnici s obou stran nejkratší úsečky DG.",
        4: "Sestrojen buď na přímce MD a v bodě jejím M ∠DMB = ∠KMD a spojnice DB. A ježto MK = MB, společnou pak MD, zajisté KM, MD = BM, MD a ∠KMD = ∠BMD; tedy základna DK = DB. Pravím, že žádná jiná přímce DK rovná nedopadne na kružnici z bodu D. Neboť, možno-li, dopadej a budiž jí DN. Ježto tedy DK = DN, avšak DK = DB, tedy též DB = ND, přímka bližší úsečky nejkratší přímce vzdálenější; což právě dokázáno nemožným. Tedy nedopadne více úseček než dvě stejné na kružnici ABC z bodu D s obou stran úsečky nejkratší DG.",
    },
    "III.9": {
        0: "Když se vezme nějaký bod uvnitř kruhu a z toho bodu na kružnici dopadá více než dvě přímek stejných, vzatý bod je středem kruhu.",
        1: "Kruhem buď ABC, bodem pak uvnitř něho D, a z D ke kruhu ABC dopadejte více než dvě přímky stejné DA, DB, DC; pravím, že bod D je středem kruhu ABC.",
        2: "Nuže veďme spojnice AB, BC a buďte rozpůleny v bodech E, F a spojnice ED, FD prodlouženy buďte do bodů G, K a H, L. Ježto tedy AE = EB, společnou pak ED, ovšem AE, ED = BE, ED, a základna DA = DB; tedy ∠AED = ∠BED; tedy ∠AED = R = ∠BED; tedy GK rozpoluje AB a jest na ní kolmo.",
    },
    "III.10": {
        1: "Nuže, možno-li, kruh ABC protínej kruh DEF ve více bodech než ve dvou, totiž v B, G, F, H a spojnice BG, BH buďte rozpolovány v bodech K, L, a z K, L na BH, BG vedené kolmice KC, LM buďte prodlouženy do bodů A, E.",
        3: "Dokázáno pak bylo, že i na AC, a přímky AC, NP nikde se neprotínají než v O; tedy bod O je střed kruhu ABC. Podobně ovšem dokážeme, že také kruhu DEF středem jest O, tedy dva kruhy ABC, DEF navzájem se protínající mají týž střed O; což právě není možno.",
        4: "Tedy kruh kruhu neprotíná ve více bodech než ve dvou; což právě bylo dokázati.",
    },
    "III.11": {
        0: "Když se dva kruhy navzájem uvnitř dotýkají a vezmeme jejich středy, přímka spojující středy jejich prodloužena jsouc padne do bodu dotyčného těch kruhů.",
        1: "Nuže dva kruhy ABC, ADE dotýkejte se navzájem uvnitř v bodě A, a za střed kruhu ABC vzato buď F, kruhu pak ADE G; pravím, že přímka spojující G s F prodloužena jsouc padne do A.",
        2: "Nuže nebuď tak, nýbrž, možno-li, dopadej jako FGH a vedeny buďte spojnice AF, AG. Ježto tedy (AG + GF) > FA, tj. FH, odečtěme společnou FG; zbývající tedy AG > GH. AG však = GD, tedy GD > GH, kratší nad delší, což právě nemožno. Tedy přímka spojující F s G nepadne mimo, tedy padne do A, do bodu dotyčného.",
    },
    "III.12": {
        1: "Nuže dva kruhy ABC, ADE dotýkejte se navzájem vně v bodě A, a za střed v ABC vzato buď F, v ADE pak G; pravím, že přímka spojující F, G půjde bodem dotyčným A.",
        2: "Nuže, není-li tak, nýbrž, možno-li, jdi jako FCDG, a veďme spojnice AF, AG. Ježto tedy bod F je středem kruhu ABC, FA = FC. Dále, ježto bod G je středem kruhu ADE, GA = GD. Dokázáno pak, že též FA = FC; tedy FA + AG = FC + DG; a tak celá FG (tj. FC + DG a ještě CD) je větší než FA + AG, ale též menší (I. XX.); což právě nemožno. Tedy přímka spojující F s G nebude procházeti mimo bod dotyčný A; tedy jím.",
    },
    "III.13": {
        1: "Nuže, možno-li, kruh ABCD dotýkej se kruhu EBFD ve více bodech než v jednom, totiž v D a B. A za střed kruhu ABCD vezměme G, kruhu EBFD H.",
        2: "Tedy spojnice GH padne do B a D (III. XI.). Padni jako BGHD. A ježto bod G je středem kruhu ABCD, BG = GD, tedy BG > HD, tedy BH o mnoho delší než HD. Dále, ježto bod H je středem kruhu EBFD, BH = HD; dokázáno však, že je dokonce o mnoho delší; což právě nemožno. Tedy kruh kruhu uvnitř se nedotýká ve více bodech než v jednom. Pravím ovšem, že ani vně.",
        3: "Nuže, možno-li, kruh ACK dotýkej se kruhu ABCD vně ve více bodech než v jednom, totiž v A, C, a vedena buď spojnice AC. Ježto tedy v kruzích ABCD, ACK vzaty jsou na obvodě obou dva nahodilé body (dotyčné) A, C, spojnice tedy těch bodů dovnitř obou padne (III. II.), avšak v ABCD padla dovnitř, v ACK pak vně; což právě nesrovnalost; tedy kruh kruhu se nedotýká vně ve více bodech než v jednom; dokázáno pak, že ani vnitř.",
    },
    "III.14": {
        1: "Kruhem buď ABCD a v něm stejnými tětivami buďtež AB, CD; pravím, že AB, CD jsou stejně vzdáleny od středu.",
        2: "Nuže vezměme střed kruhu, a buď jím E, z bodu E k AB, CD veďme kolmice EF, EG a spojnice AE, EC. Ježto tedy nějaká přímka středem vedená EF nějakou přímku mimostřednou AB protíná kolmo, též ji půlí (III. III.). Tedy AF = FB; tedy AB = 2 AF. Z téže příčiny ovšem též CD = 2 CG. A ježto AE = EC, také AE² = EC².",
        3: "Ale AE² = AF² + EF², neboť ∠F = R; a EC² = EG² + GC², neboť ∠G = R; tedy AF² + FE² = CG² + GE², z nichž AF² = CG², neboť AF = CG; zbývající tedy FE² = EG²; tedy EF = EG. Pravíme však, že přímky od středu stejně jsou vzdáleny, když kolmice ze středu k nim vedené jsou stejné; tedy AB, CD jsou od středu stejně vzdáleny.",
        4: "Ale buďte již přímky AB, CD od středu stejně vzdáleny, tj. buď EF = EG; pravím, že též AB = CD. Neboť po téže úpravě podobně dokážeme, že AB = 2 AF a CD = 2 CG, a ježto AE = CE, AE² = CE²; avšak AE² = EF² + FA² a CE² = EG² + GC². Tedy EF² + FA² = EG² + GC², z nichž EF² = EG², neboť EF = EG;",
        5: "zbývající tedy AF² = CG²; tedy AF = CG; a AB = 2 AF, CD pak = 2 CG; tedy AB = CD. Tedy v kruhu stejné přímky (tětivy) jsou — —.",
    },
    "III.15": {
        1: "Kruhem buď ABCD, průměrem jeho pak buď AD a středem E, a blíže průměru AD buď BC, dále od něho FG; pravím, že nejdelší jest AD, BC pak > FG.",
        2: "Nuže veďme ze středu E k BC, FG kolmice EH, EK. A ježto BC je středu blíže, FG pak od něho dále, tedy EK > EH. Buď EL = EH a na bod L k EK spuštěná kolmice LM prodloužena buď do N a vedeny spojnice ME, EN, FE, EG. A ježto EH = EL, též BC = MN (III. XIV.).",
        3: "Dále, ježto AE = EM, ED = EN, tedy AD = ME + EN. Avšak (ME + EN) > MN (a AD > MN), MN pak = BC, tedy AD > BC. A ježto dvě ME, EN rovnají se jednotlivě dvěma FE, EG, také ∠MEN > ∠FEG; tedy základna MN > FG (I. XXIV.). Avšak dokázáno, že MN = BC (a BC > FG). Tedy průměr AD nejdelší, BC pak > FG.",
    },
    "III.16": {
        0: "Kolmice na konci průměru kruhového zřízená padne vně kruhu, a v prostor mezi přímkou (kolmicí) a obvodem nevejde se přímka jiná, a úhel polokružní větší jest nad jakýkoliv ostrý úhel přímkový, zbývající však jest menší.",
        1: "Kruhem buď ABC kolem středu D a průměru AB; pravím, že kolmice v A na konci AB vedená padne vně kruhu.",
        2: "Nuže nebuď tak, nýbrž, možno-li, dopadej dovnitř jako CA, a vedena buď spojnice DC. Ježto DA = DC, též ∠DAC = ∠ACD. ∠DAC však je pravý, tedy též ∠ACD = R. V △ACD tedy ∠DAC + ∠ACD = 2 R, což právě nemožno. Tedy kolmice vedená z bodu A k BA nepadne dovnitř kruhu. Podobně ovšem dokážeme, že ani na obvod; tedy vně. Dopadej jako AE; pravím již, že v prostor mezi přímkou AE a obloukem CHA nevejde se přímka jiná. Nuže, možno-li, vložena buď jako FA, a veďme z bodu D k FA kolmici DG.",
        3: "A ježto ∠AGD = R, ∠DAG však jest menší, tedy AD > DG (I. XIX.). Avšak DA = DH, tedy DH > DG, kratší nad delší, což právě nemožno. Tedy v prostor mezi kolmicí (tečnou) a obvodem nevejde se přímka jiná. Pravím, že též úhel polokružní sevřený přímkou BA a obloukem CHA jest větší než jakýkoliv úhel ostrý přímkový, zbývající však sevřený obloukem CHA a přímkou AE jest menší než jakýkoliv úhel ostrý přímkový.",
        4: "Neboť jest-li nějaký úhel přímkový větší než sevřený přímkou BA a obloukem CHA, menší však než sevřený obloukem CHA a přímkou AE, vejde se v prostor mezi obloukem CHA a přímkou AE přímka, jež utvoří úhel větší než sevřený přímkou BA a obloukem CHA, sevřený totiž přímkami, menší však než sevřený obloukem CHA a přímkou AE. Nevejde se však; tedy nebude nad úhel sevřený přímkou AB a obloukem CHA většího úhlu přímkami sevřeného, ani zajisté menšího nad sevřený obloukem CHA a přímkou AE.",
        5: "Z toho jest ovšem patrno, že kolmice k průměru kruhovému na konci vedená dotýká se kruhu (a že přímka kruhu se dotýká pouze v jednom bodě, ježto právě dokázáno, že přímka ve dvou bodech s ním se stýkající dopadá dovnitř); což právě bylo dokázati.",
    },
    "III.17": {
        1: "Daným bodem buď A, daným kruhem BCD; má se tedy z bodu A vésti přímka kruhu BCD se dotýkající.",
        2: "Nuže vzato buď za střed kruhu E, veďme spojnici AE a ze středu E poloměrem EA narýsujme kruh AFG a z D k EA veďme kolmici DF a spojnice EF, AB; pravím, že z bodu A jest vedena tečná AB kruhu BCD. Neboť ježto E je střed kruhů BCD, AFG, tedy EA = EF, ED = EB;",
        3: "obě ovšem AE, EB stejné jsou s FE, ED, též úhel společný při E svírají; tedy základna DF = AB a △DEF = △EBA a zbývající úhly rovny úhlům zbývajícím; tedy ∠EDF = ∠EBA. Avšak ∠EDF = R, tedy též ∠EBA = R. A jest EB středová; kolmice však vedená na konec průměru kruhového dotýká se kruhu; tedy AB je tečná kruhu BCD.",
    },
    "III.18": {
        1: "Nuže kruhu ABC dotýkej se nějaká přímka DE v bodě C a za střed kruhu ABC vezměme F a veďme z F do C spojnici FC; pravím, že FC jest kolmicí k DE.",
        2: "Nuže není-li tak, veďme z F k DE kolmici FG. Ježto tedy ∠FGC je pravý, tedy ∠FCG jest ostrý; proti většímu pak úhlu leží delší strana, tedy FC > FG. FC však = FB, tedy FB > FG, kratší nad delší; což právě nemožno. Tedy FG není kolmicí k DE. Podobně ovšem dokážeme, že ani žádná jiná kromě FC; tedy FC jest kolmicí k DE.",
    },
    "III.19": {
        0: "Když se kruhu nějaká přímka dotýká a sestrojí se v bodě dotyčném k tečné kolmice, na kolmici bude střed kruhu.",
        1: "Nuže kruhu ABC dotýkej se nějaká přímka DE v bodě C, a v bodě C k DE buď vztyčena kolmice CA.",
        2: "pravím, že na AC je střed kruhu. Nuže nebuď tak, nýbrž, možno-li, buď jím F a buď vedena spojnice CF. Ježto kruhu ABC dotýká se nějaká přímka DE a ze středu k bodu dotyčnému jest vedena FC, tedy FC je kolmicí k DE (III. XVIII.), tedy ∠FCE = R. Jest pak též ∠ACE = R; tedy ∠FCE = ∠ACE, menší většímu, což právě nemožno. Tedy není bod F středem kruhu ABC. Podobně ovšem dokážeme, že ani žádný jiný leč na AC.",
        3: "Když se tedy kruhu nějaká přímka dotýká — —.",
    },
    "III.20": {
        0: "V kruhu jest úhel středový dvakrát větší než úhel obvodový, když ty úhly za základnu mají týž oblouk.",
        1: "Kruhem buď ABC a úhlem jeho středovým BEC, obvodovým pak BAC, a mějte za základnu týž oblouk BC; pravím, že ∠BEC = 2 ∠BAC.",
        2: "Nuže spojnice AE buď prodloužena do F. Ježto tedy EA = EB a ∠EAB = ∠EBA, tedy ∠EAB + ∠EBA = 2 ∠EAB. Úhel pak BEF = ∠EAB + ∠EBA, tedy též ∠BEF = 2 ∠EAB. Z téže příčiny ovšem též ∠FEC = 2 ∠EAC.",
        3: "Tedy celý ∠BEC = 2 ∠BAC. Tož dále budiž úhel odehnut a druhým úhlem buď BDC a spojnice DE buď prodloužena do G. Podobně ovšem dokážeme, že ∠GEC = 2 ∠EDC, z nichž ∠GEB = 2 ∠EDB; tedy zbývající ∠BEC = 2 ∠BDC.",
    },
    "III.21": {
        0: "Úhly v kruhu na téže úseči jsou si navzájem rovny.",
        1: "Kruhem buď ABCD, a na téže úseči BAED buďtež ∠BAD, ∠BED; pravím, že ∠BAD = ∠BED.",
        2: "Nuže vezměme střed kruhu ABCD, a buď jím F, a veďme spojnice BF, FD. A ježto ∠BFD je středový a ∠BAD obvodový a mají za základnu týž oblouk BCD, tedy ∠BFD = 2 ∠BAD. Z téže příčiny ovšem ∠BFD = 2 ∠BED (III. XX.); tedy ∠BAD = ∠BED.",
        3: "Tedy úhly v kruhu na téže úseči — —.",
    },
    "III.22": {
        1: "Kruhem buď ABCD a v něm čtyřúhelníkem buď ABCD; pravím, že protější úhly (součtem) rovnají se dvěma pravým.",
        2: "Veďme spojnice AC, BD. Ježto tedy v každém trojúhelníku tři úhly (vnitřní) rovnají se dvěma pravým (I. XXXII.), tedy v △ABC tři úhly CAB, ABC, BCA rovnají se dvěma pravým. Avšak ∠CAB = ∠BDC, neboť jsou na téže úseči BADC.",
        3: "∠ACB však = ∠ADB, neboť jsou na téže úseči ADCB; tedy celý ∠ADC = ∠BAC + ∠ACB. Společným přičtěme ∠ABC; tedy ∠ABC + ∠BAC + ∠ACB = ∠ABC + ∠ADC. Avšak ∠ABC + ∠BAC + ∠ACB = 2 R. Tedy též ∠ABC + ∠ADC = 2 R. Podobně ovšem dokážeme, že též ∠BAD + ∠DCB = 2 R.",
    },
    "III.24": {
        1: "Nuže buďte na stejných přímkách AB, CD podobné úseče kruhové AEB, CFD; pravím, že úseč AEB = CFD.",
        2: "Neboť položíme-li úseč AEB na CFD a připadne-li bod A na C a přímka AB na CD, bude se krýti též bod B s bodem D, ježto AB = CD; když pak AB pokryje CD, také úseč AEB bude krýti CFD. Neboť bude-li přímka AB krýti CD, úseč pak AEB nebude krýti CFD, buď padne dovnitř nebo ven nebo se uchýlí jako CGD a kruh bude protínati ve více bodech než ve dvou; což právě nemožno (III. X.). Tedy položíme-li přímku AB na CD, nebude možno, by se též úseč AEB nekryla s CFD; tedy se bude krýti a bude jí rovna.",
        3: "Tedy na stejných přímkách podobné úseče — —.",
    },
    "III.25": {
        0: "K dané úseči kruhové přirýsuj kruh, jehož jest úsečí.",
        2: "Nuže rozpolme AC v D a veďme z bodu D kolmici k AC, totiž DB, a spojnici AB; tedy ∠ABD >, = neb < ∠BAD. a) Buď nejprve větší, a sestrojen buď ku přímce BA a z bodu na ní A ∠BAE = ∠ABD a prodloužena buď DB do E a vedena spojnice EC. Ježto tedy ∠ABE = ∠BAE, tedy též přímka EB = EA (I. VI.). A ježto AD = DC, společná pak DE, patrně AD, DE stejné jsou jednotlivě s CD, DE a ∠ADE = ∠CDE, neboť jsou oba pravé;",
        3: "základna tedy EA = CE. Avšak dokázáno bylo, že AE = BE, tedy též BE = CE; tedy tři: AE, EB, EC jsou si navzájem rovny; tedy kruh ze středu E poloměrem AE neb EB neb EC rýsovaný půjde též body zbývajícími a bude přirýsován. Tedy k dané úseči kruhové přirýsován kruh. A patrno, že úseč ABC jest menší než polokruh, ježto střed E připadá mimo ni.",
        4: "b) Podobně též, bude-li ∠ABD = ∠BAD, stane-li se AD stejnou s BD nebo DC, tři: DA, DB, DC budou si navzájem rovny, a bude D středem kruhu doplněného a bude ABC patrně polokruhem. c) Pakli ∠ABD bude < ∠BAD a sestrojíme-li na přímce BA a v bodu na ní A úhel rovný úhlu ABD, připadne střed dovnitř úseče ABC na DB a bude patrně úseč ABC polokruhu větší.",
        5: "Tedy k dané úseči kruhové přirýsován jest kruh; což právě bylo vykonati.",
    },
    "III.26": {
        0: "Ve stejných kruzích stejné úhly stojí na stejných obloucích, ať jsou to středové ať obvodové.",
        1: "Buďte stejnými kruhy ABC, DEF, a v nich buďte stejnými úhly středovými BGC, EHF, obvodovými pak BAC, EDF; pravím, že oblouk BKC = ELF.",
        2: "Nuže veďme spojnice BC, EF. A ježto kruhy ABC, DEF jsou stejné, jsou též poloměry stejné; tedy BG, GC stejné s EH, HF a ∠BGC = ∠EHF, tedy třetí přímka BC = EF.",
        3: "A ježto ∠A = ∠D, tedy úseč BAC podobna úseči EDF, a jsou na stejných přímkách; podobné však úseče kruhové na stejných přímkách jsou si navzájem rovny (III. XXIV.); tedy úseč BAC = EDF. Jest pak i celý kruh ABC = DEF; tedy zbývající oblouk BKC = ELF.",
        4: "Tedy ve stejných kruzích stejné úhly — —.",
    },
    "III.27": {
        0: "Úhly ve stejných kruzích stojící na stejných obloucích jsou si navzájem rovny, ať jsou to středové ať obvodové.",
        1: "Nuže ve stejných kruzích ABC, DEF na stejných obloucích BC, EF stůjte při středech G, H středové úhly BGC, EHF a při obvodech BAC, EDF; pravím, že ∠BGC = ∠EHF a ∠BAC = ∠EDF.",
        2: "Neboť není-li ∠BGC = ∠EHF, jeden z nich je větší. Buď větším BGC, a sestrojen buď na přímku BG a z bodu na ní G ∠BGK = ∠EHF; stejné však úhly stojí na stejných obloucích, když jsou středové; tedy oblouk BK = EF. Avšak EF = BC, tedy též BK = BC, menší většímu; což právě nemožno. Tedy ∠BGC není neroven úhlu EHF; tedy roven.",
        3: "A ježto ∠A = ½∠BGC a ∠D = ½∠EHF, tedy též ∠A = ∠D.",
        4: "Tedy úhly ve stejných kruzích — —.",
    },
    "III.28": {
        1: "Stejnými kruhy buďtež ABC, DEF, a v těch kruzích stejnými tětivami buďtež AB, DE a odtínejtež oblouky větší ACB, DFE a menší AGB, DHE; pravím, že větší oblouk ACB = DFE a menší AGB = DHE.",
        2: "Nuže vezměme za středy kruhů K, L a veďme spojnice AK, KB, DL, LE. A ježto jsou kruhy stejné, stejné jsou též poloměry; obě tedy AK, KB = oběma DL, LE a třetí AB = DE; tedy ∠AKB = ∠DLE.",
        3: "Stejné pak úhly stojí na stejných obloucích, když jsou středové; tedy oblouk AGB = DHE. Jest pak též celý kruh ABC roven kruhu DEF, tedy též oblouk zbývající ACB = oblouku zbývajícímu DFE.",
    },
    "III.29": {
        0: "Ve stejných kruzích proti stejným obloukům leží stejné tětivy.",
        1: "Stejnými kruhy buďtež ABC, DEF a v nich odťaty buďte stejné oblouky BGC, EHF, a veďme spojnice BC, EF; pravím, že BC = EF.",
        2: "Nuže vezměme středy kruhův, a buďte jimi K, L, a veďme spojnice BK, KC, EL, LF. A poněvadž oblouk BGC = EHF, též ∠BKC = ∠ELF. A ježto kruhy ABC, DEF jsou stejné, stejné jsou též poloměry. Obě tedy BK, KC = EL, LF, též úhly svírají stejné. Tedy třetí strana BC = EF.",
        3: "Tedy ve stejných kruzích proti stejným obloukům — —.",
    },
    "III.30": {
        0: "Rozpol daný oblouk.",
        1: "Daným obloukem buď ADB; tož má se oblouk ADB rozpůliti.",
        2: "Veďme spojnici AB a rozpolme ji v C a z bodu C veďme ku přímce AB kolmici CD a spojnice AD, DB.",
        3: "A ježto AC = CB, společnou pak CD, obě patrně AC, CD = BC, CD, též ∠ACD = ∠BCD, neboť oba jsou pravé; tedy třetí AD = DB. Stejné však tětivy odtínají oblouky stejné, větší s větším, menší s menším; i jsou oba z obloukův menší než polokružnice;",
        4: "tedy oblouk AD = DB; což právě bylo vykonati.",
    },
    "III.31": {
        0: "Úhel v kruhu na polokruží (obvodový) jest pravý, ve větší úseči menší než pravý, v menší pak úseči větší než pravý; a mimo to úhel úseče větší jest pravého větší, úhel úseče menší jest pravého menší.",
        1: "Kruhem buď ABCD, průměrem jeho BC a středem E, a veďme spojnice BA, AC, AD, DC; pravím, že ∠BAC na polokruží jest pravý, v úseči pak ABC, polokruhu větší, jest ∠ABC < R, v úseči ADC, polokruhu menší, jest ∠ADC > R.",
        2: "Veďme spojnici AE a prodlužme BA do F. A ježto BE = EA, též ∠ABE = ∠BAE. Dále, ježto CE = EA, též ∠ACE = ∠CAE. Tedy celý ∠BAC = ∠ABC + ∠ACB. Také však ∠FAC, vně trojúhelníku ABC, rovná se ∠ABC + ∠ACB; tedy ∠BAC = ∠FAC, tedy jsou oba pravé; tedy (obvodový) ∠BAC v polokruhu BAC je pravý. A ježto v △ABC dva úhly (∠ABC + ∠BAC) < 2 R, úhel však ∠BAC = R, tedy ∠ABC < R a jest v úseči ABC, ve větší než polokruh.",
        3: "A ježto v kruhu je čtyřúhelník ABCD a protější úhly čtyřúhelníků v kruzích rovnají se dvěma pravým (III. XXII.) (tedy ∠ABC + ∠ADC = 2 R) a ∠ABC < R; tedy zbývající ∠ADC > R a jest v úseči ADC, v menší než polokruh. Pravím, že též úhel úseče větší, sevřený obloukem ABC a přímkou AC je větší než pravý, úhel pak menší úseče, sevřený obloukem ADC a přímkou AC",
        4: "jest menší než pravý. Také je to hned patrno. Ježto totiž úhel přímek BA, AC je pravý, tedy úhel sevřený obloukem ABC a přímkou AC jest větší než pravý. Dále, ježto úhel přímek AC, AF jest pravý, tedy úhel sevřený přímkou CA a obloukem ADC jest menší než pravý.",
    },
    "III.32": {
        0: "Když se bude kruhu dotýkati nějaká přímka (tečná) a sestrojí se z bodu dotyčného do kruhu nějaká přímka kruh sekoucí (tětiva neb sečná), úhly, které činí s tečnou, budou střídavě rovny úhlům (obvodovým) v úsečích kruhu.",
        1: "Nuže kruhu ABCD dotýkej se nějaká přímka EF v bodě B, a z bodu B veďme nějakou přímku BD do kruhu ABCD jej sekoucí; pravím, že úhly, jež tvoří BD s tečnou, budou střídavě rovny úhlům v úsečích kruhu, tj. že ∠FBD rovná se úhlu sestrojenému v úseči BAD, úhel pak EBD rovná se úhlu sestrojenému v úseči DCB.",
        2: "Nuže z B veďme k EF kolmici BA a vezměme na oblouku BD kterýkoli bod C a veďme spojnice AD, DC, CB. A ježto kruhu ABCD dotýká se nějaká přímka EF v B a z bodu dotyčného vedena jest kolmice BA, tedy na BA je střed kruhu ABCD.",
        3: "Tedy BA je průměr kruhu ABCD, tedy ∠ADB jsa v polokruží je pravý. Tedy ostatní ∠BAD + ∠ABD = R. Jest však také ∠ABF = R; tedy ∠ABF = ∠BAD + ∠ABD. Odečtěme společný ∠ABD, tedy zbývající ∠DBF = ∠BAD, střídavě v úseči kruhu. A ježto ABCD je čtyřúhelník v kruhu, protější úhly jeho rovnají se dvěma pravým (III. XXII.).",
        4: "Jsou pak též ∠DBF + ∠DBE = 2 R; tedy úhly ∠DBF + ∠DBE = ∠BAD + ∠BCD, z nichž ∠BAD, jak bylo dokázáno, roven úhlu DBF; tedy zbývající ∠DBE = ∠DCB, střídavě v kruhové úseči DCB.",
    },
    "III.33": {
        1: "Danou přímkou buď AB, daným pak úhlem přímkovým ∠C; tož má se narýsovati na dané přímce AB úseč kruhová obsahující úhel stejný s ∠C.",
        2: "Úhel C jest ovšem buď ostrý buď pravý buď tupý. a) Buď nejprve ostrý a buď jako v prvním vyobrazení sestrojen na přímce AB a z bodu A ∠BAD = C, tedy též BAD jest ostrý. Vedena buď k DA kolmice AE a buď AB v F rozpůlena a z bodu F k AB sestrojena kolmice FG a spojnice GB. A ježto AF = FB, společnou pak FG, obě patrně AF, FG rovnají se oběma BF, FG, a ∠AFG = ∠BFG, tedy třetí AG = BG. Tedy kruh sestrojený ze středu G poloměrem GA půjde též bodem B. Buď sestrojen a budiž to ABE a vedena spojnice EB. Ježto tedy na konci průměru AE v bodě A vedena kolmice k AE, tedy AD se kruhu dotýká; ježto tedy kruhu ABE dotýká se nějaká přímka AD a z bodu dotyčného A do kruhu ABE vedena nějaká přímka AB, tedy ∠DAB = ∠AEB, střídavě v úseči kruhové.",
        3: "Avšak ∠DAB = C, tedy též ∠C = ∠AEB. Tedy k dané přímce AB narýsována úseč kruhová AEB, obsahující ∠AEB rovný danému ∠C. b) Nuže buď již ∠C pravým, a buď opět úkolem na AB narýsovati úseč kruhovou obsahující úhel rovný pravému ∠C. Sestrojen buď ∠BAD = C, jak ukazuje vyobrazení druhé, a buď AB v F rozpůlena a ze středu F poloměrem FA nebo FB narýsován kruh AEB. Tedy přímka AD je tečná kruhu ABE, protože ∠A jest pravý, a ∠BAD rovná se úhlu v úseči AEB, neboť též on je pravý, jsa na polokruží. Ale též ∠BAD = C, tedy rovněž ∠AEB = C. Tedy sestrojena jest opět úseč kruhová na AB obsahující ∠AEB rovný úhlu C.",
        4: "c) Nuže buď již C tupým, a sestrojen buď jemu rovný na přímce AB z bodu A, totiž BAD, jak ukazuje vyobrazení třetí, a k AD veďme kolmici AE a rozpolme opět AB v F a k AB veďme kolmici FG a spojnici GB. A ježto opět AF = FB a společnou FG, patrně AF, FG = BF, FG a ∠AFG = ∠BFG; tedy třetí AG = BG; tedy kruh narýsovaný ze středu G poloměrem GA půjde i bodem B. Jdiž jako AEB. A ježto na konci průměru AE jest kolmice AD, jest tedy AD tečnou kruhu AEB. A z bodu dotyčného A vedena jest AB; tedy ∠BAD rovná se úhlu sestrojenému střídavě v úseči kruhové AHB. Avšak ∠BAD = C, tedy též úhel v úseči AHB = C.",
    },
    "III.34": {
        0: "Odetniž od kruhu daného úseč obsahující úhel úhlu danému přímkovému rovný.",
        1: "Daným kruhem buď ABC, daným úhlem přímkovým ∠D; tož má se od kruhu ABC odtíti úseč obsahující úhel úhlu danému přímkovému D rovný.",
        2: "Veďme bodem B k ABC tečnou EF a sestrojme na přímce FB v bodě na ní B ∠FBC = D.",
        3: "Ježto tedy kruhu ABC dotýká se nějaká přímka EF a z bodu dotyčného B vedena BC, tedy ∠FBC rovná se úhlu sestrojenému střídavě v úseči BAC, tj. ∠A. Avšak ∠FBC = D; tedy též úhel v úseči BAC rovná se úhlu D.",
        4: "Tedy od kruhu daného ABC odťata jest úseč BAC obsahující — —.",
    },
    "III.35": {
        1: "Nuže v kruhu ABCD protínejte se dvě přímky AC, BD navzájem v bodě E; pravím, že pravoúhelník sevřený úsečkami AE, EC rovná se pravoúhelníku sevřenému úsečkami DE, EB.",
        2: "Jdou-li ovšem AC, BD středem, tak aby E bylo středem kruhu ABCD; patrno, ježto AE = EC = DE = EB, že též pravoúhelník AE × EC = DE × EB. Nejdětež tedy AC, DB středem, a vezměme střed kruhu ABCD, a buď jím F, a z F ku přímkám AC, DB veďme kolmice FG, FH a spojnice FB, FC, FE.",
        3: "A ježto nějaká přímka GF středem jdoucí na nějaké přímce mimostředné AC stojí kolmo, též ji půlí; tedy AG = GC. Ježto tedy přímka AC rozdělena jest na díly stejné v G, na nestejné pak v E, tedy pravoúhelník AE × EC + EG² = GC² (II. V.); přičtěme společný GF²;",
        4: "tedy AE × EC + GE² + GF² = CG² + GF². Avšak EG² + GF² = FE² a CG² + GF² = FC²; tedy AE × EC + FE² = FC². FC však = FB; tedy AE × EC + EF² = FB². Z téže příčiny ovšem DE × EB + FE² = FB². Bylo však dokázáno, že také AE × EC + FE² = FB²; tedy AE × EC + FE² = DE × EB + FE². Odečteno buď společné FE²; tedy zbývající AE × EC = DE × EB.",
        5: "Když se tedy v kruhu dvě přímky navzájem protínají — —.",
    },
    "III.36": {
        0: "Když se vezme nějaký bod vně kruhu a budou z něho na kruh dopadati dvě přímky a jedna z nich bude kruh protínati, druhá pak se ho dotýkati, pravoúhelník sevřený celou sečnou a úsečkou vnější mezi bodem a obloukem vypuklým bude se rovnati čtverci z tečné.",
        1: "Nuže vezměme nějaký bod D vně kruhu ABC, a z D na kruh ABC dopadejte dvě přímky DCA, DB a DCA protínej kruh ABC, BD pak se ho dotýkej; pravím, že AD × DC = DB².",
        2: "DAC zajisté jde buď středem buď mimo. Jdiž nejprve středem, a buď F středem kruhu ABC, a veďme spojnici FB; tedy ∠FBD = R. A ježto přímka AC v F jest rozpůlena a druží se k ní CD, tedy AD × DC + FC² = FD² (II. VI.). FC pak = FB; tedy AD × DC + FB² = FD². Avšak FD² = FB² + BD²; tedy AD × DC + FB² = FB² + BD². Společný FB² odečtěme;",
        3: "zbývající tedy AD × DC rovná se čtverci z tečné DB. Avšak již nejdi DCA středem kruhu ABC, a vezměme za střed E a veďme z E k AC kolmici EF a spojnice EB, EC, ED; tedy ∠EBD jest pravý. A ježto přímka nějaká středová EF ku přímce nějaké mimostředné AC stojí kolmo, též ji půlí; tedy AF = FC. A ježto přímka AC jest rozpůlena v bodě F a druží se k ní CD, tedy AD × DC + FC² = FD².",
        4: "Společným buď FE²; tedy AD × DC + FC² + FE² = FD² + FE². Avšak CF² + FE² = EC², neboť ∠EFC = R; DF² + FE² však = ED²; tedy AD × DC + EC² = ED². Avšak EC = EB; tedy AD × DC + EB² = ED². ED² však = EB² + BD², neboť ∠EBD = R; tedy AD × DC + EB² = EB² + BD². Odečtěme společný EB²; zbývající tedy AD × DC = DB².",
    },
    "III.37": {
        0: "Když se vezme nějaký bod vně kruhu a budou z něho na kruh dopadati dvě přímky a jedna z nich bude kruh protínati, druhá pak ho dosahovati a pravoúhelník sevřený celou sečnou a úsečkou vnější mezi bodem a obloukem vypuklým bude se rovnati čtverci přímky dosahující, přímka dosahující bude se kruhu dotýkati.",
        1: "Nuže vezměme nějaký bod D vně kruhu ABC a z D na kruh ABC dopadejte dvě přímky DCA, DB a DCA protínej kruh, DB pak ho dosahuj a buď pravoúhelník AD × DC = DB²; pravím, že DB dotýká se kruhu ABC.",
        2: "Nuže veďme k ABC tečnu DE a vezměme střed kruhu ABC, a buď jím F a veďme spojnice FE, FB, FD. Tedy ∠FED = R. A ježto DE je tečná kruhu ABC, DCA pak sečná, tedy AD × DC = DE² (III. XXXVI.). A byl také AD × DC = DB², tedy DE² = DB², tedy DE = DB.",
        3: "Také však FE = FB; tož DE, EF = DB, BF; a základna jejich společná FD; tedy ∠DEF = ∠DBF. Avšak ∠DEF = R; tedy též ∠DBF = R. I jest FB, prodloužena jsouc, průměrem; přímka však na konci průměru kruhového kolmo vedená dotýká se kruhu; tedy DB je tečná kruhu ABC.",
        4: "Podobný ovšem bude důkaz, když bude střed náhodou na AC. Když se tedy vezme nějaký bod vně kruhu — —.",
    },
}


def main():
    d = json.loads(BOOK3_PATH.read_text(encoding="utf-8"))
    n_cs = 0
    for p in d["propositions"]:
        fmap = BOOK3_FIXES.get(p["id"], {})
        for s in p["segments"]:
            if s["step"] in fmap:
                s["cs"] = fmap[s["step"]]
                n_cs += 1
    BOOK3_PATH.write_text(json.dumps(d, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Updated {BOOK3_PATH.name}: {n_cs} Servít segments fixed across {len(BOOK3_FIXES)} propositions.")


if __name__ == "__main__":
    main()
