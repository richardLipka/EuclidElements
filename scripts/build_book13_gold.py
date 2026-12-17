"""
Builds data/book13_aligned.json — Complete Book XIII of Euclid's Elements
(Golden Ratio, Regular Polygons & the Five Platonic Solids — 18 Propositions XIII.1-XIII.18).
"""
import json
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from greek_translit import transliterate_greek

PERSEUS_PATH = Path("data/book13_grc_eng.json")
SERVIT_PATH = Path("ocr_work/book13_servit_parsed.json")
OUT_PATH = Path("data/book13_aligned.json")


def int_to_rom(n: int) -> str:
    vals = [(10, "X"), (9, "IX"), (5, "V"), (4, "IV"), (1, "I")]
    out = ""
    for k, s in vals:
        while n >= k:
            out += s
            n -= k
    return out


TITLES_CS = {
    1: "Je-li úsečka rozdělena vnějším a středním poměrem (zlatý řez), rovná se čtverec větší části zvětšené o polovinu celé pětinásobku čtverce poloviny celé.",
    2: "Obrácení XIII.1: rovná-li se čtverec úsečky pětinásobku čtverce její části, rozdělí dvojnásobek této části úsečku vnějším a středním poměrem.",
    3: "Je-li úsečka rozdělena zlatým řezem, rovná se čtverec menší části zvětšené o polovinu větší části pětinásobku čtverce poloviny větší části.",
    4: "Je-li úsečka rozdělena zlatým řezem, rovná se součet čtverců celé úsečky a menší části trojnásobku čtverce větší části (a² + b² = 3x²).",
    5: "Připojí-li se k úsečce rozdělené zlatým řezem úsečka rovná větší části, je celá nová úsečka rovněž rozdělena zlatým řezem.",
    6: "Je-li racionální úsečka rozdělena zlatým řezem, každá z obou jejích částí je iracionální úsečnice (apotoma).",
    7: "Jsou-li tři úhly rovnostranného pětiúhelníku sobě rovny, je pětiúhelník pravidelný (rovnoúhlý).",
    8: "Úhlopříčky pravidelného pětiúhelníku se navzájem protínají ve zlatém řezu a jejich větší části se rovnají straně pětiúhelníku.",
    9: "Složí-li se strana pravidelného šestiúhelníku a desetiúhelníku vepsaných do téhož kruhu, je celek rozdělen zlatým řezem a větší částí je strana šestiúhelníku.",
    10: "Čtverec strany pravidelného pětiúhelníku vepsaného do kruhu se rovná součtu čtverců stran šestiúhelníku a desetiúhelníku vepsaných do téhož kruhu (s₅² = s₆² + s₁₀²).",
    11: "Strana pravidelného pětiúhelníku vepsaného do kruhu o racionálním průměru je iracionální menší úsečka (minor, X.76).",
    12: "Čtverec strany rovnostranného trojúhelníku vepsaného do kruhu se rovná trojnásobku čtverce poloměru kruhu (s₃² = 3R²).",
    13: "Sestrojiti pravidelný čtyřstěn (jehlan), opsati mu danou kouli a dokázati, že čtverec průměru koule je půldruhanásobkem čtverce hrany (d² = 3/2 · a₄²).",
    14: "Sestrojiti pravidelný osmistěn (oktaedr), opsati mu danou kouli a dokázati, že čtverec průměru koule je dvojnásobkem čtverce hrany (d² = 2 · a₈²).",
    15: "Sestrojiti krychli (pravidelný šestistěn), opsati jí danou kouli a dokázati, že čtverec průměru koule je trojnásobkem čtverce hrany (d² = 3 · a₆²).",
    16: "Sestrojiti pravidelný dvacetistěn (ikosaedr), opsati mu danou kouli a dokázati, že jeho hrana je iracionální menší úsečka (minor).",
    17: "Sestrojiti pravidelný dvanáctistěn (dodekaedr), opsati mu danou kouli a dokázati, že jeho hrana je iracionální úsečnice (apotoma).",
    18: "Porovnati hrany všech pěti Platónských těles vepsaných do téže koule (v jediném půlkruhu) a dokázati, že kromě těchto pěti neexistuje žádný jiný pravidelný mnohostěn.",
}

LANDMARK_NOTES = {
    1: ("Zlatý řez a pětinásobek čtverce poloviny (XIII.1)", "První z šesti identit zlatého řezu (XIII.1–6), jež tvoří algebraicko-geometrický aparát pro výpočet hran pětiúhelníku, dvacetistěnu a dvanáctistěnu: (x + a/2)² = 5(a/2)²."),
    6: ("Zlatý řez a Kniha X — úsečnice (XIII.6)", "Nádherné propojení Knihy X a Knihy XIII: rozdělením racionální úsečky ve zlatém řezu vznikají iracionální úsečnice (apotomy) tvaru a(√5 − 1)/2."),
    10: ("Pythagorův vztah pěti-, šesti- a desetiúhelníku (XIII.10)", "Slavná věta s₅² = s₆² + s₁₀²: strany pravidelného 5-, 6- a 10-úhelníku v tomtéž kruhu tvoří přesně pravoúhlý trojúhelník!"),
    13: ("1. Platónské těleso — pravidelný čtyřstěn (XIII.13)", "Hrana čtyřstěnu vepsaného do koule o průměru d splňuje a₄ = d·√(2/3), tedy d² = (3/2)·a₄²."),
    14: ("2. Platónské těleso — pravidelný osmistěn (XIII.14)", "Hrana osmistěnu vepsaného do koule o průměru d splňuje a₈ = d/√2, tedy d² = 2·a₈²."),
    15: ("3. Platónské těleso — krychle (XIII.15)", "Hrana krychle vepsané do koule o průměru d splňuje a₆ = d/√3, tedy d² = 3·a₆²."),
    16: ("4. Platónské těleso — pravidelný dvacetistěn (XIII.16)", "Vrcholná 3D konstrukce: dva rovnoběžné pootočené pravidelné pětiúhelníky + dva polární vrcholy. Hrana je podle X.76 iracionální menší úsečka (minor)."),
    17: ("5. Platónské těleso — pravidelný dvanáctistěn (XIII.17)", "Eukleidés staví 12 pětiúhelníkových „střech“ nad stěnami krychle vepsané do koule (XIII.15)! Hrana je zlatým řezem hrany krychle — iracionální úsečnice (apotoma, XIII.6)."),
    18: ("Velké finále Základů — jen 5 Platónských těles (XIII.18)", "Všechny 5 hran v jediném půlkruhu (a₄ > a₈ > a₆ > a₂₀ > a₁₂) a slavný důkaz z XI.21 (součet stěnových úhlů < 360°): z trojúhelníků lze v jednom vrcholu spojit 3, 4 nebo 5 (čtyřstěn, osmistěn, dvacetistěn), ze čtverců jen 3 (krychle), z pětiúhelníků jen 3 (dvanáctistěn), ze šestiúhelníků už 3·120° = 360° → ŽÁDNÉ DALŠÍ NEEXISTUJÍ!"),
}


def tool_for_prop(n: int) -> str:
    if n <= 6:
        return "goldenIdent"
    if n <= 12:
        return "pentHexDec"
    if n <= 17:
        return "platonicSolid"
    return "fiveSolids"


def extract_en_citations(en_text: str, self_id: str) -> list:
    refs, seen = [], set()
    for br in re.findall(r"\[([^\]]+)\]", en_text):
        for m in re.finditer(r"\b(XIII|XII|XI|X|IX|VIII|VII|VI|V|IV|III|II|I)\.\s*(Def|Post|C\.\s*N)\.?\s*(\d{1,2})\b", br, re.I):
            bk, kind, num = m.group(1).upper(), m.group(2).replace(" ", ""), int(m.group(3))
            k = "Post" if kind.lower().startswith("post") else ("C.N" if kind.lower().startswith("c.") else "Def")
            cid = f"{bk}.{k}.{num}" if bk in ("I", "II") else f"{k}.{bk}.{num}"
            if cid not in seen:
                seen.add(cid)
                refs.append(cid)
        for m in re.finditer(r"\b(XIII|XII|XI|X|IX|VIII|VII|VI|V|IV|III|II|I)\.\s*(\d{1,3})\b(?!\s*(?:Def|Post|C\.\s*N))", br):
            cid = f"{m.group(1)}.{int(m.group(2))}"
            if cid != self_id and cid not in seen:
                seen.add(cid)
                refs.append(cid)
    return refs


def extract_prop_symbols(en_text: str):
    cleaned = re.sub(r"\[[^\]]*\]", " ", en_text)
    cleaned = re.sub(r"\bQ\.\s*E\.\s*[DF]\.?", " ", cleaned)
    skip = {"I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "Q", "A"}
    if re.search(r"\bA\s*,|\b(?:point|line|angle|circle|sphere|cube|pyramid)\s+A\b", cleaned):
        skip.discard("A")
    toks = re.findall(r"\b([A-U]{1,5})\b", cleaned)
    segs, polys, pts = [], [], set()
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
    t = re.sub(r"(\b(?:XIII|XII|XI|X|IX|VIII|VII|VI|V|IV|III|II|I)\.\s*)([xviXVLlC1rmn]{2,8})(?=\s*[\.\),;])", fix_rom_cite, t)
    t = re.sub(r"\b\d{1,2}\*", "", t)
    t = re.sub(r"\s*(?:Jiné\s+důkazy|Jinak\.|Doplňky|Dodatek|Kn\.\s+[IVX]+).*$", "", t)
    t = re.sub(r"([a-záčďéěíňóřšťúůýž])-\s+([a-záčďéěíňóřšťúůýž])", r"\1\2", t)
    return re.sub(r"\s+", " ", t).strip()


def align_servit_to_steps(raw_text: str, n_steps: int) -> list:
    if not raw_text:
        return [""] * n_steps
    full = sanitize_cs(raw_text)
    set_open = re.search(
        r"(?<=[.\?!])\s+(?=(?:Nuže\s+)?(?:Buďtež|Buďte|Budiž|Buď|Dána|Danou|Danými|Dané|Daným|Dvěma|Mějme|Měj|Mysleme|V\s+pětiúhelníku|V\s+kruhu|Nechť|Sestrojme)\b)",
        full,
    )
    if set_open and set_open.start() >= 22:
        enunc = full[:set_open.start()].strip()
        rest = full[set_open.end():].strip()
    else:
        sents = re.split(r"(?<=[.\?!])\s+", full)
        enunc = sents[0].strip() if sents else full
        rest = " ".join(sents[1:]).strip() if len(sents) > 1 else ""

    m_claim = re.search(r"(?:pravím,\s*že|má\s+se\s+(?:tedy|sestrojiti|vyložiti)|mají\s+se\s+tedy)[^.]*\.", rest, re.I)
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
        pid = f"XIII.{n}"
        rom = int_to_rom(n)
        grc_paras = raw["grc"][k]["paragraphs"]
        en_paras = raw["eng"][k]["paragraphs"]
        en_full = " ".join(en_paras)
        title_en = en_paras[0] if en_paras else f"Proposition XIII.{n}"
        title_cs = TITLES_CS[n]
        kind = "construction" if n >= 13 or re.search(r"Q\.\s*E\.\s*F\.", en_full) else "theorem"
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
            ("setting_out", f"Zadání ({sym_intro})", f"Dány útvary {sym_intro}", init_focus, [dom_tool],
             cs_parts[1] or f"Nechť jsou dány útvary {sym_intro}.",
             f"Nechť jsou dány úsečky, mnohoúhelníky či koule {sym_intro}{cite_str(step_cites[1])}. Sestrojíme a dokážeme požadovanou vlastnost podle {pid}."),
            ("construction", "Konstrukce nad zlatým řezem / v kouli", f"Pomocné body a hrany {sym_rest or sym_intro}", mid_focus, [dom_tool, "compass"],
             cs_parts[2] or f"Sestrojme pomocné body, úsečky a stěny ({sym_rest or sym_intro}).",
             f"Sestrojme pomocné kružnice, kolmice a hrany ({sym_rest or sym_intro}){cite_str(step_cites[2])}, jež určují vrcholy pravidelného útvaru či Platónského tělesa."),
            ("proof", f"Důkaz a výpočet hrany ({pid})", f"Odvození pomocí {', '.join(step_cites[3][:4]) or dom_tool}", all_focus, [dom_tool],
             cs_parts[3] or f"Z vlastností zlatého řezu a prostorové geometrie plyne {pid}.",
             f"S využitím předchozích vět{cite_str(step_cites[3])} ověříme shodnost všech stěn i vrcholů na kouli a určíme přesný poměr hrany k průměru ({sym_intro})."),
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
                "source": f"Zlatý řez & Platónská tělesa · {pid}",
                "text": "Kniha XIII spojuje teorii zlatého řezu (II.11, VI.30), iracionál Knihy X a stereometrii Knihy XI v konstrukci pěti pravidelných Platónských těles.",
            })

        neg = [
            "Podle XI.21 musí součet stěnových úhlů v každém vrcholu pravidelného mnohostěnu být přísně menší než 360° — proto existuje právě pět Platónských těles."
            if n >= 13 else
            "Úsečka musí být dělena vnějším a středním poměrem (zlatý řez φ = (1 + √5)/2, VI.Def.3)."
        ]

        propositions.append({
            "id": pid,
            "book": 13,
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
                "explicit": en_cites if en_cites else ["VI.30"],
                "hidden_or_axiomatic": ["XI.21 (součet stěnových úhlů < 360°)" if n >= 13 else "Def.VI.3 (zlatý řez)"],
            },
            "footnotes": footnotes,
            "segments": segments,
        })

    out = {
        "book": 13,
        "meta": {
            "title_cs": "Kniha XIII — Zlatý řez, pravidelné mnohoúhelníky a pět Platónských těles",
            "title_en": "Book XIII — Golden Ratio, Regular Polygons & the Five Platonic Solids",
            "sources": {
                "grc": "J. L. Heiberg, Euclidis Elementa (PerseusDL)",
                "en": "T. L. Heath, The Thirteen Books of Euclid's Elements (PerseusDL)",
                "cs": "František Servít, Eukleidovy Základy (1907), str. 285–315",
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
