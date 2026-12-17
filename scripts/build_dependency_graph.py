"""
Builds the cross-book Theorem & Foundation Dependency DAG (data/dependency_graph.json)
in both CZ and EN from all aligned book JSON files (Book I, Book II, ...).

Extracts explicit citations from:
  - English Perseus bracket citations: [I. 46], [II. 5], [Post. 1], [C.N. 2], [Def. 15]
  - Czech modernized citations: (I.46), (II.5), (Post. 5)
  - Explicit `dependencies.explicit` lists
Computes topological layers for clean left-to-right / top-to-bottom DAG visualization.
"""
import argparse
import json
import os
import re

ROMAN_TO_INT = {
    "I": 1, "II": 2, "III": 3, "IV": 4, "V": 5, "VI": 6, "VII": 7,
    "VIII": 8, "IX": 9, "X": 10, "XI": 11, "XII": 12, "XIII": 13,
}
BOOK_ROM_RE = r"(?:XIII|XII|XI|IX|VIII|VII|VI|IV|III|II|X|V|I)"


def extract_citations(text: str, valid_ids: set, self_id: str):
    refs = set()
    if not text:
        return refs

    # Proposition refs: I.46, II.5, III.12, ..., X.115, XIII.18
    for m in re.finditer(rf"\b({BOOK_ROM_RE})\.\s*(\d{{1,3}})\b", text):
        cid = f"{m.group(1)}.{int(m.group(2))}"
        if cid in valid_ids and cid != self_id:
            refs.add(cid)

    # Postulates: [Post. 1], [I. Post. 5], Post. 5
    for m in re.finditer(r"\b(?:I\.\s*)?Post\.?\s*(\d{1,2})\b", text, re.I):
        cid = f"I.Post.{int(m.group(1))}"
        if cid in valid_ids:
            refs.add(cid)

    # Common notions: [C.N. 2], [C. N. 1]
    for m in re.finditer(r"\bC\.\s*N\.?\s*(\d{1,2})\b", text, re.I):
        cid = f"I.C.N.{int(m.group(1))}"
        if cid in valid_ids:
            refs.add(cid)

    # Definitions: [Def. 15], [I. Def. 15], [II. Def. 2], [Def. III. 1], [Def.V.5]
    for m in re.finditer(rf"\b(?:({BOOK_ROM_RE})\.\s*)?Def\.?\s*(?:({BOOK_ROM_RE})\.\s*)?(\d{{1,2}})\b", text, re.I):
        bk = (m.group(1) or m.group(2) or "I").upper()
        n = int(m.group(3))
        for cid in (f"{bk}.Def.{n}", f"Def.{bk}.{n}"):
            if cid in valid_ids:
                refs.add(cid)

    return refs


def main():
    default_books = []
    if os.path.exists("data/book1_all48_aligned.json"):
        default_books.append("data/book1_all48_aligned.json")
    for n in range(2, 14):
        p = f"data/book{n}_aligned.json"
        if os.path.exists(p):
            default_books.append(p)

    parser = argparse.ArgumentParser(description="Build cross-book Euclid dependency DAG (CZ & EN).")
    parser.add_argument(
        "--books",
        nargs="+",
        default=default_books,
        help="Aligned book JSON paths (auto-discovers Books I-XIII by default)",
    )
    parser.add_argument("--out", default="data/dependency_graph.json", help="Output DAG JSON path")
    args = parser.parse_args()

    nodes = {}
    raw_props = []

    for bpath in args.books:
        if not os.path.exists(bpath):
            continue
        with open(bpath, "r", encoding="utf-8") as f:
            bdata = json.load(f)

        book_num = bdata.get("meta", {}).get("book")
        if not book_num and bdata.get("propositions"):
            book_num = ROMAN_TO_INT.get(bdata["propositions"][0]["id"].split(".")[0], 1)

        # Register foundations (Postulates, Common Notions, and referenced Definitions)
        found = bdata.get("foundations", {})
        for grp, kind in (("postulates", "postulate"), ("common_notions", "common_notion"), ("definitions", "definition")):
            for item in found.get(grp, []):
                nid = item["id"]
                nodes[nid] = {
                    "id": nid,
                    "short_id": item.get("short_id", nid),
                    "book": book_num,
                    "number": item["number"],
                    "kind": kind,
                    "title_cs": item.get("cs_mod") or item.get("cs", ""),
                    "title_en": item.get("en", ""),
                }

        for p in bdata.get("propositions", []):
            pid = p["id"]
            nodes[pid] = {
                "id": pid,
                "short_id": pid,
                "book": book_num,
                "number": p["number"],
                "kind": p.get("kind", "theorem"),
                "title_cs": p.get("title_cs", ""),
                "title_en": p.get("title_en", ""),
            }
            raw_props.append((pid, p))

    valid_ids = set(nodes.keys())
    edges = []
    seen_edges = set()

    for pid, p in raw_props:
        blob = " ".join(
            [s.get("en", "") + " " + s.get("cs_mod", "") for s in p.get("segments", [])]
            + p.get("dependencies", {}).get("explicit", [])
        )
        deps = extract_citations(blob, valid_ids, pid)
        for dep in sorted(deps):
            key = (dep, pid)
            if key not in seen_edges:
                seen_edges.add(key)
                edges.append({"from": dep, "to": pid})

    # Keep only definitions that are actually cited (always keep all postulates, CNs, and propositions)
    cited_ids = {e["from"] for e in edges} | {e["to"] for e in edges}
    kept_nodes = [
        n for n in nodes.values()
        if n["kind"] != "definition" or n["id"] in cited_ids
    ]
    kept_ids = {n["id"] for n in kept_nodes}
    edges = [e for e in edges if e["from"] in kept_ids and e["to"] in kept_ids]

    # Compute topological depth (layer) for DAG layout
    parents = {nid: set() for nid in kept_ids}
    for e in edges:
        parents[e["to"]].add(e["from"])

    depth = {}

    def get_depth(nid, stack=None):
        if nid in depth:
            return depth[nid]
        if stack is None:
            stack = set()
        if nid in stack:
            return 0
        stack.add(nid)
        ps = parents.get(nid, set())
        d = 0 if not ps else 1 + max(get_depth(p, stack) for p in ps)
        stack.remove(nid)
        depth[nid] = d
        return d

    for n in kept_nodes:
        n["layer"] = get_depth(n["id"])
        n["in_degree"] = len(parents[n["id"]])
        n["out_degree"] = sum(1 for e in edges if e["from"] == n["id"])

    kept_nodes.sort(key=lambda x: (x["layer"], x["book"], x["number"], x["id"]))
    dag = {
        "meta": {
            "total_nodes": len(kept_nodes),
            "total_edges": len(edges),
            "max_layer": max((n["layer"] for n in kept_nodes), default=0),
        },
        "nodes": kept_nodes,
        "edges": edges,
    }
    os.makedirs(os.path.dirname(args.out) or ".", exist_ok=True)
    with open(args.out, "w", encoding="utf-8") as f:
        json.dump(dag, f, ensure_ascii=False, indent=2)
    print(f"Built dependency DAG -> {args.out} ({len(kept_nodes)} nodes, {len(edges)} edges, max_layer={dag['meta']['max_layer']})")


if __name__ == "__main__":
    main()
