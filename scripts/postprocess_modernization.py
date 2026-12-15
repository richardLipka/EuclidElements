"""
Applies audited corrections to Gemma `cs_mod` outputs in data/book1_prop1_10_aligned.json,
cleans formatting/notes, and deduplicates repeated footnotes.
All corrections are documented in docs/audit_modernizace_I_X.md.
"""
import json
import re

with open("data/book1_prop1_10_aligned.json", "r", encoding="utf-8") as f:
    data = json.load(f)

AUDITED_FIXES = {
    ("I.1", 2): ("Na úsečce AB máme tedy sestrojit rovnostranný trojúhelník.", None),
    ("I.1", 3): ("Se středem A a poloměrem AB sestrojme kružnici BCD,", None),
    ("I.1", 4): ("a opět se středem B a poloměrem BA sestrojme kružnici ACE,", None),
    ("I.1", 5): ("a z bodu C, v němž se obě kružnice protínají, veďme k bodům A a B úsečky CA a CB.", None),
    ("I.1", 8): ("Již bylo dokázáno, že i CA = AB; tedy obě úsečky CA i CB se rovnají AB. Veličiny rovné téže veličině jsou si rovny i navzájem (Zásada 1); proto je také CA = CB. Všechny tři úsečky CA, AB a BC jsou si tedy rovny.", None),

    ("I.2", 0): ("Z daného bodu sestrojme úsečku rovnou dané úsečce.", None),
    ("I.2", 1): ("Nechť je dán bod A a úsečka BC; z bodu A máme tedy sestrojit úsečku rovnou dané úsečce BC.", None),
    ("I.2", 2): ("Spojme bod A s bodem B úsečkou AB a sestrojme na ní rovnostranný trojúhelník DAB (podle I.1).", "Konstrukce využívá větu I.1 k sestrojení rovnostranného trojúhelníku DAB."),
    ("I.2", 3): ("Prodlužme úsečky DA a DB v polopřímky AE a BF.", None),
    ("I.2", 4): ("Se středem B a poloměrem BC sestrojme kružnici CGH a se středem D a poloměrem DG sestrojme kružnici GKL.", None),
    ("I.2", 5): ("Protože bod B je středem kružnice CGH, platí BC = BG. Protože bod D je středem kružnice GKL, platí DL = DG, přičemž DA = DB; zbývající úsečka AL se tedy rovná zbývající úsečce BG (Zásada 3). Již bylo dokázáno, že i BC = BG. Protože veličiny rovné téže veličině jsou si rovny i navzájem (Zásada 1), platí AL = BC.", "Zásada 3 (odečítání rovných veličin) a Zásada 1 (tranzitivita rovnosti)."),

    ("I.3", 2): ("V bodě A sestrojme úsečku AD rovnou úsečce C (podle I.2) a se středem A a poloměrem AD opišme kružnici DEF.", "Konstrukce používá větu I.2 a 3. postulát (kružnice ze středu a poloměru)."),

    ("I.4", 0): ("Mají-li dva trojúhelníky dvě strany po řadě rovné dvěma stranám druhého trojúhelníku a úhly těmito stranami sevřené stejné, pak se rovnají i jejich základny, oba trojúhelníky jsou shodné a ostatní úhly proti rovným stranám jsou si po řadě rovny.", None),
    ("I.4", 1): ("Nechť jsou △ABC a △DEF dva trojúhelníky, které mají strany AB, AC po řadě rovné stranám DE, DF (AB = DE, AC = DF) a úhel ∠BAC = ∠EDF.", None),
    ("I.4", 2): ("Tvrdím, že i základna BC se rovná základně EF, trojúhelník △ABC je shodný s trojúhelníkem △DEF a ostatní úhly ležící proti rovným stranám jsou si po řadě rovny: ∠ABC = ∠DEF a ∠ACB = ∠DFE.", None),
    ("I.4", 3): ("Přiložíme-li totiž △ABC na △DEF tak, že bod A položíme na bod D a stranu AB na stranu DE, splyne také bod B s bodem E, protože AB = DE.", None),
    ("I.4", 4): ("Když strana AB splyne se stranou DE, splyne také strana AC se stranou DF, protože ∠BAC = ∠EDF; a tedy i bod C splyne s bodem F, protože AC = DF.", None),
    ("I.4", 5): ("Bod B však již splynul s bodem E, a proto i základna BC splyne se základnou EF. Kdyby totiž body B, C splynuly s E, F, ale základna BC by nesplynula s EF, uzavíraly by dvě přímky plochu, což je nemožné. Základna BC tedy splyne s EF a rovná se jí.", None),
    ("I.4", 6): ("Tím celý trojúhelník △ABC splyne s celým trojúhelníkem △DEF a je mu shodný; rovněž ostatní úhly splynou s ostatními úhly a rovnají se jim: ∠ABC = ∠DEF a ∠ACB = ∠DFE.", None),
    ("I.4", 7): ("Mají-li tedy dva trojúhelníky dvě strany po řadě rovné a úhel jimi sevřený stejný, jsou shodné (Q.E.D.).", None),

    ("I.5", 1): ("Nechť je △ABC rovnoramenný trojúhelník s rameny AB = AC, a nechť jsou strany AB a AC prodlouženy v polopřímky BD a CE; tvrdím, že ∠ABC = ∠ACB a ∠CBD = ∠BCE.", "V moderní geometrii rozlišujeme úsečky (ramena AB, AC) a polopřímky (jejich prodloužení BD, CE)."),
    ("I.5", 2): ("Zvolme libovolný bod F na polopřímce BD, z delší úsečky AE oddělme úsečku AG rovnou kratší úsečce AF (podle I.3) a veďme úsečky FC a GB.", None),
    ("I.5", 4): ("Protože celá úsečka AF se rovná celé úsečce AG a AB = AC, rovná se zbývající úsečka BF zbývající úsečce CG. Již bylo dokázáno, že i FC = GB; tedy strany BF, FC se po řadě rovnají stranám CG, GB. Rovněž ∠BFC = ∠CGB a základna BC je společná; tedy △BFC je shodný s △CGB a ostatní úhly proti rovným stranám jsou si po řadě rovny: ∠FBC = ∠GCB a ∠BCF = ∠CBG.", None),

    ("I.6", 3): ("Protože DB = AC a strana BC je společná, rovnají se strany DB, BC po řadě stranám AC, CB a ∠DBC = ∠ACB; tedy základna DC = AB a trojúhelník △DBC se rovná (obsahem) trojúhelníku △ACB, menší většímu, což je spor. Strana AB tedy nemůže být různá od strany AC, a proto AB = AC.", None),

    ("I.7", 0): ("Na téže úsečce nelze na téže straně ze dvou různých vrcholů sestrojit dvě jiné úsečky po řadě rovné dvěma původním úsečkám tak, aby měly stejné krajní body.", None),
    ("I.7", 1): ("Kdyby to totiž bylo možné, nechť jsou na úsečce AB sestrojeny úsečky AC, CB sbíhající se v bodě C a na téže straně AB z jiného bodu D další dvě úsečky AD, DB po řadě rovné původním tak, že CA = DA (se společným krajním bodem A) a CB = DB (se společným krajním bodem B); spojme body C a D úsečkou CD.", None),
    ("I.7", 2): ("Protože AC = AD, platí podle I.5 také ∠ACD = ∠ADC; z toho plyne ∠ADC > ∠DCB, a tedy tím spíše ∠CDB > ∠DCB.", None),
    ("I.7", 4): ("Na téže úsečce tedy nelze na téže straně ze dvou různých bodů sestrojit dvě jiné úsečky po řadě rovné původním se stejnými krajními body (Q.E.D.).", None),

    ("I.8", 2): ("Přiložíme-li totiž trojúhelník △ABC na trojúhelník △DEF tak, že bod B položíme na bod E a základnu BC na základnu EF, splyne také bod C s bodem F, protože BC = EF.", None),
    ("I.8", 3): ("Když základna BC splyne se základnou EF, splynou také strany BA, CA se stranami ED, DF. Kdyby totiž základna BC splynula s EF, ale strany BA, AC by se odchýlily jako úsečky EG, GF, byly by na téže úsečce EF na téže straně ze dvou různých vrcholů sestrojeny dvě jiné úsečky po řadě rovné původním se stejnými krajními body — což je podle věty I.7 nemožné.", None),
    ("I.8", 4): ("Položí-li se tedy základna BC na základnu EF, musí strany BA, AC splynout se stranami ED, DF; tím také úhel ∠BAC splyne s úhlem ∠EDF a rovná se mu.", None),

    ("I.9", 0): ("Rozpůlme daný úhel.", None),
    ("I.9", 1): ("Nechť je dán úhel ∠BAC; máme jej tedy rozpůlit.", None),
    ("I.9", 3): ("Spojme body D a E úsečkou DE, na ní sestrojme rovnostranný trojúhelník DEF (podle I.1) a veďme úsečku AF; tvrdím, že úhel ∠BAC je polopřímkou AF rozpůlen.", None),
    ("I.9", 5): ("Daný úhel ∠BAC je tedy polopřímkou AF rozpůlen; což bylo třeba sestrojit.", None),

    ("I.10", 0): ("Rozpůlme danou úsečku.", None),
    ("I.10", 1): ("Nechť je dána úsečka AB; máme tedy úsečku AB rozpůlit.", None),
    ("I.10", 2): ("Sestrojme na úsečce AB rovnostranný trojúhelník ABC (podle I.1) a rozpůlme úhel ∠ACB polopřímkou CD (podle I.9); tvrdím, že úsečka AB je v bodě D rozpůlena.", "Konstrukce skládá věty I.1 (rovnostranný trojúhelník) a I.9 (osa úhlu)."),
    ("I.10", 4): ("Daná úsečka AB je tedy v bodě D rozpůlena; což bylo třeba sestrojit.", None),
}

for prop in data["propositions"]:
    pid = prop["id"]
    for idx, seg in enumerate(prop["segments"]):
        if (pid, idx) in AUDITED_FIXES:
            new_mod, new_note = AUDITED_FIXES[(pid, idx)]
            seg["cs_mod"] = new_mod
            if new_note is not None:
                seg["cs_mod_note"] = new_note
            elif "cs_mod_note" in seg:
                del seg["cs_mod_note"]
        # Clean stray markup in any remaining notes
        if "cs_mod_note" in seg:
            n = re.sub(r"<[^>]+>", "", seg["cs_mod_note"]).strip()
            if not n or n.lower() in ("prázdné", "žádná", "-"):
                del seg["cs_mod_note"]
            else:
                seg["cs_mod_note"] = n

with open("data/book1_prop1_10_aligned.json", "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

print(f"Applied {len(AUDITED_FIXES)} audited corrections to data/book1_prop1_10_aligned.json.")
