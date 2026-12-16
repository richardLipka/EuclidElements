"""
Split Tesseract OCR of Servít 1907 Book IV (PDF pages 32L–37R) into
7 definitions + 16 individual propositions IV.1–IV.16 -> ocr_work/servit_raw_book4.json.
"""
import json
import re

ROMANS = [
    (1, "I"), (2, "II"), (3, "III"), (4, "IV"),
    (5, "V"), (6, "VI"), (7, "VII"), (8, "VIII"),
    (9, "IX"), (10, "X"), (11, "XI"), (12, "XII"),
    (13, "XIII"), (14, "XIV"), (15, "XV"), (16, "XVI"),
]


def clean_page(page_obj):
    key = f"{page_obj['pdf_page']}{page_obj['side']}"
    txt = page_obj["text"]
    lines = txt.splitlines()
    if lines and re.match(r"^\s*(?:\d{1,3}|di|oo|os|K7)\s*$", lines[0].strip(), re.I):
        lines = lines[1:]
    txt = "\n".join(lines).strip()

    if key == "32L":
        m = re.search(r"Kniha\s+čtvrtá\.", txt, re.I)
        if m:
            txt = txt[m.start():].strip()
        txt = re.sub(r"(?m)^\s*L\s*$", "I.", txt)
    if key == "32R":
        txt = re.sub(r"(?m)^\s*i\.\s*$", "II.", txt)
        txt = re.sub(r"(?m)^\s*I\.\s*$", "III.", txt)
    if key == "33L":
        txt = re.sub(r"(?m)^\s*JV\.,?\s*$", "IV.", txt)
    if key == "33R":
        txt = re.sub(r"(?m)^\s*VIL\.?\s*$", "VII.", txt)

    # Stop before Servít's appendix "Jiné důkazy." at the end of Book IV (p. 37L/37R)
    if key in ("37L", "37R"):
        m_app = re.search(r"(?m)^\s*Jiné\s+důkazy\.?", txt, re.I)
        if m_app:
            txt = txt[:m_app.start()].strip()
        m_fn = re.search(r"(?m)^\s*%\)\s+Že\s+je\s+též", txt, re.I)
        if m_fn:
            txt = txt[:m_fn.start()].strip()

    # Strip bottom numeric/asterisk footnotes and printer signatures ("5*", stray figure letters)
    txt = re.sub(r"(?m)^\s*(?:\d{1,2}\)|\*+\)|%\))\s+.*$", "", txt)
    txt = re.sub(r"(?m)^\s*\d+\*\s*$", "", txt)
    # Rejoin hyphenated line breaks
    txt = re.sub(r"-\s*\n\s*", "", txt)
    return txt.strip()


def main():
    p2 = json.load(open("ocr_work/raw_ocr_book3_p24_43.json", encoding="utf-8"))
    wanted = ["32L", "32R", "33L", "33R", "34L", "34R", "35L", "35R", "36L", "36R", "37L", "37R"]
    by_key = {f"{p['pdf_page']}{p['side']}": p for p in p2}
    chunks = [clean_page(by_key[k]) for k in wanted]
    full_text = "\n\n".join(chunks)

    with open("ocr_work/servit_book4_concat.txt", "w", encoding="utf-8") as f:
        f.write(full_text)

    positions = []
    cursor = 0
    for num, rom in ROMANS:
        pat = re.compile(rf"(?m)^\s*{re.escape(rom)}[.,]?\s*$")
        m = pat.search(full_text, cursor)
        if not m:
            raise RuntimeError(f"Could not find heading {rom}. (Prop IV.{num}) after offset {cursor}")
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
        print(f"Prop IV.{num:2d} ({rom:4s}): {len(body):4d} chars | {body[:65].replace(chr(10), ' ')}")

    with open("ocr_work/servit_raw_book4.json", "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, indent=2)
    print(f"Saved ocr_work/servit_raw_book4.json ({len(out['propositions'])} propositions)")


if __name__ == "__main__":
    main()
