"""
Prompt-tuning benchmark & evaluation test suite for local Ollama model
`jirictrnacty/OpenEuroLLM-Czech-FIX:latest` on Euclid's Elements Book I, Prop I.3.

Tests 4 prompt variants with contextual step-by-step prompting
(enunciation + previous step original & modernized + current step)
and scores outputs automatically against modern Czech geometry criteria:
  1. Úsečka vs. přímka (length/comparison/endpoint heuristic -> úsečka!)
  2. Kružnice vs. kruh (drawn circle -> kružnice)
  3. Archaism elimination (ježto, buďtež, ležiž, odníti, odňata, jest, vykonati...)
  4. Geometric letter fidelity (required letters present, zero hallucinated letters)
  5. Clean format & fluency (no stray HTML/placeholders, sane length)
"""
import json
import os
import re
import time
import requests

OLLAMA_URL = "http://localhost:11434/api/generate"
MODEL = "jirictrnacty/OpenEuroLLM-Czech-FIX:latest"

os.makedirs("eval", exist_ok=True)

with open("data/book1_prop1_10_aligned.json", "r", encoding="utf-8") as f:
    DATASET = json.load(f)

PROP_I3 = [p for p in DATASET["propositions"] if p["id"] == "I.3"][0]

# Expected geometric identifiers & expectations per step of I.3
TEST_SPEC_I3 = [
    {
        "step_idx": 0,
        "part": "enunciation",
        "required_letters": [],
        "must_use_usecka": True,
        "must_use_kruznice": False,
        "forbid_primka": True,
    },
    {
        "step_idx": 1,
        "part": "setting_out",
        "required_letters": ["AB", "C"],
        "must_use_usecka": True,
        "must_use_kruznice": False,
        "forbid_primka": True,
    },
    {
        "step_idx": 2,
        "part": "construction",
        "required_letters": ["A", "AD", "C", "DEF"],
        "must_use_usecka": True,
        "must_use_kruznice": True,
        "forbid_primka": True,
    },
    {
        "step_idx": 3,
        "part": "proof",
        "required_letters": ["A", "DEF", "AE", "AD", "C"],
        "must_use_usecka": True,
        "must_use_kruznice": True,
        "forbid_primka": True,
    },
    {
        "step_idx": 4,
        "part": "conclusion",
        "required_letters": ["AB", "C", "AE"],
        "must_use_usecka": True,
        "must_use_kruznice": False,
        "forbid_primka": True,
    },
]

ARCHAISMS = [
    r"\bježto\b", r"\bbuďtež\b", r"\bbudiž\b", r"\bbuď\b", r"\bležiž\b",
    r"\bodníti\b", r"\bodňata\b", r"\bodejmi\b", r"\bjest\b", r"\bvykonati\b",
    r"\bnarýsujme\b", r"\bstřídavě\b", r"\btémuž\b", r"\bsestrojiti\b", r"\bzříditi\b"
]

ALLOWED_LETTERS_I3 = {"A", "B", "C", "D", "E", "F"}
ALLOWED_UPPER = {"I", "II", "III", "Q", "E", "F", "D", "QEF", "QED", "CN"}

VARIANTS = {
    "A_baseline": """Jsi odborný překladatel a didaktik geometrie. Modernizuješ český překlad Eukleidových Základů od Františka Servíta (1907) do srozumitelné, přesné současné češtiny.
Pravidla:
1. Převeď archaické obraty do přirozené moderní češtiny („přímka omezená“ -> „úsečka“, „ježto“ -> „protože“, „budiž“ -> „nechť je / sestrojme“).
2. PŘÍSNĚ ZACHOVEJ VŠECHNA GEOMETRICKÁ PÍSMENA A ZNAČKY (např. AB, C, AD, AE, DEF).
3. Buď stručný a přesný — věrně zachovej logiku Eukleidova kroku.
4. Pokud krok obsahuje důležitý archaický pojem nebo matematický posun, přidej krátkou poznámku pod čarou; jinak nech poznámku prázdnou.
5. Odpověz PŘESNĚ ve formátu:
MODERN: <modernizovaný český text>
NOTE: <krátká poznámka nebo prázdné>""",

    "B_segment_rule": """Jsi odborný překladatel a didaktik geometrie. Modernizuješ český překlad Eukleidových Základů od Františka Servíta (1907) do přesné současné školní češtiny.
ZÁSADNÍ TERMINOLOGICKÁ PRAVIDLA:
1. ROZLIŠENÍ ÚSEČKA vs. PŘÍMKA: Eukleidés i Servít říkají „přímka“ i tam, kde jde o konečnou úsečku. Pokud se u objektu mluví o délce, porovnání (větší/menší/nestejné), rovnosti délek, krajních bodech, spojnici nebo odříznutí části, MUSÍŠ přeložit jako „úsečka“ (nikoli „přímka“!). Slovo „přímka“ použij POUZE pro nekonečnou neomezenou přímku.
2. KRUŽNICE vs. KRUH: Rýsovaný obvod kruhu se středem a poloměrem překládej jako „kružnice“ (např. „kružnice DEF“), nikoli „kruh“.
3. PŘÍSNĚ ZACHOVEJ VŠECHNA GEOMETRICKÁ PÍSMENA (AB, C, AD, AE, DEF) podle anglické reference.
4. Odstraň archaismy (ježto, buďtež, ležiž, odníti, odňata, jest, vykonati) a piš přirozenou spisovnou češtinou se slovesy v určitém tvaru.
5. Odpověz PŘESNĚ ve formátu (pokud není poznámka, za NOTE: nic nepiš):
MODERN: <modernizovaný český text jednoho kroku>
NOTE: <volitelná krátká poznámka pod čarou, nebo prázdný řádek>""",

    "C_segment_glossary": """Jsi odborný překladatel a didaktik geometrie. Převádíš historický český překlad Eukleidových Základů (F. Servít, 1907) do čisté moderní české matematické terminologie.

ZÁVAZNÝ SLOVNÍK PŘEVODŮ:
- přímka (pokud má délku, je větší/menší, rovná se jiné, spojuje dva body nebo se z ní část odděluje) → úsečka (NIKDY nepiš „přímka“!)
- kruh (rýsovaný se středem a poloměrem) → kružnice
- nestejné (úsečky) → různě dlouhé / nestejně dlouhé
- odejmi / odníti / odňata → oddělme / oddělit / byla oddělena (nebo odříznout / nanést)
- buďtež / buď / ležiž → nechť jsou / nechť je / sestrojme (přiložme)
- ježto → protože
- jest → je
- což právě bylo vykonati → což bylo třeba sestrojit (Q.E.F.)

PRAVIDLA:
1. Vždy zkontroluj, zda věta mluví o délce či porovnání — pak jde o ÚSEČKU, nikdy o přímku.
2. Zachovej přesně všechna geometrická písmena podle předlohy a anglické reference.
3. Piš plynulou, gramaticky bezchybnou moderní češtinou (žádné chybějící sloveso „byla“ nebo archaické přechodníky).
4. Odpověz PŘESNĚ ve formátu (za NOTE: nepiš slovo „prázdné“ ani závorky, nech řádek prázdný pokud poznámka není nutná):
MODERN: <modernizovaný text kroku>
NOTE: <stručná poznámka k terminologii nebo prázdný řádek>""",

    "D_segment_fewshot": """Jsi odborný překladatel a didaktik geometrie. Převádíš historický český překlad Eukleidových Základů (F. Servít, 1907) do čisté moderní české matematické terminologie.

KLÍČOVÁ PRAVIDLA:
1. ÚSEČKA vs. PŘÍMKA: Pokud se o „přímce“ (EN: straight line) mluví v souvislosti s délkou, porovnáním (větší/menší/nestejné), rovností, poloměrem nebo oddělením části, v moderní češtině je to VŽDY **úsečka** — slovo „přímka“ v takovém kroku vůbec nepoužij!
2. KRUŽNICE: Rýsovaný kruh se středem a poloměrem je v moderní češtině **kružnice**.
3. ŽÁDNÉ ARCHAISMY: Nahraď „ježto“ (protože), „buďtež/buď/ležiž“ (nechť jsou / sestrojme), „odníti/odňata/odejmi“ (oddělit / byla oddělena / oddělme), „jest“ (je), „což bylo vykonati“ (což bylo třeba sestrojit).
4. PŘESNÁ PÍSMENA: Zachovej všechna geometrická písmena z předlohy a anglické reference beze změny.

PŘÍKLADY SPRÁVNÉHO PŘEVODU (z jiné věty I.1):
Vstup (Servít): „Danou přímkou omezenou buď AB. Ze středu A poloměrem AB buď narýsován kruh BCD.“
MODERN: Nechť je dána úsečka AB. Se středem A a poloměrem AB sestrojme kružnici BCD.
NOTE: Servítovo „přímka omezená“ odpovídá moderní úsečce a „kruh“ zde označuje kružnici.

Vstup (Servít): „A ježto bod A je středem kruhu CDB, AC je stejné s AB.“
MODERN: Protože bod A je středem kružnice CDB, má úsečka AC stejnou délku jako úsečka AB (AC = AB).
NOTE:

Odpověz PŘESNĚ ve formátu (za NOTE: nepiš slovo „prázdné“, nech jej prázdný):
MODERN: <modernizovaný text kroku>
NOTE: <krátká poznámka pod čarou nebo nic>""",

    "E_hybrid_strict": """Jsi odborný překladatel a didaktik geometrie. Modernizuješ český překlad Eukleidových Základů (F. Servít, 1907) do bezchybné současné školní češtiny.

ZÁSADNÍ PRAVIDLA:
1. ÚSEČKA vs. PŘÍMKA: Pokud se o „přímce“ (EN: straight line) mluví v souvislosti s délkou, porovnáním (větší/menší/nestejné), rovností délek, krajními body nebo oddělením části, MUSÍŠ přeložit jako **úsečka** (nikoli „přímka“). Slovo „přímka“ použij jen pro neomezenou nekonečnou přímku.
2. KRUŽNICE vs. KRUH: Rýsovaný kruh se středem a poloměrem překládej jako **kružnice** (např. „kružnice DEF“).
3. PŘESNÁ PÍSMENA BEZ DOPLŇOVÁNÍ: Zachovej přesně všechna geometrická označení podle předlohy a EN reference. Pokud je úsečka označena JEDINÝM písmenem (např. C), NIKDY k němu nepřidávej druhé písmeno (nepiš AC!). Nepřidávej geometrické polohy, které v originále nejsou.
4. BEZCHYBNÁ MODERNÍ ČEŠTINA: Odstraň archaismy (ježto → protože, buďtež → nechť jsou, ležiž → sestrojme/vycházej, odníti/odejmi → oddělit/oddělme, odňata → byla oddělena, jest → je, což bylo vykonati → což bylo třeba sestrojit). Dbej na správnou shodu podmětu s přísudkem („Jsou-li dány dvě úsečky“, „sestrojme“, „oddělme“).
5. Odpověz PŘESNĚ ve formátu (pokud není poznámka, za NOTE: nic nepiš):
MODERN: <modernizovaný český text jednoho kroku>
NOTE: <volitelná krátká poznámka pod čarou, nebo prázdný řádek>"""
}


def call_gemma(prompt: str) -> str:
    resp = requests.post(
        OLLAMA_URL,
        json={
            "model": MODEL,
            "prompt": prompt,
            "stream": False,
            "options": {"temperature": 0.1, "num_predict": 320},
        },
        timeout=120,
    )
    resp.raise_for_status()
    return resp.json().get("response", "").strip()


def parse_output(raw: str):
    m_mod = re.search(r"MODERN:\s*(.+?)(?:\nNOTE:|\Z)", raw, re.S)
    m_note = re.search(r"NOTE:\s*(.*)", raw, re.S)
    modern = re.sub(r"\s+", " ", m_mod.group(1)).strip() if m_mod else re.sub(r"\s+", " ", raw).strip()
    note = re.sub(r"\s+", " ", m_note.group(1)).strip() if m_note else ""
    if note.lower() in ("", "prázdné", "<prázdné>", "žádná", "žádná.", "-", "none", "nic"):
        note = ""
    return modern, note


def score_step(modern: str, note: str, spec: dict, raw_cs: str):
    issues = []
    score = 0

    # 1. Úsečka vs přímka (30 pts) — handles Czech declensions (úsečka/úsečce/úseček, přímka/přímce/přímek)
    primka_hits = re.findall(r"\bpřím(?:k\w*|c\w*|ek)\b", modern, re.I)
    usecka_hits = re.findall(r"\búseč(?:k\w*|c\w*|ek)\b", modern, re.I)
    s_seg = 30
    if spec["forbid_primka"] and primka_hits:
        s_seg -= min(25, 12 * len(primka_hits))
        issues.append(f"použito 'přímka' ({len(primka_hits)}×)")
    if spec["must_use_usecka"] and not usecka_hits:
        s_seg -= 15
        issues.append("chybí slovo 'úsečka'")
    score += max(0, s_seg)

    # 2. Kružnice vs kruh (10 pts)
    s_circ = 10
    if spec["must_use_kruznice"]:
        if re.search(r"\bkruh\w*", modern, re.I) and not re.search(r"\bkružnic\w*", modern, re.I):
            s_circ = 2
            issues.append("použito 'kruh' místo 'kružnice'")
        elif not re.search(r"\bkružnic\w*", modern, re.I):
            s_circ = 0
            issues.append("chybí zmínka o kružnici")
    score += s_circ

    # 3. Archaism elimination (20 pts)
    arch_found = []
    for pat in ARCHAISMS:
        m = re.search(pat, modern, re.I)
        if m:
            arch_found.append(m.group(0))
    s_arch = max(0, 20 - 7 * len(arch_found))
    if arch_found:
        issues.append(f"archaismy: {', '.join(arch_found)}")
    score += s_arch

    # 4. Geometric letter fidelity (25 pts)
    s_let = 25
    missing = [req for req in spec["required_letters"] if not re.search(rf"\b{req}\b", modern)]
    if missing:
        s_let -= min(20, 8 * len(missing))
        issues.append(f"chybí písmena: {', '.join(missing)}")
    # Check hallucinated uppercase geometric tokens
    found_toks = re.findall(r"\b[A-Z]{2,3}\b", modern)
    bad_toks = [t for t in found_toks if t not in ALLOWED_UPPER and any(c not in ALLOWED_LETTERS_I3 for c in t)]
    if bad_toks:
        s_let -= 15
        issues.append(f"halucinovaná písmena: {', '.join(bad_toks)}")
    score += max(0, s_let)

    # 5. Format & length sanity (15 pts)
    s_fmt = 15
    if re.search(r"<[^>]+>|prázdné", modern + " " + note, re.I):
        s_fmt -= 8
        issues.append("artefakt formátování (<...> / prázdné)")
    ratio = len(modern) / max(1, len(raw_cs))
    if ratio < 0.55 or ratio > 2.2:
        s_fmt -= 7
        issues.append(f"neobvyklá délka (poměr {ratio:.2f})")
    score += max(0, s_fmt)

    return score, issues


def run_benchmark():
    import sys
    only = set(sys.argv[1].split(",")) if len(sys.argv) > 1 else None
    enunc_cs = PROP_I3["segments"][0]["cs"]
    enunc_en = PROP_I3["segments"][0]["en"]
    all_results = {"model": MODEL, "proposition": "I.3", "variants": {}}
    if only and os.path.exists("eval/results_I3_variants.json"):
        with open("eval/results_I3_variants.json", "r", encoding="utf-8") as f:
            all_results = json.load(f)

    for vname, sys_prompt in VARIANTS.items():
        if only and vname not in only:
            continue
        print(f"\n=== Variant: {vname} ===", flush=True)
        prev_cs = None
        prev_mod = None
        v_steps = []
        v_total = 0
        t_v = time.time()

        for idx, seg in enumerate(PROP_I3["segments"]):
            spec = TEST_SPEC_I3[idx]
            ctx_prev = ""
            if prev_cs is not None:
                ctx_prev = (
                    f"Předchozí krok (Servít 1907): {prev_cs}\n"
                    f"Předchozí krok (modernizováno): {prev_mod}\n"
                )
            prompt = (
                f"{sys_prompt}\n\n"
                f"Věta: I.3 ({PROP_I3['title_cs']})\n"
                f"Zadání věty (Servít 1907): {enunc_cs}\n"
                f"Zadání věty (EN): {enunc_en}\n"
                f"{ctx_prev}"
                f"Aktuální krok [{seg['part']}] (Servít 1907): {seg['cs']}\n"
                f"Aktuální krok (EN reference): {seg['en']}\n\n"
                f"Výstup:"
            )
            t0 = time.time()
            raw = call_gemma(prompt)
            modern, note = parse_output(raw)
            sc, issues = score_step(modern, note, spec, seg["cs"])
            v_total += sc
            prev_cs = seg["cs"]
            prev_mod = modern

            v_steps.append({
                "step": idx,
                "part": seg["part"],
                "modern": modern,
                "note": note,
                "score": sc,
                "issues": issues,
                "seconds": round(time.time() - t0, 1),
            })
            iss_str = f" | ISSUES: {'; '.join(issues)}" if issues else " | OK"
            print(f"  s{idx} [{seg['part']:12s}] {sc:3d}/100 ({time.time()-t0:.1f}s): {modern}{iss_str}", flush=True)

        avg = round(v_total / len(PROP_I3["segments"]), 1)
        all_results["variants"][vname] = {
            "avg_score": avg,
            "total_score": v_total,
            "max_score": 500,
            "duration_s": round(time.time() - t_v, 1),
            "steps": v_steps,
        }
        print(f"--> {vname} AVG: {avg}/100 (total {v_total}/500 in {time.time()-t_v:.1f}s)", flush=True)

    with open("eval/results_I3_variants.json", "w", encoding="utf-8") as f:
        json.dump(all_results, f, ensure_ascii=False, indent=2)
    print("\nSaved eval/results_I3_variants.json")


if __name__ == "__main__":
    run_benchmark()
