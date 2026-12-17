"""
Parses Servit 1907 OCR for Book XI (ocr_work/servit_book11_concat.txt, PDF p. 122R-139R)
into all 39 propositions (XI.1 - XI.39) with strict Czech enunciation seeds +
monotonic Roman numeral matching + QED verification.
"""
import json
import re
from pathlib import Path

RAW_PATH = Path("ocr_work/servit_book11_concat.txt")
OUT_PATH = Path("ocr_work/book11_servit_parsed.json")


def int_to_rom(n: int) -> str:
    vals = [(40, "XL"), (10, "X"), (9, "IX"), (5, "V"), (4, "IV"), (1, "I")]
    out = ""
    for k, s in vals:
        while n >= k:
            out += s
            n -= k
    return out


def rom_fuzzy_re(rom: str) -> str:
    m = {"I": "[I1lJt|!]", "V": "[VU]", "X": "[XN]", "L": "[LI1]"}
    body = "".join(m.get(ch, ch) for ch in rom)
    return rf"(?m)^[^\n\w]{{0,4}}{body}[\.,:;]?\s*[^\w\n]{{0,3}}$"


EXACT_SEEDS = {
    3: r"Když\s+se\s+dvě\s+roviny\s+navzájem\s+protínají",
    7: r"Když\s+jsou\s+dvě\s+přímky\s+rovnoběžné\s+a\s+vytkne\s+se",
    9: r"Přímky\s+s\s+touž\s+přímkou\s+rovnoběžné",
    13: r"V\s+témž\s+bodě\s+na\s+téže\s+rovině\s+nepostavíš",
    16: r"Když\s+dvě\s+roviny\s+rovnoběžné\s+protíná\s+nějaká|Když\s+dvě\s+rovnoběžné\s+roviny\s+protíná",
    23: r"Ze\s+tří\s+rovinných\s+úhlů,\s+z\s+nichžto\s+dva",
    33: r"Podobná\s+tělesa\s+rovnoběžnostěnná\s+mají\s+se|Podobné\s+rovnoběžnostěny\s+mají\s+se",
    36: r"Jsou-li\s+tři\s+přímky\s+\(spojitě\)\s+úměrné",
}


def clean_servit_text(t: str) -> str:
    t = re.sub(r"===\s*PAGE\s+\d+[LR]\s*===", "\n", t)
    t = re.sub(r"(?m)^\s*\d{3}\s*$", "", t)
    t = re.sub(r"-\s*\n\s*", "", t)
    t = t.replace("|", " ").replace("—=", " = ").replace("==", " = ").replace("><", " × ")
    t = t.replace("“", "„").replace("”", "“")
    paras = []
    for blk in re.split(r"\n\s*\n+", t):
        s = re.sub(r"\s+", " ", blk).strip()
        if len(s) < 6 and not re.search(r"[a-záéíóúůýčďěňřšťž]{3,}", s, re.I):
            continue
        if s:
            paras.append(s)
    return "\n\n".join(paras)


def main():
    raw = RAW_PATH.read_text(encoding="utf-8")
    i1 = raw.find("Kniha jedenáctá.")
    i2 = raw.find("Kniha dvanáctá.")
    b11 = raw[max(0, i1):i2 if i2 > 0 else len(raw)]
    body_start = b11.find("Dvanáctistěn")
    body = b11[max(0, body_start):]

    anchors = {}
    for n, pat in sorted(EXACT_SEEDS.items()):
        m = re.search(pat, body, re.I)
        if m:
            anchors[n] = (m.start(), m.start())

    # Pass 1: exact standalone Roman numeral headings strictly within neighbor bounds
    for n in range(1, 40):
        if n in anchors:
            continue
        left_n = max((k for k in anchors if k < n), default=None)
        right_n = min((k for k in anchors if k > n), default=None)
        lo = anchors[left_n][1] if left_n is not None else 0
        hi = anchors[right_n][0] if right_n is not None else len(body)
        window = body[lo:hi]
        rom = int_to_rom(n)
        m = re.search(rf"(?m)^\s*{rom}\.\s*$", window)
        if m:
            anchors[n] = (lo + m.start(), lo + m.end())

    # Pass 2: fuzzy Roman headings inside remaining bounded windows
    for n in range(1, 40):
        if n in anchors:
            continue
        left_n = max((k for k in anchors if k < n), default=None)
        right_n = min((k for k in anchors if k > n), default=None)
        lo = anchors[left_n][1] if left_n is not None else 0
        hi = anchors[right_n][0] if right_n is not None else len(body)
        window = body[lo:hi]
        rom = int_to_rom(n)
        m = re.search(rom_fuzzy_re(rom), window)
        if not m:
            m = re.search(rf"(?m)^\s*{rom}[\.,]\s+[A-ZÁČĎÉĚÍŇÓŘŠŤÚŮÝŽ]", window)
        if m:
            anchors[n] = (lo + m.start(), lo + m.end())

    # Pass 3: split remaining gaps strictly after Servit QED/QEF endings
    qed_re = re.compile(r"což\s+(?:právě\s+)?bylo\s+(?:dokázati|vykonati|provésti)[^\n]*", re.I)
    for _ in range(3):
        ordered = sorted(anchors.keys())
        for idx in range(len(ordered)):
            a = ordered[idx]
            b = ordered[idx + 1] if idx + 1 < len(ordered) else 40
            if b - a <= 1:
                continue
            lo = anchors[a][1]
            hi = anchors[b][0] if b <= 39 else len(body)
            window = body[lo:hi]
            qeds = [m.end() for m in qed_re.finditer(window)]
            need = b - a - 1
            if len(qeds) >= need:
                for j in range(need):
                    cut = lo + qeds[j]
                    anchors[a + 1 + j] = (cut, cut)

    ordered = sorted(anchors.keys())
    props = {}
    for n in range(1, 40):
        if n in anchors:
            s_idx = anchors[n][1]
            next_ns = [k for k in ordered if k > n]
            e_idx = anchors[next_ns[0]][0] if next_ns else len(body)
            props[str(n)] = clean_servit_text(body[s_idx:e_idx])
        else:
            props[str(n)] = ""

    OUT_PATH.write_text(json.dumps(props, ensure_ascii=False, indent=2), encoding="utf-8")
    non_empty = sum(1 for n in range(1, 40) if len(props[str(n)]) > 80)
    print(f"Parsed Book XI Servit OCR -> {OUT_PATH}: {non_empty}/39 propositions populated")
    for n in range(1, 40):
        print(f"  XI.{n:2d} ({len(props[str(n)]):4d}c): {props[str(n)].replace(chr(10), ' ')[:82]}")


if __name__ == "__main__":
    main()
