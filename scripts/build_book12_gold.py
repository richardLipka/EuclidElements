"""
Builds data/book12_aligned.json — Complete Book XII of Euclid's Elements
(Method of Exhaustion: Circles, Pyramids, Cones, Cylinders & Spheres — 18 Propositions XII.1-XII.18).
"""
import json
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from greek_translit import transliterate_greek

PERSEUS_PATH = Path("data/book12_grc_eng.json")
SERVIT_PATH = Path("ocr_work/book12_servit_parsed.json")
OUT_PATH = Path("data/book12_aligned.json")


def int_to_rom(n: int) -> str:
    vals = [(10, "X"), (9, "IX"), (5, "V"), (4, "IV"), (1, "I")]
    out = ""
    for k, s in vals:
        while n >= k:
            out += s
            n -= k
    return out


TITLES_CS = {
    1: "Podobné mnohoúhelníky vepsané do kruhů mají se k sobě jako čtverce nad jejich průměry.",
    2: "Obsahy kruhů mají se k sobě jako čtverce nad jejich průměry (S₁ : S₂ = d₁² : d₂²).",
    3: "Každý trojboký jehlan lze rozdělit na dva shodné podobné trojboké jehlany a dva rovnoobjemové hranoly, jejichž součet je větší než polovina jehlanu.",
    4: "Dělí-li se dva trojboké jehlany o stejné výšce podle XII.3, mají se součty jejich hranolů k sobě jako obsahy základen obou jehlanů.",
    5: "Objemy trojbokých jehlanů o stejné výšce mají se k sobě jako obsahy jejich základen (V₁ : V₂ = S₁ : S₂).",
    6: "Objemy mnohoúhelníkových jehlanů o stejné výšce mají se k sobě jako obsahy jejich základen.",
    7: "Každý trojboký hranol lze rozložit na tři rovnoobjemové trojboké jehlany (důsledek: objem jehlanu je třetinou objemu hranolu, V = ⅓ S·h).",
    8: "Objemy podobných trojbokých (a mnohoúhelníkových) jehlanů mají se k sobě v trojnásobném poměru odpovídajících hran (V₁ : V₂ = a₁³ : a₂³).",
    9: "V trojbokých jehlanech stejného objemu jsou obsahy základen nepřímo úměrné výškám (V₁ = V₂ ⇔ S₁ : S₂ = h₂ : h₁).",
    10: "Objem každého kužele je třetinou objemu válce na téže základně a o téže výšce (V = ⅓ πr²h).",
    11: "Objemy kuželů a válců o stejné výšce mají se k sobě jako obsahy jejich kruhových základen (V₁ : V₂ = S₁ : S₂).",
    12: "Objemy podobných kuželů a válců mají se k sobě v trojnásobném poměru průměrů jejich základen (V₁ : V₂ = d₁³ : d₂³).",
    13: "Protne-li rovina rovnoběžná s podstavami válec, dělí jeho objem v témže poměru jako jeho osu.",
    14: "Objemy kuželů a válců na stejných základnách mají se k sobě jako jejich výšky (V₁ : V₂ = h₁ : h₂).",
    15: "V kuželech a válcích stejného objemu jsou obsahy základen nepřímo úměrné výškám (V₁ = V₂ ⇔ S₁ : S₂ = h₂ : h₁).",
    16: "Do většího ze dvou soustředných kruhů vepsati pravidelný sudostranný mnohoúhelník, který se nedotýká menšího kruhu.",
    17: "Do větší ze dvou soustředných koulí vepsati mnohostěn, který se nedotýká povrchu menší koule.",
    18: "Objemy koulí mají se k sobě v trojnásobném poměru jejich průměrů (V₁ : V₂ = d₁³ : d₂³).",
}

LANDMARK_NOTES = {
    2: ("Obsah kruhu S ~ d² metodou vyčerpání (XII.2)", "První slavná aplikace Eudoxovy metody vyčerpání (přes X.1): zdvojnásobováním počtu stran vepsaného mnohoúhelníku (4, 8, 16, 32, …) se rozdíl klesající pod jakoukoli danou mez zmenšuje o více než polovinu, odkud dvojitým důkazem sporem plyne S₁ : S₂ = d₁² : d₂²."),
    7: ("Objem jehlanu V = ⅓ S·h (XII.7)", "Jeden z nejkrásnějších prostorových důkazů v celých Základech: bez použití integrálního počtu rozloží Eukleidés trojboký hranol na přesně tři jehlany téhož objemu (pomocí XII.5), takže každý jehlan má přesně třetinu objemu hranolu!"),
    10: ("Objem kužele V = ⅓ válce (XII.10)", "Eudoxův důkaz, který Archimédés vyzdvihoval jako jeden z vrcholů antické matematiky: vyčerpáním kruhové základny pravidelnými mnohoúhelníky přenáší vztah V_jehlan = ⅓ V_hranol (XII.7) na kužel a válec."),
    12: ("Kubický poměr podobných kuželů a válců (XII.12)", "S využitím XII.2, XII.8 a vyčerpání (X.1) dokazuje kubický zákon škálování objemů rotačních těles: zdvojnásobení poloměru i výšky zvětší objem 8krát."),
    17: ("Mnohostěn mezi soustřednými koulemi (XII.17)", "Mistrovská prostorová konstrukce „pásového“ mnohostěnu ze soustředných kruhů (XII.16), který leží přísně mezi povrchy dvou soustředných koulí — klíčové lemma pro XII.18."),
    18: ("Kubický zákon objemů koulí V ~ d³ (XII.18)", "Velkolepé vyvrcholení Knihy XII: koule jsou k sobě v trojnásobném poměru svých průměrů (V₁ : V₂ = d₁³ : d₂³). Archimédés později doplnil přesnou konstantu π/6."),
}


def tool_for_prop(n: int) -> str:
    if n <= 2:
        return "circleExhaust"
    if n <= 9:
        return "pyramidVol"
    if n <= 15:
        return "coneCylinder"
    return "sphereVol"


def extract_en_citations(en_text: str, self_id: str) -> list:
    refs, seen = [], set()
    for br in re.findall(r"\[([^\]]+)\]", en_text):
        for m in re.finditer(r"\b(XII|XI|X|IX|VIII|VII|VI|V|IV|III|II|I)\.\s*(Def|Post|C\.\s*N)\.?\s*(\d{1,2})\b", br, re.I):
            bk, kind, num = m.group(1).upper(), m.group(2).replace(" ", ""), int(m.group(3))
            k = "Post" if kind.lower().startswith("post") else ("C.N" if kind.lower().startswith("c.") else "Def")
            cid = f"{bk}.{k}.{num}" if bk in ("I", "II") else f"{k}.{bk}.{num}"
            if cid not in seen:
                seen.add(cid)
                refs.append(cid)
        for m in re.finditer(r"\b(XII|XI|X|IX|VIII|VII|VI|V|IV|III|II|I)\.\s*(\d{1,3})\b(?!\s*(?:Def|Post|C\.\s*N))", br):
            cid = f"{m.group(1)}.{int(m.group(2))}"
            if cid != self_id and cid not in seen:
                seen.add(cid)
                refs.append(cid)
    return refs


def extract_prop_symbols(en_text: str):
    cleaned = re.sub(r"\[[^\]]*\]", " ", en_text)
    cleaned = re.sub(r"\bQ\.\s*E\.\s*[DF]\.?", " ", cleaned)
    skip = {"I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "Q", "A"}
    if re.search(r"\bA\s*,|\b(?:point|line|circle|cone|cylinder|sphere|pyramid|prism)\s+A\b", cleaned):
        skip.discard("A")
    toks = re.findall(r"\b([A-U]{1,5})\b", cleaned)
    segs, polys, circs, pts = [], [], [], set()
    seen_s = set()
    for t in toks:
        if t in skip:
            continue
        if len(t) in (3, 4, 5):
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
    def fix_rom_cite(m):
        bk, tail = m.group(1), m.group(2)
        fixed = tail.lower().replace("1", "i").replace("r", "i").replace("m", "iii").replace("n", "ii")
        return f"{bk}{fixed}"
    t = re.sub(r"(\b(?:XII|XI|X|IX|VIII|VII|VI|V|IV|III|II|I)\.\s*)([xviXVLlC1rmn]{2,8})(?=\s*[\.\),;])", fix_rom_cite, t)
    t = re.sub(r"\b\d{1,2}\*", "", t)
    t = re.sub(r"\s*(?:Jiné\s+důkazy|Jinak\.|Doplňky|Dodatek|Kn\.\s+[IVX]+).*$", "", t)
    t = re.sub(r"([a-záčďéěíňóřšťúůýž])-\s+([a-záčďéěíňóřšťúůýž])", r"\1\2", t)
    return re.sub(r"\s+", " ", t).strip()


def align_servit_to_steps(raw_text: str, n_steps: int) -> list:
    if not raw_text:
        return [""] * n_steps
    full = sanitize_cs(raw_text)
    set_open = re.search(
        r"(?<=[.\?!])\s+(?=(?:Nuže\s+)?(?:Buďtež|Buďte|Budiž|Buď|Dána|Danou|Danými|Dané|Daným|Dvěma|Třemi|Mějme|Měj|Mysleme|Kružnice|Kruhy|Kužele|Válce|Koule|Jehlany|Hranol|Nechť)\b)",
        full,
    )
    if set_open and set_open.start() >= 22:
        enunc = full[:set_open.start()].strip()
        rest = full[set_open.end():].strip()
    else:
        sents = re.split(r"(?<=[.\?!])\s+", full)
        enunc = sents[0].strip() if sents else full
        rest = " ".join(sents[1:]).strip() if len(sents) > 1 else ""

    m_claim = re.search(r"(?:pravím,\s*že|má\s+se\s+(?:tedy|do|k)|mají\s+se\s+tedy)[^.]*\.", rest, re.I)
    if m_claim and m_claim.end() < len(rest) - 18:
        setting = rest[:m_claim.end()].strip()
        body = rest[m_claim.end():].strip()
    else:
        sents = re.split(r"(?<=[.\?!])\s+", rest)
        setting = sents[0].strip() if sents else ""
        body = " ".join(sents[1:]).strip() if len(sents) > 1 else ""

    m_qed = re.search(r"([^.]*což\s+(?:právě\s+)?bylo\s+(?:dokázati|vykonati|provésti)[^.]*\.?)\s*$", body, re.I)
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

    propositions = []
    for n in range(1, 19):
        k = str(n)
        pid = f"XII.{n}"
        rom = int_to_rom(n)
        grc_paras = raw["grc"][k]["paragraphs"]
        en_paras = raw["eng"][k]["paragraphs"]
        en_full = " ".join(en_paras)
        title_en = en_paras[0] if en_paras else f"Proposition XII.{n}"
        title_cs = TITLES_CS[n]
        kind = "construction" if n in (16, 17) or re.search(r"Q\.\s*E\.\s*F\.", en_full) else "theorem"
        dom_tool = tool_for_prop(n)

        pts, segs, polys = extract_prop_symbols(en_full)
        en_cites = extract_en_citations(en_full, pid)

        s_raw = servit_map.get(k, "")
        n_steps = 5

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

        step_defs = [
            ("enunciation", f"Znění věty ({pid})", title_cs[:90], init_focus, [dom_tool],
             cs_parts[0] or title_cs, title_cs),
            ("setting_out", f"Zadání útvarů / těles ({sym_intro})", f"Dány útvary {sym_intro}", init_focus, [dom_tool],
             cs_parts[1] or f"Nechť jsou dány útvary {sym_intro}.",
             f"Nechť jsou dány útvary či tělesa {sym_intro}{cite_str(step_cites[1])}. Dokážeme požadovaný poměr obsahů či objemů podle {pid}."),
            ("construction", "Vepsání aproximujících mnohoúhelníků / hranolů", f"Aproximace pomocí {sym_rest or sym_intro}", mid_focus, [dom_tool, "exhaustion"],
             cs_parts[2] or f"Vepišme aproximující mnohoúhelníky či hranoly ({sym_rest or sym_intro}).",
             f"Vepišme do daných útvarů postupně zjemňované mnohoúhelníky či hranoly ({sym_rest or sym_intro}){cite_str(step_cites[2])}, takže zbytek klesne pod libovolnou danou mez (X.1)."),
            ("proof", f"Dvojitý důkaz sporem — vyčerpání ({pid})", f"Odvození pomocí {', '.join(step_cites[3][:4]) or dom_tool}", all_focus, [dom_tool, "exhaustion"],
             cs_parts[3] or f"Dvojitým důkazem sporem metodou vyčerpání plyne {pid}.",
             f"Kdyby požadovaný poměr neplatil (byl větší nebo menší), vedlo by zjemnění aproximace podle principu vyčerpání{cite_str(step_cites[3])} ke sporu s nerovností mezi {sym_intro}."),
            ("conclusion", f"Závěr ({pid})", title_cs[:85], init_focus, [dom_tool],
             cs_parts[4] if len(cs_parts[4]) >= 16 else "Což právě bylo dokázati.",
             f"Tím je věta {pid} dokázána{cite_str(step_cites[4])}: {title_cs[0].lower() + title_cs[1:]}"),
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
            footnotes.append({
                "step": 0,
                "source": f"Metoda vyčerpání · {pid}",
                "text": "Věta využívá Eudoxovu metodu vyčerpání (X.1) k rigoróznímu důkazu poměrů obsahů a objemů bez pojmu nevlastní limity.",
            })

        neg = [
            "Dvojitý důkaz sporem (vyčerpání) předpokládá existenci čtvrté úměrné veličiny a Archimedův axiom (Def.V.4, X.1)."
        ]

        propositions.append({
            "id": pid,
            "book": 12,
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
                "explicit": en_cites if en_cites else ["X.1"],
                "hidden_or_axiomatic": ["X.1 (princip vyčerpání)", "Existence čtvrté úměrné pro objemy/obsahy"],
            },
            "footnotes": footnotes,
            "segments": segments,
        })

    out = {
        "book": 12,
        "meta": {
            "title_cs": "Kniha XII — Metoda vyčerpání (obsahy kruhů, objemy jehlanů, kuželů, válců a koulí)",
            "title_en": "Book XII — Method of Exhaustion (Areas of Circles; Volumes of Pyramids, Cones, Cylinders & Spheres)",
            "sources": {
                "grc": "J. L. Heiberg, Euclidis Elementa (PerseusDL)",
                "en": "T. L. Heath, The Thirteen Books of Euclid's Elements (PerseusDL)",
                "cs": "František Servít, Eukleidovy Základy (1907), str. 271–295",
            },
        },
        "foundations": {
            "definitions": [],
            "postulates": [],
            "common_notions": [],
        },
        "propositions": propositions,
    }

    OUT_PATH.write_text(json.dumps(out, ensure_ascii=False, indent=2), encoding="utf-8")
    total_segs = sum(len(p["segments"]) for p in propositions)
    total_fns = sum(len(p["footnotes"]) for p in propositions)
    print(f"Built {OUT_PATH}: 0 defs, {len(propositions)} props, {total_segs} segments, {total_fns} footnotes.")


if __name__ == "__main__":
    build()
