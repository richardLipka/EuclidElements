"""
Split Tesseract OCR of Servít 1907 Book II (PDF pages 17L–21L) into individual
propositions II.1–II.14 -> ocr_work/servit_raw_book2.json.
"""
import json
import re

ROMANS = [
    (1, "I"), (2, "II"), (3, "III"), (4, "IV"), (5, "V"),
    (6, "VI"), (7, "VII"), (8, "VIII"), (9, "IX"), (10, "X"),
    (11, "XI"), (12, "XII"), (13, "XIII"), (14, "XIV"),
]


def clean_page(page_obj):
    key = f"{page_obj['pdf_page']}{page_obj['side']}"
    txt = page_obj["text"]
    # Remove top page number line
    lines = txt.splitlines()
    if lines and re.match(r"^\s*(?:\d{1,3}|di|oo|os)\s*$", lines[0].strip(), re.I):
        lines = lines[1:]
    txt = "\n".join(lines).strip()

    # Stop before Book III on 21L
    if key == "21L":
        m = re.search(r"\n\s*Kniha\s+třetí\.", txt, re.I)
        if m:
            txt = txt[:m.start()].strip()

    # Fix known OCR heading quirks in Book II
    if key == "17R":
        txt = re.sub(r"^\s*II\.\s*\n", "III.\n", txt, count=1)
    if key == "18R":
        txt = re.sub(r"(?m)^\s*VILl\.?\s*$", "VII.", txt)
    if key == "19L":
        txt = re.sub(r"(?m)^\s*VIII\s*$", "VIII.", txt)

    # Strip bottom algebraic footnotes ("1) ...", "10) ...", "11) ...", "*) ...")
    # that appear at the foot of pages after a horizontal rule / blank line
    txt = re.sub(r"(?m)^\s*(?:\d{1,2}\)|\*+\))\s+.*$", "", txt)

    # Rejoin hyphenated line breaks
    txt = re.sub(r"-\s*\n\s*", "", txt)
    return txt.strip()


def main():
    with open("ocr_work/raw_ocr_book2_p17_24.json", "r", encoding="utf-8") as f:
        pages = json.load(f)

    wanted_keys = {"17L", "17R", "18L", "18R", "19L", "19R", "20L", "20R", "21L"}
    chunks = []
    for p in pages:
        key = f"{p['pdf_page']}{p['side']}"
        if key in wanted_keys:
            chunks.append(clean_page(p))

    full_text = "\n\n".join(chunks)
    with open("ocr_work/servit_book2_concat.txt", "w", encoding="utf-8") as f:
        f.write(full_text)

    # Find each proposition heading in sequential order
    positions = []
    cursor = 0
    for num, rom in ROMANS:
        pat = re.compile(rf"(?m)^\s*{re.escape(rom)}\.?\s*$")
        m = pat.search(full_text, cursor)
        if not m:
            raise RuntimeError(f"Could not find heading {rom}. (Prop II.{num}) after offset {cursor}")
        positions.append((num, rom, m.start(), m.end()))
        cursor = m.end()

    out = {}
    for idx, (num, rom, start, end) in enumerate(positions):
        next_start = positions[idx + 1][2] if idx + 1 < len(positions) else len(full_text)
        body = full_text[end:next_start].strip()
        out[str(num)] = {
            "number": num,
            "roman": rom,
            "raw_ocr": body,
        }
        print(f"Prop II.{num:2d} ({rom:4s}): {len(body):4d} chars | {body[:70].replace(chr(10), ' ')}")

    with open("ocr_work/servit_raw_book2.json", "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, indent=2)
    print(f"Saved ocr_work/servit_raw_book2.json ({len(out)} propositions)")


if __name__ == "__main__":
    main()
