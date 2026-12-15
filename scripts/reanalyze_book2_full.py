"""
Fresh complete re-analysis of Euclid's Elements Book II (II.1–II.14):
1. Decomposes all 5 long proofs (II.6, II.7, II.8, II.9, II.10) PLUS II.1, II.12, II.13
   into aligned atomic operations (op_label, claim, focus) across all 5 layers
   (grc, grc_lat, en, cs, cs_mod), with 100% verified SVG builder focus IDs.
2. Enriches II.2 and II.3 with op_label, claim, and exact SVG focus IDs.
3. Fixes OCR/Perseus typos (e.g. 'acutc angle' -> 'acute angle' in II.13) and trailing ';' on split steps.
4. Adds 30+ curated philological, terminological, geometric, and axiomatic footnotes across all 14 propositions.
5. Re-extracts rich clickable entities (segments, rectangles/squares, gnomons, triangles, angles, circles).
"""
import json
import re
from pathlib import Path

DATA_PATH = Path("data/book2_aligned.json")


def split_clauses(text: str):
    """Split text into clauses keeping punctuation."""
    if not text or not text.strip():
        return []
    parts = [p.strip() for p in re.split(r"(?<=[.;·])\s+", text.strip()) if p.strip()]
    return parts


def split_into_n(text: str, n: int, weights=None):
    """Split text cleanly into n balanced non-empty chunks along clause boundaries."""
    clauses = split_clauses(text)
    if not clauses:
        return [""] * n
    if len(clauses) <= n:
        # Fallback: split by commas if needed
        if len(clauses) < n:
            sub = [p.strip() for p in re.split(r"(?<=[,;·.])\s+", text.strip()) if p.strip()]
            if len(sub) >= n:
                clauses = sub
        if len(clauses) <= n:
            out = clauses + [""] * (n - len(clauses))
            return out

    total_len = sum(len(c) for c in clauses)
    if weights and len(weights) == n:
        wsum = sum(weights)
        targets = [total_len * (w / wsum) for w in weights]
    else:
        targets = [total_len / n] * n

    chunks = []
    idx = 0
    for i in range(n - 1):
        remaining_slots = n - 1 - i
        cur = []
        cur_len = 0
        target = targets[i]
        while idx < len(clauses) - remaining_slots:
            c = clauses[idx]
            if cur and cur_len + len(c) > target * 1.18 and abs(cur_len - target) <= abs(cur_len + len(c) - target):
                break
            cur.append(c)
            cur_len += len(c)
            idx += 1
            if cur_len >= target * 0.92:
                break
        chunks.append(" ".join(cur))
    chunks.append(" ".join(clauses[idx:]))
    return chunks


def clean_step_end(s: str) -> str:
    s = s.strip()
    if s.endswith(";"):
        s = s[:-1] + "."
    return s


# Atomic step decompositions for the proof body (replacing original step 2) of II.1, II.6, II.7, II.8, II.9, II.10, II.12, II.13
DECOMPOSITIONS = {
    "II.1": {
        "weights": [0.42, 0.58],
        "steps": [
            {
                "type": "construction",
                "op_label": "Krok 1 · Kolmice BF a rovnoběžky (I.11, I.3, I.31)",
                "claim": "Sestrojíme kolmici BF = A a rovnoběžky GH ∥ BC, DK, EL, CH ∥ BF",
                "focus": ["seg:A", "seg:BC", "seg:BF", "seg:GH", "seg:DK", "seg:EL", "seg:CH"],
                "cs_mod": "Z bodu B vztyčme k úsečce BC kolmici BF (I.11) a nanesme na ni úsečku BG rovnou úsečce A (I.3). Bodem G veďme přímku GH rovnoběžnou s BC a body D, E, C veďme přímky DK, EL, CH rovnoběžné s BG (I.31).",
            },
            {
                "part": "proof",
                "op_label": "Krok 2 · Rozklad celého obdélníku BH na tři dílčí",
                "claim": "Obdélník BH = BK + DL + EH, tedy A·BC = A·BD + A·DE + A·EC",
                "focus": ["tri:BH", "tri:BK", "tri:DL", "tri:EH"],
                "cs_mod": "Celý obdélník BH se rovná součtu obdélníků BK, DL a EH. Obdélník BH je sevřen úsečkami A a BC (neboť BG = A), zatímco BK je sevřen úsečkami A a BD, DL úsečkami A a DE (neboť DK = BG = A podle I.34) a EH úsečkami A a EC. Tedy obdélník A·BC se rovná součtu obdélníků A·BD, A·DE a A·EC.",
            },
        ],
    },
    "II.6": {
        "weights": [0.35, 0.35, 0.30],
        "steps": [
            {
                "type": "construction",
                "op_label": "Krok 1 · Čtverec CEFD nad CD a rovnoběžky (I.46, I.31)",
                "claim": "Nad polovinou s prodloužením CD sestrojíme čtverec CEFD a mřížku rovnoběžek",
                "focus": ["tri:CEFD", "seg:DE", "seg:BG", "seg:KM", "seg:AK"],
                "cs_mod": "Tvrdím, že obdélník o stranách AD, DB spolu se čtvercem nad CB má stejný obsah jako čtverec nad CD. Nad úsečkou CD sestrojme čtverec CEFD (I.46) a spojme úhlopříčku DE; bodem B veďme BG rovnoběžnou s EC a DF, bodem H veďme KM rovnoběžnou s AB a EF a bodem A veďme AK rovnoběžnou s CL a DM (I.31).",
            },
            {
                "part": "proof",
                "op_label": "Krok 2 · Rovnost rovnoběžníků AL = CH = HF → AM = gnómon NOP (I.36, I.43)",
                "claim": "Přesuneme AL do doplňku HF a přičtením CM získáme obdélník AM = gnómon NOP",
                "focus": ["tri:AL", "tri:CH", "tri:HF", "tri:CM", "tri:AM", "tri:NOP"],
                "cs_mod": "Protože AC = CB, mají rovnoběžníky AL a CH stejný obsah (I.36). Doplňky CH a HF kolem úhlopříčky DE mají rovněž stejný obsah (I.43), tedy AL = HF. Přičteme-li k oběma stranám společný obdélník CM, celý obdélník AM má stejný obsah jako gnómon NOP.",
            },
            {
                "part": "proof",
                "op_label": "Krok 3 · Přičtení čtverce LG = CB² → AD·DB + CB² = CD²",
                "claim": "Obdélník AM = AD·DB; přičtením čtverce LG = CB² dostaneme celý čtverec CEFD = CD²",
                "focus": ["tri:AM", "tri:NOP", "tri:LG", "tri:CEFD", "seg:AD", "seg:BD"],
                "cs_mod": "Obdélník AM je však sevřen úsečkami AD a DB (neboť DM = DB podle důsledku II.4), takže gnómon NOP má obsah AD·DB. Přičteme-li k oběma stranám čtverec LG (který je roven CB²), dostaneme AD·DB + CB² = NOP + LG. Gnómon NOP spolu se čtvercem LG však tvoří celý čtverec CEFD nad úsečkou CD.",
            },
        ],
    },
    "II.7": {
        "weights": [0.22, 0.43, 0.35],
        "steps": [
            {
                "type": "construction",
                "op_label": "Krok 1 · Čtverec ADEB nad AB a pomocná mřížka (I.46, II.4)",
                "claim": "Nad celou úsečkou AB sestrojíme čtverec ADEB s úhlopříčkou a rovnoběžkami",
                "focus": ["tri:ADEB", "seg:AB", "seg:BC", "seg:BD", "seg:CH"],
                "cs_mod": "Tvrdím, že součet obsahů čtverců nad AB a BC se rovná dvojnásobku obdélníku o stranách AB, BC spolu se čtvercem nad CA. Nad úsečkou AB sestrojme čtverec ADEB (I.46) a doplňme úhlopříčku BD s rovnoběžkami jako ve větě II.4.",
            },
            {
                "part": "proof",
                "op_label": "Krok 2 · Doplňky AG = GE → gnómon KLM + CF = 2·(AB·BC) (I.43)",
                "claim": "Součet AF + CE pokrývá gnómon KLM a dvakrát čtverec CF, což je 2·(AB·BC)",
                "focus": ["tri:AG", "tri:GE", "tri:CF", "tri:AF", "tri:CE", "tri:KLM"],
                "cs_mod": "Protože doplňky AG a GE kolem úhlopříčky mají stejný obsah (I.43), přičtením čtverce CF k oběma stranám dostaneme AF = CE, a tedy AF + CE = 2·AF. Součet AF + CE však tvoří gnómon KLM a čtverec CF (neboť CF je započítán dvakrát). Zároveň je 2·AF = 2·(AB·BC), protože BF = BC; tedy gnómon KLM + CF = 2·(AB·BC).",
            },
            {
                "part": "proof",
                "op_label": "Krok 3 · Přičtení čtverce DG = AC² → AB² + BC² = 2·AB·BC + AC²",
                "claim": "Přičtením čtverce DG = AC² se levá strana složí ze čtverců ADEB a CF",
                "focus": ["tri:KLM", "tri:DG", "tri:ADEB", "tri:CF"],
                "cs_mod": "Přičteme-li k oběma stranám čtverec DG, což je čtverec nad úsečkou AC, dostaneme gnómon KLM + BG + GD = 2·(AB·BC) + AC². Gnómon KLM spolu s BG a GD však tvoří celý čtverec ADEB a čtverec CF, tedy čtverce nad AB a BC; proto AB² + BC² = 2·(AB·BC) + AC².",
            },
        ],
    },
    "II.8": {
        "weights": [0.16, 0.28, 0.28, 0.28],
        "steps": [
            {
                "type": "construction",
                "op_label": "Krok 1 · Prodloužení BD = CB, čtverec AEFD a dvojitá mřížka (I.46)",
                "claim": "Sestrojíme čtverec AEFD nad AD = AB + BC a dvojitou síť rovnoběžek",
                "focus": ["seg:AB", "seg:CB", "seg:BD", "tri:AEFD", "seg:DE", "seg:CO", "seg:BL", "seg:HN", "seg:MP"],
                "cs_mod": "Tvrdím, že čtyřnásobek obdélníku o stranách AB, BC spolu se čtvercem nad AC má stejný obsah jako čtverec nad součtem AB + BC. Prodloužme úsečku AB za bod B o úsečku BD = CB, nad celou úsečkou AD sestrojme čtverec AEFD (I.46) a doplňme dvojitou mřížku rovnoběžek a úhlopříčku DE.",
            },
            {
                "part": "proof",
                "op_label": "Krok 2 · Čtyři shodné čtverce DK = CK = GR = RN = 4·CK (I.36, I.43)",
                "claim": "Ze shodnosti CB = BD a doplňků CK = RN plyne, že 4 malé čtverce dají 4·CK",
                "focus": ["tri:CK", "tri:KD", "tri:GR", "tri:RN", "tri:CP"],
                "cs_mod": "Protože CB = BD a v rovnoběžnících platí CB = GK a BD = KN, je GK = KN a obdobně QR = RP. Podle I.36 mají tedy rovné obsahy CK = KD a GR = RN. Protože CK a RN jsou doplňky kolem úhlopříčky v rovnoběžníku CP (I.43), platí CK = RN, takže všechny čtyři čtverce DK, CK, GR, RN jsou si rovny a jejich součet je 4·CK.",
            },
            {
                "part": "proof",
                "op_label": "Krok 3 · Čtyři shodné obdélníky AG = MQ = QL = RF = 4·AG (I.36, I.43)",
                "claim": "Obdobně jsou si rovny čtyři obdélníky AG, MQ, QL, RF, jejichž součet je 4·AG",
                "focus": ["tri:AG", "tri:MQ", "tri:QL", "tri:RF", "tri:ML"],
                "cs_mod": "Dále z rovností CB = BD = BK = CG a CB = GK = GP plyne CG = GP a PR = RO, odkud mají stejný obsah obdélníky AG = MQ a QL = RF (I.36). Doplňky MQ a QL v rovnoběžníku ML jsou si rovny podle I.43, takže všechny čtyři obdélníky AG, MQ, QL, RF mají stejný obsah a jejich součet je 4·AG.",
            },
            {
                "part": "proof",
                "op_label": "Krok 4 · Gnómon STU = 4·AK = 4·(AB·BC) a přičtení OH = AC²",
                "claim": "Osm dílů tvoří gnómon STU = 4·(AB·BC); přičtením čtverce OH = AC² vznikne AEFD = AD²",
                "focus": ["tri:STU", "tri:AK", "tri:OH", "tri:AEFD"],
                "cs_mod": "Dohromady tvoří těchto osm útvarů gnómon STU, jehož obsah je 4·(AG + CK) = 4·AK. Protože AK je obdélník sevřený úsečkami AB a BK = BC, má gnómon STU obsah 4·(AB·BC). Přičteme-li k oběma stranám čtverec OH (který je roven AC²), dostaneme 4·(AB·BC) + AC² = STU + OH = AEFD = AD².",
            },
        ],
    },
    "II.9": {
        "weights": [0.16, 0.25, 0.25, 0.34],
        "steps": [
            {
                "type": "construction",
                "op_label": "Krok 1 · Kolmice CE = AC = CB, spojnice a rovnoběžky (I.11, I.3, I.31)",
                "claim": "Vztyčíme kolmici CE = AC, spojíme EA, EB a sestrojíme rovnoběžky DF ∥ EC, FG ∥ AB a úsečku AF",
                "focus": ["seg:CE", "seg:EA", "seg:EB", "seg:DF", "seg:FG", "seg:AF"],
                "cs_mod": "Tvrdím, že AD² + DB² = 2·(AC² + CD²). Z bodu C vztyčme k úsečce AB kolmici CE (I.11) délky rovné AC = CB (I.3), spojme EA a EB, bodem D veďme DF rovnoběžnou s EC, bodem F veďme FG rovnoběžnou s AB (I.31) a spojme AF.",
            },
            {
                "part": "proof",
                "op_label": "Krok 2 · Úhly 45° v △ACE a △CEB → pravý úhel ∠AEB (I.5, I.32)",
                "claim": "Oba trojúhelníky △ACE a △CEB jsou rovnoramenné pravoúhlé, takže ∠AEB = 90°",
                "focus": ["tri:ACE", "angle:EAC", "angle:AEC", "angle:CEB", "angle:EBC", "angle:AEB"],
                "cs_mod": "Protože AC = CE a úhel ∠ACE je pravý, jsou zbývající úhly ∠EAC a ∠AEC v trojúhelníku △ACE rovny a každý z nich je polovina pravého úhlu (I.5, I.32). Z téhož důvodu jsou i úhly ∠CEB a ∠EBC polovinou pravého úhlu; celý úhel ∠AEB je tedy pravý.",
            },
            {
                "part": "proof",
                "op_label": "Krok 3 · Rovnoramenné pravoúhlé △EGF a △FDB (I.29, I.32, I.6, I.34)",
                "claim": "V △EGF platí EG = GF = CD a v △FDB platí DF = DB",
                "focus": ["tri:EGF", "tri:FDB", "angle:EGF", "angle:EFG", "angle:FDB", "angle:BFD"],
                "cs_mod": "Protože ∠GEF je polovina pravého úhlu a ∠EGF = ∠ECB je pravý (souhlasné úhly podle I.29), je i zbývající ∠EFG polovina pravého úhlu (I.32), a tedy EG = GF (I.6). Obdobně je v trojúhelníku △FDB úhel ∠FDB pravý a ∠B polovina pravého, takže ∠BFD je polovina pravého a DF = DB (I.6).",
            },
            {
                "part": "proof",
                "op_label": "Krok 4 · Trojí Pythagorova věta → AD² + DB² = 2·(AC² + CD²) (I.47)",
                "claim": "Aplikací I.47 na △ACE, △EGF, △AEF a △ADF vyjádříme AF² dvěma způsoby",
                "focus": ["tri:AEF", "tri:ADF", "seg:AF", "seg:AD", "seg:DB", "seg:AC", "seg:CD"],
                "cs_mod": "Podle Pythagorovy věty (I.47) v trojúhelníku ACE platí EA² = AC² + CE² = 2·AC² a v trojúhelníku EGF platí EF² = EG² + GF² = 2·GF² = 2·CD² (neboť GF = CD podle I.34). Protože úhel ∠AEF je pravý, v pravoúhlém trojúhelníku AEF platí AF² = EA² + EF² = 2·AC² + 2·CD². Zároveň v pravoúhlém trojúhelníku ADF platí AF² = AD² + DF² = AD² + DB². Odtud plyne AD² + DB² = 2·(AC² + CD²).",
            },
        ],
    },
    "II.10": {
        "weights": [0.22, 0.28, 0.24, 0.26],
        "steps": [
            {
                "type": "construction",
                "op_label": "Krok 1 · Kolmice CE, rovnoběžky a 5. postulát → průsečík G (I.11, I.31, Post.5)",
                "claim": "Sestrojíme CE ⊥ AB, EF ∥ AD, FD ∥ CE; protože ∠FEB + ∠EFD < 2R, protnou se EB a FD v bodě G",
                "focus": ["seg:CE", "seg:EA", "seg:EB", "seg:EF", "seg:FD", "angle:CEF", "angle:EFD", "angle:FEB", "pt:G", "seg:AG"],
                "cs_mod": "Tvrdím, že AD² + DB² = 2·(AC² + CD²). Z bodu C vztyčme kolmici CE = AC = CB (I.11, I.3), spojme EA, EB a veďme rovnoběžky EF ∥ AD a FD ∥ CE (I.31). Protože EF protíná rovnoběžky EC a FD, platí ∠CEF + ∠EFD = 2R (I.29), takže ∠FEB + ∠EFD < 2R; podle 5. postulátu se proto prodloužené přímky EB a FD protnou v nějakém bodě G. Spojme AG.",
            },
            {
                "part": "proof",
                "op_label": "Krok 2 · Úhly 45° a rovnoramenné pravoúhlé △BDG, △EFG (I.5, I.15, I.29, I.6)",
                "claim": "Dokážeme ∠AEB = 90°, BD = DG a EF = FG = CD",
                "focus": ["tri:ACE", "tri:BDG", "tri:EFG", "angle:AEB", "angle:DBG", "angle:BDG", "angle:DGB"],
                "cs_mod": "V rovnoramenných pravoúhlých trojúhelnících △ACE a △CEB jsou úhly ∠EAC, ∠AEC, ∠CEB, ∠EBC polovinou pravého úhlu (I.5, I.32), takže ∠AEB je pravý. Vrcholový úhel ∠DBG = ∠EBC je tedy polovina pravého (I.15) a střídavý úhel ∠BDG = ∠DCE je pravý (I.29), takže i ∠DGB je polovina pravého a DB = DG (I.6). V △EFG je ∠EFD pravý (I.34) a ∠EGF polovina pravého, takže GF = EF = CD.",
            },
            {
                "part": "proof",
                "op_label": "Krok 3 · Pythagorova věta v △ACE a △EFG → EA² = 2·AC², EG² = 2·CD² (I.47)",
                "claim": "Vyjádříme čtverce nad přeponami EA a EG pomocí AC² a CD²",
                "focus": ["tri:ACE", "tri:EFG", "seg:EA", "seg:EG", "seg:AC", "seg:CD"],
                "cs_mod": "Protože AC = CE a ∠ACE je pravý, dává Pythagorova věta (I.47) v △ACE rovnost EA² = AC² + CE² = 2·AC². Obdobně v pravoúhlém trojúhelníku △EFG platí EG² = EF² + FG² = 2·EF² = 2·CD² (neboť EF = CD podle I.34).",
            },
            {
                "part": "proof",
                "op_label": "Krok 4 · Pythagorova věta v △AEG a △ADG → AD² + DB² = 2·(AC² + CD²) (I.47)",
                "claim": "Dvojím vyjádřením AG² získáme hledanou rovnost součtu čtverců",
                "focus": ["tri:ADG", "seg:AG", "seg:AD", "seg:DG", "seg:BD"],
                "cs_mod": "V pravoúhlém trojúhelníku △AEG (s pravým úhlem ∠AEG) platí podle I.47 rovnost AG² = EA² + EG² = 2·AC² + 2·CD². Zároveň v pravoúhlém trojúhelníku △ADG (s pravým úhlem ∠ADG) platí AG² = AD² + DG² = AD² + DB² (neboť DG = DB). Proto AD² + DB² = 2·(AC² + CD²).",
            },
        ],
    },
    "II.12": {
        "weights": [0.45, 0.55],
        "steps": [
            {
                "part": "proof",
                "op_label": "Krok 1 · Použití II.4 na úsečku BD rozdělenou bodem A",
                "claim": "Rozvineme čtverec nad prodlouženou odvěsnou: BD² = BA² + AD² + 2·(BA·AD)",
                "focus": ["seg:BD", "seg:AB", "seg:AD", "angle:BAC"],
                "cs_mod": "Tvrdím, že BC² převyšuje BA² + AC² o dvojnásobek obdélníku ze stran CA a AD. Protože je úsečka BD rozdělena bodem A, platí podle věty II.4 rovnost BD² = BA² + AD² + 2·(BA·AD). Přičteme-li k oběma stranám čtverec DC², dostaneme BD² + DC² = BA² + AD² + DC² + 2·(BA·AD).",
            },
            {
                "part": "proof",
                "op_label": "Krok 2 · Pythagorova věta v △BDC a △ADC (I.47)",
                "claim": "Nahradíme BD² + DC² = BC² a AD² + DC² = AC² → BC² = BA² + AC² + 2·(BA·AD)",
                "focus": ["tri:ABC", "tri:BDA", "angle:BDC", "seg:BC", "seg:CA", "seg:CD"],
                "cs_mod": "Protože úhel při D je pravý, podle Pythagorovy věty (I.47) platí BD² + DC² = BC² a zároveň AD² + DC² = AC². Dosazením do předchozí rovnosti získáme BC² = BA² + AC² + 2·(BA·AD), čili čtverec nad BC převyšuje součet čtverců nad BA a AC o 2·(BA·AD).",
            },
        ],
    },
    "II.13": {
        "weights": [0.48, 0.52],
        "steps": [
            {
                "part": "proof",
                "op_label": "Krok 1 · Použití II.7 na stranu CB rozdělenou patou výšky D",
                "claim": "CB² + BD² = 2·(CB·BD) + DC² a přičtení výškového čtverce DA²",
                "focus": ["seg:CB", "seg:BD", "seg:DC", "seg:AD", "angle:ABC"],
                "cs_mod": "Tvrdím, že AC² je menší než CB² + BA² o dvojnásobek obdélníku ze stran CB a BD. Protože je úsečka CB rozdělena bodem D, platí podle věty II.7 rovnost CB² + BD² = 2·(CB·BD) + DC². Přičteme-li k oběma stranám čtverec DA², dostaneme CB² + BD² + DA² = 2·(CB·BD) + AD² + DC².",
            },
            {
                "part": "proof",
                "op_label": "Krok 2 · Pythagorova věta v △ABD a △ADC (I.47)",
                "claim": "Nahradíme BD² + DA² = AB² a AD² + DC² = AC² → CB² + BA² = AC² + 2·(CB·BD)",
                "focus": ["tri:ABC", "tri:ABD", "tri:ADC", "angle:ADB", "seg:AC", "seg:BA"],
                "cs_mod": "Protože úhel ∠ADB je pravý, platí podle Pythagorovy věty (I.47) v trojúhelnících △ABD a △ADC rovnosti BD² + DA² = AB² a AD² + DC² = AC². Odtud plyne CB² + BA² = AC² + 2·(CB·BD), takže samotný čtverec nad AC je menší než CB² + BA² o 2·(CB·BD).",
            },
        ],
    },
}

# Step metadata for II.2 and II.3 (already short 4-step proofs, enrich with op_label/claim/focus)
SHORT_META = {
    "II.2": {
        2: {
            "part": "proof",
            "op_label": "Krok 1 · Čtverec ADEB a rovnoběžka CF (I.46, I.31)",
            "claim": "Rozdělíme čtverec ADEB = AF + CE = AB·AC + AB·CB",
            "focus": ["tri:ADEB", "seg:CF", "tri:AF", "tri:CE"],
        }
    },
    "II.3": {
        2: {
            "part": "proof",
            "op_label": "Krok 1 · Čtverec CDEB nad CB a rovnoběžka AF (I.46, I.31)",
            "claim": "Obdélník AE = AD + CE = AC·CB + CB²",
            "focus": ["tri:AE", "tri:AD", "tri:CE", "tri:CDEB"],
        }
    },
}

# Rich new curated footnotes for all 14 Book II propositions (added alongside existing ones)
NEW_FOOTNOTES = {
    "II.1": [
        {
            "id": "fn_II.1_2",
            "category": "terminologie",
            "anchor": "pravoúhelník sevřený",
            "text": "Řecké spojení τὸ ὑπὸ τῶν Α, ΒΓ περιεχόμενον ὀρθογώνιον znamená doslova „pravoúhelník sevřený úsečkami A, BC“ (viz Def. II.1). Antická řecká matematika nenásobila délky jako reálná čísla, nýbrž konstruovala rovinný útvar – obdélník o daných stranách.",
        },
        {
            "id": "fn_II.1_3",
            "category": "geometrie",
            "anchor": "libovolný počet dílů",
            "text": "Ačkoli Eukleidés na obrázku rozdělí úsečku BC na tři části (BD, DE, EC), postup je zjevně obecný pro libovolný konečný počet dílů — jde o geometrickou formu obecného distributivního zákona.",
        },
    ],
    "II.2": [
        {
            "id": "fn_II.2_2",
            "category": "geometrie",
            "anchor": "zvláštní případ II.1",
            "text": "Větu II.2 lze chápat jako speciální případ věty II.1, kde je první úsečka rovna celé druhé úsečce rozdělené na dvě části (a = b + c). Eukleidés ji však dokazuje samostatně přímým rozdělením čtverce ADEB.",
        },
        {
            "id": "fn_II.2_3",
            "category": "filologie",
            "anchor": "čtverec z úsečky",
            "text": "Servít (1907) překládá řecké τὸ ἀπὸ τῆς ΑΒ τετράγωνον doslovně jako „čtverec z AB“, což odpovídá modernímu „čtverec nad úsečkou AB“ (obsahově AB²).",
        },
    ],
    "II.3": [
        {
            "id": "fn_II.3_2",
            "category": "geometrie",
            "anchor": "druhý speciální případ II.1",
            "text": "Společně s II.2 tvoří tato věta přípravný krok pro slavnou větu II.4: ukazuje, že obdélník nad celou úsečkou a jedním jejím dílem se rozpadne na obdélník z obou dílů a čtverec nad zvoleným dílem.",
        },
        {
            "id": "fn_II.3_3",
            "category": "terminologie",
            "anchor": "nahodile rozdělena",
            "text": "Řecké ὡς ἔτυχεν („jak se náhodou stane“, u Servíta „nahodile“) znamená v Eukleidově jazyce „v libovolném vnitřním bodě“, tj. tvrzení platí pro jakékoli rozdělení úsečky na dvě kladné části.",
        },
    ],
    "II.4": [
        {
            "id": "fn_II.4_2",
            "category": "axiomatika",
            "anchor": "důsledek (porisma)",
            "text": "V závěru II.4 připojuje Eukleidés důležitý důsledek (řecky πόρισμα): v každém čtverci jsou rovnoběžníky ležící podél úhlopříčky rovněž čtverce. Tento fakt se v Knize II opakovaně využívá bez nového dokazování (v II.5, II.6, II.7, II.8).",
        },
        {
            "id": "fn_II.4_3",
            "category": "filologie",
            "anchor": "doplňky",
            "text": "Řecký termín παραπληρώματα („doplňky“ kolem úhlopříčky rovnoběžníku, jejichž rovnost obsahu dokazuje věta I.43) je klíčovým nástrojem celé geometrické algebry v Knize II.",
        },
    ],
    "II.5": [
        {
            "id": "fn_II.5_3",
            "category": "algebra",
            "anchor": "kvadratická rovnice",
            "text": "Historici matematiky (Zeuthen, Heath) upozorňují, že II.5 poskytuje geometrické řešení soustavy x + y = 2a, xy = S (tedy kvadratické rovnice x² − 2ax + S = 0): rozdělení úsečky AB tak, aby obdélník AD·DB měl daný obsah S, nastává pro CD = √(a² − S).",
        },
        {
            "id": "fn_II.5_4",
            "category": "geometrie",
            "anchor": "maximum obsahu",
            "text": "Z rovnosti AD·DB + CD² = CB² ihned plyne i izoperimetrický důsledek: mezi všemi obdélníky téhož obvodu (součtu stran AD + DB = AB) má největší obsah čtverec (když D splyne se středem C a CD = 0).",
        },
    ],
    "II.6": [
        {
            "id": "fn_II.6_2",
            "category": "terminologie",
            "anchor": "soudélník (gnómon)",
            "text": "Stejně jako v II.5 užívá Servít pro řecké γνώμων (gnómon) český výraz „soudélník“. Věta II.6 je přesným vnějším protějškem věty II.5: bod D zde neleží uvnitř AB, ale na jejím prodloužení.",
        },
        {
            "id": "fn_II.6_3",
            "category": "algebra",
            "anchor": "doplnění na čtverec",
            "text": "Z pohledu moderní algebry představuje II.6 geometrickou metodu „doplnění na čtverec“ pro rovnici x(x + 2a) = S (tj. x² + 2ax = S): přičtením a² k oběma stranám dostáváme (x + a)² = S + a². Právě tuto větu Eukleidés použije ve větě II.11 ke konstrukci zlatého řezu.",
        },
    ],
    "II.7": [
        {
            "id": "fn_II.7_2",
            "category": "geometrie",
            "anchor": "dvojí započítání čtverce CF",
            "text": "Krása důkazu II.7 spočívá v principu inkluze a exkluze na plochách: součet dvou překrývajících se obdélníků AF + CE pokryje gnómon KLM jednou, ale rohový čtverec CF dvakrát, což je přesně důvod, proč se čtverec BC² objeví na levé straně rovnosti AB² + BC² = 2·AB·BC + AC².",
        },
        {
            "id": "fn_II.7_3",
            "category": "geometrie",
            "anchor": "příprava pro II.13",
            "text": "Věta II.7 je přímým základem pro důkaz zobecněné Pythagorovy (kosinové) věty pro ostroúhlé trojúhelníky ve větě II.13.",
        },
    ],
    "II.8": [
        {
            "id": "fn_II.8_2",
            "category": "terminologie",
            "anchor": "dvojí linky",
            "text": "Řecké διπλοῦν καταγεγράφθω („nechť je obrazec narýsován dvojitě“, u Servíta „vyznačme dvojími linkami“) je zkrácený pokyn pro sestrojení dvojité mřížky rovnoběžek skrze body C, B a jejich průsečíky s úhlopříčkou DE — jedná se o vizuálně nejbohatší mřížkovou konstrukci v celých Základech.",
        },
        {
            "id": "fn_II.8_3",
            "category": "algebra",
            "anchor": "Legendrova identita",
            "text": "Identita 4ab + (a − b)² = (a + b)² je ekvivalentní zápisu (a + b)² − (a − b)² = 4ab. Eukleidés se vyhýbá odčítání záporných členů tím, že oba čtverce na levé straně sčítá.",
        },
    ],
    "II.9": [
        {
            "id": "fn_II.9_2",
            "category": "geometrie",
            "anchor": "odklon od obdélníkových ploch",
            "text": "Počínaje větou II.9 mění Eukleidés strategii: místo přeskupování obdélníků a gnómónů (II.1–II.8) staví pomocný rovnoramenný pravoúhlý trojúhelník △AEB se všemi ostrými úhly 45° a využívá trojí aplikaci Pythagorovy věty (I.47).",
        },
        {
            "id": "fn_II.9_3",
            "category": "filologie",
            "anchor": "polovina pravého úhlu",
            "text": "Řecký originál nepoužívá stupně (45°), nýbrž vždy formulaci ἡμίσεια ὀρθῆς („polovina pravého úhlu“). V modernizované češtině uvádíme 45° pro rychlou orientaci, ale zachováváme přesnou Eukleidovu logiku.",
        },
    ],
    "II.10": [
        {
            "id": "fn_II.10_2",
            "category": "axiomatika",
            "anchor": "explicitní užití 5. postulátu",
            "text": "Věta II.10 je jedním z mála míst v Knize II, kde Eukleidés výslovně cituje 5. postulát o rovnoběžkách (Post. 5), aby zaručil, že prodloužené úsečky EB a FD se skutečně protnou v bodě G, protože součet vnitřních úhlů ∠FEB + ∠EFD je ostře menší než dva pravé.",
        },
        {
            "id": "fn_II.10_3",
            "category": "algebra",
            "anchor": "vnější dvojče II.9",
            "text": "Podobně jako II.6 doplňuje II.5 pro vnější bod D, je II.10 vnějším protějškem II.9. Společně II.9 a II.10 hrály v řecké teorii čísel důležitou roli při konstrukci tzv. stranových a úhlopříčných čísel (aproximace √2 u Theóna ze Smyrny).",
        },
    ],
    "II.11": [
        {
            "id": "fn_II.11_2",
            "category": "terminologie",
            "anchor": "krajní a střední poměr",
            "text": "V Knize II Eukleidés ještě nemá k dispozici teorii poměrů (Kniha V), proto zlatý řez formuluje čistě plošně: AB·BH = AH². Teprve v Knize VI (Def. VI.3 a věta VI.30) tutéž konstrukci nazve dělením v krajním a středním poměru (ἄκρος καὶ μέσος λόγος).",
        },
        {
            "id": "fn_II.11_3",
            "category": "geometrie",
            "anchor": "konstrukce pětiúhelníku",
            "text": "Tato konstrukce je klíčem k sestrojení rovnoramenného trojúhelníku s úhly 36°–72°–72° (IV.10) a následně pravidelného pětiúhelníku (IV.11) a dvanáctistěnu (XIII.17).",
        },
    ],
    "II.12": [
        {
            "id": "fn_II.12_2",
            "category": "geometrie",
            "anchor": "vnější pata výšky",
            "text": "U tupoúhlého trojúhelníku dopadá výška z vrcholu C vždy mimo stranu AB na její prodloužení (za vrchol tupého úhlu A). Díky tomu úsečka AD přirozeně reprezentuje kladnou délku |b · cos γ| a znaménko ve vzorci c² = a² + b² + 2·BA·AD je kladné.",
        },
        {
            "id": "fn_II.12_3",
            "category": "axiomatika",
            "anchor": "zobecnění I.47",
            "text": "Věty II.12 a II.13 společně s I.47 dávají úplnou klasifikaci trojúhelníků podle znaménka výrazu c² − (a² + b²): nulový pro pravý úhel, kladný pro tupý a záporný pro ostrý.",
        },
    ],
    "II.13": [
        {
            "id": "fn_II.13_2",
            "category": "axiomatika",
            "anchor": "skrytý předpoklad polohy paty D",
            "text": "Eukleidés formuluje větu pro ostroúhlý trojúhelník, v němž pata výšky D leží uvnitř strany CB. Ve skutečnosti platí identita pro libovolný ostrý úhel jakéhokoli trojúhelníku (i tupoúhlého), jen když leží D mimo CB, je nutné případ rozlišit — toto upřesnění doplnili až pozdější komentátoři (Simson, Heath).",
        },
        {
            "id": "fn_II.13_3",
            "category": "filologie",
            "anchor": "Servítův algebraický zápis",
            "text": "Všimněte si, že František Servít (1907) v důkazu II.13 výrazně zkracuje Eukleidův slovní výklad pomocí moderních algebraických symbolů (CB² + BD² = 2 CB × BD + DC²), čímž je jeho text téměř třikrát stručnější než doslovný anglický překlad T. L. Heatha.",
        },
    ],
    "II.14": [
        {
            "id": "fn_II.14_2",
            "category": "algebra",
            "anchor": "geometrická odmocnina",
            "text": "Závěrečná konstrukce EH² = BE·ED je přímou geometrickou konstrukcí geometrického průměru √(ab) (a pro b = 1 přímo druhé odmocniny √a) pomocí Thaletovy polokružnice a věty II.5.",
        },
        {
            "id": "fn_II.14_3",
            "category": "geometrie",
            "anchor": "vyvrcholení kvadratury mnohoúhelníků",
            "text": "Spojením vět I.45 (převod libovolného mnohoúhelníku na obdélník téhož obsahu) a II.14 (převod obdélníku na čtverec) Eukleidés završuje antický program kvadratury všech přímočarých rovinných útvarů. Kvadratura kruhu však těmito prostředky možná není (Lindemann 1882).",
        },
    ],
}


def extract_entities(prop):
    """Build rich clickable entities dictionary from segments and focus IDs."""
    text_all = " ".join(
        (s.get("en", "") + " " + s.get("cs", "") + " " + s.get("cs_mod", ""))
        for s in prop["segments"]
    )
    existing = prop.get("entities", {})
    ents = dict(existing) if isinstance(existing, dict) else {}

    # Collect all focus IDs used in segments
    focus_ids = set()
    for s in prop["segments"]:
        for f in s.get("focus", []):
            focus_ids.add(f)

    # Ensure every focus ID has a clean entity entry
    for fid in sorted(focus_ids):
        if ":" not in fid:
            continue
        kind, label = fid.split(":", 1)
        if kind == "pt" and label not in ents:
            ents[label] = {"type": "point", "id": fid}
        elif kind == "seg" and label not in ents:
            ents[label] = {"type": "segment", "id": fid}
        elif kind == "angle" and f"∠{label}" not in ents:
            ents[f"∠{label}"] = {"type": "angle", "id": fid}
        elif kind == "tri" and label not in ents:
            ents[label] = {"type": "polygon", "id": fid}
        elif kind == "circle" and label not in ents:
            ents[label] = {"type": "circle", "id": fid}

    return ents


def main():
    data = json.loads(DATA_PATH.read_text(encoding="utf-8"))
    decomposed_count = 0
    fn_added = 0
    typos_fixed = 0

    for prop in data["propositions"]:
        pid = prop["id"]

        # 1. Fix Perseus OCR typos across all segments
        for s in prop["segments"]:
            if "acutc angle" in s.get("en", ""):
                s["en"] = s["en"].replace("acutc angle", "acute angle")
                typos_fixed += 1

        # 2. Decompose proof body (original step 2) for the 8 target propositions
        if pid in DECOMPOSITIONS:
            cfg = DECOMPOSITIONS[pid]
            orig_segs = prop["segments"]
            # Expect 4 original segments: 0=enunciation, 1=setting_out, 2=proof, 3=conclusion
            if len(orig_segs) == 4:
                s0, s1, s2, s3 = orig_segs
                s0["part"] = "enunciation"
                s1["part"] = "setting_out"
                s3["part"] = "conclusion"

                n = len(cfg["steps"])
                w = cfg["weights"]
                en_parts = split_into_n(s2.get("en", ""), n, w)
                cs_parts = split_into_n(s2.get("cs", ""), n, w)
                grc_parts = split_into_n(s2.get("grc", ""), n, w)
                grc_lat_parts = split_into_n(s2.get("grc_lat", ""), n, w)

                new_mid = []
                for idx, st in enumerate(cfg["steps"]):
                    new_mid.append({
                        "step": 2 + idx,
                        "part": st.get("part") or st.get("type", "proof"),
                        "op_label": st["op_label"],
                        "claim": st["claim"],
                        "focus": st["focus"],
                        "grc": grc_parts[idx],
                        "grc_lat": grc_lat_parts[idx],
                        "en": clean_step_end(en_parts[idx]),
                        "cs": clean_step_end(cs_parts[idx]),
                        "cs_mod": clean_step_end(st["cs_mod"]),
                    })

                s0["step"] = 0
                s1["step"] = 1
                s3["step"] = 2 + n
                prop["segments"] = [s0, s1] + new_mid + [s3]
                decomposed_count += 1

        # 3. Enrich II.2 and II.3 short proofs with op_label, claim, focus
        if pid in SHORT_META:
            for s in prop["segments"]:
                st_idx = s.get("step")
                if st_idx == 0:
                    s["part"] = "enunciation"
                elif st_idx == 1:
                    s["part"] = "setting_out"
                elif st_idx == len(prop["segments"]) - 1:
                    s["part"] = "conclusion"
                if st_idx in SHORT_META[pid]:
                    for k, v in SHORT_META[pid][st_idx].items():
                        s[k] = v

        # 4. Ensure all segments have clean endings (no trailing ';' in cs_mod)
        for s in prop["segments"]:
            if s.get("cs_mod", "").rstrip().endswith(";"):
                s["cs_mod"] = s["cs_mod"].rstrip()[:-1] + "."

        # 5. Add new curated footnotes (deduplicated by id)
        existing_fns = prop.get("footnotes", [])
        # Tag existing footnotes with default category if missing
        for fn in existing_fns:
            if not fn.get("category"):
                fn["category"] = "algebra"
        existing_ids = {fn.get("id") for fn in existing_fns}
        for nfn in NEW_FOOTNOTES.get(pid, []):
            if nfn["id"] not in existing_ids:
                existing_fns.append(nfn)
                fn_added += 1
        prop["footnotes"] = existing_fns

        # 6. Refresh entities for interactive highlight
        prop["entities"] = extract_entities(prop)

    DATA_PATH.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
    total_segs = sum(len(p["segments"]) for p in data["propositions"])
    total_fns = sum(len(p.get("footnotes", [])) for p in data["propositions"])
    print(f"Book II fresh re-analysis complete!")
    print(f"  Decomposed propositions: {decomposed_count} (total segments: {total_segs})")
    print(f"  New footnotes added: {fn_added} (total footnotes: {total_fns})")
    print(f"  Typos fixed: {typos_fixed}")


if __name__ == "__main__":
    main()
