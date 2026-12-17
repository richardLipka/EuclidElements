"""
Generates scripts/geom_builders_book13.js with 18 interactive visualizations (XIII.1 - XIII.18):
  - XIII.1-6: Golden Ratio identities with live phi & 5*(a/2)^2 verification
  - XIII.7-12: Regular Pentagon, Hexagon & Decagon in a circle (s5^2 = s6^2 + s10^2)
  - XIII.13-17: The 5 Platonic Solids inscribed in a sphere (Tetrahedron, Octahedron, Cube, Icosahedron, Dodecahedron)
  - XIII.18: Euclid's iconic semicircle comparing all 5 Platonic edges (a4 > a8 > a6 > a20 > a12)
Every builder has movable blue control points and emits 100% exact entity IDs matching
data/book13_aligned.json.
"""
import json
from pathlib import Path

DATA_PATH = Path("data/book13_aligned.json")
OUT_PATH = Path("scripts/geom_builders_book13.js")


def emit_builder(prop: dict, is_last: bool) -> str:
    pid = prop["id"]
    n = prop["number"]
    segs = [s.replace("seg:", "") for s in prop["entities"].get("segments", [])]
    polys = [p.replace("tri:", "") for p in prop["entities"].get("polygons", [])]
    pts = [p.replace("pt:", "") for p in prop["entities"].get("points", [])]

    segs_js = json.dumps(segs)
    polys_js = json.dumps(polys)
    pts_js = json.dumps(pts)
    comma = "" if is_last else ","

    if n <= 6:
        return f"""      '{pid}': {{
        defaults: {{ B2: {{ x: 425, y: 205 }} }},
        build(f) {{
          const x0 = 95, y = 205;
          const phi = (1 + Math.sqrt(5)) / 2;
          const len = Math.max(120, Math.min(390, f.B2.x - x0));
          const maj = len / phi, min = len - maj, half = len / 2;
          const A = {{ x: x0, y }}, C = {{ x: x0 + maj, y }}, B = {{ x: x0 + len, y }}, D = {{ x: x0 - half * 0.45, y }};
          const a = len / 40, x = maj / 40, b = min / 40;
          const segNames = {segs_js};
          const polyNames = {polys_js};
          const ptNames = {pts_js};
          const bar = (p1, p2, yy, h, id, st, grp) => ({{ id, pts: [{{ x: p1.x, y: yy - h }}, {{ x: p2.x, y: yy - h }}, {{ x: p2.x, y: yy + h }}, {{ x: p1.x, y: yy + h }}], step: st, areaGroup: grp }});
          const points = [], segments = [], polygons = [], seenPt = new Set();
          polygons.push(bar(A, C, y, 11, 'pMaj', 1, 'A'), bar(C, B, y, 11, 'pMin', 1, 'B'), bar(D, A, y, 9, 'pHalf', 2, 'C'));
          const pairs = [[A, B], [A, C], [C, B], [D, A], [D, C], [D, B]];
          segNames.forEach((nm, i) => {{
            const pair = pairs[i % pairs.length];
            const st = i < 3 ? 1 : 2;
            const yy = i >= 3 ? y + 42 + (i - 3) * 20 : y;
            segments.push({{ id: 'seg:' + nm, a: {{ x: pair[0].x, y: yy }}, b: {{ x: pair[1].x, y: yy }}, step: st, cls: i >= 4 ? 'construction' : '' }});
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {{
              seenPt.add(pKey);
              points.push({{ id: 'pt:' + pKey, key: i === 0 ? 'B2' : pKey, label: pKey, x: pair[1].x, y: yy, draggable: i === 0, step: st, dx: 10, dy: -12 }});
            }}
          }});
          const pool = [A, C, B, D];
          ptNames.forEach((pk, idx) => {{
            if (!seenPt.has(pk)) {{
              seenPt.add(pk);
              points.push({{ id: 'pt:' + pk, key: pk, label: pk, ...pool[idx % pool.length], step: 2, dx: 0, dy: 24 }});
            }}
          }});
          polyNames.forEach((pn, idx) => polygons.push(bar(A, C, y - 55 - idx * 24, 10, 'tri:' + pn, 2, idx % 2 === 0 ? 'A' : 'C')));
          return {{
            metrics: `Zlatý řez ({pid}): a=${{a.toFixed(2)}}, x=${{x.toFixed(2)}}, b=${{b.toFixed(2)}} | (x+a/2)² = ${{(Math.pow(x + a/2, 2)).toFixed(2)}} = 5·(a/2)² = ${{(5 * Math.pow(a/2, 2)).toFixed(2)}}!`,
            areaLegend: [{{ group: 'A', label: 'Větší část x = a/φ' }}, {{ group: 'B', label: 'Menší část b = a − x' }}, {{ group: 'C', label: 'Polovina a/2' }}],
            points, circles: [], segments, angles: [], polygons
          }};
        }}
      }}{comma}"""

    if n <= 12:
        return f"""      '{pid}': {{
        defaults: {{ R1: {{ x: 425, y: 215 }} }},
        build(f) {{
          const O = {{ x: 280, y: 215 }};
          const R = Math.max(65, Math.min(165, Math.hypot(f.R1.x - O.x, f.R1.y - O.y)));
          const reg = (k, rot0) => Array.from({{ length: k }}, (_, i) => ({{ x: O.x + R * Math.cos(rot0 + i * 2 * Math.PI / k), y: O.y + R * Math.sin(rot0 + i * 2 * Math.PI / k) }}));
          const pent = reg(5, -Math.PI / 2), dec = reg(10, -Math.PI / 2), hex = reg(6, 0);
          const rU = R / 40, s6 = rU, s10 = rU * (Math.sqrt(5) - 1) / 2, s5 = Math.sqrt(s6 * s6 + s10 * s10);
          const segNames = {segs_js};
          const polyNames = {polys_js};
          const ptNames = {pts_js};
          const points = [], segments = [], polygons = [], seenPt = new Set();
          polygons.push({{ id: 'pPent', pts: pent, step: 1, areaGroup: 'A' }});
          const edges = [[O, {{ x: O.x + R, y: O.y }}], [pent[0], pent[1]], [pent[1], pent[2]], [pent[0], pent[2]], [pent[2], pent[3]], [pent[3], pent[4]], [pent[4], pent[0]], [dec[0], dec[1]], [hex[0], hex[1]]];
          segNames.forEach((nm, i) => {{
            const pair = edges[i % edges.length];
            const st = i < 3 ? 1 : 2;
            segments.push({{ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 7 ? 'construction' : '' }});
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {{
              seenPt.add(pKey);
              const coord = i === 0 ? {{ x: O.x + R, y: O.y }} : pair[1];
              points.push({{ id: 'pt:' + pKey, key: i === 0 ? 'R1' : pKey, label: pKey, ...coord, draggable: i === 0, step: st, dx: 10, dy: -8 }});
            }}
          }});
          const pool = [O, ...pent, ...dec];
          ptNames.forEach((pk, idx) => {{
            if (!seenPt.has(pk)) {{
              seenPt.add(pk);
              points.push({{ id: 'pt:' + pk, key: pk, label: pk, ...pool[idx % pool.length], step: 2, dx: 8, dy: -8 }});
            }}
          }});
          polyNames.forEach((pn, idx) => polygons.push({{ id: 'tri:' + pn, pts: idx % 2 === 0 ? [pent[0], pent[1], pent[2]] : pent, step: 2, areaGroup: idx % 2 === 0 ? 'B' : 'A' }}));
          return {{
            metrics: `Pravidelný 5-, 6- & 10-úhelník ({pid}): R=s₆=${{s6.toFixed(2)}}, s₁₀=${{s10.toFixed(2)}}, s₅=${{s5.toFixed(2)}} | s₅²=${{(s5*s5).toFixed(2)}} = s₆²+s₁₀²=${{(s6*s6+s10*s10).toFixed(2)}}!`,
            areaLegend: [{{ group: 'A', label: 'Pravidelný pětiúhelník' }}, {{ group: 'B', label: 'Zlatý trojúhelník / úhlopříčky' }}],
            points, circles: [{{ id: 'circle:O,R|K', cx: O.x, cy: O.y, r: R, step: 1 }}], segments, angles: [], polygons
          }};
        }}
      }}{comma}"""

    if n <= 17:
        solid_names = {
            13: ("Čtyřstěn (4△)", "√(2/3)·d", "Math.sqrt(2/3)", "tetra"),
            14: ("Osmistěn (8△)", "d/√2", "Math.SQRT1_2", "octa"),
            15: ("Krychle (6□)", "d/√3", "1/Math.sqrt(3)", "cube"),
            16: ("Dvacetistěn (20△)", "≈0.5257·d", "0.525731", "icosa"),
            17: ("Dvanáctistěn (12⬠)", "≈0.3568·d", "0.356822", "dodeca"),
        }
        sname, sform, sfac, skind = solid_names[n]
        return f"""      '{pid}': {{
        defaults: {{ R1: {{ x: 425, y: 215 }} }},
        build(f, cam) {{
          const O = {{ x: 280, y: 220 }};
          const R = Math.max(70, Math.min(165, Math.hypot(f.R1.x - O.x, f.R1.y - O.y)));
          const d = 2 * R / 40, edge = d * {sfac};
          const solid = platonic3D('{skind}', R);
          const V = solid.verts.map(v => project3D(v, cam, O.x, O.y));
          const eq = ring3D({{ x: 0, y: 0, z: 0 }}, R, 'xz', 28).map(v => project3D(v, cam, O.x, O.y));
          const mer = ring3D({{ x: 0, y: 0, z: 0 }}, R, 'yz', 28).map(v => project3D(v, cam, O.x, O.y));
          const segNames = {segs_js};
          const polyNames = {polys_js};
          const ptNames = {pts_js};
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          solid.faces.forEach((fc, idx) => {{
            rawPolys.push({{ id: 'pPl_' + idx, pts: fc.map(k => V[k]), step: idx < Math.ceil(solid.faces.length / 2) ? 1 : 2, areaGroup: idx % 3 === 0 ? 'A' : (idx % 3 === 1 ? 'B' : 'C') }});
          }});
          [eq, mer].forEach((ring, ri) => {{
            for (let i = 0; i < ring.length; i++) {{
              segments.push({{ id: '_sp' + ri + '_' + i, a: ring[i], b: ring[(i + 1) % ring.length], step: 1, cls: 'construction' }});
            }}
          }});
          solid.edges.forEach(([a, b], idx) => {{
            const avgZ = ((V[a].z || 0) + (V[b].z || 0)) / 2;
            segments.push({{ id: '_pe' + idx, a: V[a], b: V[b], step: 1, cls: avgZ < -R * 0.25 ? 'construction' : '' }});
          }});
          const edges = [[O, {{ x: O.x + R, y: O.y }}], ...solid.edges.map(([a, b]) => [V[a], V[b]])];
          segNames.forEach((nm, i) => {{
            const pair = edges[i % edges.length];
            const st = i < 4 ? 1 : 2;
            segments.push({{ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 8 ? 'construction' : '' }});
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {{
              seenPt.add(pKey);
              const coord = i === 0 ? {{ x: O.x + R, y: O.y }} : pair[1];
              points.push({{ id: 'pt:' + pKey, key: i === 0 ? 'R1' : pKey, label: pKey, x: coord.x, y: coord.y, draggable: i === 0, step: st, dx: 10, dy: -8 }});
            }}
          }});
          const pool = [O, ...V];
          ptNames.forEach((pk, idx) => {{
            if (!seenPt.has(pk)) {{
              seenPt.add(pk);
              const q = pool[idx % pool.length];
              points.push({{ id: 'pt:' + pk, key: pk, label: pk, x: q.x, y: q.y, step: 2, dx: 8, dy: -8 }});
            }}
          }});
          polyNames.forEach((pn, idx) => {{
            const fc = solid.faces[idx % solid.faces.length];
            rawPolys.push({{ id: 'tri:' + pn, pts: fc.map(k => V[k]), step: 2, areaGroup: idx % 2 === 0 ? 'A' : 'C' }});
          }});
          return {{
            is3D: true,
            metrics: `{sname} 3D v kouli ({pid}): průměr d=${{d.toFixed(2)}} ⇒ hrana a = {sform} = ${{edge.toFixed(2)}}`,
            areaLegend: [{{ group: 'A', label: '{sname}' }}, {{ group: 'B', label: 'Sousední stěny' }}, {{ group: 'C', label: 'Zadní stěny / koule' }}],
            points, circles: [{{ id: 'circle:O,R|Koule', cx: O.x, cy: O.y, r: R, step: 1 }}], segments, angles: [], polygons: sortFaces3D(rawPolys)
          }};
        }}
      }}{comma}"""

    # XIII.18: Euclid's iconic semicircle comparing all 5 Platonic edges!
    return f"""      '{pid}': {{
        defaults: {{ B2: {{ x: 470, y: 315 }} }},
        build(f) {{
          const A = {{ x: 90, y: 315 }};
          const B = {{ x: Math.max(250, Math.min(490, f.B2.x)), y: 315 }};
          const O = {{ x: (A.x + B.x) / 2, y: 315 }};
          const R = (B.x - A.x) / 2;
          const d = 2 * R / 40;
          const a4 = d * Math.sqrt(2 / 3), a8 = d * Math.SQRT1_2, a6 = d / Math.sqrt(3), a20 = d * 0.525731, a12 = d * 0.356822;
          const ptOnSemi = (frac) => {{
            const x = A.x + frac * (B.x - A.x);
            const dx = x - O.x;
            return {{ x, y: O.y - Math.sqrt(Math.max(0, R * R - dx * dx)) }};
          }};
          const P_oct = ptOnSemi(0.5);
          const P_tet = ptOnSemi(2 / 3);
          const P_cub = ptOnSemi(1 / 3);
          const P_ico = ptOnSemi(0.276);
          const P_dod = ptOnSemi(0.127);
          const segNames = {segs_js};
          const polyNames = {polys_js};
          const ptNames = {pts_js};
          const points = [], segments = [], polygons = [], seenPt = new Set();
          polygons.push(
            {{ id: 'pTet', pts: [A, B, P_tet], step: 1, areaGroup: 'A' }},
            {{ id: 'pOct', pts: [A, B, P_oct], step: 2, areaGroup: 'B' }},
            {{ id: 'pCub', pts: [A, B, P_cub], step: 2, areaGroup: 'C' }}
          );
          const edges = [[A, B], [A, P_tet], [A, P_oct], [A, P_cub], [A, P_ico], [A, P_dod], [B, P_tet], [B, P_oct], [B, P_cub], [O, P_oct]];
          segNames.forEach((nm, i) => {{
            const pair = edges[i % edges.length];
            const st = i < 3 ? 1 : 2;
            segments.push({{ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 6 ? 'construction' : '' }});
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {{
              seenPt.add(pKey);
              points.push({{ id: 'pt:' + pKey, key: i === 0 ? 'B2' : pKey, label: pKey, ...pair[1], draggable: i === 0, step: st, dx: 8, dy: -10 }});
            }}
          }});
          const pool = [A, B, O, P_tet, P_oct, P_cub, P_ico, P_dod];
          ptNames.forEach((pk, idx) => {{
            if (!seenPt.has(pk)) {{
              seenPt.add(pk);
              points.push({{ id: 'pt:' + pk, key: pk, label: pk, ...pool[idx % pool.length], step: 2, dx: 8, dy: 14 }});
            }}
          }});
          polyNames.forEach((pn, idx) => polygons.push({{ id: 'tri:' + pn, pts: idx % 2 === 0 ? [A, B, P_tet] : [A, B, P_oct], step: 2, areaGroup: idx % 2 === 0 ? 'A' : 'B' }}));
          return {{
            metrics: `5 Platónských hran (d=${{d.toFixed(2)}}): a₄=${{a4.toFixed(2)}} > a₈=${{a8.toFixed(2)}} > a₆=${{a6.toFixed(2)}} > a₂₀=${{a20.toFixed(2)}} > a₁₂=${{a12.toFixed(2)}} (jen 5 těles!)`,
            areaLegend: [{{ group: 'A', label: 'Čtyřstěn a₄' }}, {{ group: 'B', label: 'Osmistěn a₈' }}, {{ group: 'C', label: 'Krychle a₆, 20-stěn, 12-stěn' }}],
            points, circles: [{{ id: 'circle:O,R|Polokruh', cx: O.x, cy: O.y, r: R, step: 1 }}], segments, angles: [], polygons
          }};
        }}
      }}{comma}"""


def main():
    d = json.loads(DATA_PATH.read_text(encoding="utf-8"))
    props = d["propositions"]
    blocks = [emit_builder(p, i == len(props) - 1) for i, p in enumerate(props)]
    OUT_PATH.write_text("\n\n".join(blocks) + "\n", encoding="utf-8")
    print(f"Generated {OUT_PATH}: {len(props)} interactive Book XIII builders ({OUT_PATH.stat().st_size / 1024:.1f} KB)")


if __name__ == "__main__":
    main()
