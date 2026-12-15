(function(global) {
    const dist = (p, q) => Math.hypot(p.x - q.x, p.y - q.y);
    const sub = (p, q) => ({ x: p.x - q.x, y: p.y - q.y });
    const add = (p, q) => ({ x: p.x + q.x, y: p.y + q.y });
    const scale = (v, s) => ({ x: v.x * s, y: v.y * s });
    const norm = (v) => { const l = Math.hypot(v.x, v.y) || 1; return { x: v.x / l, y: v.y / l }; };
    const rot = (v, rad) => ({
      x: v.x * Math.cos(rad) - v.y * Math.sin(rad),
      y: v.x * Math.sin(rad) + v.y * Math.cos(rad)
    });
    const cross = (a, b, c) => (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);
    const triArea = (a, b, c) => Math.abs(cross(a, b, c)) / 2;

    function pointInTri(p, a, b, c) {
      const d1 = cross(p, a, b), d2 = cross(p, b, c), d3 = cross(p, c, a);
      const hasNeg = (d1 < 0) || (d2 < 0) || (d3 < 0);
      const hasPos = (d1 > 0) || (d2 > 0) || (d3 > 0);
      return !(hasNeg && hasPos);
    }

    function circleIntersections(c1, r1, c2, r2) {
      const d = dist(c1, c2);
      if (d === 0 || d > r1 + r2 || d < Math.abs(r1 - r2)) return [];
      const a = (r1 * r1 - r2 * r2 + d * d) / (2 * d);
      const h = Math.sqrt(Math.max(0, r1 * r1 - a * a));
      const p2 = { x: c1.x + (a * (c2.x - c1.x)) / d, y: c1.y + (a * (c2.y - c1.y)) / d };
      const rx = -(c2.y - c1.y) * (h / d), ry = (c2.x - c1.x) * (h / d);
      return [{ x: p2.x + rx, y: p2.y + ry }, { x: p2.x - rx, y: p2.y - ry }];
    }

    function equilateralThird(A, B, sign = -1) {
      return add(A, rot(sub(B, A), sign * Math.PI / 3));
    }

    // Dynamic geometric models with live negative-condition validation

  global.EUCLID_BUILDERS = {

      'I.1': {
        defaults: { A: { x: 205, y: 270 }, B: { x: 355, y: 270 } },
        build(f) {
          const A = f.A, B = f.B;
          const r = dist(A, B);
          const warnings = [];
          let broken = false;
          if (r < 18) {
            broken = true;
            warnings.push('Porušena podmínka I.1: body A a B splývají (|AB| ≈ 0) — kružnice degenerují v bod a rovnostranný trojúhelník neexistuje.');
          }
          const pts = r >= 1 ? circleIntersections(A, r, B, r) : [A, B];
          const C = pts.length === 2 ? (pts[0].y < pts[1].y ? pts[0] : pts[1]) : A;
          const D = { x: A.x - r, y: A.y };
          const E = { x: B.x + r, y: B.y };
          return {
            broken, warnings,
            points: [
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: -16, dy: 20 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: 12, dy: 20 },
              { id: 'pt:C', key: 'C', ...C, step: 4, dx: 0, dy: -14 },
              { id: 'pt:D', key: 'D', ...D, step: 2, dx: -16, dy: 5, subtle: true },
              { id: 'pt:E', key: 'E', ...E, step: 3, dx: 12, dy: 5, subtle: true }
            ],
            circles: [
              { id: 'circle:A,B|BCD', label: 'BCD', cx: A.x, cy: A.y, r, step: 2, broken },
              { id: 'circle:B,A|ACE', label: 'ACE', cx: B.x, cy: B.y, r, step: 3, broken }
            ],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:AC', a: A, b: C, step: 4 },
              { id: 'seg:BC', a: B, b: C, step: 4 }
            ],
            angles: [
              { id: 'angle:CAB', vertex: A, p1: C, p2: B, r: 28, arcs: 1, step: 8, rays: ['seg:AC', 'seg:AB'] },
              { id: 'angle:ABC', vertex: B, p1: A, p2: C, r: 28, arcs: 1, step: 8, rays: ['seg:AB', 'seg:BC'] },
              { id: 'angle:BCA', vertex: C, p1: B, p2: A, r: 28, arcs: 1, step: 8, rays: ['seg:BC', 'seg:AC'] }
            ],
            polygons: [{ id: 'tri:ABC', pts: [A, B, C], edges: ['seg:AB', 'seg:AC', 'seg:BC'], step: 4 }]
          };
        }
      },
      'I.2': {
        defaults: { A: { x: 235, y: 175 }, B: { x: 290, y: 235 }, C: { x: 355, y: 215 } },
        build(f) {
          const A = f.A, B = f.B, C = f.C;
          const rAB = dist(A, B), rBC = dist(B, C);
          const warnings = [];
          let broken = false;
          if (rBC < 12) {
            broken = true;
            warnings.push('Porušena podmínka I.2: daná úsečka BC má nulovou délku (B ≈ C) — kružnice CGH zaniká.');
          }
          if (rAB < 14) {
            warnings.push('Hraniční případ I.2: daný bod A splývá s B — rovnostranný trojúhelník DAB degeneruje (úsečku lze přenést přímo kružnicí ze středu A).');
          }
          const D = equilateralThird(A, B, -1);
          const dirDB = norm(sub(B, D));
          const dirDA = norm(sub(A, D));
          const G = add(B, scale(dirDB, rBC));
          const F = add(B, scale(dirDB, rBC + 50));
          const rDG = dist(D, G);
          const L = add(D, scale(dirDA, rDG));
          const E = add(D, scale(dirDA, rDG + 40));
          return {
            broken, warnings,
            points: [
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: -18, dy: 4 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: 12, dy: -6 },
              { id: 'pt:C', key: 'C', ...C, draggable: true, step: 1, dx: 10, dy: 4 },
              { id: 'pt:D', key: 'D', ...D, step: 2, dx: 0, dy: -12 },
              { id: 'pt:G', key: 'G', ...G, step: 4, dx: 12, dy: 12 },
              { id: 'pt:L', key: 'L', ...L, step: 4, dx: -18, dy: 12 },
              { id: 'pt:E', key: 'E', ...E, step: 3, dx: -14, dy: 14, subtle: true },
              { id: 'pt:F', key: 'F', ...F, step: 3, dx: 10, dy: 14, subtle: true }
            ],
            circles: [
              { id: 'circle:B,C|CGH', label: 'CGH', cx: B.x, cy: B.y, r: rBC, step: 4, broken },
              { id: 'circle:D,G|GKL', label: 'GKL', cx: D.x, cy: D.y, r: rDG, step: 4, broken }
            ],
            segments: [
              { id: 'seg:BC', a: B, b: C, step: 1 },
              { id: 'seg:AB', a: A, b: B, step: 2, cls: 'construction' },
              { id: 'seg:DA', a: D, b: A, step: 2, cls: 'construction' },
              { id: 'seg:DB', a: D, b: B, step: 2, cls: 'construction' },
              { id: 'seg:AE', a: A, b: E, step: 3, cls: 'construction' },
              { id: 'seg:BF', a: B, b: F, step: 3, cls: 'construction' },
              { id: 'seg:BG', a: B, b: G, step: 5 },
              { id: 'seg:DG', a: D, b: G, step: 5, cls: 'construction' },
              { id: 'seg:DL', a: D, b: L, step: 5, cls: 'construction' },
              { id: 'seg:AL', a: A, b: L, step: 5 }
            ],
            angles: [],
            polygons: [{ id: 'tri:DAB', pts: [D, A, B], edges: ['seg:DA', 'seg:DB', 'seg:AB'], step: 2 }]
          };
        }
      },
      'I.3': {
        defaults: { A: { x: 165, y: 255 }, B: { x: 455, y: 255 }, C1: { x: 185, y: 95 }, C2: { x: 305, y: 95 } },
        build(f) {
          const A = f.A, B = f.B, C1 = f.C1, C2 = f.C2;
          const lenAB = dist(A, B);
          const lenC = dist(C1, C2);
          const warnings = [];
          let broken = false;
          if (lenC < 10) {
            broken = true;
            warnings.push('Porušena podmínka I.3: menší úsečka C má téměř nulovou délku.');
          } else if (lenC >= lenAB - 1) {
            broken = true;
            warnings.push(`⚠ PORUŠENA NEGATIVNÍ PODMÍNKA I.3: úsečka C (${Math.round(lenC)} px) není kratší než AB (${Math.round(lenAB)} px)! Kružnice DEF neprotíná úsečku AB v jejím vnitřním bodě E — konstrukce se rozpadá.`);
          }
          const dirAB = norm(sub(B, A));
          const E = add(A, scale(dirAB, lenC));
          const D = add(A, rot(scale(dirAB, lenC), -Math.PI * 0.65));
          const F = add(A, scale(dirAB, -lenC));
          const midC = { x: (C1.x + C2.x) / 2, y: (C1.y + C2.y) / 2 };

          const points = [
            { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: -16, dy: 18 },
            { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: 10, dy: 18 },
            { id: 'pt:D', key: 'D', ...D, step: 2, dx: -14, dy: -10 },
            { id: 'pt:F', key: 'F', ...F, step: 2, dx: -18, dy: 6, subtle: true },
            { id: 'pt:C1', key: '', ...C1, draggable: true, step: 1, subtle: true, bindGeom: 'seg:C' },
            { id: 'pt:C2', key: '', ...C2, draggable: true, step: 1, subtle: true, bindGeom: 'seg:C' },
            { id: 'seg:C', key: 'C', x: midC.x, y: midC.y - 12, step: 1, labelOnly: true }
          ];
          if (!broken) {
            points.push({ id: 'pt:E', key: 'E', ...E, step: 2, dx: 6, dy: -12 });
          }

          return {
            broken, warnings,
            points,
            circles: [
              { id: 'circle:A,D|DEF', label: 'DEF', cx: A.x, cy: A.y, r: lenC, step: 2, broken }
            ],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:C', a: C1, b: C2, step: 1, cls: broken ? 'is-broken' : '' },
              { id: 'seg:AD', a: A, b: D, step: 2, cls: broken ? 'is-broken' : '' },
              ...(!broken ? [{ id: 'seg:AE', a: A, b: E, step: 3 }] : [])
            ],
            angles: [],
            polygons: []
          };
        }
      },
      'I.4': {
        defaults: { A: { x: 145, y: 115 }, B: { x: 75, y: 310 }, C: { x: 245, y: 295 } },
        build(f) {
          const A = f.A, B = f.B, C = f.C;
          const shift = { x: 255, y: 12 };
          const D = add(A, shift), E = add(B, shift), F = add(C, shift);
          const warnings = [];
          const broken = triArea(A, B, C) < 1200;
          if (broken) {
            warnings.push('Porušena podmínka I.4: body A, B, C leží téměř v jedné přímce — trojúhelníky degenerují v úsečku.');
          }
          return {
            broken, warnings,
            points: [
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: 0, dy: -14 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: -16, dy: 16 },
              { id: 'pt:C', key: 'C', ...C, draggable: true, step: 1, dx: 12, dy: 16 },
              { id: 'pt:D', key: 'D', ...D, step: 1, dx: 0, dy: -14 },
              { id: 'pt:E', key: 'E', ...E, step: 1, dx: -16, dy: 16 },
              { id: 'pt:F', key: 'F', ...F, step: 1, dx: 12, dy: 16 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:AC', a: A, b: C, step: 1 },
              { id: 'seg:BC', a: B, b: C, step: 1 },
              { id: 'seg:DE', a: D, b: E, step: 1 },
              { id: 'seg:DF', a: D, b: F, step: 1 },
              { id: 'seg:EF', a: E, b: F, step: 1 }
            ],
            angles: [
              { id: 'angle:BAC', vertex: A, p1: B, p2: C, r: 30, arcs: 1, step: 1, rays: ['seg:AB', 'seg:AC'] },
              { id: 'angle:EDF', vertex: D, p1: E, p2: F, r: 30, arcs: 1, step: 1, rays: ['seg:DE', 'seg:DF'] },
              { id: 'angle:ABC', vertex: B, p1: C, p2: A, r: 28, arcs: 2, step: 5, rays: ['seg:BC', 'seg:AB'] },
              { id: 'angle:DEF', vertex: E, p1: F, p2: D, r: 28, arcs: 2, step: 5, rays: ['seg:EF', 'seg:DE'] },
              { id: 'angle:ACB', vertex: C, p1: A, p2: B, r: 26, arcs: 3, step: 5, rays: ['seg:AC', 'seg:BC'] },
              { id: 'angle:DFE', vertex: F, p1: D, p2: E, r: 26, arcs: 3, step: 5, rays: ['seg:DF', 'seg:EF'] }
            ],
            polygons: [
              { id: 'tri:ABC', pts: [A, B, C], edges: ['seg:AB', 'seg:AC', 'seg:BC'], step: 1 },
              { id: 'tri:DEF', pts: [D, E, F], edges: ['seg:DE', 'seg:DF', 'seg:EF'], step: 1 }
            ]
          };
        }
      },
      'I.5': {
        defaults: { A: { x: 280, y: 65 }, B: { x: 185, y: 215 } },
        build(f) {
          const A = f.A, B = f.B;
          const C = { x: A.x + (A.x - B.x), y: B.y };
          const warnings = [];
          const broken = triArea(A, B, C) < 1200 || Math.abs(A.x - B.x) < 18;
          if (broken) {
            warnings.push('Porušena podmínka I.5: rovnoramenný trojúhelník ABC degeneruje v přímku (základna BC ≈ 0 nebo A leží na BC).');
          }
          const dirAB = norm(sub(B, A));
          const dirAC = norm(sub(C, A));
          const leg = dist(A, B);
          const F = add(B, scale(dirAB, leg * 0.62));
          const G = add(C, scale(dirAC, leg * 0.62));
          const D = add(B, scale(dirAB, leg * 0.95));
          const E = add(C, scale(dirAC, leg * 0.95));
          return {
            broken, warnings,
            points: [
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: 0, dy: -14 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: -18, dy: 4 },
              { id: 'pt:C', key: 'C', ...C, step: 1, dx: 14, dy: 4 },
              { id: 'pt:D', key: 'D', ...D, step: 1, dx: -18, dy: 12 },
              { id: 'pt:E', key: 'E', ...E, step: 1, dx: 12, dy: 12 },
              { id: 'pt:F', key: 'F', ...F, step: 2, dx: -18, dy: 6 },
              { id: 'pt:G', key: 'G', ...G, step: 2, dx: 14, dy: 6 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:AC', a: A, b: C, step: 1 },
              { id: 'seg:BC', a: B, b: C, step: 1 },
              { id: 'seg:BD', a: B, b: D, step: 1, cls: 'construction' },
              { id: 'seg:CE', a: C, b: E, step: 1, cls: 'construction' },
              { id: 'seg:AE', a: A, b: E, step: 2, cls: 'construction' },
              { id: 'seg:FC', a: F, b: C, step: 2 },
              { id: 'seg:GB', a: G, b: B, step: 2 },
              { id: 'seg:AF', a: A, b: F, step: 3, cls: 'construction' },
              { id: 'seg:AG', a: A, b: G, step: 3, cls: 'construction' },
              { id: 'seg:BF', a: B, b: F, step: 4 },
              { id: 'seg:CG', a: C, b: G, step: 4 }
            ],
            angles: [
              { id: 'angle:FAG', vertex: A, p1: F, p2: G, r: 28, arcs: 1, step: 3, rays: ['seg:AF', 'seg:AG'] },
              { id: 'angle:ABC', vertex: B, p1: C, p2: A, r: 28, arcs: 1, step: 1, rays: ['seg:BC', 'seg:AB'] },
              { id: 'angle:ACB', vertex: C, p1: A, p2: B, r: 28, arcs: 1, step: 1, rays: ['seg:AC', 'seg:BC'] },
              { id: 'angle:CBD', vertex: B, p1: D, p2: C, r: 26, arcs: 2, step: 1, aliases: ['angle:FBC'], rays: ['seg:BD', 'seg:BC'] },
              { id: 'angle:BCE', vertex: C, p1: B, p2: E, r: 26, arcs: 2, step: 1, aliases: ['angle:GCB'], rays: ['seg:BC', 'seg:CE'] },
              { id: 'angle:ABG', vertex: B, p1: G, p2: A, r: 42, arcs: 1, step: 3, rays: ['seg:GB', 'seg:AB'] },
              { id: 'angle:ACF', vertex: C, p1: A, p2: F, r: 42, arcs: 1, step: 3, rays: ['seg:AC', 'seg:FC'] },
              { id: 'angle:CBG', vertex: B, p1: G, p2: C, r: 20, arcs: 2, step: 4, rays: ['seg:GB', 'seg:BC'] },
              { id: 'angle:BCF', vertex: C, p1: B, p2: F, r: 20, arcs: 2, step: 4, rays: ['seg:BC', 'seg:FC'] },
              { id: 'angle:AFC', vertex: F, p1: C, p2: A, r: 26, arcs: 3, step: 3, aliases: ['angle:BFC'], rays: ['seg:FC', 'seg:AF'] },
              { id: 'angle:AGB', vertex: G, p1: A, p2: B, r: 26, arcs: 3, step: 3, aliases: ['angle:CGB'], rays: ['seg:AG', 'seg:GB'] }
            ],
            polygons: [
              { id: 'tri:ABC', pts: [A, B, C], edges: ['seg:AB', 'seg:AC', 'seg:BC'], step: 1 },
              { id: 'tri:AFC', pts: [A, F, C], edges: ['seg:AF', 'seg:FC', 'seg:AC'], step: 3 },
              { id: 'tri:AGB', pts: [A, G, B], edges: ['seg:AG', 'seg:GB', 'seg:AB'], step: 3 },
              { id: 'tri:BFC', pts: [B, F, C], edges: ['seg:BF', 'seg:FC', 'seg:BC'], step: 4 },
              { id: 'tri:CGB', pts: [C, G, B], edges: ['seg:CG', 'seg:GB', 'seg:BC'], step: 4 }
            ]
          };
        }
      },
      'I.6': {
        defaults: { A: { x: 280, y: 75 }, B: { x: 150, y: 345 }, C: { x: 410, y: 345 } },
        build(f) {
          const A = f.A, B = f.B, C = f.C;
          const warnings = [];
          const diff = Math.abs(dist(A, B) - dist(A, C));
          const broken = triArea(A, B, C) < 1200;
          if (broken) {
            warnings.push('Trojúhelník ABC degeneruje v přímku.');
          } else if (diff > 18) {
            warnings.push('⚠ Pozor (I.6): posunutím vrcholu A jste porušili předpoklad věty ∠ABC = ∠ACB (trojúhelník přestal být rovnoramenný). Přerušované DB, DC zobrazují hypotetický předpoklad pro důkaz sporem.');
          }
          const D = { x: A.x + (B.x - A.x) * 0.42, y: A.y + (B.y - A.y) * 0.42 };
          return {
            broken, warnings,
            points: [
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: 0, dy: -14 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: -16, dy: 18 },
              { id: 'pt:C', key: 'C', ...C, draggable: true, step: 1, dx: 12, dy: 18 },
              { id: 'pt:D', key: 'D', ...D, step: 2, dx: -18, dy: -4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:AC', a: A, b: C, step: 1 },
              { id: 'seg:BC', a: B, b: C, step: 1 },
              { id: 'seg:DB', a: D, b: B, step: 2, cls: 'hypothetical' },
              { id: 'seg:DC', a: D, b: C, step: 2, cls: 'hypothetical' }
            ],
            angles: [
              { id: 'angle:ABC', vertex: B, p1: C, p2: A, r: 34, arcs: 1, step: 1, aliases: ['angle:DBC'], rays: ['seg:BC', 'seg:AB'] },
              { id: 'angle:ACB', vertex: C, p1: A, p2: B, r: 34, arcs: 1, step: 1, rays: ['seg:AC', 'seg:BC'] }
            ],
            polygons: [
              { id: 'tri:ABC', pts: [A, B, C], edges: ['seg:AB', 'seg:AC', 'seg:BC'], step: 1 },
              { id: 'tri:DBC', pts: [D, B, C], edges: ['seg:DB', 'seg:DC', 'seg:BC'], step: 3 }
            ]
          };
        }
      },
      'I.7': {
        defaults: { A: { x: 115, y: 335 }, B: { x: 445, y: 335 }, C: { x: 225, y: 115 }, D: { x: 375, y: 145 } },
        build(f) {
          const A = f.A, B = f.B, C = f.C, D = f.D;
          const warnings = [];
          let broken = false;
          const sC = cross(A, B, C), sD = cross(A, B, D);
          if (sC * sD <= 0) {
            broken = true;
            warnings.push('⚠ PORUŠENA PODMÍNKA I.7: body C a D leží na OPAČNÝCH stranách přímky AB! Na opačné straně existuje zrcadlový obraz C a tvrzení neplatí.');
          } else if (dist(C, D) < 16) {
            broken = true;
            warnings.push('Porušena podmínka I.7: body C a D splývají (důkaz vyžaduje dva různé body).');
          } else if (pointInTri(D, A, B, C) || pointInTri(C, A, B, D)) {
            warnings.push('⚠ Skrytý případ I.7: jeden z vrcholů leží UVNITŘ druhého trojúhelníku — Eukleidův původní text tento případ vynechává (vyžaduje prodloužení ramen a druhou část věty I.5).');
          }
          return {
            broken, warnings,
            points: [
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: -16, dy: 18 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: 12, dy: 18 },
              { id: 'pt:C', key: 'C', ...C, draggable: true, step: 1, dx: -12, dy: -12 },
              { id: 'pt:D', key: 'D', ...D, draggable: true, step: 1, dx: 12, dy: -10 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:AC', a: A, b: C, step: 1 },
              { id: 'seg:CB', a: C, b: B, step: 1 },
              { id: 'seg:AD', a: A, b: D, step: 1, cls: broken ? 'is-broken' : 'hypothetical' },
              { id: 'seg:DB', a: D, b: B, step: 1, cls: broken ? 'is-broken' : 'hypothetical' },
              { id: 'seg:CD', a: C, b: D, step: 1, cls: 'construction' }
            ],
            angles: [
              { id: 'angle:ACD', vertex: C, p1: A, p2: D, r: 30, arcs: 1, step: 2, rays: ['seg:AC', 'seg:CD'] },
              { id: 'angle:ADC', vertex: D, p1: C, p2: A, r: 30, arcs: 1, step: 2, rays: ['seg:CD', 'seg:AD'] },
              { id: 'angle:DCB', vertex: C, p1: B, p2: D, r: 24, arcs: 2, step: 2, rays: ['seg:CB', 'seg:CD'] },
              { id: 'angle:CDB', vertex: D, p1: C, p2: B, r: 42, arcs: 2, step: 2, rays: ['seg:CD', 'seg:DB'] }
            ],
            polygons: [
              { id: 'tri:ABC', pts: [A, B, C], edges: ['seg:AB', 'seg:AC', 'seg:CB'], step: 1 },
              { id: 'tri:ABD', pts: [A, B, D], edges: ['seg:AB', 'seg:AD', 'seg:DB'], step: 1 }
            ]
          };
        }
      },
      'I.8': {
        defaults: { A: { x: 140, y: 120 }, B: { x: 75, y: 315 }, C: { x: 235, y: 315 } },
        build(f) {
          const A = f.A, B = f.B, C = f.C;
          const shift = { x: 250, y: 0 };
          const D = add(A, shift), E = add(B, shift), F = add(C, shift);
          const G = { x: D.x + 56, y: D.y + 38 };
          const warnings = [];
          const broken = triArea(A, B, C) < 1200;
          if (broken) {
            warnings.push('Porušena podmínka I.8: body A, B, C jsou kolineární — trojúhelníky degenerují.');
          }
          return {
            broken, warnings,
            points: [
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: 0, dy: -14 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: -16, dy: 18 },
              { id: 'pt:C', key: 'C', ...C, draggable: true, step: 1, dx: 10, dy: 18 },
              { id: 'pt:D', key: 'D', ...D, step: 1, dx: -8, dy: -14 },
              { id: 'pt:E', key: 'E', ...E, step: 1, dx: -16, dy: 18 },
              { id: 'pt:F', key: 'F', ...F, step: 1, dx: 12, dy: 18 },
              { id: 'pt:G', key: 'G', ...G, step: 3, dx: 12, dy: -8 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:AC', a: A, b: C, step: 1 },
              { id: 'seg:BC', a: B, b: C, step: 1 },
              { id: 'seg:DE', a: D, b: E, step: 1 },
              { id: 'seg:DF', a: D, b: F, step: 1 },
              { id: 'seg:EF', a: E, b: F, step: 1 },
              { id: 'seg:EG', a: E, b: G, step: 3, cls: 'hypothetical' },
              { id: 'seg:GF', a: G, b: F, step: 3, cls: 'hypothetical' }
            ],
            angles: [
              { id: 'angle:BAC', vertex: A, p1: B, p2: C, r: 30, arcs: 1, step: 1, rays: ['seg:AB', 'seg:AC'] },
              { id: 'angle:EDF', vertex: D, p1: E, p2: F, r: 30, arcs: 1, step: 1, rays: ['seg:DE', 'seg:DF'] }
            ],
            polygons: [
              { id: 'tri:ABC', pts: [A, B, C], edges: ['seg:AB', 'seg:AC', 'seg:BC'], step: 1 },
              { id: 'tri:DEF', pts: [D, E, F], edges: ['seg:DE', 'seg:DF', 'seg:EF'], step: 1 },
              { id: 'tri:GEF', pts: [G, E, F], edges: ['seg:EG', 'seg:GF', 'seg:EF'], step: 3 }
            ]
          };
        }
      },
      'I.9': {
        defaults: { A: { x: 280, y: 65 }, B: { x: 115, y: 310 }, C: { x: 445, y: 310 } },
        build(f) {
          const A = f.A, B = f.B, C = f.C;
          const v1 = norm(sub(B, A)), v2 = norm(sub(C, A));
          const dot = Math.max(-1, Math.min(1, v1.x * v2.x + v1.y * v2.y));
          const angDeg = Math.acos(dot) * 180 / Math.PI;
          const warnings = [];
          let broken = false;
          if (angDeg < 8) {
            broken = true;
            warnings.push('⚠ PORUŠENA PODMÍNKA I.9: ramena AB a AC téměř splývají (∠BAC ≈ 0°) — body D a E splynou a trojúhelník DEF zanikne.');
          } else if (Math.abs(angDeg - 60) < 4) {
            warnings.push('Poznámka k orientaci (∠BAC ≈ 60°): kdyby byl △DEF sestrojen na straně k vrcholu A, bod F by splynul s A! Proto musí F ležet na opačné straně DE než A.');
          }
          const dLen = Math.min(dist(A, B), dist(A, C)) * 0.52;
          const D = add(A, scale(v1, dLen));
          const E = add(A, scale(v2, dLen));
          const f1 = equilateralThird(D, E, 1);
          const f2 = equilateralThird(D, E, -1);
          const F = dist(f1, A) > dist(f2, A) ? f1 : f2;
          return {
            broken, warnings,
            points: [
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: 0, dy: -14 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: -16, dy: 16 },
              { id: 'pt:C', key: 'C', ...C, draggable: true, step: 1, dx: 12, dy: 16 },
              { id: 'pt:D', key: 'D', ...D, step: 2, dx: -18, dy: 0 },
              { id: 'pt:E', key: 'E', ...E, step: 2, dx: 14, dy: 0 },
              { id: 'pt:F', key: 'F', ...F, step: 3, dx: 0, dy: 20 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:AC', a: A, b: C, step: 1 },
              { id: 'seg:AD', a: A, b: D, step: 2 },
              { id: 'seg:AE', a: A, b: E, step: 2 },
              { id: 'seg:DE', a: D, b: E, step: 3, cls: 'construction' },
              { id: 'seg:DF', a: D, b: F, step: 3 },
              { id: 'seg:EF', a: E, b: F, step: 3 },
              { id: 'seg:AF', a: A, b: F, step: 3 }
            ],
            angles: [
              { id: 'angle:BAC', vertex: A, p1: B, p2: C, r: 44, arcs: 1, step: 1, rays: ['seg:AB', 'seg:AC'] },
              { id: 'angle:DAF', vertex: A, p1: D, p2: F, r: 28, arcs: 2, step: 4, rays: ['seg:AD', 'seg:AF'] },
              { id: 'angle:EAF', vertex: A, p1: F, p2: E, r: 28, arcs: 2, step: 4, rays: ['seg:AF', 'seg:AE'] }
            ],
            polygons: [
              { id: 'tri:DEF', pts: [D, E, F], edges: ['seg:DE', 'seg:DF', 'seg:EF'], step: 3 },
              { id: 'tri:DAF', pts: [D, A, F], edges: ['seg:AD', 'seg:AF', 'seg:DF'], step: 4 },
              { id: 'tri:EAF', pts: [E, A, F], edges: ['seg:AE', 'seg:AF', 'seg:EF'], step: 4 }
            ]
          };
        }
      },
      'I.10': {
        defaults: { A: { x: 135, y: 315 }, B: { x: 425, y: 315 } },
        build(f) {
          const A = f.A, B = f.B;
          const warnings = [];
          const broken = dist(A, B) < 18;
          if (broken) {
            warnings.push('Porušena podmínka I.10: body A a B splývají (|AB| ≈ 0) — nelze sestrojit rovnostranný trojúhelník ABC.');
          }
          const C = equilateralThird(A, B, -1);
          const D = { x: (A.x + B.x) / 2, y: (A.y + B.y) / 2 };
          return {
            broken, warnings,
            points: [
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: -16, dy: 18 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: 12, dy: 18 },
              { id: 'pt:C', key: 'C', ...C, step: 2, dx: 0, dy: -14 },
              { id: 'pt:D', key: 'D', ...D, step: 2, dx: 0, dy: 22 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:AC', a: A, b: C, step: 2 },
              { id: 'seg:BC', a: B, b: C, step: 2 },
              { id: 'seg:CD', a: C, b: D, step: 2 },
              { id: 'seg:AD', a: A, b: D, step: 3 },
              { id: 'seg:BD', a: B, b: D, step: 3 }
            ],
            angles: [
              { id: 'angle:ACB', vertex: C, p1: A, p2: B, r: 46, arcs: 1, step: 2, rays: ['seg:AC', 'seg:BC'] },
              { id: 'angle:ACD', vertex: C, p1: A, p2: D, r: 30, arcs: 2, step: 3, rays: ['seg:AC', 'seg:CD'] },
              { id: 'angle:BCD', vertex: C, p1: D, p2: B, r: 30, arcs: 2, step: 3, rays: ['seg:CD', 'seg:BC'] }
            ],
            polygons: [
              { id: 'tri:ABC', pts: [A, B, C], edges: ['seg:AB', 'seg:AC', 'seg:BC'], step: 2 },
              { id: 'tri:ACD', pts: [A, C, D], edges: ['seg:AC', 'seg:CD', 'seg:AD'], step: 3 },
              { id: 'tri:BCD', pts: [B, C, D], edges: ['seg:BC', 'seg:CD', 'seg:BD'], step: 3 }
            ]
          };
        }
      }
,
      'I.11': {
        defaults: { A: { x: 85, y: 315 }, B: { x: 475, y: 315 }, C: { x: 280, y: 315 } },
        build(f) {
          const A = f.A, B = { x: f.B.x, y: A.y };
          const dir = norm(sub(B, A));
          const tC = Math.max(75, Math.min(dist(A, B) - 75, (f.C.x - A.x) * dir.x));
          const C = add(A, scale(dir, tC));
          const d = 68;
          const D = add(C, scale(dir, -d)), E = add(C, scale(dir, d));
          const F = equilateralThird(D, E, -1);
          return {
            broken: false, warnings: [],
            points: [
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: -14, dy: 18 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: 12, dy: 18 },
              { id: 'pt:C', key: 'C', ...C, draggable: true, step: 1, dx: 0, dy: 22 },
              { id: 'pt:D', key: 'D', ...D, step: 2, dx: -10, dy: 20 },
              { id: 'pt:E', key: 'E', ...E, step: 2, dx: 10, dy: 20 },
              { id: 'pt:F', key: 'F', ...F, step: 2, dx: 0, dy: -14 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:DF', a: D, b: F, step: 2, cls: 'construction' },
              { id: 'seg:EF', a: E, b: F, step: 2, cls: 'construction' },
              { id: 'seg:CF', a: C, b: F, step: 2 }
            ],
            angles: [
              { id: 'angle:DCF', vertex: C, p1: F, p2: D, r: 28, arcs: 1, step: 2, rays: ['seg:CF', 'seg:AB'] },
              { id: 'angle:ECF', vertex: C, p1: E, p2: F, r: 28, arcs: 1, step: 2, rays: ['seg:AB', 'seg:CF'] }
            ],
            polygons: [{ id: 'tri:FDE', pts: [F, D, E], edges: ['seg:DF', 'seg:EF'], step: 2 }]
          };
        }
      },
      'I.15': {
        defaults: { A: { x: 110, y: 125 }, B: { x: 450, y: 315 }, C: { x: 125, y: 325 }, D: { x: 435, y: 115 } },
        build(f) {
          const A = f.A, B = f.B, C = f.C, D = f.D;
          const denom = (A.x - B.x) * (C.y - D.y) - (A.y - B.y) * (C.x - D.x);
          const broken = Math.abs(denom) < 1e-2;
          const E = broken ? { x: 280, y: 220 } : {
            x: ((A.x*B.y - A.y*B.x)*(C.x - D.x) - (A.x - B.x)*(C.x*D.y - C.y*D.x)) / denom,
            y: ((A.x*B.y - A.y*B.x)*(C.y - D.y) - (A.y - B.y)*(C.x*D.y - C.y*D.x)) / denom
          };
          return {
            broken, warnings: broken ? ['Přímky AB a CD jsou rovnoběžné — neprotínají se!'] : [],
            points: [
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: -14, dy: -8 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: 14, dy: 14 },
              { id: 'pt:C', key: 'C', ...C, draggable: true, step: 1, dx: -14, dy: 14 },
              { id: 'pt:D', key: 'D', ...D, draggable: true, step: 1, dx: 14, dy: -8 },
              { id: 'pt:E', key: 'E', ...E, step: 1, dx: 0, dy: -16 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:CD', a: C, b: D, step: 1 }
            ],
            angles: [
              { id: 'angle:AEC', vertex: E, p1: A, p2: C, r: 34, arcs: 1, step: 2, aliases: ['angle:CEA'], rays: ['seg:AB', 'seg:CD'] },
              { id: 'angle:DEB', vertex: E, p1: B, p2: D, r: 34, arcs: 1, step: 2, aliases: ['angle:BED'], rays: ['seg:AB', 'seg:CD'] },
              { id: 'angle:AED', vertex: E, p1: D, p2: A, r: 26, arcs: 2, step: 2, aliases: ['angle:DEA'], rays: ['seg:CD', 'seg:AB'] },
              { id: 'angle:CEB', vertex: E, p1: C, p2: B, r: 26, arcs: 2, step: 2, rays: ['seg:CD', 'seg:AB'] }
            ],
            polygons: []
          };
        }
      },
      'I.29': {
        defaults: { E: { x: 350, y: 65 }, F: { x: 210, y: 375 } },
        build(f) {
          const A = { x: 75, y: 155 }, B = { x: 485, y: 155 };
          const C = { x: 75, y: 295 }, D = { x: 485, y: 295 };
          const E = f.E, F = f.F;
          const tG = (155 - E.y) / ((F.y - E.y) || 1);
          const tH = (295 - E.y) / ((F.y - E.y) || 1);
          const G = { x: E.x + tG * (F.x - E.x), y: 155 };
          const H = { x: E.x + tH * (F.x - E.x), y: 295 };
          return {
            broken: false, warnings: [],
            points: [
              { id: 'pt:A', key: 'A', ...A, step: 1, dx: -14, dy: 4 },
              { id: 'pt:B', key: 'B', ...B, step: 1, dx: 14, dy: 4 },
              { id: 'pt:C', key: 'C', ...C, step: 1, dx: -14, dy: 4 },
              { id: 'pt:D', key: 'D', ...D, step: 1, dx: 14, dy: 4 },
              { id: 'pt:E', key: 'E', ...E, draggable: true, step: 1, dx: 14, dy: -6 },
              { id: 'pt:F', key: 'F', ...F, draggable: true, step: 1, dx: -14, dy: 14 },
              { id: 'pt:G', key: 'G', ...G, step: 1, dx: -16, dy: -12 },
              { id: 'pt:H', key: 'H', ...H, step: 1, dx: 16, dy: 16 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:CD', a: C, b: D, step: 1 },
              { id: 'seg:EF', a: E, b: F, step: 1 }
            ],
            angles: [
              { id: 'angle:AGH', vertex: G, p1: A, p2: H, r: 30, arcs: 1, step: 2, rays: ['seg:AB', 'seg:EF'] },
              { id: 'angle:GHD', vertex: H, p1: D, p2: G, r: 30, arcs: 1, step: 2, rays: ['seg:CD', 'seg:EF'] },
              { id: 'angle:EGB', vertex: G, p1: B, p2: E, r: 30, arcs: 1, step: 2, rays: ['seg:AB', 'seg:EF'] },
              { id: 'angle:BGH', vertex: G, p1: H, p2: B, r: 24, arcs: 2, step: 2, rays: ['seg:EF', 'seg:AB'] }
            ],
            polygons: []
          };
        }
      },
      'I.32': {
        defaults: { A: { x: 210, y: 105 }, B: { x: 105, y: 315 }, C: { x: 350, y: 315 } },
        build(f) {
          const A = f.A, B = f.B, C = f.C;
          const D = add(C, scale(norm(sub(C, B)), 130));
          const E = add(C, scale(norm(sub(A, B)), 165));
          return {
            broken: triArea(A, B, C) < 1200,
            warnings: triArea(A, B, C) < 1200 ? ['Trojúhelník ABC degeneruje v přímku.'] : [],
            points: [
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: 0, dy: -14 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: -16, dy: 18 },
              { id: 'pt:C', key: 'C', ...C, draggable: true, step: 1, dx: 0, dy: 22 },
              { id: 'pt:D', key: 'D', ...D, step: 1, dx: 12, dy: 18 },
              { id: 'pt:E', key: 'E', ...E, step: 2, dx: 12, dy: -10 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:AC', a: A, b: C, step: 1 },
              { id: 'seg:BC', a: B, b: C, step: 1 },
              { id: 'seg:CD', a: C, b: D, step: 1, cls: 'construction' },
              { id: 'seg:CE', a: C, b: E, step: 2, cls: 'construction' }
            ],
            angles: [
              { id: 'angle:BAC', vertex: A, p1: B, p2: C, r: 30, arcs: 1, step: 2, aliases: ['angle:CAB'], rays: ['seg:AB', 'seg:AC'] },
              { id: 'angle:ACE', vertex: C, p1: E, p2: A, r: 32, arcs: 1, step: 2, rays: ['seg:CE', 'seg:AC'] },
              { id: 'angle:ABC', vertex: B, p1: C, p2: A, r: 28, arcs: 2, step: 2, rays: ['seg:BC', 'seg:AB'] },
              { id: 'angle:ECD', vertex: C, p1: D, p2: E, r: 28, arcs: 2, step: 2, rays: ['seg:CD', 'seg:CE'] },
              { id: 'angle:ACB', vertex: C, p1: A, p2: B, r: 24, arcs: 3, step: 2, aliases: ['angle:BCA'], rays: ['seg:AC', 'seg:BC'] },
              { id: 'angle:ACD', vertex: C, p1: D, p2: A, r: 46, arcs: 1, step: 2, rays: ['seg:CD', 'seg:AC'] }
            ],
            polygons: [{ id: 'tri:ABC', pts: [A, B, C], edges: ['seg:AB', 'seg:AC', 'seg:BC'], step: 1 }]
          };
        }
      },
// Interactive SVG geometry builders for Book I, Propositions I.12 - I.26
      'I.12': {
        defaults: { A: { x: 75, y: 245 }, B: { x: 485, y: 245 }, C: { x: 270, y: 115 }, D: { x: 295, y: 345 } },
        build(f) {
          const A = f.A, B = { x: f.B.x, y: A.y }, C = f.C;
          const D = { x: f.D.x, y: Math.max(A.y + 30, f.D.y) };
          const r = dist(C, D);
          const dy = Math.abs(A.y - C.y);
          const broken = dy < 14 || r <= dy + 4;
          const dx = broken ? 0 : Math.sqrt(Math.max(0, r * r - dy * dy));
          const E = { x: C.x - dx, y: A.y }, G = { x: C.x + dx, y: A.y };
          const H = { x: C.x, y: A.y };
          return {
            broken,
            warnings: broken ? ['Bod C musí ležet mimo přímku AB a bod D na její opačné straně tak, aby kružnice EFG protnula přímku AB!'] : [],
            points: [
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: -14, dy: 18 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: 12, dy: 18 },
              { id: 'pt:C', key: 'C', ...C, draggable: true, step: 1, dx: 0, dy: -14 },
              { id: 'pt:D', key: 'D', ...D, draggable: true, step: 2, dx: 12, dy: 12 },
              ...(!broken ? [
                { id: 'pt:E', key: 'E', ...E, step: 2, dx: -12, dy: 20 },
                { id: 'pt:G', key: 'G', ...G, step: 2, dx: 12, dy: 20 },
                { id: 'pt:H', key: 'H', ...H, step: 2, dx: 14, dy: 20 }
              ] : [])
            ],
            circles: [{ id: 'circle:C,D|EFG', label: 'EFG', cx: C.x, cy: C.y, r, step: 2, broken }],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 },
              ...(!broken ? [
                { id: 'seg:CE', a: C, b: E, step: 2, cls: 'construction' },
                { id: 'seg:CG', a: C, b: G, step: 2, cls: 'construction' },
                { id: 'seg:CH', a: C, b: H, step: 2 }
              ] : [])
            ],
            angles: !broken ? [
              { id: 'angle:CHG', vertex: H, p1: G, p2: C, r: 24, arcs: 1, step: 2, rays: ['seg:AB', 'seg:CH'] },
              { id: 'angle:EHC', vertex: H, p1: C, p2: E, r: 24, arcs: 1, step: 2, rays: ['seg:CH', 'seg:AB'] }
            ] : [],
            polygons: !broken ? [
              { id: 'tri:CHG', pts: [C, H, G], edges: ['seg:CH', 'seg:CG'], step: 2 },
              { id: 'tri:CHE', pts: [C, H, E], edges: ['seg:CH', 'seg:CE'], step: 2 }
            ] : []
          };
        }
      },
      'I.13': {
        defaults: { C: { x: 85, y: 310 }, D: { x: 475, y: 310 }, A: { x: 355, y: 125 } },
        build(f) {
          const C = f.C, D = { x: f.D.x, y: C.y };
          const B = { x: (C.x + D.x) / 2, y: C.y };
          const A = { x: f.A.x, y: Math.min(C.y - 30, f.A.y) };
          const E = { x: B.x, y: B.y - 195 };
          const ang1 = Math.round(Math.acos(Math.max(-1, Math.min(1, (norm(sub(A, B)).x * -1)))) * 180 / Math.PI);
          const ang2 = 180 - ang1;
          return {
            broken: false, warnings: [],
            metrics: `∠CBA (${ang1}°) + ∠ABD (${ang2}°) = 180° (dva pravé úhly)`,
            points: [
              { id: 'pt:C', key: 'C', ...C, draggable: true, step: 1, dx: -14, dy: 18 },
              { id: 'pt:D', key: 'D', ...D, draggable: true, step: 1, dx: 12, dy: 18 },
              { id: 'pt:B', key: 'B', ...B, step: 1, dx: 0, dy: 22 },
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: 10, dy: -12 },
              { id: 'pt:E', key: 'E', ...E, step: 2, dx: 0, dy: -14 }
            ],
            circles: [],
            segments: [
              { id: 'seg:CD', a: C, b: D, step: 1 },
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:BE', a: B, b: E, step: 2, cls: 'construction' }
            ],
            angles: [
              { id: 'angle:CBA', vertex: B, p1: A, p2: C, r: 42, arcs: 1, step: 1, aliases: ['angle:ABC'], rays: ['seg:AB', 'seg:CD'] },
              { id: 'angle:ABD', vertex: B, p1: D, p2: A, r: 34, arcs: 2, step: 1, aliases: ['angle:DBA'], rays: ['seg:CD', 'seg:AB'] },
              { id: 'angle:CBE', vertex: B, p1: E, p2: C, r: 24, arcs: 1, step: 2, rays: ['seg:BE', 'seg:CD'] },
              { id: 'angle:EBD', vertex: B, p1: D, p2: E, r: 24, arcs: 1, step: 2, aliases: ['angle:DBE'], rays: ['seg:CD', 'seg:BE'] },
              { id: 'angle:ABE', vertex: B, p1: A, p2: E, r: 54, arcs: 3, step: 2, aliases: ['angle:EBA'], rays: ['seg:AB', 'seg:BE'] }
            ],
            polygons: []
          };
        }
      },
      'I.14': {
        defaults: { A: { x: 245, y: 115 }, B: { x: 280, y: 295 } },
        build(f) {
          const A = f.A, B = f.B;
          const C = { x: 95, y: B.y }, D = { x: 465, y: B.y };
          const E = { x: 455, y: B.y - 68 };
          return {
            broken: false, warnings: [],
            points: [
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: 0, dy: -14 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: 0, dy: 22 },
              { id: 'pt:C', key: 'C', ...C, step: 1, dx: -14, dy: 16 },
              { id: 'pt:D', key: 'D', ...D, step: 1, dx: 14, dy: 16 },
              { id: 'pt:E', key: 'E', ...E, step: 2, dx: 14, dy: -8 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:BC', a: B, b: C, step: 1 },
              { id: 'seg:BD', a: B, b: D, step: 1 },
              { id: 'seg:BE', a: B, b: E, step: 2, cls: 'hypothetical' }
            ],
            angles: [
              { id: 'angle:ABC', vertex: B, p1: A, p2: C, r: 34, arcs: 1, step: 1, aliases: ['angle:CBA'], rays: ['seg:AB', 'seg:BC'] },
              { id: 'angle:ABD', vertex: B, p1: D, p2: A, r: 34, arcs: 2, step: 1, rays: ['seg:BD', 'seg:AB'] },
              { id: 'angle:ABE', vertex: B, p1: E, p2: A, r: 46, arcs: 2, step: 2, rays: ['seg:BE', 'seg:AB'] }
            ],
            polygons: []
          };
        }
      },
      'I.16': {
        defaults: { A: { x: 180, y: 120 }, B: { x: 110, y: 310 }, C: { x: 310, y: 310 } },
        build(f) {
          const A = f.A, B = f.B, C = f.C;
          const dirBC = norm(sub(C, B));
          const D = add(C, scale(dirBC, 145));
          const E = { x: (A.x + C.x) / 2, y: (A.y + C.y) / 2 };
          const F = add(E, sub(E, B));
          const G = add(C, scale(norm(sub(C, A)), 85));
          const broken = triArea(A, B, C) < 1200;
          return {
            broken, warnings: broken ? ['Trojúhelník ABC degeneruje v přímku.'] : [],
            points: [
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: 0, dy: -14 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: -16, dy: 18 },
              { id: 'pt:C', key: 'C', ...C, draggable: true, step: 1, dx: 0, dy: 22 },
              { id: 'pt:D', key: 'D', ...D, step: 1, dx: 12, dy: 18 },
              { id: 'pt:E', key: 'E', ...E, step: 2, dx: 14, dy: -10 },
              { id: 'pt:F', key: 'F', ...F, step: 2, dx: 14, dy: -8 },
              { id: 'pt:G', key: 'G', ...G, step: 2, dx: 14, dy: 12, subtle: true }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:AC', a: A, b: C, step: 1 },
              { id: 'seg:BC', a: B, b: C, step: 1 },
              { id: 'seg:CD', a: C, b: D, step: 1, cls: 'construction' },
              { id: 'seg:BF', a: B, b: F, step: 2, cls: 'construction' },
              { id: 'seg:FC', a: F, b: C, step: 2 },
              { id: 'seg:CG', a: C, b: G, step: 2, cls: 'construction' }
            ],
            angles: [
              { id: 'angle:ACD', vertex: C, p1: D, p2: A, r: 44, arcs: 1, step: 1, aliases: ['angle:ECD'], rays: ['seg:CD', 'seg:AC'] },
              { id: 'angle:BAC', vertex: A, p1: B, p2: C, r: 28, arcs: 2, step: 2, aliases: ['angle:BAE'], rays: ['seg:AB', 'seg:AC'] },
              { id: 'angle:ECF', vertex: C, p1: F, p2: A, r: 28, arcs: 2, step: 2, rays: ['seg:FC', 'seg:AC'] },
              { id: 'angle:AEB', vertex: E, p1: A, p2: B, r: 20, arcs: 3, step: 2, rays: ['seg:AC', 'seg:BF'] },
              { id: 'angle:FEC', vertex: E, p1: C, p2: F, r: 20, arcs: 3, step: 2, rays: ['seg:AC', 'seg:BF'] }
            ],
            polygons: [
              { id: 'tri:ABC', pts: [A, B, C], edges: ['seg:AB', 'seg:AC', 'seg:BC'], step: 1 },
              { id: 'tri:ABE', pts: [A, B, E], edges: ['seg:AB'], step: 2, areaGroup: 'A' },
              { id: 'tri:CFE', pts: [C, F, E], edges: ['seg:FC'], step: 2, areaGroup: 'A' }
            ]
          };
        }
      },
      'I.17': {
        defaults: { A: { x: 215, y: 115 }, B: { x: 110, y: 315 }, C: { x: 350, y: 315 } },
        build(f) {
          const A = f.A, B = f.B, C = f.C;
          const D = add(C, scale(norm(sub(C, B)), 125));
          const broken = triArea(A, B, C) < 1200;
          return {
            broken, warnings: broken ? ['Trojúhelník ABC degeneruje v přímku.'] : [],
            points: [
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: 0, dy: -14 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: -16, dy: 18 },
              { id: 'pt:C', key: 'C', ...C, draggable: true, step: 1, dx: 0, dy: 22 },
              { id: 'pt:D', key: 'D', ...D, step: 2, dx: 12, dy: 18 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:AC', a: A, b: C, step: 1 },
              { id: 'seg:BC', a: B, b: C, step: 1 },
              { id: 'seg:CD', a: C, b: D, step: 2, cls: 'construction' }
            ],
            angles: [
              { id: 'angle:ABC', vertex: B, p1: C, p2: A, r: 30, arcs: 1, step: 1, rays: ['seg:BC', 'seg:AB'] },
              { id: 'angle:ACB', vertex: C, p1: A, p2: B, r: 30, arcs: 2, step: 1, aliases: ['angle:BCA'], rays: ['seg:AC', 'seg:BC'] },
              { id: 'angle:ACD', vertex: C, p1: D, p2: A, r: 34, arcs: 1, step: 2, rays: ['seg:CD', 'seg:AC'] },
              { id: 'angle:BAC', vertex: A, p1: B, p2: C, r: 26, arcs: 3, step: 2, aliases: ['angle:CAB'], rays: ['seg:AB', 'seg:AC'] }
            ],
            polygons: [{ id: 'tri:ABC', pts: [A, B, C], edges: ['seg:AB', 'seg:AC', 'seg:BC'], step: 1 }]
          };
        }
      },
      'I.18': {
        defaults: { A: { x: 185, y: 105 }, B: { x: 115, y: 295 }, C: { x: 435, y: 315 } },
        build(f) {
          const A = f.A, B = f.B, C = f.C;
          const lenAB = dist(A, B), lenAC = dist(A, C);
          const broken = lenAC <= lenAB + 6 || triArea(A, B, C) < 1200;
          const D = add(A, scale(norm(sub(C, A)), Math.min(lenAB, lenAC - 5)));
          return {
            broken,
            warnings: broken ? ['Porušena podmínka I.18: strana AC musí být ostře delší než AB (AC > AB)!'] : [],
            points: [
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: -10, dy: -14 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: -16, dy: 18 },
              { id: 'pt:C', key: 'C', ...C, draggable: true, step: 1, dx: 14, dy: 16 },
              ...(!broken ? [{ id: 'pt:D', key: 'D', ...D, step: 2, dx: 10, dy: -14 }] : [])
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:AC', a: A, b: C, step: 1 },
              { id: 'seg:BC', a: B, b: C, step: 1 },
              ...(!broken ? [{ id: 'seg:BD', a: B, b: D, step: 2, cls: 'construction' }] : [])
            ],
            angles: [
              { id: 'angle:ABC', vertex: B, p1: C, p2: A, r: 44, arcs: 1, step: 1, rays: ['seg:BC', 'seg:AB'] },
              { id: 'angle:BCA', vertex: C, p1: A, p2: B, r: 34, arcs: 2, step: 1, aliases: ['angle:ACB', 'angle:DCB'], rays: ['seg:AC', 'seg:BC'] },
              ...(!broken ? [
                { id: 'angle:ADB', vertex: D, p1: B, p2: A, r: 26, arcs: 3, step: 2, rays: ['seg:BD', 'seg:AC'] },
                { id: 'angle:ABD', vertex: B, p1: D, p2: A, r: 28, arcs: 3, step: 2, rays: ['seg:BD', 'seg:AB'] }
              ] : [])
            ],
            polygons: [{ id: 'tri:ABC', pts: [A, B, C], edges: ['seg:AB', 'seg:AC', 'seg:BC'], step: 1 }]
          };
        }
      },
      'I.19': {
        defaults: { A: { x: 185, y: 105 }, B: { x: 115, y: 300 }, C: { x: 435, y: 315 } },
        build(f) {
          const A = f.A, B = f.B, C = f.C;
          const broken = dist(A, C) <= dist(A, B) + 4 || triArea(A, B, C) < 1200;
          return {
            broken,
            warnings: broken ? ['Porušen předpoklad I.19: úhel ∠ABC musí být větší než ∠BCA (tedy AC > AB).'] : [],
            points: [
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: -10, dy: -14 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: -16, dy: 18 },
              { id: 'pt:C', key: 'C', ...C, draggable: true, step: 1, dx: 14, dy: 16 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:AC', a: A, b: C, step: 1 },
              { id: 'seg:BC', a: B, b: C, step: 1 }
            ],
            angles: [
              { id: 'angle:ABC', vertex: B, p1: C, p2: A, r: 38, arcs: 1, step: 1, rays: ['seg:BC', 'seg:AB'] },
              { id: 'angle:BCA', vertex: C, p1: A, p2: B, r: 30, arcs: 2, step: 1, aliases: ['angle:ACB'], rays: ['seg:AC', 'seg:BC'] }
            ],
            polygons: [{ id: 'tri:ABC', pts: [A, B, C], edges: ['seg:AB', 'seg:AC', 'seg:BC'], step: 1 }]
          };
        }
      },
      'I.20': {
        defaults: { A: { x: 255, y: 190 }, B: { x: 145, y: 345 }, C: { x: 425, y: 345 } },
        build(f) {
          const A = f.A, B = f.B, C = f.C;
          const D = add(A, scale(norm(sub(A, B)), dist(A, C)));
          const broken = triArea(A, B, C) < 1200;
          const ba = Math.round(dist(B, A)), ac = Math.round(dist(A, C)), bc = Math.round(dist(B, C));
          return {
            broken, warnings: broken ? ['Trojúhelník ABC degeneruje v přímku.'] : [],
            metrics: `Trojúhelníková nerovnost: BA (${ba}) + AC (${ac}) = ${ba + ac} > BC (${bc})`,
            points: [
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: -16, dy: -6 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: -16, dy: 18 },
              { id: 'pt:C', key: 'C', ...C, draggable: true, step: 1, dx: 14, dy: 18 },
              { id: 'pt:D', key: 'D', ...D, step: 2, dx: 0, dy: -14 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:AC', a: A, b: C, step: 1 },
              { id: 'seg:BC', a: B, b: C, step: 1 },
              { id: 'seg:AD', a: A, b: D, step: 2, cls: 'construction' },
              { id: 'seg:DC', a: D, b: C, step: 2, cls: 'construction' }
            ],
            angles: [
              { id: 'angle:ADC', vertex: D, p1: C, p2: A, r: 28, arcs: 1, step: 2, aliases: ['angle:BDC'], rays: ['seg:DC', 'seg:AD'] },
              { id: 'angle:ACD', vertex: C, p1: A, p2: D, r: 28, arcs: 1, step: 2, rays: ['seg:AC', 'seg:DC'] },
              { id: 'angle:BCD', vertex: C, p1: B, p2: D, r: 44, arcs: 2, step: 2, rays: ['seg:BC', 'seg:DC'] }
            ],
            polygons: [{ id: 'tri:ABC', pts: [A, B, C], edges: ['seg:AB', 'seg:AC', 'seg:BC'], step: 1 }]
          };
        }
      },
      'I.21': {
        defaults: { A: { x: 270, y: 75 }, B: { x: 110, y: 350 }, C: { x: 450, y: 350 }, D: { x: 265, y: 245 } },
        build(f) {
          const A = f.A, B = f.B, C = f.C, D = f.D;
          const inside = pointInTri(D, A, B, C);
          // Intersect ray BD with segment AC
          const denom = (B.x - D.x) * (A.y - C.y) - (B.y - D.y) * (A.x - C.x);
          const E = Math.abs(denom) > 1e-2 ? {
            x: ((B.x*D.y - B.y*D.x)*(A.x - C.x) - (B.x - D.x)*(A.x*C.y - A.y*C.x)) / denom,
            y: ((B.x*D.y - B.y*D.x)*(A.y - C.y) - (B.y - D.y)*(A.x*C.y - A.y*C.x)) / denom
          } : { x: (A.x + C.x)/2, y: (A.y + C.y)/2 };
          return {
            broken: !inside,
            warnings: !inside ? ['Porušena podmínka I.21: bod D musí ležet UVNITŘ trojúhelníku ABC!'] : [],
            points: [
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: 0, dy: -14 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: -16, dy: 18 },
              { id: 'pt:C', key: 'C', ...C, draggable: true, step: 1, dx: 14, dy: 18 },
              { id: 'pt:D', key: 'D', ...D, draggable: true, step: 1, dx: 0, dy: -14 },
              ...(inside ? [{ id: 'pt:E', key: 'E', ...E, step: 2, dx: 14, dy: -8 }] : [])
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:AC', a: A, b: C, step: 1 },
              { id: 'seg:BC', a: B, b: C, step: 1 },
              { id: 'seg:BD', a: B, b: D, step: 1, cls: inside ? '' : 'is-broken' },
              { id: 'seg:DC', a: D, b: C, step: 1, cls: inside ? '' : 'is-broken' },
              ...(inside ? [{ id: 'seg:DE', a: D, b: E, step: 2, cls: 'construction' }] : [])
            ],
            angles: [
              { id: 'angle:BAC', vertex: A, p1: B, p2: C, r: 28, arcs: 1, step: 1, rays: ['seg:AB', 'seg:AC'] },
              { id: 'angle:BDC', vertex: D, p1: B, p2: C, r: 26, arcs: 2, step: 1, rays: ['seg:BD', 'seg:DC'] },
              ...(inside ? [{ id: 'angle:CEB', vertex: E, p1: C, p2: B, r: 22, arcs: 3, step: 2, aliases: ['angle:CED'], rays: ['seg:AC', 'seg:DE'] }] : [])
            ],
            polygons: [{ id: 'tri:ABC', pts: [A, B, C], edges: ['seg:AB', 'seg:AC', 'seg:BC'], step: 1 }]
          };
        }
      },
      'I.22': {
        defaults: { A2: { x: 195, y: 55 }, B2: { x: 345, y: 55 }, C2: { x: 475, y: 55 } },
        build(f) {
          const A1 = { x: 85, y: 55 }, B1 = { x: 225, y: 55 }, C1 = { x: 375, y: 55 };
          const a = Math.max(20, f.A2.x - A1.x);
          const b = Math.max(20, f.B2.x - B1.x);
          const c = Math.max(20, f.C2.x - C1.x);
          const broken = (a + b <= c + 2) || (a + c <= b + 2) || (b + c <= a + 2);
          const D = { x: 75, y: 275 };
          const F = { x: D.x + a, y: D.y };
          const G = { x: F.x + b, y: D.y };
          const H = { x: G.x + c, y: D.y };
          const E = { x: Math.min(535, H.x + 30), y: D.y };
          const pts = !broken ? circleIntersections(F, a, G, c) : [];
          const K = pts.length === 2 ? (pts[0].y < pts[1].y ? pts[0] : pts[1]) : null;
          return {
            broken,
            warnings: broken ? [`⚠ PORUŠENA TROJÚHELNÍKOVÁ NEROVNOST (I.22): ze stran A=${Math.round(a)}, B=${Math.round(b)}, C=${Math.round(c)} nelze sestrojit trojúhelník — kružnice DKL a KLH se neprotínají!`] : [],
            points: [
              { id: 'pt:A2', key: '', x: A1.x + a, y: A1.y, draggable: true, step: 1, subtle: true, bindGeom: 'seg:A' },
              { id: 'pt:B2', key: '', x: B1.x + b, y: B1.y, draggable: true, step: 1, subtle: true, bindGeom: 'seg:B' },
              { id: 'pt:C2', key: '', x: C1.x + c, y: C1.y, draggable: true, step: 1, subtle: true, bindGeom: 'seg:C' },
              { id: 'seg:A', key: 'A', x: A1.x + a/2, y: A1.y - 12, step: 1, labelOnly: true },
              { id: 'seg:B', key: 'B', x: B1.x + b/2, y: B1.y - 12, step: 1, labelOnly: true },
              { id: 'seg:C', key: 'C', x: C1.x + c/2, y: C1.y - 12, step: 1, labelOnly: true },
              { id: 'pt:D', key: 'D', ...D, step: 2, dx: -12, dy: 18 },
              { id: 'pt:F', key: 'F', ...F, step: 2, dx: 0, dy: 20 },
              { id: 'pt:G', key: 'G', ...G, step: 2, dx: 0, dy: 20 },
              { id: 'pt:H', key: 'H', ...H, step: 2, dx: 10, dy: 20 },
              ...(K ? [{ id: 'pt:K', key: 'K', ...K, step: 2, dx: 0, dy: -14 }] : [])
            ],
            circles: [
              { id: 'circle:F,D|DKL', label: 'DKL', cx: F.x, cy: F.y, r: a, step: 2, broken },
              { id: 'circle:G,H|KLH', label: 'KLH', cx: G.x, cy: G.y, r: c, step: 2, broken }
            ],
            segments: [
              { id: 'seg:A', a: A1, b: { x: A1.x + a, y: A1.y }, step: 1 },
              { id: 'seg:B', a: B1, b: { x: B1.x + b, y: B1.y }, step: 1 },
              { id: 'seg:C', a: C1, b: { x: C1.x + c, y: C1.y }, step: 1 },
              { id: 'seg:DE', a: D, b: E, step: 2, cls: 'construction' },
              { id: 'seg:FG', a: F, b: G, step: 2 },
              ...(K ? [{ id: 'seg:KF', a: K, b: F, step: 2 }, { id: 'seg:KG', a: K, b: G, step: 2 }] : [])
            ],
            angles: [],
            polygons: K ? [{ id: 'tri:KFG', pts: [K, F, G], edges: ['seg:KF', 'seg:FG', 'seg:KG'], step: 2 }] : []
          };
        }
      },
      'I.23': {
        defaults: { D: { x: 220, y: 125 }, E: { x: 245, y: 245 } },
        build(f) {
          const C = { x: 90, y: 245 }, D = f.D, E = { x: Math.max(C.x + 50, f.E.x), y: C.y };
          const A = { x: 310, y: 285 }, B = { x: 510, y: 285 };
          const cd = dist(C, D), ce = dist(C, E), de = dist(D, E);
          const G = add(A, scale(norm(sub(B, A)), ce));
          const pts = circleIntersections(A, cd, G, de);
          const F = pts.length === 2 ? (pts[0].y < pts[1].y ? pts[0] : pts[1]) : add(A, sub(D, C));
          return {
            broken: false, warnings: [],
            points: [
              { id: 'pt:C', key: 'C', ...C, step: 1, dx: -14, dy: 16 },
              { id: 'pt:D', key: 'D', ...D, draggable: true, step: 1, dx: 0, dy: -14 },
              { id: 'pt:E', key: 'E', ...E, draggable: true, step: 1, dx: 12, dy: 16 },
              { id: 'pt:A', key: 'A', ...A, step: 1, dx: -14, dy: 16 },
              { id: 'pt:B', key: 'B', ...B, step: 1, dx: 12, dy: 16 },
              { id: 'pt:F', key: 'F', ...F, step: 2, dx: 0, dy: -14 },
              { id: 'pt:G', key: 'G', ...G, step: 2, dx: 0, dy: 20 }
            ],
            circles: [],
            segments: [
              { id: 'seg:CD', a: C, b: D, step: 1 },
              { id: 'seg:CE', a: C, b: E, step: 1 },
              { id: 'seg:DE', a: D, b: E, step: 2, cls: 'construction' },
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:AF', a: A, b: F, step: 2 },
              { id: 'seg:FG', a: F, b: G, step: 2, cls: 'construction' }
            ],
            angles: [
              { id: 'angle:DCE', vertex: C, p1: E, p2: D, r: 32, arcs: 1, step: 1, rays: ['seg:CE', 'seg:CD'] },
              { id: 'angle:FAG', vertex: A, p1: G, p2: F, r: 32, arcs: 1, step: 2, rays: ['seg:AB', 'seg:AF'] }
            ],
            polygons: [
              { id: 'tri:CDE', pts: [C, D, E], edges: ['seg:CD', 'seg:CE', 'seg:DE'], step: 2, areaGroup: 'A' },
              { id: 'tri:AFG', pts: [A, F, G], edges: ['seg:AF', 'seg:FG'], step: 2, areaGroup: 'A' }
            ]
          };
        }
      },
      'I.24': {
        defaults: { A: { x: 145, y: 125 }, B: { x: 75, y: 315 }, C: { x: 255, y: 300 } },
        build(f) {
          const A = f.A, B = f.B, C = f.C;
          const D = { x: 350, y: 125 };
          const vAB = sub(B, A), vAC = sub(C, A);
          const E = add(D, vAB);
          // Smaller angle at D (rotate vAC slightly toward vAB)
          const G = add(D, vAC);
          const F = add(D, rot(vAC, 0.28));
          return {
            broken: triArea(A, B, C) < 1200,
            warnings: triArea(A, B, C) < 1200 ? ['Trojúhelník ABC degeneruje.'] : [],
            points: [
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: 0, dy: -14 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: -14, dy: 18 },
              { id: 'pt:C', key: 'C', ...C, draggable: true, step: 1, dx: 12, dy: 18 },
              { id: 'pt:D', key: 'D', ...D, step: 1, dx: 0, dy: -14 },
              { id: 'pt:E', key: 'E', ...E, step: 1, dx: -14, dy: 18 },
              { id: 'pt:F', key: 'F', ...F, step: 1, dx: 12, dy: 18 },
              { id: 'pt:G', key: 'G', ...G, step: 2, dx: 14, dy: 8 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:AC', a: A, b: C, step: 1 },
              { id: 'seg:BC', a: B, b: C, step: 1 },
              { id: 'seg:DE', a: D, b: E, step: 1 },
              { id: 'seg:DF', a: D, b: F, step: 1 },
              { id: 'seg:EF', a: E, b: F, step: 1 },
              { id: 'seg:DG', a: D, b: G, step: 2, cls: 'construction' },
              { id: 'seg:EG', a: E, b: G, step: 2, cls: 'construction' },
              { id: 'seg:FG', a: F, b: G, step: 2, cls: 'construction' }
            ],
            angles: [
              { id: 'angle:BAC', vertex: A, p1: B, p2: C, r: 30, arcs: 1, step: 1, rays: ['seg:AB', 'seg:AC'] },
              { id: 'angle:EDF', vertex: D, p1: E, p2: F, r: 26, arcs: 2, step: 1, rays: ['seg:DE', 'seg:DF'] },
              { id: 'angle:EDG', vertex: D, p1: E, p2: G, r: 38, arcs: 1, step: 2, rays: ['seg:DE', 'seg:DG'] }
            ],
            polygons: [
              { id: 'tri:ABC', pts: [A, B, C], edges: ['seg:AB', 'seg:AC', 'seg:BC'], step: 1, areaGroup: 'A' },
              { id: 'tri:DEG', pts: [D, E, G], edges: ['seg:DE', 'seg:DG', 'seg:EG'], step: 2, areaGroup: 'A' }
            ]
          };
        }
      },
      'I.25': {
        defaults: { A: { x: 145, y: 120 }, B: { x: 75, y: 315 }, C: { x: 260, y: 315 } },
        build(f) {
          const A = f.A, B = f.B, C = f.C;
          const D = { x: 370, y: 120 };
          const vAB = sub(B, A), vAC = sub(C, A);
          const E = add(D, vAB);
          const F = add(D, rot(vAC, 0.30));
          return {
            broken: triArea(A, B, C) < 1200,
            warnings: [],
            metrics: `BC (${Math.round(dist(B, C))}) > EF (${Math.round(dist(E, F))})  ⇒  ∠BAC > ∠EDF`,
            points: [
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: 0, dy: -14 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: -14, dy: 18 },
              { id: 'pt:C', key: 'C', ...C, draggable: true, step: 1, dx: 12, dy: 18 },
              { id: 'pt:D', key: 'D', ...D, step: 1, dx: 0, dy: -14 },
              { id: 'pt:E', key: 'E', ...E, step: 1, dx: -14, dy: 18 },
              { id: 'pt:F', key: 'F', ...F, step: 1, dx: 12, dy: 18 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:AC', a: A, b: C, step: 1 },
              { id: 'seg:BC', a: B, b: C, step: 1 },
              { id: 'seg:DE', a: D, b: E, step: 1 },
              { id: 'seg:DF', a: D, b: F, step: 1 },
              { id: 'seg:EF', a: E, b: F, step: 1 }
            ],
            angles: [
              { id: 'angle:BAC', vertex: A, p1: B, p2: C, r: 34, arcs: 1, step: 1, rays: ['seg:AB', 'seg:AC'] },
              { id: 'angle:EDF', vertex: D, p1: E, p2: F, r: 28, arcs: 2, step: 1, rays: ['seg:DE', 'seg:DF'] }
            ],
            polygons: [
              { id: 'tri:ABC', pts: [A, B, C], edges: ['seg:AB', 'seg:AC', 'seg:BC'], step: 1 },
              { id: 'tri:DEF', pts: [D, E, F], edges: ['seg:DE', 'seg:DF', 'seg:EF'], step: 1 }
            ]
          };
        }
      },
      'I.26': {
        defaults: { A: { x: 145, y: 115 }, B: { x: 75, y: 315 }, C: { x: 245, y: 315 } },
        build(f) {
          const A = f.A, B = f.B, C = f.C;
          const shift = { x: 255, y: 0 };
          const D = add(A, shift), E = add(B, shift), F = add(C, shift);
          const G = { x: B.x + (A.x - B.x) * 0.62, y: B.y + (A.y - B.y) * 0.62 };
          return {
            broken: triArea(A, B, C) < 1200, warnings: [],
            points: [
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: 0, dy: -14 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: -14, dy: 18 },
              { id: 'pt:C', key: 'C', ...C, draggable: true, step: 1, dx: 12, dy: 18 },
              { id: 'pt:G', key: 'G', ...G, step: 2, dx: -16, dy: -4 },
              { id: 'pt:D', key: 'D', ...D, step: 1, dx: 0, dy: -14 },
              { id: 'pt:E', key: 'E', ...E, step: 1, dx: -14, dy: 18 },
              { id: 'pt:F', key: 'F', ...F, step: 1, dx: 12, dy: 18 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:AC', a: A, b: C, step: 1 },
              { id: 'seg:BC', a: B, b: C, step: 1 },
              { id: 'seg:GC', a: G, b: C, step: 2, cls: 'hypothetical' },
              { id: 'seg:DE', a: D, b: E, step: 1 },
              { id: 'seg:DF', a: D, b: F, step: 1 },
              { id: 'seg:EF', a: E, b: F, step: 1 }
            ],
            angles: [
              { id: 'angle:ABC', vertex: B, p1: C, p2: A, r: 28, arcs: 1, step: 1, aliases: ['angle:GBC'], rays: ['seg:BC', 'seg:AB'] },
              { id: 'angle:DEF', vertex: E, p1: F, p2: D, r: 28, arcs: 1, step: 1, rays: ['seg:EF', 'seg:DE'] },
              { id: 'angle:BCA', vertex: C, p1: A, p2: B, r: 28, arcs: 2, step: 1, rays: ['seg:AC', 'seg:BC'] },
              { id: 'angle:EFD', vertex: F, p1: D, p2: E, r: 28, arcs: 2, step: 1, aliases: ['angle:DFE'], rays: ['seg:DF', 'seg:EF'] },
              { id: 'angle:BAC', vertex: A, p1: B, p2: C, r: 26, arcs: 3, step: 2, rays: ['seg:AB', 'seg:AC'] },
              { id: 'angle:EDF', vertex: D, p1: E, p2: F, r: 26, arcs: 3, step: 2, rays: ['seg:DE', 'seg:DF'] }
            ],
            polygons: [
              { id: 'tri:ABC', pts: [A, B, C], edges: ['seg:AB', 'seg:AC', 'seg:BC'], step: 1, areaGroup: 'A' },
              { id: 'tri:DEF', pts: [D, E, F], edges: ['seg:DE', 'seg:DF', 'seg:EF'], step: 1, areaGroup: 'A' }
            ]
          };
        }
      },
// Interactive SVG geometry builders for Book I, Propositions I.27, I.28, I.30, I.31, I.33, I.34
      'I.27': {
        defaults: { E: { x: 255, y: 155 }, F: { x: 195, y: 295 } },
        build(f) {
          const A = { x: 75, y: 155 }, B = { x: 430, y: 155 };
          const C = { x: 75, y: 295 }, D = { x: 430, y: 295 };
          const E = { x: Math.max(130, Math.min(360, f.E.x)), y: 155 };
          const F = { x: Math.max(130, Math.min(360, f.F.x)), y: 295 };
          const G = { x: 515, y: 225 };
          return {
            broken: false, warnings: [],
            points: [
              { id: 'pt:A', key: 'A', ...A, step: 1, dx: -14, dy: 4 },
              { id: 'pt:B', key: 'B', ...B, step: 1, dx: 10, dy: -12 },
              { id: 'pt:C', key: 'C', ...C, step: 1, dx: -14, dy: 4 },
              { id: 'pt:D', key: 'D', ...D, step: 1, dx: 10, dy: 18 },
              { id: 'pt:E', key: 'E', ...E, draggable: true, step: 1, dx: -10, dy: -14 },
              { id: 'pt:F', key: 'F', ...F, draggable: true, step: 1, dx: 12, dy: 18 },
              { id: 'pt:G', key: 'G', ...G, step: 2, dx: 14, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:CD', a: C, b: D, step: 1 },
              { id: 'seg:EF', a: E, b: F, step: 1 },
              { id: 'seg:BG', a: B, b: G, step: 2, cls: 'hypothetical' },
              { id: 'seg:DG', a: D, b: G, step: 2, cls: 'hypothetical' }
            ],
            angles: [
              { id: 'angle:AEF', vertex: E, p1: A, p2: F, r: 30, arcs: 1, step: 1, rays: ['seg:AB', 'seg:EF'] },
              { id: 'angle:EFD', vertex: F, p1: D, p2: E, r: 30, arcs: 1, step: 1, aliases: ['angle:EFG'], rays: ['seg:CD', 'seg:EF'] }
            ],
            polygons: []
          };
        }
      },
      'I.28': {
        defaults: { E: { x: 345, y: 65 }, F: { x: 205, y: 375 } },
        build(f) {
          const A = { x: 75, y: 155 }, B = { x: 485, y: 155 };
          const C = { x: 75, y: 295 }, D = { x: 485, y: 295 };
          const E = f.E, F = f.F;
          const tG = (155 - E.y) / ((F.y - E.y) || 1);
          const tH = (295 - E.y) / ((F.y - E.y) || 1);
          const G = { x: E.x + tG * (F.x - E.x), y: 155 };
          const H = { x: E.x + tH * (F.x - E.x), y: 295 };
          return {
            broken: false, warnings: [],
            points: [
              { id: 'pt:A', key: 'A', ...A, step: 1, dx: -14, dy: 4 },
              { id: 'pt:B', key: 'B', ...B, step: 1, dx: 14, dy: 4 },
              { id: 'pt:C', key: 'C', ...C, step: 1, dx: -14, dy: 4 },
              { id: 'pt:D', key: 'D', ...D, step: 1, dx: 14, dy: 4 },
              { id: 'pt:E', key: 'E', ...E, draggable: true, step: 1, dx: 14, dy: -6 },
              { id: 'pt:F', key: 'F', ...F, draggable: true, step: 1, dx: -14, dy: 14 },
              { id: 'pt:G', key: 'G', ...G, step: 1, dx: -16, dy: -12 },
              { id: 'pt:H', key: 'H', ...H, step: 1, dx: 16, dy: 16 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:CD', a: C, b: D, step: 1 },
              { id: 'seg:EF', a: E, b: F, step: 1 }
            ],
            angles: [
              { id: 'angle:EGB', vertex: G, p1: B, p2: E, r: 30, arcs: 1, step: 1, rays: ['seg:AB', 'seg:EF'] },
              { id: 'angle:GHD', vertex: H, p1: D, p2: G, r: 30, arcs: 1, step: 1, rays: ['seg:CD', 'seg:EF'] },
              { id: 'angle:AGH', vertex: G, p1: A, p2: H, r: 30, arcs: 1, step: 2, rays: ['seg:AB', 'seg:EF'] },
              { id: 'angle:BGH', vertex: G, p1: H, p2: B, r: 24, arcs: 2, step: 1, rays: ['seg:EF', 'seg:AB'] }
            ],
            polygons: []
          };
        }
      },
      'I.30': {
        defaults: { G: { x: 345, y: 115 }, K: { x: 215, y: 335 } },
        build(f) {
          const A = { x: 75, y: 115 }, B = { x: 485, y: 115 };
          const E = { x: 75, y: 225 }, F = { x: 485, y: 225 };
          const C = { x: 75, y: 335 }, D = { x: 485, y: 335 };
          const G = { x: Math.max(120, Math.min(440, f.G.x)), y: 115 };
          const K = { x: Math.max(120, Math.min(440, f.K.x)), y: 335 };
          const H = { x: (G.x + K.x) / 2, y: 225 };
          return {
            broken: false, warnings: [],
            points: [
              { id: 'pt:A', key: 'A', ...A, step: 1, dx: -14, dy: 4 },
              { id: 'pt:B', key: 'B', ...B, step: 1, dx: 14, dy: 4 },
              { id: 'pt:E', key: 'E', ...E, step: 1, dx: -14, dy: 4 },
              { id: 'pt:F', key: 'F', ...F, step: 1, dx: 14, dy: 4 },
              { id: 'pt:C', key: 'C', ...C, step: 1, dx: -14, dy: 4 },
              { id: 'pt:D', key: 'D', ...D, step: 1, dx: 14, dy: 4 },
              { id: 'pt:G', key: 'G', ...G, draggable: true, step: 2, dx: 0, dy: -16 },
              { id: 'pt:H', key: 'H', ...H, step: 2, dx: -16, dy: -12 },
              { id: 'pt:K', key: 'K', ...K, draggable: true, step: 2, dx: 0, dy: 20 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:EF', a: E, b: F, step: 1 },
              { id: 'seg:CD', a: C, b: D, step: 1 },
              { id: 'seg:GK', a: G, b: K, step: 2 }
            ],
            angles: [
              { id: 'angle:AGK', vertex: G, p1: A, p2: K, r: 28, arcs: 1, step: 2, rays: ['seg:AB', 'seg:GK'] },
              { id: 'angle:GHF', vertex: H, p1: F, p2: G, r: 28, arcs: 1, step: 2, rays: ['seg:EF', 'seg:GK'] },
              { id: 'angle:GKD', vertex: K, p1: D, p2: G, r: 28, arcs: 1, step: 2, rays: ['seg:CD', 'seg:GK'] }
            ],
            polygons: []
          };
        }
      },
      'I.31': {
        defaults: { A: { x: 275, y: 140 }, D: { x: 225, y: 310 } },
        build(f) {
          const B = { x: 85, y: 310 }, C = { x: 475, y: 310 };
          const A = { x: f.A.x, y: Math.min(250, f.A.y) };
          const D = { x: Math.max(120, Math.min(440, f.D.x)), y: 310 };
          const E = { x: 85, y: A.y }, F = { x: 475, y: A.y };
          return {
            broken: false, warnings: [],
            points: [
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: 0, dy: -16 },
              { id: 'pt:B', key: 'B', ...B, step: 1, dx: -14, dy: 18 },
              { id: 'pt:C', key: 'C', ...C, step: 1, dx: 14, dy: 18 },
              { id: 'pt:D', key: 'D', ...D, draggable: true, step: 2, dx: 0, dy: 20 },
              { id: 'pt:E', key: 'E', ...E, step: 2, dx: -14, dy: 4 },
              { id: 'pt:F', key: 'F', ...F, step: 2, dx: 14, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:BC', a: B, b: C, step: 1 },
              { id: 'seg:AD', a: A, b: D, step: 2, cls: 'construction' },
              { id: 'seg:EF', a: E, b: F, step: 2 }
            ],
            angles: [
              { id: 'angle:DAE', vertex: A, p1: E, p2: D, r: 30, arcs: 1, step: 2, aliases: ['angle:EAD'], rays: ['seg:EF', 'seg:AD'] },
              { id: 'angle:ADC', vertex: D, p1: C, p2: A, r: 30, arcs: 1, step: 2, rays: ['seg:BC', 'seg:AD'] }
            ],
            polygons: []
          };
        }
      },
      'I.33': {
        defaults: { A: { x: 175, y: 135 }, B: { x: 405, y: 135 }, C: { x: 120, y: 315 } },
        build(f) {
          const A = f.A, B = { x: Math.max(A.x + 70, f.B.x), y: A.y };
          const C = { x: f.C.x, y: Math.max(A.y + 70, f.C.y) };
          const D = { x: C.x + (B.x - A.x), y: C.y };
          return {
            broken: false, warnings: [],
            points: [
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: -12, dy: -14 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: 12, dy: -14 },
              { id: 'pt:C', key: 'C', ...C, draggable: true, step: 1, dx: -14, dy: 18 },
              { id: 'pt:D', key: 'D', ...D, step: 1, dx: 14, dy: 18 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:CD', a: C, b: D, step: 1 },
              { id: 'seg:AC', a: A, b: C, step: 1 },
              { id: 'seg:BD', a: B, b: D, step: 1 },
              { id: 'seg:BC', a: B, b: C, step: 2, cls: 'construction' }
            ],
            angles: [
              { id: 'angle:ABC', vertex: B, p1: C, p2: A, r: 32, arcs: 1, step: 2, rays: ['seg:BC', 'seg:AB'] },
              { id: 'angle:BCD', vertex: C, p1: D, p2: B, r: 32, arcs: 1, step: 2, rays: ['seg:CD', 'seg:BC'] },
              { id: 'angle:ACB', vertex: C, p1: B, p2: A, r: 26, arcs: 2, step: 2, rays: ['seg:BC', 'seg:AC'] },
              { id: 'angle:CBD', vertex: B, p1: D, p2: C, r: 26, arcs: 2, step: 2, rays: ['seg:BD', 'seg:BC'] }
            ],
            polygons: [
              { id: 'tri:ABC', pts: [A, B, C], edges: ['seg:AB', 'seg:AC', 'seg:BC'], step: 2, areaGroup: 'A' },
              { id: 'tri:DCB', pts: [D, C, B], edges: ['seg:CD', 'seg:BD', 'seg:BC'], step: 2, areaGroup: 'A' }
            ]
          };
        }
      },
      'I.34': {
        defaults: { A: { x: 175, y: 125 }, B: { x: 425, y: 125 }, C: { x: 115, y: 315 } },
        build(f) {
          const A = f.A, B = { x: Math.max(A.x + 80, f.B.x), y: A.y };
          const C = { x: f.C.x, y: Math.max(A.y + 70, f.C.y) };
          const D = { x: C.x + (B.x - A.x), y: C.y };
          const areaHalf = Math.round(triArea(A, B, C));
          return {
            broken: false, warnings: [],
            metrics: `Úhlopříčka BC půlí rovnoběžník: Obsah(△ABC) = Obsah(△DCB) = ${areaHalf} px²`,
            areaLegend: [
              { group: 'A', label: '△ABC ≅ △DCB (dvě shodné poloviny rovnoběžníku ACDB)' }
            ],
            points: [
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: -12, dy: -14 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: 12, dy: -14 },
              { id: 'pt:C', key: 'C', ...C, draggable: true, step: 1, dx: -14, dy: 18 },
              { id: 'pt:D', key: 'D', ...D, step: 1, dx: 14, dy: 18 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:CD', a: C, b: D, step: 1 },
              { id: 'seg:AC', a: A, b: C, step: 1 },
              { id: 'seg:BD', a: B, b: D, step: 1 },
              { id: 'seg:BC', a: B, b: C, step: 1 }
            ],
            angles: [
              { id: 'angle:ABC', vertex: B, p1: C, p2: A, r: 30, arcs: 1, step: 2, rays: ['seg:BC', 'seg:AB'] },
              { id: 'angle:BCD', vertex: C, p1: D, p2: B, r: 30, arcs: 1, step: 2, rays: ['seg:CD', 'seg:BC'] },
              { id: 'angle:ACB', vertex: C, p1: B, p2: A, r: 24, arcs: 2, step: 2, rays: ['seg:BC', 'seg:AC'] },
              { id: 'angle:CBD', vertex: B, p1: D, p2: C, r: 24, arcs: 2, step: 2, rays: ['seg:BD', 'seg:BC'] },
              { id: 'angle:BAC', vertex: A, p1: C, p2: B, r: 28, arcs: 3, step: 2, rays: ['seg:AC', 'seg:AB'] },
              { id: 'angle:CDB', vertex: D, p1: B, p2: C, r: 28, arcs: 3, step: 2, rays: ['seg:BD', 'seg:CD'] }
            ],
            polygons: [
              { id: 'tri:ABC', pts: [A, B, C], edges: ['seg:AB', 'seg:AC', 'seg:BC'], step: 2, areaGroup: 'A' },
              { id: 'tri:DCB', pts: [D, C, B], edges: ['seg:CD', 'seg:BD', 'seg:BC'], step: 2, areaGroup: 'A' }
            ]
          };
        }
      },
// Interactive SVG geometry builders for Book I, Propositions I.35 - I.48
// Features equal-area visual proof coloring (`areaGroup`: 'A' | 'B' | 'C' | 'D') + interactive `areaLegend`!
      'I.35': {
        defaults: { A: { x: 110, y: 120 }, E: { x: 295, y: 120 }, B: { x: 145, y: 325 }, C: { x: 315, y: 325 } },
        build(f) {
          const B = f.B, C = { x: Math.max(B.x + 80, f.C.x), y: B.y };
          const w = C.x - B.x;
          const yTop = Math.min(B.y - 80, f.A.y);
          const A = { x: f.A.x, y: yTop }, D = { x: A.x + w, y: yTop };
          const E = { x: f.E.x, y: yTop }, F = { x: E.x + w, y: yTop };
          // Intersection G of DC and EB
          const denom = (D.x - C.x)*(E.y - B.y) - (D.y - C.y)*(E.x - B.x);
          const G = Math.abs(denom) > 1e-2 ? {
            x: ((D.x*C.y - D.y*C.x)*(E.x - B.x) - (D.x - C.x)*(E.x*B.y - E.y*B.x)) / denom,
            y: ((D.x*C.y - D.y*C.x)*(E.y - B.y) - (D.y - C.y)*(E.x*B.y - E.y*B.x)) / denom
          } : { x: (D.x + E.x)/2, y: (yTop + B.y)/2 };
          const area = Math.round(w * (B.y - yTop));
          return {
            broken: false, warnings: [],
            metrics: `Obsah(ABCD) = Obsah(EBCF) = ${area} px²  (táhněte A nebo E podél horní rovnoběžky!)`,
            areaLegend: [
              { group: 'A', label: '△EAB ≅ △FDC (shodné trojúhelníky podle I.4)' },
              { group: 'D', label: '△DGE (odečtený společný trojúhelník)' },
              { group: 'C', label: '△GBC (přičtený společný trojúhelník ⇒ ABCD = EBCF)' }
            ],
            points: [
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: -10, dy: -14 },
              { id: 'pt:D', key: 'D', ...D, step: 1, dx: 0, dy: -14 },
              { id: 'pt:E', key: 'E', ...E, draggable: true, step: 1, dx: 0, dy: -14 },
              { id: 'pt:F', key: 'F', ...F, step: 1, dx: 12, dy: -14 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: -14, dy: 18 },
              { id: 'pt:C', key: 'C', ...C, draggable: true, step: 1, dx: 14, dy: 18 },
              { id: 'pt:G', key: 'G', ...G, step: 2, dx: 0, dy: -12 }
            ],
            circles: [],
            segments: [
              { id: 'seg:BC', a: B, b: C, step: 1 },
              { id: 'seg:AF', a: A, b: F, step: 1, cls: 'construction' },
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:DC', a: D, b: C, step: 1 },
              { id: 'seg:EB', a: E, b: B, step: 1 },
              { id: 'seg:FC', a: F, b: C, step: 1 }
            ],
            angles: [
              { id: 'angle:EAB', vertex: A, p1: B, p2: E, r: 28, arcs: 1, step: 2, rays: ['seg:AB', 'seg:AF'] },
              { id: 'angle:FDC', vertex: D, p1: C, p2: F, r: 28, arcs: 1, step: 2, rays: ['seg:DC', 'seg:AF'] }
            ],
            polygons: [
              { id: 'tri:EAB', pts: [E, A, B], edges: ['seg:AB', 'seg:EB'], step: 2, areaGroup: 'A' },
              { id: 'tri:FDC', pts: [F, D, C], edges: ['seg:DC', 'seg:FC'], step: 2, areaGroup: 'A' },
              { id: 'tri:DGE', pts: [D, G, E], edges: [], step: 2, areaGroup: 'D' },
              { id: 'tri:GBC', pts: [G, B, C], edges: ['seg:BC'], step: 2, areaGroup: 'C' },
              { id: 'tri:ABCD', pts: [A, B, C, D], edges: ['seg:AB', 'seg:BC', 'seg:DC'], step: 1 },
              { id: 'tri:EBCF', pts: [E, B, C, F], edges: ['seg:EB', 'seg:BC', 'seg:FC'], step: 1 }
            ]
          };
        }
      },
      'I.36': {
        defaults: { A: { x: 115, y: 120 }, E: { x: 350, y: 120 } },
        build(f) {
          const w = 115, yTop = Math.min(240, f.A.y), yBot = 325;
          const B = { x: 85, y: yBot }, C = { x: 85 + w, y: yBot };
          const F = { x: 315, y: yBot }, G = { x: 315 + w, y: yBot };
          const A = { x: f.A.x, y: yTop }, D = { x: A.x + w, y: yTop };
          const E = { x: f.E.x, y: yTop }, H = { x: E.x + w, y: yTop };
          const area = Math.round(w * (yBot - yTop));
          return {
            broken: false, warnings: [],
            metrics: `Obsah(ABCD) = Obsah(EBCH) = Obsah(EFGH) = ${area} px²`,
            areaLegend: [
              { group: 'A', label: 'ABCD = EFGH (rovnoběžníky na stejně dlouhých základnách BC = FG)' },
              { group: 'B', label: 'EBCH (přemosťující rovnoběžník — sdílí základnu BC s ABCD a EH s EFGH)' }
            ],
            points: [
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: -10, dy: -14 },
              { id: 'pt:D', key: 'D', ...D, step: 1, dx: 0, dy: -14 },
              { id: 'pt:E', key: 'E', ...E, draggable: true, step: 1, dx: 0, dy: -14 },
              { id: 'pt:H', key: 'H', ...H, step: 1, dx: 12, dy: -14 },
              { id: 'pt:B', key: 'B', ...B, step: 1, dx: -14, dy: 18 },
              { id: 'pt:C', key: 'C', ...C, step: 1, dx: 0, dy: 20 },
              { id: 'pt:F', key: 'F', ...F, step: 1, dx: 0, dy: 20 },
              { id: 'pt:G', key: 'G', ...G, step: 1, dx: 14, dy: 18 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AH', a: A, b: H, step: 1, cls: 'construction' },
              { id: 'seg:BG', a: B, b: G, step: 1, cls: 'construction' },
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:DC', a: D, b: C, step: 1 },
              { id: 'seg:BC', a: B, b: C, step: 1 },
              { id: 'seg:EF', a: E, b: F, step: 1 },
              { id: 'seg:HG', a: H, b: G, step: 1 },
              { id: 'seg:FG', a: F, b: G, step: 1 },
              { id: 'seg:BE', a: B, b: E, step: 2, cls: 'construction' },
              { id: 'seg:CH', a: C, b: H, step: 2, cls: 'construction' }
            ],
            angles: [],
            polygons: [
              { id: 'tri:ABCD', pts: [A, B, C, D], edges: ['seg:AB', 'seg:BC', 'seg:DC'], step: 1, areaGroup: 'A' },
              { id: 'tri:EFGH', pts: [E, F, G, H], edges: ['seg:EF', 'seg:FG', 'seg:HG'], step: 1, areaGroup: 'A' },
              { id: 'tri:EBCH', pts: [E, B, C, H], edges: ['seg:BE', 'seg:BC', 'seg:CH'], step: 2, areaGroup: 'B' }
            ]
          };
        }
      },
      'I.37': {
        defaults: { A: { x: 185, y: 120 }, D: { x: 365, y: 120 }, B: { x: 155, y: 325 }, C: { x: 345, y: 325 } },
        build(f) {
          const B = f.B, C = { x: Math.max(B.x + 70, f.C.x), y: B.y };
          const A = { x: f.A.x, y: Math.min(B.y - 70, f.A.y) }, D = { x: f.D.x, y: A.y };
          const E = add(A, sub(B, C));
          const F = add(D, sub(C, B));
          const area1 = Math.round(triArea(A, B, C));
          const area2 = Math.round(triArea(D, B, C));
          return {
            broken: false, warnings: [],
            metrics: `Obsah(△ABC) = ${area1} px²  =  Obsah(△DBC) = ${area2} px²  (poloviny rovnoběžníků EBCA a DBCF)`,
            areaLegend: [
              { group: 'A', label: '△ABC = △DBC (stejný obsah — táhněte A nebo D podél rovnoběžky!)' },
              { group: 'B', label: 'EBCA = DBCF (doplňkové rovnoběžníky o dvojnásobném obsahu)' }
            ],
            points: [
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: 0, dy: -14 },
              { id: 'pt:D', key: 'D', ...D, draggable: true, step: 1, dx: 0, dy: -14 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: -14, dy: 18 },
              { id: 'pt:C', key: 'C', ...C, draggable: true, step: 1, dx: 14, dy: 18 },
              { id: 'pt:E', key: 'E', ...E, step: 2, dx: -14, dy: -10, subtle: true },
              { id: 'pt:F', key: 'F', ...F, step: 2, dx: 14, dy: -10, subtle: true }
            ],
            circles: [],
            segments: [
              { id: 'seg:BC', a: B, b: C, step: 1 },
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:AC', a: A, b: C, step: 1 },
              { id: 'seg:DB', a: D, b: B, step: 1 },
              { id: 'seg:DC', a: D, b: C, step: 1 },
              { id: 'seg:EF', a: E, b: F, step: 1, cls: 'construction' },
              { id: 'seg:BE', a: B, b: E, step: 2, cls: 'construction' },
              { id: 'seg:CF', a: C, b: F, step: 2, cls: 'construction' }
            ],
            angles: [],
            polygons: [
              { id: 'tri:EBCA', pts: [E, B, C, A], edges: ['seg:BE', 'seg:BC'], step: 2, areaGroup: 'B' },
              { id: 'tri:DBCF', pts: [D, B, C, F], edges: ['seg:CF', 'seg:BC'], step: 2, areaGroup: 'B' },
              { id: 'tri:ABC', pts: [A, B, C], edges: ['seg:AB', 'seg:AC', 'seg:BC'], step: 1, areaGroup: 'A' },
              { id: 'tri:DBC', pts: [D, B, C], edges: ['seg:DB', 'seg:DC', 'seg:BC'], step: 1, areaGroup: 'A' }
            ]
          };
        }
      },
      'I.38': {
        defaults: { A: { x: 175, y: 120 }, D: { x: 385, y: 120 } },
        build(f) {
          const w = 115, yTop = Math.min(240, f.A.y), yBot = 325;
          const B = { x: 105, y: yBot }, C = { x: 105 + w, y: yBot };
          const E = { x: 315, y: yBot }, F = { x: 315 + w, y: yBot };
          const A = { x: f.A.x, y: yTop }, D = { x: f.D.x, y: yTop };
          const G = add(A, sub(B, C)), H = add(D, sub(F, E));
          const area = Math.round(triArea(A, B, C));
          return {
            broken: false, warnings: [],
            metrics: `Obsah(△ABC) = Obsah(△DEF) = ${area} px²  (stejně dlouhé základny BC = EF)`,
            areaLegend: [
              { group: 'A', label: '△ABC = △DEF (stejný obsah na stejně dlouhých základnách BC = EF)' },
              { group: 'B', label: 'GBCA = DEFH (doplňkové rovnoběžníky podle I.36)' }
            ],
            points: [
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: 0, dy: -14 },
              { id: 'pt:D', key: 'D', ...D, draggable: true, step: 1, dx: 0, dy: -14 },
              { id: 'pt:B', key: 'B', ...B, step: 1, dx: -14, dy: 18 },
              { id: 'pt:C', key: 'C', ...C, step: 1, dx: 0, dy: 20 },
              { id: 'pt:E', key: 'E', ...E, step: 1, dx: 0, dy: 20 },
              { id: 'pt:F', key: 'F', ...F, step: 1, dx: 14, dy: 18 },
              { id: 'pt:G', key: 'G', ...G, step: 2, dx: -14, dy: -10, subtle: true },
              { id: 'pt:H', key: 'H', ...H, step: 2, dx: 14, dy: -10, subtle: true }
            ],
            circles: [],
            segments: [
              { id: 'seg:GH', a: G, b: H, step: 1, cls: 'construction' },
              { id: 'seg:BF', a: B, b: F, step: 1, cls: 'construction' },
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:AC', a: A, b: C, step: 1 },
              { id: 'seg:BC', a: B, b: C, step: 1 },
              { id: 'seg:DE', a: D, b: E, step: 1 },
              { id: 'seg:DF', a: D, b: F, step: 1 },
              { id: 'seg:EF', a: E, b: F, step: 1 },
              { id: 'seg:BG', a: B, b: G, step: 2, cls: 'construction' },
              { id: 'seg:FH', a: F, b: H, step: 2, cls: 'construction' }
            ],
            angles: [],
            polygons: [
              { id: 'tri:GBCA', pts: [G, B, C, A], edges: ['seg:BG', 'seg:BC'], step: 2, areaGroup: 'B' },
              { id: 'tri:DEFH', pts: [D, E, F, H], edges: ['seg:FH', 'seg:EF'], step: 2, areaGroup: 'B' },
              { id: 'tri:ABC', pts: [A, B, C], edges: ['seg:AB', 'seg:AC', 'seg:BC'], step: 1, areaGroup: 'A' },
              { id: 'tri:DEF', pts: [D, E, F], edges: ['seg:DE', 'seg:DF', 'seg:EF'], step: 1, areaGroup: 'A' }
            ]
          };
        }
      },
      'I.39': {
        defaults: { A: { x: 185, y: 120 }, D: { x: 375, y: 120 } },
        build(f) {
          const B = { x: 135, y: 325 }, C = { x: 385, y: 325 };
          const A = { x: f.A.x, y: Math.min(250, f.A.y) };
          const D = { x: f.D.x, y: A.y };
          const E = { x: D.x - 18, y: A.y + 48 }; // hypothetical non-parallel intersection on BD
          return {
            broken: false, warnings: [],
            areaLegend: [
              { group: 'A', label: '△ABC = △DBC (stejný obsah podle předpokladu ⇒ AD ∥ BC)' },
              { group: 'D', label: '△EBC (hypotetický menší trojúhelník pro důkaz sporem)' }
            ],
            points: [
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: -10, dy: -14 },
              { id: 'pt:D', key: 'D', ...D, draggable: true, step: 1, dx: 10, dy: -14 },
              { id: 'pt:B', key: 'B', ...B, step: 1, dx: -14, dy: 18 },
              { id: 'pt:C', key: 'C', ...C, step: 1, dx: 14, dy: 18 },
              { id: 'pt:E', key: 'E', ...E, step: 2, dx: 14, dy: 0 }
            ],
            circles: [],
            segments: [
              { id: 'seg:BC', a: B, b: C, step: 1 },
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:AC', a: A, b: C, step: 1 },
              { id: 'seg:DB', a: D, b: B, step: 1 },
              { id: 'seg:DC', a: D, b: C, step: 1 },
              { id: 'seg:AD', a: A, b: D, step: 2 },
              { id: 'seg:AE', a: A, b: E, step: 2, cls: 'hypothetical' },
              { id: 'seg:EC', a: E, b: C, step: 2, cls: 'hypothetical' }
            ],
            angles: [],
            polygons: [
              { id: 'tri:ABC', pts: [A, B, C], edges: ['seg:AB', 'seg:AC', 'seg:BC'], step: 1, areaGroup: 'A' },
              { id: 'tri:DBC', pts: [D, B, C], edges: ['seg:DB', 'seg:DC', 'seg:BC'], step: 1, areaGroup: 'A' },
              { id: 'tri:EBC', pts: [E, B, C], edges: ['seg:EC', 'seg:BC'], step: 2, areaGroup: 'D' }
            ]
          };
        }
      },
      'I.40': {
        defaults: { A: { x: 175, y: 120 }, D: { x: 375, y: 120 } },
        build(f) {
          const B = { x: 100, y: 325 }, C = { x: 270, y: 325 }, E = { x: 440, y: 325 };
          const A = { x: f.A.x, y: Math.min(250, f.A.y) }, D = { x: f.D.x, y: A.y };
          const F = { x: D.x - 16, y: A.y + 52 };
          return {
            broken: false, warnings: [],
            areaLegend: [
              { group: 'A', label: '△ABC = △CDE (stejný obsah na BC = CE ⇒ AD ∥ BE)' },
              { group: 'D', label: '△FCE (hypotetický menší trojúhelník pro důkaz sporem)' }
            ],
            points: [
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: -10, dy: -14 },
              { id: 'pt:D', key: 'D', ...D, draggable: true, step: 1, dx: 10, dy: -14 },
              { id: 'pt:B', key: 'B', ...B, step: 1, dx: -14, dy: 18 },
              { id: 'pt:C', key: 'C', ...C, step: 1, dx: 0, dy: 20 },
              { id: 'pt:E', key: 'E', ...E, step: 1, dx: 14, dy: 18 },
              { id: 'pt:F', key: 'F', ...F, step: 2, dx: 14, dy: 0 }
            ],
            circles: [],
            segments: [
              { id: 'seg:BE', a: B, b: E, step: 1 },
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:AC', a: A, b: C, step: 1 },
              { id: 'seg:DC', a: D, b: C, step: 1 },
              { id: 'seg:DE', a: D, b: E, step: 1 },
              { id: 'seg:AD', a: A, b: D, step: 2 },
              { id: 'seg:AF', a: A, b: F, step: 2, cls: 'hypothetical' },
              { id: 'seg:FE', a: F, b: E, step: 2, cls: 'hypothetical' }
            ],
            angles: [],
            polygons: [
              { id: 'tri:ABC', pts: [A, B, C], edges: ['seg:AB', 'seg:AC'], step: 1, areaGroup: 'A' },
              { id: 'tri:CDE', pts: [C, D, E], edges: ['seg:DC', 'seg:DE'], step: 1, areaGroup: 'A' },
              { id: 'tri:FCE', pts: [F, C, E], edges: ['seg:FE'], step: 2, areaGroup: 'D' }
            ]
          };
        }
      },
      'I.41': {
        defaults: { E: { x: 435, y: 120 }, A: { x: 115, y: 120 } },
        build(f) {
          const B = { x: 145, y: 325 }, C = { x: 335, y: 325 };
          const yTop = Math.min(250, f.A.y);
          const A = { x: f.A.x, y: yTop }, D = { x: A.x + (C.x - B.x), y: yTop };
          const E = { x: f.E.x, y: yTop };
          const areaTri = Math.round(triArea(E, B, C));
          return {
            broken: false, warnings: [],
            metrics: `Obsah(ABCD) = ${2 * areaTri} px²  =  2 × Obsah(△EBC) = 2 × ${areaTri} px²`,
            areaLegend: [
              { group: 'A', label: '△ABC = △EBC (polovina rovnoběžníku ABCD podle I.34 a I.37)' },
              { group: 'B', label: '△ACD (druhá shodná polovina rovnoběžníku ABCD ⇒ ABCD = 2·△EBC)' }
            ],
            points: [
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: -10, dy: -14 },
              { id: 'pt:D', key: 'D', ...D, step: 1, dx: 0, dy: -14 },
              { id: 'pt:E', key: 'E', ...E, draggable: true, step: 1, dx: 12, dy: -14 },
              { id: 'pt:B', key: 'B', ...B, step: 1, dx: -14, dy: 18 },
              { id: 'pt:C', key: 'C', ...C, step: 1, dx: 14, dy: 18 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AE', a: A, b: E, step: 1, cls: 'construction' },
              { id: 'seg:BC', a: B, b: C, step: 1 },
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:DC', a: D, b: C, step: 1 },
              { id: 'seg:EB', a: E, b: B, step: 1 },
              { id: 'seg:EC', a: E, b: C, step: 1 },
              { id: 'seg:AC', a: A, b: C, step: 2, cls: 'construction' }
            ],
            angles: [],
            polygons: [
              { id: 'tri:ABC', pts: [A, B, C], edges: ['seg:AB', 'seg:BC', 'seg:AC'], step: 2, areaGroup: 'A' },
              { id: 'tri:EBC', pts: [E, B, C], edges: ['seg:EB', 'seg:EC', 'seg:BC'], step: 1, areaGroup: 'A' },
              { id: 'tri:ACD', pts: [A, C, D], edges: ['seg:AC', 'seg:DC'], step: 2, areaGroup: 'B' }
            ]
          };
        }
      },
      'I.42': {
        defaults: { A: { x: 180, y: 120 }, B: { x: 85, y: 325 }, C: { x: 355, y: 325 } },
        build(f) {
          const A = f.A, B = f.B, C = { x: Math.max(B.x + 120, f.C.x), y: B.y };
          const E = { x: (B.x + C.x) / 2, y: B.y };
          const shiftX = 55;
          const F = { x: E.x + shiftX, y: A.y };
          const G = { x: C.x + shiftX, y: A.y };
          const area = Math.round(triArea(A, B, C));
          return {
            broken: triArea(A, B, C) < 1200, warnings: [],
            metrics: `Obsah(△ABC) = Obsah(FECG) = ${area} px²  (= 2 × Obsah(△AEC))`,
            areaLegend: [
              { group: 'A', label: '△ABE = △AEC (stejné poloviny trojúhelníku ABC)' },
              { group: 'B', label: 'Rovnoběžník FECG (= 2·△AEC = △ABC, v daném úhlu ∠CEF)' }
            ],
            points: [
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: 0, dy: -14 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: -14, dy: 18 },
              { id: 'pt:C', key: 'C', ...C, draggable: true, step: 1, dx: 14, dy: 18 },
              { id: 'pt:E', key: 'E', ...E, step: 2, dx: 0, dy: 20 },
              { id: 'pt:F', key: 'F', ...F, step: 2, dx: 0, dy: -14 },
              { id: 'pt:G', key: 'G', ...G, step: 2, dx: 12, dy: -14 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:AC', a: A, b: C, step: 1 },
              { id: 'seg:BC', a: B, b: C, step: 1 },
              { id: 'seg:AE', a: A, b: E, step: 2, cls: 'construction' },
              { id: 'seg:AG', a: A, b: G, step: 2, cls: 'construction' },
              { id: 'seg:EF', a: E, b: F, step: 2 },
              { id: 'seg:CG', a: C, b: G, step: 2 },
              { id: 'seg:FG', a: F, b: G, step: 2 }
            ],
            angles: [
              { id: 'angle:CEF', vertex: E, p1: C, p2: F, r: 30, arcs: 1, step: 2, rays: ['seg:BC', 'seg:EF'] }
            ],
            polygons: [
              { id: 'tri:ABE', pts: [A, B, E], edges: ['seg:AB', 'seg:AE'], step: 2, areaGroup: 'A' },
              { id: 'tri:AEC', pts: [A, E, C], edges: ['seg:AE', 'seg:AC'], step: 2, areaGroup: 'A' },
              { id: 'tri:FECG', pts: [F, E, C, G], edges: ['seg:EF', 'seg:CG', 'seg:FG'], step: 2, areaGroup: 'B' }
            ]
          };
        }
      },
      'I.43': {
        defaults: { K: { x: 265, y: 215 } },
        build(f) {
          const A = { x: 155, y: 105 }, D = { x: 465, y: 105 };
          const B = { x: 95, y: 335 }, C = { x: 405, y: 335 };
          // Constrain K strictly along diagonal AC!
          const t = Math.max(0.18, Math.min(0.82, ((f.K.x - A.x)*(C.x - A.x) + (f.K.y - A.y)*(C.y - A.y)) / Math.pow(dist(A, C), 2)));
          const K = { x: A.x + t * (C.x - A.x), y: A.y + t * (C.y - A.y) };
          const E = { x: A.x + t * (B.x - A.x), y: K.y };
          const F = { x: D.x + t * (C.x - D.x), y: K.y };
          const H = { x: A.x + t * (D.x - A.x), y: A.y };
          const G = { x: B.x + t * (C.x - B.x), y: B.y };
          const areaComp = Math.round(Math.abs((K.x - E.x) * (B.y - K.y)));
          return {
            broken: false, warnings: [],
            metrics: `Doplňky kolem úhlopříčky AC (táhněte K po úhlopříčce): Obsah(BK) = Obsah(KD) = ${areaComp} px²`,
            areaLegend: [
              { group: 'A', label: 'Doplňky BK = KD (stejný obsah!)' },
              { group: 'B', label: '△AEK = △AHK (shodné poloviny horního rovnoběžníku EH)' },
              { group: 'C', label: '△KFC = △KGC (shodné poloviny dolního rovnoběžníku FG)' }
            ],
            points: [
              { id: 'pt:A', key: 'A', ...A, step: 1, dx: -12, dy: -12 },
              { id: 'pt:D', key: 'D', ...D, step: 1, dx: 12, dy: -12 },
              { id: 'pt:B', key: 'B', ...B, step: 1, dx: -14, dy: 18 },
              { id: 'pt:C', key: 'C', ...C, step: 1, dx: 14, dy: 18 },
              { id: 'pt:K', key: 'K', ...K, draggable: true, step: 1, dx: 14, dy: -10 },
              { id: 'pt:E', key: 'E', ...E, step: 1, dx: -16, dy: 4 },
              { id: 'pt:F', key: 'F', ...F, step: 1, dx: 16, dy: 4 },
              { id: 'pt:H', key: 'H', ...H, step: 1, dx: 0, dy: -14 },
              { id: 'pt:G', key: 'G', ...G, step: 1, dx: 0, dy: 20 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AD', a: A, b: D, step: 1 },
              { id: 'seg:BC', a: B, b: C, step: 1 },
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:DC', a: D, b: C, step: 1 },
              { id: 'seg:AC', a: A, b: C, step: 1 },
              { id: 'seg:EF', a: E, b: F, step: 1, cls: 'construction' },
              { id: 'seg:HG', a: H, b: G, step: 1, cls: 'construction' }
            ],
            angles: [],
            polygons: [
              { id: 'tri:BK', pts: [E, B, G, K], edges: [], step: 1, areaGroup: 'A' },
              { id: 'tri:KD', pts: [H, K, F, D], edges: [], step: 1, areaGroup: 'A' },
              { id: 'tri:AEK', pts: [A, E, K], edges: [], step: 2, areaGroup: 'B' },
              { id: 'tri:AHK', pts: [A, H, K], edges: [], step: 2, areaGroup: 'B' },
              { id: 'tri:KFC', pts: [K, F, C], edges: [], step: 2, areaGroup: 'C' },
              { id: 'tri:KGC', pts: [K, G, C], edges: [], step: 2, areaGroup: 'C' }
            ]
          };
        }
      },
      'I.44': {
        defaults: { B: { x: 255, y: 210 } },
        build(f) {
          // Clean parallelogram HLKF with diagonal HK passing through B -> complements LB = BF!
          const H = { x: 135, y: 95 }, F = { x: 465, y: 95 };
          const L = { x: 95, y: 345 }, K = { x: 425, y: 345 };
          const t = Math.max(0.25, Math.min(0.72, (f.B.x - H.x) / (K.x - H.x)));
          const B = { x: H.x + t*(K.x - H.x), y: H.y + t*(K.y - H.y) };
          const A = { x: H.x + t*(L.x - H.x), y: B.y };
          const E = { x: F.x + t*(K.x - F.x), y: B.y };
          const G = { x: H.x + t*(F.x - H.x), y: H.y };
          const M = { x: L.x + t*(K.x - L.x), y: L.y };
          const areaComp = Math.round(Math.abs((B.x - A.x) * (L.y - B.y)));
          return {
            broken: false, warnings: [],
            metrics: `Přiložení plochy na AB (táhněte B po úhlopříčce HK): Obsah(LB) = Obsah(BF) = ${areaComp} px²`,
            areaLegend: [
              { group: 'A', label: 'LB = BF (= daný trojúhelník C; doplňky kolem úhlopříčky HK podle I.43)' }
            ],
            points: [
              { id: 'pt:H', key: 'H', ...H, step: 2, dx: -12, dy: -12 },
              { id: 'pt:G', key: 'G', ...G, step: 2, dx: 0, dy: -14 },
              { id: 'pt:F', key: 'F', ...F, step: 2, dx: 12, dy: -12 },
              { id: 'pt:A', key: 'A', ...A, step: 1, dx: -16, dy: 4 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: 14, dy: -10 },
              { id: 'pt:E', key: 'E', ...E, step: 2, dx: 16, dy: 4 },
              { id: 'pt:L', key: 'L', ...L, step: 2, dx: -14, dy: 16 },
              { id: 'pt:M', key: 'M', ...M, step: 2, dx: 0, dy: 20 },
              { id: 'pt:K', key: 'K', ...K, step: 2, dx: 14, dy: 16 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:BE', a: B, b: E, step: 2 },
              { id: 'seg:HF', a: H, b: F, step: 2, cls: 'construction' },
              { id: 'seg:LK', a: L, b: K, step: 2, cls: 'construction' },
              { id: 'seg:HL', a: H, b: L, step: 2, cls: 'construction' },
              { id: 'seg:FK', a: F, b: K, step: 2, cls: 'construction' },
              { id: 'seg:GM', a: G, b: M, step: 2, cls: 'construction' },
              { id: 'seg:HK', a: H, b: K, step: 2, cls: 'construction' }
            ],
            angles: [
              { id: 'angle:GBE', vertex: B, p1: E, p2: G, r: 26, arcs: 1, step: 2, rays: ['seg:BE', 'seg:GM'] },
              { id: 'angle:ABM', vertex: B, p1: A, p2: M, r: 26, arcs: 1, step: 2, rays: ['seg:AB', 'seg:GM'] }
            ],
            polygons: [
              { id: 'tri:LB', pts: [A, L, M, B], edges: ['seg:AB'], step: 2, areaGroup: 'A' },
              { id: 'tri:BF', pts: [G, B, E, F], edges: ['seg:BE'], step: 2, areaGroup: 'A' }
            ]
          };
        }
      },
      'I.45': {
        defaults: { A: { x: 85, y: 120 }, C: { x: 215, y: 315 } },
        build(f) {
          // Left: quadrilateral ABCD split by diagonal DB; Right: equal-area parallelogram KFLM = FH + GM
          const A = f.A, B = { x: 210, y: 135 }, C = f.C, D = { x: 95, y: 295 };
          const a1 = triArea(A, B, D), a2 = triArea(D, B, C);
          const h = 155;
          const w1 = Math.max(45, Math.min(130, a1 / h));
          const w2 = Math.max(45, Math.min(130, a2 / h));
          const K = { x: 280, y: 300 }, H = { x: K.x + w1, y: 300 }, M = { x: H.x + w2, y: 300 };
          const skew = 38;
          const F = { x: K.x + skew, y: 300 - h }, G = { x: H.x + skew, y: 300 - h }, L = { x: M.x + skew, y: 300 - h };
          return {
            broken: false, warnings: [],
            metrics: `Obsah(△ABD)=${Math.round(a1)} → FH | Obsah(△DBC)=${Math.round(a2)} → GM | Celkem ABCD = KFLM (${Math.round(a1+a2)} px²)`,
            areaLegend: [
              { group: 'A', label: '△ABD = rovnoběžník FH (podle I.42)' },
              { group: 'B', label: '△DBC = přiložený rovnoběžník GM (podle I.44) ⇒ ABCD = KFLM' }
            ],
            points: [
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: -12, dy: -12 },
              { id: 'pt:B', key: 'B', ...B, step: 1, dx: 12, dy: -10 },
              { id: 'pt:C', key: 'C', ...C, draggable: true, step: 1, dx: 12, dy: 14 },
              { id: 'pt:D', key: 'D', ...D, step: 1, dx: -14, dy: 14 },
              { id: 'pt:K', key: 'K', ...K, step: 2, dx: -10, dy: 18 },
              { id: 'pt:H', key: 'H', ...H, step: 2, dx: 0, dy: 18 },
              { id: 'pt:M', key: 'M', ...M, step: 2, dx: 10, dy: 18 },
              { id: 'pt:F', key: 'F', ...F, step: 2, dx: -10, dy: -12 },
              { id: 'pt:G', key: 'G', ...G, step: 2, dx: 0, dy: -12 },
              { id: 'pt:L', key: 'L', ...L, step: 2, dx: 12, dy: -12 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:BC', a: B, b: C, step: 1 },
              { id: 'seg:CD', a: C, b: D, step: 1 },
              { id: 'seg:DA', a: D, b: A, step: 1 },
              { id: 'seg:DB', a: D, b: B, step: 2, cls: 'construction' },
              { id: 'seg:KF', a: K, b: F, step: 2 },
              { id: 'seg:FL', a: F, b: L, step: 2 },
              { id: 'seg:LM', a: L, b: M, step: 2 },
              { id: 'seg:KM', a: K, b: M, step: 2 },
              { id: 'seg:GH', a: G, b: H, step: 2, cls: 'construction' }
            ],
            angles: [
              { id: 'angle:FKM', vertex: K, p1: M, p2: F, r: 28, arcs: 1, step: 2, aliases: ['angle:HKF'], rays: ['seg:KM', 'seg:KF'] }
            ],
            polygons: [
              { id: 'tri:ABD', pts: [A, B, D], edges: ['seg:AB', 'seg:DA', 'seg:DB'], step: 2, areaGroup: 'A' },
              { id: 'tri:FH', pts: [F, K, H, G], edges: ['seg:KF', 'seg:GH'], step: 2, areaGroup: 'A' },
              { id: 'tri:DBC', pts: [D, B, C], edges: ['seg:DB', 'seg:BC', 'seg:CD'], step: 2, areaGroup: 'B' },
              { id: 'tri:GM', pts: [G, H, M, L], edges: ['seg:GH', 'seg:LM'], step: 2, areaGroup: 'B' }
            ]
          };
        }
      },
      'I.46': {
        defaults: { A: { x: 185, y: 315 }, B: { x: 375, y: 315 } },
        build(f) {
          const A = f.A, B = f.B;
          const v = sub(B, A);
          const len = dist(A, B);
          const broken = len < 20;
          const nUp = { x: v.y, y: -v.x };
          const D = add(A, nUp), E = add(B, nUp);
          const C = add(A, scale(norm(nUp), len + 45));
          return {
            broken, warnings: broken ? ['Úsečka AB má téměř nulovou délku.'] : [],
            metrics: `Čtverec ADEB na úsečce AB: strana = ${Math.round(len)} px, obsah = ${Math.round(len*len)} px²`,
            areaLegend: [
              { group: 'A', label: 'Čtverec ADEB (všechny 4 strany rovny a všechny 4 úhly pravé)' }
            ],
            points: [
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: -14, dy: 18 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: 14, dy: 18 },
              { id: 'pt:D', key: 'D', ...D, step: 2, dx: -16, dy: -8 },
              { id: 'pt:E', key: 'E', ...E, step: 2, dx: 16, dy: -8 },
              { id: 'pt:C', key: 'C', ...C, step: 2, dx: -14, dy: -8, subtle: true }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:AC', a: A, b: C, step: 2, cls: 'construction' },
              { id: 'seg:AD', a: A, b: D, step: 2 },
              { id: 'seg:DE', a: D, b: E, step: 2 },
              { id: 'seg:BE', a: B, b: E, step: 2 }
            ],
            angles: [
              { id: 'angle:BAD', vertex: A, p1: B, p2: D, r: 24, arcs: 1, step: 2, rays: ['seg:AB', 'seg:AD'] },
              { id: 'angle:ADE', vertex: D, p1: A, p2: E, r: 24, arcs: 1, step: 2, rays: ['seg:AD', 'seg:DE'] },
              { id: 'angle:ABE', vertex: B, p1: E, p2: A, r: 24, arcs: 1, step: 2, rays: ['seg:BE', 'seg:AB'] },
              { id: 'angle:BED', vertex: E, p1: D, p2: B, r: 24, arcs: 1, step: 2, rays: ['seg:DE', 'seg:BE'] }
            ],
            polygons: [
              { id: 'tri:ADEB', pts: [A, D, E, B], edges: ['seg:AB', 'seg:AD', 'seg:DE', 'seg:BE'], step: 2, areaGroup: 'A' }
            ]
          };
        }
      },
      'I.47': {
        defaults: { A: { x: 245, y: 155 } },
        build(f) {
          // Pythagoras: A moves along Thales semicircle so ∠BAC = 90° ALWAYS!
          // Equal-area visual proof: Square GB = Rectangle BL (areaGroup 'A'), Square HC = Rectangle CL (areaGroup 'B')!
          const B = { x: 200, y: 225 }, C = { x: 360, y: 225 };
          const M = { x: (B.x + C.x) / 2, y: B.y };
          const R = dist(B, C) / 2;
          let ang = Math.atan2(f.A.y - M.y, f.A.x - M.x);
          if (ang > -0.22) ang = -0.22;
          if (ang < -Math.PI + 0.22) ang = -Math.PI + 0.22;
          const A = { x: M.x + R * Math.cos(ang), y: M.y + R * Math.sin(ang) };

          const vBC = sub(C, B);
          const nDown = { x: -vBC.y, y: vBC.x };
          const D = add(B, nDown), E = add(C, nDown);

          const vBA = sub(A, B);
          const nAB = { x: vBA.y, y: -vBA.x };
          const F = add(B, nAB), G = add(A, nAB);

          const vAC = sub(C, A);
          const nAC = { x: vAC.y, y: -vAC.x };
          const H = add(A, nAC), K = add(C, nAC);

          const L = { x: A.x, y: D.y };
          const P = { x: A.x, y: B.y };

          const c2 = Math.round(Math.pow(dist(B, C) / 16, 2) * 10) / 10;
          const a2 = Math.round(Math.pow(dist(A, B) / 16, 2) * 10) / 10;
          const b2 = Math.round(Math.pow(dist(A, C) / 16, 2) * 10) / 10;

          return {
            broken: false, warnings: [],
            metrics: `Pythagorova věta živě (táhněte A po Thaletově půlkružnici):  BA² (${a2}) + AC² (${b2}) = BC² (${c2})`,
            areaLegend: [
              { group: 'A', label: `Čtverec GB (${a2}) = Obdélník BL (${a2})  [= 2·△ABD = 2·△FBC]` },
              { group: 'B', label: `Čtverec HC (${b2}) = Obdélník CL (${b2})  [= 2·△ACE = 2·△KBC]` }
            ],
            points: [
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 0, dx: 0, dy: -14 },
              { id: 'pt:B', key: 'B', ...B, step: 0, dx: -15, dy: 8 },
              { id: 'pt:C', key: 'C', ...C, step: 0, dx: 15, dy: 8 },
              { id: 'pt:D', key: 'D', ...D, step: 2, dx: -14, dy: 16 },
              { id: 'pt:E', key: 'E', ...E, step: 2, dx: 14, dy: 16 },
              { id: 'pt:F', key: 'F', ...F, step: 2, dx: -14, dy: 0 },
              { id: 'pt:G', key: 'G', ...G, step: 2, dx: -10, dy: -10 },
              { id: 'pt:H', key: 'H', ...H, step: 2, dx: 10, dy: -10 },
              { id: 'pt:K', key: 'K', ...K, step: 2, dx: 14, dy: 0 },
              { id: 'pt:L', key: 'L', ...L, step: 3, dx: 0, dy: 18 }
            ],
            circles: [],
            segments: [
              { id: 'seg:BC', a: B, b: C, step: 0 },
              { id: 'seg:BA', a: B, b: A, step: 0 },
              { id: 'seg:AC', a: A, b: C, step: 0 },
              { id: 'seg:BD', a: B, b: D, step: 2 },
              { id: 'seg:DE', a: D, b: E, step: 2 },
              { id: 'seg:CE', a: C, b: E, step: 2 },
              { id: 'seg:BF', a: B, b: F, step: 2 },
              { id: 'seg:FG', a: F, b: G, step: 2 },
              { id: 'seg:GA', a: G, b: A, step: 2 },
              { id: 'seg:AH', a: A, b: H, step: 2 },
              { id: 'seg:HK', a: H, b: K, step: 2 },
              { id: 'seg:KC', a: K, b: C, step: 2 },
              { id: 'seg:AL', a: A, b: L, step: 3, cls: 'construction' },
              { id: 'seg:AD', a: A, b: D, step: 4, cls: 'construction' },
              { id: 'seg:FC', a: F, b: C, step: 4, cls: 'construction' },
              { id: 'seg:GC', a: G, b: C, step: 5, untilStep: 8, cls: 'construction' },
              { id: 'seg:AE', a: A, b: E, step: 9, cls: 'construction' },
              { id: 'seg:BK', a: B, b: K, step: 9, cls: 'construction' }
            ],
            angles: [
              { id: 'angle:BAC', vertex: A, p1: B, p2: C, r: 22, arcs: 1, step: 1, rays: ['seg:BA', 'seg:AC'] },
              { id: 'angle:BAG', vertex: A, p1: G, p2: B, r: 20, arcs: 1, step: 5, untilStep: 6, rays: ['seg:GA', 'seg:BA'] },
              { id: 'angle:DBC', vertex: B, p1: D, p2: C, r: 22, arcs: 1, step: 6, untilStep: 7, rays: ['seg:BD', 'seg:BC'] },
              { id: 'angle:FBA', vertex: B, p1: A, p2: F, r: 20, arcs: 1, step: 6, untilStep: 7, rays: ['seg:BA', 'seg:BF'] },
              { id: 'angle:ABC', vertex: B, p1: C, p2: A, r: 16, arcs: 3, step: 6, untilStep: 7, rays: ['seg:BC', 'seg:BA'] },
              { id: 'angle:DBA', vertex: B, p1: D, p2: A, r: 30, arcs: 2, step: 6, untilStep: 7, aliases: ['angle:ABD'], rays: ['seg:BD', 'seg:BA'] },
              { id: 'angle:FBC', vertex: B, p1: C, p2: F, r: 26, arcs: 2, step: 6, untilStep: 7, rays: ['seg:BC', 'seg:BF'] }
            ],
            polygons: [
              { id: 'tri:BDEC', pts: [B, D, E, C], edges: ['seg:BC', 'seg:BD', 'seg:DE', 'seg:CE'], step: 2 },
              { id: 'tri:GB', pts: [A, B, F, G], edges: ['seg:BA', 'seg:BF', 'seg:FG', 'seg:GA'], step: 2, areaGroup: 'A', areaStep: 8 },
              { id: 'tri:BL', pts: [B, D, L, P], edges: ['seg:BD', 'seg:AL'], step: 3, areaGroup: 'A', areaStep: 8 },
              { id: 'tri:HC', pts: [A, C, K, H], edges: ['seg:AC', 'seg:KC', 'seg:HK', 'seg:AH'], step: 2, areaGroup: 'B', areaStep: 9 },
              { id: 'tri:CL', pts: [P, L, E, C], edges: ['seg:CE', 'seg:AL'], step: 3, areaGroup: 'B', areaStep: 9 },
              { id: 'tri:ABC', pts: [A, B, C], edges: ['seg:BA', 'seg:AC', 'seg:BC'], step: 0 },
              { id: 'tri:ABD', pts: [A, B, D], edges: ['seg:BA', 'seg:BD', 'seg:AD'], step: 7, untilStep: 8, areaGroup: 'C' },
              { id: 'tri:FBC', pts: [F, B, C], edges: ['seg:BF', 'seg:BC', 'seg:FC'], step: 7, untilStep: 8, areaGroup: 'C' }
            ]
          };
        }
      },
      'I.48': {
        defaults: { B: { x: 425, y: 315 } },
        build(f) {
          const Av = { x: 280, y: 315 }, Cv = { x: 280, y: 110 };
          const Bv = { x: Math.max(Av.x + 65, Math.min(490, f.B.x)), y: Av.y };
          const Dv = { x: Av.x - (Bv.x - Av.x), y: Av.y };
          return {
            broken: false, warnings: [],
            metrics: `DA = BA a ∠DAC = 90° ⇒ DC² = DA² + AC² = BA² + AC² = BC² ⇒ DC = BC ⇒ ∠BAC = 90°`,
            areaLegend: [
              { group: 'A', label: '△BAC ≅ △DAC (shodné podle sss ⇒ ∠BAC = ∠DAC = 90°)' }
            ],
            points: [
              { id: 'pt:A', key: 'A', ...Av, step: 1, dx: 0, dy: 20 },
              { id: 'pt:C', key: 'C', ...Cv, step: 1, dx: 0, dy: -14 },
              { id: 'pt:B', key: 'B', ...Bv, draggable: true, step: 1, dx: 14, dy: 18 },
              { id: 'pt:D', key: 'D', ...Dv, step: 2, dx: -14, dy: 18 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AC', a: Av, b: Cv, step: 1 },
              { id: 'seg:BA', a: Bv, b: Av, step: 1 },
              { id: 'seg:BC', a: Bv, b: Cv, step: 1 },
              { id: 'seg:AD', a: Av, b: Dv, step: 2, cls: 'construction' },
              { id: 'seg:DC', a: Dv, b: Cv, step: 2, cls: 'construction' }
            ],
            angles: [
              { id: 'angle:BAC', vertex: Av, p1: Bv, p2: Cv, r: 28, arcs: 1, step: 1, rays: ['seg:BA', 'seg:AC'] },
              { id: 'angle:DAC', vertex: Av, p1: Cv, p2: Dv, r: 28, arcs: 1, step: 2, rays: ['seg:AC', 'seg:AD'] }
            ],
            polygons: [
              { id: 'tri:ABC', pts: [Av, Bv, Cv], edges: ['seg:BA', 'seg:AC', 'seg:BC'], step: 1, areaGroup: 'A' },
              { id: 'tri:DAC', pts: [Dv, Av, Cv], edges: ['seg:AD', 'seg:AC', 'seg:DC'], step: 2, areaGroup: 'A' }
            ]
          };
        }
      },
'II.1': {
        defaults: { B: { x: 140, y: 120 }, C: { x: 470, y: 120 }, D: { x: 245, y: 120 }, E: { x: 360, y: 120 }, A2: { x: 140, y: 270 } },
        build(f) {
          const B = { x: 140, y: 120 }, C = { x: Math.max(330, Math.min(500, f.C.x)), y: 120 };
          const h = Math.max(55, Math.min(220, f.A2.y - B.y));
          const xD = Math.max(B.x + 40, Math.min(C.x - 90, f.D.x));
          const xE = Math.max(xD + 40, Math.min(C.x - 40, f.E.x));
          const D = { x: xD, y: B.y }, E = { x: xE, y: B.y };
          const G = { x: B.x, y: B.y + h }, F = { x: B.x, y: B.y + h + 38 };
          const K = { x: D.x, y: B.y + h }, L = { x: E.x, y: B.y + h }, H = { x: C.x, y: B.y + h };
          // Separate reference segment A on the left
          const A1 = { x: 58, y: B.y }, A2 = { x: 58, y: B.y + h };
          const bc = C.x - B.x, bd = D.x - B.x, de = E.x - D.x, ec = C.x - E.x;
          return {
            broken: false, warnings: [],
            metrics: `a·(b+c+d) = ${(h*bc/100).toFixed(0)} = ${(h*bd/100).toFixed(0)} (BK) + ${(h*de/100).toFixed(0)} (DL) + ${(h*ec/100).toFixed(0)} (EH)`,
            areaLegend: [
              { group: 'A', label: 'BK = A · BD' },
              { group: 'B', label: 'DL = A · DE' },
              { group: 'C', label: 'EH = A · EC' }
            ],
            points: [
              { id: 'pt:A', key: 'A', x: 58, y: (A1.y + A2.y) / 2, step: 1, dx: -16, dy: 4 },
              { id: 'pt:B', key: 'B', ...B, step: 1, dx: -12, dy: -12 },
              { id: 'pt:C', key: 'C', ...C, draggable: true, step: 1, dx: 12, dy: -12 },
              { id: 'pt:D', key: 'D', ...D, draggable: true, step: 1, dx: 0, dy: -14 },
              { id: 'pt:E', key: 'E', ...E, draggable: true, step: 1, dx: 0, dy: -14 },
              { id: 'pt:G', key: 'A2', label: 'G', ...G, draggable: true, step: 2, dx: -14, dy: 14 },
              { id: 'pt:F', key: 'F', ...F, step: 2, dx: -14, dy: 6 },
              { id: 'pt:K', key: 'K', ...K, step: 2, dx: 0, dy: 18 },
              { id: 'pt:L', key: 'L', ...L, step: 2, dx: 0, dy: 18 },
              { id: 'pt:H', key: 'H', ...H, step: 2, dx: 12, dy: 16 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: A1, b: A2, step: 1 },
              { id: 'seg:BC', a: B, b: C, step: 1 },
              { id: 'seg:BD', a: B, b: D, step: 1 },
              { id: 'seg:DE', a: D, b: E, step: 1 },
              { id: 'seg:EC', a: E, b: C, step: 1 },
              { id: 'seg:BF', a: B, b: F, step: 2, cls: 'construction' },
              { id: 'seg:BG', a: B, b: G, step: 2 },
              { id: 'seg:GH', a: G, b: H, step: 2 },
              { id: 'seg:DK', a: D, b: K, step: 2 },
              { id: 'seg:EL', a: E, b: L, step: 2 },
              { id: 'seg:CH', a: C, b: H, step: 2 }
            ],
            angles: [],
            polygons: [
              { id: 'tri:BH', pts: [B, C, H, G], step: 2 },
              { id: 'tri:BK', pts: [B, D, K, G], step: 2, areaGroup: 'A' },
              { id: 'tri:DL', pts: [D, E, L, K], step: 2, areaGroup: 'B' },
              { id: 'tri:EH', pts: [E, C, H, L], step: 2, areaGroup: 'C' }
            ]
          };
        }
      },

      'II.2': {
        defaults: { A: { x: 145, y: 90 }, B: { x: 405, y: 90 }, C: { x: 250, y: 90 } },
        build(f) {
          const A = { x: 145, y: 90 }, B = { x: Math.max(300, Math.min(440, f.B.x)), y: 90 };
          const s = B.x - A.x;
          const xC = Math.max(A.x + 35, Math.min(B.x - 35, f.C.x));
          const C = { x: xC, y: A.y };
          const D = { x: A.x, y: A.y + s }, E = { x: B.x, y: B.y + s }, F = { x: C.x, y: A.y + s };
          const ac = C.x - A.x, bc = B.x - C.x;
          return {
            broken: false, warnings: [],
            metrics: `AB² = ${(s*s/100).toFixed(0)} = AB·AC (${(s*ac/100).toFixed(0)}) + AB·BC (${(s*bc/100).toFixed(0)})`,
            areaLegend: [
              { group: 'A', label: 'AF = BA · AC' },
              { group: 'B', label: 'CE = AB · BC' }
            ],
            points: [
              { id: 'pt:A', key: 'A', ...A, step: 1, dx: -14, dy: -12 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: 12, dy: -12 },
              { id: 'pt:C', key: 'C', ...C, draggable: true, step: 1, dx: 0, dy: -14 },
              { id: 'pt:D', key: 'D', ...D, step: 2, dx: -14, dy: 16 },
              { id: 'pt:E', key: 'E', ...E, step: 2, dx: 12, dy: 16 },
              { id: 'pt:F', key: 'F', ...F, step: 2, dx: 0, dy: 18 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:AC', a: A, b: C, step: 1 },
              { id: 'seg:BC', a: C, b: B, step: 1 },
              { id: 'seg:AD', a: A, b: D, step: 2 },
              { id: 'seg:BE', a: B, b: E, step: 2 },
              { id: 'seg:DE', a: D, b: E, step: 2 },
              { id: 'seg:CF', a: C, b: F, step: 2 }
            ],
            angles: [],
            polygons: [
              { id: 'tri:ADEB', pts: [A, B, E, D], step: 2 },
              { id: 'tri:AE', pts: [A, B, E, D], step: 2 },
              { id: 'tri:AF', pts: [A, C, F, D], step: 2, areaGroup: 'A' },
              { id: 'tri:CE', pts: [C, B, E, F], step: 2, areaGroup: 'B' }
            ]
          };
        }
      },

      'II.3': {
        defaults: { A: { x: 105, y: 125 }, B: { x: 455, y: 125 }, C: { x: 295, y: 125 } },
        build(f) {
          const A = { x: 105, y: 125 }, B = { x: Math.max(330, Math.min(485, f.B.x)), y: 125 };
          const xC = Math.max(A.x + 60, Math.min(B.x - 60, f.C.x));
          const C = { x: xC, y: A.y };
          const cb = B.x - C.x, ac = C.x - A.x, ab = B.x - A.x;
          const D = { x: C.x, y: C.y + cb }, E = { x: B.x, y: B.y + cb }, F = { x: A.x, y: A.y + cb };
          return {
            broken: false, warnings: [],
            metrics: `AB·BC = ${(ab*cb/100).toFixed(0)} = AC·CB (${(ac*cb/100).toFixed(0)}, AD) + BC² (${(cb*cb/100).toFixed(0)}, CDEB)`,
            areaLegend: [
              { group: 'A', label: 'AD = AC · CB' },
              { group: 'B', label: 'CDEB (CE/DB) = CB²' }
            ],
            points: [
              { id: 'pt:A', key: 'A', ...A, step: 1, dx: -14, dy: -12 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: 12, dy: -12 },
              { id: 'pt:C', key: 'C', ...C, draggable: true, step: 1, dx: 0, dy: -14 },
              { id: 'pt:D', key: 'D', ...D, step: 2, dx: 0, dy: 18 },
              { id: 'pt:E', key: 'E', ...E, step: 2, dx: 12, dy: 16 },
              { id: 'pt:F', key: 'F', ...F, step: 2, dx: -14, dy: 16 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:AC', a: A, b: C, step: 1 },
              { id: 'seg:CB', a: C, b: B, step: 1 },
              { id: 'seg:CD', a: C, b: D, step: 2 },
              { id: 'seg:BE', a: B, b: E, step: 2 },
              { id: 'seg:ED', a: E, b: D, step: 2 },
              { id: 'seg:DF', a: D, b: F, step: 2 },
              { id: 'seg:AF', a: A, b: F, step: 2 }
            ],
            angles: [],
            polygons: [
              { id: 'tri:AE', pts: [A, B, E, F], step: 2 },
              { id: 'tri:AD', pts: [A, C, D, F], step: 2, areaGroup: 'A' },
              { id: 'tri:CDEB', pts: [C, B, E, D], step: 2, areaGroup: 'B' },
              { id: 'tri:CE', pts: [C, B, E, D], step: 2, areaGroup: 'B' },
              { id: 'tri:DB', pts: [C, B, E, D], step: 2, areaGroup: 'B' }
            ]
          };
        }
      },

      'II.4': {
        defaults: { A: { x: 145, y: 75 }, B: { x: 415, y: 75 }, C: { x: 315, y: 75 } },
        build(f) {
          const A = { x: 145, y: 75 }, B = { x: Math.max(320, Math.min(445, f.B.x)), y: 75 };
          const s = B.x - A.x;
          const xC = Math.max(A.x + 50, Math.min(B.x - 50, f.C.x));
          const C = { x: xC, y: A.y };
          const a = C.x - A.x, b = B.x - C.x;
          const D = { x: A.x, y: A.y + s }, E = { x: B.x, y: B.y + s };
          const F = { x: C.x, y: D.y };
          // Diagonal BD: from B(B.x, A.y) to D(A.x, A.y + s) -> at x = C.x, y = A.y + (B.x - C.x) = A.y + b
          const G = { x: C.x, y: A.y + b };
          const H = { x: A.x, y: G.y }, K = { x: B.x, y: G.y };
          return {
            broken: false, warnings: [],
            metrics: `(a+b)² = ${(s*s/100).toFixed(0)} = a² (${(a*a/100).toFixed(0)}, HF) + b² (${(b*b/100).toFixed(0)}, CK) + 2ab (2×${(a*b/100).toFixed(0)}, AG+GE)`,
            areaLegend: [
              { group: 'A', label: 'HF = AC² (a²)' },
              { group: 'B', label: 'CGKB / CK = CB² (b²)' },
              { group: 'C', label: 'AG = GE = AC·CB (2ab)' }
            ],
            points: [
              { id: 'pt:A', key: 'A', ...A, step: 0, dx: -14, dy: -12 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 0, dx: 12, dy: -12 },
              { id: 'pt:C', key: 'C', ...C, draggable: true, step: 1, dx: 0, dy: -14 },
              { id: 'pt:D', key: 'D', ...D, step: 2, dx: -14, dy: 16 },
              { id: 'pt:E', key: 'E', ...E, step: 2, dx: 12, dy: 16 },
              { id: 'pt:F', key: 'F', ...F, step: 3, dx: 0, dy: 18 },
              { id: 'pt:G', key: 'G', ...G, step: 3, dx: 12, dy: -10 },
              { id: 'pt:H', key: 'H', ...H, step: 3, dx: -16, dy: 4 },
              { id: 'pt:K', key: 'K', ...K, step: 3, dx: 14, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 0 },
              { id: 'seg:AC', a: A, b: C, step: 1 },
              { id: 'seg:CB', a: C, b: B, step: 1 },
              { id: 'seg:AD', a: A, b: D, step: 2 },
              { id: 'seg:BE', a: B, b: E, step: 2 },
              { id: 'seg:DE', a: D, b: E, step: 2 },
              { id: 'seg:BD', a: B, b: D, step: 2, cls: 'construction' },
              { id: 'seg:CF', a: C, b: F, step: 3 },
              { id: 'seg:HK', a: H, b: K, step: 3 },
              { id: 'seg:CG', a: C, b: G, step: 3 },
              { id: 'seg:GK', a: G, b: K, step: 3 },
              { id: 'seg:BK', a: B, b: K, step: 3 },
              { id: 'seg:HG', a: H, b: G, step: 3 }
            ],
            angles: [
              { id: 'angle:CGB', vertex: G, p1: C, p2: B, r: 22, arcs: 1, step: 4, untilStep: 4, rays: ['seg:CF', 'seg:BD'] },
              { id: 'angle:ADB', vertex: D, p1: A, p2: B, r: 26, arcs: 1, step: 4, untilStep: 4, rays: ['seg:AD', 'seg:BD'] },
              { id: 'angle:ABD', vertex: B, p1: A, p2: D, r: 26, arcs: 1, step: 4, untilStep: 4, rays: ['seg:AB', 'seg:BD'], aliases: ['GBC'] },
              { id: 'angle:KBC', vertex: B, p1: K, p2: C, r: 18, arcs: 1, step: 4, untilStep: 4, rays: ['seg:BE', 'seg:AB'] },
              { id: 'angle:GCB', vertex: C, p1: G, p2: B, r: 18, arcs: 1, step: 4, untilStep: 4, rays: ['seg:CF', 'seg:AB'], aliases: ['BCG'] },
              { id: 'angle:CGK', vertex: G, p1: C, p2: K, r: 16, arcs: 1, step: 4, untilStep: 4, rays: ['seg:CF', 'seg:HK'] },
              { id: 'angle:GKB', vertex: K, p1: G, p2: B, r: 16, arcs: 1, step: 4, untilStep: 4, rays: ['seg:HK', 'seg:BE'] }
            ],
            polygons: [
              { id: 'tri:ADEB', pts: [A, B, E, D], step: 2 },
              { id: 'tri:HF', pts: [H, G, F, D], step: 3, areaGroup: 'A', areaStep: 4 },
              { id: 'tri:CGKB', pts: [C, B, K, G], step: 3, areaGroup: 'B', areaStep: 4 },
              { id: 'tri:CK', pts: [C, B, K, G], step: 3, areaGroup: 'B', areaStep: 4 },
              { id: 'tri:KC', pts: [C, B, K, G], step: 3, areaGroup: 'B', areaStep: 4 },
              { id: 'tri:AG', pts: [A, C, G, H], step: 3, areaGroup: 'C', areaStep: 5 },
              { id: 'tri:GE', pts: [G, K, E, F], step: 3, areaGroup: 'C', areaStep: 5 }
            ]
          };
        }
      },

      'II.5': {
        defaults: { A: { x: 95, y: 100 }, B: { x: 465, y: 100 }, D: { x: 365, y: 100 } },
        build(f) {
          const A = { x: 95, y: 100 }, B = { x: 465, y: 100 };
          const C = { x: (A.x + B.x) / 2, y: A.y };
          const half = B.x - C.x;
          const xD = Math.max(C.x + 25, Math.min(B.x - 30, f.D.x));
          const D = { x: xD, y: A.y };
          const db = B.x - D.x, cd = D.x - C.x, ad = D.x - A.x;
          const E = { x: C.x, y: C.y + half }, F = { x: B.x, y: B.y + half };
          // Diagonal BE from B(B.x, A.y) to E(C.x, A.y + half) -> at x = D.x, y = A.y + (B.x - D.x) = A.y + db
          const H = { x: D.x, y: A.y + db };
          const G = { x: D.x, y: E.y };
          const K = { x: A.x, y: H.y }, L = { x: C.x, y: H.y }, M = { x: B.x, y: H.y };
          const warnings = [];
          if (cd < 32) warnings.push('Bod D se blíží středu C — čtverec LG (CD²) se zmenšuje k nule.');
          return {
            broken: false, warnings,
            metrics: `AD·DB + CD² = ${(ad*db/100).toFixed(0)} + ${(cd*cd/100).toFixed(0)} = ${((ad*db+cd*cd)/100).toFixed(0)} = CB² (${(half*half/100).toFixed(0)})`,
            areaLegend: [
              { group: 'A', label: 'AL = CM = DF (přesun plochy)' },
              { group: 'B', label: 'CH = HF (doplňky I.43)' },
              { group: 'C', label: 'LG = CD² (vnitřní čtverec)' },
              { group: 'D', label: 'Gnómon NOP = AH = AD·DB' }
            ],
            points: [
              { id: 'pt:A', key: 'A', ...A, step: 0, dx: -14, dy: -12 },
              { id: 'pt:B', key: 'B', ...B, step: 0, dx: 12, dy: -12 },
              { id: 'pt:C', key: 'C', ...C, step: 1, dx: 0, dy: -14 },
              { id: 'pt:D', key: 'D', ...D, draggable: true, step: 1, dx: 0, dy: -14 },
              { id: 'pt:E', key: 'E', ...E, step: 2, dx: -12, dy: 16 },
              { id: 'pt:F', key: 'F', ...F, step: 2, dx: 12, dy: 16 },
              { id: 'pt:G', key: 'G', ...G, step: 3, dx: 0, dy: 18 },
              { id: 'pt:H', key: 'H', ...H, step: 3, dx: 10, dy: -8 },
              { id: 'pt:K', key: 'K', ...K, step: 3, dx: -14, dy: 14 },
              { id: 'pt:L', key: 'L', ...L, step: 3, dx: -12, dy: 14 },
              { id: 'pt:M', key: 'M', ...M, step: 3, dx: 14, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 0 },
              { id: 'seg:AC', a: A, b: C, step: 1 },
              { id: 'seg:CB', a: C, b: B, step: 1 },
              { id: 'seg:AD', a: A, b: D, step: 1 },
              { id: 'seg:DB', a: D, b: B, step: 1 },
              { id: 'seg:CD', a: C, b: D, step: 1 },
              { id: 'seg:CE', a: C, b: E, step: 2 },
              { id: 'seg:BF', a: B, b: F, step: 2 },
              { id: 'seg:EF', a: E, b: F, step: 2 },
              { id: 'seg:BE', a: B, b: E, step: 2, cls: 'construction' },
              { id: 'seg:DG', a: D, b: G, step: 3 },
              { id: 'seg:KM', a: K, b: M, step: 3 },
              { id: 'seg:AK', a: A, b: K, step: 3 },
              { id: 'seg:DH', a: D, b: H, step: 3 }
            ],
            angles: [],
            polygons: [
              { id: 'tri:CEFB', pts: [C, B, F, E], step: 2 },
              { id: 'tri:AL', pts: [A, C, L, K], step: 3, areaGroup: 'A', areaStep: 4 },
              { id: 'tri:DF', pts: [D, B, F, G], step: 3, areaGroup: 'A', areaStep: 4 },
              { id: 'tri:CM', pts: [C, B, M, L], step: 3 },
              { id: 'tri:DM', pts: [D, B, M, H], step: 3 },
              { id: 'tri:CH', pts: [C, D, H, L], step: 3, areaGroup: 'B', areaStep: 4 },
              { id: 'tri:HF', pts: [H, M, F, G], step: 3, areaGroup: 'B', areaStep: 4 },
              { id: 'tri:LG', pts: [L, H, G, E], step: 3, areaGroup: 'C', areaStep: 5 },
              { id: 'tri:AH', pts: [A, D, H, K], step: 3 },
              { id: 'tri:NOP', pts: [C, B, F, G, H, L], step: 5, areaGroup: 'D', areaStep: 5 }
            ]
          };
        }
      },

      'II.6': {
        defaults: { A: { x: 95, y: 100 }, B: { x: 335, y: 100 }, D: { x: 455, y: 100 } },
        build(f) {
          const A = { x: 95, y: 100 }, B = { x: 335, y: 100 };
          const C = { x: (A.x + B.x) / 2, y: A.y };
          const xD = Math.max(B.x + 40, Math.min(485, f.D.x));
          const D = { x: xD, y: A.y };
          const cd = D.x - C.x, cb = B.x - C.x, db = D.x - B.x, ad = D.x - A.x;
          const E = { x: C.x, y: C.y + cd }, F = { x: D.x, y: D.y + cd };
          // Diagonal DE from D(D.x, A.y) to E(C.x, A.y + cd) -> at x = B.x, y = A.y + (D.x - B.x) = A.y + db
          const H = { x: B.x, y: A.y + db };
          const G = { x: B.x, y: E.y };
          const K = { x: A.x, y: H.y }, L = { x: C.x, y: H.y }, M = { x: D.x, y: H.y };
          return {
            broken: false, warnings: [],
            metrics: `AD·DB + CB² = ${(ad*db/100).toFixed(0)} + ${(cb*cb/100).toFixed(0)} = ${((ad*db+cb*cb)/100).toFixed(0)} = CD² (${(cd*cd/100).toFixed(0)})`,
            areaLegend: [
              { group: 'A', label: 'AL = CH = HF (rovné obdélníky)' },
              { group: 'C', label: 'LG = CB² (vnitřní čtverec)' },
              { group: 'D', label: 'Gnómon NOP = AM = AD·DB' }
            ],
            points: [
              { id: 'pt:A', key: 'A', ...A, step: 1, dx: -14, dy: -12 },
              { id: 'pt:C', key: 'C', ...C, step: 1, dx: 0, dy: -14 },
              { id: 'pt:B', key: 'B', ...B, step: 1, dx: 0, dy: -14 },
              { id: 'pt:D', key: 'D', ...D, draggable: true, step: 1, dx: 12, dy: -12 },
              { id: 'pt:E', key: 'E', ...E, step: 2, dx: -12, dy: 16 },
              { id: 'pt:F', key: 'F', ...F, step: 2, dx: 12, dy: 16 },
              { id: 'pt:G', key: 'G', ...G, step: 2, dx: 0, dy: 18 },
              { id: 'pt:H', key: 'H', ...H, step: 2, dx: 10, dy: -8 },
              { id: 'pt:K', key: 'K', ...K, step: 2, dx: -14, dy: 14 },
              { id: 'pt:L', key: 'L', ...L, step: 2, dx: -12, dy: 14 },
              { id: 'pt:M', key: 'M', ...M, step: 2, dx: 14, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:AC', a: A, b: C, step: 1 },
              { id: 'seg:CB', a: C, b: B, step: 1 },
              { id: 'seg:BD', a: B, b: D, step: 1 },
              { id: 'seg:AD', a: A, b: D, step: 1 },
              { id: 'seg:CD', a: C, b: D, step: 1 },
              { id: 'seg:CE', a: C, b: E, step: 2 },
              { id: 'seg:DF', a: D, b: F, step: 2 },
              { id: 'seg:EF', a: E, b: F, step: 2 },
              { id: 'seg:DE', a: D, b: E, step: 2, cls: 'construction' },
              { id: 'seg:BG', a: B, b: G, step: 2 },
              { id: 'seg:KM', a: K, b: M, step: 2 },
              { id: 'seg:AK', a: A, b: K, step: 2 },
              { id: 'seg:DM', a: D, b: M, step: 2 }
            ],
            angles: [],
            polygons: [
              { id: 'tri:CEFD', pts: [C, D, F, E], step: 2 },
              { id: 'tri:AL', pts: [A, C, L, K], step: 2, areaGroup: 'A' },
              { id: 'tri:CH', pts: [C, B, H, L], step: 2, areaGroup: 'A' },
              { id: 'tri:HF', pts: [H, M, F, G], step: 2, areaGroup: 'A' },
              { id: 'tri:CM', pts: [C, D, M, L], step: 2 },
              { id: 'tri:AM', pts: [A, D, M, K], step: 2 },
              { id: 'tri:LG', pts: [L, H, G, E], step: 2, areaGroup: 'C' },
              { id: 'tri:NOP', pts: [C, D, F, G, H, L], step: 2, areaGroup: 'D' }
            ]
          };
        }
      },

      'II.7': {
        defaults: { A: { x: 145, y: 75 }, B: { x: 415, y: 75 }, C: { x: 305, y: 75 } },
        build(f) {
          const A = { x: 145, y: 75 }, B = { x: Math.max(320, Math.min(445, f.B.x)), y: 75 };
          const s = B.x - A.x;
          const xC = Math.max(A.x + 50, Math.min(B.x - 50, f.C.x));
          const C = { x: xC, y: A.y };
          const ac = C.x - A.x, bc = B.x - C.x;
          const D = { x: A.x, y: A.y + s }, E = { x: B.x, y: B.y + s };
          const H = { x: C.x, y: D.y };
          const G = { x: C.x, y: A.y + bc };
          const P = { x: A.x, y: G.y }, F = { x: B.x, y: G.y };
          return {
            broken: false, warnings: [],
            metrics: `AB² + BC² = ${((s*s+bc*bc)/100).toFixed(0)} = 2·AB·BC (${(2*s*bc/100).toFixed(0)}) + AC² (${(ac*ac/100).toFixed(0)}, DG)`,
            areaLegend: [
              { group: 'A', label: 'AG = GE (doplňky)' },
              { group: 'B', label: 'CF (BG) = BC² (překryv 2×)' },
              { group: 'C', label: 'DG (GD) = AC²' },
              { group: 'D', label: 'Gnómon KLM' }
            ],
            points: [
              { id: 'pt:A', key: 'A', ...A, step: 1, dx: -14, dy: -12 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: 12, dy: -12 },
              { id: 'pt:C', key: 'C', ...C, draggable: true, step: 1, dx: 0, dy: -14 },
              { id: 'pt:D', key: 'D', ...D, step: 2, dx: -14, dy: 16 },
              { id: 'pt:E', key: 'E', ...E, step: 2, dx: 12, dy: 16 },
              { id: 'pt:F', key: 'F', ...F, step: 2, dx: 14, dy: 4 },
              { id: 'pt:G', key: 'G', ...G, step: 2, dx: 10, dy: -10 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:AC', a: A, b: C, step: 1 },
              { id: 'seg:BC', a: C, b: B, step: 1 },
              { id: 'seg:AD', a: A, b: D, step: 2 },
              { id: 'seg:BE', a: B, b: E, step: 2 },
              { id: 'seg:DE', a: D, b: E, step: 2 },
              { id: 'seg:BD', a: B, b: D, step: 2, cls: 'construction' },
              { id: 'seg:CH', a: C, b: H, step: 2 },
              { id: 'seg:PF', a: P, b: F, step: 2 },
              { id: 'seg:BF', a: B, b: F, step: 2 }
            ],
            angles: [],
            polygons: [
              { id: 'tri:ADEB', pts: [A, B, E, D], step: 2 },
              { id: 'tri:AG', pts: [A, C, G, P], step: 2, areaGroup: 'A' },
              { id: 'tri:GE', pts: [G, F, E, H], step: 2, areaGroup: 'A' },
              { id: 'tri:CF', pts: [C, B, F, G], step: 2, areaGroup: 'B' },
              { id: 'tri:BG', pts: [C, B, F, G], step: 2, areaGroup: 'B' },
              { id: 'tri:DG', pts: [P, G, H, D], step: 2, areaGroup: 'C' },
              { id: 'tri:GD', pts: [P, G, H, D], step: 2, areaGroup: 'C' },
              { id: 'tri:AF', pts: [A, B, F, P], step: 2 },
              { id: 'tri:CE', pts: [C, B, E, H], step: 2 },
              { id: 'tri:KLM', pts: [A, B, E, H, G, P], step: 2, areaGroup: 'D' }
            ]
          };
        }
      },

      'II.8': {
        defaults: { A: { x: 130, y: 70 }, B: { x: 355, y: 70 }, C: { x: 280, y: 70 } },
        build(f) {
          const A = { x: 130, y: 70 }, B = { x: 355, y: 70 };
          const xC = Math.max(A.x + 65, Math.min(B.x - 40, f.C.x));
          const C = { x: xC, y: A.y };
          const b = B.x - C.x, ac = C.x - A.x, ab = B.x - A.x;
          const D = { x: B.x + b, y: A.y };
          const ad = D.x - A.x;
          // Double grid inside square AEFD (size ad x ad): columns at A, C, B, D; rows at y0, y0+b, y0+2b, y0+ad
          const y0 = A.y, y1 = y0 + b, y2 = y0 + 2 * b, y3 = y0 + ad;
          const E = { x: A.x, y: y3 }, F = { x: D.x, y: y3 };
          const H = { x: A.x, y: y1 }, G = { x: C.x, y: y1 }, K = { x: B.x, y: y1 }, N = { x: D.x, y: y1 };
          const M = { x: A.x, y: y2 }, Q = { x: C.x, y: y2 }, R = { x: B.x, y: y2 }, P = { x: D.x, y: y2 };
          const O = { x: C.x, y: y3 }, L = { x: B.x, y: y3 };
          return {
            broken: false, warnings: [],
            metrics: `4·AB·BC + AC² = ${((4*ab*b + ac*ac)/100).toFixed(0)} = AD² (${(ad*ad/100).toFixed(0)}) | gnómon STU = 8 částí = 4·AK`,
            areaLegend: [
              { group: 'A', label: '4 čtverce: CK, KD, GR, RN (= b²)' },
              { group: 'B', label: '4 obdélníky: AG, MQ, QL, RF' },
              { group: 'C', label: 'OH = AC² (vnitřní čtverec)' },
              { group: 'D', label: 'Gnómon STU = 4·AB·BC' }
            ],
            points: [
              { id: 'pt:A', key: 'A', ...A, step: 1, dx: -12, dy: -12 },
              { id: 'pt:C', key: 'C', ...C, draggable: true, step: 1, dx: 0, dy: -14 },
              { id: 'pt:B', key: 'B', ...B, step: 1, dx: 0, dy: -14 },
              { id: 'pt:D', key: 'D', ...D, step: 2, dx: 12, dy: -12 },
              { id: 'pt:E', key: 'E', ...E, step: 2, dx: -12, dy: 16 },
              { id: 'pt:F', key: 'F', ...F, step: 2, dx: 12, dy: 16 },
              { id: 'pt:G', key: 'G', ...G, step: 2, dx: -10, dy: -8 },
              { id: 'pt:H', key: 'H', ...H, step: 2, dx: -14, dy: 4 },
              { id: 'pt:K', key: 'K', ...K, step: 2, dx: 10, dy: -8 },
              { id: 'pt:N', key: 'N', ...N, step: 2, dx: 14, dy: 4 },
              { id: 'pt:M', key: 'M', ...M, step: 2, dx: -14, dy: 4 },
              { id: 'pt:Q', key: 'Q', ...Q, step: 2, dx: -10, dy: -8 },
              { id: 'pt:R', key: 'R', ...R, step: 2, dx: 10, dy: -8 },
              { id: 'pt:P', key: 'P', ...P, step: 2, dx: 14, dy: 4 },
              { id: 'pt:O', key: 'O', ...O, step: 2, dx: 0, dy: 16 },
              { id: 'pt:L', key: 'L', ...L, step: 2, dx: 0, dy: 16 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:AC', a: A, b: C, step: 1 },
              { id: 'seg:CB', a: C, b: B, step: 1 },
              { id: 'seg:BD', a: B, b: D, step: 2 },
              { id: 'seg:AD', a: A, b: D, step: 2 },
              { id: 'seg:AE', a: A, b: E, step: 2 },
              { id: 'seg:DF', a: D, b: F, step: 2 },
              { id: 'seg:EF', a: E, b: F, step: 2 },
              { id: 'seg:CO', a: C, b: O, step: 2 },
              { id: 'seg:BL', a: B, b: L, step: 2 },
              { id: 'seg:HN', a: H, b: N, step: 2 },
              { id: 'seg:MP', a: M, b: P, step: 2 },
              { id: 'seg:DE', a: D, b: E, step: 2, cls: 'construction' }
            ],
            angles: [],
            polygons: [
              { id: 'tri:AEFD', pts: [A, D, F, E], step: 2 },
              { id: 'tri:CK', pts: [C, B, K, G], step: 2, areaGroup: 'A' },
              { id: 'tri:KD', pts: [B, D, N, K], step: 2, areaGroup: 'A' },
              { id: 'tri:DK', pts: [B, D, N, K], step: 2, areaGroup: 'A' },
              { id: 'tri:GR', pts: [G, K, R, Q], step: 2, areaGroup: 'A' },
              { id: 'tri:RN', pts: [K, N, P, R], step: 2, areaGroup: 'A' },
              { id: 'tri:AG', pts: [A, C, G, H], step: 2, areaGroup: 'B' },
              { id: 'tri:MQ', pts: [H, G, Q, M], step: 2, areaGroup: 'B' },
              { id: 'tri:QL', pts: [Q, R, L, O], step: 2, areaGroup: 'B' },
              { id: 'tri:RF', pts: [R, P, F, L], step: 2, areaGroup: 'B' },
              { id: 'tri:OH', pts: [M, Q, O, E], step: 2, areaGroup: 'C' },
              { id: 'tri:CP', pts: [C, D, P, Q], step: 2 },
              { id: 'tri:ML', pts: [H, R, L, E], step: 2 },
              { id: 'tri:AK', pts: [A, B, K, H], step: 2 },
              { id: 'tri:STU', pts: [A, D, F, O, Q, M], step: 2, areaGroup: 'D' }
            ]
          };
        }
      },

      'II.9': {
        defaults: { A: { x: 90, y: 315 }, B: { x: 470, y: 315 }, D: { x: 365, y: 315 } },
        build(f) {
          const A = { x: 90, y: 315 }, B = { x: 470, y: 315 };
          const C = { x: (A.x + B.x) / 2, y: A.y };
          const half = B.x - C.x;
          const xD = Math.max(C.x + 30, Math.min(B.x - 35, f.D.x));
          const D = { x: xD, y: A.y };
          const E = { x: C.x, y: C.y - half };
          const db = B.x - D.x, ad = D.x - A.x, cd = D.x - C.x;
          const F = { x: D.x, y: A.y - db };
          const G = { x: C.x, y: F.y };
          return {
            broken: false, warnings: [],
            metrics: `AD² + DB² = ${((ad*ad+db*db)/100).toFixed(0)} = 2·(AC² + CD²) = ${(2*(half*half+cd*cd)/100).toFixed(0)}`,
            areaLegend: [
              { group: 'A', label: '△ACE (EA² = 2·AC²)' },
              { group: 'B', label: '△EGF (EF² = 2·CD²)' },
              { group: 'C', label: '△ADF (AD² + DF² = AF²)' }
            ],
            points: [
              { id: 'pt:A', key: 'A', ...A, step: 1, dx: -14, dy: 16 },
              { id: 'pt:B', key: 'B', ...B, step: 1, dx: 12, dy: 16 },
              { id: 'pt:C', key: 'C', ...C, step: 1, dx: 0, dy: 20 },
              { id: 'pt:D', key: 'D', ...D, draggable: true, step: 1, dx: 0, dy: 20 },
              { id: 'pt:E', key: 'E', ...E, step: 2, dx: 0, dy: -14 },
              { id: 'pt:F', key: 'F', ...F, step: 2, dx: 14, dy: -6 },
              { id: 'pt:G', key: 'G', ...G, step: 2, dx: -16, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:AC', a: A, b: C, step: 1 },
              { id: 'seg:CB', a: C, b: B, step: 1 },
              { id: 'seg:AD', a: A, b: D, step: 1 },
              { id: 'seg:DB', a: D, b: B, step: 1 },
              { id: 'seg:CD', a: C, b: D, step: 1 },
              { id: 'seg:CE', a: C, b: E, step: 2 },
              { id: 'seg:EA', a: E, b: A, step: 2 },
              { id: 'seg:EB', a: E, b: B, step: 2 },
              { id: 'seg:DF', a: D, b: F, step: 2 },
              { id: 'seg:FG', a: F, b: G, step: 2 },
              { id: 'seg:AF', a: A, b: F, step: 2 },
              { id: 'seg:EF', a: E, b: F, step: 2 },
              { id: 'seg:EG', a: E, b: G, step: 2 }
            ],
            angles: [
              { id: 'angle:ACE', vertex: C, p1: A, p2: E, r: 22, arcs: 1, step: 2, rays: ['seg:AB', 'seg:CE'] },
              { id: 'angle:ECB', vertex: C, p1: E, p2: B, r: 22, arcs: 1, step: 2, rays: ['seg:CE', 'seg:AB'] },
              { id: 'angle:AEB', vertex: E, p1: A, p2: B, r: 24, arcs: 1, step: 2, rays: ['seg:EA', 'seg:EB'], aliases: ['AEF'] },
              { id: 'angle:EAC', vertex: A, p1: E, p2: C, r: 26, arcs: 1, step: 2, rays: ['seg:EA', 'seg:AB'], aliases: ['CAE'] },
              { id: 'angle:AEC', vertex: E, p1: A, p2: C, r: 28, arcs: 1, step: 2, rays: ['seg:EA', 'seg:CE'], aliases: ['CEA'] },
              { id: 'angle:CEB', vertex: E, p1: C, p2: B, r: 28, arcs: 1, step: 2, rays: ['seg:CE', 'seg:EB'], aliases: ['GEF'] },
              { id: 'angle:EBC', vertex: B, p1: E, p2: C, r: 26, arcs: 1, step: 2, rays: ['seg:EB', 'seg:AB'] },
              { id: 'angle:EGF', vertex: G, p1: E, p2: F, r: 18, arcs: 1, step: 2, rays: ['seg:CE', 'seg:FG'] },
              { id: 'angle:EFG', vertex: F, p1: E, p2: G, r: 20, arcs: 1, step: 2, rays: ['seg:EB', 'seg:FG'] },
              { id: 'angle:FDB', vertex: D, p1: F, p2: B, r: 18, arcs: 1, step: 2, rays: ['seg:DF', 'seg:AB'] },
              { id: 'angle:BFD', vertex: F, p1: B, p2: D, r: 20, arcs: 1, step: 2, rays: ['seg:EB', 'seg:DF'], aliases: ['DFB'] }
            ],
            polygons: [
              { id: 'tri:ACE', pts: [A, C, E], step: 2, areaGroup: 'A' },
              { id: 'tri:EGF', pts: [E, G, F], step: 2, areaGroup: 'B' },
              { id: 'tri:FDB', pts: [F, D, B], step: 2 },
              { id: 'tri:AEF', pts: [A, E, F], step: 2 },
              { id: 'tri:ADF', pts: [A, D, F], step: 2, areaGroup: 'C' }
            ]
          };
        }
      },

      'II.10': {
        defaults: { A: { x: 100, y: 215 }, B: { x: 310, y: 215 }, D: { x: 425, y: 215 } },
        build(f) {
          const A = { x: 100, y: 215 }, B = { x: 310, y: 215 };
          const C = { x: (A.x + B.x) / 2, y: A.y };
          const half = B.x - C.x;
          const xD = Math.max(B.x + 35, Math.min(480, f.D.x));
          const D = { x: xD, y: A.y };
          const bd = D.x - B.x, ad = D.x - A.x, cd = D.x - C.x;
          const E = { x: C.x, y: C.y - half };
          const F = { x: D.x, y: E.y };
          // Line EB has slope +1 (down-right at 45°), meets vertical line through D at G(D.x, B.y + bd)
          const G = { x: D.x, y: B.y + bd };
          return {
            broken: false, warnings: [],
            metrics: `AD² + DB² = ${((ad*ad+bd*bd)/100).toFixed(0)} = 2·(AC² + CD²) = ${(2*(half*half+cd*cd)/100).toFixed(0)}`,
            areaLegend: [
              { group: 'A', label: '△ACE (EA² = 2·AC²)' },
              { group: 'B', label: '△EFG (EG² = 2·CD²)' },
              { group: 'C', label: '△ADG (AD² + DG² = AG²)' }
            ],
            points: [
              { id: 'pt:A', key: 'A', ...A, step: 1, dx: -14, dy: 16 },
              { id: 'pt:C', key: 'C', ...C, step: 1, dx: -10, dy: 18 },
              { id: 'pt:B', key: 'B', ...B, step: 1, dx: -12, dy: 18 },
              { id: 'pt:D', key: 'D', ...D, draggable: true, step: 1, dx: 14, dy: 4 },
              { id: 'pt:E', key: 'E', ...E, step: 2, dx: 0, dy: -14 },
              { id: 'pt:F', key: 'F', ...F, step: 2, dx: 14, dy: -10 },
              { id: 'pt:G', key: 'G', ...G, step: 2, dx: 14, dy: 14 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:AC', a: A, b: C, step: 1 },
              { id: 'seg:CB', a: C, b: B, step: 1 },
              { id: 'seg:BD', a: B, b: D, step: 1 },
              { id: 'seg:AD', a: A, b: D, step: 1 },
              { id: 'seg:CD', a: C, b: D, step: 1 },
              { id: 'seg:CE', a: C, b: E, step: 2 },
              { id: 'seg:EA', a: E, b: A, step: 2 },
              { id: 'seg:EB', a: E, b: B, step: 2 },
              { id: 'seg:EF', a: E, b: F, step: 2 },
              { id: 'seg:FD', a: F, b: D, step: 2 },
              { id: 'seg:BG', a: B, b: G, step: 2, cls: 'construction' },
              { id: 'seg:DG', a: D, b: G, step: 2, cls: 'construction' },
              { id: 'seg:EG', a: E, b: G, step: 2 },
              { id: 'seg:FG', a: F, b: G, step: 2 },
              { id: 'seg:AG', a: A, b: G, step: 2 }
            ],
            angles: [
              { id: 'angle:CEF', vertex: E, p1: C, p2: F, r: 20, arcs: 1, step: 2, rays: ['seg:CE', 'seg:EF'] },
              { id: 'angle:EFD', vertex: F, p1: E, p2: D, r: 20, arcs: 1, step: 2, rays: ['seg:EF', 'seg:FD'] },
              { id: 'angle:FEB', vertex: E, p1: F, p2: B, r: 24, arcs: 1, step: 2, rays: ['seg:EF', 'seg:EB'], aliases: ['FEG'] },
              { id: 'angle:AEB', vertex: E, p1: A, p2: B, r: 22, arcs: 1, step: 2, rays: ['seg:EA', 'seg:EB'] },
              { id: 'angle:EAC', vertex: A, p1: E, p2: C, r: 24, arcs: 1, step: 2, rays: ['seg:EA', 'seg:AB'] },
              { id: 'angle:AEC', vertex: E, p1: A, p2: C, r: 24, arcs: 1, step: 2, rays: ['seg:EA', 'seg:CE'] },
              { id: 'angle:CEB', vertex: E, p1: C, p2: B, r: 24, arcs: 1, step: 2, rays: ['seg:CE', 'seg:EB'] },
              { id: 'angle:EBC', vertex: B, p1: E, p2: C, r: 22, arcs: 1, step: 2, rays: ['seg:EB', 'seg:AB'] },
              { id: 'angle:DBG', vertex: B, p1: D, p2: G, r: 22, arcs: 1, step: 2, rays: ['seg:BD', 'seg:BG'] },
              { id: 'angle:BDG', vertex: D, p1: B, p2: G, r: 18, arcs: 1, step: 2, rays: ['seg:BD', 'seg:DG'] },
              { id: 'angle:DCE', vertex: C, p1: D, p2: E, r: 18, arcs: 1, step: 2, rays: ['seg:CD', 'seg:CE'] },
              { id: 'angle:DGB', vertex: G, p1: D, p2: B, r: 20, arcs: 1, step: 2, rays: ['seg:DG', 'seg:BG'], aliases: ['EGF'] }
            ],
            polygons: [
              { id: 'tri:ACE', pts: [A, C, E], step: 2, areaGroup: 'A' },
              { id: 'tri:EFG', pts: [E, F, G], step: 2, areaGroup: 'B' },
              { id: 'tri:BDG', pts: [B, D, G], step: 2 },
              { id: 'tri:ADG', pts: [A, D, G], step: 2, areaGroup: 'C' }
            ]
          };
        }
      },

      'II.11': {
        defaults: { A: { x: 215, y: 175 }, B: { x: 405, y: 175 } },
        build(f) {
          const A = { x: 215, y: 175 }, B = { x: Math.max(325, Math.min(445, f.B.x)), y: 175 };
          const s = B.x - A.x;
          const C = { x: A.x, y: A.y + s }, D = { x: B.x, y: B.y + s };
          const E = { x: A.x, y: A.y + s / 2 };
          const r = dist(E, B); // s * sqrt(5)/2
          const F = { x: A.x, y: E.y - r }; // above A on CA produced
          const af = A.y - F.y; // s * (sqrt(5)-1)/2 (golden section!)
          const G = { x: A.x - af, y: F.y };
          const H = { x: A.x + af, y: A.y }; // wait: in Euclid FH is on AF towards B? Yes: G is left/right; let's put FH to the RIGHT of AF so H lies ON AB!
          const G2 = { x: A.x + af, y: F.y };
          const K = { x: H.x, y: C.y };
          const bh = B.x - H.x;
          return {
            broken: false, warnings: [],
            metrics: `Zlatý řez: AB/AH = ${(s/af).toFixed(4)} (φ ≈ 1.6180) | AH² = ${(af*af/100).toFixed(0)} = AB·BH (${(s*bh/100).toFixed(0)})`,
            areaLegend: [
              { group: 'A', label: 'FH (AH²) = HD (AB·BH)' },
              { group: 'B', label: 'AK (společný odečtený obdélník)' }
            ],
            points: [
              { id: 'pt:A', key: 'A', ...A, step: 0, dx: -14, dy: 4 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 0, dx: 12, dy: -10 },
              { id: 'pt:C', key: 'C', ...C, step: 2, dx: -14, dy: 16 },
              { id: 'pt:D', key: 'D', ...D, step: 2, dx: 12, dy: 16 },
              { id: 'pt:E', key: 'E', ...E, step: 2, dx: -16, dy: 4 },
              { id: 'pt:F', key: 'F', ...F, step: 3, dx: -14, dy: -10 },
              { id: 'pt:G', key: 'G', ...G2, step: 3, dx: 12, dy: -10 },
              { id: 'pt:H', key: 'H', ...H, step: 3, dx: 10, dy: -12 },
              { id: 'pt:K', key: 'K', ...K, step: 3, dx: 0, dy: 18 }
            ],
            circles: [
              { id: 'circle:EBF', cx: E.x, cy: E.y, r, step: 3 }
            ],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 0 },
              { id: 'seg:AC', a: A, b: C, step: 2 },
              { id: 'seg:BD', a: B, b: D, step: 2 },
              { id: 'seg:CD', a: C, b: D, step: 2 },
              { id: 'seg:BE', a: B, b: E, step: 2, cls: 'construction' },
              { id: 'seg:AF', a: A, b: F, step: 3 },
              { id: 'seg:CF', a: C, b: F, step: 3, cls: 'construction' },
              { id: 'seg:FG', a: F, b: G2, step: 3 },
              { id: 'seg:GH', a: G2, b: H, step: 3 },
              { id: 'seg:GK', a: G2, b: K, step: 3 },
              { id: 'seg:AH', a: A, b: H, step: 3 },
              { id: 'seg:BH', a: H, b: B, step: 3 },
              { id: 'seg:AE', a: A, b: E, step: 2 },
              { id: 'seg:EF', a: E, b: F, step: 3, cls: 'construction' }
            ],
            angles: [],
            polygons: [
              { id: 'tri:ABDC', pts: [A, B, D, C], step: 2 },
              { id: 'tri:AD', pts: [A, B, D, C], step: 2 },
              { id: 'tri:FH', pts: [F, G2, H, A], step: 3, areaGroup: 'A', areaStep: 5 },
              { id: 'tri:HD', pts: [H, B, D, K], step: 3, areaGroup: 'A', areaStep: 5 },
              { id: 'tri:AK', pts: [A, H, K, C], step: 3, areaGroup: 'B', areaStep: 5 },
              { id: 'tri:FK', pts: [F, G2, K, C], step: 3 },
              { id: 'tri:BAE', pts: [B, A, E], step: 4, untilStep: 4, areaGroup: 'C' }
            ]
          };
        }
      },

      'II.12': {
        defaults: { A: { x: 250, y: 290 }, C: { x: 455, y: 290 }, B: { x: 155, y: 105 } },
        build(f) {
          const A = { x: Math.max(180, Math.min(340, f.A.x)), y: 290 };
          const C = { x: Math.max(A.x + 80, Math.min(490, f.C.x)), y: 290 };
          const B = { x: Math.max(65, Math.min(460, f.B.x)), y: Math.max(65, Math.min(230, f.B.y)) };
          const D = { x: B.x, y: A.y };
          const obtuse = B.x < A.x - 4;
          const warnings = [];
          if (!obtuse) warnings.push('Úhel ∠BAC není tupý (≤ 90°)! Pata kolmice D už neleží na prodloužení CA za A (viz II.13 nebo I.47).');
          const bc = dist(B, C), ba = dist(B, A), ac = dist(A, C), ad = Math.abs(A.x - D.x);
          const sign = obtuse ? '+' : '−';
          return {
            broken: !obtuse, warnings,
            metrics: `BC² (${(bc*bc/100).toFixed(0)}) = BA² (${(ba*ba/100).toFixed(0)}) + AC² (${(ac*ac/100).toFixed(0)}) ${sign} 2·CA·AD (${(2*ac*ad/100).toFixed(0)})`,
            areaLegend: [
              { group: 'A', label: '△ABC (tupoúhlý, ∠BAC > 90°)' },
              { group: 'B', label: '△BDA (pravoúhlý pomocný)' }
            ],
            points: [
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: 0, dy: 20 },
              { id: 'pt:C', key: 'C', ...C, draggable: true, step: 1, dx: 12, dy: 16 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: -12, dy: -12 },
              { id: 'pt:D', key: 'D', ...D, step: 1, dx: -12, dy: 18 }
            ],
            circles: [],
            segments: [
              { id: 'seg:CA', a: C, b: A, step: 1 },
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:BC', a: B, b: C, step: 1 },
              { id: 'seg:AD', a: A, b: D, step: 1, cls: obtuse ? 'construction' : 'is-broken' },
              { id: 'seg:BD', a: B, b: D, step: 1, cls: 'construction' },
              { id: 'seg:CD', a: C, b: D, step: 2, cls: 'construction' }
            ],
            angles: [
              { id: 'angle:BAC', vertex: A, p1: B, p2: C, r: 28, arcs: 1, step: 1, rays: ['seg:AB', 'seg:CA'] },
              { id: 'angle:BDC', vertex: D, p1: B, p2: C, r: 18, arcs: 1, step: 1, rays: ['seg:BD', 'seg:CD'] }
            ],
            polygons: [
              { id: 'tri:ABC', pts: [A, B, C], step: 1, areaGroup: 'A' },
              { id: 'tri:BDA', pts: [B, D, A], step: 2, areaGroup: 'B' }
            ]
          };
        }
      },

      'II.13': {
        defaults: { B: { x: 115, y: 295 }, C: { x: 455, y: 295 }, A: { x: 245, y: 95 } },
        build(f) {
          const B = { x: 115, y: 295 }, C = { x: Math.max(330, Math.min(485, f.C.x)), y: 295 };
          const A = { x: Math.max(60, Math.min(490, f.A.x)), y: Math.max(65, Math.min(235, f.A.y)) };
          const D = { x: A.x, y: B.y };
          const acuteB = A.x > B.x + 4 && A.x < C.x - 4;
          const warnings = [];
          if (!acuteB) warnings.push('Pata kolmice D leží mimo úsečku BC (úhel při B nebo C už není ostrý)! Viz II.12.');
          const ac = dist(A, C), cb = dist(C, B), ba = dist(B, A), bd = Math.abs(D.x - B.x);
          return {
            broken: !acuteB, warnings,
            metrics: `AC² (${(ac*ac/100).toFixed(0)}) = CB² (${(cb*cb/100).toFixed(0)}) + BA² (${(ba*ba/100).toFixed(0)}) − 2·CB·BD (${(2*cb*bd/100).toFixed(0)})`,
            areaLegend: [
              { group: 'A', label: '△ABD (pravoúhlý při D)' },
              { group: 'B', label: '△ADC (pravoúhlý při D)' }
            ],
            points: [
              { id: 'pt:B', key: 'B', ...B, step: 1, dx: -14, dy: 16 },
              { id: 'pt:C', key: 'C', ...C, draggable: true, step: 1, dx: 12, dy: 16 },
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: 0, dy: -14 },
              { id: 'pt:D', key: 'D', ...D, step: 1, dx: 0, dy: 20 }
            ],
            circles: [],
            segments: [
              { id: 'seg:CB', a: C, b: B, step: 1 },
              { id: 'seg:BA', a: B, b: A, step: 1 },
              { id: 'seg:AC', a: A, b: C, step: 1 },
              { id: 'seg:AD', a: A, b: D, step: 1, cls: acuteB ? 'construction' : 'is-broken' },
              { id: 'seg:BD', a: B, b: D, step: 1 },
              { id: 'seg:DC', a: D, b: C, step: 1 }
            ],
            angles: [
              { id: 'angle:ABC', vertex: B, p1: A, p2: C, r: 28, arcs: 1, step: 1, rays: ['seg:BA', 'seg:CB'] },
              { id: 'angle:ADB', vertex: D, p1: A, p2: B, r: 18, arcs: 1, step: 1, rays: ['seg:AD', 'seg:CB'] }
            ],
            polygons: [
              { id: 'tri:ABC', pts: [A, B, C], step: 1 },
              { id: 'tri:ABD', pts: [A, B, D], step: 2, areaGroup: 'A' },
              { id: 'tri:ADC', pts: [A, D, C], step: 2, areaGroup: 'B' }
            ]
          };
        }
      },

      'II.14': {
        defaults: { B: { x: 95, y: 235 }, E: { x: 305, y: 235 }, D: { x: 305, y: 335 } },
        build(f) {
          const B = { x: 95, y: 235 };
          const be = Math.max(90, Math.min(260, f.E.x - B.x));
          const ed = Math.max(45, Math.min(135, f.D.y - B.y));
          const E = { x: B.x + be, y: B.y };
          const D = { x: E.x, y: B.y + ed };
          const C = { x: B.x, y: B.y + ed };
          const F = { x: E.x + ed, y: B.y };
          const G = { x: (B.x + F.x) / 2, y: B.y };
          const r = (F.x - B.x) / 2;
          const eg = Math.abs(E.x - G.x);
          const eh = Math.sqrt(Math.max(1, r * r - eg * eg)); // = sqrt(be * ed)!
          const H = { x: E.x, y: E.y - eh };
          const H2 = { x: E.x + eh, y: H.y }, E2 = { x: E.x + eh, y: E.y };
          return {
            broken: false, warnings: [],
            metrics: `Obsah obdélníku BD = ${(be*ed/100).toFixed(0)} = EH² (${(eh*eh/100).toFixed(0)}) | EH = √(BE·ED) = ${(eh/10).toFixed(2)}`,
            areaLegend: [
              { group: 'A', label: 'Obdélník BD (= A) = čtverec nad EH' },
              { group: 'B', label: '△HEG (GH² = HE² + EG²)' }
            ],
            points: [
              { id: 'pt:B', key: 'B', ...B, step: 0, dx: -14, dy: 4 },
              { id: 'pt:E', key: 'E', ...E, draggable: true, step: 0, dx: -10, dy: 16 },
              { id: 'pt:D', key: 'D', ...D, draggable: true, step: 0, dx: 12, dy: 14 },
              { id: 'pt:F', key: 'F', ...F, step: 2, dx: 12, dy: 4 },
              { id: 'pt:G', key: 'G', ...G, step: 2, dx: 0, dy: 18 },
              { id: 'pt:H', key: 'H', ...H, step: 3, dx: -12, dy: -12 }
            ],
            circles: [
              { id: 'circle:BHF', cx: G.x, cy: G.y, r, step: 2 }
            ],
            segments: [
              { id: 'seg:BE', a: B, b: E, step: 0 },
              { id: 'seg:ED', a: E, b: D, step: 0 },
              { id: 'seg:BC', a: B, b: C, step: 0 },
              { id: 'seg:CD', a: C, b: D, step: 0 },
              { id: 'seg:EF', a: E, b: F, step: 2 },
              { id: 'seg:BF', a: B, b: F, step: 2, cls: 'construction' },
              { id: 'seg:EH', a: E, b: H, step: 3 },
              { id: 'seg:GH', a: G, b: H, step: 3, cls: 'construction' },
              { id: 'seg:EG', a: E, b: G, step: 2 },
              { id: 'seg:GF', a: G, b: F, step: 2 }
            ],
            angles: [
              { id: 'angle:HEG', vertex: E, p1: H, p2: G, r: 18, arcs: 1, step: 3, rays: ['seg:EH', 'seg:BF'] }
            ],
            polygons: [
              { id: 'tri:BD', pts: [B, E, D, C], step: 0, areaGroup: 'A', areaStep: 4 },
              { id: 'tri:EH', pts: [E, H, H2, E2], step: 4, areaGroup: 'A', areaStep: 4 },
              { id: 'tri:HEG', pts: [H, E, G], step: 3, untilStep: 4, areaGroup: 'B' }
            ]
          };
        }
      }
  };
})(window);
