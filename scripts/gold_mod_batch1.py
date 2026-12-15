# Gold modern Czech translations for Book I, Propositions I.11 - I.23
# Authored directly against Perseus EN/GRC + Servít 1907, preserving exact geometric letters,
# distinguishing přímka / polopřímka / úsečka / strana / základna / kružnice, and avoiding archaisms & calques.

GOLD_11_23 = {
    "I.11": [
        "Na dané přímce vztyčme z daného bodu na ní ležícího kolmici.",
        "Nechť je AB daná přímka a C daný bod na ní ležící.",
        "Z bodu C na přímce AB máme tedy vztyčit kolmici. Zvolme na polopřímce AC libovolný bod D, na opačné straně od C oddělme úsečku CE rovnou úsečce CD (podle I.3), na úsečce DE sestrojme rovnostranný trojúhelník FDE (podle I.1) a veďme úsečku FC; tvrdím, že přímka FC je kolmicí vztyčenou k dané přímce AB z bodu C. Protože DC = CE a strana CF je společná, rovnají se strany DC, CF po řadě stranám EC, CF a základna DF se rovná základně FE; tedy podle I.8 platí ∠DCF = ∠ECF, a jde o vedlejší úhly. Když pak přímka postavená na přímku tvoří dva sobě rovné vedlejší úhly, je každý z nich pravý (Def. 10); oba úhly ∠DCF a ∠FCE jsou tedy pravé.",
        "K dané přímce AB byla tedy z daného bodu C na ní ležícího vztyčena kolmice CF; což bylo třeba sestrojit (Q.E.F.)."
    ],
    "I.12": [
        "K dané neomezené přímce spusťme kolmici z daného bodu ležícího mimo ni.",
        "Nechť je AB daná neomezená přímka a C daný bod mimo ni; z bodu C máme tedy k přímce AB spustit kolmici.",
        "Zvolme na opačné straně přímky AB libovolný bod D a se středem C a poloměrem CD opišme kružnici EFG (3. postulát), která protne přímku AB v bodech E, G. Úsečku EG rozpůlme v bodě H (podle I.10) a spojme úsečkami CG, CH a CE. Tvrdím, že úsečka CH je kolmice spuštěná z bodu C na přímku AB. Protože GH = HE a strana HC je společná, rovnají se strany GH, HC po řadě stranám EH, HC a základna CG se rovná základně CE (poloměry téže kružnice); podle I.8 je tedy ∠CHG = ∠EHC, a jde o vedlejší úhly. Protože jsou tyto vedlejší úhly stejné, je každý z nich pravý a přímka CH je kolmicí k přímce AB (Def. 10).",
        "Z daného bodu C mimo danou neomezenou přímku AB byla tedy k této přímce spuštěna kolmice CH; což bylo třeba sestrojit (Q.E.F.)."
    ],
    "I.13": [
        "Stojí-li přímka na jiné přímce a tvoří s ní úhly, vytvoří buď dva pravé úhly, nebo dva úhly, jejichž součet se rovná dvěma pravým úhlům.",
        "Nechť polopřímka AB stojí na přímce CD a tvoří s ní vedlejší úhly ∠CBA a ∠ABD.",
        "Tvrdím, že úhly ∠CBA a ∠ABD jsou buď oba pravé, nebo je jejich součet roven dvěma pravým úhlům. Pokud platí ∠CBA = ∠ABD, jsou oba pravé (Def. 10). Pokud si rovny nejsou, vztyčme z bodu B k přímce CD kolmici BE (podle I.11); úhly ∠CBE a ∠EBD jsou tedy dva pravé úhly. Protože ∠CBE = ∠CBA + ∠ABE, přičtěme k oběma stranám ∠EBD; dostaneme ∠CBE + ∠EBD = ∠CBA + ∠ABE + ∠EBD (Zásada 2). Dále, protože ∠DBA = ∠DBE + ∠EBA, přičtěme k oběma stranám ∠ABC; dostaneme ∠DBA + ∠ABC = ∠DBE + ∠EBA + ∠ABC. Protože se součty ∠CBE + ∠EBD i ∠DBA + ∠ABC rovnají týmž třem úhlům, rovnají se i sobě navzájem (Zásada 1): ∠CBE + ∠EBD = ∠DBA + ∠ABC. Jelikož však ∠CBE a ∠EBD jsou dva pravé úhly, rovná se součet ∠DBA + ∠ABC dvěma pravým úhlům.",
        "Stojí-li tedy přímka na jiné přímce, tvoří buď dva pravé úhly, nebo úhly rovné dvěma pravým úhlům (Q.E.D.)."
    ],
    "I.14": [
        "Vycházejí-li z téhož bodu na přímce na opačné strany dvě polopřímky tak, že součet vedlejších úhlů je roven dvěma pravým úhlům, tvoří tyto dvě polopřímky jednu přímku.",
        "Nechť z bodu B na přímce AB vycházejí na opačné strany polopřímky BC a BD tak, že součet vedlejších úhlů ∠ABC + ∠ABD se rovná dvěma pravým úhlům.",
        "Tvrdím, že polopřímka BD leží v přímce s polopřímkou CB. Kdyby tomu tak nebylo, nechť v přímce s CB leží jiná polopřímka BE. Protože pak polopřímka AB stojí na přímce CBE, rovná se součet ∠ABC + ∠ABE dvěma pravým úhlům (podle I.13). Podle předpokladu se však dvěma pravým úhlům rovná i ∠ABC + ∠ABD, a tedy ∠CBA + ∠ABE = ∠CBA + ∠ABD. Odečteme-li společný úhel ∠CBA, dostaneme ∠ABE = ∠ABD — menší úhel by byl roven většímu, což je nemožné. Polopřímka BE tedy neleží v přímce s CB a stejně se ukáže, že ani žádná jiná kromě BD. Polopřímky CB a BD tedy tvoří jednu přímku.",
        "Vycházejí-li tedy z bodu na přímce na opačné strany dvě polopřímky tvořící vedlejší úhly rovné dvěma pravým, leží spolu v jedné přímce (Q.E.D.)."
    ],
    "I.15": [
        "Protínají-li se dvě přímky, jsou vrcholové úhly navzájem rovny.",
        "Nechť se dvě přímky AB a CD protínají v bodě E.",
        "Tvrdím, že ∠AEC = ∠DEB a ∠CEB = ∠AED. Protože polopřímka AE stojí na přímce CD a tvoří vedlejší úhly ∠CEA a ∠AED, rovná se jejich součet dvěma pravým úhlům (podle I.13). Stejně tak polopřímka DE stojí na přímce AB, takže součet ∠AED + ∠DEB se rovněž rovná dvěma pravým úhlům. Platí tedy ∠CEA + ∠AED = ∠AED + ∠DEB. Odečteme-li od obou stran společný úhel ∠AED, dostaneme ∠CEA = ∠BED. Obdobně se dokáže i rovnost ∠CEB = ∠DEA.",
        "Protínají-li se tedy dvě přímky, jsou vrcholové úhly rovny (Q.E.D.). [Dodatek: součet všech úhlů kolem průsečíku se rovná čtyřem pravým úhlům.]"
    ],
    "I.16": [
        "V každém trojúhelníku je vnější úhel při prodloužení jedné strany větší než každý z obou protilehlých vnitřních úhlů.",
        "Nechť je dán trojúhelník △ABC a nechť je jeho strana BC prodloužena do bodu D.",
        "Tvrdím, že vnější úhel ∠ACD je větší než každý z protilehlých vnitřních úhlů ∠CBA a ∠BAC. Rozpůlme stranu AC v bodě E (podle I.10), spojme B s E a prodlužme spojnici BE do bodu F tak, aby EF = BE (podle I.3); spojme F s C a prodlužme stranu AC do bodu G. Protože AE = EC, BE = EF a vrcholové úhly ∠AEB a ∠FEC jsou si rovny (podle I.15), jsou trojúhelníky △ABE a △CFE shodné (podle I.4), a proto platí ∠BAE = ∠ECF. Úhel ∠ECD (= ∠ACD) je však větší než jeho část ∠ECF, a tedy ∠ACD > ∠BAE. Obdobně, rozpůlíme-li stranu BC, dokážeme, že vnější úhel ∠BCG — který se jako vrcholový rovná ∠ACD — je větší než ∠ABC.",
        "V každém trojúhelníku je tedy vnější úhel větší než každý z obou protilehlých vnitřních úhlů (Q.E.D.)."
    ],
    "I.17": [
        "V každém trojúhelníku je součet kterýchkoli dvou vnitřních úhlů menší než dva pravé úhly.",
        "Nechť je dán trojúhelník △ABC; tvrdím, že součet kterýchkoli dvou jeho vnitřních úhlů je menší než dva pravé úhly.",
        "Prodlužme stranu BC do bodu D. Protože ∠ACD je vnější úhel trojúhelníku △ABC, je podle I.16 větší než protilehlý vnitřní úhel ∠ABC. Přičtěme k oběma úhlům vnitřní úhel ∠ACB; dostaneme ∠ACD + ∠ACB > ∠ABC + ∠BCA. Součet vedlejších úhlů ∠ACD + ∠ACB se však podle I.13 rovná dvěma pravým úhlům, a proto je součet ∠ABC + ∠BCA menší než dva pravé úhly. Obdobně se totéž dokáže pro dvojice ∠BAC + ∠ACB a ∠CAB + ∠ABC.",
        "V každém trojúhelníku je tedy součet kterýchkoli dvou úhlů menší než dva pravé úhly (Q.E.D.)."
    ],
    "I.18": [
        "V každém trojúhelníku leží proti delší straně větší úhel.",
        "Nechť je dán trojúhelník △ABC, v němž je strana AC delší než strana AB.",
        "Tvrdím, že i úhel ∠ABC je větší než úhel ∠BCA. Protože AC > AB, oddělme od strany AC úsečku AD rovnou straně AB (podle I.3) a spojme body B a D. Vnější úhel ∠ADB trojúhelníku △BCD je podle I.16 větší než protilehlý vnitřní úhel ∠DCB (= ∠ACB). V rovnoramenném trojúhelníku △ABD však podle I.5 platí ∠ADB = ∠ABD, takže ∠ABD > ∠ACB. Protože ∠ABD je jen částí celého úhlu ∠ABC, je úhel ∠ABC tím spíše větší než ∠ACB.",
        "V každém trojúhelníku tedy leží proti delší straně větší úhel (Q.E.D.)."
    ],
    "I.19": [
        "V každém trojúhelníku leží proti většímu úhlu delší strana.",
        "Nechť je dán trojúhelník △ABC, v němž platí ∠ABC > ∠BCA.",
        "Tvrdím, že také strana AC je delší než strana AB. Kdyby tomu tak nebylo, muselo by platit buď AC = AB, nebo AC < AB. Kdyby platilo AC = AB, pak by podle I.5 muselo být ∠ABC = ∠ACB, což odporuje předpokladu. Kdyby platilo AC < AB, pak by podle I.18 muselo být ∠ABC < ∠ACB, což rovněž odporuje předpokladu. Protože tedy AC není ani rovno AB ani menší než AB, musí být AC > AB.",
        "V každém trojúhelníku tedy leží proti většímu úhlu delší strana (Q.E.D.)."
    ],
    "I.20": [
        "V každém trojúhelníku je součet délek kterýchkoli dvou stran větší než délka třetí strany (trojúhelníková nerovnost).",
        "Nechť je dán trojúhelník △ABC; tvrdím, že součet kterýchkoli dvou jeho stran je větší než třetí strana: BA + AC > BC, AB + BC > AC a BC + CA > AB.",
        "Prodlužme stranu BA za vrchol A do bodu D tak, aby AD = AC, a spojme body D a C. Protože DA = AC, platí v rovnoramenném trojúhelníku △ADC podle I.5, že ∠ADC = ∠ACD; celý úhel ∠BCD je tedy větší než ∠ADC (= ∠BDC). V trojúhelníku △BCD leží podle I.19 proti většímu úhlu delší strana, a proto DB > BC. Protože však DB = BA + AD = BA + AC, platí BA + AC > BC. Obdobně se dokáže AB + BC > CA i BC + CA > AB.",
        "V každém trojúhelníku je tedy součet kterýchkoli dvou stran větší než strana třetí (Q.E.D.)."
    ],
    "I.21": [
        "Sestrojíme-li uvnitř trojúhelníku z krajních bodů jedné strany dvě úsečky sbíhající se ve vnitřním bodě, je součet jejich délek menší než součet zbývajících dvou stran trojúhelníku, avšak svírají větší úhel.",
        "Nechť jsou na straně BC trojúhelníku △ABC z jejích krajních bodů B a C sestrojeny uvnitř trojúhelníku úsečky BD a DC.",
        "Tvrdím, že BD + DC < BA + AC, ale ∠BDC > ∠BAC. Prodlužme úsečku BD až k protnutí strany AC v bodě E. V trojúhelníku △ABE platí podle I.20 nerovnost AB + AE > BE; přičtením EC dostaneme BA + AC > BE + EC. V trojúhelníku △CED dále platí CE + ED > CD; přičtením DB dostaneme CE + EB > CD + DB. Z obou nerovností plyne BA + AC > BD + DC. Pro úhly platí podle I.16 v trojúhelníku △CDE, že vnější úhel ∠BDC > ∠CED, a v trojúhelníku △ABE, že vnější úhel ∠CEB > ∠BAC; dohromady tedy ∠BDC > ∠BAC.",
        "Úsečky sestrojené uvnitř trojúhelníku od krajních bodů jedné strany mají tedy menší součet délek než zbývající dvě strany, ale svírají větší úhel (Q.E.D.)."
    ],
    "I.22": [
        "Ze tří úseček rovných třem daným úsečkám sestrojme trojúhelník; přitom je nutné, aby součet délek kterýchkoli dvou daných úseček byl větší než délka třetí úsečky.",
        "Nechť jsou dány tři úsečky A, B a C takové, že A + B > C, A + C > B a B + C > A; máme sestrojit trojúhelník ze stran rovných A, B a C.",
        "Zvolme polopřímku DE s počátkem v D a nanesme na ni za sebou úsečky DF = A, FG = B a GH = C (podle I.3). Se středem F a poloměrem FD opišme kružnici DKL, se středem G a poloměrem GH opišme kružnici KLH a jejich průsečík K spojme úsečkami KF a KG. Tvrdím, že trojúhelník △KFG má strany rovny A, B a C. Protože bod F je středem kružnice DKL, platí FK = FD = A. Protože bod G je středem kružnice KLH, platí GK = GH = C. Strana FG se rovná B; všechny tři strany KF, FG, GK se tedy rovnají daným úsečkám A, B, C.",
        "Z úseček KF, FG, GK rovných daným úsečkám A, B, C byl tedy sestrojen trojúhelník △KFG; což bylo třeba sestrojit (Q.E.F.)."
    ],
    "I.23": [
        "Na dané přímce a v daném bodě na ní sestrojme úhel rovný danému úhlu.",
        "Nechť je dána přímka AB, na ní bod A a daný úhel ∠DCE.",
        "Na přímce AB v bodě A máme tedy sestrojit úhel rovný úhlu ∠DCE. Na ramenech CD a CE zvolme libovolné body D a E, spojme je úsečkou DE a na polopřímce AB z bodu A sestrojme podle I.22 trojúhelník △AFG ze tří úseček rovných CD, DE a CE tak, aby AF = CD, AG = CE a FG = DE. Protože se pak strany FA, AG po řadě rovnají stranám DC, CE a základna FG se rovná základně DE, platí podle I.8 (věta sss), že ∠FAG = ∠DCE.",
        "Na dané přímce AB v daném bodě A byl tedy sestrojen úhel ∠FAG rovný danému úhlu ∠DCE; což bylo třeba sestrojit (Q.E.F.)."
    ]
}
