"""
Parses Servit 1907 OCR for Book X (ocr_work/servit_book10_concat.txt, PDF p. 83R-122R)
into propositions X.1 - X.111 (Servit 1907 explicitly omitted X.112-115 as later
additions in his footnote on p. 237) using anchored Czech enunciation seeds +
strict monotonic Roman numeral matching + QED boundary splitting.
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
    m = {"I": "[I1lJt|!]", "V": "[VU]", "X": "[XNL]", "L": "[LI1]", "C": "[CG(]"}
    body = "".join(m.get(ch, ch) for ch in rom)
    return rf"(?m)^[^\n\w]{{0,4}}{body}[\.,:;]?\s*[^\w\n]{{0,3}}$"


# Known OCR-corrupted headers in Servit 1907 Book X anchored directly to their Czech enunciation
EXACT_SEEDS = {
    2: r"Když\s+ze\s+dvou\s+nestejných\s+veličin\s+střídavě",
    3: r"Jsou-li\s+dány\s+dvě\s+veličiny\s+souměřitelné,\s+najdi",
    16: r"Když\s+se\s+sečtou\s+dvě\s+veličiny\s+nesouměřitelné",
    32: r"Najdi\s+dvě\s+přímky\s+střední,\s+jen\s+ve\s+dvojmoci\s+sou-?\s*měřitelné,\s+aby\s+objímaly\s+útvar\s+střední",
    54: r"Když\s+útvar\s+objímají\s+přímka\s+změrná\s+a\s+dvoučást-?\s*nice\s+první",
    59: r"Když\s+útvar\s+objímají\s+přímka\s+změrná\s+a\s+dvoučást-?\s*nice\s+šestá",
    60: r"[ČC]tverec\s+přímky\s+dvoučástné\s+přistavený",
    61: r"[ČC]tverec\s+dvoustřednice\s+první\s+přistavený",
    62: r"[ČC]tverec\s+dvoustřednice\s+druhé\s+přistavený",
    63: r"[ČC]tverec\s+nezměrné\s+větší\s+přistavený",
    64: r"[ČC]tverec\s+základnice\s+útvaru\s+změrného\s+a\s+středního",
    65: r"[ČC]tverec\s+základnice\s+dvou\s+útvarů\s+středních",
    68: r"Přímka\s+s\s+nezměrnou\s+větší\s+souměřitelná",
    80: r"K\s+střednicové\s+úsečnici\s+první\s+pouze\s+jediná",
    83: r"K\s+základnici\s+útvaru\s+se\s+změrným\s+celku\s+střednímu",
    85: r"Najdi\s+úsečnici\s+první",
    89: r"Najdi\s+úsečnic[ií]\s+pátou",
    91: r"Když\s+útvar\s+objímají\s+přímka\s+změrná\s+a\s+úsečnice\s+první",
    95: r"Když\s+útvar\s+objímají\s+přímka\s+změrná\s+a\s+úsečnice\s+pátá",
    96: r"Když\s+útvar\s+objímají\s+přímka\s+změrná\s+a\s+úsečnice\s+šestá",
    97: r"[ČC]tverec\s+úsečnice\s+přistavený\s+ku\s+přímce\s+změrné",
    101: r"[ČC]tverec\s+základnice\s+útvaru,?\s+se\s+změrným\s+celku\s+střednímu",
    102: r"[ČC]tverec\s+základnice\s+útvaru\s+se\s+středním\s+celku\s+střednímu",
    103: r"Přímka\s+s\s+úsečnicí.{0,8}dle\s+délky\s+souměřitelná",
}


def clean_servit_text(t: str) -> str:
    t = re.sub(r"===\s*PAGE\s+\d+[LR]\s*===", "\n", t)
    t = re.sub(r"(?m)^\s*\d{3}\s*$", "", t)
    t = re.sub(r"-\s*\n\s*", "", t)
    t = t.replace("|", " ").replace("—=", " = ").replace("==", " = ").replace("><", " × ")
    t = t.replace("“", "„").replace("”", "“")
    # Strip stray trailing/leading Roman numeral heading lines (e.g. LIX., LXv., LXxx., CI)
    t = re.sub(r"(?m)^\s*[IVXLCivxlc]{1,8}\.?\s*$", "", t)
    t = re.sub(r"\n\s*[IVXLCivxlc]{1,8}\.?\s*$", "", t)
    # Strip trailing Výtěžek (Lemma) / Výměry druhé/třetí belonging to the next proposition
    t = re.sub(r"\n\s*(?:Výměry\s+(?:druhé|třetí)|Výtěžek\.)[\s\S]*$", "", t)
    # Strip trailing numbered Servit scholium list after CXI
    t = re.sub(r"\n\s*c\s*\n\s*Úsečnice\s+a\s+přímky\s+nezměrné[\s\S]*$", "", t)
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
    start_idx = raw.find("=== PAGE 83R ===")
    end_idx = raw.find("Kniha jedenáctá.")
    b10 = raw[max(0, start_idx):end_idx if end_idx > 0 else len(raw)]

    anchors = {}

    # Pass 0: place exact Czech enunciation seeds first
    for n, pat in sorted(EXACT_SEEDS.items()):
        m = re.search(pat, b10, re.I)
        if m:
            anchors[n] = (m.start(), m.start())

    # Pass 1: exact standalone Roman numeral headings strictly within neighbor seed bounds
    for n in range(1, 112):
        if n in anchors:
            continue
        left_n = max((k for k in anchors if k < n), default=None)
        right_n = min((k for k in anchors if k > n), default=None)
        lo = anchors[left_n][1] if left_n is not None else 0
        hi = anchors[right_n][0] if right_n is not None else len(b10)
        window = b10[lo:hi]
        rom = int_to_rom(n)
        m = re.search(rf"(?m)^\s*{rom}\.\s*$", window)
        if m:
            anchors[n] = (lo + m.start(), lo + m.end())

    # Pass 2: fuzzy Roman numeral headings inside remaining bounded windows
    for n in range(1, 112):
        if n in anchors:
            continue
        left_n = max((k for k in anchors if k < n), default=None)
        right_n = min((k for k in anchors if k > n), default=None)
        lo = anchors[left_n][1] if left_n is not None else 0
        hi = anchors[right_n][0] if right_n is not None else len(b10)
        window = b10[lo:hi]
        rom = int_to_rom(n)
        m = re.search(rom_fuzzy_re(rom), window)
        if not m:
            m = re.search(rf"(?m)^\s*{rom}[\.,]\s+[A-ZÁČĎÉĚÍŇÓŘŠŤÚŮÝŽ]", window)
        if m:
            anchors[n] = (lo + m.start(), lo + m.end())

    # Pass 3: split any remaining tiny gaps at Servit QED/QEF endings
    qed_re = re.compile(r"což\s+(?:právě\s+)?bylo\s+(?:dokázati|vykonati|provésti)[^\n]*", re.I)
    for _ in range(3):
        ordered = sorted(anchors.keys())
        for idx in range(len(ordered)):
            a = ordered[idx]
            b = ordered[idx + 1] if idx + 1 < len(ordered) else 112
            if b - a <= 1:
                continue
            lo = anchors[a][1]
            hi = anchors[b][0] if b <= 111 else len(b10)
            window = b10[lo:hi]
            qeds = [m.end() for m in qed_re.finditer(window)]
            need = b - a - 1
            if len(qeds) >= need:
                for j in range(need):
                    cut = lo + qeds[j]
                    anchors[a + 1 + j] = (cut, cut)
            else:
                paras = [m.start() for m in re.finditer(r"\n\s*\n", window)]
                total = b - a
                for j in range(1, total):
                    target = int(len(window) * j / total)
                    cut_rel = min(paras, key=lambda p: abs(p - target)) if paras else target
                    anchors[a + j] = (lo + cut_rel, lo + cut_rel)

    ordered = sorted(anchors.keys())
    props = {}
    for n in range(1, 112):
        s_idx = anchors[n][1]
        next_ns = [k for k in ordered if k > n]
        e_idx = anchors[next_ns[0]][0] if next_ns else len(b10)
        props[str(n)] = clean_servit_text(b10[s_idx:e_idx])

    for n in range(112, 116):
        props[str(n)] = (
            "(V Servítově českém překladu z roku 1907 věty X.112–115 chybí; "
            "František Servít na str. 237 poznamenává: „Dále jsou ve vyd. Heibergově ještě poučky CXII.–CXV., nepochybně dodavek cizí.“)"
        )

    OUT_PATH.write_text(json.dumps(props, ensure_ascii=False, indent=2), encoding="utf-8")
    non_empty = sum(1 for n in range(1, 112) if len(props[str(n)]) > 80)
    bad = [n for n in range(1, 112) if len(props[str(n)]) <= 80 or re.match(r"^(?:Důsledek|Neboť|Avšak|Tedy|Pročež|\d+\.|Výměry|Výtěžek)", props[str(n)])]
    print(f"Parsed Book X Servit OCR -> {OUT_PATH}: {non_empty}/111 Servit props populated (+ X.112-115 note) | suspicious: {len(bad)}: {bad}")


if __name__ == "__main__":
    main()
