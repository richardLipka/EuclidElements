"""Extra-sensitive Servit 1907 enunciation & boundary detector across all 465 propositions."""
import json, os, re

def load_book(b):
    fname = "book1_all48_aligned.json" if b == 1 else f"book{b}_aligned.json"
    with open(os.path.join("data", fname), encoding="utf-8") as f:
        return json.load(f)

ROMAN_ONLY_RE = re.compile(r"^\s*[IVXLCivxlc]{1,8}\.?\s*$")
MID_START_RE = re.compile(r"^\s*(?:[a-záčďéěíňóřšťúůýž]|A\s+přistaven|A\s+poněvadž|A\s+tedy|Tedy\s|Neboť\s|Poněvadž\s|Má\s+se\s+dokázati|Dokažme|Budiž\s+[A-Z]|Buďtež\s+[A-Z]|Nechť\s+[A-Z]|Daným\s|Danými\s)", re.UNICODE)
LABEL_RE = re.compile(r"\b[A-Z]{2,4}\b")
STOP_LAB = {"II","III","IV","VI","VII","VIII","IX","XI","XII","XIII","XIV","XV","XVI","XVII","XVIII","XIX","XX","XXI","XXII","XXIII","XXIV","XXV","XXVI","XXVII","XXVIII","XXIX","XXX","XL","LX","LXX","LXXX","XC","CX","QED","QEF","ČBD"}

def get_labs(s):
    return {m for m in LABEL_RE.findall(s) if m not in STOP_LAB}

hits = []
for b in range(1, 14):
    d = load_book(b)
    for p in d["propositions"]:
        pid = p["id"]
        segs = p["segments"]
        if not segs:
            continue
        en0 = (segs[0].get("en") or "").strip()
        cs0 = (segs[0].get("cs") or "").strip()
        cs_all = " ".join((s.get("cs") or "").strip() for s in segs)

        reasons = []
        if ROMAN_ONLY_RE.match(cs0):
            reasons.append("roman_only_cs0")
        elif MID_START_RE.match(cs0) and not re.match(r"^\s*(?:Let|For|Since|Therefore|Then)\b", en0):
            reasons.append("mid_proof_start_cs0")

        en0_labs = get_labs(en0)
        cs0_labs = get_labs(cs0)
        if not en0_labs and len(cs0_labs) >= 2 and not cs0.startswith("(V Servítově"):
            reasons.append(f"cs0_has_labels_en0_none:{sorted(cs0_labs)[:4]}")

        # Check if cs0 is suspiciously short (< 25 chars) when en0 > 60 chars
        if len(cs0) < 25 and len(en0) > 60:
            reasons.append(f"tiny_cs0({len(cs0)})")

        if reasons:
            hits.append((b, pid, reasons, en0[:95], cs0[:95]))

print(f"Total sensitive CS[0] flags across 465 propositions: {len(hits)}\n")
for b, pid, reasons, en0, cs0 in hits:
    print(f"B{b:>2} {pid:<8} {reasons}")
    print(f"    EN0: {en0}")
    print(f"    CS0: {cs0}")
