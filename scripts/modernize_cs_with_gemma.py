"""
Contextual step-by-step Czech modernization of František Servít (1907)
using local Ollama model `jirictrnacty/OpenEuroLLM-Czech-FIX:latest`.

For each step, provides:
  - Proposition enunciation (zadání),
  - Previous step (original Servít + already modernized Czech),
  - Current step (Servít 1907 + English reference for geometric letter fidelity).
Optionally asks the model to add a brief footnote explaining archaic/mathematical terms.
"""
import json
import re
import sys
import time
import requests

OLLAMA_URL = "http://localhost:11434/api/generate"
MODEL = "jirictrnacty/OpenEuroLLM-Czech-FIX:latest"

SYSTEM_PROMPT = """Jsi odborný překladatel a didaktik geometrie. Modernizuješ český překlad Eukleidových Základů (F. Servít, 1907) do bezchybné současné školní češtiny.

ZÁSADNÍ PRAVIDLA:
1. ÚSEČKA vs. PŘÍMKA vs. STRANA: Pokud se o „přímce“ (EN: straight line) mluví v souvislosti s délkou, porovnáním (větší/menší/nestejné), rovností délek, krajními body nebo oddělením části, přelož ji jako **úsečka** (nikoli „přímka“). Slovo **strana** (trojúhelníku) a **základna** však ponech jako „strana“ / „základna“ (nenahrazuj je slovem „úsečka“!). Slovo „přímka“ použij jen pro neomezenou přímku a „polopřímka“ pro prodloužení z bodu na jednu stranu.
2. KRUŽNICE vs. KRUH: Rýsovaný kruh se středem a poloměrem překládej jako **kružnice** (např. „kružnice DEF“). Střed kružnice je vždy **střed**, NIKDY „těžiště“!
3. PŘESNÁ PÍSMENA A POJMY BEZ HALUCINACÍ: Zachovej přesně všechna geometrická označení podle předlohy a EN reference (včetně ∠ a △). Do obecného znění věty bez písmen žádná písmena nevkládej. Pokud je úsečka označena JEDINÝM písmenem (např. C), NIKDY k němu nepřidávej druhé písmeno (nepiš AC!). Nikdy nezaměňuj „rovnostranný“ (equilateral) za „rovnoramenný“ (isosceles), „rovný“ za „rovnoběžný“, ani „proti úhlu / subtending“ za „svírající úhel / containing“! U vět o obsazích (I.35–I.48) překládej „equal“ jako „mají stejný obsah / rovnají se obsahem“, NIKOLI „jsou shodné“! Nepřidávej anglické hranaté značky typu [C.N. 1] ani [Post. 3].
4. BEZCHYBNÁ MODERNÍ ČEŠTINA: Odstraň archaismy (ježto → protože, buďtež → nechť jsou, ležiž → sestrojme/vycházej, odníti/odejmi → oddělit/oddělme, odňata → byla oddělena, střídavě rovny → po řadě rovny, jest → je, což bylo vykonati → což bylo třeba sestrojit). Dbej na správnou shodu podmětu s přísudkem.
5. Odpověz PŘESNĚ ve formátu (pokud není poznámka, za NOTE: nic nepiš):
MODERN: <modernizovaný český text jednoho kroku>
NOTE: <volitelná krátká poznámka pod čarou, nebo prázdný řádek>"""


def call_gemma(prompt: str) -> str:
    resp = requests.post(
        OLLAMA_URL,
        json={
            "model": MODEL,
            "prompt": prompt,
            "stream": False,
            "options": {
                "temperature": 0.15,
                "num_predict": 1200,
            },
        },
        timeout=120,
    )
    resp.raise_for_status()
    return resp.json().get("response", "").strip()


def parse_response(raw: str, fallback_cs: str):
    m_mod = re.search(r"MODERN:\s*(.+?)(?:\nNOTE:|\Z)", raw, re.S)
    m_note = re.search(r"NOTE:\s*(.+)", raw, re.S)
    modern = m_mod.group(1).strip() if m_mod else raw.strip()
    modern = re.sub(r"\s+", " ", modern).strip()
    if not modern or len(modern) < 8:
        modern = fallback_cs
    note = m_note.group(1).strip() if m_note else ""
    note = re.sub(r"\s+", " ", note).strip()
    if note.lower() in ("", "žádná", "žádná.", "-", "none", "prázdné", "bez poznámky", "n/a"):
        note = ""
    return modern, note


def main():
    only = set(sys.argv[1].split(",")) if len(sys.argv) > 1 else None
    with open("data/book1_prop1_10_aligned.json", "r", encoding="utf-8") as f:
        data = json.load(f)

    t_start = time.time()
    total_steps = 0

    for prop in data["propositions"]:
        if only and prop["id"] not in only and str(prop["number"]) not in only:
            continue
        enunc_cs = prop["segments"][0]["cs"]
        enunc_en = prop["segments"][0]["en"]
        prev_cs = None
        prev_mod = None
        print(f"=== Modernizing {prop['id']} ({len(prop['segments'])} steps) ===", flush=True)

        for idx, seg in enumerate(prop["segments"]):
            ctx_prev = ""
            if prev_cs is not None:
                ctx_prev = (
                    f"Předchozí krok (Servít 1907): {prev_cs}\n"
                    f"Předchozí krok (modernizováno): {prev_mod}\n"
                )
            prompt = (
                f"{SYSTEM_PROMPT}\n\n"
                f"Věta: {prop['id']} ({prop['title_cs']})\n"
                f"Zadání věty (Servít 1907): {enunc_cs}\n"
                f"Zadání věty (EN): {enunc_en}\n"
                f"{ctx_prev}"
                f"Aktuální krok [{seg['part']}] (Servít 1907): {seg['cs']}\n"
                f"Aktuální krok (EN reference pro písmena): {seg['en']}\n\n"
                f"Vystup:"
            )
            t0 = time.time()
            raw = call_gemma(prompt)
            modern, note = parse_response(raw, seg["cs"])
            seg["cs_mod"] = modern
            if note:
                seg["cs_mod_note"] = note
            elif "cs_mod_note" in seg:
                del seg["cs_mod_note"]

            prev_cs = seg["cs"]
            prev_mod = modern
            total_steps += 1
            print(f"  step {idx} [{seg['part']}]: {time.time()-t0:.1f}s | {len(modern)} chars | note={'YES' if note else 'no'}", flush=True)

    with open("data/book1_prop1_10_aligned.json", "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)

    print(f"Done: modernized {total_steps} steps in {time.time()-t_start:.1f}s.")


if __name__ == "__main__":
    main()
