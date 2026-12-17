"""
Builds the modular, 100% offline-ready multi-book web application in `web/`:
  - web/books_bundle.js    (all aligned books + foundations + svgPreviews + dependency DAG)
  - web/builders_bundle.js (all interactive geometry builders for Book I & Book II)
  - Reports long-proof atomic decomposition coverage across all included books.

Works directly via file:///web/index.html with zero CORS issues or server required.
"""
import json
import os
import re

os.makedirs("web", exist_ok=True)


def _int_to_roman(n):
    vals = [(100, "C"), (90, "XC"), (50, "L"), (40, "XL"), (10, "X"), (9, "IX"), (5, "V"), (4, "IV"), (1, "I")]
    v, out = int(n), ""
    for num, sym in vals:
        while v >= num:
            out += sym
            v -= num
    return out


def clean_book(data, book_num):
    out = {
        "book": book_num,
        "meta": data.get("meta", {}),
        "foundations": data.get("foundations", {"definitions": [], "postulates": [], "common_notions": []}),
        "propositions": [],
    }
    for p in data.get("propositions", []):
        wp = {k: v for k, v in p.items() if k != "raw_servit_refined"}
        wp["book"] = wp.get("book") or book_num
        if not wp.get("roman") and wp.get("number"):
            wp["roman"] = _int_to_roman(wp["number"])
        fns = []
        for fn in wp.get("footnotes", []):
            fn_copy = dict(fn)
            if not fn_copy.get("source"):
                anc = (fn_copy.get("anchor") or "").strip()
                cat = (fn_copy.get("category") or "").strip()
                if anc and cat:
                    fn_copy["source"] = f"{cat.capitalize()} · {anc}"
                elif anc:
                    fn_copy["source"] = anc[0].upper() + anc[1:]
                elif cat:
                    fn_copy["source"] = cat.capitalize()
                else:
                    fn_copy["source"] = "Poznámka"
            fns.append(fn_copy)
        wp["footnotes"] = fns
        wp["segments"] = [
            {k: v for k, v in s.items() if k not in ("cs_mod_gemma", "cs_mod_note_gemma")}
            for s in p.get("segments", [])
        ]
        out["propositions"].append(wp)
    return out


def discover_book_files():
    found = []
    if os.path.exists("data/book1_all48_aligned.json"):
        found.append((1, "data/book1_all48_aligned.json"))
    for n in range(2, 14):
        p = f"data/book{n}_aligned.json"
        if os.path.exists(p):
            found.append((n, p))
    return found


def build_books_bundle():
    books = {}
    for num, path in discover_book_files():
        with open(path, "r", encoding="utf-8") as f:
            books[str(num)] = clean_book(json.load(f), num)

    svg_previews = {}
    if os.path.exists("data/svg_previews.json"):
        with open("data/svg_previews.json", "r", encoding="utf-8") as f:
            svg_previews = json.load(f)

    dag = {}
    if os.path.exists("data/dependency_graph.json"):
        with open("data/dependency_graph.json", "r", encoding="utf-8") as f:
            dag = json.load(f)

    bundle = {
        "books": books,
        "svgPreviews": svg_previews,
        "dag": dag,
    }
    out_path = "web/books_bundle.js"
    with open(out_path, "w", encoding="utf-8") as f:
        f.write("window.EUCLID_BUNDLE = ")
        json.dump(bundle, f, ensure_ascii=False)
        f.write(";\n")
    print(
        f"Built {out_path} ({os.path.getsize(out_path) / 1024:.1f} KB | "
        f"{len(books)} books, {len(svg_previews)} SVG previews, {len(dag.get('nodes', []))} DAG nodes)"
    )

    for bk_key, bk in books.items():
        long_p, atomic_p = [], []
        for p in bk["propositions"]:
            psteps = [s for s in p["segments"] if s.get("part") in ("construction", "proof")]
            elen = sum(len(s.get("en", "")) for s in psteps)
            if elen > 700:
                long_p.append(p["id"])
                if len(psteps) >= 2:
                    atomic_p.append(p["id"])
        print(f"  Book {bk_key}: {len(bk['propositions'])} props | long proofs decomposed: {len(atomic_p)}/{len(long_p)}")


def build_builders_bundle():
    # Collect Book I (1..48) builders from prototype/book1_showcase.html (if present) or existing bundle,
    # plus auto-discover ALL scripts/geom_builders_book{N}.js for Books II–XIII!
    extra_parts = []
    for n in range(2, 14):
        bp = f"scripts/geom_builders_book{n}.js"
        if os.path.exists(bp):
            with open(bp, "r", encoding="utf-8") as f:
                extra_parts.append(f.read().strip().rstrip(",\r\n "))

    if os.path.exists("prototype/book1_showcase.html"):
        with open("prototype/book1_showcase.html", "r", encoding="utf-8") as f:
            b1_html = f.read().replace("\r\n", "\n")
        m_helpers = re.search(r"(    const dist = [\s\S]*?)(    const GEOM_BUILDERS = \{)", b1_html)
        m_gb1 = re.search(r"    const GEOM_BUILDERS = \{([\s\S]*?)\n    \};", b1_html)
        assert m_helpers and m_gb1, "Could not extract Book I helpers/GEOM_BUILDERS"
        extra_helpers = (
            "    function footOfPerp(p, a, b) {\n"
            "      const ab = sub(b, a), l2 = ab.x * ab.x + ab.y * ab.y || 1;\n"
            "      const t = ((p.x - a.x) * ab.x + (p.y - a.y) * ab.y) / l2;\n"
            "      return { x: a.x + t * ab.x, y: a.y + t * ab.y };\n"
            "    }\n"
            "    const DEFAULT_CAM3D = { yaw: -0.48, pitch: 0.34 };\n"
            "    function project3D(pt3, cam, cx = 280, cy = 225, fov = 720) {\n"
            "      if (global.EuclidGeom && global.EuclidGeom.project3D) return global.EuclidGeom.project3D(pt3, cam, cx, cy, fov);\n"
            "      const yaw = cam && Number.isFinite(cam.yaw) ? cam.yaw : DEFAULT_CAM3D.yaw;\n"
            "      const pitch = cam && Number.isFinite(cam.pitch) ? cam.pitch : DEFAULT_CAM3D.pitch;\n"
            "      const cyaw = Math.cos(yaw), syaw = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);\n"
            "      const x1 = pt3.x * cyaw + pt3.z * syaw, z1 = -pt3.x * syaw + pt3.z * cyaw;\n"
            "      const y2 = pt3.y * cp - z1 * sp, z2 = pt3.y * sp + z1 * cp;\n"
            "      const persp = fov / Math.max(180, fov - z2);\n"
            "      return { x: cx + x1 * persp, y: cy - y2 * persp, z: z2 };\n"
            "    }\n"
            "    function sortFaces3D(polys) {\n"
            "      if (global.EuclidGeom && global.EuclidGeom.sortFaces3D) return global.EuclidGeom.sortFaces3D(polys);\n"
            "      return polys.slice().sort((a, b) => {\n"
            "        const za = a.pts.reduce((s, p) => s + (p.z || 0), 0) / (a.pts.length || 1);\n"
            "        const zb = b.pts.reduce((s, p) => s + (p.z || 0), 0) / (b.pts.length || 1);\n"
            "        return za - zb;\n"
            "      });\n"
            "    }\n"
            "    function ring3D(center, r, plane = 'xz', steps = 28) {\n"
            "      if (global.EuclidGeom && global.EuclidGeom.ring3D) return global.EuclidGeom.ring3D(center, r, plane, steps);\n"
            "      const pts = [];\n"
            "      for (let i = 0; i < steps; i++) {\n"
            "        const a = (i * 2 * Math.PI) / steps, c = r * Math.cos(a), s = r * Math.sin(a);\n"
            "        if (plane === 'xy') pts.push({ x: center.x + c, y: center.y + s, z: center.z });\n"
            "        else if (plane === 'yz') pts.push({ x: center.x, y: center.y + c, z: center.z + s });\n"
            "        else pts.push({ x: center.x + c, y: center.y, z: center.z + s });\n"
            "      }\n"
            "      return pts;\n"
            "    }\n"
            "    function platonic3D(kind, R = 135) {\n"
            "      if (global.EuclidGeom && global.EuclidGeom.platonic3D) return global.EuclidGeom.platonic3D(kind, R);\n"
            "      const normR = (v) => { const m = Math.hypot(v[0], v[1], v[2]) || 1; return { x: (v[0] / m) * R, y: (v[1] / m) * R, z: (v[2] / m) * R }; };\n"
            "      const edgesFromFaces = (faces) => { const seen = new Set(), out = []; faces.forEach(fc => { for (let i = 0; i < fc.length; i++) { const a = fc[i], b = fc[(i + 1) % fc.length]; const k = a < b ? a + '-' + b : b + '-' + a; if (!seen.has(k)) { seen.add(k); out.push([a, b]); } } }); return out; };\n"
            "      if (kind === 'tetra') { const verts = [[1,1,1],[1,-1,-1],[-1,1,-1],[-1,-1,1]].map(normR); const faces = [[0,1,2],[0,2,3],[0,3,1],[1,3,2]]; return { verts, faces, edges: edgesFromFaces(faces) }; }\n"
            "      if (kind === 'octa') { const verts = [[0,1,0],[1,0,0],[0,0,1],[-1,0,0],[0,0,-1],[0,-1,0]].map(normR); const faces = [[0,1,2],[0,2,3],[0,3,4],[0,4,1],[5,2,1],[5,3,2],[5,4,3],[5,1,4]]; return { verts, faces, edges: edgesFromFaces(faces) }; }\n"
            "      if (kind === 'cube') { const verts = [[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]].map(normR); const faces = [[0,1,2,3],[4,5,6,7],[0,1,5,4],[2,3,7,6],[1,2,6,5],[0,3,7,4]]; return { verts, faces, edges: edgesFromFaces(faces) }; }\n"
            "      const phi = (1 + Math.sqrt(5)) / 2;\n"
            "      if (kind === 'icosa') { const verts = [[-1,phi,0],[1,phi,0],[-1,-phi,0],[1,-phi,0],[0,-1,phi],[0,1,phi],[0,-1,-phi],[0,1,-phi],[phi,0,-1],[phi,0,1],[-phi,0,-1],[-phi,0,1]].map(normR); const faces = [[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]]; return { verts, faces, edges: edgesFromFaces(faces) }; }\n"
            "      const inv = 1 / phi;\n"
            "      const verts = [[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1],[0,-inv,-phi],[0,inv,-phi],[0,-inv,phi],[0,inv,phi],[-inv,-phi,0],[inv,-phi,0],[inv,phi,0],[-inv,phi,0],[-phi,0,-inv],[-phi,0,inv],[phi,0,-inv],[phi,0,inv]].map(normR);\n"
            "      const faces = [[0,8,9,3,16],[1,18,2,9,8],[4,17,7,11,10],[5,10,11,6,19],[0,12,13,1,8],[4,10,5,13,12],[3,9,2,14,15],[7,15,14,6,11],[0,16,17,4,12],[3,15,7,17,16],[1,13,5,19,18],[2,18,19,6,14]];\n"
            "      return { verts, faces, edges: edgesFromFaces(faces) };\n"
            "    }\n"
            "    function numberLine(opts = {}) {\n"
            "      if (global.EuclidGeom && global.EuclidGeom.numberLine) return global.EuclidGeom.numberLine(opts);\n"
            "      const x0 = opts.x0 !== undefined ? opts.x0 : 58, y = opts.y !== undefined ? opts.y : 250;\n"
            "      const maxVal = Math.max(2, Math.round(opts.maxVal || 16)), width = opts.width || 442;\n"
            "      const unitPx = opts.unitPx || (width / maxVal), step = opts.step !== undefined ? opts.step : 0, pref = opts.prefix || 'nl';\n"
            "      const xOf = (v) => x0 + v * unitPx, xEnd = x0 + maxVal * unitPx + 14;\n"
            "      const segments = [{ id: 'seg:_' + pref + '_axis', a: { x: x0 - 6, y }, b: { x: xEnd, y }, step, cls: 'construction' }];\n"
            "      const labels = [];\n"
            "      const labelEvery = opts.labelEvery || (maxVal <= 18 ? 1 : (maxVal <= 36 ? 2 : (maxVal <= 75 ? 5 : Math.ceil(maxVal / 12))));\n"
            "      const tickEvery = maxVal <= 40 ? 1 : Math.max(1, Math.round(labelEvery / 2));\n"
            "      for (let v = 0; v <= maxVal; v += tickEvery) {\n"
            "        const xv = xOf(v), isMajor = (v % labelEvery === 0) || v === 0 || v === maxVal, th = isMajor ? 6 : 3.5;\n"
            "        segments.push({ id: 'seg:_' + pref + '_t' + v, a: { x: xv, y: y - th }, b: { x: xv, y: y + th }, step, cls: 'construction' });\n"
            "        if (isMajor) labels.push({ x: xv, y: y + (opts.labelDy !== undefined ? opts.labelDy : 18), text: String(v), size: 11, color: '#5A5041', step });\n"
            "      }\n"
            "      if (opts.title) labels.push({ x: x0 - 10, y: y + 4, text: opts.title, size: 11, anchor: 'end', color: '#1B4F8C', weight: 700, step });\n"
            "      return { segments, labels, xOf, unitPx, y, x0, maxVal };\n"
            "    }\n"
            "    function jumpArcs(opts = {}) {\n"
            "      if (global.EuclidGeom && global.EuclidGeom.jumpArcs) return global.EuclidGeom.jumpArcs(opts);\n"
            "      const xOf = opts.xOf || ((v) => (opts.x0 || 58) + v * (opts.unitPx || 24)), y = opts.y !== undefined ? opts.y : 250;\n"
            "      const startVal = opts.startVal || 0, jumpLen = opts.jumpLen || 1, count = Math.max(0, Math.min(24, opts.count || 0));\n"
            "      const dir = opts.dir || 'up', color = opts.color || '#1B4F8C', dash = opts.dash || '', step = opts.step !== undefined ? opts.step : 1;\n"
            "      const arcs = [];\n"
            "      for (let i = 0; i < count; i++) {\n"
            "        const v1 = startVal + i * jumpLen, v2 = v1 + jumpLen, x1 = xOf(v1), x2 = xOf(v2);\n"
            "        const h = opts.h !== undefined ? opts.h : Math.max(16, Math.min(54, Math.abs(x2 - x1) * 0.42));\n"
            "        const lbl = typeof opts.labelFn === 'function' ? opts.labelFn(i, v1, v2) : (opts.label || '');\n"
            "        arcs.push({ x1, x2, y, h, dir, color, dash, label: lbl, step: opts.stepStride ? step + i * opts.stepStride : step, arrow: opts.arrow !== false });\n"
            "      }\n"
            "      return arcs;\n"
            "    }\n"
            "    function dotGrid(opts = {}) {\n"
            "      if (global.EuclidGeom && global.EuclidGeom.dotGrid) return global.EuclidGeom.dotGrid(opts);\n"
            "      const x0 = opts.x0 || 80, y0 = opts.y0 || 65, cols = Math.max(1, Math.min(12, Math.round(opts.cols || 3))), rows = Math.max(1, Math.min(8, Math.round(opts.rows || 2)));\n"
            "      const cell = opts.cell || 16, color = opts.color || '#1B4F8C', step = opts.step !== undefined ? opts.step : 1, dots = [];\n"
            "      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) dots.push({ x: x0 + c * cell + cell / 2, y: y0 + r * cell + cell / 2, r: Math.max(2.6, cell * 0.24), color, step });\n"
            "      const labels = opts.caption ? [{ x: x0 + (cols * cell) / 2, y: y0 + rows * cell + 14, text: opts.caption, size: 11, color: '#3E362B', weight: 600, step }] : [];\n"
            "      return { dots, labels, w: cols * cell, h: rows * cell };\n"
            "    }\n"
        )
        js_out = (
            "(function(global) {\n"
            + m_helpers.group(1)
            + extra_helpers
            + "\n  global.EUCLID_BUILDERS = {\n"
            + m_gb1.group(1).rstrip().rstrip(",")
            + (",\n" + ",\n".join(extra_parts) if extra_parts else "")
            + "\n  };\n"
            + "})(window);\n"
        )
        out_path = "web/builders_bundle.js"
        with open(out_path, "w", encoding="utf-8") as f:
            f.write(js_out)
        print(f"Built {out_path} ({os.path.getsize(out_path) / 1024:.1f} KB | Books I + {len(extra_parts)} extra book modules)")
    elif os.path.exists("web/builders_bundle.js"):
        print("Keeping existing web/builders_bundle.js (prototype/book1_showcase.html not present).")


if __name__ == "__main__":
    import sys
    if "--builders-only" in sys.argv:
        build_builders_bundle()
    else:
        build_builders_bundle()
        build_books_bundle()
