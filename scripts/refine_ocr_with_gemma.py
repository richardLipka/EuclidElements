"""
Enhanced paragraph-by-paragraph OCR refinement script using local Ollama model
`jirictrnacty/OpenEuroLLM-Czech-FIX`.

Improvements based on Book I & Book II audits:
  - Processes raw OCR in SMALL PARAGRAPH SEGMENTS (<= 500 chars) so the 8B model
    never summarizes or drops middle/final paragraphs (fixes I.47 and II.2/4-14 truncation).
  - Anchors each segment with the Perseus English reference and allowed geometric letters
    (A–P, 1–4 letter polygons) so the model does not hallucinate point names or swap ∠ and △.
  - Hard non-truncation guarantee: if the model still truncates (< 75% of raw paragraph)
    or hallucinates (> 155% of raw paragraph), falls back to deterministic OCR cleanup
    so ZERO paragraphs of Servít 1907 are ever lost.
"""
import json
import re
import sys
import time
import requests

OLLAMA_URL = "http://localhost:11434/api/generate"
MODEL = "jirictrnacty/OpenEuroLLM-Czech-FIX:latest"

SYSTEM_PROMPT = """Jsi odborný korektor historických českých matematických textů (překlad Eukleidových Základů od Františka Servíta z roku 1907).
Tvým úkolem je opravit CHYBY OCR (Tesseract) v JEDNOM krátkém odstavci.
Pravidla:
1. ZACHOVEJ původní Servítův jazyk z roku 1907 („ježto“, „budiž“, „pravoúhelník“, „přímka omezená“). NEMODERNIZUJ slovník a NIC NEZKRACUJ!
2. Použij přiložený seznam povolených písmen k ověření všech geometrických označení. NIKDY nezaměňuj symbol úhlu (∠) za trojúhelník (△)!
3. Oprav rozdělená/slepená slova a šum z obrázků. Vrať CELÝ odstavec ve stejné délce.
4. Vrať POUZE opravený český odstavec, bez komentářů a bez uvozovek."""


def extract_allowed_letters(en_text: str):
    toks = re.findall(r"\b[A-P]{1,4}\b", en_text)
    skip = {
        "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X",
        "XI", "XII", "XIII", "XIV", "Q", "E", "D", "F", "C", "N",
    }
    return sorted(set(ch for t in toks if t not in skip for ch in t))


def deterministic_ocr_clean(text: str) -> str:
    """Safe deterministic fallback cleaner if 8B model truncates a paragraph."""
    t = re.sub(r"-\s*\n\s*", "", text)
    t = re.sub(r"\s+", " ", t).strip()
    t = t.replace("—=", "=").replace("==", "=")
    t = re.sub(r"\s+([.,;:])", r"\1", t)
    return t


def split_into_small_chunks(raw_ocr: str, max_len: int = 520):
    """Split raw OCR into paragraph chunks <= max_len chars."""
    paras = [p.strip() for p in re.split(r"\n\s*\n+", raw_ocr.strip()) if p.strip()]
    chunks = []
    for p in paras:
        p_flat = re.sub(r"-\s*\n\s*", "", p)
        p_flat = re.sub(r"\s+", " ", p_flat).strip()
        if len(p_flat) <= max_len:
            chunks.append(p_flat)
        else:
            # Split long paragraph cleanly on sentence boundaries
            sents = re.split(r"(?<=[.!?])\s+", p_flat)
            cur = ""
            for s in sents:
                if cur and len(cur) + len(s) + 1 > max_len:
                    chunks.append(cur)
                    cur = s
                else:
                    cur = (cur + " " + s).strip() if cur else s
            if cur:
                chunks.append(cur)
    return chunks


def refine_single_chunk(chunk: str, prop_num: str, allowed_str: str) -> str:
    prompt = (
        f"{SYSTEM_PROMPT}\n"
        f"Věta: {prop_num} | Povolená písmena bodů/útvarů: {allowed_str}\n\n"
        f"--- SUROVÝ OCR ODSTAVEC ---\n{chunk}\n\n"
        f"--- OPRAVENÝ ČESKÝ ODSTAVEC ---"
    )
    for attempt in range(2):
        try:
            resp = requests.post(
                OLLAMA_URL,
                json={
                    "model": MODEL,
                    "prompt": prompt,
                    "stream": False,
                    "options": {
                        "temperature": 0.05 if attempt == 0 else 0.12,
                        "num_predict": max(300, int(len(chunk) * 1.4)),
                    },
                },
                timeout=120,
            )
            resp.raise_for_status()
            out = resp.json().get("response", "").strip()
            # Strip accidental markdown fences or prefix labels
            out = re.sub(r"^---.*?---\s*", "", out).strip()
            ratio = len(out) / max(1, len(chunk))
            if 0.75 <= ratio <= 1.55:
                return out
        except Exception:
            pass
    # Hard non-truncation fallback
    return deterministic_ocr_clean(chunk)


def refine_segment(raw_ocr: str, prop_num: str, en_ref: str = "") -> str:
    allowed = extract_allowed_letters(en_ref) if en_ref else []
    allowed_str = ", ".join(allowed) if allowed else "A-P"
    # Preserve original paragraph breaks by refining each raw paragraph separately
    raw_paras = [p.strip() for p in re.split(r"\n\s*\n+", raw_ocr.strip()) if p.strip()]
    refined_paras = []
    for rp in raw_paras:
        sub_chunks = split_into_small_chunks(rp, max_len=480)
        ref_subs = [refine_single_chunk(sc, prop_num, allowed_str) for sc in sub_chunks]
        refined_paras.append(" ".join(ref_subs))
    return "\n\n".join(refined_paras)
