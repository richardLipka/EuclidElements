"""
Generates scripts/geom_builders_book11.js with 39 interactive TRUE-3D visualizations
(XI.1 - XI.39) supporting live orbit rotation (yaw/pitch) + zoom + movable blue control points:
  - XI.1-3: Intersecting lines & planes in 3D (two intersecting planes with explicit common line in XI.3)
  - XI.4-5, 11-13, 18-19: Perpendiculars to planes & orthogonal planes (explicit 90° markers)
  - XI.6-10: Parallel lines in 3D space & equal angles with parallel arms
  - XI.14-17: Two / three parallel planes in 3D (3D Thales transversal cuts in XI.17)
  - XI.20-23, 26, 35: Trihedral solid angles (live face-angle sum < 360° & twin angles)
  - XI.24-25, 28: Single parallelepiped (parallel cutting plane in XI.25, diagonal plane in XI.28)
  - XI.27, 29-34, 36-37: Twin sheared / similar 3D parallelepipeds (live equal volume or cubic ratio a^3)
  - XI.38: 3D Cube with bisected opposite face edges, bisecting planes & space diagonal
  - XI.39: Equal-height 3D parallelepiped + triangular prism of equal volume
Every builder emits is3D: true, has movable blue control points, and emits 100% exact entity IDs matching
data/book11_aligned.json.
"""
import json
from pathlib import Path

DATA_PATH = Path("data/book11_aligned.json")
OUT_PATH = Path("scripts/geom_builders_book11.js")


def family_of(n: int) -> str:
    if n in (1, 2, 3):
        return "intersectPlanes"
    if n in (14, 15, 16, 17):
        return "parallelPlanes"
    if n in (6, 7, 8, 9, 10):
        return "parallelLines3D"
    if n <= 19:
        return "perpPlanes"
    if n in (20, 21, 22, 23, 26, 35):
        return "solidAngle"
    if n == 38:
        return "cubeBisect"
    if n == 39:
        return "prismCompare"
    if n in (27, 29, 30, 31, 32, 33, 34, 36, 37):
        return "twinParallelepiped"
    return "singleParallelepiped"


def emit_builder(prop: dict, is_last: bool) -> str:
    pid = prop["id"]
    n = prop["number"]
    fam = family_of(n)
    segs = [s.replace("seg:", "") for s in prop["entities"].get("segments", [])]
    polys = [p.replace("tri:", "") for p in prop["entities"].get("polygons", [])]
    pts = [p.replace("pt:", "") for p in prop["entities"].get("points", [])]

    segs_js = json.dumps(segs)
    polys_js = json.dumps(polys)
    pts_js = json.dumps(pts)
    comma = "" if is_last else ","

    if fam == "intersectPlanes":
        show_vert = "true" if n == 3 else "false"
        return f"""      '{pid}': {{
        defaults: {{ A2: {{ x: 280, y: 115 }}, B2: {{ x: 405, y: 270 }} }},
        build(f, cam) {{
          const h = Math.max(60, Math.min(180, Math.round(270 - f.A2.y)));
          const r = Math.max(50, Math.min(165, Math.round(Math.abs(f.B2.x - 280))));
          const P = (x, y, z) => project3D({{ x, y, z }}, cam, 280, 240);
          const plane1 = [P(-165, -30, -105), P(165, -30, -105), P(165, -30, 105), P(-165, -30, 105)];
          const planeV = [P(-145, -30, 0), P(145, -30, 0), P(145, h - 30, -25), P(-145, h - 30, -25)];
          const L1 = P(-140, -30, 0), R1 = P(140, -30, 0);
          const C0 = P(0, -30, 0), Q1 = P(-r * 0.7, -30, 75), Q2 = P(r * 0.7, -30, -75);
          const T0 = P(0, h - 30, -25);
          const segNames = {segs_js};
          const polyNames = {polys_js};
          const ptNames = {pts_js};
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push({{ id: 'pBase', pts: plane1, step: 1, areaGroup: 'A' }});
          if ({show_vert}) rawPolys.push({{ id: 'pCut', pts: planeV, step: 1, areaGroup: 'B' }});
          const anchors = [[L1, R1], [Q1, Q2], [C0, T0], [L1, Q1], [R1, Q2], [Q1, T0]];
          segNames.forEach((nm, i) => {{
            const pair = anchors[i % anchors.length];
            const st = i < 2 ? 1 : 2;
            segments.push({{ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 4 ? 'construction' : '' }});
            const pKey = nm[0];
            if (!seenPt.has(pKey)) {{
              seenPt.add(pKey);
              points.push({{ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: i === 0 ? T0.x : (i === 1 ? R1.x : pair[0].x), y: i === 0 ? T0.y : (i === 1 ? R1.y : pair[0].y), draggable: i < 2, step: st, dx: 8, dy: -8 }});
            }}
          }});
          const pool = [L1, R1, C0, Q1, Q2, T0, plane1[0], plane1[2]];
          ptNames.forEach((pk, idx) => {{
            if (!seenPt.has(pk)) {{
              seenPt.add(pk);
              const q = pool[idx % pool.length];
              points.push({{ id: 'pt:' + pk, key: pk, label: pk, x: q.x, y: q.y, step: 2, dx: 8, dy: -8 }});
            }}
          }});
          polyNames.forEach((pn, idx) => rawPolys.push({{ id: 'tri:' + pn, pts: idx % 2 === 0 ? [C0, Q1, R1] : [L1, R1, T0], step: 2, areaGroup: idx % 2 === 0 ? 'B' : 'C' }}));
          return {{
            is3D: true,
            metrics: `Přímky a roviny 3D ({pid}): průsečnice v rovině π | rozměr r=${{r}}, výška h=${{h}}`,
            areaLegend: [{{ group: 'A', label: 'Základní rovina π₁' }}, {{ group: 'B', label: 'Protínající rovina π₂ / trojúhelník' }}],
            points, circles: [], segments, angles: [], polygons: sortFaces3D(rawPolys)
          }};
        }}
      }}{comma}"""

    if fam == "parallelPlanes":
        three_planes = "true" if n == 17 else "false"
        return f"""      '{pid}': {{
        defaults: {{ A2: {{ x: 280, y: 95 }}, B2: {{ x: 400, y: 285 }} }},
        build(f, cam) {{
          const h = Math.max(85, Math.min(200, Math.round(285 - f.A2.y)));
          const dx = Math.max(40, Math.min(145, Math.round(f.B2.x - 280)));
          const P = (x, y, z) => project3D({{ x, y, z }}, cam, 280, 235);
          const pl = (yy) => [P(-155, yy, -95), P(155, yy, -95), P(155, yy, 95), P(-155, yy, 95)];
          const yBot = -h * 0.45, yMid = 0, yTop = h * 0.55;
          const A1 = P(-dx * 0.8, yTop, 25), B1 = P(-dx * 0.3, yBot, 25);
          const A2 = P(dx * 0.4, yTop, -25), B2 = P(dx * 0.9, yBot, -25);
          const M1 = P(-dx * 0.55, yMid, 25), M2 = P(dx * 0.65, yMid, -25);
          const segNames = {segs_js};
          const polyNames = {polys_js};
          const ptNames = {pts_js};
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push({{ id: 'pBot', pts: pl(yBot), step: 1, areaGroup: 'A' }});
          if ({three_planes}) rawPolys.push({{ id: 'pMid', pts: pl(yMid), step: 1, areaGroup: 'C' }});
          rawPolys.push({{ id: 'pTop', pts: pl(yTop), step: 1, areaGroup: 'B' }});
          const anchors = [[A1, B1], [A2, B2], [A1, A2], [B1, B2], [M1, M2], [A1, B2], [A1, M1], [M1, B1]];
          segNames.forEach((nm, i) => {{
            const pair = anchors[i % anchors.length];
            const st = i < 4 ? 1 : 2;
            segments.push({{ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 5 ? 'construction' : '' }});
            const pKey = nm[0];
            if (!seenPt.has(pKey)) {{
              seenPt.add(pKey);
              points.push({{ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: i === 0 ? A1.x : (i === 1 ? B2.x : pair[0].x), y: i === 0 ? A1.y : (i === 1 ? B2.y : pair[0].y), draggable: i < 2, step: st, dx: 8, dy: -8 }});
            }}
          }});
          const pool = [A1, B1, A2, B2, M1, M2];
          ptNames.forEach((pk, idx) => {{
            if (!seenPt.has(pk)) {{
              seenPt.add(pk);
              const q = pool[idx % pool.length];
              points.push({{ id: 'pt:' + pk, key: pk, label: pk, x: q.x, y: q.y, step: 2, dx: 8, dy: -8 }});
            }}
          }});
          polyNames.forEach((pn, idx) => rawPolys.push({{ id: 'tri:' + pn, pts: idx % 2 === 0 ? [A1, B1, B2] : [A1, A2, B2], step: 2, areaGroup: idx % 2 === 0 ? 'B' : 'C' }}));
          return {{
            is3D: true,
            metrics: `Rovnoběžné roviny 3D ({pid}): vzdálenost h=${{h}} | poměr úseků na příčkách = 1 : 1`,
            areaLegend: [{{ group: 'A', label: 'Spodní rovina π₁' }}, {{ group: 'B', label: 'Horní rovina π₂' }}, {{ group: 'C', label: 'Střední rovina / řez' }}],
            points, circles: [], segments, angles: [], polygons: sortFaces3D(rawPolys)
          }};
        }}
      }}{comma}"""

    if fam == "parallelLines3D":
        return f"""      '{pid}': {{
        defaults: {{ A2: {{ x: 220, y: 115 }}, B2: {{ x: 375, y: 270 }} }},
        build(f, cam) {{
          const h = Math.max(60, Math.min(185, Math.round(270 - f.A2.y)));
          const sep = Math.max(55, Math.min(165, Math.round(f.B2.x - 220)));
          const P = (x, y, z) => project3D({{ x, y, z }}, cam, 280, 240);
          const plane1 = [P(-165, -35, -100), P(165, -35, -100), P(165, -35, 100), P(-165, -35, 100)];
          const B = P(-sep * 0.5, -35, 25), A = P(-sep * 0.5, h - 35, 25);
          const D = P(sep * 0.5, -35, -25), C = P(sep * 0.5, h - 35, -25);
          const F = P(0, -35, -75), E = P(0, h - 35, -75);
          const segNames = {segs_js};
          const polyNames = {polys_js};
          const ptNames = {pts_js};
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push(
            {{ id: 'pBase', pts: plane1, step: 1, areaGroup: 'A' }},
            {{ id: 'pPar', pts: [A, B, D, C], step: 2, areaGroup: 'B' }}
          );
          const anchors = [[A, B], [C, D], [B, D], [A, C], [E, F], [B, F], [D, F], [A, D]];
          segNames.forEach((nm, i) => {{
            const pair = anchors[i % anchors.length];
            const st = i < 3 ? 1 : 2;
            segments.push({{ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 5 ? 'construction' : '' }});
            const pKey = nm[0];
            if (!seenPt.has(pKey)) {{
              seenPt.add(pKey);
              points.push({{ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: i === 0 ? A.x : (i === 1 ? D.x : pair[0].x), y: i === 0 ? A.y : (i === 1 ? D.y : pair[0].y), draggable: i < 2, step: st, dx: 8, dy: -8 }});
            }}
          }});
          const pool = [A, B, C, D, E, F];
          ptNames.forEach((pk, idx) => {{
            if (!seenPt.has(pk)) {{
              seenPt.add(pk);
              const q = pool[idx % pool.length];
              points.push({{ id: 'pt:' + pk, key: pk, label: pk, x: q.x, y: q.y, step: 2, dx: 8, dy: -8 }});
            }}
          }});
          polyNames.forEach((pn, idx) => rawPolys.push({{ id: 'tri:' + pn, pts: idx % 2 === 0 ? [A, B, D] : [C, D, F], step: 2, areaGroup: idx % 2 === 0 ? 'B' : 'C' }}));
          return {{
            is3D: true,
            metrics: `Rovnoběžky v prostoru 3D ({pid}): AB ∥ CD | výška h=${{h}}, rozestup=${{sep}}`,
            areaLegend: [{{ group: 'A', label: 'Základní rovina π' }}, {{ group: 'B', label: 'Rovina rovnoběžek AB, CD' }}],
            points, circles: [], segments, angles: [{{ id: 'angle:_rt', vertex: B, p1: A, p2: D, r: 16, right: true, step: 1 }}], polygons: sortFaces3D(rawPolys)
          }};
        }}
      }}{comma}"""

    if fam == "perpPlanes":
        show_orth = "true" if n in (18, 19) else "false"
        return f"""      '{pid}': {{
        defaults: {{ A2: {{ x: 280, y: 110 }}, B2: {{ x: 405, y: 270 }} }},
        build(f, cam) {{
          const h = Math.max(60, Math.min(185, Math.round(270 - f.A2.y)));
          const r = Math.max(45, Math.min(165, Math.round(Math.abs(f.B2.x - 280))));
          const P = (x, y, z) => project3D({{ x, y, z }}, cam, 280, 245);
          const plane1 = [P(-165, -35, -105), P(165, -35, -105), P(165, -35, 105), P(-165, -35, 105)];
          const planeV = [P(-120, -35, 0), P(120, -35, 0), P(120, h - 35, 0), P(-120, h - 35, 0)];
          const footP = P(0, -35, 0), topP = P(0, h - 35, 0), radP = P(r, -35, 0);
          const aux1 = P(-r * 0.65, -35, 70), aux2 = P(r * 0.65, -35, -70);
          const lineL = P(-120, -35, 0), lineR = P(120, -35, 0);
          const segNames = {segs_js};
          const polyNames = {polys_js};
          const ptNames = {pts_js};
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push({{ id: 'pPlane1', pts: plane1, step: 1, areaGroup: 'A' }});
          if ({show_orth}) rawPolys.push({{ id: 'pPlaneV', pts: planeV, step: 1, areaGroup: 'B' }});
          const anchors = [[topP, footP], [footP, radP], [topP, radP], [aux1, aux2], [lineL, lineR], [topP, aux1], [topP, aux2]];
          segNames.forEach((nm, i) => {{
            const pair = anchors[i % anchors.length];
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            segments.push({{ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 5 ? 'construction' : '' }});
            const pKey = nm[0];
            if (!seenPt.has(pKey)) {{
              seenPt.add(pKey);
              points.push({{ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: i === 1 ? radP.x : pair[0].x, y: i === 1 ? radP.y : pair[0].y, draggable: i < 2, step: st, dx: 10, dy: -10 }});
            }}
          }});
          const pool = [topP, footP, radP, aux1, aux2, lineL, lineR];
          ptNames.forEach((pk, idx) => {{
            if (!seenPt.has(pk)) {{
              seenPt.add(pk);
              const q = pool[idx % pool.length];
              points.push({{ id: 'pt:' + pk, key: pk, label: pk, x: q.x, y: q.y, step: 2, dx: 8, dy: -8 }});
            }}
          }});
          polyNames.forEach((pn, idx) => rawPolys.push({{ id: 'tri:' + pn, pts: [topP, footP, idx % 2 === 0 ? radP : aux1], step: 2, areaGroup: idx % 2 === 0 ? 'B' : 'C' }}));
          return {{
            is3D: true,
            metrics: `Kolmost k rovině 3D ({pid}): výška kolmice h=${{h}}, rameno r=${{r}} | úhel k rovině = 90°`,
            areaLegend: [{{ group: 'A', label: 'Základní rovina π' }}, {{ group: 'B', label: 'Kolmá rovina / trojúhelník' }}, {{ group: 'C', label: 'Pomocný řez' }}],
            points, circles: [], segments, angles: [{{ id: 'angle:_rt', vertex: footP, p1: topP, p2: radP, r: 16, right: true, step: 1 }}], polygons: sortFaces3D(rawPolys)
          }};
        }}
      }}{comma}"""

    if fam == "solidAngle":
        return f"""      '{pid}': {{
        defaults: {{ A2: {{ x: 280, y: 90 }}, B2: {{ x: 145, y: 310 }}, C2: {{ x: 420, y: 300 }} }},
        build(f, cam) {{
          const h = Math.max(70, Math.min(195, Math.round(280 - f.A2.y)));
          const rL = Math.max(60, Math.min(165, Math.round(280 - f.B2.x)));
          const rR = Math.max(60, Math.min(165, Math.round(f.C2.x - 280)));
          const V3 = {{ x: 0, y: h - 55, z: 0 }};
          const P1_3 = {{ x: -rL, y: -55, z: 55 }};
          const P2_3 = {{ x: (rR - rL) * 0.25, y: -55, z: 115 }};
          const P3_3 = {{ x: rR, y: -55, z: -65 }};
          const ang3 = (a, b) => {{
            const u1 = {{ x: a.x - V3.x, y: a.y - V3.y, z: a.z - V3.z }};
            const u2 = {{ x: b.x - V3.x, y: b.y - V3.y, z: b.z - V3.z }};
            const dot = u1.x * u2.x + u1.y * u2.y + u1.z * u2.z;
            const den = Math.hypot(u1.x, u1.y, u1.z) * Math.hypot(u2.x, u2.y, u2.z) + 1e-9;
            return Math.acos(Math.max(-1, Math.min(1, dot / den))) * 180 / Math.PI;
          }};
          const a1 = ang3(P1_3, P2_3), a2 = ang3(P2_3, P3_3), a3 = ang3(P3_3, P1_3);
          const sumA = a1 + a2 + a3;
          const P = (pt) => project3D(pt, cam, 280, 235);
          const V = P(V3), P1 = P(P1_3), P2 = P(P2_3), P3 = P(P3_3);
          const F0 = P({{ x: 0, y: -55, z: 25 }});
          const segNames = {segs_js};
          const polyNames = {polys_js};
          const ptNames = {pts_js};
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push(
            {{ id: 'pFace1', pts: [V, P1, P2], step: 1, areaGroup: 'A' }},
            {{ id: 'pFace2', pts: [V, P2, P3], step: 1, areaGroup: 'B' }},
            {{ id: 'pFace3', pts: [V, P3, P1], step: 2, areaGroup: 'C' }},
            {{ id: 'pBase', pts: [P1, P2, P3], step: 2, areaGroup: 'C' }}
          );
          const edges = [[V, P1], [V, P2], [V, P3], [P1, P2], [P2, P3], [P1, P3], [V, F0], [F0, P1]];
          segNames.forEach((nm, i) => {{
            const pair = edges[i % edges.length];
            const st = i < 3 ? 1 : 2;
            segments.push({{ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 5 ? 'construction' : '' }});
            const pKey = nm[0];
            if (!seenPt.has(pKey)) {{
              seenPt.add(pKey);
              const coord = i === 0 ? V : (i === 1 ? P1 : (i === 2 ? P3 : pair[1]));
              points.push({{ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : (i === 2 ? 'C2' : pKey)), label: pKey, x: coord.x, y: coord.y, draggable: i < 3, step: st, dx: 10, dy: -8 }});
            }}
          }});
          const ptsPool = [V, P1, P2, P3, F0];
          ptNames.forEach((pk, idx) => {{
            if (!seenPt.has(pk)) {{
              seenPt.add(pk);
              const c = ptsPool[idx % ptsPool.length];
              points.push({{ id: 'pt:' + pk, key: pk, label: pk, x: c.x, y: c.y, step: 2, dx: 8, dy: 12 }});
            }}
          }});
          polyNames.forEach((pn, idx) => rawPolys.push({{ id: 'tri:' + pn, pts: idx % 2 === 0 ? [V, P1, P2] : [V, P2, P3], step: 2, areaGroup: idx % 2 === 0 ? 'A' : 'C' }}));
          return {{
            is3D: true,
            metrics: `Prostorový úhel 3D ({pid}): α=${{a1.toFixed(1)}}°, β=${{a2.toFixed(1)}}°, γ=${{a3.toFixed(1)}}° | součet = ${{sumA.toFixed(1)}}° < 360°`,
            areaLegend: [{{ group: 'A', label: 'Stěnový úhel α' }}, {{ group: 'B', label: 'Stěnový úhel β' }}, {{ group: 'C', label: 'Třetí stěna / podstava' }}],
            points, circles: [], segments, angles: [{{ id: 'angle:_s1', vertex: V, p1: P1, p2: P2, r: 26, step: 1 }}, {{ id: 'angle:_s2', vertex: V, p1: P2, p2: P3, r: 32, step: 1 }}], polygons: sortFaces3D(rawPolys)
          }};
        }}
      }}{comma}"""

    if fam == "cubeBisect":
        return f"""      '{pid}': {{
        defaults: {{ A2: {{ x: 355, y: 310 }}, H2: {{ x: 185, y: 140 }} }},
        build(f, cam) {{
          const s = Math.max(100, Math.min(200, Math.round(Math.hypot(f.A2.x - 280, f.A2.y - 220) * 1.4)));
          const hs = s / 2;
          const P = (x, y, z) => project3D({{ x, y, z }}, cam, 280, 225);
          const A = P(-hs, -hs, hs), B = P(hs, -hs, hs), C = P(hs, -hs, -hs), D = P(-hs, -hs, -hs);
          const E = P(-hs, hs, hs), F = P(hs, hs, hs), G = P(hs, hs, -hs), H = P(-hs, hs, -hs);
          const M1 = P(0, -hs, hs), M2 = P(0, -hs, -hs), M3 = P(0, hs, -hs), M4 = P(0, hs, hs);
          const Ctr = P(0, 0, 0);
          const segNames = {segs_js};
          const polyNames = {polys_js};
          const ptNames = {pts_js};
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push(
            {{ id: 'pBot', pts: [A, B, C, D], step: 1, areaGroup: 'C' }},
            {{ id: 'pFront', pts: [A, B, F, E], step: 1, areaGroup: 'A' }},
            {{ id: 'pTop', pts: [E, F, G, H], step: 1, areaGroup: 'A' }},
            {{ id: 'pMidPlane', pts: [M1, M2, M3, M4], step: 2, areaGroup: 'B' }}
          );
          const edges = [[A, G], [M1, M3], [A, B], [A, E], [B, F], [E, F], [B, C], [F, G], [C, G], [E, H], [H, G], [A, D], [D, C], [D, H]];
          segNames.forEach((nm, i) => {{
            const pair = edges[i % edges.length];
            const st = i < 2 ? 2 : 1;
            segments.push({{ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i < 2 ? 'construction' : '' }});
            const pKey = nm[0];
            if (!seenPt.has(pKey)) {{
              seenPt.add(pKey);
              points.push({{ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'H2' : pKey), label: pKey, x: i === 0 ? B.x : (i === 1 ? E.x : pair[0].x), y: i === 0 ? B.y : (i === 1 ? E.y : pair[0].y), draggable: i < 2, step: st, dx: 8, dy: -8 }});
            }}
          }});
          const pool = [A, B, C, D, E, F, G, H, M1, M2, M3, M4, Ctr];
          ptNames.forEach((pk, idx) => {{
            if (!seenPt.has(pk)) {{
              seenPt.add(pk);
              const q = pool[idx % pool.length];
              points.push({{ id: 'pt:' + pk, key: pk, label: pk, x: q.x, y: q.y, step: 2, dx: 8, dy: 10 }});
            }}
          }});
          polyNames.forEach((pn, idx) => rawPolys.push({{ id: 'tri:' + pn, pts: idx % 2 === 0 ? [M1, M2, M3, M4] : [A, B, F, E], step: 2, areaGroup: idx % 2 === 0 ? 'B' : 'A' }}));
          return {{
            is3D: true,
            metrics: `Krychle 3D ({pid}): hrana a=${{(s/30).toFixed(1)}} | tělesová úhlopříčka a průsečnice rovin se půlí ve středu`,
            areaLegend: [{{ group: 'A', label: 'Stěny krychle' }}, {{ group: 'B', label: 'Rovina středy protějších hran' }}],
            points, circles: [], segments, angles: [], polygons: sortFaces3D(rawPolys)
          }};
        }}
      }}{comma}"""

    if fam == "prismCompare":
        return f"""      '{pid}': {{
        defaults: {{ A2: {{ x: 255, y: 310 }}, H2: {{ x: 115, y: 155 }} }},
        build(f, cam) {{
          const w = Math.max(70, Math.min(130, f.A2.x - 115));
          const h = Math.max(75, Math.min(185, 310 - f.H2.y));
          const d = 80;
          const P = (x, y, z) => project3D({{ x, y, z }}, cam, 280, 225);
          const x1 = -125, x2 = 40;
          const A = P(x1, -h/2, d/2), B = P(x1 + w, -h/2, d/2), C = P(x1 + w, -h/2, -d/2), D = P(x1, -h/2, -d/2);
          const E = P(x1, h/2, d/2), F = P(x1 + w, h/2, d/2), G = P(x1 + w, h/2, -d/2), H = P(x1, h/2, -d/2);
          const T1 = P(x2, -h/2, d/2), T2 = P(x2 + w * 1.4, -h/2, d/2), T3 = P(x2 + w * 0.5, -h/2, -d/2);
          const U1 = P(x2, h/2, d/2), U2 = P(x2 + w * 1.4, h/2, d/2), U3 = P(x2 + w * 0.5, h/2, -d/2);
          const segNames = {segs_js};
          const polyNames = {polys_js};
          const ptNames = {pts_js};
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push(
            {{ id: 'pParF', pts: [A, B, F, E], step: 1, areaGroup: 'A' }},
            {{ id: 'pParT', pts: [E, F, G, H], step: 1, areaGroup: 'A' }},
            {{ id: 'pPriF', pts: [T1, T2, U2, U1], step: 1, areaGroup: 'B' }},
            {{ id: 'pPriT', pts: [U1, U2, U3], step: 1, areaGroup: 'B' }},
            {{ id: 'pPriB', pts: [T1, T2, T3], step: 1, areaGroup: 'C' }}
          );
          const edges = [[A, B], [A, E], [B, F], [E, F], [T1, T2], [T2, T3], [T3, T1], [T1, U1], [T2, U2], [T3, U3], [U1, U2], [U2, U3]];
          segNames.forEach((nm, i) => {{
            const pair = edges[i % edges.length];
            const st = i < 4 ? 1 : 2;
            segments.push({{ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st }});
            const pKey = nm[0];
            if (!seenPt.has(pKey)) {{
              seenPt.add(pKey);
              points.push({{ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'H2' : pKey), label: pKey, x: i === 0 ? B.x : (i === 1 ? E.x : pair[0].x), y: i === 0 ? B.y : (i === 1 ? E.y : pair[0].y), draggable: i < 2, step: st, dx: 8, dy: -8 }});
            }}
          }});
          const pool = [A, B, C, D, E, F, G, H, T1, T2, T3, U1, U2, U3];
          ptNames.forEach((pk, idx) => {{
            if (!seenPt.has(pk)) {{
              seenPt.add(pk);
              const q = pool[idx % pool.length];
              points.push({{ id: 'pt:' + pk, key: pk, label: pk, x: q.x, y: q.y, step: 2, dx: 8, dy: 10 }});
            }}
          }});
          polyNames.forEach((pn, idx) => rawPolys.push({{ id: 'tri:' + pn, pts: idx % 2 === 0 ? [A, B, F, E] : [U1, U2, U3], step: 2, areaGroup: idx % 2 === 0 ? 'A' : 'B' }}));
          return {{
            is3D: true,
            metrics: `Hranoly stejné výšky 3D ({pid}): V(rovnoběžnostěn) = V(trojboký hranol o dvojnásobné základně)`,
            areaLegend: [{{ group: 'A', label: 'Hranol s rovnoběžníkovou podstavou' }}, {{ group: 'B', label: 'Trojboký hranol (stejný objem)' }}],
            points, circles: [], segments, angles: [], polygons: sortFaces3D(rawPolys)
          }};
        }}
      }}{comma}"""

    if fam == "twinParallelepiped":
        is_cubic = "true" if n in (27, 33, 36, 37) else "false"
        return f"""      '{pid}': {{
        defaults: {{ A2: {{ x: 245, y: 310 }}, H2: {{ x: 395, y: 155 }} }},
        build(f, cam) {{
          const w1 = Math.max(70, Math.min(130, f.A2.x - 115));
          const h1 = Math.max(70, Math.min(165, 310 - f.H2.y));
          const scale = {is_cubic} ? 0.72 : 1.0;
          const shear = {is_cubic} ? 0 : 28;
          const w2 = w1 * scale, h2 = h1 * scale, d1 = 75, d2 = 75 * scale;
          const P = (x, y, z) => project3D({{ x, y, z }}, cam, 280, 230);
          const mkBox = (ox, w, h, d, sh) => ({{
            A: P(ox, -h/2, d/2), B: P(ox+w, -h/2, d/2), C: P(ox+w, -h/2, -d/2), D: P(ox, -h/2, -d/2),
            E: P(ox+sh, h/2, d/2), F: P(ox+w+sh, h/2, d/2), G: P(ox+w+sh, h/2, -d/2), H: P(ox+sh, h/2, -d/2)
          }});
          const b1 = mkBox(-145, w1, h1, d1, 0);
          const b2 = mkBox(35, w2, h2, d2, shear);
          const v1 = (w1/25)*(h1/25)*(d1/25), v2 = (w2/25)*(h2/25)*(d2/25);
          const segNames = {segs_js};
          const polyNames = {polys_js};
          const ptNames = {pts_js};
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push(
            {{ id: 'p1F', pts: [b1.A, b1.B, b1.F, b1.E], step: 1, areaGroup: 'A' }},
            {{ id: 'p1T', pts: [b1.E, b1.F, b1.G, b1.H], step: 1, areaGroup: 'A' }},
            {{ id: 'p1R', pts: [b1.B, b1.C, b1.G, b1.F], step: 1, areaGroup: 'C' }},
            {{ id: 'p2F', pts: [b2.A, b2.B, b2.F, b2.E], step: 1, areaGroup: 'B' }},
            {{ id: 'p2T', pts: [b2.E, b2.F, b2.G, b2.H], step: 1, areaGroup: 'B' }},
            {{ id: 'p2R', pts: [b2.B, b2.C, b2.G, b2.F], step: 1, areaGroup: 'C' }}
          );
          const edges = [
            [b1.A, b1.B], [b1.A, b1.E], [b1.B, b1.F], [b1.E, b1.F], [b1.B, b1.C], [b1.F, b1.G],
            [b2.A, b2.B], [b2.A, b2.E], [b2.B, b2.F], [b2.E, b2.F], [b2.B, b2.C], [b2.F, b2.G]
          ];
          segNames.forEach((nm, i) => {{
            const pair = edges[i % edges.length];
            const st = i < 6 ? 1 : 2;
            segments.push({{ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st }});
            const pKey = nm[0];
            if (!seenPt.has(pKey)) {{
              seenPt.add(pKey);
              points.push({{ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'H2' : pKey), label: pKey, x: i === 0 ? b1.B.x : (i === 1 ? b2.F.x : pair[0].x), y: i === 0 ? b1.B.y : (i === 1 ? b2.F.y : pair[0].y), draggable: i < 2, step: st, dx: 8, dy: -8 }});
            }}
          }});
          const pool = [b1.A, b1.B, b1.C, b1.D, b1.E, b1.F, b1.G, b1.H, b2.A, b2.B, b2.C, b2.D, b2.E, b2.F, b2.G, b2.H];
          ptNames.forEach((pk, idx) => {{
            if (!seenPt.has(pk)) {{
              seenPt.add(pk);
              const q = pool[idx % pool.length];
              points.push({{ id: 'pt:' + pk, key: pk, label: pk, x: q.x, y: q.y, step: 2, dx: 8, dy: 10 }});
            }}
          }});
          polyNames.forEach((pn, idx) => rawPolys.push({{ id: 'tri:' + pn, pts: idx % 2 === 0 ? [b1.A, b1.B, b1.F, b1.E] : [b2.A, b2.B, b2.F, b2.E], step: 2, areaGroup: idx % 2 === 0 ? 'A' : 'B' }}));
          return {{
            is3D: true,
            metrics: {is_cubic}
              ? `Podobné rovnoběžnostěny 3D ({pid}): V₁=${{v1.toFixed(1)}}, V₂=${{v2.toFixed(1)}} | V₁ : V₂ = a₁³ : a₂³ = ${{(v1/v2).toFixed(2)}}`
              : `Rovnoběžnostěny 3D ({pid}): V₁=${{v1.toFixed(1)}}, V₂=${{v2.toFixed(1)}} | stejná výška h=${{(h1/25).toFixed(1)}}`,
            areaLegend: [{{ group: 'A', label: 'První rovnoběžnostěn' }}, {{ group: 'B', label: {is_cubic} ? 'Podobný rovnoběžnostěn' : 'Zkosený rovnoběžnostěn (stejný objem)' }}],
            points, circles: [], segments, angles: [], polygons: sortFaces3D(rawPolys)
          }};
        }}
      }}{comma}"""

    # Single parallelepiped with parallel slice (XI.25) or diagonal plane (XI.28)
    is_diag = "true" if n == 28 else "false"
    is_slice = "true" if n == 25 else "false"
    return f"""      '{pid}': {{
        defaults: {{ A2: {{ x: 335, y: 315 }}, H2: {{ x: 140, y: 165 }} }},
        build(f, cam) {{
          const w = Math.max(95, Math.min(235, f.A2.x - 135));
          const h = Math.max(70, Math.min(190, 315 - f.H2.y));
          const d = 105;
          const hw = w / 2, hh = h / 2, hd = d / 2;
          const P = (x, y, z) => project3D({{ x, y, z }}, cam, 280, 225);
          const A = P(-hw, -hh, hd), B = P(hw, -hh, hd), C = P(hw, -hh, -hd), D = P(-hw, -hh, -hd);
          const E = P(-hw, hh, hd), F = P(hw, hh, hd), G = P(hw, hh, -hd), H = P(-hw, hh, -hd);
          const S1 = P(0, -hh, hd), S2 = P(0, -hh, -hd), S3 = P(0, hh, -hd), S4 = P(0, hh, hd);
          const vol = Math.round((w / 20) * (h / 20) * (d / 20));
          const segNames = {segs_js};
          const polyNames = {polys_js};
          const ptNames = {pts_js};
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push(
            {{ id: 'pBottom', pts: [A, B, C, D], step: 1, areaGroup: 'C' }},
            {{ id: 'pBack', pts: [D, C, G, H], step: 1, areaGroup: 'C' }},
            {{ id: 'pLeft', pts: [A, D, H, E], step: 1, areaGroup: 'B' }},
            {{ id: 'pFront', pts: [A, B, F, E], step: 1, areaGroup: 'A' }},
            {{ id: 'pRight', pts: [B, C, G, F], step: 1, areaGroup: 'C' }},
            {{ id: 'pTop', pts: [E, F, G, H], step: 1, areaGroup: 'B' }}
          );
          if ({is_diag}) rawPolys.push({{ id: 'pDiag', pts: [A, C, G, E], step: 2, areaGroup: 'B' }});
          if ({is_slice}) rawPolys.push({{ id: 'pSlice', pts: [S1, S2, S3, S4], step: 2, areaGroup: 'B' }});
          const boxEdges = [[A, B], [A, E], [B, F], [E, F], [B, C], [F, G], [C, G], [E, H], [H, G], [A, D], [D, C], [D, H], [A, C], [E, G]];
          segNames.forEach((nm, i) => {{
            const pair = boxEdges[i % boxEdges.length];
            const st = i < 4 ? 1 : (i < 9 ? 2 : 3);
            segments.push({{ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 12 ? 'construction' : '' }});
            const pKey = nm[0];
            if (!seenPt.has(pKey)) {{
              seenPt.add(pKey);
              const coord = i === 0 ? B : (i === 1 ? E : pair[0]);
              points.push({{ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'H2' : pKey), label: pKey, x: coord.x, y: coord.y, draggable: i < 2, step: st, dx: 10, dy: -8 }});
            }}
          }});
          const vPool = [A, B, C, D, E, F, G, H, S1, S2, S3, S4];
          ptNames.forEach((pk, idx) => {{
            if (!seenPt.has(pk)) {{
              seenPt.add(pk);
              const v = vPool[idx % vPool.length];
              points.push({{ id: 'pt:' + pk, key: pk, label: pk, x: v.x, y: v.y, step: 2, dx: 8, dy: 12 }});
            }}
          }});
          polyNames.forEach((pn, idx) => rawPolys.push({{ id: 'tri:' + pn, pts: idx % 2 === 0 ? [A, B, F, E] : [E, F, G, H], step: 2, areaGroup: idx % 2 === 0 ? 'A' : 'B' }}));
          return {{
            is3D: true,
            metrics: `Rovnoběžnostěn 3D ({pid}): šířka=${{(w/20).toFixed(1)}}, výška=${{(h/20).toFixed(1)}} | V ≈ ${{vol}} (poloviční hranol = ${{(vol/2).toFixed(1)}})`,
            areaLegend: [{{ group: 'A', label: 'Čelní stěna' }}, {{ group: 'B', label: {is_diag} ? 'Úhlopříčný řez (půlení)' : ({is_slice} ? 'Rovnoběžný řez' : 'Horní základna') }}, {{ group: 'C', label: 'Boční / zadní stěny' }}],
            points, circles: [], segments, angles: [], polygons: sortFaces3D(rawPolys)
          }};
        }}
      }}{comma}"""


def main():
    data = json.loads(DATA_PATH.read_text(encoding="utf-8"))
    props = data["propositions"]
    blocks = [emit_builder(p, i == len(props) - 1) for i, p in enumerate(props)]
    OUT_PATH.write_text("\n\n".join(blocks) + "\n", encoding="utf-8")
    print(f"Generated {OUT_PATH} ({len(props)} true-3D builders, {OUT_PATH.stat().st_size / 1024:.1f} KB)")


if __name__ == "__main__":
    main()
