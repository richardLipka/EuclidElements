"""
Shared, book-independent Servít 1907 OCR cleaning utilities for Books I–XIII.

Prevents recurring edition-wide issues:
  - Trailing Servít appendices ("Jiné důkazy.", "Dodatek.", "Kn. II. IV.") attached to the last proposition of a book.
  - Bottom page footnotes ("1) ...", "*) ...", "%) ...") and printer sheet signatures ("5*", "6*").
  - Stray 1–9 character diagram letter lines that break paragraph/conclusion splitting.
"""
import re

# Patterns that start a non-Euclid appendix / scholium block at the end of a book
APPENDIX_START_RE = re.compile(
    r"(?m)^\s*(?:Jiné\s+důkazy|Dodatek|Přídavek|Poznámky\s+k\s+knize)\.?\s*$",
    re.I,
)

# Bottom-of-page Servít footnotes and sheet signatures
FOOTNOTE_LINE_RE = re.compile(r"(?m)^\s*(?:\d{1,2}\)|\*+\)|%\))\s+.*$")
SIGNATURE_LINE_RE = re.compile(r"(?m)^\s*\d{1,2}\*\s*$")


def strip_servit_appendices_and_noise(txt: str) -> str:
    """Clean a raw Servít 1907 OCR page or proposition block."""
    if not txt:
        return ""
    # 1. Cut off any trailing "Jiné důkazy." / "Dodatek." appendix section
    m_app = APPENDIX_START_RE.search(txt)
    if m_app:
        txt = txt[:m_app.start()].strip()
    # 2. Strip bottom footnotes and printer signatures ("5*", "4*", ...)
    txt = FOOTNOTE_LINE_RE.sub("", txt)
    txt = SIGNATURE_LINE_RE.sub("", txt)
    txt = re.sub(r"(?:^|\s)\d{1,2}\*(?=\s|$)", " ", txt)
    # 3. Rejoin hyphenated line breaks
    txt = re.sub(r"-\s*\n\s*", "", txt)
    return normalize_servit_ocr_symbols(txt.strip())


def normalize_servit_ocr_symbols(txt: str) -> str:
    """Normalize recurring Tesseract OCR artifacts in Servít 1907 Czech typography."""
    if not txt:
        return ""
    txt = txt.replace("||", "∥")
    txt = re.sub(r"==|—=", "=", txt)
    txt = re.sub(r">>>|>>", ">", txt)
    txt = re.sub(r"\+\+|\+-|-\+", "+", txt)
    txt = re.sub(r"([a-záčďéěíňóřšťúůýž])-\s+([a-záčďéěíňóřšťúůýž])", r"\1\2", txt)
    txt = re.sub(r"  +", " ", txt)
    return txt.strip()


def split_servit_paragraphs(txt: str, min_len: int = 10):
    """Split cleaned Servít text into meaningful paragraphs, filtering stray figure-label fragments."""
    raw_paras = re.split(r"\n\s*\n+", txt.strip())
    out = []
    for p in raw_paras:
        flat = re.sub(r"\s*\n\s*", " ", p).strip()
        if len(flat) >= min_len:
            out.append(flat)
    return out
