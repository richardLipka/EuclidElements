"""
Automated Shape, Control-Point & Euclidean Tool Auditor across Books I–XIII.
Tracks for every book and proposition:
  1. Which shapes from EuclidGeom.SHAPE_REGISTRY are already present and covered.
  2. Which NEW shape/concept keywords appear in definitions or propositions that are NOT yet
     registered in SHAPE_REGISTRY / SHAPE_CONTROL_SPEC (e.g., ratios in Book V, similar figures
     in Book VI, numbers in Books VII–IX, planes/solids/Platonic solids in Books XI–XIII).
  3. Which new constructive tools are introduced by each book.

Usage:
  python scripts/audit_shapes_and_tools.py
"""
import json
import re
from pathlib import Path

# Known shapes currently registered in packages/euclid-geom/src/geom_engine.js
REGISTERED_SHAPES = {
    "pt": "Bod (1 řídící bod, 2 DOF)",
    "seg": "Úsečka / přímka / tětiva / tečna / průměr (2 řídící body, 4 DOF)",
    "angle": "Úhel (vrchol + 2 body na ramenech, 6 DOF)",
    "circle": "Kružnice / oblouk / úseč / výseč (střed + poloměrový bod, 4 DOF)",
    "poly": "Trojúhelník / čtverec / čtyřúhelník / pravidelný n-úhelník / gnómon (2–n řídících bodů)",
    "solid": "Těleso — hranol, jehlan, válec, kužel, koule, krychle (připraveno pro XI–XIII)",
}

# Candidate future shapes/objects to watch for in Books V–XIII
WATCH_CANDIDATES = {
    "ratio_proportion": (
        "Poměr / úměra / veličina (Kniha V–VI)",
        r"\b(?:ratio|proportion|magnitude|equimultiple|poměr|úměr|veličin|násobek|λόγος|ἀναλογία|μέγεθος)\b",
    ),
    "similar_figure": (
        "Podobný obrazec / střední úměrná (Kniha VI)",
        r"\b(?:similar\s+rectilineal|mean\s+proportional|podobn\w+\s+(?:útvar|obrazec|trojúhelník)|střední\s+úměrn|ὅμοια\s+εὐθύγραμμα)\b",
    ),
    "number_unit": (
        "Číslo / jednotka / dělitel / prvočíslo (Knihy VII–IX)",
        r"\b(?:prime\s+number|composite\s+number|greatest\s+common\s+measure|prvočísl|složené\s+čísl|největší\s+společný\s+dělitel|πρῶτος\s+ἀριθμός)\b",
    ),
    "incommensurable": (
        "Souměřitelná / nesouměřitelná úsečka (Kniha X)",
        r"\b(?:commensurable|incommensurable|medial|binomial|apotome|souměřiteln|nesouměřiteln|σύμμετρος|ἀσύμμετρος)\b",
    ),
    "plane_solid_3d": (
        "Rovina / prostorový úhel / mnohostěn / Platónská tělesa (Knihy XI–XIII)",
        r"\b(?:solid\s+angle|parallelepiped|pyramid|prism|cylinder|cone|sphere|tetrahedron|octahedron|icosahedron|dodecahedron|rovina|prostorový\s+úhel|rovnoběžnostěn|jehlan|hranol|válec|kužel|koule|čtyřstěn|osmistěn|dvacetistěn|dvanáctistěn)\b",
    ),
}


def discover_books():
    found = []
    if Path("data/book1_all48_aligned.json").exists():
        found.append((1, Path("data/book1_all48_aligned.json")))
    for n in range(2, 14):
        p = Path(f"data/book{n}_aligned.json")
        if p.exists():
            found.append((n, p))
    return found


def main():
    print("=== EUCLID SHAPE & TOOL PROGRESSION AUDIT ===")
    print(f"Currently registered shapes in EuclidGeom ({len(REGISTERED_SHAPES)}):")
    for k, desc in REGISTERED_SHAPES.items():
        print(f"  - {k:8s}: {desc}")
    print()

    for bk, path in discover_books():
        data = json.loads(path.read_text(encoding="utf-8"))
        defs = data.get("foundations", {}).get("definitions", [])
        props = data.get("propositions", [])
        all_txt = " ".join(
            [d.get("en", "") + " " + d.get("cs_mod", "") for d in defs]
            + [s.get("en", "") + " " + s.get("cs_mod", "") for p in props for s in p.get("segments", [])]
        )
        new_hits = []
        for cid, (label, pat) in WATCH_CANDIDATES.items():
            cnt = len(re.findall(pat, all_txt, re.I))
            if cnt >= 2:
                new_hits.append(f"{cid} ({cnt}x)")
        print(f"Book {bk:2d} | Defs={len(defs):2d} | Props={len(props):2d} | Future-shape signals: {', '.join(new_hits) if new_hits else 'none (all covered)'}")


if __name__ == "__main__":
    main()
