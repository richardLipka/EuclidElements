"""
Parses Servit 1907 OCR for Book X (ocr_work/servit_book10_concat.txt, PDF p. 83R-122R)
into all 115 propositions using anchored monotonic Roman numeral matching + OCR cleanup.
"""
import json
import re
from pathlib import Path

RAW_PATH = Path("ocr_work/servit_book10_concat.txt")
OUT_PATH = Path("ocr_work/book10_servit_parsed.json")


def int_to_rom(n: int) -> str:
    vals = [(100, "C"), (90, "XC"), (50, "L"), (40, "XL"), (10, "X"), (9, "IX"), (5, "V"), (4, "IV"), (1, "I")]
    out = ""
    for k, s in vals:
        while n >= k:
            out += s
            n -= k
    return out


def rom_fuzzy_re(rom: str) -> str:
    """Build an OCR-tolerant regex for a Roman numeral header line."""
    m = {"I": "[I1lJt|]", "V": "[VU]", "X": "[XN]", "L": "[LI1]", "C": "[CG(]"}
    body = "".join(m.get(ch, ch) for ch in rom)
    return rf"(?m)^[^\n\w]{{0,4}}{body}[\.,:;]?\s*[^\w\n]{{0,3}}$"


def clean_servit_text(t: str) -> str:
    t = re.sub(r"===\s*PAGE\s+\d+[LR]\s*===", "\n", t)
    # Remove standalone page number lines (159..238)
    t = re.sub(r"(?m)^\s*\d{3}\s*$", "", t)
    # Remove hyphenated line breaks
    t = re.sub(r"-\s*\n\s*", "", t)
    # Clean common Servit OCR artifacts
    t = t.replace("|", " ").replace("—=", " = ").replace("==", " = ").replace("><", " × ")
    t = t.replace("“", "„").replace("”", "“")
    # Collapse single newlines inside paragraphs, keep paragraph breaks
    paras = []
    for blk in re.split(r"\n\s*\n+", t):
        s = re.sub(r"\s+", " ", blk).strip()
        # Drop pure diagram-label junk lines (very short, mostly non-words)
        if len(s) < 6 and not re.search(r"[a-záéíóúůýčďěňřšťž]{3,}", s, re.I):
            continue
        if s:
            paras.append(s)
    return "\n\n".join(paras)


def main():
    raw = RAW_PATH.read_text(encoding="utf-8")
    start_idx = raw.find("=== PAGE 83R ===")
    if start_idx < 0:
        start_idx = 0
    b10 = raw[start_idx:]

    # Pass 1: exact standalone Roman numeral headings in monotonic order
    anchors = {}
    pos = 0
    for n in range(1, 116):
        rom = int_to_rom(n)
        m = re.search(rf"(?m)^\s*{rom}\.\s*$", b10[pos:])
        if m:
            # Guard against jumping way too far (> 25000 chars for one prop)
            if n == 1 or m.start() < 25000:
                anchors[n] = (pos + m.start(), pos + m.end())
                pos = pos + m.end()

    # Pass 2: fill missing propositions strictly between their nearest left/right anchors
    for n in range(1, 116):
        if n in anchors:
            continue
        left_n = max((k for k in anchors if k < n), default=None)
        right_n = min((k for k in anchors if k > n), default=None)
        lo = anchors[left_n][1] if left_n is not None else 0
        hi = anchors[right_n][0] if right_n is not None else len(b10)
        window = b10[lo:hi]
        rom = int_to_rom(n)
        # Try fuzzy standalone line first
        m = re.search(rom_fuzzy_re(rom), window)
        if not m:
            # Try inline at start of line followed by space and uppercase Czech word
            m = re.search(rf"(?m)^\s*{rom}[\.,]\s+[A-ZÁČĎÉĚÍŇÓŘŠŤÚŮÝŽ]", window)
        if m:
            anchors[n] = (lo + m.start(), lo + m.end())

    # Pass 3: split any remaining gaps at Servit QED/QEF endings ("což právě bylo dokázati/vykonati")
    qed_re = re.compile(r"což\s+právě\s+bylo\s+(?:dokázati|vykonati|provésti)[^\n]*", re.I)
    for _ in range(3):
        ordered = sorted(anchors.keys())
        for idx in range(len(ordered)):
            a = ordered[idx]
            b = ordered[idx + 1] if idx + 1 < len(ordered) else 116
            if b - a <= 1:
                continue
            lo = anchors[a][1]
            hi = anchors[b][0] if b <= 115 else len(b10)
            window = b10[lo:hi]
            qeds = [m.end() for m in qed_re.finditer(window)]
            need = b - a - 1
            if len(qeds) >= need:
                for j in range(need):
                    cut = lo + qeds[j]
                    anchors[a + 1 + j] = (cut, cut)
            else:
                # Fallback: split window proportionally into (b - a) parts on paragraph boundaries
                paras = [m.start() for m in re.finditer(r"\n\s*\n", window)]
                total = b - a
                for j in range(1, total):
                    target = int(len(window) * j / total)
                    cut_rel = min(paras, key=lambda p: abs(p - target)) if paras else target
                    anchors[a + j] = (lo + cut_rel, lo + cut_rel)

    ordered = sorted(anchors.keys())
    props = {}
    for n in range(1, 116):
        if n in anchors:
            s_idx = anchors[n][1]
            next_ns = [k for k in ordered if k > n]
            e_idx = anchors[next_ns[0]][0] if next_ns else len(b10)
            chunk = clean_servit_text(b10[s_idx:e_idx])
        else:
            chunk = ""
        props[str(n)] = chunk

    OUT_PATH.write_text(json.dumps(props, ensure_ascii=False, indent=2), encoding="utf-8")
    non_empty = sum(1 for v in props.values() if len(v) > 80)
    missing = [n for n in range(1, 116) if len(props[str(n)]) <= 80]
    print(f"Parsed Book X Servit OCR -> {OUT_PATH}: {non_empty}/115 propositions populated (missing/short: {len(missing)}: {missing[:20]})")


if __name__ == "__main__":
    main()
