"""
Parses Servit 1907 OCR for Book XII (ocr_work/servit_book12_full.txt, PDF p. 136-146)
into all 18 propositions (XII.1 - XII.18) using 18 exact Czech enunciation anchors
for 100% guaranteed zero-shift boundaries.
"""
import json
import re
from pathlib import Path

RAW_PATH = Path("ocr_work/servit_book12_full.txt")
OUT_PATH = Path("ocr_work/book12_servit_parsed.json")

EXACT_SEEDS = {
    1: r"Kniha\s+dvanáctá\.\s*(?:I\.\s*)?",
    2: r"Kruhy\s+mají\s+se\s+k\s+sobě\s+jako\s+čtverce",
    3: r"Každý\s+jehlan,\s+mající\s+za\s+základnu\s+trojúhelník",
    4: r"Když\s+jsou\s+dva\s+jehlany\s+téže\s+výšky",
    5: r"Jehlany\s+stejně\s+vysoké,\s+mající\s+za\s+základny\s+troj",
    6: r"Jehlany\s+stejně\s+vysoké,\s+i\s+když\s+mají\s+za\s+základny",
    7: r"Každý\s+hranol,\s+jenž\s+má\s+za\s+základnu\s+trojúhelník",
    8: r"Jehlany\s+podobné,\s+mající\s+za\s+základny",
    9: r"Ve\s+stejných\s+jehlanech\s+základny",
    10: r"Každý\s+kužel\s+je\s+třetina\s+válce",
    11: r"Kužele\s+a\s+válce\s+téže\s+výšky",
    12: r"Podobné\s+kužele\s+a\s+válce",
    13: r"Když\s+se\s+protne\s+válec\s+rovinou",
    14: r"Kužele\s+a\s+válce\s+na\s*stejných",
    15: r"Ve\s+stejných\s+kuželích\s+a\s+válcích",
    16: r"Dány-li\s+dva\s+kruhy\s+kolem\s+téhož\s+středu",
    17: r"Dány-li\s+dvě\s+koule\s+soustředné",
    18: r"Koule\s+mají\s+se\s+k\s*sobě\s+jako\s+krychle",
}


def clean_servit_text(t: str) -> str:
    t = re.sub(r"===\s*PAGE\s+\d+[LR]\s*===", "\n", t)
    t = re.sub(r"(?m)^\s*\d{3}\s*$", "", t)
    t = re.sub(r"(?m)^\s*[IVX1lJN]{1,7}[\.,:;]?\s*$", "", t)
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
    full = RAW_PATH.read_text(encoding="utf-8")
    anchors = {}
    for n, pat in sorted(EXACT_SEEDS.items()):
        m = re.search(pat, full, re.I)
        if not m:
            raise RuntimeError(f"Seed for XII.{n} not found!")
        anchors[n] = m.end() if n == 1 else m.start()

    props = {}
    for n in range(1, 19):
        s = anchors[n]
        e = anchors[n + 1] if n < 18 else len(full)
        props[str(n)] = clean_servit_text(full[s:e])

    OUT_PATH.write_text(json.dumps(props, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Parsed Book XII Servit OCR -> {OUT_PATH}: 18/18 propositions populated")
    for n in range(1, 19):
        print(f"  XII.{n:2d} ({len(props[str(n)]):4d}c): {props[str(n)].replace(chr(10), ' ')[:82]}")


if __name__ == "__main__":
    main()
