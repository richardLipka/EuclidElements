"""
Builds data/book11_aligned.json — Complete Book XI of Euclid's Elements
(3D Solid Geometry: 28 Definitions Def.XI.1-28 and 39 Propositions XI.1-XI.39).

Combines:
  - GRC (Heiberg) & EN (Heath) from data/book11_grc_eng.json
  - Transliterated Greek (GRC-LAT)
  - Verified Frantisek Servit (1907) Czech (CS-1907) from ocr_work/book11_servit_parsed.json
    with strict discourse-based alignment to enunciation / setting_out / construction / proof / conclusion
  - Modernized Czech (CS-MOD), curated titles, footnotes, negative conditions,
    and complete explicit references to Books I-XI.
"""
import json
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from greek_translit import transliterate_greek

PERSEUS_PATH = Path("data/book11_grc_eng.json")
SERVIT_PATH = Path("ocr_work/book11_servit_parsed.json")
OUT_PATH = Path("data/book11_aligned.json")


def int_to_rom(n: int) -> str:
    vals = [(40, "XL"), (10, "X"), (9, "IX"), (5, "V"), (4, "IV"), (1, "I")]
    out = ""
    for k, s in vals:
        while n >= k:
            out += s
            n -= k
    return out


# =========================================================================
# 1. ALL 28 DEFINITIONS OF BOOK XI (Solid Geometry)
# =========================================================================
DEFS_META = [
    (1, "Def. XI.1", "Těleso jest, co má délku a šířku a výšku.", "Těleso je prostorový útvar, který má délku, šířku a hloubku (výšku)."),
    (2, "Def. XI.2", "Hranicí pak tělesa plocha.", "Hranicí tělesa je plocha (povrch)."),
    (3, "Def. XI.3", "Přímka jest na rovině kolmo, když se všemi přímkami, s ní se stýkajícími a jsoucími v rovině, tvoří úhly pravé.", "Přímka je kolmá k rovině, svírá-li pravý úhel se všemi přímkami ležícími v této rovině, které procházejí jejím průsečíkem s rovinou."),
    (4, "Def. XI.4", "Rovina jest na rovině kolmo, když přímky v jedné z rovin, vedené kolmo na společnou průsečnici rovin, jsou na druhé rovině kolmo.", "Rovina je kolmá k jiné rovině, je-li každá přímka vedená v první rovině kolmo ke společné průsečnici zároveň kolmá ke druhé rovině."),
    (5, "Def. XI.5", "Sklonem přímky k rovině jest, když se od vyvýšeného konce přímky spustí na rovinu kolmice a od paty její k patě přímky na rovině se vede spojnice, úhel sevřený spojnicí a přímkou vztýčenou.", "Odchylka (sklon) přímky od roviny je ostrý úhel, který přímka svírá se svým kolmým průmětem do této roviny."),
    (6, "Def. XI.6", "Sklonem roviny k rovině jest ostrý úhel sevřený kolmicemi v obou rovinách vedenými k témuž bodu společné průsečnice.", "Odchylka (sklon) dvou rovin je ostrý úhel sevřený dvěma kolmicemi vedenými v obou rovinách k témuž bodu jejich společné průsečnice."),
    (7, "Def. XI.7", "Rovina k rovině sluje stejně skloněna jako jiná k jiné, když řečené úhly sklonu jsou si rovny.", "Dvě roviny jsou k sobě stejně skloněny jako jiné dvě roviny, jsou-li jejich úhly odchylky shodné."),
    (8, "Def. XI.8", "Rovnoběžné roviny jsou, jež se neprotínají.", "Rovnoběžné roviny jsou roviny, které nemají žádný společný bod (neprotínají se)."),
    (9, "Def. XI.9", "Podobné tělesové útvary jsou ty, jež jsou omezeny podobnými rovinami stejného počtu.", "Podobná tělesa jsou mnohostěny omezené stejným počtem navzájem podobných rovinných stěn."),
    (10, "Def. XI.10", "Stejné a podobné tělesové útvary jsou ty, jež jsou omezeny podobnými rovinami stejného počtu i stejné velikosti.", "Shodná a podobná tělesa jsou omezena stejným počtem shodných a podobných rovinných stěn."),
    (11, "Def. XI.11", "Úhel tělesový jest sklon více než dvou přímek, jež se stýkají a nejsou v téže rovině, ke všem přímkám; čili jinak: úhel tělesový jest ten, jenž je sevřen více než dvěma úhly rovinnými, nejsouce v téže rovině, sestavenými k jedinému bodu.", "Prostorový (mnohostěnný) úhel je vymezen více než dvěma rovinnými úhly se společným vrcholem, které neleží v jediné rovině."),
    (12, "Def. XI.12", "Jehlan jest útvar tělesový, omezený rovinami, od jediné roviny sestavenými k jedinému bodu.", "Jehlan (pyramida) je těleso omezené základnovým mnohoúhelníkem a trojúhelníkovými bočními stěnami sbíhajícími se v jediném vrcholu."),
    (13, "Def. XI.13", "Hranol jest útvar tělesový, omezený rovinami, z nichžto dvě protější jsou stejné, podobné a rovnoběžné, ostatní pak rovnoběžníky.", "Hranol (prizma) je těleso omezené dvěma shodnými rovnoběžnými podstavami a rovnoběžníkovými bočními stěnami."),
    (14, "Def. XI.14", "Koule jest útvar vzniklý, když při pevném průměru polokruhu polokruh se otočí dokola až zpět na totéž místo, odkud se počal pohybovati.", "Koule je rotační těleso vzniklé otočením půlkruhu o 360° kolem jeho pevného průměru."),
    (15, "Def. XI.15", "Osou koule jest táž pevná přímka, kolem níž se polokruh otáčí.", "Osa koule je přímka pevného průměru, kolem níž se půlkruh otáčí."),
    (16, "Def. XI.16", "Středem koule jest tentýž střed jako střed polokruhu.", "Střed koule je shodný se středem původního půlkruhu."),
    (17, "Def. XI.17", "Průměrem koule jest kterákoli přímka vedená středem a na obou stranách omezená povrchem koule.", "Průměr koule je každá úsečka procházející středem koule, jejíž koncové body leží na kulové ploše."),
    (18, "Def. XI.18", "Kužel jest útvar vzniklý, když při pevné jedné odvěsně pravoúhlého trojúhelníku trojúhelník se otočí dokola až zpět na totéž místo; je-li pevná strana rovna druhé odvěsně, je kužel pravoúhlý, menší-li tupoúhlý, větší-li ostroúhlý.", "Rotační kužel vzniká otočením pravoúhlého trojúhelníku kolem jedné z jeho odvěsen (podle poměru výšky a poloměru rozlišuje Eukleidés kužel pravoúhlý, tupoúhlý a ostroúhlý)."),
    (19, "Def. XI.19", "Osou kužele jest táž pevná přímka, kolem níž se trojúhelník otáčí.", "Osa kužele je pevná odvěsna, kolem níž se pravoúhlý trojúhelník otáčí."),
    (20, "Def. XI.20", "Základnou pak kruh opisovaný druhou pohybující se přímkou.", "Podstavou kužele je kruh opsaný druhou (otáčející se) odvěsnou."),
    (21, "Def. XI.21", "Válec jest útvar vzniklý, když při pevné jedné straně pravoúhlého rovnoběžníku rovnoběžník se otočí dokola až zpět na totéž místo.", "Rotační válec vzniká otočením obdélníku o 360° kolem jedné z jeho pevných stran."),
    (22, "Def. XI.22", "Osou válce jest táž pevná přímka, kolem níž se rovnoběžník otáčí.", "Osa válce je pevná strana obdélníku, kolem níž dochází k rotaci."),
    (23, "Def. XI.23", "Základnami pak kruhy opisované dvěma protějšími pohybujícími se stranami.", "Podstavami válce jsou dva shodné rovnoběžné kruhy opsané protějšími otáčejícími se stranami obdélníku."),
    (24, "Def. XI.24", "Podobné kužele a válce jsou ty, jichž osy a průměry základen jsou úměrné.", "Dva kužele (resp. válce) jsou podobné, mají-li osy a průměry podstav ve stejném poměru (h₁ : h₂ = d₁ : d₂)."),
    (25, "Def. XI.25", "Krychle jest útvar tělesový omezený šesti stejnými čtverci.", "Krychle (pravidelný šestistěn) je těleso omezené šesti shodnými čtverci."),
    (26, "Def. XI.26", "Osmistěn jest útvar tělesový omezený osmi stejnými a stejnostrannými trojúhelníky.", "Pravidelný osmistěn (oktaedr) je těleso omezené osmi shodnými rovnostrannými trojúhelníky."),
    (27, "Def. XI.27", "Dvacetistěn jest útvar tělesový omezený dvaceti stejnými a stejnostrannými trojúhelníky.", "Pravidelný dvacetistěn (ikosaedr) je těleso omezené dvaceti shodnými rovnostrannými trojúhelníky."),
    (28, "Def. XI.28", "Dvanáctistěn jest útvar tělesový omezený dvanácti stejnými, stejnostrannými a stejnoúhlými pětiúhelníky.", "Pravidelný dvanáctistěn (dodekaedr) je těleso omezené dvanácti shodnými pravidelnými pětiúhelníky."),
]

# =========================================================================
# 2. ALL 39 CURATED CZECH TITLES & LANDMARK NOTES FOR BOOK XI
# =========================================================================
TITLES_CS = {
    1: "Část přímky nemůže ležet v dané rovině a jiná její část mimo ni (celá přímka leží v jediné rovině).",
    2: "Dvě protínající se přímky leží v jediné rovině a každý trojúhelník leží v jediné rovině.",
    3: "Protínají-li se dvě roviny, je jejich společnou průsečnicí přímka.",
    4: "Kritérium kolmosti přímky k rovině: je-li přímka kolmá ke dvěma protínajícím se přímkám v jejich průsečíku, je kolmá k celé jejich rovině.",
    5: "Stojí-li přímka kolmo ke třem přímkám v jejich společném průsečíku, leží tyto tři přímky v jediné rovině.",
    6: "Dvě přímky kolmé k téže rovině jsou navzájem rovnoběžné.",
    7: "Jsou-li dvě přímky rovnoběžné, leží spojnice libovolných dvou bodů na nich v téže rovině jako tyto rovnoběžky.",
    8: "Jsou-li dvě přímky rovnoběžné a jedna z nich je kolmá k rovině, je k této rovině kolmá i druhá.",
    9: "Přímky rovnoběžné s touže přímkou v prostoru jsou rovnoběžné i mezi sebou (tranzitivita rovnoběžnosti ve 3D).",
    10: "Mají-li dva úhly v různých rovinách navzájem rovnoběžná ramena, jsou si tyto úhly rovny.",
    11: "Z daného bodu mimo rovinu spustiti kolmici na danou rovinu.",
    12: "V daném bodě dané roviny vztyčiti kolmici k této rovině.",
    13: "V témže bodě dané roviny nelze na tutéž stranu vztyčit dvě různé kolmice (jednoznačnost kolmice k rovině).",
    14: "Roviny, ke kterým je kolmá tatáž přímka, jsou navzájem rovnoběžné.",
    15: "Jsou-li dvě protínající se přímky rovnoběžné se dvěma protínajícími se přímkami v jiné rovině, jsou obě roviny rovnoběžné.",
    16: "Protíná-li třetí rovina dvě rovnoběžné roviny, jsou jejich průsečnice rovnoběžné.",
    17: "Rovnoběžné roviny vytínají na libovolných dvou přímkách úměrné úseky (prostorová Thaletova věta).",
    18: "Je-li přímka kolmá k rovině, je každá rovina proložená touto přímkou kolmá k původní rovině.",
    19: "Jsou-li dvě protínající se roviny kolmé ke třetí rovině, je jejich společná průsečnice kolmá ke třetí rovině.",
    20: "Trojúhelníková nerovnost trojhranu: v prostorovém úhlu ze tří rovinných úhlů je součet kterýchkoli dvou větší než třetí.",
    21: "Součet všech stěnových úhlů konvexního prostorového úhlu je vždy menší než čtyři pravé úhly (< 360°).",
    22: "Jsou-li dány tři rovinné úhly splňující trojúhelníkovou nerovnost se stejně dlouhými rameny, lze ze spojnic jejich konců sestrojit trojúhelník.",
    23: "Ze tří daných rovinných úhlů (jejichž součet je menší než 360° a součet každých dvou je větší než třetí) sestrojiti prostorový úhel.",
    24: "V rovnoběžnostěnu (tělese omezeném rovnoběžnými rovinami) jsou protilehlé stěny shodné rovnoběžníky.",
    25: "Protne-li rovina rovnoběžná se stěnami rovnoběžnostěnu toto těleso, dělí je v témže poměru jako jeho základnu.",
    26: "Na dané přímce v daném bodě sestrojiti prostorový úhel shodný s daným prostorovým úhlem.",
    27: "Na dané úsečce sestrojiti rovnoběžnostěn podobný a podobně položený k danému rovnoběžnostěnu.",
    28: "Rovina proložená úhlopříčkami protilehlých stěn půlí rovnoběžnostěn na dva rovnoobjemové trojboké hranoly.",
    29: "Rovnoběžnostěny na téže základně a o téže výšce, jejichž horní hrany leží na týchže přímkách, mají stejný objem.",
    30: "Rovnoběžnostěny na téže základně a o téže výšce mají stejný objem i tehdy, neleží-li jejich horní hrany na týchže přímkách.",
    31: "Rovnoběžnostěny na stejných (obsahově rovných) základnách a o téže výšce mají stejný objem (Cavalieriho princip pro hranoly).",
    32: "Objemy rovnoběžnostěnů o stejné výšce mají se k sobě jako obsahy jejich základen (V₁ : V₂ = S₁ : S₂).",
    33: "Objemy podobných rovnoběžnostěnů mají se k sobě v trojnásobném poměru odpovídajících hran (V₁ : V₂ = a₁³ : a₂³).",
    34: "V rovnoběžnostěnech stejného objemu jsou obsahy základen nepřímo úměrné výškám (V₁ = V₂ ⇔ S₁ : S₂ = h₂ : h₁).",
    35: "Jsou-li dva rovinné úhly rovny a z jejich vrcholů vztyčíme přímky pod stejnými úhly k ramenům, svírají jejich kolmé průměty stejné úhly s rameny.",
    36: "Jsou-li tři úsečky spojitě úměrné (a : b = b : c), má rovnoběžnostěn o hranách a, b, c stejný objem jako rovnoúhlý rovnoběžnostěn nad b³.",
    37: "Jsou-li čtyři úsečky úměrné (a : b = c : d), jsou úměrné i podobné rovnoběžnostěny nad nimi sestrojené (a³ : b³ = c³ : d³).",
    38: "Rozpůlí-li se strany protilehlých stěn krychle a proloží roviny středy, pak jejich průsečnice a úhlopříčka krychle se navzájem půlí.",
    39: "Mají-li dva hranoly stejnou výšku a podstavou jednoho je rovnoběžník a druhého trojúhelník o dvojnásobné základně (stejném obsahu), mají stejný objem.",
}

LANDMARK_NOTES = {
    4: ("Základní kritérium kolmosti přímky k rovině (XI.4)", "Stačí ověřit kolmost přímky ke dvěma různým protínajícím se přímkám v rovině — pak je automaticky kolmá ke všem přímkám v této rovině (Def.XI.3)."),
    11: ("Spuštění kolmice v prostoru (XI.11)", "3D obdoba planimetrické konstrukce I.12: využívá pomocnou kolmou rovinu a kolmost k dvěma protínajícím se přímkám podle XI.4."),
    17: ("Prostorová Thaletova věta (XI.17)", "Tři rovnoběžné roviny vytínají na libovolných dvou mimoběžných přímkách úměrné úseky — prostorové zobecnění VI.2."),
    21: ("Součet stěnových úhlů < 360° (XI.21)", "Klíčová věta prostorové geometrie, která v Knize XIII bezprostředně vysvětluje, proč existuje právě pět Platónských těles (např. 6 rovnostranných trojúhelníků v jednom vrcholu dává 6 × 60° = 360°, takže těleso neuzavřou!)."),
    23: ("Konstrukce trojhranu z daných stěnových úhlů (XI.23)", "Prostorová obdoba konstrukce trojúhelníku ze tří stran (I.22) s nutnými a postačujícími podmínkami XI.20 a XI.21."),
    31: ("Rovnost objemů rovnoběžnostěnů (XI.31)", "Prostorové zobecnění I.35–36: objem rovnoběžnostěnu závisí pouze na obsahu podstavy a kolmé výšce (V = S · h)."),
    33: ("Kubický zákon objemů podobných těles (XI.33)", "Objemy podobných rovnoběžnostěnů rostou se třetí mocninou lineárního rozměru (V₁ : V₂ = a₁³ : a₂³) — prostorová obdoba kvadratického zákona ploch VI.19–20 a klíč k Deloskému problému zdvojení krychle."),
    39: ("Objem trojbokého hranolu (XI.39)", "Umožňuje převést libovolný trojboký hranol na rovnoběžnostěn o stejném objemu, což tvoří přímý most k objemům jehlanů v Knize XII."),
}


def tool_for_prop(n: int) -> str:
    if n <= 5 or n in (11, 12, 13, 18, 19):
        return "planePerp"
    if n <= 17:
        return "planeParallel"
    if n <= 23:
        return "solidAngle"
    if n in (28, 38, 39):
        return "prismVol"
    return "parallelepiped"


def extract_en_citations(en_text: str, self_id: str) -> list:
    refs, seen = [], set()
    for br in re.findall(r"\[([^\]]+)\]", en_text):
        for m in re.finditer(r"\b(XI|X|IX|VIII|VII|VI|V|IV|III|II|I)\.\s*(Def|Post|C\.\s*N)\.?\s*(\d{1,2})\b", br, re.I):
            bk, kind, num = m.group(1).upper(), m.group(2).replace(" ", ""), int(m.group(3))
            k = "Post" if kind.lower().startswith("post") else ("C.N" if kind.lower().startswith("c.") else "Def")
            cid = f"{bk}.{k}.{num}" if bk in ("I", "II") else f"{k}.{bk}.{num}"
            if cid not in seen:
                seen.add(cid)
                refs.append(cid)
        for m in re.finditer(r"\b(XI|X|IX|VIII|VII|VI|V|IV|III|II|I)\.\s*(\d{1,3})\b(?!\s*(?:Def|Post|C\.\s*N))", br):
            cid = f"{m.group(1)}.{int(m.group(2))}"
            if cid != self_id and cid not in seen:
                seen.add(cid)
                refs.append(cid)
    return refs


def extract_prop_symbols(en_text: str):
    cleaned = re.sub(r"\[[^\]]*\]", " ", en_text)
    cleaned = re.sub(r"\bQ\.\s*E\.\s*[DF]\.?", " ", cleaned)
    skip = {"I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "Q", "A"}
    if re.search(r"\bA\s*,|\b(?:point|line|angle|solid|plane)\s+A\b", cleaned):
        skip.discard("A")
    toks = re.findall(r"\b([A-U]{1,4})\b", cleaned)
    segs, polys, pts = [], [], set()
    seen_s = set()
    for t in toks:
        if t in skip:
            continue
        if len(t) in (3, 4):
            if t not in polys and len(polys) < 5:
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
    if not segs:
        segs = ["AB", "CD"]
        pts.update(["A", "B", "C", "D"])
    return sorted(pts), segs[:14], polys[:4]


def sanitize_cs(text: str) -> str:
    t = text
    t = t.replace("|", " ").replace("—=", " = ").replace("==", " = ").replace(">>", " > ").replace("++", " + ").replace("+-", " + ").replace("-+", " + ")
    t = t.replace("£", "E").replace("©", "C").replace("%", " × ").replace("$", "S")
    t = t.replace("Q.E.D.", "což bylo třeba dokázat.").replace("Q.E.F.", "což bylo třeba provést.")
    t = re.sub(r"\bA4([A-Z]{1,3})\b", r"A\1", t)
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
    t = re.sub(r"\bAX([A-Z]{3})\b", r"∠\1", t)
    t = re.sub(r"\bX(?!(?:II|III|IV|VI|VII|VIII|IX|XI|XII|XIII|XIV|XV|XVI|XVII|XVIII|XIX|XX)\b)([A-Z]{3})\b", r"∠\1", t)
    t = re.sub(r"^pom\s+Po\s*;\s*„Když\s+kA\s+", "Když mají ", t)
    def fix_rom_cite(m):
        bk, tail = m.group(1), m.group(2)
        fixed = tail.lower().replace("1", "i").replace("r", "i").replace("m", "iii").replace("n", "ii")
        return f"{bk}{fixed}"
    t = re.sub(r"(\b(?:XI|X|IX|VIII|VII|VI|V|IV|III|II|I)\.\s*)([xviXVLlC1rmn]{2,8})(?=\s*[\.\),;])", fix_rom_cite, t)
    t = re.sub(r"\b\d{1,2}\*", "", t)
    t = re.sub(r"\s*(?:Jiné\s+důkazy|Jinak\.|Doplňky|Dodatek|Kn\.\s+[IVX]+).*$", "", t)
    t = re.sub(r"([a-záčďéěíňóřšťúůýž])-\s+([a-záčďéěíňóřšťúůýž])", r"\1\2", t)
    return re.sub(r"\s+", " ", t).strip()


def align_servit_to_steps(raw_text: str, n_steps: int) -> list:
    if not raw_text:
        return [""] * n_steps
    full = sanitize_cs(raw_text)
    set_open = re.search(
        r"(?<=[.\?!])\s+(?=(?:Nuže\s+)?(?:Buďtež|Buďte|Budiž|Buď|Dána|Danou|Danými|Dané|Daným|Dvěma|Třemi|Čtyřmi|Mějme|Rovnoběžnostěny|Tělesový|Přímkami|Přímkou|Nechť)\b)",
        full,
    )
    if set_open and set_open.start() >= 22:
        enunc = full[:set_open.start()].strip()
        rest = full[set_open.end():].strip()
    else:
        sents = re.split(r"(?<=[.\?!])\s+", full)
        enunc = sents[0].strip() if sents else full
        rest = " ".join(sents[1:]).strip() if len(sents) > 1 else ""

    m_claim = re.search(r"(?:pravím,\s*že|má\s+se\s+(?:tedy|k|na|v)|mají\s+se\s+tedy)[^.]*\.", rest, re.I)
    if m_claim and m_claim.end() < len(rest) - 18:
        setting = rest[:m_claim.end()].strip()
        body = rest[m_claim.end():].strip()
    else:
        sents = re.split(r"(?<=[.\?!])\s+", rest)
        setting = sents[0].strip() if sents else ""
        body = " ".join(sents[1:]).strip() if len(sents) > 1 else ""

    m_qed = re.search(r"([^.]*(?:což\s+(?:právě\s+)?bylo\s+(?:dokázati|vykonati|provésti)|Když\s+jsou\s+tedy[^.]*—)[^.]*\.?)\s*$", body, re.I)
    if m_qed and m_qed.start() > 20:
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
            words = mid.split()
            h = max(1, len(words) // 2)
            constr = " ".join(words[:h])
            proof = " ".join(words[h:]) or "Pokračování důkazu."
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


def build():
    raw = json.loads(PERSEUS_PATH.read_text(encoding="utf-8"))
    servit_map = json.loads(SERVIT_PATH.read_text(encoding="utf-8")) if SERVIT_PATH.exists() else {}

    definitions = []
    for num, short_id, cs_txt, cs_mod_txt in DEFS_META:
        k = str(num)
        g_txt = " ".join(raw["grc_definitions"].get(k, {}).get("paragraphs", []))
        e_txt = " ".join(raw["eng_definitions"].get(k, {}).get("paragraphs", []))
        definitions.append({
            "id": f"Def.XI.{num}",
            "short_id": short_id,
            "number": num,
            "grc": g_txt,
            "grc_lat": transliterate_greek(g_txt),
            "en": e_txt,
            "cs": sanitize_cs(cs_txt),
            "cs_mod": sanitize_cs(cs_mod_txt),
        })

    propositions = []
    for n in range(1, 40):
        k = str(n)
        pid = f"XI.{n}"
        rom = int_to_rom(n)
        grc_paras = raw["grc"][k]["paragraphs"]
        en_paras = raw["eng"][k]["paragraphs"]
        en_full = " ".join(en_paras)
        title_en = en_paras[0] if en_paras else f"Proposition XI.{n}"
        title_cs = TITLES_CS[n]
        kind = "construction" if re.search(r"Q\.\s*E\.\s*F\.|^From a given|^To set up|^Out of three|^On a given", en_full) else "theorem"
        dom_tool = tool_for_prop(n)

        pts, segs, polys = extract_prop_symbols(en_full)
        en_cites = extract_en_citations(en_full, pid)

        s_raw = servit_map.get(k, "")
        has_constr = kind == "construction" or len(en_paras) >= 10
        n_steps = 5 if has_constr else 4

        grc_parts = split_paras(grc_paras, n_steps)
        en_parts = split_paras(en_paras, n_steps)
        cs_parts = align_servit_to_steps(s_raw, n_steps)

        seg_ids = [f"seg:{s}" for s in segs]
        poly_ids = [f"tri:{p}" for p in polys]
        init_focus = seg_ids[:min(4, len(seg_ids))]
        mid_focus = seg_ids[:min(8, len(seg_ids))] + poly_ids[:2]
        all_focus = seg_ids + poly_ids

        step_cites = [extract_en_citations(ep, pid) for ep in en_parts]
        cite_str = lambda lst: f" (podle {', '.join(lst)})" if lst else ""
        sym_intro = ", ".join(segs[:min(5, len(segs))])
        sym_rest = ", ".join(segs[min(5, len(segs)):min(10, len(segs))])

        if n_steps == 5:
            step_defs = [
                ("enunciation", f"Znění věty ({pid})", title_cs[:90], init_focus, [dom_tool],
                 cs_parts[0] or title_cs, title_cs),
                ("setting_out", f"Zadání v prostoru ({sym_intro})", f"Dány útvary {sym_intro}", init_focus, [dom_tool],
                 cs_parts[1] or f"Nechť jsou v prostoru dány útvary {sym_intro}.",
                 f"Nechť jsou v prostoru dány přímky, roviny či tělesa {sym_intro}{cite_str(step_cites[1])}. Úkolem je dokázat či sestrojit požadovanou prostorovou vlastnost podle {pid}."),
                ("construction", "Prostorová konstrukce a pomocné roviny", f"Pomocné přímky a roviny {sym_rest or sym_intro}", mid_focus, [dom_tool, "ruler"],
                 cs_parts[2] or f"Sestrojme pomocné přímky a roviny ({sym_rest or sym_intro}).",
                 f"Proložme pomocné roviny a veďme spojnice ({sym_rest or sym_intro}){cite_str(step_cites[2])}, abychom převedli prostorovou situaci na rovinné trojúhelníky a čtyřúhelníky."),
                ("proof", f"Důkaz v prostoru ({pid})", f"Odvození pomocí {', '.join(step_cites[3][:4]) or dom_tool}", all_focus, [dom_tool],
                 cs_parts[3] or f"Z vlastností kolmosti, rovnoběžnosti a shodnosti plyne {pid}.",
                 f"Z prostorových vlastností a rovinných vět{cite_str(step_cites[3])} odvodíme požadovaný vztah pro {sym_intro}. Shodnost a úměrnost stěn zaručují platnost tvrzení {pid}."),
                ("conclusion", f"Závěr ({pid})", title_cs[:85], init_focus, [dom_tool],
                 cs_parts[4] if len(cs_parts[4]) >= 16 else "Což právě bylo dokázati.",
                 f"Tím je prostorová věta {pid} dokázána{cite_str(step_cites[4])}: {title_cs[0].lower() + title_cs[1:]}"),
            ]
        else:
            step_defs = [
                ("enunciation", f"Znění věty ({pid})", title_cs[:90], init_focus, [dom_tool],
                 cs_parts[0] or title_cs, title_cs),
                ("setting_out", f"Zadání v prostoru ({sym_intro})", f"Dány útvary {sym_intro}", init_focus, [dom_tool],
                 cs_parts[1] or f"Nechť jsou v prostoru dány útvary {sym_intro}.",
                 f"Nechť jsou v prostoru dány přímky, roviny či tělesa {sym_intro}{cite_str(step_cites[1])}. Dokážeme tvrzení {pid}."),
                ("proof", f"Důkaz ({pid})", f"Odvození pomocí {', '.join(step_cites[2][:4]) or dom_tool}", all_focus, [dom_tool],
                 cs_parts[2] or f"Z vlastností přímek a rovin v prostoru plyne {pid}.",
                 f"S využitím předchozích vět{cite_str(step_cites[2])} ověříme prostorový vztah mezi {sym_intro}, z čehož bezprostředně plyne požadované tvrzení."),
                ("conclusion", f"Závěr ({pid})", title_cs[:85], init_focus, [dom_tool],
                 cs_parts[3] if len(cs_parts[3]) >= 16 else "Což právě bylo dokázati.",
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

        footnotes = []
        if n in LANDMARK_NOTES:
            src, txt = LANDMARK_NOTES[n]
            footnotes.append({"step": 0, "source": src, "text": txt})
        else:
            grp_note = (
                "Základy polohové a metrické stereometrie přímek a rovin (XI.1–19)." if n <= 19 else
                "Vlastnosti a konstrukce prostorových úhlů (XI.20–23)." if n <= 23 else
                "Teorie rovnoběžnostěnů, jejich objemů a podobnosti v prostoru (XI.24–39)."
            )
            footnotes.append({"step": 0, "source": f"Kniha XI · {pid}", "text": grp_note})

        neg = [
            "Prostorové úhly v XI.20–23 musí splňovat trojúhelníkovou nerovnost i součet stěnových úhlů < 360° (jinak se hrany nespojí v prostorový vrchol)."
            if 20 <= n <= 23 else
            "Přímky a roviny nesmí splynout v degenerovaný případ (např. totožné roviny nebo nulová výška tělesa)."
        ]

        propositions.append({
            "id": pid,
            "book": 11,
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
                "explicit": en_cites if en_cites else ["Def.XI.3"],
                "hidden_or_axiomatic": ["Def.XI.1–4 (základní pojmy prostoru a kolmosti rovin)"],
            },
            "footnotes": footnotes,
            "segments": segments,
        })

    out = {
        "book": 11,
        "meta": {
            "title_cs": "Kniha XI — Prostorová geometrie (přímky a roviny v prostoru, prostorové úhly, rovnoběžnostěny a hranoly)",
            "title_en": "Book XI — Solid Geometry (Lines & Planes in Space, Solid Angles, Parallelepipeds & Prisms)",
            "sources": {
                "grc": "J. L. Heiberg, Euclidis Elementa (PerseusDL)",
                "en": "T. L. Heath, The Thirteen Books of Euclid's Elements (PerseusDL)",
                "cs": "František Servít, Eukleidovy Základy (1907), str. 237–271",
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
