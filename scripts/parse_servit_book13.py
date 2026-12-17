"""
Parses Servit 1907 OCR for Book XIII (ocr_work/servit_book13_full.txt, PDF p. 146-157)
into all 18 propositions (XIII.1 - XIII.18) using 18 exact Czech enunciation anchors
and terminating cleanly before 'doplňky ke kn. X.'.
"""
import json
import re
from pathlib import Path

RAW_PATH = Path("ocr_work/servit_book13_full.txt")
OUT_PATH = Path("ocr_work/book13_servit_parsed.json")

EXACT_SEEDS = {
    1: r"Když\s+se\s+rozdělí\s+přímka\s+poměrem\s+krajním\s*a\s+střed",
    2: r"Když\s+je\s+čtverec\s+přímky\s+pateronásobkem",
    3: r"Když\s+se\s*rozdělí\s+přímka\s+poměrem\s+krajním\s+a\s+středním,\s+čtverec\s+menší",
    4: r"Když\s+se\s+přímka\s+rozdělí\s+poměrem\s+krajním\s+a\s+střed-?\s*ním,\s+součet\s+čtverců",
    5: r"Když\s+se\s+přímka\s+rozdělí\s+poměrem\s+krajním\s+a\s+střed-?\s*ním\s+a\s+připojí",
    6: r"Když\s+se\s+přímka\s+změrná\s+rozdělí\s+poměrem",
    7: r"Když\s+jsou\s+v\s+stejnostranném\s+pětiúhelníku",
    8: r"Když\s+jsou\s+v\.\s*pětiúhelníku\s+stejnostranném",
    9: r"Když\s+se\s+sečtou\s+strana\s+šestiúhelníku",
    10: r"Když\s+se\s+do\s+kruhu\s+vpíše\s+pětiúhělník",
    11: r"Když\s+se\s+do\s+kruhu,\s+jehož\s+průměr\s+je\s+změrný",
    12: r"Když\s+se\s+vpíše\s*do\s*kruhu\s*trojúh",
    13: r"Sestroj\s*jehlan\s*a\s*opiš",
    14: r"Sestroj\s+osmistěn\s+a\s+opiš",
    15: r"Sestroj\s+krychli\s+a\s+opiš",
    16: r"Sestroj\s+dvacetistěn\s+a\s+opiš",
    17: r"Sestav\s+dvanáctistěn\s+a\s+opiš",
    18: r"Urči\s+hrany\s+těch\s+pěti\s+útvarův",
}


def clean_servit_text(t: str) -> str:
    t = re.sub(r"===\s*PAGE\s+\d+[LR]\s*===", "\n", t)
    t = re.sub(r"(?m)^\s*\d{3}\s*$", "", t)
    t = re.sub(r"(?m)^\s*[IVX1lJNU]{1,7}[\.,:;]?\s*[^\w\n]{0,3}$", "", t)
    t = re.sub(r"-\s*\n\s*", "", t)
    t = t.replace("|", " ").replace("—=", " = ").replace("==", " = ").replace("><", " × ")
    t = t.replace("“", "„").replace("”", "“")
    t = t.replace("Sestrojjehlanaopišdanoukulíadokaž", "Sestroj jehlan a opiš danou kulí a dokaž")
    t = t.replace("vpíšedokruhutrojúhfhelníkstejnostranný", "vpíše do kruhu trojúhelník stejnostranný")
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
    end_m = re.search(r"doplňky\s+ke\s+kn\.\s*X", raw, re.I)
    full = raw[:end_m.start()] if end_m else raw

    anchors = {}
    for n, pat in sorted(EXACT_SEEDS.items()):
        m = re.search(pat, full, re.I)
        if not m:
            raise RuntimeError(f"Seed for XIII.{n} not found!")
        anchors[n] = m.start()

    props = {}
    for n in range(1, 19):
        s = anchors[n]
        e = anchors[n + 1] if n < 18 else len(full)
        props[str(n)] = clean_servit_text(full[s:e])

    OUT_PATH.write_text(json.dumps(props, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Parsed Book XIII Servit OCR -> {OUT_PATH}: 18/18 propositions populated")
    for n in range(1, 19):
        print(f"  XIII.{n:2d} ({len(props[str(n)]):4d}c): {props[str(n)].replace(chr(10), ' ')[:82]}")


if __name__ == "__main__":
    main()
