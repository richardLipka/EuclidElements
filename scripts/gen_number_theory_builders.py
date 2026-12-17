"""
Generates upgraded explicit number-line & jump-arc interactive visualizations for ALL 102
propositions of Euclid's Number Theory books:
  - scripts/geom_builders_book7.js (39 props: VII.1-39)
  - scripts/geom_builders_book8.js (27 props: VIII.1-27)
  - scripts/geom_builders_book9.js (36 props: IX.1-36)

Uses EuclidGeom's shared `numberLine`, `jumpArcs`, and `dotGrid` helpers across 4 pedagogical modes:
  1. Number line + stepped jump arcs (Euclid's algorithm VII.1-3, dual-jump LCM VII.34-36, prime divisibility VII.29-33/37-39)
  2. Synchronized double number line with shared unit ticks & part arcs (VII.4-28)
  3. Multiplicative jump arcs (x q/p) for continued proportions, powers & perfect numbers (VIII.1-27, IX.8-19, IX.35-36)
  4. Hybrid number line + 2D dot grids / prime sieve / parity +2 hops (IX.1-7, IX.20, IX.21-34)

Preserves 100% of entity IDs (pt:, seg:, tri:) and movable blue control points on all 102 propositions.
"""
import json
from pathlib import Path


def extract_entities(prop: dict):
    ents = prop.get("entities") or {}
    segs = [s.replace("seg:", "") for s in ents.get("segments", [])]
    polys = [p.replace("tri:", "") for p in ents.get("polygons", [])]
    pts = [p.replace("pt:", "") for p in ents.get("points", [])]
    # Also ensure any focus entity IDs are covered
    for s in prop.get("segments", []):
        for fid in (s.get("focus") or []):
            if fid.startswith("seg:"):
                nm = fid[4:]
                if nm not in segs:
                    segs.append(nm)
            elif fid.startswith("tri:"):
                nm = fid[4:]
                if nm not in polys:
                    polys.append(nm)
            elif fid.startswith("pt:"):
                nm = fid[3:]
                if nm not in pts:
                    pts.append(nm)
    return segs, polys, pts


def emit_book7_prop(prop: dict, is_last: bool) -> str:
    pid = prop["id"]
    n = prop["number"]
    segs, polys, pts = extract_entities(prop)
    segs_js, polys_js, pts_js = json.dumps(segs), json.dumps(polys), json.dumps(pts)
    comma = "" if is_last else ","

    # Mode 1a: Euclidean algorithm (VII.1-3)
    if n <= 3:
        is_coprime_prop = "true" if n == 1 else "false"
        return f"""      '{pid}': {{
        defaults: {{ B: {{ x: 405, y: 145 }}, D: {{ x: 255, y: 275 }} }},
        build(f) {{
          const gcd = (x, y) => (y ? gcd(y, x % y) : x);
          const a = Math.max(5, Math.min(20, Math.round((f.B.x - 58) / 22)));
          const b = Math.max(2, Math.min(a - 1, Math.round((f.D.x - 58) / 22)));
          const g = gcd(a, b), q1 = Math.floor(a / b), r1 = a % b;
          const q2 = r1 ? Math.floor(b / r1) : 0, r2 = r1 ? b % r1 : 0;
          const maxV = Math.max(16, a + 1);
          const nlA = numberLine({{ x0: 58, y: 145, maxVal: maxV, width: 440, step: 0, prefix: 'a', title: 'AB' }});
          const nlB = numberLine({{ x0: 58, y: 275, maxVal: maxV, width: 440, step: 0, prefix: 'b', title: 'CD' }});
          const xA = nlA.xOf, xB = nlB.xOf;
          const bar = (x1, x2, y, h, id, st, grp) => ({{ id, pts: [{{ x: x1, y: y - h }}, {{ x: x2, y: y - h }}, {{ x: x2, y: y + h }}, {{ x: x1, y: y + h }}], step: st, areaGroup: grp }});
          const arcs = [
            ...jumpArcs({{ xOf: xA, y: 145, startVal: 0, jumpLen: b, count: q1, dir: 'up', color: '#1B4F8C', step: 1, labelFn: (i) => `+${{b}}` }}),
            ...(r1 > 0 ? jumpArcs({{ xOf: xA, y: 145, startVal: q1 * b, jumpLen: r1, count: 1, dir: 'down', color: '#B07D2B', step: 2, label: `r₁=${{r1}}`, h: 24 }}) : []),
            ...(r1 > 0 ? jumpArcs({{ xOf: xB, y: 275, startVal: 0, jumpLen: r1, count: q2, dir: 'up', color: '#1E7680', step: 2, labelFn: () => `+${{r1}}` }}) : []),
            ...(r2 > 0 ? jumpArcs({{ xOf: xB, y: 275, startVal: q2 * r1, jumpLen: r2, count: 1, dir: 'down', color: '#9E442A', step: 2, label: `r₂=${{r2}}`, h: 22 }}) : [])
          ];
          const labels = [
            ...nlA.labels, ...nlB.labels,
            {{ x: 280, y: 365, text: `NSD(${{a}}, ${{b}}) = ${{g}}   (${{a}} = ${{q1}}·${{b}} + ${{r1}}${{r1 ? `,  ${{b}} = ${{q2}}·${{r1}} + ${{r2}}` : ''}})`, size: 12, color: '#1B4F8C', weight: 700, step: 2 }}
          ];
          const A = {{ x: xA(0), y: 145 }}, B = {{ x: xA(a), y: 145 }}, F = {{ x: xA(q1 * b), y: 145 }};
          const C = {{ x: xB(0), y: 275 }}, D = {{ x: xB(b), y: 275 }}, G = {{ x: xB(q2 * r1), y: 275 }};
          const E1 = {{ x: xB(0), y: 340 }}, E2 = {{ x: xB(g), y: 340 }};
          const segNames = {segs_js}, polyNames = {polys_js}, ptNames = {pts_js};
          const segments = [...nlA.segments, ...nlB.segments];
          const polygons = [
            bar(xA(0), xA(q1 * b), 145, 7, 'pAB_q', 1, 'A'),
            ...(r1 > 0 ? [bar(xA(q1 * b), xA(a), 145, 7, 'pAB_r', 2, 'C')] : []),
            bar(xB(0), xB(b), 275, 7, 'pCD', 1, 'B'),
            bar(E1.x, E2.x, 340, 6, 'pGCD', 2, 'C')
          ];
          const points = [], seenPt = new Set();
          const segPairs = [[A, B], [C, D], [F, B], [A, F], [G, D], [C, G], [E1, E2]];
          segNames.forEach((nm, i) => {{
            const pair = segPairs[i % segPairs.length];
            segments.push({{ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2, cls: i >= 6 ? 'hypothetical' : '' }});
            const pk = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pk)) {{
              seenPt.add(pk);
              const isB = (i === 0), isD = (i === 1);
              points.push({{ id: 'pt:' + pk, key: isB ? 'B' : (isD ? 'D' : pk), label: pk, x: isB ? B.x : (isD ? D.x : pair[1].x), y: isB ? B.y : (isD ? D.y : pair[1].y), draggable: isB || isD, step: i < 2 ? 1 : 2, dx: 0, dy: -16 }});
            }}
          }});
          const pool = [A, B, C, D, F, G, E2];
          ptNames.forEach((pk, idx) => {{
            if (!seenPt.has(pk)) {{
              seenPt.add(pk);
              const q = pool[idx % pool.length];
              points.push({{ id: 'pt:' + pk, key: pk, label: pk, x: q.x, y: q.y, step: 2, dx: 0, dy: -15 }});
            }}
          }});
          polyNames.forEach((pn, idx) => polygons.push(bar(xA(0), xA(idx % 2 === 0 ? a : b), idx % 2 === 0 ? 145 : 275, 7, 'tri:' + pn, 2, idx % 2 === 0 ? 'A' : 'B')));
          const broken = {is_coprime_prop} && g > 1;
          return {{
            broken,
            warnings: broken ? [{{ cs: `AB = ${{a}} a CD = ${{b}} nejsou nesoudělná (NSD = ${{g}} > 1) — skoky končí zbytkem ${{g}}, nikoli 1.`, en: `AB = ${{a}} and CD = ${{b}} are not coprime (GCD = ${{g}} > 1).` }}] : [],
            metrics: `Eukleidův algoritmus na ose ({pid}): a=${{a}}, b=${{b}} ⇒ skoky ${{q1}}×${{b}} + ${{r1}} | NSD(${{a}}, ${{b}}) = ${{g}}`,
            areaLegend: [{{ group: 'A', label: `Násobky menšího (${{q1}}·${{b}})` }}, {{ group: 'B', label: `Menší číslo b = ${{b}}` }}, {{ group: 'C', label: `Zbytky & NSD = ${{g}}` }}],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          }};
        }}
      }}{comma}"""

    # Mode 1b: Dual-jump LCM on one shared number line (VII.34-36)
    if 34 <= n <= 36:
        return f"""      '{pid}': {{
        defaults: {{ A2: {{ x: 170, y: 225 }}, B2: {{ x: 245, y: 225 }} }},
        build(f) {{
          const gcd = (x, y) => (y ? gcd(y, x % y) : x);
          const a = Math.max(2, Math.min(8, Math.round((f.A2.x - 58) / 28)));
          const b = Math.max(3, Math.min(9, Math.round((f.B2.x - 58) / 28)));
          const g = gcd(a, b), lcm = Math.min(36, (a * b) / g);
          const maxV = Math.max(12, lcm);
          const nl = numberLine({{ x0: 58, y: 225, maxVal: maxV, width: 444, step: 0, prefix: 'lcm', title: 'ℕ' }});
          const xOf = nl.xOf;
          const cntA = Math.floor(lcm / a), cntB = Math.floor(lcm / b);
          const arcs = [
            ...jumpArcs({{ xOf, y: 225, startVal: 0, jumpLen: a, count: cntA, dir: 'up', color: '#1B4F8C', step: 1, labelFn: (i) => `+${{a}}` }}),
            ...jumpArcs({{ xOf, y: 225, startVal: 0, jumpLen: b, count: cntB, dir: 'down', color: '#1E7680', step: 1, labelFn: (i) => `+${{b}}` }})
          ];
          const labels = [
            ...nl.labels,
            {{ x: xOf(lcm), y: 120, text: `NSN(${{a}}, ${{b}}) = ${{lcm}}`, size: 13, color: '#B07D2B', weight: 700, step: 2 }},
            {{ x: 280, y: 375, text: `Horní skoky po a=${{a}} (${{cntA}}×) a spodní po b=${{b}} (${{cntB}}×) se poprvé potkají v ${{lcm}}`, size: 11, color: '#3E362B', weight: 600, step: 2 }}
          ];
          const P0 = {{ x: xOf(0), y: 225 }}, PA = {{ x: xOf(a), y: 225 }}, PB = {{ x: xOf(b), y: 225 }}, PL = {{ x: xOf(lcm), y: 225 }};
          const bar = (x1, x2, y, h, id, st, grp) => ({{ id, pts: [{{ x: x1, y: y - h }}, {{ x: x2, y: y - h }}, {{ x: x2, y: y + h }}, {{ x: x1, y: y + h }}], step: st, areaGroup: grp }});
          const segNames = {segs_js}, polyNames = {polys_js}, ptNames = {pts_js};
          const segments = [...nl.segments, {{ id: 'seg:_lcm_pin', a: {{ x: PL.x, y: 132 }}, b: {{ x: PL.x, y: 315 }}, step: 2, cls: 'hypothetical' }}];
          const polygons = [bar(P0.x, PA.x, 225, 6, 'pA', 1, 'A'), bar(P0.x, PB.x, 225, 4, 'pB', 1, 'B'), bar(P0.x, PL.x, 345, 7, 'pLCM', 2, 'C')];
          const points = [], seenPt = new Set();
          const segPairs = [[P0, PA], [P0, PB], [P0, PL], [PA, PL], [PB, PL]];
          segNames.forEach((nm, i) => {{
            const pair = segPairs[i % segPairs.length];
            segments.push({{ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 }});
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {{
              seenPt.add(pk);
              const isA = (i === 0), isB = (i === 1);
              points.push({{ id: 'pt:' + pk, key: isA ? 'A2' : (isB ? 'B2' : pk), label: pk, x: isA ? PA.x : (isB ? PB.x : pair[1].x), y: pair[1].y, draggable: isA || isB, step: i < 2 ? 1 : 2, dx: 0, dy: isA ? -16 : 26 }});
            }}
          }});
          const pool = [PA, PB, PL, P0];
          ptNames.forEach((pk, idx) => {{
            if (!seenPt.has(pk)) {{
              seenPt.add(pk);
              const q = pool[idx % pool.length];
              points.push({{ id: 'pt:' + pk, key: pk, label: pk, x: q.x, y: q.y, step: 2, dx: 0, dy: -16 }});
            }}
          }});
          polyNames.forEach((pn, idx) => polygons.push(bar(P0.x, idx % 2 === 0 ? PA.x : PL.x, 345, 6, 'tri:' + pn, 2, 'C')));
          return {{
            metrics: `Nejmenší společný násobek na ose ({pid}): a=${{a}}, b=${{b}} ⇒ NSN(${{a}}, ${{b}}) = ${{lcm}} (NSD = ${{g}})`,
            areaLegend: [{{ group: 'A', label: `Skoky po a = ${{a}} (nahoře)` }}, {{ group: 'B', label: `Skoky po b = ${{b}} (dole)` }}, {{ group: 'C', label: `Společný násobek NSN = ${{lcm}}` }}],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          }};
        }}
      }}{comma}"""

    # Mode 1c: Prime divisibility & exact measurement hops (VII.29-33, VII.37-39)
    if (29 <= n <= 33) or n >= 37:
        return f"""      '{pid}': {{
        defaults: {{ A2: {{ x: 165, y: 185 }}, B2: {{ x: 415, y: 185 }} }},
        build(f) {{
          const primes = [2, 3, 5, 7];
          const pIdx = Math.max(0, Math.min(3, Math.round((f.A2.x - 95) / 55)));
          const p = primes[pIdx];
          const m = Math.max(p + 2, Math.min(24, Math.round((f.B2.x - 58) / 18)));
          const q = Math.floor(m / p), r = m % p;
          const nl = numberLine({{ x0: 58, y: 215, maxVal: Math.max(18, m + 1), width: 444, step: 0, prefix: 'pr', title: 'ℕ' }});
          const xOf = nl.xOf;
          const arcs = [
            ...jumpArcs({{ xOf, y: 215, startVal: 0, jumpLen: p, count: q, dir: 'up', color: '#1B4F8C', step: 1, labelFn: () => `+${{p}}` }}),
            ...(r > 0 ? jumpArcs({{ xOf, y: 215, startVal: q * p, jumpLen: r, count: 1, dir: 'down', color: '#9E442A', step: 2, label: `zbytek ${{r}}`, h: 26 }}) : [])
          ];
          const labels = [
            ...nl.labels,
            {{ x: 280, y: 345, text: r === 0 ? `Prvočíslo p=${{p}} přesně měří m=${{m}} (${{q}}×${{p}} = ${{m}})` : `p=${{p}} neměří m=${{m}} (${{q}}×${{p}} + ${{r}}) ⇒ nesoudělná!`, size: 12, color: r === 0 ? '#1E7680' : '#9E442A', weight: 700, step: 2 }}
          ];
          const P0 = {{ x: xOf(0), y: 215 }}, PP = {{ x: xOf(p), y: 215 }}, PM = {{ x: xOf(m), y: 215 }}, PQ = {{ x: xOf(q * p), y: 215 }};
          const bar = (x1, x2, y, h, id, st, grp) => ({{ id, pts: [{{ x: x1, y: y - h }}, {{ x: x2, y: y - h }}, {{ x: x2, y: y + h }}, {{ x: x1, y: y + h }}], step: st, areaGroup: grp }});
          const segNames = {segs_js}, polyNames = {polys_js}, ptNames = {pts_js};
          const segments = [...nl.segments];
          const polygons = [bar(P0.x, PP.x, 215, 7, 'pPrime', 1, 'A'), bar(P0.x, PM.x, 295, 7, 'pNum', 1, r === 0 ? 'B' : 'C')];
          const points = [], seenPt = new Set();
          const segPairs = [[P0, PP], [P0, PM], [P0, PQ], [PQ, PM]];
          segNames.forEach((nm, i) => {{
            const pair = segPairs[i % segPairs.length];
            segments.push({{ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 }});
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {{
              seenPt.add(pk);
              const isA = (i === 0), isB = (i === 1);
              points.push({{ id: 'pt:' + pk, key: isA ? 'A2' : (isB ? 'B2' : pk), label: pk, x: isA ? PP.x : (isB ? PM.x : pair[1].x), y: 215, draggable: isA || isB, step: i < 2 ? 1 : 2, dx: 0, dy: isA ? -16 : -26 }});
            }}
          }});
          const pool = [PP, PM, PQ, P0];
          ptNames.forEach((pk, idx) => {{
            if (!seenPt.has(pk)) {{
              seenPt.add(pk);
              const qpt = pool[idx % pool.length];
              points.push({{ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: 26 }});
            }}
          }});
          polyNames.forEach((pn, idx) => polygons.push(bar(P0.x, PM.x, 295, 6, 'tri:' + pn, 2, 'B')));
          return {{
            metrics: `Dělitelnost prvočíslem na ose ({pid}): p=${{p}}, m=${{m}} ⇒ ${{m}} = ${{q}}·${{p}} + ${{r}} (${{r === 0 ? 'dělí' : 'nesoudělná'}})`,
            areaLegend: [{{ group: 'A', label: `Krok prvočísla p = ${{p}}` }}, {{ group: 'B', label: `Dělitelný násobek (${{q}}·${{p}})` }}, {{ group: 'C', label: `Nenulový zbytek r = ${{r}}` }}],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          }};
        }}
      }}{comma}"""

    # Mode 2: Synchronized double number line for parts, multiples & proportions (VII.4-28)
    return f"""      '{pid}': {{
        defaults: {{ A2: {{ x: 190, y: 145 }}, B2: {{ x: 350, y: 145 }} }},
        build(f) {{
          const k = Math.max(2, Math.min(5, Math.round((f.A2.x - 58) / 36)));
          const m = Math.max(2, Math.min(4, Math.round((f.B2.x - 58) / 85)));
          const a = k, b = k * 2, c = k * m, d = b * m;
          const maxV = Math.max(16, d + 1);
          const nl1 = numberLine({{ x0: 58, y: 145, maxVal: maxV, width: 444, step: 0, prefix: 'p1', title: 'A,B' }});
          const nl2 = numberLine({{ x0: 58, y: 285, maxVal: maxV, width: 444, step: 0, prefix: 'p2', title: 'C,D' }});
          const x1 = nl1.xOf, x2 = nl2.xOf;
          const arcs = [
            ...jumpArcs({{ xOf: x1, y: 145, startVal: 0, jumpLen: a, count: 2, dir: 'up', color: '#1B4F8C', step: 1, labelFn: () => `+${{a}}` }}),
            ...jumpArcs({{ xOf: x2, y: 285, startVal: 0, jumpLen: c, count: 2, dir: 'up', color: '#1E7680', step: 2, labelFn: () => `+${{c}}` }}),
            ...jumpArcs({{ xOf: x2, y: 285, startVal: 0, jumpLen: a, count: Math.min(8, Math.floor(c / a)), dir: 'down', color: '#B07D2B', step: 2, labelFn: () => `${{a}}`, h: 20 }})
          ];
          const labels = [
            ...nl1.labels, ...nl2.labels,
            {{ x: 280, y: 375, text: `Společné měřítko os: A:B = ${{a}}:${{b}} = ${{c}}:${{d}} = C:D  |  A·D = ${{a * d}} = B·C`, size: 11.5, color: '#1B4F8C', weight: 700, step: 2 }}
          ];
          const bar = (xa, xb, y, h, id, st, grp) => ({{ id, pts: [{{ x: xa, y: y - h }}, {{ x: xb, y: y - h }}, {{ x: xb, y: y + h }}, {{ x: xa, y: y + h }}], step: st, areaGroup: grp }});
          const P01 = {{ x: x1(0), y: 145 }}, PA = {{ x: x1(a), y: 145 }}, PB = {{ x: x1(b), y: 145 }};
          const P02 = {{ x: x2(0), y: 285 }}, PC = {{ x: x2(c), y: 285 }}, PD = {{ x: x2(d), y: 285 }};
          const segNames = {segs_js}, polyNames = {polys_js}, ptNames = {pts_js};
          const segments = [
            ...nl1.segments, ...nl2.segments,
            {{ id: 'seg:_link1', a: PA, b: PC, step: 2, cls: 'construction' }},
            {{ id: 'seg:_link2', a: PB, b: PD, step: 2, cls: 'construction' }}
          ];
          const polygons = [
            bar(x1(0), x1(a), 145, 7, 'pA', 1, 'A'), bar(x1(a), x1(b), 145, 7, 'pB', 1, 'B'),
            bar(x2(0), x2(c), 285, 7, 'pC', 2, 'A'), bar(x2(c), x2(d), 285, 7, 'pD', 2, 'B')
          ];
          const points = [], seenPt = new Set();
          const segPairs = [[P01, PA], [P01, PB], [P02, PC], [P02, PD], [PA, PB], [PC, PD]];
          segNames.forEach((nm, i) => {{
            const pair = segPairs[i % segPairs.length];
            segments.push({{ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 }});
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {{
              seenPt.add(pk);
              const isA = (i === 0), isB = (i === 1);
              points.push({{ id: 'pt:' + pk, key: isA ? 'A2' : (isB ? 'B2' : pk), label: pk, x: isA ? PA.x : (isB ? PB.x : pair[1].x), y: pair[1].y, draggable: isA || isB, step: i < 2 ? 1 : 2, dx: 0, dy: -16 }});
            }}
          }});
          const pool = [PA, PB, PC, PD, P01, P02];
          ptNames.forEach((pk, idx) => {{
            if (!seenPt.has(pk)) {{
              seenPt.add(pk);
              const qpt = pool[idx % pool.length];
              points.push({{ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -15 }});
            }}
          }});
          polyNames.forEach((pn, idx) => polygons.push(bar(x1(0), x1(b), 145, 6, 'tri:' + pn, 2, 'C')));
          return {{
            metrics: `Poměr dílů na dvojité ose ({pid}): A=${{a}}, B=${{b}}, C=${{c}}, D=${{d}} ⇒ ${{a}}:${{b}} = ${{c}}:${{d}} (A·D = B·C = ${{a * d}})`,
            areaLegend: [{{ group: 'A', label: `První část (A=${{a}}, C=${{c}})` }}, {{ group: 'B', label: `Druhá část / celek (B=${{b}}, D=${{d}})` }}, {{ group: 'C', label: `Jednotkový díl (${{a}})` }}],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          }};
        }}
      }}{comma}"""


def emit_book8_prop(prop: dict, is_last: bool) -> str:
    pid = prop["id"]
    n = prop["number"]
    segs, polys, pts = extract_entities(prop)
    segs_js, polys_js, pts_js = json.dumps(segs), json.dumps(polys), json.dumps(pts)
    comma = "" if is_last else ","

    # Mode 3: Explicit number line with multiplicative jump arcs (x q/p) for Book VIII
    use_squares = n in (11, 12, 14, 15, 16, 17, 18, 20, 22, 24, 26)
    return f"""      '{pid}': {{
        defaults: {{ A2: {{ x: 145, y: 95 }}, D2: {{ x: 225, y: 95 }} }},
        build(f) {{
          const gcd = (x, y) => (y ? gcd(y, x % y) : x);
          const p0 = Math.max(1, Math.min(3, Math.round((f.A2.x - 58) / 42)));
          const q0 = Math.max(p0 + 1, Math.min(4, Math.round((f.D2.x - 58) / 52)));
          const g = gcd(p0, q0), p = p0 / g, q = q0 / g;
          const terms = {'[p * p, p * q, q * q]' if use_squares else '[p * p * p, p * p * q, p * q * q, q * q * q]'};
          const maxV = Math.max(12, terms[terms.length - 1] + 1);
          const nl = numberLine({{ x0: 58, y: 245, maxVal: maxV, width: 444, step: 0, prefix: 'gp', title: 'ℕ' }});
          const xOf = nl.xOf;
          const mulLbl = p === 1 ? `×${{q}}` : `×${{q}}/${{p}}`;
          const arcs = [];
          for (let i = 0; i < terms.length - 1; i++) {{
            const x1 = xOf(terms[i]), x2 = xOf(terms[i + 1]);
            arcs.push({{ x1, x2, y: 245, h: Math.max(24, Math.min(58, (x2 - x1) * 0.45)), dir: 'up', color: i % 2 === 0 ? '#1B4F8C' : '#1E7680', label: mulLbl, step: i === 0 ? 1 : 2, arrow: true }});
          }}
          arcs.push({{ x1: xOf(terms[0]), x2: xOf(terms[terms.length - 1]), y: 245, h: 42, dir: 'down', color: '#B07D2B', dash: '5 3', label: `${{terms[0]}} → ${{terms[terms.length - 1]}}`, step: 2, arrow: true }});
          const labels = [
            ...nl.labels,
            ...terms.map((tv, i) => ({{ x: xOf(tv), y: 224, text: String(tv), size: 11, color: '#1B4F8C', weight: 700, step: 1 }})),
            {{ x: 280, y: 360, text: `Spojitá úměra (${{p}}:${{q}}):  ${{terms.join('  :  ')}}  (každý skok ${{mulLbl}})`, size: 12, color: '#1B4F8C', weight: 700, step: 2 }}
          ];
          const bar = (xa, xb, y, h, id, st, grp) => ({{ id, pts: [{{ x: xa, y: y - h }}, {{ x: xb, y: y - h }}, {{ x: xb, y: y + h }}, {{ x: xa, y: y + h }}], step: st, areaGroup: grp }});
          const P0 = {{ x: xOf(0), y: 245 }};
          const Tpts = terms.map(v => ({{ x: xOf(v), y: 245 }}));
          const CtrlA = {{ x: 58 + p0 * 42, y: 95 }}, CtrlD = {{ x: 58 + q0 * 52, y: 95 }};
          const segNames = {segs_js}, polyNames = {polys_js}, ptNames = {pts_js};
          const segments = [
            ...nl.segments,
            {{ id: 'seg:_c_p', a: {{ x: 58, y: 95 }}, b: CtrlA, step: 1, cls: 'construction' }},
            {{ id: 'seg:_c_q', a: {{ x: 58, y: 115 }}, b: {{ x: CtrlD.x, y: 115 }}, step: 1, cls: 'construction' }}
          ];
          const polygons = [
            bar(58, CtrlA.x, 95, 6, 'pP', 1, 'A'),
            bar(58, CtrlD.x, 115, 6, 'pQ', 1, 'B'),
            ...terms.map((tv, idx) => bar(xOf(0), xOf(tv), 245 + (idx === 0 ? -4 : 0), 4, 'pT' + idx, 1, idx === 0 || idx === terms.length - 1 ? 'A' : 'B'))
          ];
          const points = [], seenPt = new Set();
          const segPairs = Tpts.map(tp => [P0, tp]);
          segNames.forEach((nm, i) => {{
            const pair = segPairs[i % segPairs.length];
            segments.push({{ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 }});
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {{
              seenPt.add(pk);
              const isA = (i === 0), isD = (i === 1);
              points.push({{ id: 'pt:' + pk, key: isA ? 'A2' : (isD ? 'D2' : pk), label: pk, x: isA ? CtrlA.x : (isD ? CtrlD.x : pair[1].x), y: isA || isD ? 95 : pair[1].y, draggable: isA || isD, step: i < 2 ? 1 : 2, dx: 0, dy: -14 }});
            }}
          }});
          ptNames.forEach((pk, idx) => {{
            if (!seenPt.has(pk)) {{
              seenPt.add(pk);
              const qpt = Tpts[idx % Tpts.length];
              points.push({{ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -16 }});
            }}
          }});
          polyNames.forEach((pn, idx) => polygons.push(bar(xOf(0), Tpts[idx % Tpts.length].x, 245, 5, 'tri:' + pn, 2, 'C')));
          return {{
            metrics: `Geometrická posloupnost na ose ({pid}): poměr ${{p}}:${{q}} ⇒ členy ${{terms.join(', ')}} (násobné skoky ${{mulLbl}})`,
            areaLegend: [{{ group: 'A', label: `Krajní členy (${{terms[0]}}, ${{terms[terms.length - 1]}})` }}, {{ group: 'B', label: `Střední úměrné (${{terms.slice(1, -1).join(', ')}})` }}, {{ group: 'C', label: `Krok ${{mulLbl}}` }}],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          }};
        }}
      }}{comma}"""


def emit_book9_prop(prop: dict, is_last: bool) -> str:
    pid = prop["id"]
    n = prop["number"]
    segs, polys, pts = extract_entities(prop)
    segs_js, polys_js, pts_js = json.dumps(segs), json.dumps(polys), json.dumps(pts)
    comma = "" if is_last else ","

    # Mode 4a: Hybrid 2D dot grids + explicit number line (IX.1-7)
    if n <= 7:
        return f"""      '{pid}': {{
        defaults: {{ A2: {{ x: 168, y: 315 }}, B2: {{ x: 288, y: 315 }} }},
        build(f) {{
          const k = Math.max(1, Math.min(2, Math.round((f.A2.x - 58) / 80)));
          const m = Math.max(2, Math.min(3, Math.round((f.B2.x - 58) / 95)));
          const r1 = 2 * k, c1 = 3 * k, a = r1 * c1;
          const r2 = 2 * m, c2 = 3 * m, b = r2 * c2;
          const prod = a * b, rt = Math.round(Math.sqrt(prod));
          const g1 = dotGrid({{ x0: 78, y0: 55, rows: r1, cols: c1, cell: 17, color: '#1B4F8C', step: 1, caption: `A = ${{r1}}×${{c1}} = ${{a}}` }});
          const g2 = dotGrid({{ x0: 270, y0: 55, rows: r2, cols: c2, cell: 15, color: '#1E7680', step: 1, caption: `B = ${{r2}}×${{c2}} = ${{b}}` }});
          const maxV = Math.max(b + 2, 24);
          const nl = numberLine({{ x0: 58, y: 315, maxVal: maxV, width: 444, step: 0, prefix: 'pl', title: 'ℕ' }});
          const xOf = nl.xOf;
          const arcs = [
            ...jumpArcs({{ xOf, y: 315, startVal: 0, jumpLen: a, count: 1, dir: 'up', color: '#1B4F8C', step: 1, label: `A=${{a}}`, h: 28 }}),
            ...jumpArcs({{ xOf, y: 315, startVal: 0, jumpLen: b, count: 1, dir: 'down', color: '#1E7680', step: 1, label: `B=${{b}}`, h: 30 }})
          ];
          const dots = [...g1.dots, ...g2.dots];
          const labels = [
            ...g1.labels, ...g2.labels, ...nl.labels,
            {{ x: 280, y: 392, text: `A·B = ${{a}}·${{b}} = ${{prod}} = ${{rt}}² (přesný čtverec!)`, size: 12, color: '#B07D2B', weight: 700, step: 2 }}
          ];
          const P0 = {{ x: xOf(0), y: 315 }}, PA = {{ x: xOf(Math.min(maxV, a)), y: 315 }}, PB = {{ x: xOf(Math.min(maxV, b)), y: 315 }};
          const bar = (xa, xb, y, h, id, st, grp) => ({{ id, pts: [{{ x: xa, y: y - h }}, {{ x: xb, y: y - h }}, {{ x: xb, y: y + h }}, {{ x: xa, y: y + h }}], step: st, areaGroup: grp }});
          const segNames = {segs_js}, polyNames = {polys_js}, ptNames = {pts_js};
          const segments = [...nl.segments];
          const polygons = [bar(P0.x, PA.x, 315, 6, 'pA', 1, 'A'), bar(P0.x, PB.x, 315, 4, 'pB', 1, 'B')];
          const points = [], seenPt = new Set();
          const segPairs = [[P0, PA], [P0, PB], [PA, PB]];
          segNames.forEach((nm, i) => {{
            const pair = segPairs[i % segPairs.length];
            segments.push({{ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 }});
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {{
              seenPt.add(pk);
              const isA = (i === 0), isB = (i === 1);
              points.push({{ id: 'pt:' + pk, key: isA ? 'A2' : (isB ? 'B2' : pk), label: pk, x: isA ? PA.x : (isB ? PB.x : pair[1].x), y: 315, draggable: isA || isB, step: i < 2 ? 1 : 2, dx: 0, dy: -16 }});
            }}
          }});
          const pool = [PA, PB, P0];
          ptNames.forEach((pk, idx) => {{
            if (!seenPt.has(pk)) {{
              seenPt.add(pk);
              const qpt = pool[idx % pool.length];
              points.push({{ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -15 }});
            }}
          }});
          polyNames.forEach((pn, idx) => polygons.push(bar(P0.x, PB.x, 315, 5, 'tri:' + pn, 2, 'C')));
          return {{
            metrics: `Rovinná čísla (2D mřížka + osa, {pid}): A=${{a}} (${{r1}}×${{c1}}), B=${{b}} (${{r2}}×${{c2}}) ⇒ A·B = ${{prod}} = ${{rt}}²`,
            areaLegend: [{{ group: 'A', label: `Mřížka A = ${{r1}}×${{c1}} = ${{a}}` }}, {{ group: 'B', label: `Mřížka B = ${{r2}}×${{c2}} = ${{b}}` }}, {{ group: 'C', label: `Čtvercový součin ${{rt}}²` }}],
            points, circles: [], segments, angles: [], polygons, arcs, dots, labels
          }};
        }}
      }}{comma}"""

    # Mode 4b: Infinitude of Primes Sieve on Explicit Number Line (IX.20)
    if n == 20:
        return f"""      '{pid}': {{
        defaults: {{ A2: {{ x: 185, y: 120 }} }},
        build(f) {{
          const mode = f.A2.x > 260 ? 3 : 2;
          const ps = mode === 3 ? [2, 3, 5] : [2, 3];
          const P = ps.reduce((acc, v) => acc * v, 1);
          const N = P + 1;
          const maxV = N + 1;
          const nl = numberLine({{ x0: 58, y: 235, maxVal: maxV, width: 444, step: 0, prefix: 'inf', title: 'ℕ' }});
          const xOf = nl.xOf;
          const arcs = [
            ...jumpArcs({{ xOf, y: 235, startVal: 0, jumpLen: 2, count: Math.floor(P / 2), dir: 'up', color: '#1B4F8C', step: 1, h: 24, labelFn: (i) => i === 0 ? '+2' : '' }}),
            ...jumpArcs({{ xOf, y: 235, startVal: 0, jumpLen: 3, count: Math.floor(P / 3), dir: 'down', color: '#1E7680', step: 1, h: 28, labelFn: (i) => i === 0 ? '+3' : '' }}),
            ...(mode === 3 ? jumpArcs({{ xOf, y: 235, startVal: 0, jumpLen: 5, count: Math.floor(P / 5), dir: 'up', color: '#6E4C9A', step: 2, h: 48, dash: '4 3', labelFn: (i) => i === 0 ? '+5' : '' }}) : []),
            ...jumpArcs({{ xOf, y: 235, startVal: P, jumpLen: 1, count: 1, dir: 'up', color: '#9E442A', step: 2, h: 34, label: '+1 (zbytek!)' }})
          ];
          const labels = [
            ...nl.labels,
            {{ x: xOf(P), y: 148, text: `P = ${{ps.join('·')}} = ${{P}}`, size: 12, color: '#1B4F8C', weight: 700, step: 1 }},
            {{ x: xOf(N), y: 122, text: `P+1 = ${{N}} (nové prvočíslo!)`, size: 12, color: '#9E442A', weight: 700, step: 2 }},
            {{ x: 280, y: 365, text: `Všechny skoky po ${{ps.join(', ')}} končí v P=${{P}} ⇒ P+1=${{N}} nechává zbytek 1!`, size: 11.5, color: '#3E362B', weight: 600, step: 2 }}
          ];
          const bar = (xa, xb, y, h, id, st, grp) => ({{ id, pts: [{{ x: xa, y: y - h }}, {{ x: xb, y: y - h }}, {{ x: xb, y: y + h }}, {{ x: xa, y: y + h }}], step: st, areaGroup: grp }});
          const P0 = {{ x: xOf(0), y: 235 }}, PP = {{ x: xOf(P), y: 235 }}, PN = {{ x: xOf(N), y: 235 }}, Ctrl = {{ x: mode === 3 ? 330 : 185, y: 120 }};
          const segNames = {segs_js}, polyNames = {polys_js}, ptNames = {pts_js};
          const segments = [...nl.segments, {{ id: 'seg:_pinN', a: {{ x: PN.x, y: 132 }}, b: {{ x: PN.x, y: 295 }}, step: 2, cls: 'hypothetical' }}];
          const polygons = [bar(P0.x, PP.x, 235, 6, 'pProd', 1, 'A'), bar(PP.x, PN.x, 235, 7, 'pOne', 2, 'C')];
          const points = [], seenPt = new Set();
          const segPairs = [[P0, PP], [P0, PN], [PP, PN], [P0, {{ x: xOf(2), y: 235 }}], [P0, {{ x: xOf(3), y: 235 }}]];
          segNames.forEach((nm, i) => {{
            const pair = segPairs[i % segPairs.length];
            segments.push({{ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 }});
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {{
              seenPt.add(pk);
              points.push({{ id: 'pt:' + pk, key: i === 0 ? 'A2' : pk, label: pk, x: i === 0 ? Ctrl.x : pair[1].x, y: i === 0 ? 120 : pair[1].y, draggable: i === 0, step: i < 2 ? 1 : 2, dx: 0, dy: -14 }});
            }}
          }});
          const pool = [PP, PN, {{ x: xOf(2), y: 235 }}, {{ x: xOf(3), y: 235 }}];
          ptNames.forEach((pk, idx) => {{
            if (!seenPt.has(pk)) {{
              seenPt.add(pk);
              const qpt = pool[idx % pool.length];
              points.push({{ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -15 }});
            }}
          }});
          polyNames.forEach((pn, idx) => polygons.push(bar(P0.x, PN.x, 235, 5, 'tri:' + pn, 2, 'C')));
          return {{
            metrics: `Nekonečnost prvočísel na ose (IX.20): prvočísla [${{ps.join(', ')}}] ⇒ P=${{P}}, P+1=${{N}} (žádné z nich ho neměří, zbytek +1!)`,
            areaLegend: [{{ group: 'A', label: `Součin P = ${{ps.join('·')}} = ${{P}}` }}, {{ group: 'B', label: `Skoky násobků (${{ps.join(', ')}})` }}, {{ group: 'C', label: `Přebývající jednotka +1 → ${{N}}` }}],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          }};
        }}
      }}{comma}"""

    # Mode 4c: Parity +2 jump arcs + odd +1 remainder (IX.21-34)
    if 21 <= n <= 34:
        return f"""      '{pid}': {{
        defaults: {{ A2: {{ x: 240, y: 215 }}, B2: {{ x: 405, y: 215 }} }},
        build(f) {{
          const a = Math.max(3, Math.min(11, Math.round((f.A2.x - 58) / 22)));
          const b = Math.max(3, Math.min(11, Math.round((f.B2.x - 58 - a * 22) / 22)));
          const tot = a + b;
          const nl = numberLine({{ x0: 58, y: 215, maxVal: Math.max(18, tot + 1), width: 444, step: 0, prefix: 'par', title: 'ℕ' }});
          const xOf = nl.xOf;
          const pa = Math.floor(a / 2), ra = a % 2, pb = Math.floor(b / 2), rb = b % 2;
          const arcs = [
            ...jumpArcs({{ xOf, y: 215, startVal: 0, jumpLen: 2, count: pa, dir: 'up', color: '#1B4F8C', step: 1, h: 24, labelFn: () => '+2' }}),
            ...(ra ? jumpArcs({{ xOf, y: 215, startVal: pa * 2, jumpLen: 1, count: 1, dir: 'up', color: '#B07D2B', step: 1, h: 20, label: '+1' }}) : []),
            ...jumpArcs({{ xOf, y: 215, startVal: a, jumpLen: 2, count: pb, dir: 'down', color: '#1E7680', step: 2, h: 24, labelFn: () => '+2' }}),
            ...(rb ? jumpArcs({{ xOf, y: 215, startVal: a + pb * 2, jumpLen: 1, count: 1, dir: 'down', color: '#9E442A', step: 2, h: 20, label: '+1' }}) : [])
          ];
          const parTxt = (v) => v % 2 === 0 ? 'sudé' : 'liché';
          const labels = [
            ...nl.labels,
            {{ x: 280, y: 345, text: `a=${{a}} (${{parTxt(a)}}) + b=${{b}} (${{parTxt(b)}}) = ${{tot}} (${{parTxt(tot)}})`, size: 12, color: '#1B4F8C', weight: 700, step: 2 }}
          ];
          const bar = (xa, xb, y, h, id, st, grp) => ({{ id, pts: [{{ x: xa, y: y - h }}, {{ x: xb, y: y - h }}, {{ x: xb, y: y + h }}, {{ x: xa, y: y + h }}], step: st, areaGroup: grp }});
          const P0 = {{ x: xOf(0), y: 215 }}, PA = {{ x: xOf(a), y: 215 }}, PT = {{ x: xOf(tot), y: 215 }};
          const segNames = {segs_js}, polyNames = {polys_js}, ptNames = {pts_js};
          const segments = [...nl.segments];
          const polygons = [bar(P0.x, PA.x, 215, 6, 'pA', 1, 'A'), bar(PA.x, PT.x, 215, 6, 'pB', 2, 'B')];
          const points = [], seenPt = new Set();
          const segPairs = [[P0, PA], [PA, PT], [P0, PT]];
          segNames.forEach((nm, i) => {{
            const pair = segPairs[i % segPairs.length];
            segments.push({{ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 }});
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {{
              seenPt.add(pk);
              const isA = (i === 0), isB = (i === 1);
              points.push({{ id: 'pt:' + pk, key: isA ? 'A2' : (isB ? 'B2' : pk), label: pk, x: isA ? PA.x : (isB ? PT.x : pair[1].x), y: 215, draggable: isA || isB, step: i < 2 ? 1 : 2, dx: 0, dy: -16 }});
            }}
          }});
          const pool = [PA, PT, P0];
          ptNames.forEach((pk, idx) => {{
            if (!seenPt.has(pk)) {{
              seenPt.add(pk);
              const qpt = pool[idx % pool.length];
              points.push({{ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -15 }});
            }}
          }});
          polyNames.forEach((pn, idx) => polygons.push(bar(P0.x, PT.x, 215, 5, 'tri:' + pn, 2, 'C')));
          return {{
            metrics: `Parita (skoky po 2 na ose, {pid}): a=${{a}} (${{parTxt(a)}}), b=${{b}} (${{parTxt(b)}}) ⇒ součet ${{tot}} (${{parTxt(tot)}})`,
            areaLegend: [{{ group: 'A', label: `Páry +2 čísla a=${{a}}` }}, {{ group: 'B', label: `Páry +2 čísla b=${{b}}` }}, {{ group: 'C', label: `Lichý zbytek +1` }}],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          }};
        }}
      }}{comma}"""

    # Mode 3c: Geometric series & Perfect numbers (IX.35-36)
    if n >= 35:
        return f"""      '{pid}': {{
        defaults: {{ A2: {{ x: 265, y: 95 }} }},
        build(f) {{
          const k = f.A2.x < 190 ? 2 : 3;
          const mers = (1 << k) - 1;
          const perf = (1 << (k - 1)) * mers;
          const divs = [];
          for (let d = 1; d < perf; d++) if (perf % d === 0) divs.push(d);
          const nl = numberLine({{ x0: 58, y: 225, maxVal: perf, width: 444, step: 0, prefix: 'pf', title: 'ℕ' }});
          const xOf = nl.xOf;
          const arcs = [];
          let acc = 0;
          for (let i = 0; i < k; i++) {{
            const pw = 1 << i;
            arcs.push({{ x1: xOf(acc), x2: xOf(acc + pw), y: 225, h: Math.max(20, Math.min(48, (xOf(acc + pw) - xOf(acc)) * 0.45)), dir: 'up', color: '#1B4F8C', label: `+${{pw}}`, step: 1, arrow: true }});
            acc += pw;
          }}
          let dAcc = 0;
          divs.forEach((dv, idx) => {{
            arcs.push({{ x1: xOf(dAcc), x2: xOf(dAcc + dv), y: 225, h: Math.max(18, Math.min(48, (xOf(dAcc + dv) - xOf(dAcc)) * 0.4)), dir: 'down', color: idx % 2 === 0 ? '#1E7680' : '#B07D2B', label: `+${{dv}}`, step: 2, arrow: true }});
            dAcc += dv;
          }});
          const labels = [
            ...nl.labels,
            {{ x: xOf(mers), y: 145, text: `2^${{k}}−1 = ${{mers}} (Mersennovo prvočíslo)`, size: 11.5, color: '#1B4F8C', weight: 700, step: 1 }},
            {{ x: 280, y: 365, text: `Dokonalé číslo ${{perf}} = 2^${{k - 1}}·${{mers}} = ${{divs.join(' + ')}}`, size: 12, color: '#1E7680', weight: 700, step: 2 }}
          ];
          const bar = (xa, xb, y, h, id, st, grp) => ({{ id, pts: [{{ x: xa, y: y - h }}, {{ x: xb, y: y - h }}, {{ x: xb, y: y + h }}, {{ x: xa, y: y + h }}], step: st, areaGroup: grp }});
          const P0 = {{ x: xOf(0), y: 225 }}, PM = {{ x: xOf(mers), y: 225 }}, PF = {{ x: xOf(perf), y: 225 }}, Ctrl = {{ x: k === 2 ? 155 : 310, y: 95 }};
          const segNames = {segs_js}, polyNames = {polys_js}, ptNames = {pts_js};
          const segments = [...nl.segments];
          const polygons = [bar(P0.x, PM.x, 225, 6, 'pMers', 1, 'A'), bar(P0.x, PF.x, 320, 6, 'pPerf', 2, 'B')];
          const points = [], seenPt = new Set();
          const segPairs = [[P0, PM], [P0, PF], [PM, PF]];
          segNames.forEach((nm, i) => {{
            const pair = segPairs[i % segPairs.length];
            segments.push({{ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 }});
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {{
              seenPt.add(pk);
              points.push({{ id: 'pt:' + pk, key: i === 0 ? 'A2' : pk, label: pk, x: i === 0 ? Ctrl.x : pair[1].x, y: i === 0 ? 95 : pair[1].y, draggable: i === 0, step: i < 2 ? 1 : 2, dx: 0, dy: -14 }});
            }}
          }});
          const pool = [PM, PF, P0];
          ptNames.forEach((pk, idx) => {{
            if (!seenPt.has(pk)) {{
              seenPt.add(pk);
              const qpt = pool[idx % pool.length];
              points.push({{ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -15 }});
            }}
          }});
          polyNames.forEach((pn, idx) => polygons.push(bar(P0.x, PF.x, 320, 5, 'tri:' + pn, 2, 'C')));
          return {{
            metrics: `Geometrická řada & dokonalé číslo ({pid}): 1+…+2^${{k - 1}} = ${{mers}} ⇒ 2^${{k - 1}}·${{mers}} = ${{perf}} = ${{divs.join('+')}}!`,
            areaLegend: [{{ group: 'A', label: `Součet mocnin 2 → Mersennovo ${{mers}}` }}, {{ group: 'B', label: `Vlastní dělitelé (${{divs.join('+')}} = ${{perf}})` }}],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          }};
        }}
      }}{comma}"""

    # Mode 3b: Powers from unit 1 on number line (IX.8-19)
    return f"""      '{pid}': {{
        defaults: {{ A2: {{ x: 155, y: 110 }} }},
        build(f) {{
          const a = Math.max(2, Math.min(3, Math.round((f.A2.x - 58) / 75)));
          const terms = [1, a, a * a, a * a * a];
          const maxV = Math.max(10, terms[3] + 1);
          const nl = numberLine({{ x0: 58, y: 245, maxVal: maxV, width: 444, step: 0, prefix: 'pw', title: 'ℕ' }});
          const xOf = nl.xOf;
          const arcs = [];
          for (let i = 0; i < 3; i++) {{
            const x1 = xOf(terms[i]), x2 = xOf(terms[i + 1]);
            arcs.push({{ x1, x2, y: 245, h: Math.max(22, Math.min(54, (x2 - x1) * 0.42)), dir: 'up', color: i % 2 === 0 ? '#1B4F8C' : '#1E7680', label: `×${{a}}`, step: i === 0 ? 1 : 2, arrow: true }});
          }}
          const labels = [
            ...nl.labels,
            ...terms.map((tv, i) => ({{ x: xOf(tv), y: 222, text: i === 0 ? '1' : `${{a}}^${{i}}=${{tv}}`, size: 10.5, color: '#1B4F8C', weight: 700, step: 1 }})),
            {{ x: 280, y: 355, text: `Mocniny od jednotky: 1 → ${{a}} → ${{a * a}} (čtverec) → ${{a * a * a}} (krychle)`, size: 12, color: '#1B4F8C', weight: 700, step: 2 }}
          ];
          const bar = (xa, xb, y, h, id, st, grp) => ({{ id, pts: [{{ x: xa, y: y - h }}, {{ x: xb, y: y - h }}, {{ x: xb, y: y + h }}, {{ x: xa, y: y + h }}], step: st, areaGroup: grp }});
          const P0 = {{ x: xOf(0), y: 245 }}, Tpts = terms.map(v => ({{ x: xOf(v), y: 245 }})), Ctrl = {{ x: 58 + a * 75, y: 110 }};
          const segNames = {segs_js}, polyNames = {polys_js}, ptNames = {pts_js};
          const segments = [...nl.segments];
          const polygons = [bar(P0.x, Tpts[1].x, 245, 5, 'p1', 1, 'A'), bar(P0.x, Tpts[2].x, 245, 4, 'p2', 2, 'B')];
          const points = [], seenPt = new Set();
          const segPairs = Tpts.map(tp => [P0, tp]);
          segNames.forEach((nm, i) => {{
            const pair = segPairs[i % segPairs.length];
            segments.push({{ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 }});
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {{
              seenPt.add(pk);
              points.push({{ id: 'pt:' + pk, key: i === 0 ? 'A2' : pk, label: pk, x: i === 0 ? Ctrl.x : pair[1].x, y: i === 0 ? 110 : 245, draggable: i === 0, step: i < 2 ? 1 : 2, dx: 0, dy: -15 }});
            }}
          }});
          ptNames.forEach((pk, idx) => {{
            if (!seenPt.has(pk)) {{
              seenPt.add(pk);
              const qpt = Tpts[idx % Tpts.length];
              points.push({{ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -15 }});
            }}
          }});
          polyNames.forEach((pn, idx) => polygons.push(bar(P0.x, Tpts[2].x, 245, 5, 'tri:' + pn, 2, 'C')));
          return {{
            metrics: `Mocniny od jednotky na ose ({pid}): 1, ${{a}}, ${{a * a}}, ${{a * a * a}} (násobné skoky ×${{a}})`,
            areaLegend: [{{ group: 'A', label: `Základ a = ${{a}}` }}, {{ group: 'B', label: `Čtverec a² = ${{a * a}} & krychle a³ = ${{a * a * a}}` }}],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          }};
        }}
      }}{comma}"""


def build_book(book_num: int, emitter):
    data = json.loads(Path(f"data/book{book_num}_aligned.json").read_text(encoding="utf-8"))
    props = data["propositions"]
    blocks = [emitter(p, i == len(props) - 1) for i, p in enumerate(props)]
    out = Path(f"scripts/geom_builders_book{book_num}.js")
    out.write_text("\n\n".join(blocks) + "\n", encoding="utf-8")
    print(f"Generated {out} ({len(props)} number-line builders, {out.stat().st_size / 1024:.1f} KB)")


def main():
    build_book(7, emit_book7_prop)
    build_book(8, emit_book8_prop)
    build_book(9, emit_book9_prop)


if __name__ == "__main__":
    main()
