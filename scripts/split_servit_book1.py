"""
Combines raw Tesseract OCR of Book I (p.7R from XI. through p.16/17 up to Kniha druhá)
and splits Servít 1907 into Propositions 11..48 (XI..XLVIII), saving ocr_work/servit_raw_11_48.json.
"""
import json
import re

with open("ocr_work/raw_ocr_book1_p4_9.json", "r", encoding="utf-8") as f:
    p4_9 = json.load(f)
with open("ocr_work/raw_ocr_book1_p8_15.json", "r", encoding="utf-8") as f:
    p8_15 = json.load(f)
with open("ocr_work/raw_ocr_book1_p16_17.json", "r", encoding="utf-8") as f:
    p16_17 = json.load(f)

p7R = [p["text"] for p in p4_9 if p["pdf_page"] == 7 and p["side"] == "R"][0]
xi_idx = p7R.find("\nXI.\n")
if xi_idx < 0:
    xi_idx = p7R.find("XI.\n")

full_text = p7R[xi_idx:] + "\n\n" + "\n\n".join(p["text"] for p in p8_15) + "\n\n" + "\n\n".join(p["text"] for p in p16_17)

b2_m = re.search(r"Kniha druhá|KNIHA DRUHÁ|O dělení přímek", full_text)
if b2_m:
    full_text = full_text[:b2_m.start()]
# Also stop before Book II's Prop I if heading was OCR-corrupted after XLVIII
m_xlviii = re.search(r"(?m)^\s*XLVIII\.", full_text)
if m_xlviii:
    m_b2_i = re.search(r"(?m)^\s*I\.\s*$", full_text[m_xlviii.end():])
    if m_b2_i:
        full_text = full_text[:m_xlviii.end() + m_b2_i.start()]

# Normalize known OCR quirks in Roman numeral headings ONLY on standalone lines
full_text = re.sub(r"(?m)^\s*XX\s+XVIII\.?\s*$", "XXXVIII.", full_text)
full_text = re.sub(r"(?m)^\s*XL\.?\s*\n+(?=V každém rovnoběžníku doplňky)", "XLIII.\n\n", full_text)
full_text = re.sub(r"(?m)^\s*XLVIL\.?\s*$", "XLVII.", full_text)

# Inspect all headings from XLV onward to make sure XLVI, XLVII, XLVIII match cleanly
m_xlv = re.search(r"(?m)^\s*XLV\.\s*$", full_text)
if m_xlv:
    tail = full_text[m_xlv.start():]
    print("=== TAIL HEADINGS AFTER XLV ===")
    for line in tail.splitlines():
        s = line.strip()
        if re.match(r"^[IVXL1l\|\s\.]{2,12}$", s) and any(c in s for c in "XLVI"):
            print("  TAIL LINE:", repr(s))

# Normalize any OCR quirk in XLVI..XLVIII
full_text = re.sub(r"(?m)^\s*XL\s*VI\.?\s*$", "XLVI.", full_text)
full_text = re.sub(r"(?m)^\s*XL\s*VII\.?\s*$", "XLVII.", full_text)
full_text = re.sub(r"(?m)^\s*XL\s*VIII\.?\s*$", "XLVIII.", full_text)

ROMAN = {
    11: "XI", 12: "XII", 13: "XIII", 14: "XIV", 15: "XV",
    16: "XVI", 17: "XVII", 18: "XVIII", 19: "XIX", 20: "XX",
    21: "XXI", 22: "XXII", 23: "XXIII", 24: "XXIV", 25: "XXV",
    26: "XXVI", 27: "XXVII", 28: "XXVIII", 29: "XXIX", 30: "XXX",
    31: "XXXI", 32: "XXXII", 33: "XXXIII", 34: "XXXIV", 35: "XXXV",
    36: "XXXVI", 37: "XXXVII", 38: "XXXVIII", 39: "XXXIX", 40: "XL",
    41: "XLI", 42: "XLII", 43: "XLIII", 44: "XLIV", 45: "XLV",
    46: "XLVI", 47: "XLVII", 48: "XLVIII"
}

positions = []
cursor = 0
for n in range(11, 49):
    rom = ROMAN[n]
    pat = re.compile(rf"(?m)^\s*{rom}\.?\s*$")
    m = pat.search(full_text, cursor)
    if not m:
        print(f"MISSING heading {n} ({rom}) after offset {cursor}!")
    else:
        positions.append((n, rom, m.start(), m.end()))
        cursor = m.end()

print(f"Matched {len(positions)} / 38 headings.")
raw_props = {}
for i, (n, rom, st, en) in enumerate(positions):
    next_st = positions[i + 1][2] if i + 1 < len(positions) else len(full_text)
    chunk = full_text[st:next_st].strip()
    raw_props[str(n)] = {
        "number": n,
        "roman": rom,
        "raw_ocr": chunk
    }
    first = chunk.replace("\n", " ")[:90]
    print(f"  I.{n:2d} ({rom:7s}): {len(chunk):4d} chars | {first}")

with open("ocr_work/servit_raw_11_48.json", "w", encoding="utf-8") as f:
    json.dump(raw_props, f, ensure_ascii=False, indent=2)
print("Saved ocr_work/servit_raw_11_48.json")
