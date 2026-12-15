"""
Split Tesseract OCR of Servít 1907 Book III (PDF pages 21L–32L) into
11 definitions + 37 individual propositions III.1–III.37 -> ocr_work/servit_raw_book3.json.
"""
import json
import re

ROMANS = [
    (1, "I"), (2, "II"), (3, "III"), (4, "IV"), (5, "V"),
    (6, "VI"), (7, "VII"), (8, "VIII"), (9, "IX"), (10, "X"),
    (11, "XI"), (12, "XII"), (13, "XIII"), (14, "XIV"), (15, "XV"),
    (16, "XVI"), (17, "XVII"), (18, "XVIII"), (19, "XIX"), (20, "XX"),
    (21, "XXI"), (22, "XXII"), (23, "XXIII"), (24, "XXIV"), (25, "XXV"),
    (26, "XXVI"), (27, "XXVII"), (28, "XXVIII"), (29, "XXIX"), (30, "XXX"),
    (31, "XXXI"), (32, "XXXII"), (33, "XXXIII"), (34, "XXXIV"), (35, "XXXV"),
    (36, "XXXVI"), (37, "XXXVII"),
]


def clean_page(page_obj):
    key = f"{page_obj['pdf_page']}{page_obj['side']}"
    txt = page_obj["text"]
    lines = txt.splitlines()
    if lines and re.match(r"^\s*(?:\d{1,3}|di|oo|os)\s*$", lines[0].strip(), re.I):
        lines = lines[1:]
    txt = "\n".join(lines).strip()

    if key == "21L":
        m = re.search(r"Kniha\s+třetí\.", txt, re.I)
        if m:
            txt = txt[m.start():].strip()

    if key == "32L":
        m = re.search(r"\n\s*Kniha\s+čtvrtá\.", txt, re.I)
        if m:
            txt = txt[:m.start()].strip()

    # Fix known OCR Roman heading quirks in Book III
    if key == "22L":
        txt = re.sub(r"(?m)^\s*II\.?\s*$", "III.", txt, count=1)
    if key == "26R":
        txt = re.sub(r"(?m)^\s*XVII\.?\s*$", "XVIII.", txt, count=1)
    if key == "28R":
        txt = re.sub(r"(?m)^\s*XXVII[,.]?\s*$", "XXVII.", txt)
        txt = re.sub(r"(?m)^\s*XXVIIH\.?\s*$", "XXVIII.", txt)

    # Strip bottom numeric/asterisk footnotes
    txt = re.sub(r"(?m)^\s*(?:\d{1,2}\)|\*+\))\s+.*$", "", txt)
    # Rejoin hyphenated line breaks
    txt = re.sub(r"-\s*\n\s*", "", txt)
    return txt.strip()


def main():
    p1 = json.load(open("ocr_work/raw_ocr_book2_p17_24.json", encoding="utf-8"))
    p2 = json.load(open("ocr_work/raw_ocr_book3_p24_43.json", encoding="utf-8"))
    pages = [x for x in p1 if x["pdf_page"] < 24] + p2

    wanted = [
        "21L", "21R", "22L", "22R", "23L", "23R", "24L", "24R",
        "25L", "25R", "26L", "26R", "27L", "27R", "28L", "28R",
        "29L", "29R", "30L", "30R", "31L", "31R", "32L",
    ]
    by_key = {f"{p['pdf_page']}{p['side']}": p for p in pages}
    chunks = [clean_page(by_key[k]) for k in wanted]
    full_text = "\n\n".join(chunks)

    with open("ocr_work/servit_book3_concat.txt", "w", encoding="utf-8") as f:
        f.write(full_text)

    # Find each proposition heading in sequential order
    positions = []
    cursor = 0
    for num, rom in ROMANS:
        pat = re.compile(rf"(?m)^\s*{re.escape(rom)}[.,]?\s*$")
        m = pat.search(full_text, cursor)
        if not m:
            raise RuntimeError(f"Could not find heading {rom}. (Prop III.{num}) after offset {cursor}")
        positions.append((num, rom, m.start(), m.end()))
        cursor = m.end()

    defs_raw = full_text[:positions[0][2]].strip()
    out = {"definitions_raw": defs_raw, "propositions": {}}
    for idx, (num, rom, start, end) in enumerate(positions):
        next_start = positions[idx + 1][2] if idx + 1 < len(positions) else len(full_text)
        body = full_text[end:next_start].strip()
        out["propositions"][str(num)] = {
            "number": num,
            "roman": rom,
            "raw_ocr": body,
        }
        print(f"Prop III.{num:2d} ({rom:6s}): {len(body):4d} chars | {body[:65].replace(chr(10), ' ')}")

    with open("ocr_work/servit_raw_book3.json", "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, indent=2)
    print(f"Saved ocr_work/servit_raw_book3.json ({len(out['propositions'])} propositions)")


if __name__ == "__main__":
    main()
