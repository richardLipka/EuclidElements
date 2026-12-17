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
    function footOfPerp(p, a, b) {
      const ab = sub(b, a), l2 = ab.x * ab.x + ab.y * ab.y || 1;
      const t = ((p.x - a.x) * ab.x + (p.y - a.y) * ab.y) / l2;
      return { x: a.x + t * ab.x, y: a.y + t * ab.y };
    }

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
      },
'III.1': {
        defaults: { O: { x: 280, y: 215 }, A: { x: 165, y: 170 }, B: { x: 395, y: 170 } },
        build(f) {
          const O = { x: 280, y: 215 }, r = 130;
          const aA = Math.atan2(f.A.y - O.y, f.A.x - O.x);
          const aB = Math.atan2(f.B.y - O.y, f.B.x - O.x);
          const A = { x: O.x + r * Math.cos(aA), y: O.y + r * Math.sin(aA) };
          const B = { x: O.x + r * Math.cos(aB), y: O.y + r * Math.sin(aB) };
          const D = { x: (A.x + B.x) / 2, y: (A.y + B.y) / 2 };
          const dirAB = norm(sub(B, A));
          const perp = { x: -dirAB.y, y: dirAB.x };
          const C = add(O, scale(perp, -r));
          const E = add(O, scale(perp, r));
          const F = O;
          const G = { x: O.x + 36, y: O.y + 24 };
          const broken = dist(A, B) < 28;
          return {
            broken,
            warnings: broken ? ['Porušena podmínka III.1: body A a B tětivy splývají — osa úsečky není určena.'] : [],
            metrics: `|CF| = ${dist(C, F).toFixed(0)}, |EF| = ${dist(E, F).toFixed(0)} (F = střed kružnice ABC)`,
            points: [
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: -14, dy: -8 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: 12, dy: -8 },
              { id: 'pt:D', key: 'D', ...D, step: 2, dx: 10, dy: -10 },
              { id: 'pt:C', key: 'C', ...C, step: 2, dx: 0, dy: -14 },
              { id: 'pt:E', key: 'E', ...E, step: 2, dx: 0, dy: 18 },
              { id: 'pt:F', key: 'F', ...F, step: 2, dx: -16, dy: 4 },
              { id: 'pt:G', key: 'G', ...G, step: 3, dx: 12, dy: 6, subtle: true }
            ],
            circles: [
              { id: 'circle:F,A|ABC', label: 'ABC', cx: O.x, cy: O.y, r, step: 1 }
            ],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 2 },
              { id: 'seg:CE', a: C, b: E, step: 2 },
              { id: 'seg:CD', a: C, b: D, step: 2, cls: 'construction' },
              { id: 'seg:GA', a: G, b: A, step: 3, cls: 'construction' },
              { id: 'seg:GD', a: G, b: D, step: 3, cls: 'construction' },
              { id: 'seg:GB', a: G, b: B, step: 3, cls: 'construction' }
            ],
            angles: [
              { id: 'angle:ADC', vertex: D, p1: A, p2: C, r: 18, right: true, step: 2 },
              { id: 'angle:GDA', vertex: D, p1: G, p2: A, r: 22, arcs: 1, step: 3 },
              { id: 'angle:GDB', vertex: D, p1: B, p2: G, r: 22, arcs: 1, step: 3 }
            ],
            polygons: [
              { id: 'tri:ADG', pts: [A, D, G], step: 3 },
              { id: 'tri:BDG', pts: [B, D, G], step: 3 }
            ]
          };
        }
      },

      'III.2': {
        defaults: { A: { x: 170, y: 155 }, B: { x: 390, y: 165 } },
        build(f) {
          const D = { x: 280, y: 215 }, r = 130;
          const aA = Math.atan2(f.A.y - D.y, f.A.x - D.x);
          const aB = Math.atan2(f.B.y - D.y, f.B.x - D.x);
          const A = { x: D.x + r * Math.cos(aA), y: D.y + r * Math.sin(aA) };
          const B = { x: D.x + r * Math.cos(aB), y: D.y + r * Math.sin(aB) };
          const midAB = { x: (A.x + B.x) / 2, y: (A.y + B.y) / 2 };
          const dir = norm(sub(midAB, D));
          const F = add(D, scale(dir, r));
          const E = add(D, scale(dir, r + 32));
          const broken = dist(A, B) < 20;
          return {
            broken,
            warnings: broken ? ['Body A a B splývají — tětiva zaniká.'] : [],
            metrics: `|DA| = |DB| = ${r}, vnitřní bod leží ve vzdálenosti ${dist(D, midAB).toFixed(0)} < ${r}`,
            points: [
              { id: 'pt:D', key: 'D', ...D, step: 2, dx: 0, dy: 18 },
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: -14, dy: -8 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: 12, dy: -8 },
              { id: 'pt:F', key: 'F', ...F, step: 2, dx: 10, dy: -10 },
              { id: 'pt:E', key: 'E', ...E, step: 3, dx: 10, dy: -8, subtle: true }
            ],
            circles: [{ id: 'circle:D,A|ABC', label: 'ABC', cx: D.x, cy: D.y, r, step: 1 }],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:DA', a: D, b: A, step: 2 },
              { id: 'seg:DB', a: D, b: B, step: 2 },
              { id: 'seg:DF', a: D, b: F, step: 2, cls: 'construction' },
              { id: 'seg:DE', a: D, b: E, step: 3, cls: 'construction' }
            ],
            angles: [
              { id: 'angle:DAB', vertex: A, p1: D, p2: B, r: 24, arcs: 1, step: 2 },
              { id: 'angle:DBA', vertex: B, p1: A, p2: D, r: 24, arcs: 1, step: 2 }
            ],
            polygons: [{ id: 'tri:DAB', pts: [D, A, B], step: 2 }]
          };
        }
      },

      'III.3': {
        defaults: { A: { x: 175, y: 155 }, B: { x: 385, y: 155 } },
        build(f) {
          const E = { x: 280, y: 215 }, r = 130;
          const yChord = Math.max(E.y - r + 24, Math.min(E.y + r - 24, f.A.y));
          const half = Math.sqrt(Math.max(100, r * r - (yChord - E.y) * (yChord - E.y)));
          const A = { x: E.x - half, y: yChord };
          const B = { x: E.x + half, y: yChord };
          const F = { x: E.x, y: yChord };
          const C = { x: E.x, y: E.y - r };
          const D = { x: E.x, y: E.y + r };
          return {
            broken: false, warnings: [],
            metrics: `|AF| = |FB| = ${half.toFixed(0)} ⇔ ∠AFE = ∠BFE = 90°`,
            points: [
              { id: 'pt:E', key: 'E', ...E, step: 2, dx: 12, dy: 6 },
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: -14, dy: -4 },
              { id: 'pt:B', key: 'B', ...B, step: 1, dx: 12, dy: -4 },
              { id: 'pt:C', key: 'C', ...C, step: 1, dx: 0, dy: -14 },
              { id: 'pt:D', key: 'D', ...D, step: 1, dx: 0, dy: 18 },
              { id: 'pt:F', key: 'F', ...F, step: 1, dx: 10, dy: -10 }
            ],
            circles: [{ id: 'circle:E,C|ABC', label: 'ABC', cx: E.x, cy: E.y, r, step: 1 }],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:CD', a: C, b: D, step: 1 },
              { id: 'seg:EA', a: E, b: A, step: 2 },
              { id: 'seg:EB', a: E, b: B, step: 2 },
              { id: 'seg:EF', a: E, b: F, step: 2 }
            ],
            angles: [
              { id: 'angle:AFE', vertex: F, p1: A, p2: E, r: 18, right: true, step: 2 },
              { id: 'angle:BFE', vertex: F, p1: E, p2: B, r: 18, right: true, step: 2 },
              { id: 'angle:EAF', vertex: A, p1: E, p2: F, r: 22, arcs: 1, step: 3 },
              { id: 'angle:EBF', vertex: B, p1: F, p2: E, r: 22, arcs: 1, step: 3 }
            ],
            polygons: [
              { id: 'tri:EAF', pts: [E, A, F], step: 2 },
              { id: 'tri:EBF', pts: [E, B, F], step: 2 }
            ]
          };
        }
      },

      'III.4': {
        defaults: { E: { x: 245, y: 175 } },
        build(f) {
          const F = { x: 280, y: 215 }, r = 130;
          const A = { x: F.x - 115, y: F.y - 60 }, C = { x: F.x + 85, y: F.y - 98 };
          const B = { x: F.x - 90, y: F.y - 93 }, D = { x: F.x + 115, y: F.y - 60 };
          // Intersection E of AC and BD
          const E = { x: 255, y: 145 };
          const proj = (P, Q) => {
            const d = sub(Q, P), t = ((F.x - P.x) * d.x + (F.y - P.y) * d.y) / (d.x * d.x + d.y * d.y);
            return add(P, scale(d, t));
          };
          return {
            broken: false, warnings: [],
            metrics: 'Kdyby se AC a BD půlily v E, pak ∠FEA = 90° i ∠FEB = 90° — spor (CN.5)!',
            points: [
              { id: 'pt:F', key: 'F', ...F, step: 2, dx: 0, dy: 18 },
              { id: 'pt:A', key: 'A', ...A, step: 1, dx: -14, dy: 0 },
              { id: 'pt:B', key: 'B', ...B, step: 1, dx: -12, dy: -10 },
              { id: 'pt:C', key: 'C', ...C, step: 1, dx: 10, dy: -10 },
              { id: 'pt:D', key: 'D', ...D, step: 1, dx: 12, dy: 0 },
              { id: 'pt:E', key: 'E', ...E, step: 1, dx: 0, dy: -14 }
            ],
            circles: [{ id: 'circle:F,A|ABCD', label: 'ABCD', cx: F.x, cy: F.y, r, step: 1 }],
            segments: [
              { id: 'seg:AC', a: A, b: C, step: 1 },
              { id: 'seg:BD', a: B, b: D, step: 1 },
              { id: 'seg:FE', a: F, b: E, step: 2 }
            ],
            angles: [
              { id: 'angle:FEA', vertex: E, p1: F, p2: A, r: 20, arcs: 1, step: 2 },
              { id: 'angle:FEB', vertex: E, p1: F, p2: B, r: 26, arcs: 2, step: 2 }
            ],
            polygons: []
          };
        }
      },

      'III.5': {
        defaults: { E: { x: 245, y: 215 } },
        build(f) {
          const O1 = { x: 235, y: 215 }, r1 = 105;
          const O2 = { x: 330, y: 215 }, r2 = 105;
          const inter = circleIntersections(O1, r1, O2, r2);
          const B = inter[0].y < inter[1].y ? inter[0] : inter[1];
          const C = inter[0].y < inter[1].y ? inter[1] : inter[0];
          const E = { x: 270, y: 215 };
          const F = { x: O1.x + r1 * Math.cos(-0.2), y: O1.y + r1 * Math.sin(-0.2) };
          const G = { x: O2.x + r2 * Math.cos(-0.15), y: O2.y + r2 * Math.sin(-0.15) };
          return {
            broken: false, warnings: [],
            metrics: 'Kdyby E bylo společným středem: EC = EF i EC = EG ⇒ EF = EG (spor, menší = větší)!',
            points: [
              { id: 'pt:E', key: 'E', ...E, step: 2, dx: -14, dy: 14 },
              { id: 'pt:B', key: 'B', ...B, step: 1, dx: 0, dy: -14 },
              { id: 'pt:C', key: 'C', ...C, step: 1, dx: 0, dy: 18 },
              { id: 'pt:F', key: 'F', ...F, step: 2, dx: -10, dy: -12 },
              { id: 'pt:G', key: 'G', ...G, step: 2, dx: 12, dy: -8 }
            ],
            circles: [
              { id: 'circle:O1|ABC', label: 'ABC', cx: O1.x, cy: O1.y, r: r1, step: 1 },
              { id: 'circle:O2|CDG', label: 'CDG', cx: O2.x, cy: O2.y, r: r2, step: 1 }
            ],
            segments: [
              { id: 'seg:EC', a: E, b: C, step: 2 },
              { id: 'seg:EF', a: E, b: F, step: 2 },
              { id: 'seg:EG', a: E, b: G, step: 2, cls: 'construction' }
            ],
            angles: [], polygons: []
          };
        }
      },

      'III.6': {
        defaults: {},
        build(f) {
          const O1 = { x: 275, y: 215 }, r1 = 120;
          const O2 = { x: 235, y: 215 }, r2 = 80;
          const C = { x: O1.x - r1, y: O1.y };
          const F = { x: 255, y: 215 };
          const E = { x: O2.x + r2 * Math.cos(-0.45), y: O2.y + r2 * Math.sin(-0.45) };
          const B = { x: O1.x + r1 * Math.cos(-0.45), y: O1.y + r1 * Math.sin(-0.45) };
          return {
            broken: false, warnings: [],
            metrics: 'Kdyby F bylo společným středem: FC = FE i FC = FB ⇒ FE = FB (spor)!',
            points: [
              { id: 'pt:C', key: 'C', ...C, step: 1, dx: -14, dy: 4 },
              { id: 'pt:F', key: 'F', ...F, step: 2, dx: 0, dy: 18 },
              { id: 'pt:E', key: 'E', ...E, step: 2, dx: 10, dy: -8 },
              { id: 'pt:B', key: 'B', ...B, step: 2, dx: 12, dy: -8 }
            ],
            circles: [
              { id: 'circle:O1|ABC', label: 'ABC', cx: O1.x, cy: O1.y, r: r1, step: 1 },
              { id: 'circle:O2|CDE', label: 'CDE', cx: O2.x, cy: O2.y, r: r2, step: 1 }
            ],
            segments: [
              { id: 'seg:FC', a: F, b: C, step: 2 },
              { id: 'seg:FE', a: F, b: E, step: 2 },
              { id: 'seg:FB', a: F, b: B, step: 2, cls: 'construction' }
            ],
            angles: [], polygons: []
          };
        }
      },

      'III.7': {
        defaults: { F: { x: 335, y: 215 } },
        build(f) {
          const E = { x: 280, y: 215 }, r = 130;
          const A = { x: E.x - r, y: E.y }, D = { x: E.x + r, y: E.y };
          const xF = Math.max(E.x + 25, Math.min(D.x - 25, f.F.x));
          const F = { x: xF, y: E.y };
          const B = { x: E.x + r * Math.cos(-2.1), y: E.y + r * Math.sin(-2.1) };
          const C = { x: E.x + r * Math.cos(-1.35), y: E.y + r * Math.sin(-1.35) };
          const G = { x: E.x + r * Math.cos(-0.65), y: E.y + r * Math.sin(-0.65) };
          const H = { x: E.x + r * Math.cos(0.65), y: E.y + r * Math.sin(0.65) };
          return {
            broken: false, warnings: [],
            metrics: `FA(${dist(F,A).toFixed(0)}) > FB(${dist(F,B).toFixed(0)}) > FC(${dist(F,C).toFixed(0)}) > FG(${dist(F,G).toFixed(0)}) > FD(${dist(F,D).toFixed(0)})`,
            points: [
              { id: 'pt:E', key: 'E', ...E, step: 1, dx: 0, dy: 18 },
              { id: 'pt:A', key: 'A', ...A, step: 1, dx: -16, dy: 4 },
              { id: 'pt:D', key: 'D', ...D, step: 1, dx: 12, dy: 4 },
              { id: 'pt:F', key: 'F', ...F, draggable: true, step: 1, dx: 0, dy: 18 },
              { id: 'pt:B', key: 'B', ...B, step: 1, dx: -12, dy: -12 },
              { id: 'pt:C', key: 'C', ...C, step: 1, dx: 0, dy: -14 },
              { id: 'pt:G', key: 'G', ...G, step: 1, dx: 12, dy: -8 },
              { id: 'pt:H', key: 'H', ...H, step: 3, dx: 12, dy: 12 }
            ],
            circles: [{ id: 'circle:E,A|ABCD', label: 'ABCD', cx: E.x, cy: E.y, r, step: 1 }],
            segments: [
              { id: 'seg:AD', a: A, b: D, step: 1 },
              { id: 'seg:FB', a: F, b: B, step: 1 },
              { id: 'seg:FC', a: F, b: C, step: 1 },
              { id: 'seg:FG', a: F, b: G, step: 1 },
              { id: 'seg:FH', a: F, b: H, step: 3 },
              { id: 'seg:EB', a: E, b: B, step: 2, cls: 'construction' },
              { id: 'seg:EC', a: E, b: C, step: 2, cls: 'construction' },
              { id: 'seg:EG', a: E, b: G, step: 2, cls: 'construction' },
              { id: 'seg:EH', a: E, b: H, step: 3, cls: 'construction' }
            ],
            angles: [
              { id: 'angle:BEF', vertex: E, p1: B, p2: F, r: 24, arcs: 1, step: 2 },
              { id: 'angle:GEF', vertex: E, p1: G, p2: F, r: 22, arcs: 1, step: 3 },
              { id: 'angle:HEF', vertex: E, p1: F, p2: H, r: 22, arcs: 1, step: 3 }
            ],
            polygons: [
              { id: 'tri:BEF', pts: [B, E, F], step: 2 },
              { id: 'tri:GEF', pts: [G, E, F], step: 3 },
              { id: 'tri:HEF', pts: [H, E, F], step: 3 }
            ]
          };
        }
      },

      'III.8': {
        defaults: { D: { x: 485, y: 215 } },
        build(f) {
          const M = { x: 240, y: 215 }, r = 115;
          const D = { x: Math.max(M.x + r + 55, Math.min(520, f.D.x)), y: M.y };
          const A = { x: M.x - r, y: M.y }, G = { x: M.x + r, y: M.y };
          const E = { x: M.x + r * Math.cos(-2.1), y: M.y + r * Math.sin(-2.1) };
          const F = { x: M.x + r * Math.cos(-1.5), y: M.y + r * Math.sin(-1.5) };
          const C = { x: M.x + r * Math.cos(-0.95), y: M.y + r * Math.sin(-0.95) };
          const K = { x: M.x + r * Math.cos(-0.55), y: M.y + r * Math.sin(-0.55) };
          const L = { x: M.x + r * Math.cos(0.55), y: M.y + r * Math.sin(0.55) };
          return {
            broken: false, warnings: [],
            metrics: `Vnější bod D: max DA = ${dist(D,A).toFixed(0)}, min DG = ${dist(D,G).toFixed(0)}`,
            points: [
              { id: 'pt:M', key: 'M', ...M, step: 2, dx: 0, dy: 18 },
              { id: 'pt:D', key: 'D', ...D, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:A', key: 'A', ...A, step: 1, dx: -16, dy: 4 },
              { id: 'pt:G', key: 'G', ...G, step: 1, dx: 10, dy: 16 },
              { id: 'pt:E', key: 'E', ...E, step: 1, dx: -12, dy: -12 },
              { id: 'pt:F', key: 'F', ...F, step: 1, dx: 0, dy: -14 },
              { id: 'pt:C', key: 'C', ...C, step: 1, dx: 10, dy: -12 },
              { id: 'pt:K', key: 'K', ...K, step: 2, dx: 12, dy: -8 },
              { id: 'pt:L', key: 'L', ...L, step: 3, dx: 12, dy: 12 }
            ],
            circles: [{ id: 'circle:M,A|ABC', label: 'ABC', cx: M.x, cy: M.y, r, step: 1 }],
            segments: [
              { id: 'seg:DA', a: D, b: A, step: 1 },
              { id: 'seg:DE', a: D, b: E, step: 1 },
              { id: 'seg:DF', a: D, b: F, step: 1 },
              { id: 'seg:DC', a: D, b: C, step: 1 },
              { id: 'seg:DK', a: D, b: K, step: 2 },
              { id: 'seg:DL', a: D, b: L, step: 3 },
              { id: 'seg:ME', a: M, b: E, step: 2, cls: 'construction' },
              { id: 'seg:MF', a: M, b: F, step: 2, cls: 'construction' },
              { id: 'seg:MK', a: M, b: K, step: 2, cls: 'construction' },
              { id: 'seg:ML', a: M, b: L, step: 3, cls: 'construction' }
            ],
            angles: [
              { id: 'angle:KMD', vertex: M, p1: K, p2: D, r: 22, arcs: 1, step: 3 },
              { id: 'angle:LMD', vertex: M, p1: D, p2: L, r: 22, arcs: 1, step: 3 }
            ],
            polygons: [
              { id: 'tri:EMD', pts: [E, M, D], step: 2 },
              { id: 'tri:KMD', pts: [K, M, D], step: 3 },
              { id: 'tri:LMD', pts: [L, M, D], step: 3 }
            ]
          };
        }
      },

      'III.9': {
        defaults: {},
        build(f) {
          const D = { x: 280, y: 215 }, r = 130;
          const A = { x: D.x + r * Math.cos(-2.4), y: D.y + r * Math.sin(-2.4) };
          const B = { x: D.x + r * Math.cos(-1.5), y: D.y + r * Math.sin(-1.5) };
          const C = { x: D.x + r * Math.cos(-0.6), y: D.y + r * Math.sin(-0.6) };
          const E = { x: (A.x + B.x) / 2, y: (A.y + B.y) / 2 };
          const F = { x: (B.x + C.x) / 2, y: (B.y + C.y) / 2 };
          const dE = norm(sub(E, D)), dF = norm(sub(F, D));
          const G = add(D, scale(dE, r)), K = add(D, scale(dE, -r));
          const H = add(D, scale(dF, r)), L = add(D, scale(dF, -r));
          return {
            broken: false, warnings: [],
            metrics: '|DA| = |DB| = |DC| ⇒ průsečík os tětiv GK a HL je střed D',
            points: [
              { id: 'pt:D', key: 'D', ...D, step: 1, dx: 0, dy: 18 },
              { id: 'pt:A', key: 'A', ...A, step: 1, dx: -14, dy: -8 },
              { id: 'pt:B', key: 'B', ...B, step: 1, dx: 0, dy: -14 },
              { id: 'pt:C', key: 'C', ...C, step: 1, dx: 12, dy: -8 },
              { id: 'pt:E', key: 'E', ...E, step: 2, dx: -14, dy: -8 },
              { id: 'pt:F', key: 'F', ...F, step: 2, dx: 12, dy: -8 },
              { id: 'pt:G', key: 'G', ...G, step: 2, dx: -12, dy: -12 },
              { id: 'pt:K', key: 'K', ...K, step: 2, dx: 10, dy: 14 },
              { id: 'pt:H', key: 'H', ...H, step: 2, dx: 12, dy: -12 },
              { id: 'pt:L', key: 'L', ...L, step: 2, dx: -14, dy: 14 }
            ],
            circles: [{ id: 'circle:D,A|ABC', label: 'ABC', cx: D.x, cy: D.y, r, step: 1 }],
            segments: [
              { id: 'seg:DA', a: D, b: A, step: 1 },
              { id: 'seg:DB', a: D, b: B, step: 1 },
              { id: 'seg:DC', a: D, b: C, step: 1 },
              { id: 'seg:AB', a: A, b: B, step: 2 },
              { id: 'seg:BC', a: B, b: C, step: 2 },
              { id: 'seg:GK', a: G, b: K, step: 2, cls: 'construction' },
              { id: 'seg:HL', a: H, b: L, step: 2, cls: 'construction' }
            ],
            angles: [
              { id: 'angle:DEA', vertex: E, p1: D, p2: A, r: 16, right: true, step: 2 },
              { id: 'angle:DFC', vertex: F, p1: D, p2: C, r: 16, right: true, step: 2 }
            ],
            polygons: [
              { id: 'tri:ADE', pts: [A, D, E], step: 2 },
              { id: 'tri:BDE', pts: [B, D, E], step: 2 }
            ]
          };
        }
      },

      'III.10': {
        defaults: {},
        build(f) {
          const O1 = { x: 240, y: 215 }, r1 = 105;
          const O2 = { x: 325, y: 215 }, r2 = 105;
          const inter = circleIntersections(O1, r1, O2, r2);
          const B = inter[0].y < inter[1].y ? inter[0] : inter[1];
          const H = inter[0].y < inter[1].y ? inter[1] : inter[0];
          const G = { x: 282, y: 170 };
          const P = { x: 240, y: 215 };
          return {
            broken: false, warnings: [],
            metrics: 'Kdyby měly 3 průsečíky (B, G, H), měly by společný střed P — spor s III.5!',
            points: [
              { id: 'pt:P', key: 'P', ...P, step: 2, dx: -14, dy: 14 },
              { id: 'pt:B', key: 'B', ...B, step: 1, dx: 0, dy: -14 },
              { id: 'pt:G', key: 'G', ...G, step: 1, dx: 12, dy: 0 },
              { id: 'pt:H', key: 'H', ...H, step: 1, dx: 0, dy: 18 }
            ],
            circles: [
              { id: 'circle:O1|ABC', label: 'ABC', cx: O1.x, cy: O1.y, r: r1, step: 1 },
              { id: 'circle:O2|DEF', label: 'DEF', cx: O2.x, cy: O2.y, r: r2, step: 1 }
            ],
            segments: [
              { id: 'seg:BG', a: B, b: G, step: 2 },
              { id: 'seg:BH', a: B, b: H, step: 2 },
              { id: 'seg:PB', a: P, b: B, step: 2, cls: 'construction' },
              { id: 'seg:PG', a: P, b: G, step: 2, cls: 'construction' },
              { id: 'seg:PH', a: P, b: H, step: 2, cls: 'construction' }
            ],
            angles: [], polygons: []
          };
        }
      },

      'III.11': {
        defaults: {},
        build(f) {
          const F = { x: 285, y: 215 }, r1 = 125;
          const G = { x: 240, y: 215 }, r2 = 80;
          const A = { x: F.x - r1, y: F.y };
          const H = { x: G.x - r2, y: G.y }; // same as A in truth; show diagram
          const D = { x: G.x + r2, y: G.y }, B = { x: F.x + r1, y: F.y };
          return {
            broken: false, warnings: [],
            metrics: 'Střednice FG prodloužená prochází bodem vnitřního dotyku A (FA = FG + GA)',
            points: [
              { id: 'pt:A', key: 'A', ...A, step: 1, dx: -16, dy: 4 },
              { id: 'pt:G', key: 'G', ...G, step: 1, dx: 0, dy: 18 },
              { id: 'pt:F', key: 'F', ...F, step: 1, dx: 0, dy: 18 },
              { id: 'pt:D', key: 'D', ...D, step: 2, dx: 10, dy: 14 },
              { id: 'pt:B', key: 'B', ...B, step: 2, dx: 12, dy: 4 }
            ],
            circles: [
              { id: 'circle:F,A|ABC', label: 'ABC', cx: F.x, cy: F.y, r: r1, step: 1 },
              { id: 'circle:G,A|ADE', label: 'ADE', cx: G.x, cy: G.y, r: r2, step: 1 }
            ],
            segments: [
              { id: 'seg:FG', a: F, b: G, step: 1 },
              { id: 'seg:FA', a: F, b: A, step: 2 },
              { id: 'seg:GA', a: G, b: A, step: 2 },
              { id: 'seg:AB', a: A, b: B, step: 2, cls: 'construction' }
            ],
            angles: [], polygons: []
          };
        }
      },

      'III.12': {
        defaults: {},
        build(f) {
          const F = { x: 185, y: 215 }, r1 = 90;
          const G = { x: 365, y: 215 }, r2 = 90;
          const A = { x: 275, y: 215 };
          const C = { x: 275, y: 175 };
          return {
            broken: false, warnings: [],
            metrics: 'Střednice FG prochází bodem vnějšího dotyku A (FG = FA + AG)',
            points: [
              { id: 'pt:F', key: 'F', ...F, step: 1, dx: 0, dy: 18 },
              { id: 'pt:G', key: 'G', ...G, step: 1, dx: 0, dy: 18 },
              { id: 'pt:A', key: 'A', ...A, step: 1, dx: 0, dy: -14 },
              { id: 'pt:C', key: 'C', ...C, step: 2, dx: 0, dy: -14, subtle: true }
            ],
            circles: [
              { id: 'circle:F,A|ABC', label: 'ABC', cx: F.x, cy: F.y, r: r1, step: 1 },
              { id: 'circle:G,A|ADE', label: 'ADE', cx: G.x, cy: G.y, r: r2, step: 1 }
            ],
            segments: [
              { id: 'seg:FG', a: F, b: G, step: 1 },
              { id: 'seg:FA', a: F, b: A, step: 2 },
              { id: 'seg:AG', a: A, b: G, step: 2 }
            ],
            angles: [], polygons: []
          };
        }
      },

      'III.13': {
        defaults: {},
        build(f) {
          const G = { x: 295, y: 215 }, r1 = 120;
          const H = { x: 255, y: 215 }, r2 = 80;
          const B = { x: G.x - r1, y: G.y };
          const D = { x: G.x + r1, y: G.y };
          const A = { x: 185, y: 165 }, C = { x: 185, y: 265 };
          return {
            broken: false, warnings: [],
            metrics: 'Dvě kružnice se nemohou dotýkat ve více než jednom bodě (ani zevnitř, ani zvenku)',
            points: [
              { id: 'pt:G', key: 'G', ...G, step: 2, dx: 0, dy: 18 },
              { id: 'pt:H', key: 'H', ...H, step: 2, dx: 0, dy: 18 },
              { id: 'pt:B', key: 'B', ...B, step: 1, dx: -16, dy: 4 },
              { id: 'pt:D', key: 'D', ...D, step: 1, dx: 12, dy: 4 },
              { id: 'pt:A', key: 'A', ...A, step: 3, dx: -12, dy: -8, subtle: true },
              { id: 'pt:C', key: 'C', ...C, step: 3, dx: -12, dy: 14, subtle: true }
            ],
            circles: [
              { id: 'circle:G,B|ABDC', label: 'ABDC', cx: G.x, cy: G.y, r: r1, step: 1 },
              { id: 'circle:H,B|EBFD', label: 'EBFD', cx: H.x, cy: H.y, r: r2, step: 1 }
            ],
            segments: [
              { id: 'seg:GH', a: G, b: H, step: 2 },
              { id: 'seg:BD', a: B, b: D, step: 2, cls: 'construction' },
              { id: 'seg:AC', a: A, b: C, step: 3, cls: 'construction' }
            ],
            angles: [], polygons: []
          };
        }
      },

      'III.14': {
        defaults: { A: { x: 175, y: 145 } },
        build(f) {
          const E = { x: 280, y: 215 }, r = 130;
          const d = Math.max(35, Math.min(105, Math.abs(f.A.x - E.x)));
          const half = Math.sqrt(Math.max(100, r * r - d * d));
          const A = { x: E.x - d, y: E.y - half }, B = { x: E.x - d, y: E.y + half };
          const C = { x: E.x + d, y: E.y - half }, D = { x: E.x + d, y: E.y + half };
          const F = { x: E.x - d, y: E.y }, G = { x: E.x + d, y: E.y };
          return {
            broken: false, warnings: [],
            metrics: `|AB| = |CD| = ${(2*half).toFixed(0)} ⇔ |EF| = |EG| = ${d.toFixed(0)}`,
            points: [
              { id: 'pt:E', key: 'E', ...E, step: 2, dx: 0, dy: 18 },
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: -14, dy: -10 },
              { id: 'pt:B', key: 'B', ...B, step: 1, dx: -14, dy: 14 },
              { id: 'pt:C', key: 'C', ...C, step: 1, dx: 12, dy: -10 },
              { id: 'pt:D', key: 'D', ...D, step: 1, dx: 12, dy: 14 },
              { id: 'pt:F', key: 'F', ...F, step: 2, dx: -14, dy: 4 },
              { id: 'pt:G', key: 'G', ...G, step: 2, dx: 12, dy: 4 }
            ],
            circles: [{ id: 'circle:E,A|ABDC', label: 'ABDC', cx: E.x, cy: E.y, r, step: 1 }],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:CD', a: C, b: D, step: 1 },
              { id: 'seg:EF', a: E, b: F, step: 2 },
              { id: 'seg:EG', a: E, b: G, step: 2 },
              { id: 'seg:AE', a: A, b: E, step: 2, cls: 'construction' },
              { id: 'seg:EC', a: E, b: C, step: 2, cls: 'construction' }
            ],
            angles: [
              { id: 'angle:EFA', vertex: F, p1: E, p2: A, r: 16, right: true, step: 2 },
              { id: 'angle:EGC', vertex: G, p1: C, p2: E, r: 16, right: true, step: 2 }
            ],
            polygons: [
              { id: 'tri:AEF', pts: [A, E, F], step: 3 },
              { id: 'tri:CEG', pts: [C, E, G], step: 3 }
            ]
          };
        }
      },

      'III.15': {
        defaults: { B: { x: 215, y: 110 } },
        build(f) {
          const E = { x: 280, y: 215 }, r = 130;
          const A = { x: E.x, y: E.y - r }, D = { x: E.x, y: E.y + r };
          const d1 = 42, d2 = 88;
          const h1 = Math.sqrt(r * r - d1 * d1), h2 = Math.sqrt(r * r - d2 * d2);
          const B = { x: E.x - d1, y: E.y - h1 }, C = { x: E.x - d1, y: E.y + h1 };
          const F = { x: E.x + d2, y: E.y - h2 }, G = { x: E.x + d2, y: E.y + h2 };
          const H = { x: E.x - d1, y: E.y }, K = { x: E.x + d2, y: E.y };
          const L = { x: E.x + d1, y: E.y };
          const M = { x: E.x + d1, y: E.y - h1 }, N = { x: E.x + d1, y: E.y + h1 };
          return {
            broken: false, warnings: [],
            metrics: `AD(${(2*r).toFixed(0)}) > BC(${(2*h1).toFixed(0)}) > FG(${(2*h2).toFixed(0)}) (bližší středu je delší)`,
            points: [
              { id: 'pt:E', key: 'E', ...E, step: 1, dx: 0, dy: 18 },
              { id: 'pt:A', key: 'A', ...A, step: 1, dx: 0, dy: -14 },
              { id: 'pt:D', key: 'D', ...D, step: 1, dx: 0, dy: 18 },
              { id: 'pt:B', key: 'B', ...B, step: 1, dx: -14, dy: -8 },
              { id: 'pt:C', key: 'C', ...C, step: 1, dx: -14, dy: 14 },
              { id: 'pt:F', key: 'F', ...F, step: 1, dx: 12, dy: -8 },
              { id: 'pt:G', key: 'G', ...G, step: 1, dx: 12, dy: 14 },
              { id: 'pt:H', key: 'H', ...H, step: 2, dx: -14, dy: 4 },
              { id: 'pt:K', key: 'K', ...K, step: 2, dx: 12, dy: 4 },
              { id: 'pt:L', key: 'L', ...L, step: 2, dx: 8, dy: 14 },
              { id: 'pt:M', key: 'M', ...M, step: 2, dx: 10, dy: -10 },
              { id: 'pt:N', key: 'N', ...N, step: 2, dx: 10, dy: 14 }
            ],
            circles: [{ id: 'circle:E,A|ABCD', label: 'ABCD', cx: E.x, cy: E.y, r, step: 1 }],
            segments: [
              { id: 'seg:AD', a: A, b: D, step: 1 },
              { id: 'seg:BC', a: B, b: C, step: 1 },
              { id: 'seg:FG', a: F, b: G, step: 1 },
              { id: 'seg:EH', a: E, b: H, step: 2 },
              { id: 'seg:EK', a: E, b: K, step: 2 },
              { id: 'seg:MN', a: M, b: N, step: 2, cls: 'construction' },
              { id: 'seg:EM', a: E, b: M, step: 3, cls: 'construction' },
              { id: 'seg:EN', a: E, b: N, step: 3, cls: 'construction' },
              { id: 'seg:EF', a: E, b: F, step: 3, cls: 'construction' },
              { id: 'seg:EG', a: E, b: G, step: 3, cls: 'construction' }
            ],
            angles: [
              { id: 'angle:EHB', vertex: H, p1: E, p2: B, r: 16, right: true, step: 2 },
              { id: 'angle:EKF', vertex: K, p1: F, p2: E, r: 16, right: true, step: 2 }
            ],
            polygons: [
              { id: 'tri:EMN', pts: [E, M, N], step: 3 },
              { id: 'tri:EFG', pts: [E, F, G], step: 3 }
            ]
          };
        }
      },

      'III.16': {
        defaults: { E: { x: 405, y: 110 } },
        build(f) {
          const D = { x: 250, y: 230 }, r = 115;
          const A = { x: D.x, y: D.y - r }, B = { x: D.x, y: D.y + r };
          const E = { x: A.x + 150, y: A.y };
          const C = { x: D.x + r * Math.cos(-0.8), y: D.y + r * Math.sin(-0.8) };
          const F = { x: A.x + 125, y: A.y + 42 };
          const G = { x: D.x + 75, y: D.y - 35 };
          return {
            broken: false, warnings: [],
            metrics: 'Kolmice AE na průměr AB padá celá mimo kružnici; rohovinový úhel < libovolný ostrý úhel',
            points: [
              { id: 'pt:D', key: 'D', ...D, step: 1, dx: -16, dy: 4 },
              { id: 'pt:A', key: 'A', ...A, step: 1, dx: -14, dy: -10 },
              { id: 'pt:B', key: 'B', ...B, step: 1, dx: 0, dy: 18 },
              { id: 'pt:E', key: 'E', ...E, step: 2, dx: 12, dy: -4 },
              { id: 'pt:C', key: 'C', ...C, step: 2, dx: 12, dy: -8 },
              { id: 'pt:F', key: 'F', ...F, step: 3, dx: 12, dy: 4, subtle: true },
              { id: 'pt:G', key: 'G', ...G, step: 3, dx: 10, dy: 12, subtle: true }
            ],
            circles: [{ id: 'circle:D,A|ABC', label: 'ABC', cx: D.x, cy: D.y, r, step: 1 }],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:AE', a: A, b: E, step: 2 },
              { id: 'seg:DC', a: D, b: C, step: 2, cls: 'construction' },
              { id: 'seg:AF', a: A, b: F, step: 3, cls: 'construction' },
              { id: 'seg:DG', a: D, b: G, step: 3, cls: 'construction' }
            ],
            angles: [
              { id: 'angle:DAE', vertex: A, p1: E, p2: D, r: 20, right: true, step: 2 }
            ],
            polygons: [{ id: 'tri:DAC', pts: [D, A, C], step: 2 }]
          };
        }
      },

      'III.17': {
        defaults: { A: { x: 465, y: 215 } },
        build(f) {
          const E = { x: 225, y: 215 }, r = 85;
          const A = { x: Math.max(E.x + r + 20, Math.min(515, f.A.x)), y: Math.max(80, Math.min(350, f.A.y)) };
          const dEA = dist(E, A);
          const broken = dEA <= r + 4;
          const u = norm(sub(A, E));
          const D = add(E, scale(u, r));
          const perp = { x: -u.y, y: u.x };
          const h = Math.sqrt(Math.max(0, dEA * dEA - r * r));
          const F = add(D, scale(perp, -h));
          const B = add(E, scale(norm(sub(F, E)), r));
          return {
            broken,
            warnings: broken ? ['Porušena podmínka III.17: bod A leží uvnitř nebo na kružnici — tečna z vnějšího bodu neexistuje.'] : [],
            metrics: `|EA| = ${dEA.toFixed(0)}, r = ${r}, délka tečny |AB| = ${dist(A, B).toFixed(0)}`,
            points: [
              { id: 'pt:E', key: 'E', ...E, step: 2, dx: -14, dy: 16 },
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D', ...D, step: 2, dx: 4, dy: 16 },
              { id: 'pt:F', key: 'F', ...F, step: 2, dx: 10, dy: -10 },
              { id: 'pt:B', key: 'B', ...B, step: 3, dx: -8, dy: -14 }
            ],
            circles: [
              { id: 'circle:E,D|BCD', label: 'BCD', cx: E.x, cy: E.y, r, step: 1 },
              { id: 'circle:E,A|AFG', label: 'AFG', cx: E.x, cy: E.y, r: dEA, step: 2, cls: 'construction' }
            ],
            segments: [
              { id: 'seg:AE', a: A, b: E, step: 2 },
              { id: 'seg:DF', a: D, b: F, step: 2, cls: 'construction' },
              { id: 'seg:EF', a: E, b: F, step: 2, cls: 'construction' },
              { id: 'seg:AB', a: A, b: B, step: 3 }
            ],
            angles: [
              { id: 'angle:EDF', vertex: D, p1: E, p2: F, r: 16, right: true, step: 2 },
              { id: 'angle:EBA', vertex: B, p1: A, p2: E, r: 16, right: true, step: 3 }
            ],
            polygons: [
              { id: 'tri:EDF', pts: [E, D, F], step: 3 },
              { id: 'tri:EBA', pts: [E, B, A], step: 3 }
            ]
          };
        }
      },

      'III.18': {
        defaults: { C: { x: 280, y: 100 } },
        build(f) {
          const F = { x: 280, y: 225 }, r = 115;
          const a = Math.atan2(f.C.y - F.y, f.C.x - F.x);
          const C = { x: F.x + r * Math.cos(a), y: F.y + r * Math.sin(a) };
          const rad = norm(sub(C, F));
          const tan = { x: -rad.y, y: rad.x };
          const D = add(C, scale(tan, -135)), E = add(C, scale(tan, 135));
          const G = add(C, scale(tan, 65));
          const B = add(F, scale(norm(sub(G, F)), r));
          return {
            broken: false, warnings: [],
            metrics: '∠FCE = 90° (spojnice středu F s bodem dotyku C je kolmá na tečnu DE)',
            points: [
              { id: 'pt:F', key: 'F', ...F, step: 2, dx: 0, dy: 18 },
              { id: 'pt:C', key: 'C', ...C, draggable: true, step: 1, dx: 0, dy: -14 },
              { id: 'pt:D', key: 'D', ...D, step: 1, dx: -12, dy: -10 },
              { id: 'pt:E', key: 'E', ...E, step: 1, dx: 12, dy: -10 },
              { id: 'pt:G', key: 'G', ...G, step: 3, dx: 10, dy: -10, subtle: true },
              { id: 'pt:B', key: 'B', ...B, step: 3, dx: 12, dy: 8, subtle: true }
            ],
            circles: [{ id: 'circle:F,C|ABC', label: 'ABC', cx: F.x, cy: F.y, r, step: 1 }],
            segments: [
              { id: 'seg:DE', a: D, b: E, step: 1 },
              { id: 'seg:FC', a: F, b: C, step: 2 },
              { id: 'seg:FG', a: F, b: G, step: 3, cls: 'construction' }
            ],
            angles: [
              { id: 'angle:FCE', vertex: C, p1: E, p2: F, r: 20, right: true, step: 2 }
            ],
            polygons: [{ id: 'tri:FCG', pts: [F, C, G], step: 3 }]
          };
        }
      },

      'III.19': {
        defaults: {},
        build(f) {
          const O = { x: 280, y: 225 }, r = 115;
          const C = { x: O.x, y: O.y - r };
          const A = { x: O.x, y: O.y + r };
          const D = { x: C.x - 140, y: C.y }, E = { x: C.x + 140, y: C.y };
          const F = { x: O.x + 36, y: O.y - 10 };
          return {
            broken: false, warnings: [],
            metrics: 'Kolmice CA z bodu dotyku C na tečnu DE obsahuje střed kružnice',
            points: [
              { id: 'pt:C', key: 'C', ...C, step: 1, dx: 0, dy: -14 },
              { id: 'pt:A', key: 'A', ...A, step: 1, dx: 0, dy: 18 },
              { id: 'pt:D', key: 'D', ...D, step: 1, dx: -12, dy: -10 },
              { id: 'pt:E', key: 'E', ...E, step: 1, dx: 12, dy: -10 },
              { id: 'pt:F', key: 'F', ...F, step: 2, dx: 12, dy: 4, subtle: true }
            ],
            circles: [{ id: 'circle:O,C|ABC', label: 'ABC', cx: O.x, cy: O.y, r, step: 1 }],
            segments: [
              { id: 'seg:DE', a: D, b: E, step: 1 },
              { id: 'seg:CA', a: C, b: A, step: 1 },
              { id: 'seg:CF', a: C, b: F, step: 2, cls: 'construction' }
            ],
            angles: [
              { id: 'angle:ACE', vertex: C, p1: E, p2: A, r: 20, right: true, step: 1 },
              { id: 'angle:FCE', vertex: C, p1: E, p2: F, r: 26, arcs: 1, step: 2 }
            ],
            polygons: []
          };
        }
      },

      'III.20': {
        defaults: { A: { x: 255, y: 85 }, B: { x: 175, y: 290 }, C: { x: 385, y: 290 } },
        build(f) {
          const E = { x: 280, y: 215 }, r = 130;
          const onC = (p) => { const a = Math.atan2(p.y - E.y, p.x - E.x); return { x: E.x + r * Math.cos(a), y: E.y + r * Math.sin(a) }; };
          const A = onC(f.A), B = onC(f.B), C = onC(f.C);
          const F = add(E, scale(norm(sub(E, A)), r));
          const angAt = (V, P, Q) => {
            const v1 = norm(sub(P, V)), v2 = norm(sub(Q, V));
            return Math.acos(Math.max(-1, Math.min(1, v1.x * v2.x + v1.y * v2.y))) * 180 / Math.PI;
          };
          const aBAC = angAt(A, B, C), aBEC = angAt(E, B, C);
          return {
            broken: false, warnings: [],
            metrics: `Středový ∠BEC = ${aBEC.toFixed(1)}° = 2 × obvodový ∠BAC (${aBAC.toFixed(1)}°)`,
            points: [
              { id: 'pt:E', key: 'E', ...E, step: 1, dx: -16, dy: 4 },
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: 0, dy: -14 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: -14, dy: 12 },
              { id: 'pt:C', key: 'C', ...C, draggable: true, step: 1, dx: 12, dy: 12 },
              { id: 'pt:F', key: 'F', ...F, step: 2, dx: 0, dy: 18 }
            ],
            circles: [{ id: 'circle:E,A|ABC', label: 'ABC', cx: E.x, cy: E.y, r, step: 1 }],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:AC', a: A, b: C, step: 1 },
              { id: 'seg:EB', a: E, b: B, step: 1 },
              { id: 'seg:EC', a: E, b: C, step: 1 },
              { id: 'seg:AF', a: A, b: F, step: 2, cls: 'construction' }
            ],
            angles: [
              { id: 'angle:BAC', vertex: A, p1: B, p2: C, r: 28, arcs: 1, step: 1 },
              { id: 'angle:BEC', vertex: E, p1: B, p2: C, r: 24, arcs: 2, step: 1 },
              { id: 'angle:BEF', vertex: E, p1: B, p2: F, r: 30, arcs: 1, step: 2 },
              { id: 'angle:FEC', vertex: E, p1: F, p2: C, r: 30, arcs: 1, step: 2 }
            ],
            polygons: [
              { id: 'tri:EAB', pts: [E, A, B], step: 2 },
              { id: 'tri:EAC', pts: [E, A, C], step: 2 }
            ]
          };
        }
      },

      'III.21': {
        defaults: { A: { x: 210, y: 105 }, E: { x: 345, y: 105 } },
        build(f) {
          const F = { x: 280, y: 215 }, r = 130;
          const onC = (p) => { const a = Math.atan2(p.y - F.y, p.x - F.x); return { x: F.x + r * Math.cos(a), y: F.y + r * Math.sin(a) }; };
          const B = { x: F.x - 105, y: F.y + 76 }, D = { x: F.x + 105, y: F.y + 76 };
          const A = onC(f.A), E = onC(f.E);
          const angAt = (V, P, Q) => {
            const v1 = norm(sub(P, V)), v2 = norm(sub(Q, V));
            return Math.acos(Math.max(-1, Math.min(1, v1.x * v2.x + v1.y * v2.y))) * 180 / Math.PI;
          };
          return {
            broken: false, warnings: [],
            metrics: `∠BAD = ${angAt(A,B,D).toFixed(1)}° = ∠BED = ${angAt(E,B,D).toFixed(1)}° (= ½ ∠BFD)`,
            points: [
              { id: 'pt:F', key: 'F', ...F, step: 2, dx: 0, dy: -14 },
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: -12, dy: -12 },
              { id: 'pt:E', key: 'E', ...E, draggable: true, step: 1, dx: 12, dy: -12 },
              { id: 'pt:B', key: 'B', ...B, step: 1, dx: -16, dy: 10 },
              { id: 'pt:D', key: 'D', ...D, step: 1, dx: 12, dy: 10 }
            ],
            circles: [{ id: 'circle:F,A|ABCD', label: 'ABCD', cx: F.x, cy: F.y, r, step: 1 }],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:AD', a: A, b: D, step: 1 },
              { id: 'seg:EB', a: E, b: B, step: 1 },
              { id: 'seg:ED', a: E, b: D, step: 1 },
              { id: 'seg:BD', a: B, b: D, step: 1, cls: 'construction' },
              { id: 'seg:FB', a: F, b: B, step: 2, cls: 'construction' },
              { id: 'seg:FD', a: F, b: D, step: 2, cls: 'construction' }
            ],
            angles: [
              { id: 'angle:BAD', vertex: A, p1: B, p2: D, r: 24, arcs: 1, step: 1 },
              { id: 'angle:BED', vertex: E, p1: B, p2: D, r: 24, arcs: 1, step: 1 },
              { id: 'angle:BFD', vertex: F, p1: B, p2: D, r: 24, arcs: 2, step: 2 }
            ],
            polygons: []
          };
        }
      },

      'III.22': {
        defaults: { A: { x: 215, y: 100 }, B: { x: 160, y: 245 }, C: { x: 325, y: 335 }, D: { x: 400, y: 165 } },
        build(f) {
          const O = { x: 280, y: 215 }, r = 130;
          const onC = (p) => { const a = Math.atan2(p.y - O.y, p.x - O.x); return { x: O.x + r * Math.cos(a), y: O.y + r * Math.sin(a) }; };
          const A = onC(f.A), B = onC(f.B), C = onC(f.C), D = onC(f.D);
          const angAt = (V, P, Q) => {
            const v1 = norm(sub(P, V)), v2 = norm(sub(Q, V));
            return Math.acos(Math.max(-1, Math.min(1, v1.x * v2.x + v1.y * v2.y))) * 180 / Math.PI;
          };
          const aB = angAt(B, A, C), aD = angAt(D, A, C);
          return {
            broken: false, warnings: [],
            metrics: `∠ABC (${aB.toFixed(1)}°) + ∠ADC (${aD.toFixed(1)}°) = ${(aB+aD).toFixed(1)}° = 2R`,
            points: [
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: -10, dy: -12 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: -16, dy: 6 },
              { id: 'pt:C', key: 'C', ...C, draggable: true, step: 1, dx: 8, dy: 16 },
              { id: 'pt:D', key: 'D', ...D, draggable: true, step: 1, dx: 14, dy: -4 }
            ],
            circles: [{ id: 'circle:O,A|ABCD', label: 'ABCD', cx: O.x, cy: O.y, r, step: 1 }],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:BC', a: B, b: C, step: 1 },
              { id: 'seg:CD', a: C, b: D, step: 1 },
              { id: 'seg:DA', a: D, b: A, step: 1 },
              { id: 'seg:AC', a: A, b: C, step: 2, cls: 'construction' },
              { id: 'seg:BD', a: B, b: D, step: 2, cls: 'construction' }
            ],
            angles: [
              { id: 'angle:ABC', vertex: B, p1: A, p2: C, r: 22, arcs: 1, step: 1 },
              { id: 'angle:ADC', vertex: D, p1: C, p2: A, r: 22, arcs: 2, step: 1 },
              { id: 'angle:CAB', vertex: A, p1: B, p2: C, r: 20, arcs: 1, step: 2 },
              { id: 'angle:BDC', vertex: D, p1: B, p2: C, r: 20, arcs: 1, step: 2 }
            ],
            polygons: [{ id: 'tri:ABCD', pts: [A, B, C, D], step: 1 }]
          };
        }
      },

      'III.23': {
        defaults: {},
        build(f) {
          const A = { x: 145, y: 275 }, B = { x: 415, y: 275 };
          const C = { x: 280, y: 155 }, D = { x: 350, y: 135 };
          return {
            broken: false, warnings: [],
            metrics: 'Dvě podobné nerovné úseče na téže AB na téže straně vedou k ∠ACB = ∠ADB (spor s I.16)!',
            points: [
              { id: 'pt:A', key: 'A', ...A, step: 1, dx: -14, dy: 12 },
              { id: 'pt:B', key: 'B', ...B, step: 1, dx: 12, dy: 12 },
              { id: 'pt:C', key: 'C', ...C, step: 2, dx: -12, dy: -12 },
              { id: 'pt:D', key: 'D', ...D, step: 2, dx: 12, dy: -12 }
            ],
            circles: [
              { id: 'circle:O1|ACB', label: 'ACB', cx: 280, cy: 295, r: 140, step: 1 },
              { id: 'circle:O2|ADB', label: 'ADB', cx: 280, cy: 245, r: 138, step: 1, cls: 'construction' }
            ],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:AC', a: A, b: C, step: 2 },
              { id: 'seg:AD', a: A, b: D, step: 2 },
              { id: 'seg:CB', a: C, b: B, step: 2 },
              { id: 'seg:DB', a: D, b: B, step: 2 }
            ],
            angles: [
              { id: 'angle:ACB', vertex: C, p1: A, p2: B, r: 22, arcs: 1, step: 2 },
              { id: 'angle:ADB', vertex: D, p1: A, p2: B, r: 22, arcs: 1, step: 2 }
            ],
            polygons: [{ id: 'tri:CBD', pts: [C, B, D], step: 2 }]
          };
        }
      },

      'III.24': {
        defaults: {},
        build(f) {
          const A = { x: 80, y: 265 }, B = { x: 250, y: 265 }, E = { x: 165, y: 160 };
          const C = { x: 310, y: 265 }, D = { x: 480, y: 265 }, F = { x: 395, y: 160 };
          return {
            broken: false, warnings: [],
            metrics: 'AB = CD a podobné úseče AEB ~ CFD ⇒ přiložením splynou (III.23) ⇒ AEB = CFD',
            points: [
              { id: 'pt:A', key: 'A', ...A, step: 1, dx: -12, dy: 14 },
              { id: 'pt:B', key: 'B', ...B, step: 1, dx: 10, dy: 14 },
              { id: 'pt:E', key: 'E', ...E, step: 1, dx: 0, dy: -14 },
              { id: 'pt:C', key: 'C', ...C, step: 1, dx: -12, dy: 14 },
              { id: 'pt:D', key: 'D', ...D, step: 1, dx: 10, dy: 14 },
              { id: 'pt:F', key: 'F', ...F, step: 1, dx: 0, dy: -14 }
            ],
            circles: [
              { id: 'circle:O1|AEB', label: 'AEB', cx: 165, cy: 255, r: 95, step: 1 },
              { id: 'circle:O2|CFD', label: 'CFD', cx: 395, cy: 255, r: 95, step: 1 }
            ],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:CD', a: C, b: D, step: 1 },
              { id: 'seg:AE', a: A, b: E, step: 2, cls: 'construction' },
              { id: 'seg:EB', a: E, b: B, step: 2, cls: 'construction' },
              { id: 'seg:CF', a: C, b: F, step: 2, cls: 'construction' },
              { id: 'seg:FD', a: F, b: D, step: 2, cls: 'construction' }
            ],
            angles: [
              { id: 'angle:AEB', vertex: E, p1: A, p2: B, r: 22, arcs: 1, step: 2 },
              { id: 'angle:CFD', vertex: F, p1: C, p2: D, r: 22, arcs: 1, step: 2 }
            ],
            polygons: []
          };
        }
      },

      'III.25': {
        defaults: { A: { x: 178, y: 173 }, B: { x: 280, y: 110 }, C: { x: 382, y: 173 } },
        build(f) {
          const A = f.A, B = f.B, C = f.C;
          const D = { x: (A.x + C.x) / 2, y: (A.y + C.y) / 2 };
          const det = 2 * (A.x * (B.y - C.y) + B.x * (C.y - A.y) + C.x * (A.y - B.y));
          const broken = Math.abs(det) < 250;
          const ux = broken ? 280 : ((A.x*A.x + A.y*A.y)*(B.y - C.y) + (B.x*B.x + B.y*B.y)*(C.y - A.y) + (C.x*C.x + C.y*C.y)*(A.y - B.y)) / det;
          const uy = broken ? 225 : ((A.x*A.x + A.y*A.y)*(C.x - B.x) + (B.x*B.x + B.y*B.y)*(A.x - C.x) + (C.x*C.x + C.y*C.y)*(B.x - A.x)) / det;
          const E = { x: ux, y: uy };
          const r = Math.min(220, dist(E, A));
          return {
            broken,
            warnings: broken ? ['Porušena podmínka III.25: body A, B, C leží téměř na jedné přímce — kruhová úseč degeneruje!'] : [],
            metrics: `Doplněná kružnice ze středu E: |EA| = |EB| = |EC| = r = ${r.toFixed(1)}`,
            points: [
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: -14, dy: -6 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: 0, dy: -14 },
              { id: 'pt:C', key: 'C', ...C, draggable: true, step: 1, dx: 12, dy: -6 },
              { id: 'pt:D', key: 'D', ...D, step: 2, dx: 10, dy: -10 },
              { id: 'pt:E', key: 'E', ...E, step: 3, dx: 12, dy: 6 }
            ],
            circles: [{ id: 'circle:E,A|ABC', label: 'ABC', cx: E.x, cy: E.y, r, step: 3, broken }],
            segments: [
              { id: 'seg:AC', a: A, b: C, step: 1 },
              { id: 'seg:BD', a: B, b: D, step: 2 },
              { id: 'seg:AB', a: A, b: B, step: 2 },
              { id: 'seg:AE', a: A, b: E, step: 3 },
              { id: 'seg:BE', a: B, b: E, step: 3 },
              { id: 'seg:EC', a: E, b: C, step: 3, cls: 'construction' }
            ],
            angles: [
              { id: 'angle:ABD', vertex: B, p1: A, p2: D, r: 22, arcs: 1, step: 2 },
              { id: 'angle:BAE', vertex: A, p1: E, p2: B, r: 22, arcs: 1, step: 3 }
            ],
            polygons: [{ id: 'tri:AEB', pts: [A, E, B], step: 3 }]
          };
        }
      },

      'III.26': {
        defaults: {},
        build(f) {
          const G = { x: 165, y: 215 }, H = { x: 395, y: 215 }, r = 95;
          const A = { x: G.x, y: G.y - r }, B = { x: G.x - 65, y: G.y + 69 }, C = { x: G.x + 65, y: G.y + 69 };
          const D = { x: H.x, y: H.y - r }, E = { x: H.x - 65, y: H.y + 69 }, F = { x: H.x + 65, y: H.y + 69 };
          return {
            broken: false, warnings: [],
            metrics: '∠BGC = ∠EHF a ∠BAC = ∠EDF ⇒ oblouk BC = oblouk EF',
            points: [
              { id: 'pt:G', key: 'G', ...G, step: 1, dx: -14, dy: -6 },
              { id: 'pt:A', key: 'A', ...A, step: 1, dx: 0, dy: -14 },
              { id: 'pt:B', key: 'B', ...B, step: 1, dx: -14, dy: 12 },
              { id: 'pt:C', key: 'C', ...C, step: 1, dx: 12, dy: 12 },
              { id: 'pt:H', key: 'H', ...H, step: 1, dx: -14, dy: -6 },
              { id: 'pt:D', key: 'D', ...D, step: 1, dx: 0, dy: -14 },
              { id: 'pt:E', key: 'E', ...E, step: 1, dx: -14, dy: 12 },
              { id: 'pt:F', key: 'F', ...F, step: 1, dx: 12, dy: 12 }
            ],
            circles: [
              { id: 'circle:G,A|ABC', label: 'ABC', cx: G.x, cy: G.y, r, step: 1 },
              { id: 'circle:H,D|DEF', label: 'DEF', cx: H.x, cy: H.y, r, step: 1 }
            ],
            segments: [
              { id: 'seg:GB', a: G, b: B, step: 1 }, { id: 'seg:GC', a: G, b: C, step: 1 },
              { id: 'seg:AB', a: A, b: B, step: 1 }, { id: 'seg:AC', a: A, b: C, step: 1 },
              { id: 'seg:BC', a: B, b: C, step: 2 },
              { id: 'seg:HE', a: H, b: E, step: 1 }, { id: 'seg:HF', a: H, b: F, step: 1 },
              { id: 'seg:DE', a: D, b: E, step: 1 }, { id: 'seg:DF', a: D, b: F, step: 1 },
              { id: 'seg:EF', a: E, b: F, step: 2 }
            ],
            angles: [
              { id: 'angle:BGC', vertex: G, p1: B, p2: C, r: 22, arcs: 2, step: 1 },
              { id: 'angle:EHF', vertex: H, p1: E, p2: F, r: 22, arcs: 2, step: 1 },
              { id: 'angle:BAC', vertex: A, p1: B, p2: C, r: 22, arcs: 1, step: 1 },
              { id: 'angle:EDF', vertex: D, p1: E, p2: F, r: 22, arcs: 1, step: 1 }
            ],
            polygons: [
              { id: 'tri:BGC', pts: [B, G, C], step: 2 },
              { id: 'tri:EHF', pts: [E, H, F], step: 2 }
            ]
          };
        }
      },

      'III.27': {
        defaults: {},
        build(f) {
          const G = { x: 165, y: 215 }, H = { x: 395, y: 215 }, r = 95;
          const A = { x: G.x, y: G.y - r }, B = { x: G.x - 65, y: G.y + 69 }, C = { x: G.x + 65, y: G.y + 69 };
          const D = { x: H.x, y: H.y - r }, E = { x: H.x - 65, y: H.y + 69 }, F = { x: H.x + 65, y: H.y + 69 };
          const K = { x: G.x + 40, y: G.y + 86 };
          return {
            broken: false, warnings: [],
            metrics: 'Rovné oblouky BC = EF ⇒ ∠BGC = ∠EHF a ∠BAC = ∠EDF (obrácení III.26)',
            points: [
              { id: 'pt:G', key: 'G', ...G, step: 1, dx: -14, dy: -6 },
              { id: 'pt:A', key: 'A', ...A, step: 1, dx: 0, dy: -14 },
              { id: 'pt:B', key: 'B', ...B, step: 1, dx: -14, dy: 12 },
              { id: 'pt:C', key: 'C', ...C, step: 1, dx: 12, dy: 12 },
              { id: 'pt:K', key: 'K', ...K, step: 2, dx: 10, dy: 14, subtle: true },
              { id: 'pt:H', key: 'H', ...H, step: 1, dx: -14, dy: -6 },
              { id: 'pt:D', key: 'D', ...D, step: 1, dx: 0, dy: -14 },
              { id: 'pt:E', key: 'E', ...E, step: 1, dx: -14, dy: 12 },
              { id: 'pt:F', key: 'F', ...F, step: 1, dx: 12, dy: 12 }
            ],
            circles: [
              { id: 'circle:G,A|ABC', label: 'ABC', cx: G.x, cy: G.y, r, step: 1 },
              { id: 'circle:H,D|DEF', label: 'DEF', cx: H.x, cy: H.y, r, step: 1 }
            ],
            segments: [
              { id: 'seg:GB', a: G, b: B, step: 1 }, { id: 'seg:GC', a: G, b: C, step: 1 },
              { id: 'seg:GK', a: G, b: K, step: 2, cls: 'construction' },
              { id: 'seg:AB', a: A, b: B, step: 1 }, { id: 'seg:AC', a: A, b: C, step: 1 },
              { id: 'seg:HE', a: H, b: E, step: 1 }, { id: 'seg:HF', a: H, b: F, step: 1 },
              { id: 'seg:DE', a: D, b: E, step: 1 }, { id: 'seg:DF', a: D, b: F, step: 1 }
            ],
            angles: [
              { id: 'angle:BGC', vertex: G, p1: B, p2: C, r: 22, arcs: 2, step: 1 },
              { id: 'angle:EHF', vertex: H, p1: E, p2: F, r: 22, arcs: 2, step: 1 },
              { id: 'angle:BAC', vertex: A, p1: B, p2: C, r: 22, arcs: 1, step: 1 },
              { id: 'angle:EDF', vertex: D, p1: E, p2: F, r: 22, arcs: 1, step: 1 }
            ],
            polygons: []
          };
        }
      },

      'III.28': {
        defaults: {},
        build(f) {
          const K = { x: 165, y: 215 }, L = { x: 395, y: 215 }, r = 95;
          const A = { x: K.x - 65, y: K.y + 69 }, B = { x: K.x + 65, y: K.y + 69 }, C = { x: K.x, y: K.y - r };
          const D = { x: L.x - 65, y: L.y + 69 }, E = { x: L.x + 65, y: L.y + 69 }, F = { x: L.x, y: L.y - r };
          return {
            broken: false, warnings: [],
            metrics: 'Tětivy AB = DE ⇒ △AKB ≅ △DLE (I.8) ⇒ oblouky ACB = DFE i AGB = DHE (III.26)',
            points: [
              { id: 'pt:K', key: 'K', ...K, step: 2, dx: 0, dy: -14 },
              { id: 'pt:A', key: 'A', ...A, step: 1, dx: -14, dy: 12 },
              { id: 'pt:B', key: 'B', ...B, step: 1, dx: 12, dy: 12 },
              { id: 'pt:C', key: 'C', ...C, step: 1, dx: 0, dy: -14 },
              { id: 'pt:L', key: 'L', ...L, step: 2, dx: 0, dy: -14 },
              { id: 'pt:D', key: 'D', ...D, step: 1, dx: -14, dy: 12 },
              { id: 'pt:E', key: 'E', ...E, step: 1, dx: 12, dy: 12 },
              { id: 'pt:F', key: 'F', ...F, step: 1, dx: 0, dy: -14 }
            ],
            circles: [
              { id: 'circle:K,A|ABC', label: 'ABC', cx: K.x, cy: K.y, r, step: 1 },
              { id: 'circle:L,D|DEF', label: 'DEF', cx: L.x, cy: L.y, r, step: 1 }
            ],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:KA', a: K, b: A, step: 2 }, { id: 'seg:KB', a: K, b: B, step: 2 },
              { id: 'seg:DE', a: D, b: E, step: 1 },
              { id: 'seg:LD', a: L, b: D, step: 2 }, { id: 'seg:LE', a: L, b: E, step: 2 }
            ],
            angles: [
              { id: 'angle:AKB', vertex: K, p1: A, p2: B, r: 22, arcs: 1, step: 2 },
              { id: 'angle:DLE', vertex: L, p1: D, p2: E, r: 22, arcs: 1, step: 2 }
            ],
            polygons: [
              { id: 'tri:AKB', pts: [A, K, B], step: 2 },
              { id: 'tri:DLE', pts: [D, L, E], step: 2 }
            ]
          };
        }
      },

      'III.29': {
        defaults: {},
        build(f) {
          const K = { x: 165, y: 215 }, L = { x: 395, y: 215 }, r = 95;
          const B = { x: K.x - 65, y: K.y + 69 }, C = { x: K.x + 65, y: K.y + 69 }, G = { x: K.x, y: K.y + r };
          const E = { x: L.x - 65, y: L.y + 69 }, F = { x: L.x + 65, y: L.y + 69 }, H = { x: L.x, y: L.y + r };
          return {
            broken: false, warnings: [],
            metrics: 'Rovné oblouky BGC = EHF ⇒ ∠BKC = ∠ELF (III.27) ⇒ tětivy BC = EF (I.4)',
            points: [
              { id: 'pt:K', key: 'K', ...K, step: 2, dx: 0, dy: -14 },
              { id: 'pt:B', key: 'B', ...B, step: 1, dx: -14, dy: 12 },
              { id: 'pt:C', key: 'C', ...C, step: 1, dx: 12, dy: 12 },
              { id: 'pt:G', key: 'G', ...G, step: 1, dx: 0, dy: 16 },
              { id: 'pt:L', key: 'L', ...L, step: 2, dx: 0, dy: -14 },
              { id: 'pt:E', key: 'E', ...E, step: 1, dx: -14, dy: 12 },
              { id: 'pt:F', key: 'F', ...F, step: 1, dx: 12, dy: 12 },
              { id: 'pt:H', key: 'H', ...H, step: 1, dx: 0, dy: 16 }
            ],
            circles: [
              { id: 'circle:K,B|ABC', label: 'ABC', cx: K.x, cy: K.y, r, step: 1 },
              { id: 'circle:L,E|DEF', label: 'DEF', cx: L.x, cy: L.y, r, step: 1 }
            ],
            segments: [
              { id: 'seg:BC', a: B, b: C, step: 1 },
              { id: 'seg:KB', a: K, b: B, step: 2 }, { id: 'seg:KC', a: K, b: C, step: 2 },
              { id: 'seg:EF', a: E, b: F, step: 1 },
              { id: 'seg:LE', a: L, b: E, step: 2 }, { id: 'seg:LF', a: L, b: F, step: 2 }
            ],
            angles: [
              { id: 'angle:BKC', vertex: K, p1: B, p2: C, r: 22, arcs: 1, step: 2 },
              { id: 'angle:ELF', vertex: L, p1: E, p2: F, r: 22, arcs: 1, step: 2 }
            ],
            polygons: [
              { id: 'tri:BKC', pts: [B, K, C], step: 2 },
              { id: 'tri:ELF', pts: [E, L, F], step: 2 }
            ]
          };
        }
      },

      'III.30': {
        defaults: {},
        build(f) {
          const O = { x: 280, y: 235 }, r = 125;
          const A = { x: O.x - 105, y: O.y - 68 }, B = { x: O.x + 105, y: O.y - 68 };
          const C = { x: O.x, y: O.y - 68 }, D = { x: O.x, y: O.y - r };
          return {
            broken: false, warnings: [],
            metrics: 'Osa CD tětivy AB půlí oblouk ADB: tětiva AD = DB ⇒ oblouk AD = DB (III.28)',
            points: [
              { id: 'pt:A', key: 'A', ...A, step: 1, dx: -14, dy: 4 },
              { id: 'pt:B', key: 'B', ...B, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C', ...C, step: 2, dx: 10, dy: 14 },
              { id: 'pt:D', key: 'D', ...D, step: 2, dx: 0, dy: -14 }
            ],
            circles: [{ id: 'circle:O,A|ADB', label: 'ADB', cx: O.x, cy: O.y, r, step: 1 }],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 2 },
              { id: 'seg:CD', a: C, b: D, step: 2 },
              { id: 'seg:AD', a: A, b: D, step: 3 },
              { id: 'seg:DB', a: D, b: B, step: 3 }
            ],
            angles: [
              { id: 'angle:ACD', vertex: C, p1: A, p2: D, r: 16, right: true, step: 2 },
              { id: 'angle:BCD', vertex: C, p1: D, p2: B, r: 16, right: true, step: 2 }
            ],
            polygons: [
              { id: 'tri:ACD', pts: [A, C, D], step: 3 },
              { id: 'tri:BCD', pts: [B, C, D], step: 3 }
            ]
          };
        }
      },

      'III.31': {
        defaults: { A: { x: 230, y: 100 } },
        build(f) {
          const E = { x: 280, y: 215 }, r = 130;
          const B = { x: E.x - r, y: E.y }, C = { x: E.x + r, y: E.y };
          const a = Math.min(-0.25, Math.max(-2.85, Math.atan2(f.A.y - E.y, f.A.x - E.x)));
          const A = { x: E.x + r * Math.cos(a), y: E.y + r * Math.sin(a) };
          const D = { x: E.x + r * Math.cos(1.1), y: E.y + r * Math.sin(1.1) };
          const F = add(A, scale(norm(sub(A, B)), 65));
          return {
            broken: false, warnings: [],
            metrics: 'Thaletova věta: ∠BAC (v půlkruhu) = 90° | ∠ABC (větší úseč) < 90° | ∠ADC (menší úseč) > 90°',
            points: [
              { id: 'pt:E', key: 'E', ...E, step: 1, dx: 0, dy: 18 },
              { id: 'pt:B', key: 'B', ...B, step: 1, dx: -16, dy: 4 },
              { id: 'pt:C', key: 'C', ...C, step: 1, dx: 12, dy: 4 },
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: -8, dy: -14 },
              { id: 'pt:D', key: 'D', ...D, step: 3, dx: 12, dy: 14 },
              { id: 'pt:F', key: 'F', ...F, step: 2, dx: 10, dy: -10 }
            ],
            circles: [{ id: 'circle:E,B|ABCD', label: 'ABCD', cx: E.x, cy: E.y, r, step: 1 }],
            segments: [
              { id: 'seg:BC', a: B, b: C, step: 1 },
              { id: 'seg:BA', a: B, b: A, step: 1 },
              { id: 'seg:AC', a: A, b: C, step: 1 },
              { id: 'seg:EA', a: E, b: A, step: 2 },
              { id: 'seg:AF', a: A, b: F, step: 2, cls: 'construction' },
              { id: 'seg:AD', a: A, b: D, step: 3 },
              { id: 'seg:DC', a: D, b: C, step: 3 }
            ],
            angles: [
              { id: 'angle:BAC', vertex: A, p1: B, p2: C, r: 20, right: true, step: 2 },
              { id: 'angle:FAC', vertex: A, p1: C, p2: F, r: 20, right: true, step: 2 },
              { id: 'angle:ABC', vertex: B, p1: A, p2: C, r: 24, arcs: 1, step: 3 },
              { id: 'angle:ADC', vertex: D, p1: A, p2: C, r: 22, arcs: 2, step: 3 }
            ],
            polygons: [
              { id: 'tri:ABC', pts: [A, B, C], step: 1 },
              { id: 'tri:EAB', pts: [E, A, B], step: 2 },
              { id: 'tri:EAC', pts: [E, A, C], step: 2 }
            ]
          };
        }
      },

      'III.32': {
        defaults: { D: { x: 375, y: 125 } },
        build(f) {
          const O = { x: 280, y: 205 }, r = 115;
          const B = { x: O.x, y: O.y + r };
          const A = { x: O.x, y: O.y - r };
          const E = { x: B.x - 140, y: B.y }, F = { x: B.x + 140, y: B.y };
          const aD = Math.max(-1.2, Math.min(0.9, Math.atan2(f.D.y - O.y, f.D.x - O.x)));
          const D = { x: O.x + r * Math.cos(aD), y: O.y + r * Math.sin(aD) };
          const C = { x: O.x + r * Math.cos(aD + 0.65), y: O.y + r * Math.sin(aD + 0.65) };
          const angAt = (V, P, Q) => {
            const v1 = norm(sub(P, V)), v2 = norm(sub(Q, V));
            return Math.acos(Math.max(-1, Math.min(1, v1.x * v2.x + v1.y * v2.y))) * 180 / Math.PI;
          };
          return {
            broken: false, warnings: [],
            metrics: `Úsekový ∠DBF = ${angAt(B,D,F).toFixed(1)}° = obvodový ∠BAD = ${angAt(A,B,D).toFixed(1)}°`,
            points: [
              { id: 'pt:B', key: 'B', ...B, step: 1, dx: 0, dy: 18 },
              { id: 'pt:E', key: 'E', ...E, step: 1, dx: -12, dy: 14 },
              { id: 'pt:F', key: 'F', ...F, step: 1, dx: 12, dy: 14 },
              { id: 'pt:A', key: 'A', ...A, step: 2, dx: 0, dy: -14 },
              { id: 'pt:D', key: 'D', ...D, draggable: true, step: 1, dx: 12, dy: -8 },
              { id: 'pt:C', key: 'C', ...C, step: 3, dx: 14, dy: 8 }
            ],
            circles: [{ id: 'circle:O,B|ABCD', label: 'ABCD', cx: O.x, cy: O.y, r, step: 1 }],
            segments: [
              { id: 'seg:EF', a: E, b: F, step: 1 },
              { id: 'seg:BD', a: B, b: D, step: 1 },
              { id: 'seg:BA', a: B, b: A, step: 2 },
              { id: 'seg:AD', a: A, b: D, step: 2 },
              { id: 'seg:DC', a: D, b: C, step: 3 },
              { id: 'seg:CB', a: C, b: B, step: 3 }
            ],
            angles: [
              { id: 'angle:DBF', vertex: B, p1: D, p2: F, r: 26, arcs: 1, step: 1 },
              { id: 'angle:BAD', vertex: A, p1: B, p2: D, r: 26, arcs: 1, step: 2 },
              { id: 'angle:DBE', vertex: B, p1: E, p2: D, r: 22, arcs: 2, step: 3 },
              { id: 'angle:DCB', vertex: C, p1: D, p2: B, r: 22, arcs: 2, step: 3 }
            ],
            polygons: [
              { id: 'tri:ABD', pts: [A, B, D], step: 2 },
              { id: 'tri:ABCD', pts: [A, B, C, D], step: 3 }
            ]
          };
        }
      },

      'III.33': {
        defaults: { A: { x: 185, y: 270 }, B: { x: 375, y: 270 }, G: { x: 280, y: 195 } },
        build(f) {
          const A = f.A, B = f.B;
          const ab = dist(A, B);
          const broken = ab < 30;
          const F = { x: (A.x + B.x) / 2, y: (A.y + B.y) / 2 };
          const u = norm(sub(B, A));
          const perp = { x: u.y, y: -u.x };
          // Project draggable G onto perpendicular bisector of AB to control inscribed angle smoothly
          const h = Math.max(-110, Math.min(130, (f.G.x - F.x) * perp.x + (f.G.y - F.y) * perp.y));
          const G = add(F, scale(perp, h));
          const r = dist(G, A);
          const radA = norm(sub(A, G));
          const tanDir = { x: -radA.y, y: radA.x };
          const D = add(A, scale(tanDir, 130));
          const E = add(A, scale(tanDir, -90));
          const H = add(G, scale(perp, r));
          const K = add(G, scale(rot(perp, 0.55), r));
          const v1 = norm(sub(A, K)), v2 = norm(sub(B, K));
          const angDeg = Math.acos(Math.max(-1, Math.min(1, v1.x * v2.x + v1.y * v2.y))) * 180 / Math.PI;
          return {
            broken,
            warnings: broken ? ['Porušena podmínka III.33: body A a B dané úsečky splývají.'] : [],
            metrics: `Úseč AHB nad AB pojme obvodový úhel ∠AKB = ${angDeg.toFixed(1)}° (táhněte A, B nebo střed G)`,
            points: [
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: -16, dy: 8 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: 12, dy: 8 },
              { id: 'pt:F', key: 'F', ...F, step: 2, dx: 0, dy: 18 },
              { id: 'pt:G', key: 'G', ...G, draggable: true, step: 2, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D', ...D, step: 2, dx: 10, dy: -10 },
              { id: 'pt:E', key: 'E', ...E, step: 2, dx: -14, dy: 10 },
              { id: 'pt:H', key: 'H', ...H, step: 3, dx: 0, dy: -14 },
              { id: 'pt:K', key: 'K', ...K, step: 3, dx: 12, dy: -8 }
            ],
            circles: [{ id: 'circle:G,A|AHB', label: 'AHB', cx: G.x, cy: G.y, r, step: 3 }],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:DE', a: D, b: E, step: 2, cls: 'construction' },
              { id: 'seg:FG', a: F, b: G, step: 2, cls: 'construction' },
              { id: 'seg:AG', a: A, b: G, step: 2 },
              { id: 'seg:BG', a: B, b: G, step: 3, cls: 'construction' },
              { id: 'seg:AK', a: A, b: K, step: 3 },
              { id: 'seg:KB', a: K, b: B, step: 3 }
            ],
            angles: [
              { id: 'angle:BAD', vertex: A, p1: B, p2: D, r: 26, arcs: 1, step: 2 },
              { id: 'angle:AKB', vertex: K, p1: A, p2: B, r: 24, arcs: 1, step: 3 }
            ],
            polygons: [{ id: 'tri:AGB', pts: [A, G, B], step: 3 }]
          };
        }
      },

      'III.34': {
        defaults: {},
        build(f) {
          const O = { x: 280, y: 205 }, r = 115;
          const B = { x: O.x, y: O.y + r };
          const E = { x: B.x - 140, y: B.y }, F = { x: B.x + 140, y: B.y };
          const C = { x: O.x + r * Math.cos(-0.65), y: O.y + r * Math.sin(-0.65) };
          const A = { x: O.x + r * Math.cos(-2.1), y: O.y + r * Math.sin(-2.1) };
          return {
            broken: false, warnings: [],
            metrics: 'Tečna EF v B a ∠FBC = daný úhel D ⇒ úseč BAC pojme úhel ∠BAC = D (III.32)',
            points: [
              { id: 'pt:B', key: 'B', ...B, step: 2, dx: 0, dy: 18 },
              { id: 'pt:E', key: 'E', ...E, step: 2, dx: -12, dy: 14 },
              { id: 'pt:F', key: 'F', ...F, step: 2, dx: 12, dy: 14 },
              { id: 'pt:C', key: 'C', ...C, step: 2, dx: 12, dy: -8 },
              { id: 'pt:A', key: 'A', ...A, step: 3, dx: -12, dy: -10 }
            ],
            circles: [{ id: 'circle:O,B|ABC', label: 'ABC', cx: O.x, cy: O.y, r, step: 1 }],
            segments: [
              { id: 'seg:EF', a: E, b: F, step: 2 },
              { id: 'seg:BC', a: B, b: C, step: 2 },
              { id: 'seg:AB', a: A, b: B, step: 3 },
              { id: 'seg:AC', a: A, b: C, step: 3 }
            ],
            angles: [
              { id: 'angle:FBC', vertex: B, p1: C, p2: F, r: 24, arcs: 1, step: 2 },
              { id: 'angle:BAC', vertex: A, p1: B, p2: C, r: 24, arcs: 1, step: 3 }
            ],
            polygons: [{ id: 'tri:ABC', pts: [A, B, C], step: 3 }]
          };
        }
      },

      'III.35': {
        defaults: { E: { x: 245, y: 180 } },
        build(f) {
          const F = { x: 280, y: 215 }, r = 130;
          // Keep E inside circle
          let dx = f.E.x - F.x, dy = f.E.y - F.y;
          const d = Math.hypot(dx, dy);
          if (d > r - 25) { dx *= (r - 25) / d; dy *= (r - 25) / d; }
          const E = { x: F.x + dx, y: F.y + dy };
          const chord = (ang) => {
            const u = { x: Math.cos(ang), y: Math.sin(ang) };
            const b = (E.x - F.x) * u.x + (E.y - F.y) * u.y;
            const c = (E.x - F.x) ** 2 + (E.y - F.y) ** 2 - r * r;
            const disc = Math.sqrt(Math.max(0, b * b - c));
            return [add(E, scale(u, -b - disc)), add(E, scale(u, -b + disc))];
          };
          const [A, C] = chord(0.25);
          const [B, D] = chord(-1.05);
          const G = { x: (A.x + C.x) / 2, y: (A.y + C.y) / 2 };
          const H = { x: (B.x + D.x) / 2, y: (B.y + D.y) / 2 };
          const p1 = dist(A, E) * dist(E, C), p2 = dist(B, E) * dist(E, D);
          return {
            broken: false, warnings: [],
            metrics: `Mocnost bodu E: AE·EC = ${(p1/100).toFixed(1)} = BE·ED = ${(p2/100).toFixed(1)}`,
            points: [
              { id: 'pt:F', key: 'F', ...F, step: 2, dx: 0, dy: 18 },
              { id: 'pt:E', key: 'E', ...E, draggable: true, step: 1, dx: -14, dy: -10 },
              { id: 'pt:A', key: 'A', ...A, step: 1, dx: -14, dy: -4 },
              { id: 'pt:C', key: 'C', ...C, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B', ...B, step: 1, dx: -12, dy: 14 },
              { id: 'pt:D', key: 'D', ...D, step: 1, dx: 10, dy: -12 },
              { id: 'pt:G', key: 'G', ...G, step: 2, dx: 4, dy: -12 },
              { id: 'pt:H', key: 'H', ...H, step: 2, dx: -14, dy: 6 }
            ],
            circles: [{ id: 'circle:F,A|ABCD', label: 'ABCD', cx: F.x, cy: F.y, r, step: 1 }],
            segments: [
              { id: 'seg:AC', a: A, b: C, step: 1 },
              { id: 'seg:BD', a: B, b: D, step: 1 },
              { id: 'seg:FG', a: F, b: G, step: 2, cls: 'construction' },
              { id: 'seg:FH', a: F, b: H, step: 2, cls: 'construction' },
              { id: 'seg:FE', a: F, b: E, step: 2 },
              { id: 'seg:FB', a: F, b: B, step: 3, cls: 'construction' },
              { id: 'seg:FC', a: F, b: C, step: 3, cls: 'construction' }
            ],
            angles: [
              { id: 'angle:FGE', vertex: G, p1: F, p2: E, r: 15, right: true, step: 2 },
              { id: 'angle:FHE', vertex: H, p1: F, p2: E, r: 15, right: true, step: 2 }
            ],
            polygons: [
              { id: 'tri:FEG', pts: [F, E, G], step: 3 },
              { id: 'tri:FEH', pts: [F, E, H], step: 3 }
            ]
          };
        }
      },

      'III.36': {
        defaults: { D: { x: 485, y: 215 } },
        build(f) {
          const E = { x: 220, y: 215 }, r = 105;
          const D = { x: Math.max(E.x + r + 35, Math.min(525, f.D.x)), y: Math.max(100, Math.min(330, f.D.y)) };
          const dED = dist(E, D);
          const u = norm(sub(D, E));
          // Tangent point B
          const cosA = r / dED, sinA = Math.sqrt(Math.max(0, 1 - cosA * cosA));
          const B = { x: E.x + r * (u.x * cosA + u.y * sinA), y: E.y + r * (u.y * cosA - u.x * sinA) };
          // Secant DCA slightly below center
          const dirS = norm(rot(sub(E, D), -0.18));
          const b = (D.x - E.x) * dirS.x + (D.y - E.y) * dirS.y;
          const c = (D.x - E.x) ** 2 + (D.y - E.y) ** 2 - r * r;
          const disc = Math.sqrt(Math.max(0, b * b - c));
          const C = add(D, scale(dirS, -b - disc));
          const A = add(D, scale(dirS, -b + disc));
          const F = { x: (A.x + C.x) / 2, y: (A.y + C.y) / 2 };
          const prod = dist(A, D) * dist(D, C), sq = dist(D, B) ** 2;
          return {
            broken: false, warnings: [],
            metrics: `Sečna a tečna: AD·DC = ${(prod/100).toFixed(1)} = DB² = ${(sq/100).toFixed(1)}`,
            points: [
              { id: 'pt:E', key: 'E', ...E, step: 2, dx: 0, dy: 18 },
              { id: 'pt:D', key: 'D', ...D, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B', ...B, step: 1, dx: 4, dy: -14 },
              { id: 'pt:C', key: 'C', ...C, step: 1, dx: 10, dy: 14 },
              { id: 'pt:A', key: 'A', ...A, step: 1, dx: -14, dy: 8 },
              { id: 'pt:F', key: 'F', ...F, step: 2, dx: 0, dy: 16 }
            ],
            circles: [{ id: 'circle:E,B|ABC', label: 'ABC', cx: E.x, cy: E.y, r, step: 1 }],
            segments: [
              { id: 'seg:DB', a: D, b: B, step: 1 },
              { id: 'seg:DA', a: D, b: A, step: 1 },
              { id: 'seg:EB', a: E, b: B, step: 2 },
              { id: 'seg:ED', a: E, b: D, step: 2 },
              { id: 'seg:EF', a: E, b: F, step: 2, cls: 'construction' },
              { id: 'seg:EC', a: E, b: C, step: 3, cls: 'construction' }
            ],
            angles: [
              { id: 'angle:EBD', vertex: B, p1: D, p2: E, r: 18, right: true, step: 2 },
              { id: 'angle:EFD', vertex: F, p1: E, p2: D, r: 16, right: true, step: 2 }
            ],
            polygons: [
              { id: 'tri:EBD', pts: [E, B, D], step: 3 },
              { id: 'tri:EFD', pts: [E, F, D], step: 3 }
            ]
          };
        }
      },

      'III.37': {
        defaults: { D: { x: 485, y: 215 } },
        build(f) {
          const F = { x: 220, y: 215 }, r = 105;
          const D = { x: Math.max(F.x + r + 35, Math.min(525, f.D.x)), y: F.y };
          const dFD = dist(F, D);
          const cosA = r / dFD, sinA = Math.sqrt(Math.max(0, 1 - cosA * cosA));
          const B = { x: F.x + r * cosA, y: F.y - r * sinA };
          const E = { x: F.x + r * cosA, y: F.y + r * sinA };
          const A = { x: F.x - r, y: F.y }, C = { x: F.x + r, y: F.y };
          return {
            broken: false, warnings: [],
            metrics: `Obrácení III.36: AD·DC = DB² ⇒ DB = DE ⇒ ∠FBD = ∠FED = 90° ⇒ DB je tečna`,
            points: [
              { id: 'pt:F', key: 'F', ...F, step: 2, dx: 0, dy: 18 },
              { id: 'pt:D', key: 'D', ...D, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:A', key: 'A', ...A, step: 1, dx: -16, dy: 4 },
              { id: 'pt:C', key: 'C', ...C, step: 1, dx: 8, dy: 16 },
              { id: 'pt:B', key: 'B', ...B, step: 1, dx: 4, dy: -14 },
              { id: 'pt:E', key: 'E', ...E, step: 2, dx: 4, dy: 18 }
            ],
            circles: [{ id: 'circle:F,B|ABC', label: 'ABC', cx: F.x, cy: F.y, r, step: 1 }],
            segments: [
              { id: 'seg:DA', a: D, b: A, step: 1 },
              { id: 'seg:DB', a: D, b: B, step: 1 },
              { id: 'seg:DE', a: D, b: E, step: 2 },
              { id: 'seg:FB', a: F, b: B, step: 2 },
              { id: 'seg:FE', a: F, b: E, step: 2 },
              { id: 'seg:FD', a: F, b: D, step: 2, cls: 'construction' }
            ],
            angles: [
              { id: 'angle:FED', vertex: E, p1: F, p2: D, r: 18, right: true, step: 2 },
              { id: 'angle:FBD', vertex: B, p1: D, p2: F, r: 18, right: true, step: 3 }
            ],
            polygons: [
              { id: 'tri:FBD', pts: [F, B, D], step: 3 },
              { id: 'tri:FED', pts: [F, E, D], step: 3 }
            ]
          };
        }
      },
'IV.1': {
        defaults: { D2: { x: 225, y: 72 }, O: { x: 300, y: 235 }, R: { x: 400, y: 177 } },
        build(f) {
          const O = { x: Math.max(150, Math.min(420, f.O.x)), y: Math.max(155, Math.min(315, f.O.y)) };
          const r = Math.max(45, Math.min(155, dist(O, f.R)));
          const rAng = Math.atan2(f.R.y - O.y, f.R.x - O.x);
          const R = { x: O.x + r * Math.cos(rAng), y: O.y + r * Math.sin(rAng) };
          const B = { x: O.x - r, y: O.y }, C = { x: O.x + r, y: O.y };
          const D1 = { x: 65, y: 72 };
          const lenD = Math.max(25, Math.min(270, f.D2.x - D1.x));
          const D2 = { x: D1.x + lenD, y: D1.y };
          const broken = lenD > 2 * r;
          const E = { x: C.x - Math.min(lenD, 2 * r), y: C.y };
          const inter = broken ? [] : circleIntersections(O, r, C, lenD);
          const A = inter.length ? (inter[0].y < inter[1].y ? inter[0] : inter[1]) : B;
          return {
            customCircleHandles: true,
            broken,
            warnings: broken ? [`Porušena podmínka IV.1: daná úsečka D (${lenD.toFixed(0)}) je delší než průměr BC (${(2*r).toFixed(0)}) — nelze ji zapustit do kružnice!`] : [],
            metrics: `|D| = ${lenD.toFixed(0)}, r = ${r.toFixed(0)}, průměr |BC| = ${(2*r).toFixed(0)} ${broken ? '(NELZE!)' : `⇒ tětiva |CA| = ${dist(C, A).toFixed(0)}`}`,
            points: [
              { id: 'pt:D', key: 'D2', label: 'D', ...D2, draggable: true, step: 1, dx: 10, dy: -6 },
              { id: 'pt:O', key: 'O', label: 'O', ...O, draggable: true, step: 1, dx: -12, dy: 14 },
              { id: 'pt:R', key: 'R', label: 'r', ...R, draggable: true, step: 1, dx: 12, dy: -8 },
              { id: 'pt:B', key: 'B', ...B, step: 2, dx: -16, dy: 4 },
              { id: 'pt:C', key: 'C', ...C, step: 2, dx: 12, dy: 4 },
              { id: 'pt:E', key: 'E', ...E, step: 2, dx: 0, dy: 18 },
              { id: 'pt:A', key: 'A', ...A, step: 3, dx: -10, dy: -14 }
            ],
            circles: [
              { id: 'circle:O,C|ABC', label: 'ABC', cx: O.x, cy: O.y, r, step: 1 },
              { id: 'circle:C,E|EAF', label: 'EAF', cx: C.x, cy: C.y, r: lenD, step: 2, cls: 'construction', broken }
            ],
            segments: [
              { id: 'seg:D', a: D1, b: D2, step: 1 },
              { id: 'seg:_radius', a: O, b: R, step: 1, cls: 'construction' },
              { id: 'seg:BC', a: B, b: C, step: 2 },
              { id: 'seg:CE', a: C, b: E, step: 2 },
              { id: 'seg:CA', a: C, b: A, step: 3 }
            ],
            angles: [], polygons: []
          };
        }
      },

      'IV.2': {
        defaults: { E: { x: 100, y: 125 } },
        build(f) {
          const O = { x: 340, y: 215 }, r = 115;
          const A = { x: O.x, y: O.y - r };
          const G = { x: A.x - 125, y: A.y }, H = { x: A.x + 125, y: A.y };
          // Angles from reference triangle DEF on the left
          const D = { x: 85, y: 115 }, E = { x: 45, y: 235 }, F = { x: 160, y: 235 };
          const angAt = (V, P, Q) => {
            const v1 = norm(sub(P, V)), v2 = norm(sub(Q, V));
            return Math.acos(Math.max(-1, Math.min(1, v1.x * v2.x + v1.y * v2.y)));
          };
          const aE = angAt(E, D, F), aF = angAt(F, D, E);
          // Chord AC makes angle aE with AH (pointing right), chord AB makes angle aF with AG (pointing left)
          const aC = -Math.PI / 2 + 2 * aE;
          const aB = -Math.PI / 2 - 2 * aF;
          const C = { x: O.x + r * Math.cos(aC), y: O.y + r * Math.sin(aC) };
          const B = { x: O.x + r * Math.cos(aB), y: O.y + r * Math.sin(aB) };
          return {
            broken: false, warnings: [],
            metrics: `Vepsaný △ABC ~ △DEF: ∠ABC = ∠HAC = ${(aE*180/Math.PI).toFixed(0)}°, ∠ACB = ∠GAB = ${(aF*180/Math.PI).toFixed(0)}°`,
            points: [
              { id: 'pt:D', key: 'D', ...D, step: 1, dx: 0, dy: -12 },
              { id: 'pt:E', key: 'E', ...E, step: 1, dx: -14, dy: 12 },
              { id: 'pt:F', key: 'F', ...F, step: 1, dx: 10, dy: 12 },
              { id: 'pt:A', key: 'A', ...A, step: 2, dx: 0, dy: -14 },
              { id: 'pt:G', key: 'G', ...G, step: 2, dx: -12, dy: -10 },
              { id: 'pt:H', key: 'H', ...H, step: 2, dx: 12, dy: -10 },
              { id: 'pt:B', key: 'B', ...B, step: 3, dx: -14, dy: 12 },
              { id: 'pt:C', key: 'C', ...C, step: 3, dx: 12, dy: 12 }
            ],
            circles: [{ id: 'circle:O,A|ABC', label: 'ABC', cx: O.x, cy: O.y, r, step: 1 }],
            segments: [
              { id: 'seg:DE', a: D, b: E, step: 1 }, { id: 'seg:EF', a: E, b: F, step: 1 }, { id: 'seg:FD', a: F, b: D, step: 1 },
              { id: 'seg:GH', a: G, b: H, step: 2 },
              { id: 'seg:AC', a: A, b: C, step: 2 }, { id: 'seg:AB', a: A, b: B, step: 2 }, { id: 'seg:BC', a: B, b: C, step: 3 }
            ],
            angles: [
              { id: 'angle:HAC', vertex: A, p1: H, p2: C, r: 24, arcs: 1, step: 2 },
              { id: 'angle:GAB', vertex: A, p1: B, p2: G, r: 24, arcs: 2, step: 2 },
              { id: 'angle:ABC', vertex: B, p1: A, p2: C, r: 22, arcs: 1, step: 3 },
              { id: 'angle:ACB', vertex: C, p1: B, p2: A, r: 22, arcs: 2, step: 3 }
            ],
            polygons: [
              { id: 'tri:DEF', pts: [D, E, F], step: 1 },
              { id: 'tri:ABC', pts: [A, B, C], step: 3 }
            ]
          };
        }
      },

      'IV.3': {
        defaults: {},
        build(f) {
          const K = { x: 350, y: 230 }, r = 78;
          // Reference triangle DEF on the left
          const D = { x: 90, y: 120 }, E = { x: 52, y: 235 }, F = { x: 148, y: 235 };
          const G = { x: 18, y: 235 }, H = { x: 182, y: 235 };
          const aB = Math.PI / 2; // bottom tangency B
          const aA = aB + 1.95;   // left tangency A
          const aC = aB - 2.05;   // right tangency C
          const ptOn = (ang) => ({ x: K.x + r * Math.cos(ang), y: K.y + r * Math.sin(ang) });
          const A = ptOn(aA), B = ptOn(aB), C = ptOn(aC);
          // Intersections of tangents at A, B, C -> L (A&C), M (A&B), N (B&C)
          const tanInter = (ang1, ang2) => {
            const p1 = ptOn(ang1), p2 = ptOn(ang2);
            const t1 = { x: -Math.sin(ang1), y: Math.cos(ang1) };
            const t2 = { x: -Math.sin(ang2), y: Math.cos(ang2) };
            const det = t1.x * (-t2.y) - t1.y * (-t2.x);
            const dx = p2.x - p1.x, dy = p2.y - p1.y;
            const s = (dx * (-t2.y) - dy * (-t2.x)) / det;
            return { x: p1.x + s * t1.x, y: p1.y + s * t1.y };
          };
          const L = tanInter(aA, aC), M = tanInter(aA, aB), N = tanInter(aB, aC);
          return {
            broken: false, warnings: [],
            metrics: 'Opsaný △LMN ~ △DEF (vnější úhly při E, F přeneseny ke středu K: ∠AKB + ∠AMB = 2R)',
            points: [
              { id: 'pt:D', key: 'D', ...D, step: 1, dx: 0, dy: -12 },
              { id: 'pt:E', key: 'E', ...E, step: 1, dx: -10, dy: 16 },
              { id: 'pt:F', key: 'F', ...F, step: 1, dx: 8, dy: 16 },
              { id: 'pt:G', key: 'G', ...G, step: 2, dx: -10, dy: 16 },
              { id: 'pt:H', key: 'H', ...H, step: 2, dx: 10, dy: 16 },
              { id: 'pt:K', key: 'K', ...K, step: 2, dx: 0, dy: -14 },
              { id: 'pt:A', key: 'A', ...A, step: 2, dx: -14, dy: -6 },
              { id: 'pt:B', key: 'B', ...B, step: 2, dx: 0, dy: 16 },
              { id: 'pt:C', key: 'C', ...C, step: 2, dx: 14, dy: -6 },
              { id: 'pt:L', key: 'L', ...L, step: 3, dx: 0, dy: -14 },
              { id: 'pt:M', key: 'M', ...M, step: 3, dx: -16, dy: 10 },
              { id: 'pt:N', key: 'N', ...N, step: 3, dx: 14, dy: 10 }
            ],
            circles: [{ id: 'circle:K,A|ABC', label: 'ABC', cx: K.x, cy: K.y, r, step: 1 }],
            segments: [
              { id: 'seg:DE', a: D, b: E, step: 1 }, { id: 'seg:DF', a: D, b: F, step: 1 }, { id: 'seg:GH', a: G, b: H, step: 2 },
              { id: 'seg:KA', a: K, b: A, step: 2 }, { id: 'seg:KB', a: K, b: B, step: 2 }, { id: 'seg:KC', a: K, b: C, step: 2 },
              { id: 'seg:LM', a: L, b: M, step: 3 }, { id: 'seg:MN', a: M, b: N, step: 3 }, { id: 'seg:NL', a: N, b: L, step: 3 }
            ],
            angles: [
              { id: 'angle:AKB', vertex: K, p1: A, p2: B, r: 22, arcs: 1, step: 2 },
              { id: 'angle:BKC', vertex: K, p1: B, p2: C, r: 22, arcs: 2, step: 2 },
              { id: 'angle:AMB', vertex: M, p1: A, p2: B, r: 20, arcs: 1, step: 3 }
            ],
            polygons: [
              { id: 'tri:DEF', pts: [D, E, F], step: 1 },
              { id: 'tri:LMN', pts: [L, M, N], step: 3 }
            ]
          };
        }
      },

      'IV.4': {
        defaults: { A: { x: 255, y: 75 }, B: { x: 115, y: 325 }, C: { x: 455, y: 325 } },
        build(f) {
          const A = f.A, B = f.B, C = f.C;
          const a = dist(B, C), b = dist(C, A), c = dist(A, B);
          const per = a + b + c || 1;
          const D = { x: (a * A.x + b * B.x + c * C.x) / per, y: (a * A.y + b * B.y + c * C.y) / per };
          const area = triArea(A, B, C);
          const r = 2 * area / per;
          const foot = (P, Q) => {
            const u = norm(sub(Q, P));
            const t = (D.x - P.x) * u.x + (D.y - P.y) * u.y;
            return add(P, scale(u, t));
          };
          const E = foot(A, B), F = foot(B, C), G = foot(C, A);
          const broken = area < 400;
          return {
            broken,
            warnings: broken ? ['Trojúhelník ABC je téměř degenerovaný — vepsaná kružnice zaniká.'] : [],
            metrics: `Vepsaná kružnice (střed D = průsečík os úhlů): |DE| = |DF| = |DG| = r = ${r.toFixed(1)}`,
            points: [
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: 0, dy: -14 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: -16, dy: 12 },
              { id: 'pt:C', key: 'C', ...C, draggable: true, step: 1, dx: 12, dy: 12 },
              { id: 'pt:D', key: 'D', ...D, step: 2, dx: 12, dy: -6 },
              { id: 'pt:E', key: 'E', ...E, step: 2, dx: -14, dy: -6 },
              { id: 'pt:F', key: 'F', ...F, step: 2, dx: 0, dy: 18 },
              { id: 'pt:G', key: 'G', ...G, step: 2, dx: 14, dy: -6 }
            ],
            circles: [{ id: 'circle:D,E|EFG', label: 'EFG', cx: D.x, cy: D.y, r, step: 3 }],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 }, { id: 'seg:BC', a: B, b: C, step: 1 }, { id: 'seg:CA', a: C, b: A, step: 1 },
              { id: 'seg:BD', a: B, b: D, step: 2, cls: 'construction' }, { id: 'seg:CD', a: C, b: D, step: 2, cls: 'construction' },
              { id: 'seg:DE', a: D, b: E, step: 2 }, { id: 'seg:DF', a: D, b: F, step: 2 }, { id: 'seg:DG', a: D, b: G, step: 2 }
            ],
            angles: [
              { id: 'angle:ABD', vertex: B, p1: A, p2: D, r: 26, arcs: 1, step: 2 },
              { id: 'angle:CBD', vertex: B, p1: D, p2: C, r: 26, arcs: 1, step: 2 },
              { id: 'angle:DEB', vertex: E, p1: D, p2: B, r: 15, right: true, step: 2 },
              { id: 'angle:DFB', vertex: F, p1: B, p2: D, r: 15, right: true, step: 2 }
            ],
            polygons: [
              { id: 'tri:ABC', pts: [A, B, C], step: 1 },
              { id: 'tri:EBD', pts: [E, B, D], step: 3 },
              { id: 'tri:FBD', pts: [F, B, D], step: 3 }
            ]
          };
        }
      },

      'IV.5': {
        defaults: { A: { x: 255, y: 105 }, B: { x: 145, y: 295 }, C: { x: 405, y: 295 } },
        build(f) {
          const A = f.A, B = f.B, C = f.C;
          const D = { x: (A.x + B.x) / 2, y: (A.y + B.y) / 2 };
          const E = { x: (A.x + C.x) / 2, y: (A.y + C.y) / 2 };
          const d = 2 * (A.x * (B.y - C.y) + B.x * (C.y - A.y) + C.x * (A.y - B.y));
          const broken = Math.abs(d) < 200;
          const ux = broken ? 280 : ((A.x*A.x + A.y*A.y)*(B.y - C.y) + (B.x*B.x + B.y*B.y)*(C.y - A.y) + (C.x*C.x + C.y*C.y)*(A.y - B.y)) / d;
          const uy = broken ? 215 : ((A.x*A.x + A.y*A.y)*(C.x - B.x) + (B.x*B.x + B.y*B.y)*(A.x - C.x) + (C.x*C.x + C.y*C.y)*(B.x - A.x)) / d;
          const F = { x: ux, y: uy };
          const r = Math.min(220, dist(F, A));
          const posLabel = pointInTri(F, A, B, C) ? 'uvnitř △ABC (ostroúhlý)' : 'vně / na straně (tupoúhlý/pravoúhlý)';
          return {
            broken,
            warnings: broken ? ['Body A, B, C leží téměř na jedné přímce — opsaná kružnice neexistuje!'] : [],
            metrics: `Opsaná kružnice: |FA| = |FB| = |FC| = R = ${r.toFixed(1)} | střed F ${posLabel}`,
            points: [
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: 0, dy: -14 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: -16, dy: 12 },
              { id: 'pt:C', key: 'C', ...C, draggable: true, step: 1, dx: 12, dy: 12 },
              { id: 'pt:D', key: 'D', ...D, step: 2, dx: -14, dy: -6 },
              { id: 'pt:E', key: 'E', ...E, step: 2, dx: 12, dy: -6 },
              { id: 'pt:F', key: 'F', ...F, step: 2, dx: 10, dy: 14 }
            ],
            circles: [{ id: 'circle:F,A|ABC', label: 'ABC', cx: F.x, cy: F.y, r, step: 3, broken }],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 }, { id: 'seg:BC', a: B, b: C, step: 1 }, { id: 'seg:AC', a: A, b: C, step: 1 },
              { id: 'seg:DF', a: D, b: F, step: 2, cls: 'construction' }, { id: 'seg:EF', a: E, b: F, step: 2, cls: 'construction' },
              { id: 'seg:FA', a: F, b: A, step: 2 }, { id: 'seg:FB', a: F, b: B, step: 2 }, { id: 'seg:FC', a: F, b: C, step: 2 }
            ],
            angles: [
              { id: 'angle:ADF', vertex: D, p1: A, p2: F, r: 15, right: true, step: 2 },
              { id: 'angle:AEF', vertex: E, p1: F, p2: A, r: 15, right: true, step: 2 }
            ],
            polygons: [{ id: 'tri:ABC', pts: [A, B, C], step: 1 }]
          };
        }
      },

      'IV.6': {
        defaults: {},
        build(f) {
          const E = { x: 280, y: 215 }, r = 130;
          const A = { x: E.x, y: E.y - r }, C = { x: E.x, y: E.y + r };
          const B = { x: E.x - r, y: E.y }, D = { x: E.x + r, y: E.y };
          return {
            broken: false, warnings: [],
            metrics: `Vepsaný čtverec ABCD: dva kolmé průměry AC ⊥ BD ⇒ strana |AB| = r√2 = ${(r*Math.SQRT2).toFixed(1)}`,
            points: [
              { id: 'pt:E', key: 'E', ...E, step: 2, dx: 10, dy: 14 },
              { id: 'pt:A', key: 'A', ...A, step: 2, dx: 0, dy: -14 },
              { id: 'pt:B', key: 'B', ...B, step: 2, dx: -16, dy: 4 },
              { id: 'pt:C', key: 'C', ...C, step: 2, dx: 0, dy: 18 },
              { id: 'pt:D', key: 'D', ...D, step: 2, dx: 12, dy: 4 }
            ],
            circles: [{ id: 'circle:E,A|ABCD', label: 'ABCD', cx: E.x, cy: E.y, r, step: 1 }],
            segments: [
              { id: 'seg:AC', a: A, b: C, step: 2 }, { id: 'seg:BD', a: B, b: D, step: 2 },
              { id: 'seg:AB', a: A, b: B, step: 3 }, { id: 'seg:BC', a: B, b: C, step: 3 },
              { id: 'seg:CD', a: C, b: D, step: 3 }, { id: 'seg:DA', a: D, b: A, step: 3 }
            ],
            angles: [
              { id: 'angle:AEB', vertex: E, p1: A, p2: B, r: 18, right: true, step: 2 },
              { id: 'angle:BAD', vertex: A, p1: B, p2: D, r: 18, right: true, step: 3 }
            ],
            polygons: [{ id: 'tri:ABCD', pts: [A, B, C, D], step: 3 }]
          };
        }
      },

      'IV.7': {
        defaults: {},
        build(f) {
          const E = { x: 280, y: 215 }, r = 110;
          const A = { x: E.x, y: E.y - r }, C = { x: E.x, y: E.y + r };
          const B = { x: E.x - r, y: E.y }, D = { x: E.x + r, y: E.y };
          const F = { x: E.x - r, y: E.y - r }, G = { x: E.x + r, y: E.y - r };
          const K = { x: E.x + r, y: E.y + r }, H = { x: E.x - r, y: E.y + r };
          return {
            broken: false, warnings: [],
            metrics: `Opsaný čtverec FGHK: tečny na koncích kolmých průměrů AC, BD ⇒ strana |FG| = 2r = ${2*r}`,
            points: [
              { id: 'pt:E', key: 'E', ...E, step: 2, dx: 10, dy: 14 },
              { id: 'pt:A', key: 'A', ...A, step: 2, dx: 0, dy: -12 },
              { id: 'pt:B', key: 'B', ...B, step: 2, dx: -14, dy: 4 },
              { id: 'pt:C', key: 'C', ...C, step: 2, dx: 0, dy: 16 },
              { id: 'pt:D', key: 'D', ...D, step: 2, dx: 12, dy: 4 },
              { id: 'pt:F', key: 'F', ...F, step: 3, dx: -14, dy: -10 },
              { id: 'pt:G', key: 'G', ...G, step: 3, dx: 12, dy: -10 },
              { id: 'pt:K', key: 'K', ...K, step: 3, dx: 12, dy: 14 },
              { id: 'pt:H', key: 'H', ...H, step: 3, dx: -14, dy: 14 }
            ],
            circles: [{ id: 'circle:E,A|ABCD', label: 'ABCD', cx: E.x, cy: E.y, r, step: 1 }],
            segments: [
              { id: 'seg:AC', a: A, b: C, step: 2 }, { id: 'seg:BD', a: B, b: D, step: 2 },
              { id: 'seg:FG', a: F, b: G, step: 3 }, { id: 'seg:GK', a: G, b: K, step: 3 },
              { id: 'seg:KH', a: K, b: H, step: 3 }, { id: 'seg:HF', a: H, b: F, step: 3 }
            ],
            angles: [
              { id: 'angle:AEB', vertex: E, p1: A, p2: B, r: 16, right: true, step: 2 },
              { id: 'angle:EAG', vertex: A, p1: G, p2: E, r: 16, right: true, step: 3 }
            ],
            polygons: [{ id: 'tri:FGHK', pts: [F, G, K, H], step: 3 }]
          };
        }
      },

      'IV.8': {
        defaults: { A: { x: 170, y: 105 }, B: { x: 170, y: 325 } },
        build(f) {
          const A = f.A, B = f.B;
          const v = sub(B, A);
          const side = dist(A, B);
          const broken = side < 30;
          const p = { x: v.y, y: -v.x }; // perpendicular to the right of A->B
          const C = add(B, p), D = add(A, p);
          const mid = (P, Q) => ({ x: (P.x + Q.x) / 2, y: (P.y + Q.y) / 2 });
          const E = mid(A, D), K = mid(B, C), F = mid(A, B), H = mid(D, C);
          const G = mid(A, C);
          const r = side / 2;
          return {
            broken,
            warnings: broken ? ['Porušena podmínka IV.8: body A a B strany čtverce splývají.'] : [],
            metrics: `Daný čtverec ABCD (řídící strana AB = ${side.toFixed(0)}) ⇒ vepsaná kružnice EFHK má r = ½a = ${r.toFixed(1)}`,
            points: [
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: -14, dy: -10 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: -14, dy: 14 },
              { id: 'pt:C', key: 'C', ...C, step: 1, dx: 12, dy: 14 },
              { id: 'pt:D', key: 'D', ...D, step: 1, dx: 12, dy: -10 },
              { id: 'pt:E', key: 'E', ...E, step: 2, dx: 0, dy: -12 },
              { id: 'pt:F', key: 'F', ...F, step: 2, dx: -14, dy: 4 },
              { id: 'pt:H', key: 'H', ...H, step: 2, dx: 12, dy: 4 },
              { id: 'pt:K', key: 'K', ...K, step: 2, dx: 0, dy: 16 },
              { id: 'pt:G', key: 'G', ...G, step: 2, dx: 10, dy: 14 }
            ],
            circles: [{ id: 'circle:G,E|EFHK', label: 'EFHK', cx: G.x, cy: G.y, r, step: 3 }],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 }, { id: 'seg:BC', a: B, b: C, step: 1 },
              { id: 'seg:CD', a: C, b: D, step: 1 }, { id: 'seg:DA', a: D, b: A, step: 1 },
              { id: 'seg:EK', a: E, b: K, step: 2 }, { id: 'seg:FH', a: F, b: H, step: 2 }
            ],
            angles: [{ id: 'angle:GEA', vertex: E, p1: A, p2: G, r: 16, right: true, step: 2 }],
            polygons: [{ id: 'tri:ABCD', pts: [A, B, C, D], step: 1 }]
          };
        }
      },

      'IV.9': {
        defaults: { A: { x: 188, y: 123 }, B: { x: 188, y: 307 } },
        build(f) {
          const A = f.A, B = f.B;
          const v = sub(B, A);
          const side = dist(A, B);
          const broken = side < 30;
          const p = { x: v.y, y: -v.x };
          const C = add(B, p), D = add(A, p);
          const E = { x: (A.x + C.x) / 2, y: (A.y + C.y) / 2 };
          const r = dist(E, A);
          return {
            broken,
            warnings: broken ? ['Porušena podmínka IV.9: body A a B strany čtverce splývají.'] : [],
            metrics: `Daný čtverec ABCD (řídící strana AB = ${side.toFixed(0)}) ⇒ opsaná kružnice má R = ½a√2 = ${r.toFixed(1)}`,
            points: [
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: -14, dy: -10 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: -14, dy: 14 },
              { id: 'pt:C', key: 'C', ...C, step: 1, dx: 12, dy: 14 },
              { id: 'pt:D', key: 'D', ...D, step: 1, dx: 12, dy: -10 },
              { id: 'pt:E', key: 'E', ...E, step: 2, dx: 0, dy: -14 }
            ],
            circles: [{ id: 'circle:E,A|ABCD', label: 'ABCD', cx: E.x, cy: E.y, r, step: 3 }],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 }, { id: 'seg:BC', a: B, b: C, step: 1 },
              { id: 'seg:CD', a: C, b: D, step: 1 }, { id: 'seg:DA', a: D, b: A, step: 1 },
              { id: 'seg:AC', a: A, b: C, step: 2 }, { id: 'seg:BD', a: B, b: D, step: 2 }
            ],
            angles: [
              { id: 'angle:DAC', vertex: A, p1: D, p2: C, r: 22, arcs: 1, step: 2 },
              { id: 'angle:ADB', vertex: D, p1: A, p2: B, r: 22, arcs: 1, step: 2 }
            ],
            polygons: [{ id: 'tri:ABCD', pts: [A, B, C, D], step: 1 }]
          };
        }
      },

      'IV.10': {
        defaults: { A: { x: 255, y: 185 }, B: { x: 390, y: 185 } },
        build(f) {
          const A = f.A, B = f.B;
          const r = dist(A, B);
          const broken = r < 30;
          const phi = (Math.sqrt(5) - 1) / 2;
          const u = sub(B, A);
          const C = add(A, scale(u, phi));
          const D = add(A, rot(u, Math.PI / 5)); // 36° from AB
          const det = 2 * (A.x*(C.y-D.y) + C.x*(D.y-A.y) + D.x*(A.y-C.y));
          const ux = Math.abs(det) < 1 ? A.x : ((A.x*A.x+A.y*A.y)*(C.y-D.y) + (C.x*C.x+C.y*C.y)*(D.y-A.y) + (D.x*D.x+D.y*D.y)*(A.y-C.y)) / det;
          const uy = Math.abs(det) < 1 ? A.y : ((A.x*A.x+A.y*A.y)*(D.x-C.x) + (C.x*C.x+C.y*C.y)*(A.x-D.x) + (D.x*D.x+D.y*D.y)*(C.x-A.x)) / det;
          const O2 = { x: ux, y: uy }, r2 = dist(O2, A);
          return {
            broken,
            warnings: broken ? ['Porušena podmínka IV.10: body A a B dané úsečky splývají.'] : [],
            metrics: `Zlatý trojúhelník △ABD nad AB (${r.toFixed(0)}): ∠A = 36°, ∠B = ∠D = 72° (|AC| = |BD| = ${(r*phi).toFixed(1)})`,
            points: [
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: -16, dy: -8 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: 12, dy: -4 },
              { id: 'pt:C', key: 'C', ...C, step: 2, dx: 0, dy: -14 },
              { id: 'pt:D', key: 'D', ...D, step: 2, dx: 12, dy: 12 }
            ],
            circles: [
              { id: 'circle:A,B|BDE', label: 'BDE', cx: A.x, cy: A.y, r, step: 2 },
              { id: 'circle:O2,A|ACD', label: 'ACD', cx: O2.x, cy: O2.y, r: r2, step: 3, cls: 'construction' }
            ],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:AD', a: A, b: D, step: 2 },
              { id: 'seg:BD', a: B, b: D, step: 2 },
              { id: 'seg:DC', a: D, b: C, step: 3 }
            ],
            angles: [
              { id: 'angle:BAD', vertex: A, p1: B, p2: D, r: 30, arcs: 1, step: 3 },
              { id: 'angle:ABD', vertex: B, p1: A, p2: D, r: 22, arcs: 2, step: 3 },
              { id: 'angle:ADB', vertex: D, p1: B, p2: A, r: 22, arcs: 2, step: 3 },
              { id: 'angle:BDC', vertex: D, p1: B, p2: C, r: 28, arcs: 1, step: 3 }
            ],
            polygons: [
              { id: 'tri:ABD', pts: [A, B, D], step: 2 },
              { id: 'tri:ACD', pts: [A, C, D], step: 3 }
            ]
          };
        }
      },

      'IV.11': {
        defaults: {},
        build(f) {
          const O = { x: 280, y: 215 }, r = 130;
          const pt = (k) => { const a = -Math.PI / 2 + k * 2 * Math.PI / 5; return { x: O.x + r * Math.cos(a), y: O.y + r * Math.sin(a) }; };
          const A = pt(0), E = pt(1), D = pt(2), C = pt(3), B = pt(4);
          return {
            broken: false, warnings: [],
            metrics: 'Pravidelný pětiúhelník ABCDE: △ACD (36°–72°–72° z IV.10) + osy úhlů CE, BD dělí kružnici na 5 dílů',
            points: [
              { id: 'pt:A', key: 'A', ...A, step: 2, dx: 0, dy: -14 },
              { id: 'pt:B', key: 'B', ...B, step: 3, dx: -16, dy: -4 },
              { id: 'pt:C', key: 'C', ...C, step: 2, dx: -14, dy: 14 },
              { id: 'pt:D', key: 'D', ...D, step: 2, dx: 12, dy: 14 },
              { id: 'pt:E', key: 'E', ...E, step: 3, dx: 14, dy: -4 }
            ],
            circles: [{ id: 'circle:O,A|ABCDE', label: 'ABCDE', cx: O.x, cy: O.y, r, step: 1 }],
            segments: [
              { id: 'seg:AC', a: A, b: C, step: 2 }, { id: 'seg:AD', a: A, b: D, step: 2 }, { id: 'seg:CD', a: C, b: D, step: 2 },
              { id: 'seg:CE', a: C, b: E, step: 3, cls: 'construction' }, { id: 'seg:DB', a: D, b: B, step: 3, cls: 'construction' },
              { id: 'seg:AB', a: A, b: B, step: 3 }, { id: 'seg:BC', a: B, b: C, step: 3 },
              { id: 'seg:DE', a: D, b: E, step: 3 }, { id: 'seg:EA', a: E, b: A, step: 3 }
            ],
            angles: [
              { id: 'angle:CAD', vertex: A, p1: C, p2: D, r: 28, arcs: 1, step: 2 },
              { id: 'angle:ACE', vertex: C, p1: A, p2: E, r: 24, arcs: 1, step: 3 },
              { id: 'angle:ADB', vertex: D, p1: B, p2: A, r: 24, arcs: 1, step: 3 }
            ],
            polygons: [
              { id: 'tri:ACD', pts: [A, C, D], step: 2 },
              { id: 'tri:ABCDE', pts: [A, B, C, D, E], step: 3 }
            ]
          };
        }
      },

      'IV.12': {
        defaults: {},
        build(f) {
          const F = { x: 280, y: 215 }, r = 105, R = r / Math.cos(Math.PI / 5);
          const pt = (k, rad, off) => { const a = -Math.PI / 2 + off + k * 2 * Math.PI / 5; return { x: F.x + rad * Math.cos(a), y: F.y + rad * Math.sin(a) }; };
          const A = pt(0, r, 0), E = pt(1, r, 0), D = pt(2, r, 0), C = pt(3, r, 0), B = pt(4, r, 0);
          const G = pt(4, R, Math.PI / 5), H = pt(3, R, Math.PI / 5), K = pt(2, R, Math.PI / 5), L = pt(1, R, Math.PI / 5), M = pt(0, R, Math.PI / 5);
          return {
            broken: false, warnings: [],
            metrics: 'Opsaný pravidelný pětiúhelník GHKLM: tečny ve 5 vrcholech vepsaného pětiúhelníku ABCDE',
            points: [
              { id: 'pt:F', key: 'F', ...F, step: 2, dx: 0, dy: 18 },
              { id: 'pt:A', key: 'A', ...A, step: 2, dx: 0, dy: -12 },
              { id: 'pt:B', key: 'B', ...B, step: 2, dx: -14, dy: -4 },
              { id: 'pt:C', key: 'C', ...C, step: 2, dx: -12, dy: 14 },
              { id: 'pt:D', key: 'D', ...D, step: 2, dx: 10, dy: 14 },
              { id: 'pt:E', key: 'E', ...E, step: 2, dx: 14, dy: -4 },
              { id: 'pt:G', key: 'G', ...G, step: 3, dx: -14, dy: -10 },
              { id: 'pt:H', key: 'H', ...H, step: 3, dx: -16, dy: 8 },
              { id: 'pt:K', key: 'K', ...K, step: 3, dx: 0, dy: 18 },
              { id: 'pt:L', key: 'L', ...L, step: 3, dx: 14, dy: 8 },
              { id: 'pt:M', key: 'M', ...M, step: 3, dx: 14, dy: -10 }
            ],
            circles: [{ id: 'circle:F,A|ABCDE', label: 'ABCDE', cx: F.x, cy: F.y, r, step: 1 }],
            segments: [
              { id: 'seg:FB', a: F, b: B, step: 2, cls: 'construction' }, { id: 'seg:FK', a: F, b: K, step: 2, cls: 'construction' },
              { id: 'seg:FC', a: F, b: C, step: 2, cls: 'construction' }, { id: 'seg:FD', a: F, b: D, step: 2, cls: 'construction' },
              { id: 'seg:GH', a: G, b: H, step: 3 }, { id: 'seg:HK', a: H, b: K, step: 3 },
              { id: 'seg:KL', a: K, b: L, step: 3 }, { id: 'seg:LM', a: L, b: M, step: 3 }, { id: 'seg:MG', a: M, b: G, step: 3 }
            ],
            angles: [
              { id: 'angle:FCK', vertex: C, p1: F, p2: K, r: 15, right: true, step: 3 },
              { id: 'angle:FDK', vertex: D, p1: K, p2: F, r: 15, right: true, step: 3 }
            ],
            polygons: [{ id: 'tri:GHKLM', pts: [G, H, K, L, M], step: 3 }]
          };
        }
      },

      'IV.13': {
        defaults: { C: { x: 204, y: 320 }, D: { x: 356, y: 320 } },
        build(f) {
          const C = f.C, D = f.D;
          const side = dist(C, D);
          const broken = side < 25;
          // Construct regular pentagon C -> D -> E -> A -> B counterclockwise (upwards in SVG)
          let e = sub(D, C);
          const turn = -2 * Math.PI / 5;
          e = rot(e, turn); const E = add(D, e);
          e = rot(e, turn); const A = add(E, e);
          e = rot(e, turn); const B = add(A, e);
          const F = { x: (A.x + B.x + C.x + D.x + E.x) / 5, y: (A.y + B.y + C.y + D.y + E.y) / 5 };
          const mid = (P, Q) => ({ x: (P.x + Q.x) / 2, y: (P.y + Q.y) / 2 });
          const G = mid(B, C), H = mid(C, D), K = mid(D, E), L = mid(E, A), M = mid(A, B);
          const r = dist(F, H);
          return {
            broken,
            warnings: broken ? ['Porušena podmínka IV.13: body C a D strany pětiúhelníku splývají.'] : [],
            metrics: `Daný pravidelný 5-úhelník ABCDE (řídící strana CD = ${side.toFixed(0)}) ⇒ vepsaná kružnice r = ${r.toFixed(1)}`,
            points: [
              { id: 'pt:A', key: 'A', ...A, step: 1, dx: 0, dy: -14 },
              { id: 'pt:B', key: 'B', ...B, step: 1, dx: -16, dy: -4 },
              { id: 'pt:C', key: 'C', ...C, draggable: true, step: 1, dx: -14, dy: 14 },
              { id: 'pt:D', key: 'D', ...D, draggable: true, step: 1, dx: 12, dy: 14 },
              { id: 'pt:E', key: 'E', ...E, step: 1, dx: 14, dy: -4 },
              { id: 'pt:F', key: 'F', ...F, step: 2, dx: 0, dy: -14 },
              { id: 'pt:G', key: 'G', ...G, step: 2, dx: -14, dy: 8 },
              { id: 'pt:H', key: 'H', ...H, step: 2, dx: 0, dy: 16 },
              { id: 'pt:K', key: 'K', ...K, step: 2, dx: 14, dy: 8 },
              { id: 'pt:L', key: 'L', ...L, step: 2, dx: 12, dy: -10 },
              { id: 'pt:M', key: 'M', ...M, step: 2, dx: -12, dy: -10 }
            ],
            circles: [{ id: 'circle:F,G|GHKLM', label: 'GHKLM', cx: F.x, cy: F.y, r, step: 3 }],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 }, { id: 'seg:BC', a: B, b: C, step: 1 }, { id: 'seg:CD', a: C, b: D, step: 1 },
              { id: 'seg:DE', a: D, b: E, step: 1 }, { id: 'seg:EA', a: E, b: A, step: 1 },
              { id: 'seg:FC', a: F, b: C, step: 2, cls: 'construction' }, { id: 'seg:FD', a: F, b: D, step: 2, cls: 'construction' },
              { id: 'seg:FG', a: F, b: G, step: 2 }, { id: 'seg:FH', a: F, b: H, step: 2 }, { id: 'seg:FK', a: F, b: K, step: 2 }
            ],
            angles: [
              { id: 'angle:FGC', vertex: G, p1: F, p2: C, r: 15, right: true, step: 2 },
              { id: 'angle:FHC', vertex: H, p1: C, p2: F, r: 15, right: true, step: 2 }
            ],
            polygons: [{ id: 'tri:ABCDE', pts: [A, B, C, D, E], step: 1 }]
          };
        }
      },

      'IV.14': {
        defaults: { C: { x: 204, y: 320 }, D: { x: 356, y: 320 } },
        build(f) {
          const C = f.C, D = f.D;
          const side = dist(C, D);
          const broken = side < 25;
          let e = sub(D, C);
          const turn = -2 * Math.PI / 5;
          e = rot(e, turn); const E = add(D, e);
          e = rot(e, turn); const A = add(E, e);
          e = rot(e, turn); const B = add(A, e);
          const F = { x: (A.x + B.x + C.x + D.x + E.x) / 5, y: (A.y + B.y + C.y + D.y + E.y) / 5 };
          const R = dist(F, A);
          return {
            broken,
            warnings: broken ? ['Porušena podmínka IV.14: body C a D strany pětiúhelníku splývají.'] : [],
            metrics: `Daný pravidelný 5-úhelník ABCDE (řídící strana CD = ${side.toFixed(0)}) ⇒ opsaná kružnice R = ${R.toFixed(1)}`,
            points: [
              { id: 'pt:A', key: 'A', ...A, step: 1, dx: 0, dy: -14 },
              { id: 'pt:B', key: 'B', ...B, step: 1, dx: -16, dy: -4 },
              { id: 'pt:C', key: 'C', ...C, draggable: true, step: 1, dx: -14, dy: 14 },
              { id: 'pt:D', key: 'D', ...D, draggable: true, step: 1, dx: 12, dy: 14 },
              { id: 'pt:E', key: 'E', ...E, step: 1, dx: 14, dy: -4 },
              { id: 'pt:F', key: 'F', ...F, step: 2, dx: 0, dy: -14 }
            ],
            circles: [{ id: 'circle:F,A|ABCDE', label: 'ABCDE', cx: F.x, cy: F.y, r: R, step: 3 }],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 }, { id: 'seg:BC', a: B, b: C, step: 1 }, { id: 'seg:CD', a: C, b: D, step: 1 },
              { id: 'seg:DE', a: D, b: E, step: 1 }, { id: 'seg:EA', a: E, b: A, step: 1 },
              { id: 'seg:FA', a: F, b: A, step: 2 }, { id: 'seg:FB', a: F, b: B, step: 2 },
              { id: 'seg:FC', a: F, b: C, step: 2 }, { id: 'seg:FD', a: F, b: D, step: 2 }, { id: 'seg:FE', a: F, b: E, step: 2 }
            ],
            angles: [
              { id: 'angle:FCD', vertex: C, p1: F, p2: D, r: 22, arcs: 1, step: 2 },
              { id: 'angle:FDC', vertex: D, p1: C, p2: F, r: 22, arcs: 1, step: 2 }
            ],
            polygons: [{ id: 'tri:ABCDE', pts: [A, B, C, D, E], step: 1 }]
          };
        }
      },

      'IV.15': {
        defaults: {},
        build(f) {
          const G = { x: 280, y: 215 }, r = 125;
          const pt = (k) => { const a = Math.PI + k * Math.PI / 3; return { x: G.x + r * Math.cos(a), y: G.y + r * Math.sin(a) }; };
          const A = pt(0), B = pt(1), C = pt(2), D = pt(3), E = pt(4), F = pt(5);
          return {
            broken: false, warnings: [],
            metrics: `Pravidelný šestiúhelník ABCDEF: strana = poloměr kružnice (|AB| = |GA| = r = ${r}, porisma IV.15)`,
            points: [
              { id: 'pt:G', key: 'G', ...G, step: 2, dx: 0, dy: -14 },
              { id: 'pt:A', key: 'A', ...A, step: 2, dx: -16, dy: 4 },
              { id: 'pt:B', key: 'B', ...B, step: 3, dx: -12, dy: -12 },
              { id: 'pt:C', key: 'C', ...C, step: 2, dx: 10, dy: -12 },
              { id: 'pt:D', key: 'D', ...D, step: 2, dx: 14, dy: 4 },
              { id: 'pt:E', key: 'E', ...E, step: 2, dx: 10, dy: 14 },
              { id: 'pt:F', key: 'F', ...F, step: 3, dx: -12, dy: 14 }
            ],
            circles: [
              { id: 'circle:G,A|ABCDEF', label: 'ABCDEF', cx: G.x, cy: G.y, r, step: 1 },
              { id: 'circle:D,G|EGCH', label: 'EGCH', cx: D.x, cy: D.y, r, step: 2, cls: 'construction' }
            ],
            segments: [
              { id: 'seg:AD', a: A, b: D, step: 2 }, { id: 'seg:BE', a: B, b: E, step: 2, cls: 'construction' }, { id: 'seg:CF', a: C, b: F, step: 2, cls: 'construction' },
              { id: 'seg:AB', a: A, b: B, step: 3 }, { id: 'seg:BC', a: B, b: C, step: 3 }, { id: 'seg:CD', a: C, b: D, step: 3 },
              { id: 'seg:DE', a: D, b: E, step: 3 }, { id: 'seg:EF', a: E, b: F, step: 3 }, { id: 'seg:FA', a: F, b: A, step: 3 }
            ],
            angles: [
              { id: 'angle:EGD', vertex: G, p1: D, p2: E, r: 22, arcs: 1, step: 2 },
              { id: 'angle:DGC', vertex: G, p1: C, p2: D, r: 22, arcs: 1, step: 2 }
            ],
            polygons: [
              { id: 'tri:EGD', pts: [E, G, D], step: 2 },
              { id: 'tri:ABCDEF', pts: [A, B, C, D, E, F], step: 3 }
            ]
          };
        }
      },

      'IV.16': {
        defaults: {},
        build(f) {
          const O = { x: 280, y: 215 }, r = 130;
          const pt15 = (k) => { const a = -Math.PI / 2 + k * 2 * Math.PI / 15; return { x: O.x + r * Math.cos(a), y: O.y + r * Math.sin(a) }; };
          const verts = Array.from({ length: 15 }, (_, k) => pt15(k));
          const A = verts[0];
          const B = verts[3];  // 1/5 = 3/15
          const C = verts[5];  // 1/3 = 5/15
          const E = verts[4];  // midpoint of arc BC -> 1/15!
          const segs15 = verts.map((v, i) => ({ id: i === 3 ? 'seg:BE' : (i === 4 ? 'seg:EC' : `seg:p${i}`), a: v, b: verts[(i + 1) % 15], step: 3 }));
          return {
            broken: false, warnings: [],
            metrics: '1/3 − 1/5 = 2/15; rozpůlením oblouku BC (III.30) vzniká 1/15 kružnice (24° = strana 15-úhelníku)',
            points: [
              { id: 'pt:A', key: 'A', ...A, step: 2, dx: 0, dy: -14 },
              { id: 'pt:B', key: 'B', ...B, step: 2, dx: 14, dy: -4 },
              { id: 'pt:E', key: 'E', ...E, step: 3, dx: 14, dy: 6 },
              { id: 'pt:C', key: 'C', ...C, step: 2, dx: 12, dy: 14 }
            ],
            circles: [{ id: 'circle:O,A|ABCD', label: 'ABCD', cx: O.x, cy: O.y, r, step: 1 }],
            segments: [
              { id: 'seg:AC', a: A, b: C, step: 2, cls: 'construction' },
              { id: 'seg:AB', a: A, b: B, step: 2, cls: 'construction' },
              ...segs15
            ],
            angles: [],
            polygons: [{ id: 'tri:P15', pts: verts, step: 3 }]
          };
        }
      },
'V.1': {
        defaults: { E2: { x: 165, y: 120 }, F2: { x: 195, y: 270 } },
        build(f) {
          const x0 = 65;
          const lenE = Math.max(30, Math.min(130, f.E2.x - x0));
          const lenF = Math.max(30, Math.min(130, f.F2.x - x0));
          const m = 3;
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          const E1 = { x: x0, y: 120 }, E2 = { x: x0 + lenE, y: 120 };
          const A = { x: x0, y: 72 }, G = { x: x0 + lenE, y: 72 }, G2 = { x: x0 + 2 * lenE, y: 72 }, B = { x: x0 + m * lenE, y: 72 };
          const F1 = { x: x0, y: 270 }, F2 = { x: x0 + lenF, y: 270 };
          const C = { x: x0, y: 222 }, H = { x: x0 + lenF, y: 222 }, H2 = { x: x0 + 2 * lenF, y: 222 }, D = { x: x0 + m * lenF, y: 222 };
          const S1 = { x: x0, y: 358 }, Sm = { x: x0 + lenE, y: 358 }, S2 = { x: x0 + lenE + lenF, y: 358 };
          return {
            metrics: `m = ${m} | E = ${lenE.toFixed(0)}, F = ${lenF.toFixed(0)} ⇒ AB = ${m*lenE|0}, CD = ${m*lenF|0} | AB+CD = ${m*(lenE+lenF)|0} = ${m}·(E+F)`,
            areaLegend: [
              { group: 'A', label: 'E a díly AB (m·E)' },
              { group: 'B', label: 'F a díly CD (m·F)' }
            ],
            points: [
              { id: 'pt:E', key: 'E2', label: 'E', ...E2, draggable: true, step: 1, dx: 10, dy: 4 },
              { id: 'pt:F', key: 'F2', label: 'F', ...F2, draggable: true, step: 1, dx: 10, dy: 4 },
              { id: 'pt:A', key: 'A', ...A, step: 1, dx: -14, dy: 4 },
              { id: 'pt:B', key: 'B', ...B, step: 1, dx: 10, dy: 4 },
              { id: 'pt:C', key: 'C', ...C, step: 1, dx: -14, dy: 4 },
              { id: 'pt:D', key: 'D', ...D, step: 1, dx: 10, dy: 4 },
              { id: 'pt:G', key: 'G', ...G, step: 2, dx: 0, dy: -12 },
              { id: 'pt:H', key: 'H', ...H, step: 2, dx: 0, dy: -12 }
            ],
            circles: [],
            segments: [
              { id: 'seg:E', a: E1, b: E2, step: 1 },
              { id: 'seg:F', a: F1, b: F2, step: 1 },
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:CD', a: C, b: D, step: 1 },
              { id: 'seg:AG', a: A, b: G, step: 2 },
              { id: 'seg:GB', a: G, b: B, step: 2 },
              { id: 'seg:CH', a: C, b: H, step: 2 },
              { id: 'seg:HD', a: H, b: D, step: 2 },
              { id: 'seg:_t1', a: { x: G2.x, y: 65 }, b: { x: G2.x, y: 79 }, step: 2, cls: 'construction' },
              { id: 'seg:_t2', a: { x: H2.x, y: 215 }, b: { x: H2.x, y: 229 }, step: 2, cls: 'construction' },
              { id: 'seg:_sumE', a: S1, b: Sm, step: 3, cls: 'construction' },
              { id: 'seg:_sumF', a: Sm, b: S2, step: 3, cls: 'construction' }
            ],
            angles: [],
            polygons: [
              bar(x0, 72, m * lenE, 8, 'poly:AB', 1, 'A'),
              bar(x0, 120, lenE, 8, 'poly:E', 1, 'A'),
              bar(x0, 222, m * lenF, 8, 'poly:CD', 1, 'B'),
              bar(x0, 270, lenF, 8, 'poly:F', 1, 'B'),
              bar(x0, 358, lenE, 7, 'poly:sE', 3, 'A'),
              bar(x0 + lenE, 358, lenF, 7, 'poly:sF', 3, 'B')
            ]
          };
        }
      },
      'V.2': {
        defaults: { C2: { x: 145, y: 140 }, F2: { x: 170, y: 310 } },
        build(f) {
          const x0 = 65;
          const c = Math.max(25, Math.min(82, f.C2.x - x0));
          const fv = Math.max(25, Math.min(82, f.F2.x - x0));
          const m = 2, n = 3;
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          const A = { x: x0, y: 88 }, B = { x: x0 + m * c, y: 88 }, G = { x: x0 + (m + n) * c, y: 88 };
          const C1 = { x: x0, y: 140 }, C2 = { x: x0 + c, y: 140 };
          const D = { x: x0, y: 258 }, E = { x: x0 + m * fv, y: 258 }, H = { x: x0 + (m + n) * fv, y: 258 };
          const F1 = { x: x0, y: 310 }, F2 = { x: x0 + fv, y: 310 };
          return {
            metrics: `m = ${m}, n = ${n} | AG = ${m}C + ${n}C = ${m+n}C (${(m+n)*c|0}) | DH = ${m}F + ${n}F = ${m+n}F (${(m+n)*fv|0})`,
            areaLegend: [
              { group: 'A', label: 'm-násobky AB, DE' },
              { group: 'B', label: 'n-násobky BG, EH' }
            ],
            points: [
              { id: 'pt:C', key: 'C2', label: 'C', ...C2, draggable: true, step: 1, dx: 10, dy: 4 },
              { id: 'pt:F', key: 'F2', label: 'F', ...F2, draggable: true, step: 1, dx: 10, dy: 4 },
              { id: 'pt:A', key: 'A', ...A, step: 1, dx: -14, dy: 4 },
              { id: 'pt:B', key: 'B', ...B, step: 1, dx: 0, dy: -12 },
              { id: 'pt:G', key: 'G', ...G, step: 1, dx: 10, dy: 4 },
              { id: 'pt:D', key: 'D', ...D, step: 1, dx: -14, dy: 4 },
              { id: 'pt:E', key: 'E', ...E, step: 1, dx: 0, dy: -12 },
              { id: 'pt:H', key: 'H', ...H, step: 1, dx: 10, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:C', a: C1, b: C2, step: 1 },
              { id: 'seg:F', a: F1, b: F2, step: 1 },
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:BG', a: B, b: G, step: 1 },
              { id: 'seg:AG', a: A, b: G, step: 2 },
              { id: 'seg:DE', a: D, b: E, step: 1 },
              { id: 'seg:EH', a: E, b: H, step: 1 },
              { id: 'seg:DH', a: D, b: H, step: 2 }
            ],
            angles: [],
            polygons: [
              bar(x0, 88, m * c, 8, 'poly:AB', 1, 'A'),
              bar(x0 + m * c, 88, n * c, 8, 'poly:BG', 1, 'B'),
              bar(x0, 140, c, 7, 'poly:C', 1, 'A'),
              bar(x0, 258, m * fv, 8, 'poly:DE', 1, 'A'),
              bar(x0 + m * fv, 258, n * fv, 8, 'poly:EH', 1, 'B'),
              bar(x0, 310, fv, 7, 'poly:F', 1, 'A')
            ]
          };
        }
      },
      'V.3': {
        defaults: { B2: { x: 120, y: 118 }, D2: { x: 132, y: 278 } },
        build(f) {
          const x0 = 65;
          const b = Math.max(22, Math.min(68, f.B2.x - x0));
          const d = Math.max(22, Math.min(68, f.D2.x - x0));
          const m = 2, k = 3;
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          const A1 = { x: x0, y: 74 }, A2 = { x: x0 + m * b, y: 74 };
          const B1 = { x: x0, y: 118 }, B2 = { x: x0 + b, y: 118 };
          const E = { x: x0, y: 168 }, K = { x: x0 + m * b, y: 168 }, F = { x: x0 + k * m * b, y: 168 };
          const C1 = { x: x0, y: 234 }, C2 = { x: x0 + m * d, y: 234 };
          const D1 = { x: x0, y: 278 }, D2 = { x: x0 + d, y: 278 };
          const G = { x: x0, y: 328 }, L = { x: x0 + m * d, y: 328 }, H = { x: x0 + k * m * d, y: 328 };
          return {
            metrics: `A = ${m}B, C = ${m}D; EF = ${k}A = ${k*m}B (${k*m*b|0}), GH = ${k}C = ${k*m}D (${k*m*d|0})`,
            areaLegend: [
              { group: 'A', label: 'A = m·B a násobek EF = k·A' },
              { group: 'B', label: 'C = m·D a násobek GH = k·C' }
            ],
            points: [
              { id: 'pt:B', key: 'B2', label: 'B', ...B2, draggable: true, step: 1, dx: 10, dy: 4 },
              { id: 'pt:D', key: 'D2', label: 'D', ...D2, draggable: true, step: 1, dx: 10, dy: 4 },
              { id: 'pt:A', key: 'A', ...A2, step: 1, dx: 10, dy: 4 },
              { id: 'pt:C', key: 'C', ...C2, step: 1, dx: 10, dy: 4 },
              { id: 'pt:E', key: 'E', ...E, step: 1, dx: -14, dy: 4 },
              { id: 'pt:K', key: 'K', ...K, step: 2, dx: 0, dy: -12 },
              { id: 'pt:F', key: 'F', ...F, step: 1, dx: 10, dy: 4 },
              { id: 'pt:G', key: 'G', ...G, step: 1, dx: -14, dy: 4 },
              { id: 'pt:L', key: 'L', ...L, step: 2, dx: 0, dy: -12 },
              { id: 'pt:H', key: 'H', ...H, step: 1, dx: 10, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: A1, b: A2, step: 1 },
              { id: 'seg:B', a: B1, b: B2, step: 1 },
              { id: 'seg:C', a: C1, b: C2, step: 1 },
              { id: 'seg:D', a: D1, b: D2, step: 1 },
              { id: 'seg:EF', a: E, b: F, step: 1 },
              { id: 'seg:GH', a: G, b: H, step: 1 },
              { id: 'seg:EK', a: E, b: K, step: 2 },
              { id: 'seg:KF', a: K, b: F, step: 2 },
              { id: 'seg:GL', a: G, b: L, step: 2 },
              { id: 'seg:LH', a: L, b: H, step: 2 }
            ],
            angles: [],
            polygons: [
              bar(x0, 74, m * b, 7, 'poly:A', 1, 'A'),
              bar(x0, 168, k * m * b, 8, 'poly:EF', 1, 'A'),
              bar(x0, 234, m * d, 7, 'poly:C', 1, 'B'),
              bar(x0, 328, k * m * d, 8, 'poly:GH', 1, 'B')
            ]
          };
        }
      },
      'V.4': {
        defaults: { A2: { x: 145, y: 58 }, B2: { x: 120, y: 94 }, C2: { x: 170, y: 130 } },
        build(f) {
          const x0 = 60;
          const a = Math.max(25, Math.min(95, f.A2.x - x0));
          const b = Math.max(25, Math.min(95, f.B2.x - x0));
          const c = Math.max(25, Math.min(110, f.C2.x - x0));
          const d = (c * b) / a;
          const m = 2, n = 3, p = 2, q = 2;
          const E = m * a, F = m * c, G = n * b, H = n * d;
          const K = p * E, L = p * F, M = q * G, N = q * H;
          const cmp = K > M + 0.5 ? '>' : (K < M - 0.5 ? '<' : '=');
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + Math.min(w, 455), y: y - h }, { x: x + Math.min(w, 455), y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          const seg = (y, w, id, step) => ({ id, a: { x: x0, y }, b: { x: x0 + Math.min(w, 455), y }, step });
          const ptR = (y, w, k, step, drag) => ({ id: 'pt:' + k, key: drag ? k + '2' : k, label: k, x: x0 + Math.min(w, 455), y, draggable: !!drag, step, dx: 10, dy: 4 });
          return {
            metrics: `A:B = ${(a/b).toFixed(2)} = C:D | E:G = ${(E/G).toFixed(2)} = F:H | K ${cmp} M ⇔ L ${cmp} N`,
            areaLegend: [
              { group: 'A', label: 'A, C → E, F → K, L' },
              { group: 'B', label: 'B, D → G, H → M, N' }
            ],
            points: [
              ptR(58, a, 'A', 1, true), ptR(94, b, 'B', 1, true), ptR(130, c, 'C', 1, true), ptR(166, d, 'D', 1, false),
              ptR(208, E, 'E', 1, false), ptR(240, G, 'G', 1, false), ptR(272, F, 'F', 1, false), ptR(304, H, 'H', 1, false),
              ptR(344, K, 'K', 2, false), ptR(368, M, 'M', 2, false), ptR(392, L, 'L', 2, false), ptR(416, N, 'N', 2, false)
            ],
            circles: [],
            segments: [
              seg(58, a, 'seg:A', 1), seg(94, b, 'seg:B', 1), seg(130, c, 'seg:C', 1), seg(166, d, 'seg:D', 1),
              seg(208, E, 'seg:E', 1), seg(240, G, 'seg:G', 1), seg(272, F, 'seg:F', 1), seg(304, H, 'seg:H', 1),
              seg(344, K, 'seg:K', 2), seg(368, M, 'seg:M', 2), seg(392, L, 'seg:L', 2), seg(416, N, 'seg:N', 2)
            ],
            angles: [],
            polygons: [
              bar(x0, 58, a, 6, 'pA', 1, 'A'), bar(x0, 94, b, 6, 'pB', 1, 'B'),
              bar(x0, 130, c, 6, 'pC', 1, 'A'), bar(x0, 166, d, 6, 'pD', 1, 'B'),
              bar(x0, 208, E, 6, 'pE', 1, 'A'), bar(x0, 240, G, 6, 'pG', 1, 'B'),
              bar(x0, 272, F, 6, 'pF', 1, 'A'), bar(x0, 304, H, 6, 'pH', 1, 'B'),
              bar(x0, 344, K, 5, 'pK', 2, 'A'), bar(x0, 368, M, 5, 'pM', 2, 'B'),
              bar(x0, 392, L, 5, 'pL', 2, 'A'), bar(x0, 416, N, 5, 'pN', 2, 'B')
            ]
          };
        }
      },
      'V.5': {
        defaults: { F: { x: 185, y: 260 }, D: { x: 255, y: 260 } },
        build(f) {
          const x0 = 125, m = 3;
          const cf = Math.max(25, Math.min(90, f.F.x - x0));
          const fd = Math.max(20, Math.min(75, f.D.x - (x0 + cf)));
          const cd = cf + fd;
          const A = { x: 65, y: 120 }, E = { x: 65 + m * cf, y: 120 }, B = { x: 65 + m * cd, y: 120 };
          const G = { x: x0 - fd, y: 260 }, C = { x: x0, y: 260 }, F = { x: x0 + cf, y: 260 }, D = { x: x0 + cd, y: 260 };
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `m = ${m} | AB = ${m}·CD (${m*cd|0}), AE = ${m}·CF (${m*cf|0}) ⇒ zbytek EB = ${m}·FD (${m*fd|0})`,
            areaLegend: [
              { group: 'A', label: 'Odečtené části AE = m·CF' },
              { group: 'B', label: 'Zbytky EB = m·FD (= m·CG)' }
            ],
            points: [
              { id: 'pt:F', key: 'F', ...F, draggable: true, step: 1, dx: 0, dy: 18 },
              { id: 'pt:D', key: 'D', ...D, draggable: true, step: 1, dx: 10, dy: 4 },
              { id: 'pt:A', key: 'A', ...A, step: 1, dx: -14, dy: 4 },
              { id: 'pt:E', key: 'E', ...E, step: 1, dx: 0, dy: -14 },
              { id: 'pt:B', key: 'B', ...B, step: 1, dx: 10, dy: 4 },
              { id: 'pt:C', key: 'C', ...C, step: 1, dx: 0, dy: -14 },
              { id: 'pt:G', key: 'G', ...G, step: 2, dx: -14, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:AE', a: A, b: E, step: 1 },
              { id: 'seg:EB', a: E, b: B, step: 1 },
              { id: 'seg:CD', a: C, b: D, step: 1 },
              { id: 'seg:CF', a: C, b: F, step: 1 },
              { id: 'seg:FD', a: F, b: D, step: 1 },
              { id: 'seg:CG', a: G, b: C, step: 2 },
              { id: 'seg:GF', a: G, b: F, step: 3, cls: 'construction' }
            ],
            angles: [],
            polygons: [
              bar(65, 120, m * cf, 9, 'pAE', 1, 'A'),
              bar(65 + m * cf, 120, m * fd, 9, 'pEB', 1, 'B'),
              bar(x0, 260, cf, 9, 'pCF', 1, 'A'),
              bar(x0 + cf, 260, fd, 9, 'pFD', 1, 'B'),
              bar(x0 - fd, 260, fd, 9, 'pCG', 2, 'B')
            ]
          };
        }
      },
      'V.6': {
        defaults: { E2: { x: 145, y: 145 }, F2: { x: 165, y: 315 } },
        build(f) {
          const x0 = 135;
          const e = Math.max(25, Math.min(82, f.E2.x - 65));
          const fv = Math.max(25, Math.min(82, f.F2.x - 65));
          const m = 4, n = 3;
          const A = { x: x0, y: 92 }, G = { x: x0 + n * e, y: 92 }, B = { x: x0 + m * e, y: 92 };
          const E1 = { x: 65, y: 145 }, E2 = { x: 65 + e, y: 145 };
          const K = { x: x0 - fv, y: 262 }, C = { x: x0, y: 262 }, H = { x: x0 + n * fv, y: 262 }, D = { x: x0 + m * fv, y: 262 };
          const F1 = { x: 65, y: 315 }, F2 = { x: 65 + fv, y: 315 };
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `AB = ${m}E, AG = ${n}E ⇒ zbytek GB = E (${e|0}) | CD = ${m}F, CH = ${n}F ⇒ zbytek HD = F (${fv|0})`,
            areaLegend: [
              { group: 'A', label: 'Odečtené násobky AG, CH' },
              { group: 'B', label: 'Zbytky GB = E, HD = F (= CK)' }
            ],
            points: [
              { id: 'pt:E', key: 'E2', label: 'E', ...E2, draggable: true, step: 1, dx: 10, dy: 4 },
              { id: 'pt:F', key: 'F2', label: 'F', ...F2, draggable: true, step: 1, dx: 10, dy: 4 },
              { id: 'pt:A', key: 'A', ...A, step: 1, dx: -14, dy: 4 },
              { id: 'pt:G', key: 'G', ...G, step: 1, dx: 0, dy: -12 },
              { id: 'pt:B', key: 'B', ...B, step: 1, dx: 10, dy: 4 },
              { id: 'pt:C', key: 'C', ...C, step: 1, dx: 0, dy: -12 },
              { id: 'pt:H', key: 'H', ...H, step: 1, dx: 0, dy: -12 },
              { id: 'pt:D', key: 'D', ...D, step: 1, dx: 10, dy: 4 },
              { id: 'pt:K', key: 'K', ...K, step: 2, dx: -14, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:E', a: E1, b: E2, step: 1 },
              { id: 'seg:F', a: F1, b: F2, step: 1 },
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:AG', a: A, b: G, step: 1 },
              { id: 'seg:GB', a: G, b: B, step: 1 },
              { id: 'seg:CD', a: C, b: D, step: 1 },
              { id: 'seg:CH', a: C, b: H, step: 1 },
              { id: 'seg:HD', a: H, b: D, step: 1 },
              { id: 'seg:CK', a: K, b: C, step: 2 },
              { id: 'seg:KH', a: K, b: H, step: 2, cls: 'construction' }
            ],
            angles: [],
            polygons: [
              bar(x0, 92, n * e, 8, 'pAG', 1, 'A'),
              bar(x0 + n * e, 92, (m - n) * e, 8, 'pGB', 1, 'B'),
              bar(65, 145, e, 7, 'pE', 1, 'B'),
              bar(x0, 262, n * fv, 8, 'pCH', 1, 'A'),
              bar(x0 + n * fv, 262, (m - n) * fv, 8, 'pHD', 1, 'B'),
              bar(x0 - fv, 262, fv, 8, 'pCK', 2, 'B'),
              bar(65, 315, fv, 7, 'pF', 1, 'B')
            ]
          };
        }
      },
      'V.7': {
        defaults: { A2: { x: 185, y: 80 }, C2: { x: 155, y: 180 } },
        build(f) {
          const x0 = 65;
          const a = Math.max(30, Math.min(130, f.A2.x - x0));
          const c = Math.max(30, Math.min(130, f.C2.x - x0));
          const m = 3, n = 2;
          const D = m * a, E = m * a, F = n * c;
          const cmp = D > F + 0.5 ? '>' : (D < F - 0.5 ? '<' : '=');
          const seg = (y, w, id, step) => ({ id, a: { x: x0, y }, b: { x: x0 + w, y }, step });
          const bar = (y, w, id, step, grp) => ({ id, pts: [{ x: x0, y: y - 7 }, { x: x0 + w, y: y - 7 }, { x: x0 + w, y: y + 7 }, { x: x0, y: y + 7 }], step, areaGroup: grp });
          return {
            metrics: `A = B = ${a|0}, C = ${c|0} ⇒ A:C = B:C = ${(a/c).toFixed(2)} | D = E = ${D|0} ${cmp} F = ${F|0}`,
            areaLegend: [
              { group: 'A', label: 'Rovné veličiny A = B a násobky D = E' },
              { group: 'B', label: 'Třetí veličina C a násobek F' }
            ],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + a, y: 80, draggable: true, step: 1, dx: 10, dy: 4 },
              { id: 'pt:B', key: 'B', label: 'B', x: x0 + a, y: 130, step: 1, dx: 10, dy: 4 },
              { id: 'pt:C', key: 'C2', label: 'C', x: x0 + c, y: 180, draggable: true, step: 1, dx: 10, dy: 4 },
              { id: 'pt:D', key: 'D', label: 'D', x: x0 + D, y: 255, step: 1, dx: 10, dy: 4 },
              { id: 'pt:E', key: 'E', label: 'E', x: x0 + E, y: 305, step: 1, dx: 10, dy: 4 },
              { id: 'pt:F', key: 'F', label: 'F', x: x0 + F, y: 355, step: 1, dx: 10, dy: 4 }
            ],
            circles: [],
            segments: [
              seg(80, a, 'seg:A', 1), seg(130, a, 'seg:B', 1), seg(180, c, 'seg:C', 1),
              seg(255, D, 'seg:D', 1), seg(305, E, 'seg:E', 1), seg(355, F, 'seg:F', 1)
            ],
            angles: [],
            polygons: [
              bar(80, a, 'pA', 1, 'A'), bar(130, a, 'pB', 1, 'A'), bar(180, c, 'pC', 1, 'B'),
              bar(255, D, 'pD', 1, 'A'), bar(305, E, 'pE', 1, 'A'), bar(355, F, 'pF', 1, 'B')
            ]
          };
        }
      },
      'V.8': {
        defaults: { B: { x: 245, y: 68 }, C2: { x: 185, y: 112 }, D2: { x: 165, y: 156 } },
        build(f) {
          const x0 = 65;
          const ab = Math.max(55, Math.min(240, f.B.x - x0));
          const c = Math.max(30, Math.min(220, f.C2.x - x0));
          const d = Math.max(25, Math.min(130, f.D2.x - x0));
          const broken = ab <= c + 4;
          const ae = Math.max(8, ab - c);
          const m = Math.max(2, Math.ceil((d + 6) / Math.min(ae, c)));
          const FG = Math.min(180, m * ae), GH = Math.min(260, m * c), FH = Math.min(430, FG + GH);
          const K = GH;
          const n = Math.max(2, Math.floor(K / d) + 1);
          const M = Math.min(390, (n - 1) * d), N = Math.min(435, n * d), L = Math.min(350, 2 * d);
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            broken,
            warnings: broken ? [`Porušena podmínka V.8: AB (${ab|0}) musí být ostře větší než C (${c|0})!`] : [],
            metrics: broken ? 'AB ≤ C (nesplněn předpoklad AB > C)' : `AB:D = ${(ab/d).toFixed(2)} > C:D = ${(c/d).toFixed(2)} | m=${m}, n=${n}: FH (${FH|0}) > N (${N|0}) ≥ K (${K|0})`,
            areaLegend: [
              { group: 'A', label: 'Rozdíl AE a násobek FG = m·AE > D' },
              { group: 'B', label: 'C = EB a násobek K = GH = m·C' },
              { group: 'C', label: 'Násobky M, N veličiny D (M ≤ K < N < FH)' }
            ],
            points: [
              { id: 'pt:A', key: 'A', x: x0, y: 68, step: 1, dx: -14, dy: 4 },
              { id: 'pt:E', key: 'E', x: x0 + ae, y: 68, step: 1, dx: 0, dy: -12 },
              { id: 'pt:B', key: 'B', x: x0 + ab, y: 68, draggable: true, step: 1, dx: 10, dy: 4 },
              { id: 'pt:C', key: 'C2', label: 'C', x: x0 + c, y: 112, draggable: true, step: 1, dx: 10, dy: 4 },
              { id: 'pt:D', key: 'D2', label: 'D', x: x0 + d, y: 156, draggable: true, step: 1, dx: 10, dy: 4 },
              { id: 'pt:F', key: 'F', x: x0, y: 224, step: 2, dx: -14, dy: 4 },
              { id: 'pt:G', key: 'G', x: x0 + FG, y: 224, step: 2, dx: 0, dy: -12 },
              { id: 'pt:H', key: 'H', x: x0 + FH, y: 224, step: 2, dx: 10, dy: 4 },
              { id: 'pt:K', key: 'K', x: x0 + K, y: 270, step: 2, dx: 10, dy: 4 },
              { id: 'pt:L', key: 'L', x: x0 + L, y: 316, step: 2, dx: 10, dy: 4 },
              { id: 'pt:M', key: 'M', x: x0 + M, y: 356, step: 2, dx: 10, dy: 4 },
              { id: 'pt:N', key: 'N', x: x0 + N, y: 396, step: 2, dx: 10, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: { x: x0, y: 68 }, b: { x: x0 + ab, y: 68 }, step: 1, broken },
              { id: 'seg:AE', a: { x: x0, y: 68 }, b: { x: x0 + ae, y: 68 }, step: 1 },
              { id: 'seg:EB', a: { x: x0 + ae, y: 68 }, b: { x: x0 + ab, y: 68 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 112 }, b: { x: x0 + c, y: 112 }, step: 1 },
              { id: 'seg:D', a: { x: x0, y: 156 }, b: { x: x0 + d, y: 156 }, step: 1 },
              { id: 'seg:FG', a: { x: x0, y: 224 }, b: { x: x0 + FG, y: 224 }, step: 2 },
              { id: 'seg:GH', a: { x: x0 + FG, y: 224 }, b: { x: x0 + FH, y: 224 }, step: 2 },
              { id: 'seg:FH', a: { x: x0, y: 224 }, b: { x: x0 + FH, y: 224 }, step: 3 },
              { id: 'seg:K', a: { x: x0, y: 270 }, b: { x: x0 + K, y: 270 }, step: 2 },
              { id: 'seg:L', a: { x: x0, y: 316 }, b: { x: x0 + L, y: 316 }, step: 2 },
              { id: 'seg:M', a: { x: x0, y: 356 }, b: { x: x0 + M, y: 356 }, step: 2 },
              { id: 'seg:N', a: { x: x0, y: 396 }, b: { x: x0 + N, y: 396 }, step: 2 }
            ],
            angles: [],
            polygons: [
              bar(x0, 68, ae, 7, 'pAE', 1, 'A'), bar(x0 + ae, 68, ab - ae, 7, 'pEB', 1, 'B'),
              bar(x0, 112, c, 7, 'pC', 1, 'B'), bar(x0, 156, d, 7, 'pD', 1, 'C'),
              bar(x0, 224, FG, 7, 'pFG', 2, 'A'), bar(x0 + FG, 224, FH - FG, 7, 'pGH', 2, 'B'),
              bar(x0, 270, K, 7, 'pK', 2, 'B'), bar(x0, 356, M, 6, 'pM', 2, 'C'), bar(x0, 396, N, 7, 'pN', 2, 'C')
            ]
          };
        }
      },
      'V.9': {
        defaults: { A2: { x: 265, y: 120 }, C2: { x: 205, y: 280 } },
        build(f) {
          const x0 = 65;
          const a = Math.max(40, Math.min(400, f.A2.x - x0));
          const c = Math.max(40, Math.min(400, f.C2.x - x0));
          const bar = (y, w, id, step, grp) => ({ id, pts: [{ x: x0, y: y - 9 }, { x: x0 + w, y: y - 9 }, { x: x0 + w, y: y + 9 }, { x: x0, y: y + 9 }], step, areaGroup: grp });
          return {
            metrics: `A:C = B:C = ${(a/c).toFixed(2)} ⇒ A = B = ${a|0} | C:A = C:B = ${(c/a).toFixed(2)}`,
            areaLegend: [
              { group: 'A', label: 'Veličiny A = B' },
              { group: 'B', label: 'Společná veličina C' }
            ],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + a, y: 120, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B', label: 'B', x: x0 + a, y: 200, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C2', label: 'C', x: x0 + c, y: 280, draggable: true, step: 1, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 120 }, b: { x: x0 + a, y: 120 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 200 }, b: { x: x0 + a, y: 200 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 280 }, b: { x: x0 + c, y: 280 }, step: 1 }
            ],
            angles: [],
            polygons: [bar(120, a, 'pA', 1, 'A'), bar(200, a, 'pB', 1, 'A'), bar(280, c, 'pC', 1, 'B')]
          };
        }
      },
      'V.10': {
        defaults: { A2: { x: 335, y: 120 }, B2: { x: 225, y: 205 }, C2: { x: 185, y: 290 } },
        build(f) {
          const x0 = 65;
          const a = Math.max(40, Math.min(420, f.A2.x - x0));
          const b = Math.max(40, Math.min(420, f.B2.x - x0));
          const c = Math.max(40, Math.min(420, f.C2.x - x0));
          const broken = a <= b;
          const bar = (y, w, id, step, grp) => ({ id, pts: [{ x: x0, y: y - 9 }, { x: x0 + w, y: y - 9 }, { x: x0 + w, y: y + 9 }, { x: x0, y: y + 9 }], step, areaGroup: grp });
          return {
            broken,
            warnings: broken ? [`Pro A:C > B:C musí platit A (${a|0}) > B (${b|0})!`] : [],
            metrics: `A:C = ${(a/c).toFixed(2)} ${a>b?'>':'≤'} B:C = ${(b/c).toFixed(2)} ⇒ A (${a|0}) ${a>b?'>':'≤'} B (${b|0}) | C:B = ${(c/b).toFixed(2)}`,
            areaLegend: [
              { group: 'A', label: 'Větší veličina A (větší poměr k C)' },
              { group: 'B', label: 'Menší veličina B (C k B má větší poměr)' },
              { group: 'C', label: 'Srovnávací veličina C' }
            ],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + a, y: 120, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B2', label: 'B', x: x0 + b, y: 205, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C2', label: 'C', x: x0 + c, y: 290, draggable: true, step: 1, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 120 }, b: { x: x0 + a, y: 120 }, step: 1, broken },
              { id: 'seg:B', a: { x: x0, y: 205 }, b: { x: x0 + b, y: 205 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 290 }, b: { x: x0 + c, y: 290 }, step: 1 }
            ],
            angles: [],
            polygons: [bar(120, a, 'pA', 1, 'A'), bar(205, b, 'pB', 1, 'B'), bar(290, c, 'pC', 1, 'C')]
          };
        }
      },
      'V.11': {
        defaults: { A2: { x: 145, y: 66 }, B2: { x: 115, y: 98 }, C2: { x: 165, y: 130 }, E2: { x: 190, y: 194 } },
        build(f) {
          const x0 = 60;
          const a = Math.max(25, Math.min(100, f.A2.x - x0));
          const b = Math.max(25, Math.min(100, f.B2.x - x0));
          const c = Math.max(25, Math.min(115, f.C2.x - x0));
          const e = Math.max(25, Math.min(130, f.E2.x - x0));
          const d = c * b / a, fv = e * b / a;
          const m = 2, n = 3;
          const G = m * a, H = m * c, K = m * e, L = n * b, M = n * d, N = n * fv;
          const cmp = G > L + 0.5 ? '>' : (G < L - 0.5 ? '<' : '=');
          const seg = (y, w, id, step) => ({ id, a: { x: x0, y }, b: { x: x0 + Math.min(w, 455), y }, step });
          const ptR = (y, w, k, step, drag) => ({ id: 'pt:' + k, key: drag ? k + '2' : k, label: k, x: x0 + Math.min(w, 455), y, draggable: !!drag, step, dx: 10, dy: 4 });
          const bar = (y, w, id, step, grp) => ({ id, pts: [{ x: x0, y: y - 5 }, { x: x0 + Math.min(w, 455), y: y - 5 }, { x: x0 + Math.min(w, 455), y: y + 5 }, { x: x0, y: y + 5 }], step, areaGroup: grp });
          return {
            metrics: `A:B = C:D = E:F = ${(a/b).toFixed(2)} | G ${cmp} L ⇔ H ${cmp} M ⇔ K ${cmp} N`,
            areaLegend: [
              { group: 'A', label: 'Přední A, C, E a násobky G, H, K' },
              { group: 'B', label: 'Zadní B, D, F a násobky L, M, N' }
            ],
            points: [
              ptR(66, a, 'A', 1, true), ptR(98, b, 'B', 1, true), ptR(130, c, 'C', 1, true), ptR(162, d, 'D', 1, false),
              ptR(194, e, 'E', 1, true), ptR(226, fv, 'F', 1, false),
              ptR(266, G, 'G', 2, false), ptR(292, L, 'L', 2, false), ptR(318, H, 'H', 2, false),
              ptR(344, M, 'M', 2, false), ptR(370, K, 'K', 2, false), ptR(396, N, 'N', 2, false)
            ],
            circles: [],
            segments: [
              seg(66, a, 'seg:A', 1), seg(98, b, 'seg:B', 1), seg(130, c, 'seg:C', 1), seg(162, d, 'seg:D', 1),
              seg(194, e, 'seg:E', 1), seg(226, fv, 'seg:F', 1),
              seg(266, G, 'seg:G', 2), seg(292, L, 'seg:L', 2), seg(318, H, 'seg:H', 2),
              seg(344, M, 'seg:M', 2), seg(370, K, 'seg:K', 2), seg(396, N, 'seg:N', 2)
            ],
            angles: [],
            polygons: [
              bar(66, a, 'pA', 1, 'A'), bar(98, b, 'pB', 1, 'B'), bar(130, c, 'pC', 1, 'A'), bar(162, d, 'pD', 1, 'B'),
              bar(194, e, 'pE', 1, 'A'), bar(226, fv, 'pF', 1, 'B'),
              bar(266, G, 'pG', 2, 'A'), bar(292, L, 'pL', 2, 'B'), bar(318, H, 'pH', 2, 'A'),
              bar(344, M, 'pM', 2, 'B'), bar(370, K, 'pK', 2, 'A'), bar(396, N, 'pN', 2, 'B')
            ]
          };
        }
      },
      'V.12': {
        defaults: { A2: { x: 145, y: 66 }, B2: { x: 115, y: 98 }, C2: { x: 165, y: 130 }, E2: { x: 185, y: 194 } },
        build(f) {
          const x0 = 60;
          const a = Math.max(25, Math.min(95, f.A2.x - x0));
          const b = Math.max(25, Math.min(95, f.B2.x - x0));
          const c = Math.max(25, Math.min(105, f.C2.x - x0));
          const e = Math.max(25, Math.min(115, f.E2.x - x0));
          const d = c * b / a, fv = e * b / a;
          const m = 2, n = 2;
          const G = m * a, H = m * c, K = m * e, L = n * b, M = n * d, N = n * fv;
          const seg = (y, w, id, step) => ({ id, a: { x: x0, y }, b: { x: x0 + Math.min(w, 455), y }, step });
          const ptR = (y, w, k, step, drag) => ({ id: 'pt:' + k, key: drag ? k + '2' : k, label: k, x: x0 + Math.min(w, 455), y, draggable: !!drag, step, dx: 10, dy: 4 });
          const bar = (y, w, id, step, grp) => ({ id, pts: [{ x: x0, y: y - 5 }, { x: x0 + Math.min(w, 455), y: y - 5 }, { x: x0 + Math.min(w, 455), y: y + 5 }, { x: x0, y: y + 5 }], step, areaGroup: grp });
          return {
            metrics: `A:B = ${(a/b).toFixed(2)} = (A+C+E):(B+D+F) = ${((a+c+e)/(b+d+fv)).toFixed(2)}`,
            areaLegend: [
              { group: 'A', label: 'Přední A, C, E a součet násobků G+H+K' },
              { group: 'B', label: 'Zadní B, D, F a součet násobků L+M+N' }
            ],
            points: [
              ptR(66, a, 'A', 1, true), ptR(98, b, 'B', 1, true), ptR(130, c, 'C', 1, true), ptR(162, d, 'D', 1, false),
              ptR(194, e, 'E', 1, true), ptR(226, fv, 'F', 1, false),
              ptR(266, G, 'G', 2, false), ptR(292, L, 'L', 2, false), ptR(318, H, 'H', 2, false),
              ptR(344, M, 'M', 2, false), ptR(370, K, 'K', 2, false), ptR(396, N, 'N', 2, false)
            ],
            circles: [],
            segments: [
              seg(66, a, 'seg:A', 1), seg(98, b, 'seg:B', 1), seg(130, c, 'seg:C', 1), seg(162, d, 'seg:D', 1),
              seg(194, e, 'seg:E', 1), seg(226, fv, 'seg:F', 1),
              seg(266, G, 'seg:G', 2), seg(292, L, 'seg:L', 2), seg(318, H, 'seg:H', 2),
              seg(344, M, 'seg:M', 2), seg(370, K, 'seg:K', 2), seg(396, N, 'seg:N', 2)
            ],
            angles: [],
            polygons: [
              bar(66, a, 'pA', 1, 'A'), bar(98, b, 'pB', 1, 'B'), bar(130, c, 'pC', 1, 'A'), bar(162, d, 'pD', 1, 'B'),
              bar(194, e, 'pE', 1, 'A'), bar(226, fv, 'pF', 1, 'B'),
              bar(266, G, 'pG', 2, 'A'), bar(292, L, 'pL', 2, 'B'), bar(318, H, 'pH', 2, 'A'),
              bar(344, M, 'pM', 2, 'B'), bar(370, K, 'pK', 2, 'A'), bar(396, N, 'pN', 2, 'B')
            ]
          };
        }
      },
      'V.13': {
        defaults: { A2: { x: 160, y: 66 }, B2: { x: 120, y: 98 }, E2: { x: 135, y: 194 }, F2: { x: 155, y: 226 } },
        build(f) {
          const x0 = 60;
          const a = Math.max(30, Math.min(115, f.A2.x - x0));
          const b = Math.max(25, Math.min(100, f.B2.x - x0));
          const c = a * 1.15, d = b * 1.15;
          const e = Math.max(25, Math.min(115, f.E2.x - x0));
          const fv = Math.max(25, Math.min(115, f.F2.x - x0));
          const broken = (c / d) <= (e / fv);
          const m = 2, n = 2;
          const M = m * a, N = n * b, G = m * c, K = n * d, H = m * e, L = n * fv;
          const seg = (y, w, id, step) => ({ id, a: { x: x0, y }, b: { x: x0 + Math.min(w, 455), y }, step });
          const ptR = (y, w, k, step, drag) => ({ id: 'pt:' + k, key: drag ? k + '2' : k, label: k, x: x0 + Math.min(w, 455), y, draggable: !!drag, step, dx: 10, dy: 4 });
          const bar = (y, w, id, step, grp) => ({ id, pts: [{ x: x0, y: y - 5 }, { x: x0 + Math.min(w, 455), y: y - 5 }, { x: x0 + Math.min(w, 455), y: y + 5 }, { x: x0, y: y + 5 }], step, areaGroup: grp });
          return {
            broken,
            warnings: broken ? [`Porušena podmínka V.13: C:D (${(c/d).toFixed(2)}) musí být > E:F (${(e/fv).toFixed(2)})!`] : [],
            metrics: `A:B = C:D = ${(a/b).toFixed(2)} ${broken ? '≤' : '>'} E:F = ${(e/fv).toFixed(2)} | M (${M|0}) vs N (${N|0}), H (${H|0}) vs L (${L|0})`,
            areaLegend: [
              { group: 'A', label: 'Stejné poměry A:B = C:D (M, G)' },
              { group: 'B', label: 'Menší poměr E:F (H, L)' }
            ],
            points: [
              ptR(66, a, 'A', 1, true), ptR(98, b, 'B', 1, true), ptR(130, c, 'C', 1, false), ptR(162, d, 'D', 1, false),
              ptR(194, e, 'E', 1, true), ptR(226, fv, 'F', 1, true),
              ptR(266, M, 'M', 2, false), ptR(292, N, 'N', 2, false), ptR(318, G, 'G', 2, false),
              ptR(344, K, 'K', 2, false), ptR(370, H, 'H', 2, false), ptR(396, L, 'L', 2, false)
            ],
            circles: [],
            segments: [
              seg(66, a, 'seg:A', 1), seg(98, b, 'seg:B', 1), seg(130, c, 'seg:C', 1), seg(162, d, 'seg:D', 1),
              seg(194, e, 'seg:E', 1), seg(226, fv, 'seg:F', 1),
              seg(266, M, 'seg:M', 2), seg(292, N, 'seg:N', 2), seg(318, G, 'seg:G', 2),
              seg(344, K, 'seg:K', 2), seg(370, H, 'seg:H', 2), seg(396, L, 'seg:L', 2)
            ],
            angles: [],
            polygons: [
              bar(66, a, 'pA', 1, 'A'), bar(98, b, 'pB', 1, 'A'), bar(130, c, 'pC', 1, 'A'), bar(162, d, 'pD', 1, 'A'),
              bar(194, e, 'pE', 1, 'B'), bar(226, fv, 'pF', 1, 'B'),
              bar(266, M, 'pM', 2, 'A'), bar(318, G, 'pG', 2, 'A'), bar(370, H, 'pH', 2, 'B'), bar(396, L, 'pL', 2, 'B')
            ]
          };
        }
      },
      'V.14': {
        defaults: { A2: { x: 345, y: 105 }, B2: { x: 255, y: 175 }, C2: { x: 235, y: 245 } },
        build(f) {
          const x0 = 65;
          const a = Math.max(40, Math.min(410, f.A2.x - x0));
          const b = Math.max(40, Math.min(410, f.B2.x - x0));
          const c = Math.max(40, Math.min(410, f.C2.x - x0));
          const d = Math.min(420, c * b / a);
          const rel = a > c + 2 ? '>' : (a < c - 2 ? '<' : '=');
          const bar = (y, w, id, step, grp) => ({ id, pts: [{ x: x0, y: y - 9 }, { x: x0 + w, y: y - 9 }, { x: x0 + w, y: y + 9 }, { x: x0, y: y + 9 }], step, areaGroup: grp });
          return {
            metrics: `A:B = C:D = ${(a/b).toFixed(2)} | A (${a|0}) ${rel} C (${c|0}) ⇒ B (${b|0}) ${rel} D (${d|0})`,
            areaLegend: [
              { group: 'A', label: 'Přední členy A, C' },
              { group: 'B', label: 'Zadní členy B, D' }
            ],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + a, y: 105, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B2', label: 'B', x: x0 + b, y: 175, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C2', label: 'C', x: x0 + c, y: 245, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D', label: 'D', x: x0 + d, y: 315, step: 1, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 105 }, b: { x: x0 + a, y: 105 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 175 }, b: { x: x0 + b, y: 175 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 245 }, b: { x: x0 + c, y: 245 }, step: 1 },
              { id: 'seg:D', a: { x: x0, y: 315 }, b: { x: x0 + d, y: 315 }, step: 1 }
            ],
            angles: [],
            polygons: [bar(105, a, 'pA', 1, 'A'), bar(175, b, 'pB', 1, 'B'), bar(245, c, 'pC', 1, 'A'), bar(315, d, 'pD', 1, 'B')]
          };
        }
      },
      'V.15': {
        defaults: { C2: { x: 165, y: 148 }, F2: { x: 195, y: 308 } },
        build(f) {
          const x0 = 65, m = 3;
          const c = Math.max(30, Math.min(130, f.C2.x - x0));
          const fv = Math.max(30, Math.min(130, f.F2.x - x0));
          const A = { x: x0, y: 92 }, G = { x: x0 + c, y: 92 }, H = { x: x0 + 2 * c, y: 92 }, B = { x: x0 + m * c, y: 92 };
          const D = { x: x0, y: 252 }, K = { x: x0 + fv, y: 252 }, L = { x: x0 + 2 * fv, y: 252 }, E = { x: x0 + m * fv, y: 252 };
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `m = ${m} | C:F = ${(c/fv).toFixed(2)} = AB:DE = ${((m*c)/(m*fv)).toFixed(2)}`,
            areaLegend: [
              { group: 'A', label: 'Díl C a násobek AB = 3·C' },
              { group: 'B', label: 'Díl F a násobek DE = 3·F' }
            ],
            points: [
              { id: 'pt:C', key: 'C2', label: 'C', x: x0 + c, y: 148, draggable: true, step: 1, dx: 10, dy: 4 },
              { id: 'pt:F', key: 'F2', label: 'F', x: x0 + fv, y: 308, draggable: true, step: 1, dx: 10, dy: 4 },
              { id: 'pt:A', key: 'A', ...A, step: 1, dx: -14, dy: 4 },
              { id: 'pt:G', key: 'G', ...G, step: 2, dx: 0, dy: -12 },
              { id: 'pt:H', key: 'H', ...H, step: 2, dx: 0, dy: -12 },
              { id: 'pt:B', key: 'B', ...B, step: 1, dx: 10, dy: 4 },
              { id: 'pt:D', key: 'D', ...D, step: 1, dx: -14, dy: 4 },
              { id: 'pt:K', key: 'K', ...K, step: 2, dx: 0, dy: -12 },
              { id: 'pt:L', key: 'L', ...L, step: 2, dx: 0, dy: -12 },
              { id: 'pt:E', key: 'E', ...E, step: 1, dx: 10, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:C', a: { x: x0, y: 148 }, b: { x: x0 + c, y: 148 }, step: 1 },
              { id: 'seg:F', a: { x: x0, y: 308 }, b: { x: x0 + fv, y: 308 }, step: 1 },
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:DE', a: D, b: E, step: 1 },
              { id: 'seg:AG', a: A, b: G, step: 2 },
              { id: 'seg:GH', a: G, b: H, step: 2 },
              { id: 'seg:HB', a: H, b: B, step: 2 },
              { id: 'seg:DK', a: D, b: K, step: 2 },
              { id: 'seg:KL', a: K, b: L, step: 2 },
              { id: 'seg:LE', a: L, b: E, step: 2 }
            ],
            angles: [],
            polygons: [
              bar(x0, 92, m * c, 8, 'pAB', 1, 'A'), bar(x0, 148, c, 8, 'pC', 1, 'A'),
              bar(x0, 252, m * fv, 8, 'pDE', 1, 'B'), bar(x0, 308, fv, 8, 'pF', 1, 'B')
            ]
          };
        }
      },
      'V.16': {
        defaults: { A2: { x: 185, y: 74 }, B2: { x: 145, y: 114 }, C2: { x: 215, y: 154 } },
        build(f) {
          const x0 = 60;
          const a = Math.max(30, Math.min(130, f.A2.x - x0));
          const b = Math.max(30, Math.min(130, f.B2.x - x0));
          const c = Math.max(30, Math.min(145, f.C2.x - x0));
          const d = c * b / a;
          const m = 2, n = 2;
          const E = m * a, F = m * b, G = n * c, H = n * d;
          const seg = (y, w, id, step) => ({ id, a: { x: x0, y }, b: { x: x0 + Math.min(w, 455), y }, step });
          const ptR = (y, w, k, step, drag) => ({ id: 'pt:' + k, key: drag ? k + '2' : k, label: k, x: x0 + Math.min(w, 455), y, draggable: !!drag, step, dx: 10, dy: 4 });
          const bar = (y, w, id, step, grp) => ({ id, pts: [{ x: x0, y: y - 6 }, { x: x0 + Math.min(w, 455), y: y - 6 }, { x: x0 + Math.min(w, 455), y: y + 6 }, { x: x0, y: y + 6 }], step, areaGroup: grp });
          return {
            metrics: `A:B = C:D = ${(a/b).toFixed(2)} ⇒ střídavě A:C = B:D = ${(a/c).toFixed(2)}`,
            areaLegend: [
              { group: 'A', label: 'A, B a násobky E, F' },
              { group: 'B', label: 'C, D a násobky G, H' }
            ],
            points: [
              ptR(74, a, 'A', 1, true), ptR(114, b, 'B', 1, true), ptR(154, c, 'C', 1, true), ptR(194, d, 'D', 1, false),
              ptR(252, E, 'E', 1, false), ptR(292, F, 'F', 1, false), ptR(332, G, 'G', 1, false), ptR(372, H, 'H', 1, false)
            ],
            circles: [],
            segments: [
              seg(74, a, 'seg:A', 1), seg(114, b, 'seg:B', 1), seg(154, c, 'seg:C', 1), seg(194, d, 'seg:D', 1),
              seg(252, E, 'seg:E', 1), seg(292, F, 'seg:F', 1), seg(332, G, 'seg:G', 1), seg(372, H, 'seg:H', 1)
            ],
            angles: [],
            polygons: [
              bar(74, a, 'pA', 1, 'A'), bar(114, b, 'pB', 1, 'A'), bar(154, c, 'pC', 1, 'B'), bar(194, d, 'pD', 1, 'B'),
              bar(252, E, 'pE', 1, 'A'), bar(292, F, 'pF', 1, 'A'), bar(332, G, 'pG', 1, 'B'), bar(372, H, 'pH', 1, 'B')
            ]
          };
        }
      },
      'V.17': {
        defaults: { E: { x: 145, y: 74 }, B: { x: 205, y: 74 }, F: { x: 165, y: 122 } },
        build(f) {
          const x0 = 60;
          const ae = Math.max(25, Math.min(100, f.E.x - x0));
          const eb = Math.max(20, Math.min(80, f.B.x - (x0 + ae)));
          const cf = Math.max(25, Math.min(110, f.F.x - x0));
          const fd = cf * eb / ae;
          const m = 2, n = 2;
          const gh = m * ae, hk = m * eb, ko = n * eb;
          const lm = m * cf, mn = m * fd, np = n * fd;
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `AB:BE = CD:DF = ${((ae+eb)/eb).toFixed(2)} ⇒ rozdílově AE:EB = CF:FD = ${(ae/eb).toFixed(2)}`,
            areaLegend: [
              { group: 'A', label: 'Rozdíly AE, CF a násobky GH, LM' },
              { group: 'B', label: 'Zadní EB, FD a násobky HK, MN' },
              { group: 'C', label: 'Doplňkové násobky KO, NP' }
            ],
            points: [
              { id: 'pt:A', key: 'A', x: x0, y: 74, step: 1, dx: -14, dy: 4 },
              { id: 'pt:E', key: 'E', x: x0 + ae, y: 74, draggable: true, step: 1, dx: 0, dy: -12 },
              { id: 'pt:B', key: 'B', x: x0 + ae + eb, y: 74, draggable: true, step: 1, dx: 10, dy: 4 },
              { id: 'pt:C', key: 'C', x: x0, y: 122, step: 1, dx: -14, dy: 4 },
              { id: 'pt:F', key: 'F', x: x0 + cf, y: 122, draggable: true, step: 1, dx: 0, dy: -12 },
              { id: 'pt:D', key: 'D', x: x0 + cf + fd, y: 122, step: 1, dx: 10, dy: 4 },
              { id: 'pt:G', key: 'G', x: x0, y: 215, step: 2, dx: -14, dy: 4 },
              { id: 'pt:H', key: 'H', x: x0 + gh, y: 215, step: 2, dx: 0, dy: -12 },
              { id: 'pt:K', key: 'K', x: x0 + gh + hk, y: 215, step: 2, dx: 0, dy: -12 },
              { id: 'pt:O', key: 'O', x: x0 + gh + hk + ko, y: 215, step: 2, dx: 10, dy: 4 },
              { id: 'pt:L', key: 'L', x: x0, y: 310, step: 2, dx: -14, dy: 4 },
              { id: 'pt:M', key: 'M', x: x0 + lm, y: 310, step: 2, dx: 0, dy: -12 },
              { id: 'pt:N', key: 'N', x: x0 + lm + mn, y: 310, step: 2, dx: 0, dy: -12 },
              { id: 'pt:P', key: 'P', x: x0 + lm + mn + np, y: 310, step: 2, dx: 10, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: { x: x0, y: 74 }, b: { x: x0 + ae + eb, y: 74 }, step: 1 },
              { id: 'seg:AE', a: { x: x0, y: 74 }, b: { x: x0 + ae, y: 74 }, step: 1 },
              { id: 'seg:EB', a: { x: x0 + ae, y: 74 }, b: { x: x0 + ae + eb, y: 74 }, step: 1 },
              { id: 'seg:CD', a: { x: x0, y: 122 }, b: { x: x0 + cf + fd, y: 122 }, step: 1 },
              { id: 'seg:CF', a: { x: x0, y: 122 }, b: { x: x0 + cf, y: 122 }, step: 1 },
              { id: 'seg:FD', a: { x: x0 + cf, y: 122 }, b: { x: x0 + cf + fd, y: 122 }, step: 1 },
              { id: 'seg:GH', a: { x: x0, y: 215 }, b: { x: x0 + gh, y: 215 }, step: 2 },
              { id: 'seg:HK', a: { x: x0 + gh, y: 215 }, b: { x: x0 + gh + hk, y: 215 }, step: 2 },
              { id: 'seg:KO', a: { x: x0 + gh + hk, y: 215 }, b: { x: x0 + gh + hk + ko, y: 215 }, step: 2 },
              { id: 'seg:GK', a: { x: x0, y: 215 }, b: { x: x0 + gh + hk, y: 215 }, step: 3 },
              { id: 'seg:HO', a: { x: x0 + gh, y: 215 }, b: { x: x0 + gh + hk + ko, y: 215 }, step: 3 },
              { id: 'seg:LM', a: { x: x0, y: 310 }, b: { x: x0 + lm, y: 310 }, step: 2 },
              { id: 'seg:MN', a: { x: x0 + lm, y: 310 }, b: { x: x0 + lm + mn, y: 310 }, step: 2 },
              { id: 'seg:NP', a: { x: x0 + lm + mn, y: 310 }, b: { x: x0 + lm + mn + np, y: 310 }, step: 2 },
              { id: 'seg:LN', a: { x: x0, y: 310 }, b: { x: x0 + lm + mn, y: 310 }, step: 3 },
              { id: 'seg:MP', a: { x: x0 + lm, y: 310 }, b: { x: x0 + lm + mn + np, y: 310 }, step: 3 }
            ],
            angles: [],
            polygons: [
              bar(x0, 74, ae, 7, 'pAE', 1, 'A'), bar(x0 + ae, 74, eb, 7, 'pEB', 1, 'B'),
              bar(x0, 122, cf, 7, 'pCF', 1, 'A'), bar(x0 + cf, 122, fd, 7, 'pFD', 1, 'B'),
              bar(x0, 215, gh, 7, 'pGH', 2, 'A'), bar(x0 + gh, 215, hk, 7, 'pHK', 2, 'B'), bar(x0 + gh + hk, 215, ko, 7, 'pKO', 2, 'C'),
              bar(x0, 310, lm, 7, 'pLM', 2, 'A'), bar(x0 + lm, 310, mn, 7, 'pMN', 2, 'B'), bar(x0 + lm + mn, 310, np, 7, 'pNP', 2, 'C')
            ]
          };
        }
      },
      'V.18': {
        defaults: { E: { x: 205, y: 120 }, B: { x: 305, y: 120 }, F: { x: 240, y: 260 } },
        build(f) {
          const x0 = 65;
          const ae = Math.max(35, Math.min(200, f.E.x - x0));
          const eb = Math.max(25, Math.min(160, f.B.x - (x0 + ae)));
          const cf = Math.max(35, Math.min(220, f.F.x - x0));
          const fd = Math.min(180, cf * eb / ae);
          const gd = fd * 0.62;
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `AE:EB = CF:FD = ${(ae/eb).toFixed(2)} ⇒ součtově AB:BE = CD:DF = ${((ae+eb)/eb).toFixed(2)}`,
            areaLegend: [
              { group: 'A', label: 'Přední AE, CF' },
              { group: 'B', label: 'Zadní EB, FD' },
              { group: 'C', label: 'Hypotetický bod G (DG < DF → spor)' }
            ],
            points: [
              { id: 'pt:A', key: 'A', x: x0, y: 120, step: 1, dx: -14, dy: 4 },
              { id: 'pt:E', key: 'E', x: x0 + ae, y: 120, draggable: true, step: 1, dx: 0, dy: -14 },
              { id: 'pt:B', key: 'B', x: x0 + ae + eb, y: 120, draggable: true, step: 1, dx: 10, dy: 4 },
              { id: 'pt:C', key: 'C', x: x0, y: 260, step: 1, dx: -14, dy: 4 },
              { id: 'pt:F', key: 'F', x: x0 + cf, y: 260, draggable: true, step: 1, dx: 0, dy: -14 },
              { id: 'pt:G', key: 'G', x: x0 + cf + fd - gd, y: 260, step: 2, dx: 0, dy: 18 },
              { id: 'pt:D', key: 'D', x: x0 + cf + fd, y: 260, step: 1, dx: 10, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: { x: x0, y: 120 }, b: { x: x0 + ae + eb, y: 120 }, step: 1 },
              { id: 'seg:AE', a: { x: x0, y: 120 }, b: { x: x0 + ae, y: 120 }, step: 1 },
              { id: 'seg:EB', a: { x: x0 + ae, y: 120 }, b: { x: x0 + ae + eb, y: 120 }, step: 1 },
              { id: 'seg:BE', a: { x: x0 + ae, y: 120 }, b: { x: x0 + ae + eb, y: 120 }, step: 1 },
              { id: 'seg:CD', a: { x: x0, y: 260 }, b: { x: x0 + cf + fd, y: 260 }, step: 1 },
              { id: 'seg:CF', a: { x: x0, y: 260 }, b: { x: x0 + cf, y: 260 }, step: 1 },
              { id: 'seg:FD', a: { x: x0 + cf, y: 260 }, b: { x: x0 + cf + fd, y: 260 }, step: 1 },
              { id: 'seg:DF', a: { x: x0 + cf, y: 260 }, b: { x: x0 + cf + fd, y: 260 }, step: 1 },
              { id: 'seg:CG', a: { x: x0, y: 260 }, b: { x: x0 + cf + fd - gd, y: 260 }, step: 2, cls: 'hypothetical' },
              { id: 'seg:GD', a: { x: x0 + cf + fd - gd, y: 260 }, b: { x: x0 + cf + fd, y: 260 }, step: 2, cls: 'hypothetical' }
            ],
            angles: [],
            polygons: [
              bar(x0, 120, ae, 9, 'pAE', 1, 'A'), bar(x0 + ae, 120, eb, 9, 'pEB', 1, 'B'),
              bar(x0, 260, cf, 9, 'pCF', 1, 'A'), bar(x0 + cf, 260, fd, 9, 'pFD', 1, 'B'),
              bar(x0 + cf + fd - gd, 260, gd, 5, 'pGD', 2, 'C')
            ]
          };
        }
      },
      'V.19': {
        defaults: { E: { x: 205, y: 135 }, B: { x: 355, y: 135 }, F: { x: 170, y: 275 } },
        build(f) {
          const x0 = 65;
          const ae = Math.max(30, Math.min(200, f.E.x - x0));
          const eb = Math.max(30, Math.min(200, f.B.x - (x0 + ae)));
          const cf = Math.max(30, Math.min(200, f.F.x - x0));
          const fd = Math.min(220, cf * eb / ae);
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `AB:CD = AE:CF = ${((ae+eb)/(cf+fd)).toFixed(2)} ⇒ zbytky EB:FD = ${(eb/fd).toFixed(2)}`,
            areaLegend: [
              { group: 'A', label: 'Odečtené části AE, CF' },
              { group: 'B', label: 'Zbytky EB, FD (týž poměr jako celky)' }
            ],
            points: [
              { id: 'pt:A', key: 'A', x: x0, y: 135, step: 1, dx: -14, dy: 4 },
              { id: 'pt:E', key: 'E', x: x0 + ae, y: 135, draggable: true, step: 1, dx: 0, dy: -14 },
              { id: 'pt:B', key: 'B', x: x0 + ae + eb, y: 135, draggable: true, step: 1, dx: 10, dy: 4 },
              { id: 'pt:C', key: 'C', x: x0, y: 275, step: 1, dx: -14, dy: 4 },
              { id: 'pt:F', key: 'F', x: x0 + cf, y: 275, draggable: true, step: 1, dx: 0, dy: -14 },
              { id: 'pt:D', key: 'D', x: x0 + cf + fd, y: 275, step: 1, dx: 10, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: { x: x0, y: 135 }, b: { x: x0 + ae + eb, y: 135 }, step: 1 },
              { id: 'seg:AE', a: { x: x0, y: 135 }, b: { x: x0 + ae, y: 135 }, step: 1 },
              { id: 'seg:EB', a: { x: x0 + ae, y: 135 }, b: { x: x0 + ae + eb, y: 135 }, step: 1 },
              { id: 'seg:CD', a: { x: x0, y: 275 }, b: { x: x0 + cf + fd, y: 275 }, step: 1 },
              { id: 'seg:CF', a: { x: x0, y: 275 }, b: { x: x0 + cf, y: 275 }, step: 1 },
              { id: 'seg:FD', a: { x: x0 + cf, y: 275 }, b: { x: x0 + cf + fd, y: 275 }, step: 1 }
            ],
            angles: [],
            polygons: [
              bar(x0, 135, ae, 9, 'pAE', 1, 'A'), bar(x0 + ae, 135, eb, 9, 'pEB', 1, 'B'),
              bar(x0, 275, cf, 9, 'pCF', 1, 'A'), bar(x0 + cf, 275, fd, 9, 'pFD', 1, 'B')
            ]
          };
        }
      },
      'V.20': {
        defaults: { A2: { x: 245, y: 80 }, B2: { x: 195, y: 135 }, C2: { x: 155, y: 190 }, D2: { x: 315, y: 265 } },
        build(f) {
          const x0 = 65;
          const a = Math.max(35, Math.min(340, f.A2.x - x0));
          const b = Math.max(35, Math.min(340, f.B2.x - x0));
          const c = Math.max(35, Math.min(340, f.C2.x - x0));
          const d = Math.max(35, Math.min(380, f.D2.x - x0));
          const e = d * b / a, fv = d * c / a;
          const rel = a > c + 2 ? '>' : (a < c - 2 ? '<' : '=');
          const bar = (y, w, id, step, grp) => ({ id, pts: [{ x: x0, y: y - 7 }, { x: x0 + Math.min(w, 440), y: y - 7 }, { x: x0 + Math.min(w, 440), y: y + 7 }, { x: x0, y: y + 7 }], step, areaGroup: grp });
          const seg = (y, w, id, step) => ({ id, a: { x: x0, y }, b: { x: x0 + Math.min(w, 440), y }, step });
          const ptR = (y, w, k, step, drag) => ({ id: 'pt:' + k, key: drag ? k + '2' : k, label: k, x: x0 + Math.min(w, 440), y, draggable: !!drag, step, dx: 12, dy: 4 });
          return {
            metrics: `A:B = D:E, B:C = E:F | A (${a|0}) ${rel} C (${c|0}) ⇒ D (${d|0}) ${rel} F (${fv|0})`,
            areaLegend: [
              { group: 'A', label: 'První trojice A, B, C' },
              { group: 'B', label: 'Druhá trojice D, E, F' }
            ],
            points: [
              ptR(80, a, 'A', 1, true), ptR(135, b, 'B', 1, true), ptR(190, c, 'C', 1, true),
              ptR(265, d, 'D', 1, true), ptR(320, e, 'E', 1, false), ptR(375, fv, 'F', 1, false)
            ],
            circles: [],
            segments: [
              seg(80, a, 'seg:A', 1), seg(135, b, 'seg:B', 1), seg(190, c, 'seg:C', 1),
              seg(265, d, 'seg:D', 1), seg(320, e, 'seg:E', 1), seg(375, fv, 'seg:F', 1)
            ],
            angles: [],
            polygons: [
              bar(80, a, 'pA', 1, 'A'), bar(135, b, 'pB', 1, 'A'), bar(190, c, 'pC', 1, 'A'),
              bar(265, d, 'pD', 1, 'B'), bar(320, e, 'pE', 1, 'B'), bar(375, fv, 'pF', 1, 'B')
            ]
          };
        }
      },
      'V.21': {
        defaults: { A2: { x: 245, y: 80 }, B2: { x: 195, y: 135 }, C2: { x: 155, y: 190 }, D2: { x: 315, y: 265 } },
        build(f) {
          const x0 = 65;
          const a = Math.max(35, Math.min(340, f.A2.x - x0));
          const b = Math.max(35, Math.min(340, f.B2.x - x0));
          const c = Math.max(35, Math.min(340, f.C2.x - x0));
          const d = Math.max(35, Math.min(380, f.D2.x - x0));
          const e = d * c / b, fv = e * b / a;
          const rel = a > c + 2 ? '>' : (a < c - 2 ? '<' : '=');
          const bar = (y, w, id, step, grp) => ({ id, pts: [{ x: x0, y: y - 7 }, { x: x0 + Math.min(w, 440), y: y - 7 }, { x: x0 + Math.min(w, 440), y: y + 7 }, { x: x0, y: y + 7 }], step, areaGroup: grp });
          const seg = (y, w, id, step) => ({ id, a: { x: x0, y }, b: { x: x0 + Math.min(w, 440), y }, step });
          const ptR = (y, w, k, step, drag) => ({ id: 'pt:' + k, key: drag ? k + '2' : k, label: k, x: x0 + Math.min(w, 440), y, draggable: !!drag, step, dx: 12, dy: 4 });
          return {
            metrics: `Překřížená úměra A:B = E:F, B:C = D:E | A (${a|0}) ${rel} C (${c|0}) ⇒ D (${d|0}) ${rel} F (${fv|0})`,
            areaLegend: [
              { group: 'A', label: 'První trojice A, B, C' },
              { group: 'B', label: 'Druhá trojice D, E, F (překřížená)' }
            ],
            points: [
              ptR(80, a, 'A', 1, true), ptR(135, b, 'B', 1, true), ptR(190, c, 'C', 1, true),
              ptR(265, d, 'D', 1, true), ptR(320, e, 'E', 1, false), ptR(375, fv, 'F', 1, false)
            ],
            circles: [],
            segments: [
              seg(80, a, 'seg:A', 1), seg(135, b, 'seg:B', 1), seg(190, c, 'seg:C', 1),
              seg(265, d, 'seg:D', 1), seg(320, e, 'seg:E', 1), seg(375, fv, 'seg:F', 1)
            ],
            angles: [],
            polygons: [
              bar(80, a, 'pA', 1, 'A'), bar(135, b, 'pB', 1, 'A'), bar(190, c, 'pC', 1, 'A'),
              bar(265, d, 'pD', 1, 'B'), bar(320, e, 'pE', 1, 'B'), bar(375, fv, 'pF', 1, 'B')
            ]
          };
        }
      },
      'V.22': {
        defaults: { A2: { x: 165, y: 66 }, B2: { x: 135, y: 98 }, C2: { x: 110, y: 130 }, D2: { x: 205, y: 162 } },
        build(f) {
          const x0 = 60;
          const a = Math.max(25, Math.min(130, f.A2.x - x0));
          const b = Math.max(25, Math.min(130, f.B2.x - x0));
          const c = Math.max(25, Math.min(130, f.C2.x - x0));
          const d = Math.max(25, Math.min(165, f.D2.x - x0));
          const e = d * b / a, fv = d * c / a;
          const m = 2, p = 2, n = 2;
          const G = m * a, H = m * d, K = p * b, L = p * e, M = n * c, N = n * fv;
          const seg = (y, w, id, step) => ({ id, a: { x: x0, y }, b: { x: x0 + Math.min(w, 455), y }, step });
          const ptR = (y, w, k, step, drag) => ({ id: 'pt:' + k, key: drag ? k + '2' : k, label: k, x: x0 + Math.min(w, 455), y, draggable: !!drag, step, dx: 10, dy: 4 });
          const bar = (y, w, id, step, grp) => ({ id, pts: [{ x: x0, y: y - 5 }, { x: x0 + Math.min(w, 455), y: y - 5 }, { x: x0 + Math.min(w, 455), y: y + 5 }, { x: x0, y: y + 5 }], step, areaGroup: grp });
          return {
            metrics: `Ex aequali: A:B = D:E, B:C = E:F ⇒ A:C = ${(a/c).toFixed(2)} = D:F = ${(d/fv).toFixed(2)}`,
            areaLegend: [
              { group: 'A', label: 'A, B, C a násobky G, K, M' },
              { group: 'B', label: 'D, E, F a násobky H, L, N' }
            ],
            points: [
              ptR(66, a, 'A', 1, true), ptR(98, b, 'B', 1, true), ptR(130, c, 'C', 1, true),
              ptR(162, d, 'D', 1, true), ptR(194, e, 'E', 1, false), ptR(226, fv, 'F', 1, false),
              ptR(266, G, 'G', 2, false), ptR(292, K, 'K', 2, false), ptR(318, M, 'M', 2, false),
              ptR(344, H, 'H', 2, false), ptR(370, L, 'L', 2, false), ptR(396, N, 'N', 2, false)
            ],
            circles: [],
            segments: [
              seg(66, a, 'seg:A', 1), seg(98, b, 'seg:B', 1), seg(130, c, 'seg:C', 1),
              seg(162, d, 'seg:D', 1), seg(194, e, 'seg:E', 1), seg(226, fv, 'seg:F', 1),
              seg(266, G, 'seg:G', 2), seg(292, K, 'seg:K', 2), seg(318, M, 'seg:M', 2),
              seg(344, H, 'seg:H', 2), seg(370, L, 'seg:L', 2), seg(396, N, 'seg:N', 2)
            ],
            angles: [],
            polygons: [
              bar(66, a, 'pA', 1, 'A'), bar(98, b, 'pB', 1, 'A'), bar(130, c, 'pC', 1, 'A'),
              bar(162, d, 'pD', 1, 'B'), bar(194, e, 'pE', 1, 'B'), bar(226, fv, 'pF', 1, 'B'),
              bar(266, G, 'pG', 2, 'A'), bar(292, K, 'pK', 2, 'A'), bar(318, M, 'pM', 2, 'A'),
              bar(344, H, 'pH', 2, 'B'), bar(370, L, 'pL', 2, 'B'), bar(396, N, 'pN', 2, 'B')
            ]
          };
        }
      },
      'V.23': {
        defaults: { A2: { x: 165, y: 66 }, B2: { x: 135, y: 98 }, C2: { x: 110, y: 130 }, D2: { x: 205, y: 162 } },
        build(f) {
          const x0 = 60;
          const a = Math.max(25, Math.min(130, f.A2.x - x0));
          const b = Math.max(25, Math.min(130, f.B2.x - x0));
          const c = Math.max(25, Math.min(130, f.C2.x - x0));
          const d = Math.max(25, Math.min(165, f.D2.x - x0));
          const e = d * c / b, fv = e * b / a;
          const m = 2, n = 2;
          const G = m * a, H = m * b, K = m * d, L = n * c, M = n * e, N = n * fv;
          const seg = (y, w, id, step) => ({ id, a: { x: x0, y }, b: { x: x0 + Math.min(w, 455), y }, step });
          const ptR = (y, w, k, step, drag) => ({ id: 'pt:' + k, key: drag ? k + '2' : k, label: k, x: x0 + Math.min(w, 455), y, draggable: !!drag, step, dx: 10, dy: 4 });
          const bar = (y, w, id, step, grp) => ({ id, pts: [{ x: x0, y: y - 5 }, { x: x0 + Math.min(w, 455), y: y - 5 }, { x: x0 + Math.min(w, 455), y: y + 5 }, { x: x0, y: y + 5 }], step, areaGroup: grp });
          return {
            metrics: `Překříženě ex aequali: A:B = E:F, B:C = D:E ⇒ A:C = ${(a/c).toFixed(2)} = D:F = ${(d/fv).toFixed(2)}`,
            areaLegend: [
              { group: 'A', label: 'A, B, C a násobky G, H, L' },
              { group: 'B', label: 'D, E, F a násobky K, M, N' }
            ],
            points: [
              ptR(66, a, 'A', 1, true), ptR(98, b, 'B', 1, true), ptR(130, c, 'C', 1, true),
              ptR(162, d, 'D', 1, true), ptR(194, e, 'E', 1, false), ptR(226, fv, 'F', 1, false),
              ptR(266, G, 'G', 2, false), ptR(292, H, 'H', 2, false), ptR(318, L, 'L', 2, false),
              ptR(344, K, 'K', 2, false), ptR(370, M, 'M', 2, false), ptR(396, N, 'N', 2, false)
            ],
            circles: [],
            segments: [
              seg(66, a, 'seg:A', 1), seg(98, b, 'seg:B', 1), seg(130, c, 'seg:C', 1),
              seg(162, d, 'seg:D', 1), seg(194, e, 'seg:E', 1), seg(226, fv, 'seg:F', 1),
              seg(266, G, 'seg:G', 2), seg(292, H, 'seg:H', 2), seg(318, L, 'seg:L', 2),
              seg(344, K, 'seg:K', 2), seg(370, M, 'seg:M', 2), seg(396, N, 'seg:N', 2)
            ],
            angles: [],
            polygons: [
              bar(66, a, 'pA', 1, 'A'), bar(98, b, 'pB', 1, 'A'), bar(130, c, 'pC', 1, 'A'),
              bar(162, d, 'pD', 1, 'B'), bar(194, e, 'pE', 1, 'B'), bar(226, fv, 'pF', 1, 'B'),
              bar(266, G, 'pG', 2, 'A'), bar(292, H, 'pH', 2, 'A'), bar(318, L, 'pL', 2, 'A'),
              bar(344, K, 'pK', 2, 'B'), bar(370, M, 'pM', 2, 'B'), bar(396, N, 'pN', 2, 'B')
            ]
          };
        }
      },
      'V.24': {
        defaults: { B: { x: 195, y: 100 }, G: { x: 305, y: 100 }, C2: { x: 175, y: 162 }, F2: { x: 210, y: 318 } },
        build(f) {
          const x0 = 65;
          const ab = Math.max(30, Math.min(200, f.B.x - x0));
          const bg = Math.max(30, Math.min(200, f.G.x - (x0 + ab)));
          const c = Math.max(30, Math.min(200, f.C2.x - x0));
          const fv = Math.max(30, Math.min(200, f.F2.x - x0));
          const de = ab * fv / c, eh = bg * fv / c;
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + Math.min(w, 435), y: y - h }, { x: x + Math.min(w, 435), y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `AB:C = DE:F = ${(ab/c).toFixed(2)}, BG:C = EH:F = ${(bg/c).toFixed(2)} ⇒ AG:C = DH:F = ${((ab+bg)/c).toFixed(2)}`,
            areaLegend: [
              { group: 'A', label: 'První části AB, DE' },
              { group: 'B', label: 'Druhé části BG, EH' },
              { group: 'C', label: 'Základy C, F' }
            ],
            points: [
              { id: 'pt:A', key: 'A', x: x0, y: 100, step: 1, dx: -14, dy: 4 },
              { id: 'pt:B', key: 'B', x: x0 + ab, y: 100, draggable: true, step: 1, dx: 0, dy: -14 },
              { id: 'pt:G', key: 'G', x: x0 + ab + bg, y: 100, draggable: true, step: 1, dx: 10, dy: 4 },
              { id: 'pt:C', key: 'C2', label: 'C', x: x0 + c, y: 162, draggable: true, step: 1, dx: 10, dy: 4 },
              { id: 'pt:D', key: 'D', x: x0, y: 256, step: 1, dx: -14, dy: 4 },
              { id: 'pt:E', key: 'E', x: x0 + Math.min(de, 220), y: 256, step: 1, dx: 0, dy: -14 },
              { id: 'pt:H', key: 'H', x: x0 + Math.min(de + eh, 435), y: 256, step: 1, dx: 10, dy: 4 },
              { id: 'pt:F', key: 'F2', label: 'F', x: x0 + fv, y: 318, draggable: true, step: 1, dx: 10, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: { x: x0, y: 100 }, b: { x: x0 + ab, y: 100 }, step: 1 },
              { id: 'seg:BG', a: { x: x0 + ab, y: 100 }, b: { x: x0 + ab + bg, y: 100 }, step: 1 },
              { id: 'seg:AG', a: { x: x0, y: 100 }, b: { x: x0 + ab + bg, y: 100 }, step: 2 },
              { id: 'seg:C', a: { x: x0, y: 162 }, b: { x: x0 + c, y: 162 }, step: 1 },
              { id: 'seg:DE', a: { x: x0, y: 256 }, b: { x: x0 + Math.min(de, 220), y: 256 }, step: 1 },
              { id: 'seg:EH', a: { x: x0 + Math.min(de, 220), y: 256 }, b: { x: x0 + Math.min(de + eh, 435), y: 256 }, step: 1 },
              { id: 'seg:DH', a: { x: x0, y: 256 }, b: { x: x0 + Math.min(de + eh, 435), y: 256 }, step: 2 },
              { id: 'seg:F', a: { x: x0, y: 318 }, b: { x: x0 + fv, y: 318 }, step: 1 }
            ],
            angles: [],
            polygons: [
              bar(x0, 100, ab, 8, 'pAB', 1, 'A'), bar(x0 + ab, 100, bg, 8, 'pBG', 1, 'B'), bar(x0, 162, c, 8, 'pC', 1, 'C'),
              bar(x0, 256, Math.min(de, 220), 8, 'pDE', 1, 'A'), bar(x0 + Math.min(de, 220), 256, Math.min(eh, 215), 8, 'pEH', 1, 'B'), bar(x0, 318, fv, 8, 'pF', 1, 'C')
            ]
          };
        }
      },
      'V.25': {
        defaults: { B: { x: 405, y: 100 }, D: { x: 285, y: 180 }, E2: { x: 255, y: 260 } },
        build(f) {
          const x0 = 65;
          const ab = Math.max(90, Math.min(420, f.B.x - x0));
          const cd = Math.max(50, Math.min(400, f.D.x - x0));
          const e = Math.max(50, Math.min(400, f.E2.x - x0));
          const fv = cd * e / ab;
          const broken = ab <= cd + 4 || ab <= e + 4;
          const ag = Math.min(e, ab - 5), ch = Math.min(fv, cd - 5);
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            broken,
            warnings: broken ? ['Porušena podmínka V.25: AB musí být největší ze všech čtyř veličin!'] : [],
            metrics: `AB (${ab|0}) + F (${fv|0}) = ${(ab+fv)|0} > CD (${cd|0}) + E (${e|0}) = ${(cd+e)|0} (rozdíl GB−HD = ${((ab-ag)-(cd-ch))|0})`,
            areaLegend: [
              { group: 'A', label: 'Oddělené části AG = E a CH = F' },
              { group: 'B', label: 'Zbytky GB > HD' }
            ],
            points: [
              { id: 'pt:A', key: 'A', x: x0, y: 100, step: 1, dx: -14, dy: 4 },
              { id: 'pt:G', key: 'G', x: x0 + ag, y: 100, step: 1, dx: 0, dy: -14 },
              { id: 'pt:B', key: 'B', x: x0 + ab, y: 100, draggable: true, step: 1, dx: 10, dy: 4 },
              { id: 'pt:C', key: 'C', x: x0, y: 180, step: 1, dx: -14, dy: 4 },
              { id: 'pt:H', key: 'H', x: x0 + ch, y: 180, step: 1, dx: 0, dy: -14 },
              { id: 'pt:D', key: 'D', x: x0 + cd, y: 180, draggable: true, step: 1, dx: 10, dy: 4 },
              { id: 'pt:E', key: 'E2', label: 'E', x: x0 + e, y: 260, draggable: true, step: 1, dx: 10, dy: 4 },
              { id: 'pt:F', key: 'F', label: 'F', x: x0 + fv, y: 340, step: 1, dx: 10, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: { x: x0, y: 100 }, b: { x: x0 + ab, y: 100 }, step: 1, broken },
              { id: 'seg:AG', a: { x: x0, y: 100 }, b: { x: x0 + ag, y: 100 }, step: 1 },
              { id: 'seg:GB', a: { x: x0 + ag, y: 100 }, b: { x: x0 + ab, y: 100 }, step: 1 },
              { id: 'seg:CD', a: { x: x0, y: 180 }, b: { x: x0 + cd, y: 180 }, step: 1 },
              { id: 'seg:CH', a: { x: x0, y: 180 }, b: { x: x0 + ch, y: 180 }, step: 1 },
              { id: 'seg:HD', a: { x: x0 + ch, y: 180 }, b: { x: x0 + cd, y: 180 }, step: 1 },
              { id: 'seg:E', a: { x: x0, y: 260 }, b: { x: x0 + e, y: 260 }, step: 1 },
              { id: 'seg:F', a: { x: x0, y: 340 }, b: { x: x0 + fv, y: 340 }, step: 1 }
            ],
            angles: [],
            polygons: [
              bar(x0, 100, ag, 8, 'pAG', 1, 'A'), bar(x0 + ag, 100, ab - ag, 8, 'pGB', 1, 'B'),
              bar(x0, 180, ch, 8, 'pCH', 1, 'A'), bar(x0 + ch, 180, cd - ch, 8, 'pHD', 1, 'B'),
              bar(x0, 260, e, 8, 'pE', 1, 'A'), bar(x0, 340, fv, 8, 'pF', 1, 'A')
            ]
          };
        }
      },
'VI.1': {
        defaults: { A: { x: 265, y: 95 }, B: { x: 185, y: 325 }, C: { x: 285, y: 325 }, D: { x: 375, y: 325 } },
        build(f) {
          const A = f.A, y0 = 325;
          const C = { x: Math.max(190, Math.min(360, f.C.x)), y: y0 };
          const B = { x: Math.max(130, Math.min(C.x - 35, f.B.x)), y: y0 };
          const D = { x: Math.max(C.x + 35, Math.min(430, f.D.x)), y: y0 };
          const bc = C.x - B.x, cd = D.x - C.x;
          const G = { x: B.x - bc, y: y0 }, H = { x: B.x - 2 * bc, y: y0 };
          const K = { x: D.x + cd, y: y0 }, L = { x: D.x + 2 * cd, y: y0 };
          const h = Math.abs(y0 - A.y);
          const E = { x: B.x, y: A.y }, F = { x: D.x, y: A.y };
          const tABC = triArea(A, B, C), tACD = triArea(A, C, D);
          return {
            metrics: `BC:CD = ${(bc / cd).toFixed(2)} | △ABC : △ACD = ${(tABC / tACD).toFixed(2)} (výška h = ${h.toFixed(0)})`,
            areaLegend: [
              { group: 'A', label: '△ABC a rovnoúhlý rovnoběžník EC' },
              { group: 'B', label: '△ACD a rovnoběžník CF' }
            ],
            points: [
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: 0, dy: -12 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: -8, dy: 18 },
              { id: 'pt:C', key: 'C', ...C, draggable: true, step: 1, dx: 0, dy: 18 },
              { id: 'pt:D', key: 'D', ...D, draggable: true, step: 1, dx: 8, dy: 18 },
              { id: 'pt:G', key: 'G', ...G, step: 2, dx: 0, dy: 18 },
              { id: 'pt:H', key: 'H', ...H, step: 2, dx: 0, dy: 18 },
              { id: 'pt:K', key: 'K', ...K, step: 2, dx: 0, dy: 18 },
              { id: 'pt:L', key: 'L', ...L, step: 2, dx: 0, dy: 18 },
              { id: 'pt:E', key: 'E', ...E, step: 4, dx: -10, dy: -10 },
              { id: 'pt:F', key: 'F', ...F, step: 4, dx: 10, dy: -10 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 }, { id: 'seg:AC', a: A, b: C, step: 1 },
              { id: 'seg:AD', a: A, b: D, step: 1 }, { id: 'seg:BC', a: B, b: C, step: 1 },
              { id: 'seg:CD', a: C, b: D, step: 1 },
              { id: 'seg:BG', a: B, b: G, step: 2, cls: 'construction' },
              { id: 'seg:GH', a: G, b: H, step: 2, cls: 'construction' },
              { id: 'seg:DK', a: D, b: K, step: 2, cls: 'construction' },
              { id: 'seg:KL', a: K, b: L, step: 2, cls: 'construction' },
              { id: 'seg:HC', a: H, b: C, step: 2, cls: 'construction' },
              { id: 'seg:CL', a: C, b: L, step: 2, cls: 'construction' },
              { id: 'seg:AG', a: A, b: G, step: 2, cls: 'construction' },
              { id: 'seg:AH', a: A, b: H, step: 2, cls: 'construction' },
              { id: 'seg:AK', a: A, b: K, step: 2, cls: 'construction' },
              { id: 'seg:AL', a: A, b: L, step: 2, cls: 'construction' },
              { id: 'seg:EB', a: E, b: B, step: 4, cls: 'construction' },
              { id: 'seg:EA', a: E, b: A, step: 4, cls: 'construction' },
              { id: 'seg:AF', a: A, b: F, step: 4, cls: 'construction' },
              { id: 'seg:FD', a: F, b: D, step: 4, cls: 'construction' }
            ],
            angles: [],
            polygons: [
              { id: 'tri:ABC', pts: [A, B, C], step: 1, areaGroup: 'A' },
              { id: 'tri:ACD', pts: [A, C, D], step: 1, areaGroup: 'B' },
              { id: 'tri:AHC', pts: [A, H, C], step: 3, areaGroup: 'A' },
              { id: 'tri:ALC', pts: [A, L, C], step: 3, areaGroup: 'B' },
              { id: 'tri:EC', pts: [E, A, C, B], step: 4, areaGroup: 'A' },
              { id: 'tri:CF', pts: [A, F, D, C], step: 4, areaGroup: 'B' }
            ]
          };
        }
      },

      'VI.2': {
        defaults: { A: { x: 270, y: 78 }, B: { x: 110, y: 355 }, C: { x: 445, y: 355 }, D: { x: 198, y: 202 } },
        build(f) {
          const A = f.A, B = f.B, C = f.C;
          const ab = sub(B, A), l2 = ab.x * ab.x + ab.y * ab.y || 1;
          const t = Math.max(0.22, Math.min(0.82, ((f.D.x - A.x) * ab.x + (f.D.y - A.y) * ab.y) / l2));
          const D = add(A, scale(ab, t));
          const E = add(A, scale(sub(C, A), t));
          const bd = dist(B, D), da = dist(D, A), ce = dist(C, E), ea = dist(E, A);
          return {
            metrics: `DE ∥ BC | BD : DA = ${(bd / da).toFixed(2)} = CE : EA = ${(ce / ea).toFixed(2)}`,
            areaLegend: [
              { group: 'A', label: '△BDE = △CDE (stejná základna DE a výška)' },
              { group: 'B', label: '△ADE (horní trojúhelník)' }
            ],
            points: [
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: 0, dy: -12 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: -14, dy: 12 },
              { id: 'pt:C', key: 'C', ...C, draggable: true, step: 1, dx: 14, dy: 12 },
              { id: 'pt:D', key: 'D', ...D, draggable: true, step: 1, dx: -16, dy: -4 },
              { id: 'pt:E', key: 'E', ...E, step: 1, dx: 16, dy: -4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 }, { id: 'seg:AC', a: A, b: C, step: 1 },
              { id: 'seg:BC', a: B, b: C, step: 1 }, { id: 'seg:DE', a: D, b: E, step: 1 },
              { id: 'seg:BD', a: B, b: D, step: 1 }, { id: 'seg:DA', a: D, b: A, step: 1 },
              { id: 'seg:CE', a: C, b: E, step: 1 }, { id: 'seg:EA', a: E, b: A, step: 1 },
              { id: 'seg:BE', a: B, b: E, step: 2, cls: 'construction' },
              { id: 'seg:CD', a: C, b: D, step: 2, cls: 'construction' }
            ],
            angles: [],
            polygons: [
              { id: 'tri:ABC', pts: [A, B, C], step: 1 },
              { id: 'tri:ADE', pts: [A, D, E], step: 2, areaGroup: 'B' },
              { id: 'tri:BDE', pts: [B, D, E], step: 2, areaGroup: 'A' },
              { id: 'tri:CDE', pts: [C, D, E], step: 2, areaGroup: 'A' }
            ]
          };
        }
      },

      'VI.3': {
        defaults: { A: { x: 255, y: 155 }, B: { x: 115, y: 355 }, C: { x: 435, y: 355 } },
        build(f) {
          const A = f.A, B = f.B, C = f.C;
          const ab = dist(A, B), ac = dist(A, C);
          const D = add(B, scale(sub(C, B), ab / (ab + ac)));
          const dirBA = norm(sub(A, B));
          const E = add(A, scale(dirBA, ac));
          const bd = dist(B, D), dc = dist(D, C);
          return {
            metrics: `BD : DC = ${(bd / dc).toFixed(2)} = BA : AC = ${(ab / ac).toFixed(2)} (AE = AC = ${ac.toFixed(0)})`,
            points: [
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: -14, dy: -6 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: -14, dy: 12 },
              { id: 'pt:C', key: 'C', ...C, draggable: true, step: 1, dx: 14, dy: 12 },
              { id: 'pt:D', key: 'D', ...D, step: 1, dx: 0, dy: 18 },
              { id: 'pt:E', key: 'E', ...E, step: 2, dx: 12, dy: -8 }
            ],
            circles: [],
            segments: [
              { id: 'seg:BA', a: B, b: A, step: 1 }, { id: 'seg:AC', a: A, b: C, step: 1 },
              { id: 'seg:BC', a: B, b: C, step: 1 }, { id: 'seg:AD', a: A, b: D, step: 1 },
              { id: 'seg:BD', a: B, b: D, step: 1 }, { id: 'seg:DC', a: D, b: C, step: 1 },
              { id: 'seg:AE', a: A, b: E, step: 2, cls: 'construction' },
              { id: 'seg:CE', a: C, b: E, step: 2, cls: 'construction' }
            ],
            angles: [
              { id: 'angle:BAD', vertex: A, p1: B, p2: D, r: 24, arcs: 1, step: 1 },
              { id: 'angle:CAD', vertex: A, p1: D, p2: C, r: 24, arcs: 1, step: 1 },
              { id: 'angle:ACE', vertex: C, p1: A, p2: E, r: 22, arcs: 1, step: 3 },
              { id: 'angle:AEC', vertex: E, p1: A, p2: C, r: 22, arcs: 1, step: 3 }
            ],
            polygons: [{ id: 'tri:ABC', pts: [A, B, C], step: 1, areaGroup: 'A' }]
          };
        }
      },

      'VI.4': {
        defaults: { B: { x: 90, y: 345 }, C: { x: 295, y: 345 }, A: { x: 185, y: 180 }, E: { x: 455, y: 345 } },
        build(f) {
          const y0 = 345;
          const B = { x: Math.max(60, Math.min(200, f.B.x)), y: y0 };
          const C = { x: Math.max(B.x + 80, Math.min(350, f.C.x)), y: y0 };
          const E = { x: Math.max(C.x + 70, Math.min(505, f.E.x)), y: y0 };
          const A = { x: f.A.x, y: Math.min(260, Math.max(125, f.A.y)) };
          const k = (E.x - C.x) / (C.x - B.x);
          const D = add(C, scale(sub(A, B), k));
          // F is intersection of BA produced and ED produced (also forms parallelogram FACD!)
          const F = add(A, sub(D, C));
          return {
            metrics: `k = CE/BC = ${k.toFixed(2)} | AB:BC = ${(dist(A,B)/dist(B,C)).toFixed(2)} = DE:EC = ${(dist(D,E)/dist(E,C)).toFixed(2)}`,
            areaLegend: [
              { group: 'A', label: '△ABC a △DCE (rovnoúhlé)' },
              { group: 'B', label: 'Rovnoběžník FACD (FA = DC, FD = AC)' }
            ],
            points: [
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: -14, dy: -6 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: -12, dy: 16 },
              { id: 'pt:C', key: 'C', ...C, draggable: true, step: 1, dx: 0, dy: 18 },
              { id: 'pt:E', key: 'E', ...E, draggable: true, step: 1, dx: 12, dy: 16 },
              { id: 'pt:D', key: 'D', ...D, step: 1, dx: 14, dy: -6 },
              { id: 'pt:F', key: 'F', ...F, step: 2, dx: 0, dy: -12 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 }, { id: 'seg:BC', a: B, b: C, step: 1 },
              { id: 'seg:AC', a: A, b: C, step: 1 }, { id: 'seg:DC', a: D, b: C, step: 1 },
              { id: 'seg:CE', a: C, b: E, step: 1 }, { id: 'seg:DE', a: D, b: E, step: 1 },
              { id: 'seg:FA', a: F, b: A, step: 2, cls: 'construction' },
              { id: 'seg:FD', a: F, b: D, step: 2, cls: 'construction' },
              { id: 'seg:BF', a: B, b: F, step: 2, cls: 'construction' },
              { id: 'seg:EF', a: E, b: F, step: 2, cls: 'construction' }
            ],
            angles: [
              { id: 'angle:ABC', vertex: B, p1: A, p2: C, r: 22, arcs: 1, step: 1 },
              { id: 'angle:DCE', vertex: C, p1: D, p2: E, r: 22, arcs: 1, step: 1 },
              { id: 'angle:ACB', vertex: C, p1: A, p2: B, r: 22, arcs: 2, step: 1 },
              { id: 'angle:DEC', vertex: E, p1: D, p2: C, r: 22, arcs: 2, step: 1 }
            ],
            polygons: [
              { id: 'tri:ABC', pts: [A, B, C], step: 1, areaGroup: 'A' },
              { id: 'tri:DCE', pts: [D, C, E], step: 1, areaGroup: 'A' },
              { id: 'tri:FACD', pts: [F, A, C, D], step: 2, areaGroup: 'B' }
            ]
          };
        }
      },

      'VI.5': {
        defaults: { A: { x: 155, y: 125 }, B: { x: 75, y: 295 }, C: { x: 255, y: 295 }, E: { x: 330, y: 245 }, F: { x: 465, y: 245 } },
        build(f) {
          const A = f.A, B = f.B, C = f.C, E = f.E, F = f.F;
          const k = dist(E, F) / Math.max(10, dist(B, C));
          const uBC = norm(sub(C, B)), uEF = norm(sub(F, E));
          const ang = Math.atan2(uEF.y, uEF.x) - Math.atan2(uBC.y, uBC.x);
          const vBA = sub(A, B);
          const D = add(E, scale(rot(vBA, ang), k));
          // G reflected across EF (auxiliary equiangular triangle GEF)
          const footD = footOfPerp(D, E, F);
          const G = add(footD, sub(footD, D));
          return {
            metrics: `AB:DE = BC:EF = CA:FD = ${(1 / k).toFixed(2)} ⇒ ∠A=∠D, ∠B=∠E, ∠C=∠F`,
            areaLegend: [
              { group: 'A', label: '△ABC a △DEF (úměrné strany)' },
              { group: 'B', label: 'Pomocný △GEF ≅ △DEF (sss)' }
            ],
            points: [
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: 0, dy: -12 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: -14, dy: 12 },
              { id: 'pt:C', key: 'C', ...C, draggable: true, step: 1, dx: 12, dy: 12 },
              { id: 'pt:E', key: 'E', ...E, draggable: true, step: 1, dx: -14, dy: 4 },
              { id: 'pt:F', key: 'F', ...F, draggable: true, step: 1, dx: 14, dy: 4 },
              { id: 'pt:D', key: 'D', ...D, step: 1, dx: 0, dy: -12 },
              { id: 'pt:G', key: 'G', ...G, step: 2, dx: 0, dy: 18 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 }, { id: 'seg:BC', a: B, b: C, step: 1 }, { id: 'seg:AC', a: A, b: C, step: 1 },
              { id: 'seg:DE', a: D, b: E, step: 1 }, { id: 'seg:EF', a: E, b: F, step: 1 }, { id: 'seg:DF', a: D, b: F, step: 1 },
              { id: 'seg:EG', a: E, b: G, step: 2, cls: 'construction' },
              { id: 'seg:FG', a: F, b: G, step: 2, cls: 'construction' },
              { id: 'seg:GE', a: G, b: E, step: 2, cls: 'construction' },
              { id: 'seg:GF', a: G, b: F, step: 2, cls: 'construction' }
            ],
            angles: [
              { id: 'angle:ABC', vertex: B, p1: A, p2: C, r: 20, arcs: 1, step: 1 },
              { id: 'angle:DEF', vertex: E, p1: D, p2: F, r: 20, arcs: 1, step: 4 },
              { id: 'angle:FEG', vertex: E, p1: F, p2: G, r: 20, arcs: 1, step: 2 }
            ],
            polygons: [
              { id: 'tri:ABC', pts: [A, B, C], step: 1, areaGroup: 'A' },
              { id: 'tri:DEF', pts: [D, E, F], step: 1, areaGroup: 'A' },
              { id: 'tri:GEF', pts: [G, E, F], step: 2, areaGroup: 'B' }
            ]
          };
        }
      },

      'VI.6': {
        defaults: { A: { x: 155, y: 115 }, B: { x: 75, y: 315 }, C: { x: 255, y: 295 }, D: { x: 380, y: 145 }, F: { x: 480, y: 280 } },
        build(f) {
          const A = f.A, B = f.B, C = f.C, D = f.D, F = f.F;
          const k = dist(D, F) / Math.max(10, dist(A, C));
          const uAC = norm(sub(C, A)), uDF = norm(sub(F, D));
          const ang = Math.atan2(uDF.y, uDF.x) - Math.atan2(uAC.y, uAC.x);
          const E = add(D, scale(rot(sub(B, A), ang), k));
          const footE = footOfPerp(E, D, F);
          const G = add(footE, sub(footE, E));
          return {
            metrics: `∠A = ∠D | BA:AC = ${(dist(B,A)/dist(A,C)).toFixed(2)} = ED:DF = ${(dist(E,D)/dist(D,F)).toFixed(2)} ⇒ podobnost (sus)`,
            areaLegend: [
              { group: 'A', label: '△ABC a △DEF (∠A = ∠D, úměrné přilehlé strany)' },
              { group: 'B', label: 'Pomocný △DGF ≅ △DEF (sus)' }
            ],
            points: [
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: 0, dy: -12 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: -14, dy: 12 },
              { id: 'pt:C', key: 'C', ...C, draggable: true, step: 1, dx: 12, dy: 12 },
              { id: 'pt:D', key: 'D', ...D, draggable: true, step: 1, dx: 0, dy: -12 },
              { id: 'pt:F', key: 'F', ...F, draggable: true, step: 1, dx: 14, dy: 8 },
              { id: 'pt:E', key: 'E', ...E, step: 1, dx: -14, dy: 12 },
              { id: 'pt:G', key: 'G', ...G, step: 2, dx: 14, dy: -8 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 }, { id: 'seg:BC', a: B, b: C, step: 1 }, { id: 'seg:AC', a: A, b: C, step: 1 },
              { id: 'seg:ED', a: E, b: D, step: 1 }, { id: 'seg:DF', a: D, b: F, step: 1 }, { id: 'seg:EF', a: E, b: F, step: 1 },
              { id: 'seg:DG', a: D, b: G, step: 2, cls: 'construction' },
              { id: 'seg:GF', a: G, b: F, step: 2, cls: 'construction' },
              { id: 'seg:GD', a: G, b: D, step: 2, cls: 'construction' }
            ],
            angles: [
              { id: 'angle:BAC', vertex: A, p1: B, p2: C, r: 22, arcs: 1, step: 1 },
              { id: 'angle:EDF', vertex: D, p1: E, p2: F, r: 22, arcs: 1, step: 1 },
              { id: 'angle:FDG', vertex: D, p1: F, p2: G, r: 22, arcs: 1, step: 2 }
            ],
            polygons: [
              { id: 'tri:ABC', pts: [A, B, C], step: 1, areaGroup: 'A' },
              { id: 'tri:DEF', pts: [D, E, F], step: 1, areaGroup: 'A' },
              { id: 'tri:DGF', pts: [D, G, F], step: 2, areaGroup: 'B' }
            ]
          };
        }
      },

      'VI.7': {
        defaults: { A: { x: 165, y: 105 }, B: { x: 80, y: 335 }, C: { x: 270, y: 335 }, D: { x: 395, y: 155 }, F: { x: 470, y: 335 } },
        build(f) {
          const A = f.A, B = f.B, C = f.C, D = f.D, F = f.F;
          const k = dist(D, F) / Math.max(10, dist(A, C));
          const uAC = norm(sub(C, A)), uDF = norm(sub(F, D));
          const ang = Math.atan2(uDF.y, uDF.x) - Math.atan2(uAC.y, uAC.x);
          const E = add(D, scale(rot(sub(B, A), ang), k));
          const G = add(A, scale(sub(C, A), 0.62));
          return {
            metrics: `∠A=∠D, AB:BC = DE:EF = ${(dist(A,B)/dist(B,C)).toFixed(2)} | oba ∠C, ∠F ostré ⇒ podobnost (Ssu)`,
            areaLegend: [
              { group: 'A', label: '△ABC a △DEF (shodné úhly a úměrné strany)' },
              { group: 'D', label: 'Hypotetický △ABG pro důkaz sporem' }
            ],
            points: [
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: 0, dy: -12 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: -14, dy: 12 },
              { id: 'pt:C', key: 'C', ...C, draggable: true, step: 1, dx: 12, dy: 12 },
              { id: 'pt:D', key: 'D', ...D, draggable: true, step: 1, dx: 0, dy: -12 },
              { id: 'pt:F', key: 'F', ...F, draggable: true, step: 1, dx: 12, dy: 12 },
              { id: 'pt:E', key: 'E', ...E, step: 1, dx: -14, dy: 12 },
              { id: 'pt:G', key: 'G', ...G, step: 2, dx: 14, dy: -6 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 }, { id: 'seg:BC', a: B, b: C, step: 1 }, { id: 'seg:AC', a: A, b: C, step: 1 },
              { id: 'seg:DE', a: D, b: E, step: 1 }, { id: 'seg:EF', a: E, b: F, step: 1 }, { id: 'seg:DF', a: D, b: F, step: 1 },
              { id: 'seg:BG', a: B, b: G, step: 2, cls: 'hypothetical' }
            ],
            angles: [
              { id: 'angle:ABC', vertex: B, p1: A, p2: C, r: 22, arcs: 1, step: 1 },
              { id: 'angle:DEF', vertex: E, p1: D, p2: F, r: 22, arcs: 1, step: 1 },
              { id: 'angle:AGB', vertex: G, p1: A, p2: B, r: 18, arcs: 2, step: 2 },
              { id: 'angle:BGC', vertex: G, p1: B, p2: C, r: 18, arcs: 2, step: 2 }
            ],
            polygons: [
              { id: 'tri:ABC', pts: [A, B, C], step: 1, areaGroup: 'A' },
              { id: 'tri:DEF', pts: [D, E, F], step: 1, areaGroup: 'A' },
              { id: 'tri:ABG', pts: [A, B, G], step: 2, areaGroup: 'D' }
            ]
          };
        }
      },

      'VI.8': {
        defaults: { B: { x: 95, y: 325 }, C: { x: 465, y: 325 }, A: { x: 205, y: 145 } },
        build(f) {
          const B = f.B, C = f.C;
          const M = { x: (B.x + C.x) / 2, y: (B.y + C.y) / 2 };
          const R = dist(B, C) / 2;
          let ang = Math.atan2(f.A.y - M.y, f.A.x - M.x);
          if (ang > -0.22) ang = -0.22;
          if (ang < -Math.PI + 0.22) ang = -Math.PI + 0.22;
          const A = { x: M.x + R * Math.cos(ang), y: M.y + R * Math.sin(ang) };
          const D = footOfPerp(A, B, C);
          const ad = dist(A, D), bd = dist(B, D), dc = dist(D, C);
          return {
            metrics: `∠BAC = 90° | AD² = ${(ad*ad).toFixed(0)} = BD·DC = ${(bd*dc).toFixed(0)} | AD = ${ad.toFixed(1)} = √(${bd.toFixed(0)}·${dc.toFixed(0)})`,
            areaLegend: [
              { group: 'A', label: '△ABD ~ △ABC' },
              { group: 'B', label: '△ADC ~ △ABC ~ △ABD' }
            ],
            points: [
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: -14, dy: 12 },
              { id: 'pt:C', key: 'C', ...C, draggable: true, step: 1, dx: 14, dy: 12 },
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: 0, dy: -12 },
              { id: 'pt:D', key: 'D', ...D, step: 1, dx: 0, dy: 18 }
            ],
            circles: [{ id: 'circle:_thales', cx: M.x, cy: M.y, r: R, step: 1, cls: 'construction' }],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 }, { id: 'seg:AC', a: A, b: C, step: 1 },
              { id: 'seg:BC', a: B, b: C, step: 1 }, { id: 'seg:AD', a: A, b: D, step: 1 },
              { id: 'seg:BD', a: B, b: D, step: 2 }, { id: 'seg:DC', a: D, b: C, step: 2 }
            ],
            angles: [
              { id: 'angle:BAC', vertex: A, p1: B, p2: C, r: 18, right: true, step: 1 },
              { id: 'angle:ADB', vertex: D, p1: A, p2: B, r: 16, right: true, step: 1 }
            ],
            polygons: [
              { id: 'tri:ABC', pts: [A, B, C], step: 1 },
              { id: 'tri:ABD', pts: [A, B, D], step: 2, areaGroup: 'A' },
              { id: 'tri:ADC', pts: [A, D, C], step: 2, areaGroup: 'B' }
            ]
          };
        }
      },

      'VI.9': {
        defaults: { A: { x: 95, y: 315 }, B: { x: 465, y: 315 }, D: { x: 185, y: 245 } },
        build(f) {
          const A = f.A, B = f.B, D = f.D;
          const v = sub(D, A);
          const E = add(A, scale(v, 2)), C = add(A, scale(v, 3));
          const F = add(A, scale(sub(B, A), 1 / 3));
          return {
            metrics: `n = 3 | AF = ${(dist(A,F)).toFixed(1)} = ⅓ AB (${dist(A,B).toFixed(1)}) | DF ∥ BC`,
            points: [
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: -14, dy: 8 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: 14, dy: 8 },
              { id: 'pt:D', key: 'D', ...D, draggable: true, step: 2, dx: -10, dy: -12 },
              { id: 'pt:E', key: 'E', ...E, step: 2, dx: -10, dy: -12 },
              { id: 'pt:C', key: 'C', ...C, step: 2, dx: 0, dy: -12 },
              { id: 'pt:F', key: 'F', ...F, step: 3, dx: 0, dy: 18 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:AC', a: A, b: C, step: 2, cls: 'construction' },
              { id: 'seg:AD', a: A, b: D, step: 2 }, { id: 'seg:DE', a: D, b: E, step: 2 }, { id: 'seg:EC', a: E, b: C, step: 2 },
              { id: 'seg:BC', a: B, b: C, step: 2, cls: 'construction' },
              { id: 'seg:DF', a: D, b: F, step: 3 },
              { id: 'seg:AF', a: A, b: F, step: 3 }, { id: 'seg:FB', a: F, b: B, step: 3 }
            ],
            angles: [],
            polygons: [{ id: 'tri:ABC', pts: [A, B, C], step: 2 }]
          };
        }
      },

      'VI.10': {
        defaults: { A: { x: 90, y: 335 }, B: { x: 470, y: 335 }, C: { x: 375, y: 105 }, D: { x: 180, y: 260 }, E: { x: 270, y: 190 } },
        build(f) {
          const A = f.A, B = f.B, C = f.C;
          const ac = sub(C, A), l2 = ac.x * ac.x + ac.y * ac.y || 1;
          let t1 = Math.max(0.15, Math.min(0.45, ((f.D.x - A.x) * ac.x + (f.D.y - A.y) * ac.y) / l2));
          let t2 = Math.max(t1 + 0.15, Math.min(0.85, ((f.E.x - A.x) * ac.x + (f.E.y - A.y) * ac.y) / l2));
          const D = add(A, scale(ac, t1)), E = add(A, scale(ac, t2));
          const F = add(A, scale(sub(B, A), t1)), G = add(A, scale(sub(B, A), t2));
          const H = add(D, scale(sub(B, A), t2 - t1)), K = add(D, scale(sub(B, A), 1 - t1));
          return {
            metrics: `AD:DE:EC = ${(t1).toFixed(2)}:${(t2-t1).toFixed(2)}:${(1-t2).toFixed(2)} = AF:FG:GB`,
            points: [
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: -14, dy: 10 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: 14, dy: 10 },
              { id: 'pt:C', key: 'C', ...C, draggable: true, step: 1, dx: 8, dy: -12 },
              { id: 'pt:D', key: 'D', ...D, draggable: true, step: 1, dx: -14, dy: -8 },
              { id: 'pt:E', key: 'E', ...E, draggable: true, step: 1, dx: -14, dy: -8 },
              { id: 'pt:F', key: 'F', ...F, step: 2, dx: 0, dy: 18 },
              { id: 'pt:G', key: 'G', ...G, step: 2, dx: 0, dy: 18 },
              { id: 'pt:H', key: 'H', ...H, step: 2, dx: 10, dy: -8 },
              { id: 'pt:K', key: 'K', ...K, step: 2, dx: 12, dy: -6 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 }, { id: 'seg:AC', a: A, b: C, step: 1 },
              { id: 'seg:AD', a: A, b: D, step: 1 }, { id: 'seg:DE', a: D, b: E, step: 1 }, { id: 'seg:EC', a: E, b: C, step: 1 },
              { id: 'seg:BC', a: B, b: C, step: 2, cls: 'construction' },
              { id: 'seg:DF', a: D, b: F, step: 2 }, { id: 'seg:EG', a: E, b: G, step: 2 },
              { id: 'seg:DK', a: D, b: K, step: 2, cls: 'construction' },
              { id: 'seg:AF', a: A, b: F, step: 3 }, { id: 'seg:FG', a: F, b: G, step: 3 }, { id: 'seg:GB', a: G, b: B, step: 3 }
            ],
            angles: [],
            polygons: [{ id: 'tri:ABC', pts: [A, B, C], step: 2 }]
          };
        }
      },

      'VI.11': {
        defaults: { A: { x: 95, y: 315 }, B: { x: 255, y: 315 }, C: { x: 215, y: 185 } },
        build(f) {
          const A = f.A, B = f.B, C = f.C;
          const ab = dist(A, B), ac = dist(A, C);
          const uAB = norm(sub(B, A)), uAC = norm(sub(C, A));
          const D = add(B, scale(uAB, ac));
          const ce = (ac * ac) / Math.max(10, ab);
          const E = add(C, scale(uAC, ce));
          return {
            metrics: `a = AB = ${ab.toFixed(0)}, b = AC = BD = ${ac.toFixed(0)} ⇒ x = CE = b²/a = ${ce.toFixed(1)}`,
            points: [
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: -14, dy: 8 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: 0, dy: 18 },
              { id: 'pt:C', key: 'C', ...C, draggable: true, step: 1, dx: -12, dy: -10 },
              { id: 'pt:D', key: 'D', ...D, step: 2, dx: 10, dy: 18 },
              { id: 'pt:E', key: 'E', ...E, step: 2, dx: 10, dy: -10 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 }, { id: 'seg:AC', a: A, b: C, step: 1 },
              { id: 'seg:BD', a: B, b: D, step: 2 }, { id: 'seg:BC', a: B, b: C, step: 2, cls: 'construction' },
              { id: 'seg:DE', a: D, b: E, step: 2 }, { id: 'seg:CE', a: C, b: E, step: 2 }
            ],
            angles: [],
            polygons: [{ id: 'tri:ADE', pts: [A, D, E], step: 2 }]
          };
        }
      },

      'VI.12': {
        defaults: { A2: { x: 185, y: 78 }, B2: { x: 215, y: 118 }, C2: { x: 165, y: 158 } },
        build(f) {
          const x0 = 75;
          const a = Math.max(35, Math.min(180, f.A2.x - x0));
          const b = Math.max(35, Math.min(180, f.B2.x - x0));
          const c = Math.max(35, Math.min(180, f.C2.x - x0));
          const x = (b * c) / a;
          const D = { x: 105, y: 345 };
          const G = { x: D.x + a, y: 345 };
          const E = { x: Math.min(510, G.x + b), y: 345 };
          const ang = -0.62;
          const H = { x: D.x + c * Math.cos(ang), y: D.y + c * Math.sin(ang) };
          const F = { x: H.x + Math.min(220, x) * Math.cos(ang), y: H.y + Math.min(220, x) * Math.sin(ang) };
          return {
            metrics: `A=${a.toFixed(0)}, B=${b.toFixed(0)}, C=${c.toFixed(0)} ⇒ čtvrtá úměrná HF = B·C/A = ${x.toFixed(1)}`,
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + a, y: 78, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B2', label: 'B', x: x0 + b, y: 118, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C2', label: 'C', x: x0 + c, y: 158, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D', ...D, step: 2, dx: -14, dy: 8 },
              { id: 'pt:G', key: 'G', ...G, step: 2, dx: 0, dy: 18 },
              { id: 'pt:E', key: 'E', ...E, step: 2, dx: 12, dy: 18 },
              { id: 'pt:H', key: 'H', ...H, step: 2, dx: -14, dy: -8 },
              { id: 'pt:F', key: 'F', ...F, step: 2, dx: 12, dy: -8 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 78 }, b: { x: x0 + a, y: 78 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 118 }, b: { x: x0 + b, y: 118 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 158 }, b: { x: x0 + c, y: 158 }, step: 1 },
              { id: 'seg:DG', a: D, b: G, step: 2 }, { id: 'seg:GE', a: G, b: E, step: 2 },
              { id: 'seg:DH', a: D, b: H, step: 2 }, { id: 'seg:HF', a: H, b: F, step: 2 },
              { id: 'seg:GH', a: G, b: H, step: 2, cls: 'construction' },
              { id: 'seg:EF', a: E, b: F, step: 2 }
            ],
            angles: [],
            polygons: [{ id: 'tri:DEF', pts: [D, E, F], step: 2 }]
          };
        }
      },

      'VI.13': {
        defaults: { A: { x: 95, y: 315 }, B: { x: 235, y: 315 }, C: { x: 465, y: 315 } },
        build(f) {
          const y0 = 315;
          const A = { x: Math.max(60, Math.min(200, f.A.x)), y: y0 };
          const C = { x: Math.max(A.x + 140, Math.min(500, f.C.x)), y: y0 };
          const B = { x: Math.max(A.x + 25, Math.min(C.x - 25, f.B.x)), y: y0 };
          const M = { x: (A.x + C.x) / 2, y: y0 };
          const R = (C.x - A.x) / 2;
          const ab = B.x - A.x, bc = C.x - B.x;
          const bd = Math.sqrt(ab * bc);
          const D = { x: B.x, y: y0 - bd };
          return {
            metrics: `AB = ${ab.toFixed(0)}, BC = ${bc.toFixed(0)} ⇒ střední úměrná BD = √(AB·BC) = ${bd.toFixed(1)}`,
            areaLegend: [
              { group: 'A', label: '△ABD ~ △DBC ~ △ADC (Thaletova věta + VI.8)' }
            ],
            points: [
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: -14, dy: 14 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: 0, dy: 18 },
              { id: 'pt:C', key: 'C', ...C, draggable: true, step: 1, dx: 14, dy: 14 },
              { id: 'pt:D', key: 'D', ...D, step: 2, dx: 0, dy: -12 }
            ],
            circles: [{ id: 'circle:ADC', cx: M.x, cy: M.y, r: R, step: 2 }],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 }, { id: 'seg:BC', a: B, b: C, step: 1 }, { id: 'seg:AC', a: A, b: C, step: 1 },
              { id: 'seg:BD', a: B, b: D, step: 2 },
              { id: 'seg:AD', a: A, b: D, step: 3, cls: 'construction' },
              { id: 'seg:DC', a: D, b: C, step: 3, cls: 'construction' }
            ],
            angles: [
              { id: 'angle:ADC', vertex: D, p1: A, p2: C, r: 18, right: true, step: 3 },
              { id: 'angle:ABD', vertex: B, p1: A, p2: D, r: 16, right: true, step: 2 }
            ],
            polygons: [{ id: 'tri:ADC', pts: [A, D, C], step: 3, areaGroup: 'A' }]
          };
        }
      },

      'VI.14': {
        defaults: { B: { x: 255, y: 235 }, D: { x: 115, y: 235 }, F: { x: 285, y: 125 }, E: { x: 435, y: 235 } },
        build(f) {
          const B = f.B;
          const D = { x: Math.min(B.x - 60, Math.max(70, f.D.x)), y: B.y };
          const E = { x: Math.max(B.x + 70, Math.min(490, f.E.x)), y: B.y };
          const F = { x: f.F.x, y: Math.min(B.y - 50, Math.max(85, f.F.y)) };
          const db = B.x - D.x, be = E.x - B.x;
          const k = db / be;
          const vBF = sub(F, B);
          const G = add(B, scale(vBF, -k));
          const A = add(D, vBF);
          const C = add(E, scale(vBF, -k));
          const H = add(E, vBF);
          return {
            metrics: `Plochy AB = BC | DB : BE = ${(db/be).toFixed(2)} = BG : BF = ${(dist(B,G)/dist(B,F)).toFixed(2)} (nepřímá úměra)`,
            areaLegend: [
              { group: 'A', label: 'Rovnoběžník AB (= BC)' },
              { group: 'B', label: 'Pomocný rovnoběžník FE' }
            ],
            points: [
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: -12, dy: 16 },
              { id: 'pt:D', key: 'D', ...D, draggable: true, step: 1, dx: -14, dy: 8 },
              { id: 'pt:E', key: 'E', ...E, draggable: true, step: 1, dx: 14, dy: 8 },
              { id: 'pt:F', key: 'F', ...F, draggable: true, step: 1, dx: 8, dy: -12 },
              { id: 'pt:A', key: 'A', ...A, step: 1, dx: -12, dy: -10 },
              { id: 'pt:G', key: 'G', ...G, step: 1, dx: -14, dy: 12 },
              { id: 'pt:C', key: 'C', ...C, step: 1, dx: 14, dy: 12 },
              { id: 'pt:H', key: 'H', ...H, step: 2, dx: 12, dy: -10 }
            ],
            circles: [],
            segments: [
              { id: 'seg:DB', a: D, b: B, step: 1 }, { id: 'seg:BE', a: B, b: E, step: 1 },
              { id: 'seg:FB', a: F, b: B, step: 1 }, { id: 'seg:BG', a: B, b: G, step: 1 },
              { id: 'seg:DA', a: D, b: A, step: 1 }, { id: 'seg:AF', a: A, b: F, step: 1 },
              { id: 'seg:GC', a: G, b: C, step: 1 }, { id: 'seg:CE', a: C, b: E, step: 1 },
              { id: 'seg:FH', a: F, b: H, step: 2, cls: 'construction' },
              { id: 'seg:HE', a: H, b: E, step: 2, cls: 'construction' }
            ],
            angles: [],
            polygons: [
              { id: 'tri:AB', pts: [A, D, B, F], step: 1, areaGroup: 'A' },
              { id: 'tri:BC', pts: [B, E, C, G], step: 1, areaGroup: 'A' },
              { id: 'tri:FE', pts: [F, B, E, H], step: 2, areaGroup: 'B' }
            ]
          };
        }
      },

      'VI.15': {
        defaults: { A: { x: 265, y: 225 }, C: { x: 115, y: 265 }, B: { x: 195, y: 110 }, D: { x: 435, y: 180 } },
        build(f) {
          const A = f.A, C = f.C, B = f.B;
          const uCA = norm(sub(A, C));
          const lenAD = Math.max(70, Math.min(200, dist(A, f.D)));
          const D = add(A, scale(uCA, lenAD));
          const lenAC = dist(A, C), lenAB = dist(A, B);
          const lenAE = (lenAC * lenAB) / lenAD;
          const uBA = norm(sub(A, B));
          const E = add(A, scale(uBA, lenAE));
          return {
            metrics: `△ABC = △ADE (${triArea(A,B,C).toFixed(0)}) | CA : AD = ${(lenAC/lenAD).toFixed(2)} = EA : AB = ${(lenAE/lenAB).toFixed(2)}`,
            areaLegend: [
              { group: 'A', label: '△ABC = △ADE' },
              { group: 'B', label: 'Spojovací △BAD' }
            ],
            points: [
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: -12, dy: 18 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: 0, dy: -12 },
              { id: 'pt:C', key: 'C', ...C, draggable: true, step: 1, dx: -14, dy: 8 },
              { id: 'pt:D', key: 'D', ...D, draggable: true, step: 1, dx: 14, dy: 4 },
              { id: 'pt:E', key: 'E', ...E, step: 1, dx: 12, dy: 14 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 }, { id: 'seg:AC', a: A, b: C, step: 1 }, { id: 'seg:BC', a: B, b: C, step: 1 },
              { id: 'seg:AD', a: A, b: D, step: 1 }, { id: 'seg:AE', a: A, b: E, step: 1 }, { id: 'seg:DE', a: D, b: E, step: 1 },
              { id: 'seg:BD', a: B, b: D, step: 2, cls: 'construction' }
            ],
            angles: [
              { id: 'angle:BAC', vertex: A, p1: B, p2: C, r: 22, arcs: 1, step: 1 },
              { id: 'angle:DAE', vertex: A, p1: D, p2: E, r: 22, arcs: 1, step: 1 }
            ],
            polygons: [
              { id: 'tri:ABC', pts: [A, B, C], step: 1, areaGroup: 'A' },
              { id: 'tri:ADE', pts: [A, D, E], step: 1, areaGroup: 'A' },
              { id: 'tri:BAD', pts: [B, A, D], step: 2, areaGroup: 'B' }
            ]
          };
        }
      },

      'VI.16': {
        defaults: { B: { x: 230, y: 120 }, D: { x: 425, y: 120 }, E2: { x: 180, y: 345 } },
        build(f) {
          const x1 = 75, x2 = 310;
          const a = Math.max(55, Math.min(185, f.B.x - x1));
          const c = Math.max(55, Math.min(185, f.D.x - x2));
          const e = Math.max(45, Math.min(145, f.E2.x - x1));
          const fv = (c * e) / a;
          const A = { x: x1, y: 120 }, B = { x: x1 + a, y: 120 }, G = { x: x1, y: 120 + fv }, G2 = { x: x1 + a, y: 120 + fv };
          const C = { x: x2, y: 120 }, D = { x: x2 + c, y: 120 }, H = { x: x2, y: 120 + e }, H2 = { x: x2 + c, y: 120 + e };
          return {
            metrics: `AB:CD = E:F (${(a/c).toFixed(2)}) ⇔ obdélník AB·F (${(a*fv).toFixed(0)}) = CD·E (${(c*e).toFixed(0)})`,
            areaLegend: [
              { group: 'A', label: 'Obdélník BG = AB × F' },
              { group: 'B', label: 'Obdélník DH = CD × E' }
            ],
            points: [
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: 10, dy: -8 },
              { id: 'pt:D', key: 'D', ...D, draggable: true, step: 1, dx: 10, dy: -8 },
              { id: 'pt:E', key: 'E2', label: 'E', x: x1 + e, y: 345, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:A', key: 'A', ...A, step: 1, dx: -12, dy: -8 },
              { id: 'pt:C', key: 'C', ...C, step: 1, dx: -12, dy: -8 },
              { id: 'pt:G', key: 'G', ...G, step: 2, dx: -12, dy: 12 },
              { id: 'pt:H', key: 'H', ...H, step: 2, dx: -12, dy: 12 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 }, { id: 'seg:CD', a: C, b: D, step: 1 },
              { id: 'seg:E', a: { x: x1, y: 345 }, b: { x: x1 + e, y: 345 }, step: 1 },
              { id: 'seg:F', a: { x: x2, y: 345 }, b: { x: x2 + fv, y: 345 }, step: 1 },
              { id: 'seg:AG', a: A, b: G, step: 2 }, { id: 'seg:CH', a: C, b: H, step: 2 }
            ],
            angles: [],
            polygons: [
              { id: 'tri:BG', pts: [A, B, G2, G], step: 2, areaGroup: 'A' },
              { id: 'tri:DH', pts: [C, D, H2, H], step: 2, areaGroup: 'B' }
            ]
          };
        }
      },

      'VI.17': {
        defaults: { A2: { x: 255, y: 120 }, B2: { x: 205, y: 175 } },
        build(f) {
          const x0 = 80;
          const a = Math.max(60, Math.min(200, f.A2.x - x0));
          const b = Math.max(45, Math.min(160, f.B2.x - x0));
          const c = (b * b) / a;
          const R1 = [{ x: 80, y: 235 }, { x: 80 + a, y: 235 }, { x: 80 + a, y: 235 + c }, { x: 80, y: 235 + c }];
          const R2 = [{ x: 320, y: 235 }, { x: 320 + b, y: 235 }, { x: 320 + b, y: 235 + b }, { x: 320, y: 235 + b }];
          return {
            metrics: `A:B = B:C (${(a/b).toFixed(2)}) ⇔ obdélník A·C (${(a*c).toFixed(0)}) = čtverec B² (${(b*b).toFixed(0)})`,
            areaLegend: [
              { group: 'A', label: 'Obdélník A × C' },
              { group: 'B', label: 'Čtverec B² (= B × D)' }
            ],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + a, y: 120, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B2', label: 'B', x: x0 + b, y: 175, draggable: true, step: 1, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 120 }, b: { x: x0 + a, y: 120 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 175 }, b: { x: x0 + b, y: 175 }, step: 1 },
              { id: 'seg:C', a: { x: 320, y: 120 }, b: { x: 320 + c, y: 120 }, step: 1 },
              { id: 'seg:D', a: { x: 320, y: 175 }, b: { x: 320 + b, y: 175 }, step: 2, cls: 'construction' }
            ],
            angles: [],
            polygons: [
              { id: 'tri:AC', pts: R1, step: 2, areaGroup: 'A' },
              { id: 'tri:B2', pts: R2, step: 2, areaGroup: 'B' }
            ]
          };
        }
      },

      'VI.18': {
        defaults: { A: { x: 285, y: 315 }, B: { x: 470, y: 315 }, C: { x: 75, y: 295 }, E: { x: 185, y: 120 } },
        build(f) {
          const C = f.C, E = f.E;
          const D = { x: C.x + 125, y: C.y + 10 }, F = { x: C.x + 35, y: E.y + 45 };
          const A = f.A, B = f.B;
          const k = dist(A, B) / Math.max(15, dist(C, D));
          const uCD = norm(sub(D, C)), uAB = norm(sub(B, A));
          const ang = Math.atan2(uAB.y, uAB.x) - Math.atan2(uCD.y, uCD.x);
          const mapPt = (P) => add(A, scale(rot(sub(P, C), ang), k));
          const G = mapPt(F), H = mapPt(E);
          return {
            metrics: `Měřítko k = AB/CD = ${k.toFixed(2)} | Čtyřúhelník AGHB ~ CDEF (rozklad na △GAB ~ △FCD a △GBH ~ △FDE)`,
            areaLegend: [
              { group: 'A', label: 'Daný mnohoúhelník CDEF' },
              { group: 'B', label: 'Sestrojený podobný AGHB na AB' }
            ],
            points: [
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: -12, dy: 16 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: 12, dy: 16 },
              { id: 'pt:C', key: 'C', ...C, draggable: true, step: 1, dx: -14, dy: 12 },
              { id: 'pt:E', key: 'E', ...E, draggable: true, step: 1, dx: 8, dy: -12 },
              { id: 'pt:D', key: 'D', ...D, step: 1, dx: 12, dy: 12 },
              { id: 'pt:F', key: 'F', ...F, step: 1, dx: -14, dy: -8 },
              { id: 'pt:G', key: 'G', ...G, step: 2, dx: -14, dy: -8 },
              { id: 'pt:H', key: 'H', ...H, step: 2, dx: 10, dy: -12 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:CD', a: C, b: D, step: 1 }, { id: 'seg:DE', a: D, b: E, step: 1 },
              { id: 'seg:EF', a: E, b: F, step: 1 }, { id: 'seg:FC', a: F, b: C, step: 1 },
              { id: 'seg:DF', a: D, b: F, step: 2, cls: 'construction' },
              { id: 'seg:AG', a: A, b: G, step: 2 }, { id: 'seg:GB', a: G, b: B, step: 2, cls: 'construction' },
              { id: 'seg:GH', a: G, b: H, step: 2 }, { id: 'seg:HB', a: H, b: B, step: 2 }
            ],
            angles: [],
            polygons: [
              { id: 'tri:CDEF', pts: [C, D, E, F], step: 1, areaGroup: 'A' },
              { id: 'tri:GAB', pts: [G, A, B], step: 2, areaGroup: 'B' },
              { id: 'tri:GBH', pts: [G, B, H], step: 2, areaGroup: 'B' },
              { id: 'tri:AGHB', pts: [A, G, H, B], step: 3, areaGroup: 'B' }
            ]
          };
        }
      },

      'VI.19': {
        defaults: { A: { x: 165, y: 110 }, B: { x: 75, y: 335 }, C: { x: 275, y: 335 }, E: { x: 345, y: 335 }, F: { x: 475, y: 335 } },
        build(f) {
          const A = f.A, B = f.B, C = f.C, E = f.E, F = f.F;
          const bc = dist(B, C), ef = dist(E, F);
          const k = ef / Math.max(15, bc);
          const uBC = norm(sub(C, B)), uEF = norm(sub(F, E));
          const ang = Math.atan2(uEF.y, uEF.x) - Math.atan2(uBC.y, uBC.x);
          const D = add(E, scale(rot(sub(A, B), ang), k));
          const bg = (ef * ef) / Math.max(15, bc);
          const G = add(B, scale(uBC, bg));
          const a1 = triArea(A, B, C), a2 = triArea(D, E, F);
          return {
            metrics: `BC:EF = ${(bc/ef).toFixed(2)} | △ABC : △DEF = ${(a1/a2).toFixed(2)} = (BC/EF)² = BC : BG`,
            areaLegend: [
              { group: 'A', label: '△ABC' },
              { group: 'B', label: '△DEF (= △ABG přes třetí úměrnou BG)' }
            ],
            points: [
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: 0, dy: -12 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: -14, dy: 12 },
              { id: 'pt:C', key: 'C', ...C, draggable: true, step: 1, dx: 12, dy: 12 },
              { id: 'pt:E', key: 'E', ...E, draggable: true, step: 1, dx: -12, dy: 12 },
              { id: 'pt:F', key: 'F', ...F, draggable: true, step: 1, dx: 12, dy: 12 },
              { id: 'pt:D', key: 'D', ...D, step: 1, dx: 0, dy: -12 },
              { id: 'pt:G', key: 'G', ...G, step: 2, dx: 0, dy: 18 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 }, { id: 'seg:BC', a: B, b: C, step: 1 }, { id: 'seg:AC', a: A, b: C, step: 1 },
              { id: 'seg:DE', a: D, b: E, step: 1 }, { id: 'seg:EF', a: E, b: F, step: 1 }, { id: 'seg:DF', a: D, b: F, step: 1 },
              { id: 'seg:BG', a: B, b: G, step: 2 }, { id: 'seg:AG', a: A, b: G, step: 2, cls: 'construction' }
            ],
            angles: [],
            polygons: [
              { id: 'tri:ABC', pts: [A, B, C], step: 1, areaGroup: 'A' },
              { id: 'tri:DEF', pts: [D, E, F], step: 1, areaGroup: 'B' },
              { id: 'tri:ABG', pts: [A, B, G], step: 2, areaGroup: 'B' }
            ]
          };
        }
      },

      'VI.20': {
        defaults: { A: { x: 110, y: 125 }, B: { x: 75, y: 245 }, F: { x: 355, y: 165 }, G: { x: 332, y: 245 } },
        build(f) {
          const A = f.A, B = f.B;
          const v = sub(B, A);
          const rotP = (ang, sc) => add(A, scale(rot(v, ang), sc));
          const C = rotP(-0.68, 1.55), D = rotP(-1.18, 1.48), E = rotP(-1.62, 0.92);
          const F = f.F, G = f.G;
          const k = dist(F, G) / Math.max(15, dist(A, B));
          const ang = Math.atan2(G.y - F.y, G.x - F.x) - Math.atan2(B.y - A.y, B.x - A.x);
          const mp = (P) => add(F, scale(rot(sub(P, A), ang), k));
          const H = mp(C), K = mp(D), L = mp(E);
          return {
            metrics: `AB:FG = ${(1/k).toFixed(2)} | Mnohoúhelník ABCDE : FGHKL = (AB/FG)² = ${(1/(k*k)).toFixed(2)}`,
            areaLegend: [
              { group: 'A', label: '△ABE ~ △FGL' },
              { group: 'B', label: '△EBC ~ △LGH' },
              { group: 'C', label: '△ECD ~ △LHK' }
            ],
            points: [
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: -12, dy: -8 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: -14, dy: 10 },
              { id: 'pt:F', key: 'F', ...F, draggable: true, step: 1, dx: -12, dy: -8 },
              { id: 'pt:G', key: 'G', ...G, draggable: true, step: 1, dx: -14, dy: 10 },
              { id: 'pt:C', key: 'C', ...C, step: 1, dx: 0, dy: 18 },
              { id: 'pt:D', key: 'D', ...D, step: 1, dx: 14, dy: 6 },
              { id: 'pt:E', key: 'E', ...E, step: 1, dx: 10, dy: -10 },
              { id: 'pt:H', key: 'H', ...H, step: 1, dx: 0, dy: 18 },
              { id: 'pt:K', key: 'K', ...K, step: 1, dx: 14, dy: 6 },
              { id: 'pt:L', key: 'L', ...L, step: 1, dx: 10, dy: -10 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 }, { id: 'seg:BC', a: B, b: C, step: 1 }, { id: 'seg:CD', a: C, b: D, step: 1 },
              { id: 'seg:DE', a: D, b: E, step: 1 }, { id: 'seg:EA', a: E, b: A, step: 1 },
              { id: 'seg:FG', a: F, b: G, step: 1 }, { id: 'seg:GH', a: G, b: H, step: 1 }, { id: 'seg:HK', a: H, b: K, step: 1 },
              { id: 'seg:KL', a: K, b: L, step: 1 }, { id: 'seg:LF', a: L, b: F, step: 1 },
              { id: 'seg:BE', a: B, b: E, step: 2, cls: 'construction' }, { id: 'seg:EC', a: E, b: C, step: 2, cls: 'construction' },
              { id: 'seg:GL', a: G, b: L, step: 2, cls: 'construction' }, { id: 'seg:LH', a: L, b: H, step: 2, cls: 'construction' }
            ],
            angles: [],
            polygons: [
              { id: 'tri:ABCDE', pts: [A, B, C, D, E], step: 1 },
              { id: 'tri:FGHKL', pts: [F, G, H, K, L], step: 1 },
              { id: 'tri:ABE', pts: [A, B, E], step: 2, areaGroup: 'A' },
              { id: 'tri:FGL', pts: [F, G, L], step: 2, areaGroup: 'A' },
              { id: 'tri:EBC', pts: [E, B, C], step: 2, areaGroup: 'B' },
              { id: 'tri:LGH', pts: [L, G, H], step: 2, areaGroup: 'B' },
              { id: 'tri:ECD', pts: [E, C, D], step: 2, areaGroup: 'C' },
              { id: 'tri:LHK', pts: [L, H, K], step: 2, areaGroup: 'C' }
            ]
          };
        }
      },

      'VI.21': {
        defaults: { A1: { x: 165, y: 120 }, B1: { x: 425, y: 155 }, C1: { x: 280, y: 270 } },
        build(f) {
          const shape = (cx, cy, s) => [
            { x: cx - 55 * s, y: cy + 38 * s },
            { x: cx + 52 * s, y: cy + 38 * s },
            { x: cx + 30 * s, y: cy - 38 * s },
            { x: cx - 28 * s, y: cy - 22 * s }
          ];
          const sA = 1.0, sB = 0.72, sC = 0.86;
          const pA = shape(f.A1.x, f.A1.y, sA);
          const pB = shape(f.B1.x, f.B1.y, sB);
          const pC = shape(f.C1.x, f.C1.y, sC);
          return {
            metrics: `A ~ C a B ~ C ⇒ A ~ B (shodné úhly a úměrné strany podle V.11)`,
            areaLegend: [
              { group: 'A', label: 'Útvar A (~ C)' },
              { group: 'B', label: 'Útvar B (~ C)' },
              { group: 'C', label: 'Společný útvar C' }
            ],
            points: [
              { id: 'pt:A', key: 'A1', label: 'A', ...f.A1, draggable: true, step: 1, dx: 0, dy: 4 },
              { id: 'pt:B', key: 'B1', label: 'B', ...f.B1, draggable: true, step: 1, dx: 0, dy: 4 },
              { id: 'pt:C', key: 'C1', label: 'C', ...f.C1, draggable: true, step: 1, dx: 0, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:_a0', a: pA[0], b: pA[1], step: 1 }, { id: 'seg:_a1', a: pA[1], b: pA[2], step: 1 },
              { id: 'seg:_a2', a: pA[2], b: pA[3], step: 1 }, { id: 'seg:_a3', a: pA[3], b: pA[0], step: 1 },
              { id: 'seg:_b0', a: pB[0], b: pB[1], step: 1 }, { id: 'seg:_b1', a: pB[1], b: pB[2], step: 1 },
              { id: 'seg:_b2', a: pB[2], b: pB[3], step: 1 }, { id: 'seg:_b3', a: pB[3], b: pB[0], step: 1 },
              { id: 'seg:_c0', a: pC[0], b: pC[1], step: 1 }, { id: 'seg:_c1', a: pC[1], b: pC[2], step: 1 },
              { id: 'seg:_c2', a: pC[2], b: pC[3], step: 1 }, { id: 'seg:_c3', a: pC[3], b: pC[0], step: 1 }
            ],
            angles: [],
            polygons: [
              { id: 'tri:A', pts: pA, step: 1, areaGroup: 'A' },
              { id: 'tri:B', pts: pB, step: 1, areaGroup: 'B' },
              { id: 'tri:C', pts: pC, step: 1, areaGroup: 'C' }
            ]
          };
        }
      },

      'VI.22': {
        defaults: { B: { x: 195, y: 175 }, D: { x: 400, y: 175 }, F: { x: 205, y: 355 } },
        build(f) {
          const A = { x: 75, y: 175 }, C = { x: 315, y: 175 }, E = { x: 75, y: 355 }, G = { x: 315, y: 355 };
          const ab = Math.max(55, Math.min(165, f.B.x - A.x));
          const cd = Math.max(45, Math.min(155, f.D.x - C.x));
          const ef = Math.max(55, Math.min(165, f.F.x - E.x));
          const gh = (cd * ef) / ab;
          const B = { x: A.x + ab, y: 175 }, D = { x: C.x + cd, y: 175 };
          const F = { x: E.x + ef, y: 355 }, H = { x: G.x + gh, y: 355 };
          const K = { x: A.x + ab * 0.42, y: 175 - ab * 0.72 };
          const L = { x: C.x + cd * 0.42, y: 175 - cd * 0.72 };
          const M1 = { x: E.x + ef * 0.15, y: 355 - ef * 0.58 }, M2 = { x: E.x + ef * 0.92, y: 355 - ef * 0.58 };
          const N1 = { x: G.x + gh * 0.15, y: 355 - gh * 0.58 }, N2 = { x: G.x + gh * 0.92, y: 355 - gh * 0.58 };
          return {
            metrics: `AB:CD = EF:GH = ${(ab/cd).toFixed(2)} ⇔ △KAB:△LCD = MF:NH = ${((ab/cd)**2).toFixed(2)}`,
            areaLegend: [
              { group: 'A', label: 'Podobné △KAB a △LCD na AB, CD' },
              { group: 'B', label: 'Podobné MF a NH na EF, GH' }
            ],
            points: [
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: 10, dy: 14 },
              { id: 'pt:D', key: 'D', ...D, draggable: true, step: 1, dx: 10, dy: 14 },
              { id: 'pt:F', key: 'F', ...F, draggable: true, step: 1, dx: 10, dy: 14 },
              { id: 'pt:A', key: 'A', ...A, step: 1, dx: -12, dy: 14 },
              { id: 'pt:C', key: 'C', ...C, step: 1, dx: -12, dy: 14 },
              { id: 'pt:E', key: 'E', ...E, step: 1, dx: -12, dy: 14 },
              { id: 'pt:G', key: 'G', ...G, step: 1, dx: -12, dy: 14 },
              { id: 'pt:H', key: 'H', ...H, step: 1, dx: 10, dy: 14 },
              { id: 'pt:K', key: 'K', ...K, step: 1, dx: 0, dy: -12 },
              { id: 'pt:L', key: 'L', ...L, step: 1, dx: 0, dy: -12 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 }, { id: 'seg:CD', a: C, b: D, step: 1 },
              { id: 'seg:EF', a: E, b: F, step: 1 }, { id: 'seg:GH', a: G, b: H, step: 1 },
              { id: 'seg:AK', a: A, b: K, step: 1 }, { id: 'seg:KB', a: K, b: B, step: 1 },
              { id: 'seg:CL', a: C, b: L, step: 1 }, { id: 'seg:LD', a: L, b: D, step: 1 }
            ],
            angles: [],
            polygons: [
              { id: 'tri:KAB', pts: [K, A, B], step: 1, areaGroup: 'A' },
              { id: 'tri:LCD', pts: [L, C, D], step: 1, areaGroup: 'A' },
              { id: 'tri:MF', pts: [E, F, M2, M1], step: 1, areaGroup: 'B' },
              { id: 'tri:NH', pts: [G, H, N2, N1], step: 1, areaGroup: 'B' }
            ]
          };
        }
      },

      'VI.23': {
        defaults: { B: { x: 110, y: 215 }, G: { x: 440, y: 215 }, D: { x: 240, y: 105 }, E: { x: 270, y: 315 } },
        build(f) {
          const C = { x: 255, y: 215 };
          const B = { x: Math.min(C.x - 55, Math.max(65, f.B.x)), y: C.y };
          const G = { x: Math.max(C.x + 55, Math.min(495, f.G.x)), y: C.y };
          const D = { x: f.D.x, y: Math.min(C.y - 45, Math.max(70, f.D.y)) };
          const uCD = norm(sub(D, C));
          const lenCE = Math.max(45, Math.min(130, dist(C, f.E)));
          const E = add(C, scale(uCD, -lenCE));
          const A = add(B, sub(D, C));
          const H = add(G, sub(D, C));
          const F = add(G, sub(E, C));
          const bc = C.x - B.x, cg = G.x - C.x, dc = dist(D, C), ce = lenCE;
          const K = 120, L = K * (cg / bc), M = L * (ce / dc);
          return {
            metrics: `AC : CF = (BC:CG)·(DC:CE) = ${(bc/cg).toFixed(2)}·${(dc/ce).toFixed(2)} = ${((bc*dc)/(cg*ce)).toFixed(2)} = K:M`,
            areaLegend: [
              { group: 'A', label: 'Rovnoběžník AC' },
              { group: 'B', label: 'Rovnoběžník CF' },
              { group: 'C', label: 'Prostředník CH' }
            ],
            points: [
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: -14, dy: 8 },
              { id: 'pt:G', key: 'G', ...G, draggable: true, step: 1, dx: 14, dy: 8 },
              { id: 'pt:D', key: 'D', ...D, draggable: true, step: 1, dx: 10, dy: -10 },
              { id: 'pt:E', key: 'E', ...E, draggable: true, step: 1, dx: -14, dy: 12 },
              { id: 'pt:C', key: 'C', ...C, step: 1, dx: -12, dy: 16 },
              { id: 'pt:A', key: 'A', ...A, step: 1, dx: -12, dy: -10 },
              { id: 'pt:F', key: 'F', ...F, step: 1, dx: 12, dy: 14 },
              { id: 'pt:H', key: 'H', ...H, step: 2, dx: 12, dy: -10 }
            ],
            circles: [],
            segments: [
              { id: 'seg:BC', a: B, b: C, step: 1 }, { id: 'seg:CG', a: C, b: G, step: 1 },
              { id: 'seg:DC', a: D, b: C, step: 1 }, { id: 'seg:CE', a: C, b: E, step: 1 },
              { id: 'seg:K', a: { x: 65, y: 370 }, b: { x: 65 + Math.min(140, K), y: 370 }, step: 2 },
              { id: 'seg:L', a: { x: 225, y: 370 }, b: { x: 225 + Math.min(130, L), y: 370 }, step: 2 },
              { id: 'seg:M', a: { x: 380, y: 370 }, b: { x: 380 + Math.min(130, M), y: 370 }, step: 2 }
            ],
            angles: [],
            polygons: [
              { id: 'tri:AC', pts: [A, B, C, D], step: 1, areaGroup: 'A' },
              { id: 'tri:CF', pts: [C, G, F, E], step: 1, areaGroup: 'B' },
              { id: 'tri:CH', pts: [D, C, G, H], step: 2, areaGroup: 'C' }
            ]
          };
        }
      },

      'VI.24': {
        defaults: { A: { x: 105, y: 345 }, B: { x: 435, y: 345 }, D: { x: 165, y: 110 }, G: { x: 245, y: 245 } },
        build(f) {
          const A = f.A, B = f.B, D = f.D;
          const C = add(B, sub(D, A));
          const ac = sub(C, A), l2 = ac.x * ac.x + ac.y * ac.y || 1;
          const t = Math.max(0.22, Math.min(0.78, ((f.G.x - A.x) * ac.x + (f.G.y - A.y) * ac.y) / l2));
          const G = add(A, scale(ac, t));
          const E = add(A, scale(sub(D, A), t)), F = add(A, scale(sub(B, A), t));
          const H = add(B, scale(sub(D, A), t)), K = add(D, scale(sub(B, A), t));
          return {
            metrics: `Poměr t = AG/AC = ${t.toFixed(2)} | EG ~ ABCD (měřítko ${t.toFixed(2)}) a HK ~ ABCD (měřítko ${(1-t).toFixed(2)})`,
            areaLegend: [
              { group: 'A', label: 'Rovnoběžník EG kolem úhlopříčky AC' },
              { group: 'B', label: 'Rovnoběžník HK kolem úhlopříčky AC' }
            ],
            points: [
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: -14, dy: 12 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: 14, dy: 12 },
              { id: 'pt:D', key: 'D', ...D, draggable: true, step: 1, dx: -12, dy: -10 },
              { id: 'pt:G', key: 'G', ...G, draggable: true, step: 1, dx: -14, dy: -8 },
              { id: 'pt:C', key: 'C', ...C, step: 1, dx: 14, dy: -10 },
              { id: 'pt:E', key: 'E', ...E, step: 1, dx: -14, dy: 0 },
              { id: 'pt:F', key: 'F', ...F, step: 1, dx: 0, dy: 18 },
              { id: 'pt:H', key: 'H', ...H, step: 1, dx: 14, dy: 0 },
              { id: 'pt:K', key: 'K', ...K, step: 1, dx: 0, dy: -12 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 }, { id: 'seg:BC', a: B, b: C, step: 1 },
              { id: 'seg:CD', a: C, b: D, step: 1 }, { id: 'seg:DA', a: D, b: A, step: 1 },
              { id: 'seg:AC', a: A, b: C, step: 1 },
              { id: 'seg:EH', a: E, b: H, step: 1, cls: 'construction' },
              { id: 'seg:FK', a: F, b: K, step: 1, cls: 'construction' }
            ],
            angles: [],
            polygons: [
              { id: 'tri:ABCD', pts: [A, B, C, D], step: 1 },
              { id: 'tri:EG', pts: [A, F, G, E], step: 1, areaGroup: 'A' },
              { id: 'tri:HK', pts: [G, H, C, K], step: 1, areaGroup: 'B' }
            ]
          };
        }
      },

      'VI.25': {
        defaults: { A: { x: 120, y: 95 }, B: { x: 65, y: 225 }, C: { x: 190, y: 225 }, D2: { x: 465, y: 225 } },
        build(f) {
          const A = f.A, B = f.B, C = f.C;
          const bc = dist(B, C);
          const areaABC = triArea(A, B, C);
          const h = (2 * areaABC) / Math.max(10, bc);
          const areaD = Math.max(2500, Math.min(18000, (f.D2.x - 320) * 95));
          const k = Math.sqrt(areaD / Math.max(100, areaABC));
          // Mean proportional GH = k * BC
          const G = { x: 255, y: 375 }, H = { x: 255 + bc * k, y: 375 };
          const K = add(G, scale(sub(A, B), k));
          const E = { x: B.x, y: B.y + h / 2 }, F = { x: C.x, y: C.y + h / 2 };
          const cf = areaD / Math.max(10, h / 2);
          const P_D = [{ x: 320, y: 125 }, { x: f.D2.x, y: 125 }, { x: f.D2.x, y: 220 }, { x: 320, y: 220 }];
          return {
            metrics: `Plocha △ABC = ${areaABC.toFixed(0)}, D = ${areaD.toFixed(0)} ⇒ k = √(D/ABC) = ${k.toFixed(2)} | △KGH ~ △ABC a △KGH = D`,
            areaLegend: [
              { group: 'A', label: 'Daný tvar △ABC' },
              { group: 'B', label: 'Daná plocha D = sestrojený △KGH' }
            ],
            points: [
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: 0, dy: -12 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: -14, dy: 10 },
              { id: 'pt:C', key: 'C', ...C, draggable: true, step: 1, dx: 12, dy: 10 },
              { id: 'pt:D', key: 'D2', label: 'D', ...f.D2, draggable: true, step: 1, dx: 12, dy: 6 },
              { id: 'pt:G', key: 'G', ...G, step: 3, dx: -12, dy: 14 },
              { id: 'pt:H', key: 'H', ...H, step: 3, dx: 12, dy: 14 },
              { id: 'pt:K', key: 'K', ...K, step: 3, dx: 0, dy: -12 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 }, { id: 'seg:BC', a: B, b: C, step: 1 }, { id: 'seg:AC', a: A, b: C, step: 1 },
              { id: 'seg:GH', a: G, b: H, step: 3 }, { id: 'seg:KG', a: K, b: G, step: 3 }, { id: 'seg:KH', a: K, b: H, step: 3 }
            ],
            angles: [],
            polygons: [
              { id: 'tri:ABC', pts: [A, B, C], step: 1, areaGroup: 'A' },
              { id: 'tri:D', pts: P_D, step: 1, areaGroup: 'B' },
              { id: 'tri:BE', pts: [B, C, F, E], step: 2, areaGroup: 'A' },
              { id: 'tri:EF', pts: [C, { x: Math.min(520, C.x + Math.min(180, cf)), y: C.y }, { x: Math.min(520, C.x + Math.min(180, cf)), y: F.y }, F], step: 2, areaGroup: 'B' },
              { id: 'tri:KGH', pts: [K, G, H], step: 3, areaGroup: 'B' }
            ]
          };
        }
      },

      'VI.26': {
        defaults: { A: { x: 95, y: 345 }, B: { x: 455, y: 345 }, D: { x: 155, y: 105 }, E: { x: 295, y: 345 } },
        build(f) {
          const A = f.A, B = f.B, D = f.D;
          const C = add(B, sub(D, A));
          const ab = sub(B, A), l2 = ab.x * ab.x + ab.y * ab.y || 1;
          const t = Math.max(0.28, Math.min(0.75, ((f.E.x - A.x) * ab.x + (f.E.y - A.y) * ab.y) / l2));
          const E = add(A, scale(ab, t));
          const G = add(A, scale(sub(D, A), t));
          const F = add(E, sub(G, A));
          const H = add(G, scale(ab, t * 0.65));
          const K = add(A, scale(ab, t * 0.65));
          return {
            metrics: `AF ~ ABCD se společným ∠A ⇒ F leží přesně na úhlopříčce AC (t = ${t.toFixed(2)})`,
            areaLegend: [
              { group: 'A', label: 'Podobný rovnoběžník AF v rohu ABCD' }
            ],
            points: [
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: -14, dy: 12 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: 14, dy: 12 },
              { id: 'pt:D', key: 'D', ...D, draggable: true, step: 1, dx: -12, dy: -10 },
              { id: 'pt:E', key: 'E', ...E, draggable: true, step: 1, dx: 0, dy: 18 },
              { id: 'pt:C', key: 'C', ...C, step: 1, dx: 14, dy: -10 },
              { id: 'pt:F', key: 'F', ...F, step: 1, dx: 12, dy: -10 },
              { id: 'pt:G', key: 'G', ...G, step: 1, dx: -14, dy: -4 },
              { id: 'pt:H', key: 'H', ...H, step: 2, dx: 0, dy: -12 },
              { id: 'pt:K', key: 'K', ...K, step: 2, dx: 0, dy: 18 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 }, { id: 'seg:BC', a: B, b: C, step: 1 },
              { id: 'seg:CD', a: C, b: D, step: 1 }, { id: 'seg:DA', a: D, b: A, step: 1 },
              { id: 'seg:AE', a: A, b: E, step: 1 }, { id: 'seg:EF', a: E, b: F, step: 1 },
              { id: 'seg:FG', a: F, b: G, step: 1 }, { id: 'seg:AC', a: A, b: C, step: 1 },
              { id: 'seg:HK', a: H, b: K, step: 2, cls: 'hypothetical' },
              { id: 'seg:AK', a: A, b: K, step: 2, cls: 'hypothetical' }
            ],
            angles: [],
            polygons: [
              { id: 'tri:ABCD', pts: [A, B, C, D], step: 1 },
              { id: 'tri:AF', pts: [A, E, F, G], step: 1, areaGroup: 'A' }
            ]
          };
        }
      },

      'VI.27': {
        defaults: { A: { x: 85, y: 315 }, B: { x: 475, y: 315 }, K: { x: 355, y: 315 } },
        build(f) {
          const y0 = 315;
          const A = { x: Math.max(60, Math.min(180, f.A.x)), y: y0 };
          const B = { x: Math.max(A.x + 200, Math.min(505, f.B.x)), y: y0 };
          const C = { x: (A.x + B.x) / 2, y: y0 };
          const K = { x: Math.max(A.x + 25, Math.min(B.x - 25, f.K.x)), y: y0 };
          const half = (B.x - A.x) / 2;
          const hHalf = half * 0.72;
          const defW = B.x - K.x;
          const hK = defW * 0.72;
          const E = { x: A.x, y: y0 - hHalf }, D = { x: C.x, y: y0 - hHalf }, H = { x: B.x, y: y0 - hHalf };
          const F = { x: K.x, y: y0 - hK }, G = { x: A.x, y: y0 - hK }, L = { x: B.x, y: y0 - hK };
          const areaAD = half * hHalf, areaAF = (K.x - A.x) * hK;
          return {
            metrics: `Maximum v půlce C: plocha AD = ${areaAD.toFixed(0)} ≥ plocha AF = ${areaAF.toFixed(0)} (rozdíl = ${(areaAD - areaAF).toFixed(0)})`,
            areaLegend: [
              { group: 'A', label: 'Maximální AD na polovině AC' },
              { group: 'B', label: 'Libovolný přiložený AF (≤ AD)' },
              { group: 'C', label: 'Defekt DB / FB' }
            ],
            points: [
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: -12, dy: 16 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: 12, dy: 16 },
              { id: 'pt:K', key: 'K', ...K, draggable: true, step: 1, dx: 0, dy: 18 },
              { id: 'pt:C', key: 'C', ...C, step: 1, dx: 0, dy: 18 },
              { id: 'pt:D', key: 'D', ...D, step: 1, dx: 0, dy: -12 },
              { id: 'pt:F', key: 'F', ...F, step: 1, dx: 10, dy: -10 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:DB', a: D, b: B, step: 2, cls: 'construction' }
            ],
            angles: [],
            polygons: [
              { id: 'tri:AD', pts: [A, C, D, E], step: 1, areaGroup: 'A' },
              { id: 'tri:DB', pts: [C, B, H, D], step: 1, areaGroup: 'C' },
              { id: 'tri:AF', pts: [A, K, F, G], step: 2, areaGroup: 'B' },
              { id: 'tri:FB', pts: [K, B, L, F], step: 2, areaGroup: 'C' }
            ]
          };
        }
      },

      'VI.28': {
        defaults: { A: { x: 85, y: 335 }, B: { x: 465, y: 335 }, Cpt: { x: 255, y: 110 } },
        build(f) {
          const y0 = 335;
          const A = { x: Math.max(60, Math.min(180, f.A.x)), y: y0 };
          const B = { x: Math.max(A.x + 180, Math.min(505, f.B.x)), y: y0 };
          const ab = B.x - A.x, half = ab / 2;
          const E = { x: (A.x + B.x) / 2, y: y0 };
          // Square defect (ratio 1:1 for visual clarity, generalizable to parallelogram D)
          const maxArea = half * half;
          const reqArea = Math.max(1500, (f.Cpt.x - 85) * 110);
          const broken = reqArea > maxArea;
          const diff = Math.max(0, maxArea - reqArea);
          const sideK = Math.sqrt(diff);
          const xSol = half - sideK; // deficit width GB = half - sideK (or half + sideK)
          const G = { x: B.x - xSol, y: y0 };
          const F = { x: E.x, y: y0 - half }, Btop = { x: B.x, y: y0 - half };
          const Q = { x: G.x, y: y0 - xSol }, Atop = { x: A.x, y: y0 - xSol }, Bq = { x: B.x, y: y0 - xSol };
          const T = { x: E.x, y: y0 - half }, S = { x: E.x + sideK, y: y0 - half + sideK };
          return {
            broken,
            warnings: broken ? [{
              cs: `Diorismos (VI.27–28) porušen! Daná plocha C (${reqArea.toFixed(0)}) > polovina EBFG (${maxArea.toFixed(0)}): rovnice ax − x² = C nemá reálné řešení.`,
              en: `Diorismos (VI.27–28) violated! Given area C (${reqArea.toFixed(0)}) > half EBFG (${maxArea.toFixed(0)}): ax − x² = C has no real solution.`
            }] : [],
            metrics: broken
              ? `C = ${reqArea.toFixed(0)} > max (AB/2)² = ${maxArea.toFixed(0)} — KONSTRUKCE NEMOŽNÁ`
              : `AB=${ab.toFixed(0)}, C=${reqArea.toFixed(0)} ≤ ${maxArea.toFixed(0)} ⇒ x = GB = ${xSol.toFixed(1)}, plocha AG = ${(G.x-A.x)*xSol|0} = C`,
            areaLegend: [
              { group: 'A', label: 'Přiložená plocha AG (= C)' },
              { group: 'B', label: 'Defekt GQ (~ D)' },
              { group: 'C', label: 'Rozdíl TS = EBFG − C' }
            ],
            points: [
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: -12, dy: 16 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: 12, dy: 16 },
              { id: 'pt:C', key: 'Cpt', label: 'C', ...f.Cpt, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:E', key: 'E', ...E, step: 2, dx: 0, dy: 18 },
              { id: 'pt:G', key: 'G', ...G, step: 3, dx: 0, dy: 18 },
              { id: 'pt:Q', key: 'Q', ...Q, step: 3, dx: -12, dy: -10 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:GB', a: G, b: B, step: 3 }
            ],
            angles: [],
            polygons: [
              { id: 'tri:C', pts: [{ x: 85, y: 75 }, { x: Math.max(125, f.Cpt.x), y: 75 }, { x: Math.max(125, f.Cpt.x), y: 125 }, { x: 85, y: 125 }], step: 1, areaGroup: broken ? 'D' : 'A' },
              { id: 'tri:D', pts: [{ x: 420, y: 75 }, { x: 470, y: 75 }, { x: 470, y: 125 }, { x: 420, y: 125 }], step: 1, areaGroup: 'B' },
              { id: 'tri:EBFG', pts: [E, B, Btop, F], step: 2 },
              { id: 'tri:TS', pts: [T, { x: S.x, y: T.y }, S, { x: T.x, y: S.y }], step: 2, areaGroup: 'C' },
              { id: 'tri:AG', pts: [A, G, Q, Atop], step: 3, areaGroup: 'A' },
              { id: 'tri:GQ', pts: [G, B, Bq, Q], step: 3, areaGroup: 'B' }
            ]
          };
        }
      },

      'VI.29': {
        defaults: { A: { x: 85, y: 335 }, B: { x: 310, y: 335 }, Cpt: { x: 245, y: 105 } },
        build(f) {
          const y0 = 335;
          const A = { x: Math.max(60, Math.min(180, f.A.x)), y: y0 };
          const B = { x: Math.max(A.x + 120, Math.min(360, f.B.x)), y: y0 };
          const ab = B.x - A.x, half = ab / 2;
          const E = { x: (A.x + B.x) / 2, y: y0 };
          const areaC = Math.max(2000, Math.min(26000, (f.Cpt.x - 85) * 130));
          const sideMN = Math.sqrt(half * half + areaC);
          const xSol = sideMN - half; // excess width BO
          const O = { x: Math.min(510, B.x + xSol), y: y0 };
          const Atop = { x: A.x, y: y0 - xSol }, Otop = { x: O.x, y: y0 - xSol }, Btop = { x: B.x, y: y0 - xSol };
          const EL = [E, B, { x: B.x, y: y0 - half }, { x: E.x, y: y0 - half }];
          const MN = [E, O, { x: O.x, y: y0 - sideMN }, { x: E.x, y: y0 - sideMN }];
          return {
            metrics: `AB=${ab.toFixed(0)}, C=${areaC.toFixed(0)} ⇒ x = BO = √((a/2)²+C) − a/2 = ${xSol.toFixed(1)} | plocha AO = ${((ab+xSol)*xSol).toFixed(0)} = C`,
            areaLegend: [
              { group: 'A', label: 'Přiložená plocha AO (= C)' },
              { group: 'B', label: 'Přebytek BO (~ D)' },
              { group: 'C', label: 'Součet MN = EL + C' }
            ],
            points: [
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: -12, dy: 16 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: 0, dy: 18 },
              { id: 'pt:C', key: 'Cpt', label: 'C', ...f.Cpt, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:E', key: 'E', ...E, step: 2, dx: 0, dy: 18 },
              { id: 'pt:O', key: 'O', ...O, step: 3, dx: 12, dy: 16 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:FO', a: Btop, b: Otop, step: 3 }
            ],
            angles: [],
            polygons: [
              { id: 'tri:C', pts: [{ x: 85, y: 70 }, { x: Math.max(125, f.Cpt.x), y: 70 }, { x: Math.max(125, f.Cpt.x), y: 120 }, { x: 85, y: 120 }], step: 1, areaGroup: 'A' },
              { id: 'tri:D', pts: [{ x: 420, y: 70 }, { x: 470, y: 70 }, { x: 470, y: 120 }, { x: 420, y: 120 }], step: 1, areaGroup: 'B' },
              { id: 'tri:EL', pts: EL, step: 2 },
              { id: 'tri:MN', pts: MN, step: 2, areaGroup: 'C' },
              { id: 'tri:AO', pts: [A, O, Otop, Atop], step: 3, areaGroup: 'A' }
            ]
          };
        }
      },

      'VI.30': {
        defaults: { A: { x: 155, y: 145 }, B: { x: 405, y: 145 } },
        build(f) {
          const A = f.A, B = f.B;
          const ab = dist(A, B);
          const phi = (1 + Math.sqrt(5)) / 2;
          const ae = ab / phi, eb = ab - ae;
          const u = norm(sub(B, A)), n = { x: -u.y, y: u.x };
          const C = add(A, scale(n, ab)), Bc = add(B, scale(n, ab));
          const E = add(A, scale(u, ae));
          const D = add(A, scale(n, -eb));
          const F = add(E, scale(n, ae));
          const G = add(A, scale(n, ae));
          const Fd = add(E, scale(n, -eb));
          return {
            metrics: `Zlatý řez φ = AB:AE = ${(ab/ae).toFixed(4)} = AE:EB = ${(ae/eb).toFixed(4)} | AE = ${ae.toFixed(1)}, EB = ${eb.toFixed(1)}`,
            areaLegend: [
              { group: 'A', label: 'Čtverec BC = AB² (= CD + AD)' },
              { group: 'B', label: 'Čtverec FE = AE² (= obdélník BF = AB·EB)' }
            ],
            points: [
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: -14, dy: -6 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: 14, dy: -6 },
              { id: 'pt:E', key: 'E', ...E, step: 2, dx: 0, dy: -12 },
              { id: 'pt:C', key: 'C', ...C, step: 2, dx: -14, dy: 12 },
              { id: 'pt:D', key: 'D', ...D, step: 2, dx: -14, dy: -8 },
              { id: 'pt:F', key: 'F', ...F, step: 2, dx: 12, dy: 12 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:AE', a: A, b: E, step: 2 },
              { id: 'seg:EB', a: E, b: B, step: 2 }
            ],
            angles: [],
            polygons: [
              { id: 'tri:BC', pts: [A, B, Bc, C], step: 2, areaGroup: 'A' },
              { id: 'tri:CD', pts: [D, Fd, F, G, C, A], step: 2 },
              { id: 'tri:AD', pts: [A, E, F, G], step: 2, areaGroup: 'B' },
              { id: 'tri:BF', pts: [E, B, Bc, add(E, scale(n, ab))], step: 3, areaGroup: 'B' }
            ]
          };
        }
      },

      'VI.31': {
        defaults: { B: { x: 135, y: 265 }, C: { x: 425, y: 265 }, A: { x: 225, y: 125 } },
        build(f) {
          const B = f.B, C = f.C;
          const M = { x: (B.x + C.x) / 2, y: (B.y + C.y) / 2 };
          const R = dist(B, C) / 2;
          let ang = Math.atan2(f.A.y - M.y, f.A.x - M.x);
          if (ang > -0.25) ang = -0.25;
          if (ang < -Math.PI + 0.25) ang = -Math.PI + 0.25;
          const A = { x: M.x + R * Math.cos(ang), y: M.y + R * Math.sin(ang) };
          const D = footOfPerp(A, B, C);
          // Similar equilateral triangles (generalized figures!) on BC, AB, AC
          const simFig = (P, Q, sgn) => [P, Q, equilateralThird(P, Q, sgn)];
          const fBC = simFig(B, C, 1);
          const fAB = simFig(B, A, -1);
          const fAC = simFig(A, C, -1);
          const aBC = triArea(fBC[0], fBC[1], fBC[2]);
          const aAB = triArea(fAB[0], fAB[1], fAB[2]);
          const aAC = triArea(fAC[0], fAC[1], fAC[2]);
          return {
            metrics: `Zobecněný Pythagoras: F(BC) = ${aBC.toFixed(0)} = F(AB) (${aAB.toFixed(0)}) + F(AC) (${aAC.toFixed(0)})`,
            areaLegend: [
              { group: 'A', label: 'Podobný útvar F(BC) na přeponě' },
              { group: 'B', label: 'Podobné útvary F(AB) + F(AC) na odvěsnách' }
            ],
            points: [
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: -14, dy: 8 },
              { id: 'pt:C', key: 'C', ...C, draggable: true, step: 1, dx: 14, dy: 8 },
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: 0, dy: -12 },
              { id: 'pt:D', key: 'D', ...D, step: 2, dx: 0, dy: 16 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 }, { id: 'seg:AC', a: A, b: C, step: 1 }, { id: 'seg:BC', a: B, b: C, step: 1 },
              { id: 'seg:AD', a: A, b: D, step: 2, cls: 'construction' },
              { id: 'seg:BD', a: B, b: D, step: 2 }, { id: 'seg:DC', a: D, b: C, step: 2 }
            ],
            angles: [
              { id: 'angle:BAC', vertex: A, p1: B, p2: C, r: 16, right: true, step: 1 }
            ],
            polygons: [
              { id: 'tri:ABC', pts: [A, B, C], step: 1 },
              { id: 'tri:FBC', pts: fBC, step: 1, areaGroup: 'A' },
              { id: 'tri:FAB', pts: fAB, step: 1, areaGroup: 'B' },
              { id: 'tri:FAC', pts: fAC, step: 1, areaGroup: 'B' }
            ]
          };
        }
      },

      'VI.32': {
        defaults: { B: { x: 85, y: 335 }, C: { x: 275, y: 335 }, A: { x: 155, y: 120 }, E: { x: 465, y: 335 } },
        build(f) {
          const B = f.B, C = f.C;
          const uBC = norm(sub(C, B));
          const lenCE = Math.max(70, Math.min(220, dist(C, f.E)));
          const E = add(C, scale(uBC, lenCE));
          const A = f.A;
          const k = lenCE / Math.max(20, dist(B, C));
          const D = add(C, scale(sub(A, B), k));
          return {
            metrics: `AB ∥ DC, AC ∥ DE, k = ${k.toFixed(2)} ⇒ ∠ACB + ∠ACD + ∠DCE = 180° (B, C, E v přímce)`,
            areaLegend: [
              { group: 'A', label: '△ABC ~ △DCE (rovnoběžné úměrné strany)' }
            ],
            points: [
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: -14, dy: 12 },
              { id: 'pt:C', key: 'C', ...C, draggable: true, step: 1, dx: 0, dy: 18 },
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: 0, dy: -12 },
              { id: 'pt:E', key: 'E', ...E, draggable: true, step: 1, dx: 14, dy: 12 },
              { id: 'pt:D', key: 'D', ...D, step: 1, dx: 0, dy: -12 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 }, { id: 'seg:AC', a: A, b: C, step: 1 }, { id: 'seg:BC', a: B, b: C, step: 1 },
              { id: 'seg:DC', a: D, b: C, step: 1 }, { id: 'seg:DE', a: D, b: E, step: 1 }, { id: 'seg:CE', a: C, b: E, step: 1 }
            ],
            angles: [
              { id: 'angle:BAC', vertex: A, p1: B, p2: C, r: 22, arcs: 1, step: 1 },
              { id: 'angle:ACD', vertex: C, p1: A, p2: D, r: 24, arcs: 1, step: 2 },
              { id: 'angle:CDE', vertex: D, p1: C, p2: E, r: 22, arcs: 1, step: 2 },
              { id: 'angle:ACB', vertex: C, p1: A, p2: B, r: 20, arcs: 2, step: 2 },
              { id: 'angle:DCE', vertex: C, p1: D, p2: E, r: 20, arcs: 2, step: 2 }
            ],
            polygons: [
              { id: 'tri:ABC', pts: [A, B, C], step: 1, areaGroup: 'A' },
              { id: 'tri:DCE', pts: [D, C, E], step: 1, areaGroup: 'A' }
            ]
          };
        }
      },

      'VI.33': {
        defaults: { C: { x: 215, y: 295 }, F: { x: 475, y: 280 } },
        build(f) {
          const G = { x: 155, y: 220 }, H = { x: 405, y: 220 }, r = 98;
          const ptOn = (O, rad) => ({ x: O.x + r * Math.cos(rad), y: O.y + r * Math.sin(rad) });
          const aB = 2.25;
          let aC = Math.atan2(f.C.y - G.y, f.C.x - G.x);
          if (aC > aB - 0.25 || aC < 0.3) aC = 1.35;
          const d1 = aB - aC;
          const aE = 2.35;
          let aF = Math.atan2(f.F.y - H.y, f.F.x - H.x);
          if (aF > aE - 0.25 || aF < 0.1) aF = 1.15;
          const d2 = aE - aF;
          const B = ptOn(G, aB), C = ptOn(G, aC), A = ptOn(G, -1.55);
          const K = ptOn(G, aC - d1), L = ptOn(G, aC - 2 * d1);
          const E = ptOn(H, aE), F = ptOn(H, aF), D = ptOn(H, -1.55);
          const M = ptOn(H, aF - d2), N = ptOn(H, aF - 2 * d2);
          const deg1 = (d1 * 180 / Math.PI), deg2 = (d2 * 180 / Math.PI);
          return {
            customCircleHandles: true,
            metrics: `∠BGC=${deg1.toFixed(0)}°, ∠EHF=${deg2.toFixed(0)}° | ∠BGC:∠EHF = ${(d1/d2).toFixed(2)} = obl.BC:obl.EF = ∠BAC:∠EDF`,
            points: [
              { id: 'pt:C', key: 'C', ...C, draggable: true, step: 1, dx: 12, dy: 12 },
              { id: 'pt:F', key: 'F', ...F, draggable: true, step: 1, dx: 12, dy: 12 },
              { id: 'pt:G', key: 'G', ...G, step: 1, dx: -14, dy: -6 },
              { id: 'pt:H', key: 'H', ...H, step: 1, dx: -14, dy: -6 },
              { id: 'pt:A', key: 'A', ...A, step: 1, dx: 0, dy: -12 },
              { id: 'pt:B', key: 'B', ...B, step: 1, dx: -14, dy: 10 },
              { id: 'pt:D', key: 'D', ...D, step: 1, dx: 0, dy: -12 },
              { id: 'pt:E', key: 'E', ...E, step: 1, dx: -14, dy: 10 },
              { id: 'pt:K', key: 'K', ...K, step: 2, dx: 14, dy: 4 },
              { id: 'pt:L', key: 'L', ...L, step: 2, dx: 14, dy: -6 },
              { id: 'pt:M', key: 'M', ...M, step: 2, dx: 14, dy: 4 },
              { id: 'pt:N', key: 'N', ...N, step: 2, dx: 14, dy: -6 }
            ],
            circles: [
              { id: 'circle:ABC', cx: G.x, cy: G.y, r, step: 1 },
              { id: 'circle:DEF', cx: H.x, cy: H.y, r, step: 1 }
            ],
            segments: [
              { id: 'seg:GB', a: G, b: B, step: 1 }, { id: 'seg:GC', a: G, b: C, step: 1 },
              { id: 'seg:AB', a: A, b: B, step: 1, cls: 'construction' }, { id: 'seg:AC', a: A, b: C, step: 1, cls: 'construction' },
              { id: 'seg:HE', a: H, b: E, step: 1 }, { id: 'seg:HF', a: H, b: F, step: 1 },
              { id: 'seg:DE', a: D, b: E, step: 1, cls: 'construction' }, { id: 'seg:DF', a: D, b: F, step: 1, cls: 'construction' },
              { id: 'seg:GK', a: G, b: K, step: 2, cls: 'construction' }, { id: 'seg:GL', a: G, b: L, step: 2, cls: 'construction' },
              { id: 'seg:HM', a: H, b: M, step: 2, cls: 'construction' }, { id: 'seg:HN', a: H, b: N, step: 2, cls: 'construction' }
            ],
            angles: [
              { id: 'angle:BGC', vertex: G, p1: B, p2: C, r: 24, arcs: 1, step: 1 },
              { id: 'angle:EHF', vertex: H, p1: E, p2: F, r: 24, arcs: 2, step: 1 },
              { id: 'angle:BAC', vertex: A, p1: B, p2: C, r: 24, arcs: 1, step: 1 },
              { id: 'angle:EDF', vertex: D, p1: E, p2: F, r: 24, arcs: 2, step: 1 }
            ],
            polygons: []
          };
        }
      },
'VII.1': {
        defaults: { B: { x: 425, y: 100 }, D: { x: 255, y: 175 } },
        build(f) {
          const x0 = 65, u = 22;
          const gcd = (a, b) => (b ? gcd(b, a % b) : a);
          const a = Math.max(5, Math.min(18, Math.round((f.B.x - x0) / u)));
          const b = Math.max(2, Math.min(a - 1, Math.round((f.D.x - x0) / u)));
          const g = gcd(a, b);
          const q1 = Math.floor(a / b), r1 = a % b;
          const r2 = r1 ? b % r1 : 0;
          const r3 = r2 ? r1 % r2 : 0;
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          const ticks = (x, y, n, step, pref) => Array.from({ length: Math.max(0, n - 1) }, (_, i) => ({
            id: `seg:_${pref}${i}`, a: { x: x + (i + 1) * u, y: y - 7 }, b: { x: x + (i + 1) * u, y: y + 7 }, step, cls: 'construction'
          }));
          const A = { x: x0, y: 100 }, B = { x: x0 + a * u, y: 100 }, F = { x: x0 + r1 * u, y: 100 };
          const C = { x: x0, y: 175 }, D = { x: x0 + b * u, y: 175 }, G = { x: x0 + r2 * u, y: 175 };
          const H = { x: x0 + Math.max(1, r3) * u, y: 100 };
          const E1 = { x: x0, y: 315 }, E2 = { x: x0 + Math.max(2, g) * u, y: 315 };
          const broken = g > 1;
          return {
            broken,
            warnings: broken ? [{
              cs: `AB = ${a} a CD = ${b} nejsou nesoudělná (NSD = ${g} > 1) — střídavé odčítání končí zbytkem ${g}, nikoliv jednotkou (viz VII.2).`,
              en: `AB = ${a} and CD = ${b} are not coprime (GCD = ${g} > 1) — anthyphairesis terminates at ${g}, not 1 (see VII.2).`
            }] : [],
            metrics: `AB=${a}, CD=${b} ⇒ zbytky: FA=${r1}, GC=${r2}${r3 ? `, HA=${r3}` : ''} | NSD(${a}, ${b}) = ${g} ${g === 1 ? '⇒ nesoudělná!' : '(soudělná)'}`,
            areaLegend: [
              { group: 'A', label: `AB = ${a} (násobek BF + zbytek FA)` },
              { group: 'B', label: `CD = ${b} (násobek DG + zbytek GC)` },
              { group: 'C', label: 'Zbytky Eukleidova algoritmu (až po jednotku 1)' }
            ],
            points: [
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D', ...D, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:A', key: 'A', ...A, step: 1, dx: -14, dy: 4 },
              { id: 'pt:C', key: 'C', ...C, step: 1, dx: -14, dy: 4 },
              { id: 'pt:F', key: 'F', ...F, step: 2, dx: 0, dy: -14 },
              { id: 'pt:G', key: 'G', ...G, step: 2, dx: 0, dy: -14 },
              { id: 'pt:H', key: 'H', ...H, step: 2, dx: 0, dy: 20 },
              { id: 'pt:E', key: 'E', ...E2, step: 2, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 }, { id: 'seg:CD', a: C, b: D, step: 1 },
              { id: 'seg:FA', a: A, b: F, step: 2 }, { id: 'seg:BF', a: F, b: B, step: 2 },
              { id: 'seg:GC', a: C, b: G, step: 2 }, { id: 'seg:DG', a: G, b: D, step: 2 },
              { id: 'seg:HA', a: A, b: H, step: 2 }, { id: 'seg:FH', a: H, b: F, step: 2 },
              { id: 'seg:E', a: E1, b: E2, step: 2, cls: 'hypothetical' },
              ...ticks(x0, 100, a, 1, 'a'), ...ticks(x0, 175, b, 1, 'b')
            ],
            angles: [],
            polygons: [
              bar(x0, 100, a * u, 9, 'poly:AB', 1, 'A'),
              bar(x0, 175, b * u, 9, 'poly:CD', 1, 'B'),
              ...(r1 > 0 ? [bar(x0, 100, r1 * u, 9, 'poly:FA', 2, 'C')] : []),
              ...(r2 > 0 ? [bar(x0, 175, r2 * u, 9, 'poly:GC', 2, 'C')] : []),
              bar(x0, 248, u, 9, 'poly:unit', 3, 'C')
            ]
          };
        }
      },

      'VII.2': {
        defaults: { B: { x: 425, y: 105 }, D: { x: 285, y: 185 } },
        build(f) {
          const x0 = 65, u = 20;
          const gcd = (a, b) => (b ? gcd(b, a % b) : a);
          const a = Math.max(6, Math.min(20, Math.round((f.B.x - x0) / u)));
          const b = Math.max(2, Math.min(a - 1, Math.round((f.D.x - x0) / u)));
          const g = gcd(a, b);
          const r1 = a % b;
          const r2 = r1 ? b % r1 : 0;
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          const ticks = (x, y, n, step, pref) => Array.from({ length: Math.max(0, n - 1) }, (_, i) => ({
            id: `seg:_${pref}${i}`, a: { x: x + (i + 1) * u, y: y - 7 }, b: { x: x + (i + 1) * u, y: y + 7 }, step, cls: 'construction'
          }));
          const A = { x: x0, y: 105 }, B = { x: x0 + a * u, y: 105 }, E = { x: x0 + Math.max(g, r1) * u, y: 105 };
          const C = { x: x0, y: 185 }, D = { x: x0 + b * u, y: 185 }, F = { x: x0 + g * u, y: 185 };
          const G1 = { x: x0, y: 275 }, G2 = { x: x0 + g * u, y: 275 };
          const H1 = { x: x0, y: 345 }, H2 = { x: x0 + (g + 1) * u, y: 345 };
          return {
            metrics: `Eukleidův algoritmus: AB=${a}, CD=${b} ⇒ AE=${r1}, CF = NSD(${a}, ${b}) = ${g} (${a}=${a/g}·${g}, ${b}=${b/g}·${g})`,
            areaLegend: [
              { group: 'A', label: `AB = ${a}` },
              { group: 'B', label: `CD = ${b}` },
              { group: 'C', label: `NSD CF = ${g} (největší společný dělitel)` }
            ],
            points: [
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D', ...D, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:A', key: 'A', ...A, step: 1, dx: -14, dy: 4 },
              { id: 'pt:C', key: 'C', ...C, step: 1, dx: -14, dy: 4 },
              { id: 'pt:E', key: 'E', ...E, step: 2, dx: 0, dy: -14 },
              { id: 'pt:F', key: 'F', ...F, step: 2, dx: 0, dy: -14 },
              { id: 'pt:G', key: 'G', ...H2, step: 4, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 }, { id: 'seg:CD', a: C, b: D, step: 1 },
              { id: 'seg:AE', a: A, b: E, step: 2 }, { id: 'seg:BE', a: E, b: B, step: 2 },
              { id: 'seg:CF', a: C, b: F, step: 2 }, { id: 'seg:DF', a: F, b: D, step: 2 },
              { id: 'seg:G', a: H1, b: H2, step: 4, cls: 'hypothetical' },
              ...ticks(x0, 105, a, 1, 'a'), ...ticks(x0, 185, b, 1, 'b'), ...ticks(x0, 275, g, 3, 'g')
            ],
            angles: [],
            polygons: [
              bar(x0, 105, a * u, 9, 'poly:AB', 1, 'A'),
              bar(x0, 185, b * u, 9, 'poly:CD', 1, 'B'),
              bar(x0, 275, g * u, 10, 'poly:NSD', 2, 'C')
            ]
          };
        }
      },

      'VII.3': {
        defaults: { A2: { x: 425, y: 90 }, B2: { x: 305, y: 155 }, C2: { x: 365, y: 220 } },
        build(f) {
          const x0 = 65, u = 20;
          const gcd = (a, b) => (b ? gcd(b, a % b) : a);
          const a = Math.max(4, Math.min(20, Math.round((f.A2.x - x0) / u)));
          const b = Math.max(4, Math.min(20, Math.round((f.B2.x - x0) / u)));
          const c = Math.max(4, Math.min(20, Math.round((f.C2.x - x0) / u)));
          const d = gcd(a, b), e = gcd(d, c);
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `A=${a}, B=${b}, C=${c} ⇒ D = NSD(A,B) = ${d} ⇒ E = NSD(D,C) = NSD(A,B,C) = ${e}`,
            areaLegend: [
              { group: 'A', label: `Daná čísla A=${a}, B=${b}, C=${c}` },
              { group: 'B', label: `D = NSD(A, B) = ${d}` },
              { group: 'C', label: `E = NSD(A, B, C) = ${e}` }
            ],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + a * u, y: 90, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B2', label: 'B', x: x0 + b * u, y: 155, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C2', label: 'C', x: x0 + c * u, y: 220, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D', x: x0 + d * u, y: 290, step: 2, dx: 12, dy: 4 },
              { id: 'pt:E', key: 'E', x: x0 + e * u, y: 350, step: 2, dx: 12, dy: 4 },
              { id: 'pt:F', key: 'F', x: x0 + (e + 1) * u, y: 390, step: 3, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 90 }, b: { x: x0 + a * u, y: 90 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 155 }, b: { x: x0 + b * u, y: 155 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 220 }, b: { x: x0 + c * u, y: 220 }, step: 1 },
              { id: 'seg:D', a: { x: x0, y: 290 }, b: { x: x0 + d * u, y: 290 }, step: 2 },
              { id: 'seg:E', a: { x: x0, y: 350 }, b: { x: x0 + e * u, y: 350 }, step: 2 },
              { id: 'seg:F', a: { x: x0, y: 390 }, b: { x: x0 + (e + 1) * u, y: 390 }, step: 3, cls: 'hypothetical' }
            ],
            angles: [],
            polygons: [
              bar(x0, 90, a * u, 8, 'pA', 1, 'A'), bar(x0, 155, b * u, 8, 'pB', 1, 'A'), bar(x0, 220, c * u, 8, 'pC', 1, 'A'),
              bar(x0, 290, d * u, 9, 'pD', 2, 'B'), bar(x0, 350, e * u, 10, 'pE', 2, 'C')
            ]
          };
        }
      },

      'VII.4': {
        defaults: { A2: { x: 385, y: 120 }, C: { x: 265, y: 210 } },
        build(f) {
          const x0 = 65, u = 26;
          const gcd = (a, b) => (b ? gcd(b, a % b) : a);
          const a = Math.max(4, Math.min(15, Math.round((f.A2.x - x0) / u)));
          const bc = Math.max(2, Math.min(a - 1, Math.round((f.C.x - x0) / u)));
          const d = gcd(a, bc), k = bc / d, n = a / d;
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          const B = { x: x0, y: 210 }, C = { x: x0 + bc * u, y: 210 };
          const E = { x: x0 + d * u, y: 210 }, F = { x: x0 + Math.min(bc, 2 * d) * u, y: 210 };
          return {
            metrics: `BC=${bc} < A=${a}, NSD=${d} ⇒ BC = ${k}/${n} z A (${k === 1 ? 'jeden DÍL' : `${k} DÍLY`} po ${d})`,
            areaLegend: [
              { group: 'A', label: `Větší číslo A = ${a} (${n} dílů po ${d})` },
              { group: 'B', label: `Menší BC = ${bc} (${k} dílů po ${d})` },
              { group: 'C', label: `Jednotkový díl D = NSD = ${d}` }
            ],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + a * u, y: 120, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C', ...C, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B', ...B, step: 1, dx: -14, dy: 4 },
              { id: 'pt:E', key: 'E', ...E, step: 2, dx: 0, dy: -14 },
              { id: 'pt:F', key: 'F', ...F, step: 2, dx: 0, dy: -14 },
              { id: 'pt:D', key: 'D', x: x0 + d * u, y: 310, step: 2, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 120 }, b: { x: x0 + a * u, y: 120 }, step: 1 },
              { id: 'seg:BC', a: B, b: C, step: 1 },
              { id: 'seg:BE', a: B, b: E, step: 2 }, { id: 'seg:EF', a: E, b: F, step: 2 }, { id: 'seg:FC', a: F, b: C, step: 2 },
              { id: 'seg:D', a: { x: x0, y: 310 }, b: { x: x0 + d * u, y: 310 }, step: 2 }
            ],
            angles: [],
            polygons: [
              bar(x0, 120, a * u, 9, 'pA', 1, 'A'),
              bar(x0, 210, bc * u, 9, 'pBC', 1, 'B'),
              bar(x0, 310, d * u, 10, 'pD', 2, 'C')
            ]
          };
        }
      },

      'VII.5': {
        defaults: { A2: { x: 145, y: 95 }, D2: { x: 195, y: 235 } },
        build(f) {
          const x0 = 65, u = 22, n = 3;
          const a = Math.max(2, Math.min(6, Math.round((f.A2.x - x0) / u)));
          const d = Math.max(2, Math.min(6, Math.round((f.D2.x - x0) / u)));
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          const B = { x: x0, y: 155 }, G = { x: x0 + a * u, y: 155 }, C = { x: x0 + n * a * u, y: 155 };
          const E = { x: x0, y: 295 }, H = { x: x0 + d * u, y: 295 }, F = { x: x0 + n * d * u, y: 295 };
          return {
            metrics: `A=${a} = ⅓·BC(${n*a}), D=${d} = ⅓·EF(${n*d}) ⇒ A+D = ${a+d} = ⅓·(BC+EF = ${n*(a+d)})`,
            areaLegend: [
              { group: 'A', label: `A = ${a} a díly BC = ${n}·${a}` },
              { group: 'B', label: `D = ${d} a díly EF = ${n}·${d}` }
            ],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + a * u, y: 95, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D2', label: 'D', x: x0 + d * u, y: 235, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B', ...B, step: 1, dx: -14, dy: 4 }, { id: 'pt:G', key: 'G', ...G, step: 2, dx: 0, dy: -14 }, { id: 'pt:C', key: 'C', ...C, step: 1, dx: 12, dy: 4 },
              { id: 'pt:E', key: 'E', ...E, step: 1, dx: -14, dy: 4 }, { id: 'pt:H', key: 'H', ...H, step: 2, dx: 0, dy: -14 }, { id: 'pt:F', key: 'F', ...F, step: 1, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 95 }, b: { x: x0 + a * u, y: 95 }, step: 1 },
              { id: 'seg:BC', a: B, b: C, step: 1 }, { id: 'seg:BG', a: B, b: G, step: 2 }, { id: 'seg:GC', a: G, b: C, step: 2 },
              { id: 'seg:D', a: { x: x0, y: 235 }, b: { x: x0 + d * u, y: 235 }, step: 1 },
              { id: 'seg:EF', a: E, b: F, step: 1 }, { id: 'seg:EH', a: E, b: H, step: 2 }, { id: 'seg:HF', a: H, b: F, step: 2 }
            ],
            angles: [],
            polygons: [
              bar(x0, 95, a * u, 8, 'pA', 1, 'A'), bar(x0, 155, n * a * u, 8, 'pBC', 1, 'A'),
              bar(x0, 235, d * u, 8, 'pD', 1, 'B'), bar(x0, 295, n * d * u, 8, 'pEF', 1, 'B'),
              bar(x0, 365, a * u, 7, 'pS1', 2, 'A'), bar(x0 + a * u, 365, d * u, 7, 'pS2', 2, 'B')
            ]
          };
        }
      },

      'VII.6': {
        defaults: { C2: { x: 245, y: 155 }, F2: { x: 325, y: 295 } },
        build(f) {
          const x0 = 65, u = 22, k = 2, n = 3;
          const q1 = Math.max(2, Math.min(5, Math.round((f.C2.x - x0) / (n * u))));
          const q2 = Math.max(2, Math.min(6, Math.round((f.F2.x - x0) / (n * u))));
          const c = n * q1, fv = n * q2, ab = k * q1, de = k * q2;
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          const A = { x: x0, y: 95 }, G = { x: x0 + q1 * u, y: 95 }, B = { x: x0 + ab * u, y: 95 };
          const D = { x: x0, y: 235 }, H = { x: x0 + q2 * u, y: 235 }, E = { x: x0 + de * u, y: 235 };
          return {
            metrics: `AB=${ab} = ⅔·C(${c}), DE=${de} = ⅔·F(${fv}) ⇒ AB+DE = ${ab+de} = ⅔·(C+F = ${c+fv})`,
            areaLegend: [{ group: 'A', label: `AB = ⅔ C` }, { group: 'B', label: `DE = ⅔ F` }],
            points: [
              { id: 'pt:C', key: 'C2', label: 'C', x: x0 + c * u, y: 155, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:F', key: 'F2', label: 'F', x: x0 + fv * u, y: 295, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:A', key: 'A', ...A, step: 1, dx: -14, dy: 4 }, { id: 'pt:G', key: 'G', ...G, step: 2, dx: 0, dy: -14 }, { id: 'pt:B', key: 'B', ...B, step: 1, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D', ...D, step: 1, dx: -14, dy: 4 }, { id: 'pt:H', key: 'H', ...H, step: 2, dx: 0, dy: -14 }, { id: 'pt:E', key: 'E', ...E, step: 1, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 }, { id: 'seg:AG', a: A, b: G, step: 2 }, { id: 'seg:GB', a: G, b: B, step: 2 },
              { id: 'seg:C', a: { x: x0, y: 155 }, b: { x: x0 + c * u, y: 155 }, step: 1 },
              { id: 'seg:DE', a: D, b: E, step: 1 }, { id: 'seg:DH', a: D, b: H, step: 2 }, { id: 'seg:HE', a: H, b: E, step: 2 },
              { id: 'seg:F', a: { x: x0, y: 295 }, b: { x: x0 + fv * u, y: 295 }, step: 1 }
            ],
            angles: [],
            polygons: [
              bar(x0, 95, ab * u, 8, 'pAB', 1, 'A'), bar(x0, 155, c * u, 8, 'pC', 1, 'A'),
              bar(x0, 235, de * u, 8, 'pDE', 1, 'B'), bar(x0, 295, fv * u, 8, 'pF', 1, 'B')
            ]
          };
        }
      },

      'VII.7': {
        defaults: { B: { x: 205, y: 110 }, E: { x: 135, y: 110 } },
        build(f) {
          const x0 = 65, u = 22, n = 3;
          const ab = Math.max(4, Math.min(6, Math.round((f.B.x - x0) / u)));
          const ae = Math.max(1, Math.min(ab - 1, Math.round((f.E.x - x0) / u)));
          const eb = ab - ae, cd = n * ab, cf = n * ae, fd = n * eb;
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          const A = { x: x0, y: 110 }, E = { x: x0 + ae * u, y: 110 }, B = { x: x0 + ab * u, y: 110 };
          const C = { x: x0, y: 225 }, F = { x: x0 + cf * u, y: 225 }, D = { x: x0 + cd * u, y: 225 };
          const G = { x: x0 + fd * u, y: 315 };
          return {
            metrics: `AB=${ab} = ⅓·CD(${cd}), AE=${ae} = ⅓·CF(${cf}) ⇒ zbytek EB=${eb} = ⅓·FD(${fd})`,
            areaLegend: [{ group: 'A', label: 'Odečtené AE, CF' }, { group: 'B', label: 'Zbytky EB, FD (týž díl ⅓)' }],
            points: [
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:E', key: 'E', ...E, draggable: true, step: 1, dx: 0, dy: -14 },
              { id: 'pt:A', key: 'A', ...A, step: 1, dx: -14, dy: 4 },
              { id: 'pt:C', key: 'C', ...C, step: 1, dx: -14, dy: 4 },
              { id: 'pt:F', key: 'F', ...F, step: 1, dx: 0, dy: -14 },
              { id: 'pt:D', key: 'D', ...D, step: 1, dx: 12, dy: 4 },
              { id: 'pt:G', key: 'G', ...G, step: 2, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 }, { id: 'seg:AE', a: A, b: E, step: 1 }, { id: 'seg:EB', a: E, b: B, step: 1 },
              { id: 'seg:CD', a: C, b: D, step: 1 }, { id: 'seg:CF', a: C, b: F, step: 1 }, { id: 'seg:FD', a: F, b: D, step: 1 },
              { id: 'seg:CG', a: { x: x0, y: 315 }, b: G, step: 2 }, { id: 'seg:GF', a: G, b: { x: x0 + cd * u, y: 315 }, step: 2, cls: 'construction' }
            ],
            angles: [],
            polygons: [
              bar(x0, 110, ae * u, 9, 'pAE', 1, 'A'), bar(x0 + ae * u, 110, eb * u, 9, 'pEB', 1, 'B'),
              bar(x0, 225, cf * u, 9, 'pCF', 1, 'A'), bar(x0 + cf * u, 225, fd * u, 9, 'pFD', 1, 'B')
            ]
          };
        }
      },

      'VII.8': {
        defaults: { B: { x: 265, y: 95 }, E: { x: 145, y: 95 } },
        build(f) {
          const x0 = 65, u = 22, k = 2, n = 3;
          const qAll = Math.max(3, Math.min(6, Math.round((f.B.x - x0) / (k * u))));
          const qSub = Math.max(1, Math.min(qAll - 1, Math.round((f.E.x - x0) / (k * u))));
          const qRem = qAll - qSub;
          const ab = k * qAll, ae = k * qSub, eb = k * qRem;
          const cd = n * qAll, cf = n * qSub, fd = n * qRem;
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          const A = { x: x0, y: 95 }, E = { x: x0 + ae * u, y: 95 }, B = { x: x0 + ab * u, y: 95 };
          const C = { x: x0, y: 195 }, F = { x: x0 + cf * u, y: 195 }, D = { x: x0 + cd * u, y: 195 };
          const G = { x: x0, y: 300 }, M = { x: x0 + qSub * u, y: 300 }, K = { x: x0 + qAll * u, y: 300 }, N = { x: x0 + (qAll + qSub) * u, y: 300 }, H = { x: x0 + ab * u, y: 300 };
          return {
            metrics: `AB=${ab} = ⅔·CD(${cd}), AE=${ae} = ⅔·CF(${cf}) ⇒ zbytek EB=${eb} = ⅔·FD(${fd})`,
            areaLegend: [{ group: 'A', label: 'Odečtené díly AE, CF' }, { group: 'B', label: 'Zbytky MK + NH = EB (⅔ FD)' }],
            points: [
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:E', key: 'E', ...E, draggable: true, step: 1, dx: 0, dy: -14 },
              { id: 'pt:A', key: 'A', ...A, step: 1, dx: -14, dy: 4 }, { id: 'pt:C', key: 'C', ...C, step: 1, dx: -14, dy: 4 },
              { id: 'pt:F', key: 'F', ...F, step: 1, dx: 0, dy: -14 }, { id: 'pt:D', key: 'D', ...D, step: 1, dx: 12, dy: 4 },
              { id: 'pt:G', key: 'G', ...G, step: 2, dx: -14, dy: 4 }, { id: 'pt:M', key: 'M', ...M, step: 2, dx: 0, dy: -14 },
              { id: 'pt:K', key: 'K', ...K, step: 2, dx: 0, dy: 18 }, { id: 'pt:N', key: 'N', ...N, step: 2, dx: 0, dy: -14 },
              { id: 'pt:H', key: 'H', ...H, step: 2, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 }, { id: 'seg:AE', a: A, b: E, step: 1 }, { id: 'seg:EB', a: E, b: B, step: 1 },
              { id: 'seg:CD', a: C, b: D, step: 1 }, { id: 'seg:CF', a: C, b: F, step: 1 }, { id: 'seg:FD', a: F, b: D, step: 1 },
              { id: 'seg:GH', a: G, b: H, step: 2 }, { id: 'seg:GK', a: G, b: K, step: 2 }, { id: 'seg:KH', a: K, b: H, step: 2 },
              { id: 'seg:GM', a: G, b: M, step: 2 }, { id: 'seg:MK', a: M, b: K, step: 2 }, { id: 'seg:KN', a: K, b: N, step: 2 }, { id: 'seg:NH', a: N, b: H, step: 2 }
            ],
            angles: [],
            polygons: [
              bar(x0, 95, ae * u, 8, 'pAE', 1, 'A'), bar(x0 + ae * u, 95, eb * u, 8, 'pEB', 1, 'B'),
              bar(x0, 195, cf * u, 8, 'pCF', 1, 'A'), bar(x0 + cf * u, 195, fd * u, 8, 'pFD', 1, 'B'),
              bar(x0 + qSub * u, 300, qRem * u, 8, 'pMK', 2, 'B'), bar(x0 + (qAll + qSub) * u, 300, qRem * u, 8, 'pNH', 2, 'B')
            ]
          };
        }
      },

      'VII.9': {
        defaults: { A2: { x: 135, y: 95 }, D2: { x: 205, y: 235 } },
        build(f) {
          const x0 = 65, u = 22, n = 3;
          const a = Math.max(2, Math.min(5, Math.round((f.A2.x - x0) / u)));
          const d = Math.max(a + 1, Math.min(6, Math.round((f.D2.x - x0) / u)));
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          const B = { x: x0, y: 155 }, G = { x: x0 + a * u, y: 155 }, C = { x: x0 + n * a * u, y: 155 };
          const E = { x: x0, y: 295 }, H = { x: x0 + d * u, y: 295 }, F = { x: x0 + n * d * u, y: 295 };
          return {
            metrics: `A=${a} = ⅓·BC(${n*a}), D=${d} = ⅓·EF(${n*d}) ⇒ střídavě A:D = ${a}:${d} = BC:EF = ${n*a}:${n*d}`,
            areaLegend: [{ group: 'A', label: `A = ${a} a bloky BC` }, { group: 'B', label: `D = ${d} a bloky EF` }],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + a * u, y: 95, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D2', label: 'D', x: x0 + d * u, y: 235, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B', ...B, step: 1, dx: -14, dy: 4 }, { id: 'pt:G', key: 'G', ...G, step: 2, dx: 0, dy: -14 }, { id: 'pt:C', key: 'C', ...C, step: 1, dx: 12, dy: 4 },
              { id: 'pt:E', key: 'E', ...E, step: 1, dx: -14, dy: 4 }, { id: 'pt:H', key: 'H', ...H, step: 2, dx: 0, dy: -14 }, { id: 'pt:F', key: 'F', ...F, step: 1, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 95 }, b: { x: x0 + a * u, y: 95 }, step: 1 },
              { id: 'seg:BC', a: B, b: C, step: 1 }, { id: 'seg:BG', a: B, b: G, step: 2 }, { id: 'seg:GC', a: G, b: C, step: 2 },
              { id: 'seg:D', a: { x: x0, y: 235 }, b: { x: x0 + d * u, y: 235 }, step: 1 },
              { id: 'seg:EF', a: E, b: F, step: 1 }, { id: 'seg:EH', a: E, b: H, step: 2 }, { id: 'seg:HF', a: H, b: F, step: 2 }
            ],
            angles: [],
            polygons: [
              bar(x0, 95, a * u, 8, 'pA', 1, 'A'), bar(x0, 155, n * a * u, 8, 'pBC', 1, 'A'),
              bar(x0, 235, d * u, 8, 'pD', 1, 'B'), bar(x0, 295, n * d * u, 8, 'pEF', 1, 'B')
            ]
          };
        }
      },

      'VII.10': {
        defaults: { C2: { x: 245, y: 155 }, F2: { x: 355, y: 295 } },
        build(f) {
          const x0 = 65, u = 22, k = 2, n = 3;
          const q1 = Math.max(2, Math.min(4, Math.round((f.C2.x - x0) / (n * u))));
          const q2 = Math.max(q1 + 1, Math.min(6, Math.round((f.F2.x - x0) / (n * u))));
          const c = n * q1, fv = n * q2, ab = k * q1, de = k * q2;
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          const A = { x: x0, y: 95 }, G = { x: x0 + q1 * u, y: 95 }, B = { x: x0 + ab * u, y: 95 };
          const D = { x: x0, y: 235 }, H = { x: x0 + q2 * u, y: 235 }, E = { x: x0 + de * u, y: 235 };
          return {
            metrics: `AB=${ab} = ⅔·C(${c}), DE=${de} = ⅔·F(${fv}) ⇒ střídavě AB:DE = ${ab}:${de} = C:F = ${c}:${fv}`,
            areaLegend: [{ group: 'A', label: 'AB, C' }, { group: 'B', label: 'DE, F' }],
            points: [
              { id: 'pt:C', key: 'C2', label: 'C', x: x0 + c * u, y: 155, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:F', key: 'F2', label: 'F', x: x0 + fv * u, y: 295, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:A', key: 'A', ...A, step: 1, dx: -14, dy: 4 }, { id: 'pt:G', key: 'G', ...G, step: 2, dx: 0, dy: -14 }, { id: 'pt:B', key: 'B', ...B, step: 1, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D', ...D, step: 1, dx: -14, dy: 4 }, { id: 'pt:H', key: 'H', ...H, step: 2, dx: 0, dy: -14 }, { id: 'pt:E', key: 'E', ...E, step: 1, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 }, { id: 'seg:AG', a: A, b: G, step: 2 }, { id: 'seg:GB', a: G, b: B, step: 2 },
              { id: 'seg:C', a: { x: x0, y: 155 }, b: { x: x0 + c * u, y: 155 }, step: 1 },
              { id: 'seg:DE', a: D, b: E, step: 1 }, { id: 'seg:DH', a: D, b: H, step: 2 }, { id: 'seg:HE', a: H, b: E, step: 2 },
              { id: 'seg:F', a: { x: x0, y: 295 }, b: { x: x0 + fv * u, y: 295 }, step: 1 }
            ],
            angles: [],
            polygons: [
              bar(x0, 95, ab * u, 8, 'pAB', 1, 'A'), bar(x0, 155, c * u, 8, 'pC', 1, 'A'),
              bar(x0, 235, de * u, 8, 'pDE', 1, 'B'), bar(x0, 295, fv * u, 8, 'pF', 1, 'B')
            ]
          };
        }
      },

      'VII.11': {
        defaults: { B: { x: 305, y: 130 }, E: { x: 165, y: 130 } },
        build(f) {
          const x0 = 65, u = 22;
          const qAll = Math.max(3, Math.min(6, Math.round((f.B.x - x0) / (2 * u))));
          const qSub = Math.max(1, Math.min(qAll - 1, Math.round((f.E.x - x0) / (2 * u))));
          const ab = 2 * qAll, ae = 2 * qSub, eb = ab - ae;
          const cd = 3 * qAll, cf = 3 * qSub, fd = cd - cf;
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          const A = { x: x0, y: 130 }, E = { x: x0 + ae * u, y: 130 }, B = { x: x0 + ab * u, y: 130 };
          const C = { x: x0, y: 255 }, F = { x: x0 + cf * u, y: 255 }, D = { x: x0 + cd * u, y: 255 };
          return {
            metrics: `AB:CD = ${ab}:${cd} = AE:CF = ${ae}:${cf} = 2:3 ⇒ zbytky EB:FD = ${eb}:${fd} = 2:3`,
            areaLegend: [{ group: 'A', label: 'Odečtené AE, CF' }, { group: 'B', label: 'Zbytky EB, FD' }],
            points: [
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:E', key: 'E', ...E, draggable: true, step: 1, dx: 0, dy: -14 },
              { id: 'pt:A', key: 'A', ...A, step: 1, dx: -14, dy: 4 }, { id: 'pt:C', key: 'C', ...C, step: 1, dx: -14, dy: 4 },
              { id: 'pt:F', key: 'F', ...F, step: 1, dx: 0, dy: -14 }, { id: 'pt:D', key: 'D', ...D, step: 1, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 }, { id: 'seg:AE', a: A, b: E, step: 1 }, { id: 'seg:EB', a: E, b: B, step: 1 },
              { id: 'seg:CD', a: C, b: D, step: 1 }, { id: 'seg:CF', a: C, b: F, step: 1 }, { id: 'seg:FD', a: F, b: D, step: 1 }
            ],
            angles: [],
            polygons: [
              bar(x0, 130, ae * u, 9, 'pAE', 1, 'A'), bar(x0 + ae * u, 130, eb * u, 9, 'pEB', 1, 'B'),
              bar(x0, 255, cf * u, 9, 'pCF', 1, 'A'), bar(x0 + cf * u, 255, fd * u, 9, 'pFD', 1, 'B')
            ]
          };
        }
      },

      'VII.12': {
        defaults: { A2: { x: 185, y: 95 }, C2: { x: 245, y: 225 } },
        build(f) {
          const x0 = 65, u = 22;
          const k1 = Math.max(1, Math.min(4, Math.round((f.A2.x - x0) / (2 * u))));
          const k2 = Math.max(1, Math.min(4, Math.round((f.C2.x - x0) / (2 * u))));
          const a = 2 * k1, b = 3 * k1, c = 2 * k2, d = 3 * k2;
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `A:B = ${a}:${b} = C:D = ${c}:${d} ⇒ (A+C):(B+D) = ${a+c}:${b+d} = 2:3`,
            areaLegend: [{ group: 'A', label: 'Předchůdci A, C a součet A+C' }, { group: 'B', label: 'Následníci B, D a součet B+D' }],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + a * u, y: 95, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C2', label: 'C', x: x0 + c * u, y: 225, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B', x: x0 + b * u, y: 150, step: 1, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D', x: x0 + d * u, y: 280, step: 1, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 95 }, b: { x: x0 + a * u, y: 95 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 150 }, b: { x: x0 + b * u, y: 150 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 225 }, b: { x: x0 + c * u, y: 225 }, step: 1 },
              { id: 'seg:D', a: { x: x0, y: 280 }, b: { x: x0 + d * u, y: 280 }, step: 1 }
            ],
            angles: [],
            polygons: [
              bar(x0, 95, a * u, 8, 'pA', 1, 'A'), bar(x0, 150, b * u, 8, 'pB', 1, 'B'),
              bar(x0, 225, c * u, 8, 'pC', 1, 'A'), bar(x0, 280, d * u, 8, 'pD', 1, 'B'),
              bar(x0, 345, (a + c) * u, 7, 'pAC', 2, 'A'), bar(x0, 380, (b + d) * u, 7, 'pBD', 2, 'B')
            ]
          };
        }
      },

      'VII.13': {
        defaults: { A2: { x: 185, y: 100 }, C2: { x: 265, y: 235 } },
        build(f) {
          const x0 = 65, u = 22;
          const k1 = Math.max(1, Math.min(4, Math.round((f.A2.x - x0) / (2 * u))));
          const k2 = Math.max(1, Math.min(5, Math.round((f.C2.x - x0) / (2 * u))));
          const a = 2 * k1, b = 3 * k1, c = 2 * k2, d = 3 * k2;
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `A:B = ${a}:${b} = C:D = ${c}:${d} ⇒ střídavě A:C = ${a}:${c} = B:D = ${b}:${d} (${(a/c).toFixed(2)})`,
            areaLegend: [{ group: 'A', label: 'A a C (předchůdci)' }, { group: 'B', label: 'B a D (následníci)' }],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + a * u, y: 100, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C2', label: 'C', x: x0 + c * u, y: 235, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B', x: x0 + b * u, y: 160, step: 1, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D', x: x0 + d * u, y: 295, step: 1, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 100 }, b: { x: x0 + a * u, y: 100 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 160 }, b: { x: x0 + b * u, y: 160 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 235 }, b: { x: x0 + c * u, y: 235 }, step: 1 },
              { id: 'seg:D', a: { x: x0, y: 295 }, b: { x: x0 + d * u, y: 295 }, step: 1 }
            ],
            angles: [],
            polygons: [
              bar(x0, 100, a * u, 9, 'pA', 1, 'A'), bar(x0, 160, b * u, 9, 'pB', 1, 'B'),
              bar(x0, 235, c * u, 9, 'pC', 1, 'A'), bar(x0, 295, d * u, 9, 'pD', 1, 'B')
            ]
          };
        }
      },

      'VII.14': {
        defaults: { A2: { x: 155, y: 85 }, D2: { x: 245, y: 255 } },
        build(f) {
          const x0 = 65, u = 22;
          const k1 = Math.max(1, Math.min(3, Math.round((f.A2.x - x0) / (2 * u))));
          const k2 = Math.max(1, Math.min(4, Math.round((f.D2.x - x0) / (2 * u))));
          const a = 2 * k1, b = 3 * k1, c = 5 * k1;
          const d = 2 * k2, e = 3 * k2, fv = 5 * k2;
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `A:B=${a}:${b}=D:E=${d}:${e}, B:C=${b}:${c}=E:F=${e}:${fv} ⇒ ex aequali A:C = ${a}:${c} = D:F = ${d}:${fv}`,
            areaLegend: [{ group: 'A', label: 'Řada A, B, C' }, { group: 'B', label: 'Řada D, E, F' }],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + a * u, y: 85, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D2', label: 'D', x: x0 + d * u, y: 255, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B', x: x0 + b * u, y: 135, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C', x: x0 + c * u, y: 185, step: 1, dx: 12, dy: 4 },
              { id: 'pt:E', key: 'E', x: x0 + e * u, y: 305, step: 1, dx: 12, dy: 4 },
              { id: 'pt:F', key: 'F', x: x0 + fv * u, y: 355, step: 1, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 85 }, b: { x: x0 + a * u, y: 85 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 135 }, b: { x: x0 + b * u, y: 135 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 185 }, b: { x: x0 + c * u, y: 185 }, step: 1 },
              { id: 'seg:D', a: { x: x0, y: 255 }, b: { x: x0 + d * u, y: 255 }, step: 1 },
              { id: 'seg:E', a: { x: x0, y: 305 }, b: { x: x0 + e * u, y: 305 }, step: 1 },
              { id: 'seg:F', a: { x: x0, y: 355 }, b: { x: x0 + fv * u, y: 355 }, step: 1 }
            ],
            angles: [],
            polygons: [
              bar(x0, 85, a * u, 8, 'pA', 1, 'A'), bar(x0, 135, b * u, 8, 'pB', 1, 'A'), bar(x0, 185, c * u, 8, 'pC', 1, 'A'),
              bar(x0, 255, d * u, 8, 'pD', 1, 'B'), bar(x0, 305, e * u, 8, 'pE', 1, 'B'), bar(x0, 355, fv * u, 8, 'pF', 1, 'B')
            ]
          };
        }
      },

      'VII.15': {
        defaults: { C: { x: 165, y: 155 }, D2: { x: 205, y: 235 } },
        build(f) {
          const x0 = 65, u = 22;
          const bc = Math.max(2, Math.min(5, Math.round((f.C.x - x0) / u)));
          const d = Math.max(2, Math.min(5, Math.round((f.D2.x - x0) / u)));
          const ef = bc * d;
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          const B = { x: x0, y: 155 }, G = { x: x0 + u, y: 155 }, H = { x: x0 + 2 * u, y: 155 }, C = { x: x0 + bc * u, y: 155 };
          const E = { x: x0, y: 310 }, K = { x: x0 + d * u, y: 310 }, L = { x: x0 + Math.min(ef, 2 * d) * u, y: 310 }, F = { x: x0 + ef * u, y: 310 };
          return {
            metrics: `Jednotka A=1 měří BC=${bc}, D=${d} měří EF=${ef} (${bc}-krát) ⇒ BC měří EF (${d}-krát)`,
            areaLegend: [{ group: 'A', label: `Jednotka A=1 a BC=${bc}` }, { group: 'B', label: `D=${d} a EF=${bc}·${d}=${ef}` }],
            points: [
              { id: 'pt:C', key: 'C', ...C, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D2', label: 'D', x: x0 + d * u, y: 235, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:A', key: 'A', x: x0 + u, y: 95, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B', ...B, step: 1, dx: -14, dy: 4 }, { id: 'pt:G', key: 'G', ...G, step: 2, dx: 0, dy: -14 }, { id: 'pt:H', key: 'H', ...H, step: 2, dx: 0, dy: -14 },
              { id: 'pt:E', key: 'E', ...E, step: 1, dx: -14, dy: 4 }, { id: 'pt:K', key: 'K', ...K, step: 2, dx: 0, dy: -14 }, { id: 'pt:L', key: 'L', ...L, step: 2, dx: 0, dy: -14 }, { id: 'pt:F', key: 'F', ...F, step: 1, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 95 }, b: { x: x0 + u, y: 95 }, step: 1 },
              { id: 'seg:BC', a: B, b: C, step: 1 }, { id: 'seg:BG', a: B, b: G, step: 2 }, { id: 'seg:GH', a: G, b: H, step: 2 }, { id: 'seg:HC', a: H, b: C, step: 2 },
              { id: 'seg:D', a: { x: x0, y: 235 }, b: { x: x0 + d * u, y: 235 }, step: 1 },
              { id: 'seg:EF', a: E, b: F, step: 1 }, { id: 'seg:EK', a: E, b: K, step: 2 }, { id: 'seg:KL', a: K, b: L, step: 2 }, { id: 'seg:LF', a: L, b: F, step: 2 }
            ],
            angles: [],
            polygons: [
              bar(x0, 95, u, 8, 'pA', 1, 'C'), bar(x0, 155, bc * u, 8, 'pBC', 1, 'A'),
              bar(x0, 235, d * u, 8, 'pD', 1, 'B'), bar(x0, 310, ef * u, 8, 'pEF', 1, 'B')
            ]
          };
        }
      },

      'VII.16': {
        defaults: { A2: { x: 165, y: 90 }, B2: { x: 205, y: 145 } },
        build(f) {
          const x0 = 65, u = 20;
          const a = Math.max(2, Math.min(6, Math.round((f.A2.x - x0) / u)));
          const b = Math.max(2, Math.min(6, Math.round((f.B2.x - x0) / u)));
          const prod = a * b;
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `A=${a}, B=${b} ⇒ C = A·B = ${a}×${b} = ${prod} = D = B·A = ${b}×${a} (komutativita!)`,
            areaLegend: [{ group: 'A', label: `C = A·B (${a}×${b} = ${prod})` }, { group: 'B', label: `D = B·A (${b}×${a} = ${prod})` }],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + a * u, y: 90, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B2', label: 'B', x: x0 + b * u, y: 145, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:E', key: 'E', x: x0 + u, y: 200, step: 2, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C', x: x0 + prod * 11, y: 265, step: 1, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D', x: x0 + prod * 11, y: 330, step: 1, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 90 }, b: { x: x0 + a * u, y: 90 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 145 }, b: { x: x0 + b * u, y: 145 }, step: 1 },
              { id: 'seg:E', a: { x: x0, y: 200 }, b: { x: x0 + u, y: 200 }, step: 2 },
              { id: 'seg:C', a: { x: x0, y: 265 }, b: { x: x0 + prod * 11, y: 265 }, step: 1 },
              { id: 'seg:D', a: { x: x0, y: 330 }, b: { x: x0 + prod * 11, y: 330 }, step: 1 }
            ],
            angles: [],
            polygons: [
              bar(x0, 90, a * u, 8, 'pA', 1, 'A'), bar(x0, 145, b * u, 8, 'pB', 1, 'B'),
              bar(x0, 265, prod * 11, 9, 'pC', 1, 'A'), bar(x0, 330, prod * 11, 9, 'pD', 1, 'B')
            ]
          };
        }
      },

      'VII.17': {
        defaults: { A2: { x: 145, y: 80 }, B2: { x: 165, y: 140 }, C2: { x: 225, y: 195 } },
        build(f) {
          const x0 = 65, u = 22;
          const a = Math.max(2, Math.min(4, Math.round((f.A2.x - x0) / u)));
          const b = Math.max(2, Math.min(5, Math.round((f.B2.x - x0) / u)));
          const c = Math.max(2, Math.min(6, Math.round((f.C2.x - x0) / u)));
          const d = a * b, e = a * c;
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `A=${a} násobí B=${b}, C=${c} ⇒ D=${d}, E=${e} | B:C = ${b}:${c} = D:E = ${d}:${e} (${(b/c).toFixed(2)})`,
            areaLegend: [{ group: 'A', label: `B=${b} a D=A·B=${d}` }, { group: 'B', label: `C=${c} a E=A·C=${e}` }],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + a * u, y: 80, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B2', label: 'B', x: x0 + b * u, y: 140, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C2', label: 'C', x: x0 + c * u, y: 195, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:F', key: 'F', x: x0 + u, y: 245, step: 2, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D', x: x0 + d * 15, y: 300, step: 1, dx: 12, dy: 4 },
              { id: 'pt:E', key: 'E', x: x0 + e * 15, y: 355, step: 1, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 80 }, b: { x: x0 + a * u, y: 80 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 140 }, b: { x: x0 + b * u, y: 140 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 195 }, b: { x: x0 + c * u, y: 195 }, step: 1 },
              { id: 'seg:F', a: { x: x0, y: 245 }, b: { x: x0 + u, y: 245 }, step: 2 },
              { id: 'seg:D', a: { x: x0, y: 300 }, b: { x: x0 + d * 15, y: 300 }, step: 1 },
              { id: 'seg:E', a: { x: x0, y: 355 }, b: { x: x0 + e * 15, y: 355 }, step: 1 }
            ],
            angles: [],
            polygons: [
              bar(x0, 80, a * u, 8, 'pA', 1, 'C'),
              bar(x0, 140, b * u, 8, 'pB', 1, 'A'), bar(x0, 195, c * u, 8, 'pC', 1, 'B'),
              bar(x0, 300, d * 15, 8, 'pD', 1, 'A'), bar(x0, 355, e * 15, 8, 'pE', 1, 'B')
            ]
          };
        }
      },

      'VII.18': {
        defaults: { A2: { x: 165, y: 85 }, B2: { x: 225, y: 145 }, C2: { x: 145, y: 205 } },
        build(f) {
          const x0 = 65, u = 22;
          const a = Math.max(2, Math.min(5, Math.round((f.A2.x - x0) / u)));
          const b = Math.max(2, Math.min(6, Math.round((f.B2.x - x0) / u)));
          const c = Math.max(2, Math.min(4, Math.round((f.C2.x - x0) / u)));
          const d = a * c, e = b * c;
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `A=${a}, B=${b} násobí C=${c} ⇒ D=${d}, E=${e} | A:B = ${a}:${b} = D:E = ${d}:${e} (${(a/b).toFixed(2)})`,
            areaLegend: [{ group: 'A', label: `A=${a} a D=A·C=${d}` }, { group: 'B', label: `B=${b} a E=B·C=${e}` }],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + a * u, y: 85, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B2', label: 'B', x: x0 + b * u, y: 145, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C2', label: 'C', x: x0 + c * u, y: 205, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D', x: x0 + d * 15, y: 280, step: 1, dx: 12, dy: 4 },
              { id: 'pt:E', key: 'E', x: x0 + e * 15, y: 345, step: 1, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 85 }, b: { x: x0 + a * u, y: 85 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 145 }, b: { x: x0 + b * u, y: 145 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 205 }, b: { x: x0 + c * u, y: 205 }, step: 1 },
              { id: 'seg:D', a: { x: x0, y: 280 }, b: { x: x0 + d * 15, y: 280 }, step: 1 },
              { id: 'seg:E', a: { x: x0, y: 345 }, b: { x: x0 + e * 15, y: 345 }, step: 1 }
            ],
            angles: [],
            polygons: [
              bar(x0, 85, a * u, 8, 'pA', 1, 'A'), bar(x0, 145, b * u, 8, 'pB', 1, 'B'),
              bar(x0, 205, c * u, 8, 'pC', 1, 'C'),
              bar(x0, 280, d * 15, 8, 'pD', 1, 'A'), bar(x0, 345, e * 15, 8, 'pE', 1, 'B')
            ]
          };
        }
      },

      'VII.19': {
        defaults: { A2: { x: 145, y: 80 }, C2: { x: 205, y: 170 } },
        build(f) {
          const x0 = 65, u = 22;
          const k1 = Math.max(1, Math.min(3, Math.round((f.A2.x - x0) / (2 * u))));
          const k2 = Math.max(1, Math.min(3, Math.round((f.C2.x - x0) / (2 * u))));
          const a = 2 * k1, b = 3 * k1, c = 2 * k2, d = 3 * k2;
          const e = a * d, fv = b * c, g = a * c;
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `A:B = ${a}:${b} = C:D = ${c}:${d} ⇔ E = A·D = ${e} = F = B·C = ${fv} (pomocný G = A·C = ${g})`,
            areaLegend: [{ group: 'A', label: `E = A·D = ${e}` }, { group: 'B', label: `F = B·C = ${fv}` }, { group: 'C', label: `G = A·C = ${g}` }],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + a * u, y: 80, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C2', label: 'C', x: x0 + c * u, y: 170, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B', x: x0 + b * u, y: 125, step: 1, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D', x: x0 + d * u, y: 215, step: 1, dx: 12, dy: 4 },
              { id: 'pt:E', key: 'E', x: x0 + Math.min(410, e * 6.5), y: 280, step: 1, dx: 12, dy: 4 },
              { id: 'pt:F', key: 'F', x: x0 + Math.min(410, fv * 6.5), y: 330, step: 1, dx: 12, dy: 4 },
              { id: 'pt:G', key: 'G', x: x0 + Math.min(410, g * 6.5), y: 380, step: 1, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 80 }, b: { x: x0 + a * u, y: 80 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 125 }, b: { x: x0 + b * u, y: 125 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 170 }, b: { x: x0 + c * u, y: 170 }, step: 1 },
              { id: 'seg:D', a: { x: x0, y: 215 }, b: { x: x0 + d * u, y: 215 }, step: 1 },
              { id: 'seg:E', a: { x: x0, y: 280 }, b: { x: x0 + Math.min(410, e * 6.5), y: 280 }, step: 1 },
              { id: 'seg:F', a: { x: x0, y: 330 }, b: { x: x0 + Math.min(410, fv * 6.5), y: 330 }, step: 1 },
              { id: 'seg:G', a: { x: x0, y: 380 }, b: { x: x0 + Math.min(410, g * 6.5), y: 380 }, step: 1 }
            ],
            angles: [],
            polygons: [
              bar(x0, 280, Math.min(410, e * 6.5), 8, 'pE', 1, 'A'),
              bar(x0, 330, Math.min(410, fv * 6.5), 8, 'pF', 1, 'B'),
              bar(x0, 380, Math.min(410, g * 6.5), 8, 'pG', 1, 'C')
            ]
          };
        }
      },

      'VII.20': {
        defaults: { D: { x: 135, y: 105 }, A2: { x: 275, y: 245 } },
        build(f) {
          const x0 = 65, u = 22;
          const cd = Math.max(2, Math.min(5, Math.round((f.D.x - x0) / u)));
          const ef = cd + 1; // coprime consecutive integers!
          const mult = Math.max(2, Math.min(4, Math.round((f.A2.x - x0) / (cd * u))));
          const a = mult * cd, b = mult * ef;
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          const C = { x: x0, y: 105 }, G = { x: x0 + u, y: 105 }, D = { x: x0 + cd * u, y: 105 };
          const E = { x: x0, y: 165 }, H = { x: x0 + u, y: 165 }, F = { x: x0 + ef * u, y: 165 };
          return {
            metrics: `Nejmenší CD=${cd}, EF=${ef} (NSD=1) | A=${a}=${mult}·CD, B=${b}=${mult}·EF (stejný násobek k=${mult}!)`,
            areaLegend: [{ group: 'A', label: `Nejmenší CD=${cd} a A=${a}` }, { group: 'B', label: `Nejmenší EF=${ef} a B=${b}` }],
            points: [
              { id: 'pt:D', key: 'D', ...D, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + a * u, y: 245, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C', ...C, step: 1, dx: -14, dy: 4 }, { id: 'pt:G', key: 'G', ...G, step: 2, dx: 0, dy: -14 },
              { id: 'pt:E', key: 'E', ...E, step: 1, dx: -14, dy: 4 }, { id: 'pt:H', key: 'H', ...H, step: 2, dx: 0, dy: -14 }, { id: 'pt:F', key: 'F', ...F, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B', x: x0 + Math.min(430, b * u), y: 315, step: 1, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:CD', a: C, b: D, step: 1 }, { id: 'seg:CG', a: C, b: G, step: 2 }, { id: 'seg:GD', a: G, b: D, step: 2 },
              { id: 'seg:EF', a: E, b: F, step: 1 }, { id: 'seg:EH', a: E, b: H, step: 2 }, { id: 'seg:HF', a: H, b: F, step: 2 },
              { id: 'seg:A', a: { x: x0, y: 245 }, b: { x: x0 + a * u, y: 245 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 315 }, b: { x: x0 + Math.min(430, b * u), y: 315 }, step: 1 }
            ],
            angles: [],
            polygons: [
              bar(x0, 105, cd * u, 8, 'pCD', 1, 'A'), bar(x0, 165, ef * u, 8, 'pEF', 1, 'B'),
              bar(x0, 245, a * u, 8, 'pA', 1, 'A'), bar(x0, 315, Math.min(430, b * u), 8, 'pB', 1, 'B')
            ]
          };
        }
      },

      'VII.21': {
        defaults: { A2: { x: 245, y: 115 }, B2: { x: 325, y: 185 } },
        build(f) {
          const x0 = 65, u = 24;
          const gcd = (a, b) => (b ? gcd(b, a % b) : a);
          const a = Math.max(2, Math.min(14, Math.round((f.A2.x - x0) / u)));
          const b = Math.max(2, Math.min(14, Math.round((f.B2.x - x0) / u)));
          const g = gcd(a, b);
          const broken = g > 1;
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            broken,
            warnings: broken ? [{ cs: `NSD(${a}, ${b}) = ${g} > 1 — čísla nejsou nesoudělná, existují menší (${a/g}, ${b/g})!`, en: `GCD(${a}, ${b}) = ${g} > 1 — not coprime, smaller (${a/g}, ${b/g}) exist!` }] : [],
            metrics: `A=${a}, B=${b} | NSD=${g} ${g === 1 ? '⇒ nejmenší zástupci poměru!' : `⇒ lze zkrátit na ${a/g}:${b/g}`}`,
            areaLegend: [{ group: 'A', label: `A = ${a}` }, { group: 'B', label: `B = ${b}` }],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + a * u, y: 115, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B2', label: 'B', x: x0 + b * u, y: 185, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C', x: x0 + Math.max(1, a / 2) * u, y: 270, step: 2, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D', x: x0 + Math.max(1, b / 2) * u, y: 325, step: 2, dx: 12, dy: 4 },
              { id: 'pt:E', key: 'E', x: x0 + Math.max(2, g) * u, y: 380, step: 2, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 115 }, b: { x: x0 + a * u, y: 115 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 185 }, b: { x: x0 + b * u, y: 185 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 270 }, b: { x: x0 + Math.max(1, a / 2) * u, y: 270 }, step: 2, cls: 'hypothetical' },
              { id: 'seg:D', a: { x: x0, y: 325 }, b: { x: x0 + Math.max(1, b / 2) * u, y: 325 }, step: 2, cls: 'hypothetical' },
              { id: 'seg:E', a: { x: x0, y: 380 }, b: { x: x0 + Math.max(2, g) * u, y: 380 }, step: 2, cls: 'hypothetical' }
            ],
            angles: [],
            polygons: [bar(x0, 115, a * u, 9, 'pA', 1, 'A'), bar(x0, 185, b * u, 9, 'pB', 1, 'B')]
          };
        }
      },

      'VII.22': {
        defaults: { A2: { x: 205, y: 115 }, B2: { x: 285, y: 185 } },
        build(f) {
          const x0 = 65, u = 24;
          const gcd = (a, b) => (b ? gcd(b, a % b) : a);
          const a = Math.max(2, Math.min(14, Math.round((f.A2.x - x0) / u)));
          const b = Math.max(2, Math.min(14, Math.round((f.B2.x - x0) / u)));
          const g = gcd(a, b);
          const d = Math.round(a / Math.max(1, g)), e = Math.round(b / Math.max(1, g));
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `A=${a}, B=${b} | NSD=${g} | Zkrácením C=${g} ⇒ D=${d}, E=${e} (nejmenší právě když NSD = 1!)`,
            areaLegend: [{ group: 'A', label: `A = ${a}, B = ${b}` }, { group: 'C', label: `Společný dělitel C = ${g}` }],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + a * u, y: 115, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B2', label: 'B', x: x0 + b * u, y: 185, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C', x: x0 + Math.max(2, g) * u, y: 265, step: 2, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D', x: x0 + d * u, y: 325, step: 2, dx: 12, dy: 4 },
              { id: 'pt:E', key: 'E', x: x0 + e * u, y: 375, step: 2, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 115 }, b: { x: x0 + a * u, y: 115 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 185 }, b: { x: x0 + b * u, y: 185 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 265 }, b: { x: x0 + Math.max(2, g) * u, y: 265 }, step: 2, cls: 'hypothetical' },
              { id: 'seg:D', a: { x: x0, y: 325 }, b: { x: x0 + d * u, y: 325 }, step: 2, cls: 'construction' },
              { id: 'seg:E', a: { x: x0, y: 375 }, b: { x: x0 + e * u, y: 375 }, step: 2, cls: 'construction' }
            ],
            angles: [],
            polygons: [bar(x0, 115, a * u, 9, 'pA', 1, 'A'), bar(x0, 185, b * u, 9, 'pB', 1, 'B')]
          };
        }
      },

      'VII.23': {
        defaults: { A2: { x: 305, y: 110 }, B2: { x: 255, y: 185 } },
        build(f) {
          const x0 = 65, u = 24;
          const gcd = (a, b) => (b ? gcd(b, a % b) : a);
          const a = Math.max(4, Math.min(16, Math.round((f.A2.x - x0) / u)));
          const b = Math.max(3, Math.min(15, Math.round((f.B2.x - x0) / u)));
          let c = 2; for (let k = 2; k <= a; k++) if (a % k === 0) { c = k; break; }
          const gAB = gcd(a, b), gCB = gcd(c, b);
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `A=${a}, B=${b} (NSD=${gAB}), dělitel C=${c} ∣ A ⇒ NSD(C, B) = ${gCB}`,
            areaLegend: [{ group: 'A', label: `A = ${a} a jeho dělitel C = ${c}` }, { group: 'B', label: `B = ${b}` }],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + a * u, y: 110, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B2', label: 'B', x: x0 + b * u, y: 185, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C', x: x0 + c * u, y: 265, step: 1, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D', x: x0 + Math.max(2, gCB) * u, y: 345, step: 2, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 110 }, b: { x: x0 + a * u, y: 110 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 185 }, b: { x: x0 + b * u, y: 185 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 265 }, b: { x: x0 + c * u, y: 265 }, step: 1 },
              { id: 'seg:D', a: { x: x0, y: 345 }, b: { x: x0 + Math.max(2, gCB) * u, y: 345 }, step: 2, cls: 'hypothetical' }
            ],
            angles: [],
            polygons: [bar(x0, 110, a * u, 9, 'pA', 1, 'A'), bar(x0, 185, b * u, 9, 'pB', 1, 'B'), bar(x0, 265, c * u, 9, 'pC', 1, 'A')]
          };
        }
      },

      'VII.24': {
        defaults: { A2: { x: 145, y: 85 }, B2: { x: 185, y: 140 }, C2: { x: 225, y: 195 } },
        build(f) {
          const x0 = 65, u = 22;
          const gcd = (a, b) => (b ? gcd(b, a % b) : a);
          const a = Math.max(2, Math.min(7, Math.round((f.A2.x - x0) / u)));
          const b = Math.max(2, Math.min(7, Math.round((f.B2.x - x0) / u)));
          const c = Math.max(2, Math.min(9, Math.round((f.C2.x - x0) / u)));
          const d = a * b, g1 = gcd(a, c), g2 = gcd(b, c), gD = gcd(d, c);
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `NSD(A=${a},C=${c})=${g1}, NSD(B=${b},C=${c})=${g2} ⇒ D=A·B=${d}, NSD(D,C)=${gD}`,
            areaLegend: [{ group: 'A', label: `A=${a}, B=${b} a součin D=${d}` }, { group: 'B', label: `C=${c}` }],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + a * u, y: 85, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B2', label: 'B', x: x0 + b * u, y: 140, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C2', label: 'C', x: x0 + c * u, y: 195, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D', x: x0 + Math.min(410, d * 10), y: 265, step: 1, dx: 12, dy: 4 },
              { id: 'pt:E', key: 'E', x: x0 + Math.max(2, gD) * u, y: 330, step: 2, dx: 12, dy: 4 },
              { id: 'pt:F', key: 'F', x: x0 + Math.max(2, Math.round(d / Math.max(2, gD))) * 10, y: 380, step: 2, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 85 }, b: { x: x0 + a * u, y: 85 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 140 }, b: { x: x0 + b * u, y: 140 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 195 }, b: { x: x0 + c * u, y: 195 }, step: 1 },
              { id: 'seg:D', a: { x: x0, y: 265 }, b: { x: x0 + Math.min(410, d * 10), y: 265 }, step: 1 },
              { id: 'seg:E', a: { x: x0, y: 330 }, b: { x: x0 + Math.max(2, gD) * u, y: 330 }, step: 2, cls: 'hypothetical' },
              { id: 'seg:F', a: { x: x0, y: 380 }, b: { x: x0 + Math.max(2, Math.round(d / Math.max(2, gD))) * 10, y: 380 }, step: 2, cls: 'hypothetical' }
            ],
            angles: [],
            polygons: [
              bar(x0, 85, a * u, 8, 'pA', 1, 'A'), bar(x0, 140, b * u, 8, 'pB', 1, 'A'),
              bar(x0, 195, c * u, 8, 'pC', 1, 'B'), bar(x0, 265, Math.min(410, d * 10), 9, 'pD', 1, 'A')
            ]
          };
        }
      },

      'VII.25': {
        defaults: { A2: { x: 165, y: 100 }, B2: { x: 225, y: 170 } },
        build(f) {
          const x0 = 65, u = 22;
          const gcd = (a, b) => (b ? gcd(b, a % b) : a);
          const a = Math.max(2, Math.min(6, Math.round((f.A2.x - x0) / u)));
          const b = Math.max(2, Math.min(11, Math.round((f.B2.x - x0) / u)));
          const d = a * a, g = gcd(a, b);
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `A=${a}, B=${b} (NSD=${g}) ⇒ D = A² = ${d}, NSD(D, B) = ${gcd(d, b)}`,
            areaLegend: [{ group: 'A', label: `A = ${a}, kopie C = ${a} a čtverec D = A² = ${d}` }, { group: 'B', label: `B = ${b}` }],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + a * u, y: 100, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B2', label: 'B', x: x0 + b * u, y: 170, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C', x: x0 + a * u, y: 240, step: 2, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D', x: x0 + d * 11, y: 315, step: 1, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 100 }, b: { x: x0 + a * u, y: 100 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 170 }, b: { x: x0 + b * u, y: 170 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 240 }, b: { x: x0 + a * u, y: 240 }, step: 2, cls: 'construction' },
              { id: 'seg:D', a: { x: x0, y: 315 }, b: { x: x0 + d * 11, y: 315 }, step: 1 }
            ],
            angles: [],
            polygons: [bar(x0, 100, a * u, 9, 'pA', 1, 'A'), bar(x0, 170, b * u, 9, 'pB', 1, 'B'), bar(x0, 315, d * 11, 9, 'pD', 1, 'A')]
          };
        }
      },

      'VII.26': {
        defaults: { A2: { x: 135, y: 80 }, B2: { x: 185, y: 130 }, C2: { x: 155, y: 180 }, D2: { x: 215, y: 230 } },
        build(f) {
          const x0 = 65, u = 22;
          const gcd = (a, b) => (b ? gcd(b, a % b) : a);
          const a = Math.max(2, Math.min(7, Math.round((f.A2.x - x0) / u)));
          const b = Math.max(2, Math.min(7, Math.round((f.B2.x - x0) / u)));
          const c = Math.max(2, Math.min(7, Math.round((f.C2.x - x0) / u)));
          const d = Math.max(2, Math.min(7, Math.round((f.D2.x - x0) / u)));
          const e = a * b, fv = c * d;
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `E = A·B = ${a}·${b} = ${e}, F = C·D = ${c}·${d} = ${fv} | NSD(E, F) = ${gcd(e, fv)}`,
            areaLegend: [{ group: 'A', label: `A, B a E = A·B = ${e}` }, { group: 'B', label: `C, D a F = C·D = ${fv}` }],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + a * u, y: 80, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B2', label: 'B', x: x0 + b * u, y: 130, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C2', label: 'C', x: x0 + c * u, y: 180, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D2', label: 'D', x: x0 + d * u, y: 230, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:E', key: 'E', x: x0 + Math.min(410, e * 9), y: 300, step: 1, dx: 12, dy: 4 },
              { id: 'pt:F', key: 'F', x: x0 + Math.min(410, fv * 9), y: 355, step: 1, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 80 }, b: { x: x0 + a * u, y: 80 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 130 }, b: { x: x0 + b * u, y: 130 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 180 }, b: { x: x0 + c * u, y: 180 }, step: 1 },
              { id: 'seg:D', a: { x: x0, y: 230 }, b: { x: x0 + d * u, y: 230 }, step: 1 },
              { id: 'seg:E', a: { x: x0, y: 300 }, b: { x: x0 + Math.min(410, e * 9), y: 300 }, step: 1 },
              { id: 'seg:F', a: { x: x0, y: 355 }, b: { x: x0 + Math.min(410, fv * 9), y: 355 }, step: 1 }
            ],
            angles: [],
            polygons: [
              bar(x0, 80, a * u, 7, 'pA', 1, 'A'), bar(x0, 130, b * u, 7, 'pB', 1, 'A'),
              bar(x0, 180, c * u, 7, 'pC', 1, 'B'), bar(x0, 230, d * u, 7, 'pD', 1, 'B'),
              bar(x0, 300, Math.min(410, e * 9), 8, 'pE', 1, 'A'), bar(x0, 355, Math.min(410, fv * 9), 8, 'pF', 1, 'B')
            ]
          };
        }
      },

      'VII.27': {
        defaults: { A2: { x: 145, y: 85 }, B2: { x: 195, y: 140 } },
        build(f) {
          const x0 = 65, u = 26;
          const gcd = (a, b) => (b ? gcd(b, a % b) : a);
          const a = Math.max(2, Math.min(5, Math.round((f.A2.x - x0) / u)));
          const b = Math.max(2, Math.min(5, Math.round((f.B2.x - x0) / u)));
          const c = a * a, d = a * a * a, e = b * b, fv = b * b * b;
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `A=${a}, B=${b} (NSD=${gcd(a,b)}) ⇒ A²=${c}, B²=${e} (NSD=${gcd(c,e)}) | A³=${d}, B³=${fv} (NSD=${gcd(d,fv)})`,
            areaLegend: [{ group: 'A', label: `Mocniny A, A²=${c}, A³=${d}` }, { group: 'B', label: `Mocniny B, B²=${e}, B³=${fv}` }],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + a * u, y: 85, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B2', label: 'B', x: x0 + b * u, y: 140, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C', x: x0 + c * 10, y: 205, step: 1, dx: 12, dy: 4 },
              { id: 'pt:E', key: 'E', x: x0 + e * 10, y: 255, step: 1, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D', x: x0 + Math.min(410, d * 3.2), y: 315, step: 1, dx: 12, dy: 4 },
              { id: 'pt:F', key: 'F', x: x0 + Math.min(410, fv * 3.2), y: 365, step: 1, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 85 }, b: { x: x0 + a * u, y: 85 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 140 }, b: { x: x0 + b * u, y: 140 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 205 }, b: { x: x0 + c * 10, y: 205 }, step: 1 },
              { id: 'seg:E', a: { x: x0, y: 255 }, b: { x: x0 + e * 10, y: 255 }, step: 1 },
              { id: 'seg:D', a: { x: x0, y: 315 }, b: { x: x0 + Math.min(410, d * 3.2), y: 315 }, step: 1 },
              { id: 'seg:F', a: { x: x0, y: 365 }, b: { x: x0 + Math.min(410, fv * 3.2), y: 365 }, step: 1 }
            ],
            angles: [],
            polygons: [
              bar(x0, 85, a * u, 7, 'pA', 1, 'A'), bar(x0, 140, b * u, 7, 'pB', 1, 'B'),
              bar(x0, 205, c * 10, 7, 'pC', 1, 'A'), bar(x0, 255, e * 10, 7, 'pE', 1, 'B'),
              bar(x0, 315, Math.min(410, d * 3.2), 7, 'pD', 1, 'A'), bar(x0, 365, Math.min(410, fv * 3.2), 7, 'pF', 1, 'B')
            ]
          };
        }
      },

      'VII.28': {
        defaults: { B: { x: 205, y: 145 }, C: { x: 365, y: 145 } },
        build(f) {
          const x0 = 65, u = 22;
          const gcd = (a, b) => (b ? gcd(b, a % b) : a);
          const ab = Math.max(2, Math.min(10, Math.round((f.B.x - x0) / u)));
          const bc = Math.max(2, Math.min(10, Math.round((f.C.x - (x0 + ab * u)) / u)));
          const ac = ab + bc;
          const g = gcd(ab, bc);
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          const A = { x: x0, y: 145 }, B = { x: x0 + ab * u, y: 145 }, C = { x: x0 + ac * u, y: 145 };
          return {
            metrics: `AB=${ab}, BC=${bc}, součet AC=${ac} | NSD(AB,BC)=${g} = NSD(AC,AB)=${gcd(ac,ab)} = NSD(AC,BC)=${gcd(ac,bc)}`,
            areaLegend: [{ group: 'A', label: `AB = ${ab}` }, { group: 'B', label: `BC = ${bc}` }],
            points: [
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: 0, dy: -16 },
              { id: 'pt:C', key: 'C', ...C, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:A', key: 'A', ...A, step: 1, dx: -14, dy: 4 },
              { id: 'pt:D', key: 'D', x: x0 + Math.max(2, g) * u, y: 265, step: 2, dx: 12, dy: 4 },
              { id: 'pt:E', key: 'E', x: x0 + Math.max(2, g) * u, y: 335, step: 3, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 }, { id: 'seg:BC', a: B, b: C, step: 1 }, { id: 'seg:AC', a: A, b: C, step: 1 },
              { id: 'seg:D', a: { x: x0, y: 265 }, b: { x: x0 + Math.max(2, g) * u, y: 265 }, step: 2, cls: 'hypothetical' },
              { id: 'seg:E', a: { x: x0, y: 335 }, b: { x: x0 + Math.max(2, g) * u, y: 335 }, step: 3, cls: 'hypothetical' }
            ],
            angles: [],
            polygons: [bar(x0, 145, ab * u, 10, 'pAB', 1, 'A'), bar(x0 + ab * u, 145, bc * u, 10, 'pBC', 1, 'B')]
          };
        }
      },

      'VII.29': {
        defaults: { A2: { x: 235, y: 120 }, B2: { x: 355, y: 205 } },
        build(f) {
          const x0 = 65, u = 24;
          const primes = [2, 3, 5, 7, 11, 13];
          const rawA = Math.max(2, Math.min(13, Math.round((f.A2.x - x0) / u)));
          const a = primes.reduce((p, c) => (Math.abs(c - rawA) < Math.abs(p - rawA) ? c : p), 7);
          const b = Math.max(2, Math.min(16, Math.round((f.B2.x - x0) / u)));
          const div = (b % a === 0);
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            broken: div,
            warnings: div ? [{ cs: `Prvočíslo A=${a} dělí B=${b} (${b}=${b/a}·${a}) — věta platí pro A ∤ B!`, en: `Prime A=${a} divides B=${b} (${b}=${b/a}·${a}) — theorem requires A ∤ B!` }] : [],
            metrics: `Prvočíslo A=${a}, číslo B=${b} | ${div ? `${a} ∣ ${b}` : `${a} ∤ ${b} ⇒ NSD(${a}, ${b}) = 1 (nesoudělná!)`}`,
            areaLegend: [{ group: 'A', label: `Prvočíslo A = ${a}` }, { group: 'B', label: `Číslo B = ${b}` }],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + a * u, y: 120, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B2', label: 'B', x: x0 + b * u, y: 205, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C', x: x0 + Math.max(2, a - 1) * u, y: 310, step: 2, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 120 }, b: { x: x0 + a * u, y: 120 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 205 }, b: { x: x0 + b * u, y: 205 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 310 }, b: { x: x0 + Math.max(2, a - 1) * u, y: 310 }, step: 2, cls: 'hypothetical' }
            ],
            angles: [],
            polygons: [bar(x0, 120, a * u, 9, 'pA', 1, 'A'), bar(x0, 205, b * u, 9, 'pB', 1, 'B')]
          };
        }
      },

      'VII.30': {
        defaults: { A2: { x: 185, y: 85 }, B2: { x: 245, y: 140 }, C2: { x: 145, y: 205 } },
        build(f) {
          const x0 = 65, u = 24;
          const isPrime = (n) => { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; };
          const a = Math.max(2, Math.min(8, Math.round((f.A2.x - x0) / u)));
          const b = Math.max(2, Math.min(8, Math.round((f.B2.x - x0) / u)));
          const d = a * b;
          const rawC = Math.max(2, Math.min(12, Math.round((f.C2.x - x0) / u)));
          // Find prime divisor of d closest to rawC if possible, else let user see non-prime warning!
          let c = rawC;
          const pDivs = [];
          for (let k = 2; k <= d; k++) if (d % k === 0 && isPrime(k)) pDivs.push(k);
          if (pDivs.length && isPrime(rawC) && d % rawC !== 0) c = pDivs[0];
          const primeOk = isPrime(c), divD = (d % c === 0), divA = (a % c === 0), divB = (b % c === 0);
          const e = divD ? d / c : Math.round(d / c);
          const broken = !primeOk && divD && !divA && !divB;
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            broken,
            warnings: broken ? [{
              cs: `Protipříklad! C=${c} NENÍ prvočíslo: ${c} ∣ ${a}·${b}=${d}, ale ${c} ∤ ${a} a ${c} ∤ ${b}! Eukleidovo lemma vyžaduje prvočíslo.`,
              en: `Counterexample! C=${c} is NOT prime: ${c} ∣ ${a}·${b}=${d}, yet ${c} ∤ ${a} and ${c} ∤ ${b}! Euclid's Lemma requires C prime.`
            }] : [],
            metrics: `A=${a}, B=${b}, D=A·B=${d}, C=${c} (${primeOk ? 'prvočíslo' : 'složené!'}) | ${divD ? `${c} ∣ ${d} ⇒ ${divA ? `${c} ∣ A` : ''}${divA && divB ? ' i ' : ''}${divB ? `${c} ∣ B` : (!divA ? 'ani jedno!' : '')}` : `${c} ∤ ${d}`}`,
            areaLegend: [
              { group: 'A', label: `Činitele A=${a}, B=${b} a součin D=${d}` },
              { group: 'C', label: `Prvočíslo C=${c} a podíl E=D/C=${e}` }
            ],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + a * u, y: 85, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B2', label: 'B', x: x0 + b * u, y: 140, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C2', label: 'C', x: x0 + c * u, y: 205, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D', x: x0 + Math.min(410, d * 7), y: 280, step: 1, dx: 12, dy: 4 },
              { id: 'pt:E', key: 'E', x: x0 + Math.min(410, e * 11), y: 345, step: 2, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 85 }, b: { x: x0 + a * u, y: 85 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 140 }, b: { x: x0 + b * u, y: 140 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 205 }, b: { x: x0 + c * u, y: 205 }, step: 1 },
              { id: 'seg:D', a: { x: x0, y: 280 }, b: { x: x0 + Math.min(410, d * 7), y: 280 }, step: 1 },
              { id: 'seg:E', a: { x: x0, y: 345 }, b: { x: x0 + Math.min(410, e * 11), y: 345 }, step: 2 }
            ],
            angles: [],
            polygons: [
              bar(x0, 85, a * u, 8, 'pA', 1, 'A'), bar(x0, 140, b * u, 8, 'pB', 1, 'A'),
              bar(x0, 205, c * u, 9, 'pC', 1, 'C'), bar(x0, 280, Math.min(410, d * 7), 9, 'pD', 1, 'A'),
              bar(x0, 345, Math.min(410, e * 11), 8, 'pE', 2, 'C')
            ]
          };
        }
      },

      'VII.31': {
        defaults: { A2: { x: 425, y: 115 } },
        build(f) {
          const x0 = 65, u = 18;
          const composites = [4, 6, 8, 9, 10, 12, 14, 15, 16, 18, 20, 21, 22, 24];
          const rawA = Math.max(4, Math.min(24, Math.round((f.A2.x - x0) / u)));
          const a = composites.reduce((p, c) => (Math.abs(c - rawA) < Math.abs(p - rawA) ? c : p), 18);
          // Find largest proper divisor B and smallest prime divisor C
          let b = a / 2;
          for (let k = a - 1; k >= 2; k--) if (a % k === 0) { b = k; break; }
          let c = 2;
          for (let k = 2; k <= b; k++) if (b % k === 0) { c = k; break; }
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `Složené A=${a} > dělitel B=${b} > prvočíselný dělitel C=${c} (sestup končí v konečném počtu kroků!)`,
            areaLegend: [
              { group: 'A', label: `Složené číslo A = ${a}` },
              { group: 'B', label: `Vlastní dělitel B = ${b}` },
              { group: 'C', label: `Prvočíselný dělitel C = ${c}` }
            ],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + a * u, y: 115, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B', x: x0 + b * u, y: 215, step: 2, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C', x: x0 + c * u, y: 315, step: 2, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 115 }, b: { x: x0 + a * u, y: 115 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 215 }, b: { x: x0 + b * u, y: 215 }, step: 2 },
              { id: 'seg:C', a: { x: x0, y: 315 }, b: { x: x0 + c * u, y: 315 }, step: 2 }
            ],
            angles: [],
            polygons: [bar(x0, 115, a * u, 10, 'pA', 1, 'A'), bar(x0, 215, b * u, 10, 'pB', 2, 'B'), bar(x0, 315, c * u, 10, 'pC', 2, 'C')]
          };
        }
      },

      'VII.32': {
        defaults: { A2: { x: 345, y: 165 } },
        build(f) {
          const x0 = 65, u = 20;
          const a = Math.max(2, Math.min(20, Math.round((f.A2.x - x0) / u)));
          let p = a;
          for (let k = 2; k * k <= a; k++) if (a % k === 0) { p = k; break; }
          const isP = (p === a);
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `A = ${a} ⇒ ${isP ? 'A je PRVOČÍSLO!' : `A je složené ⇒ nejmenší prvočíselný dělitel p = ${p} (${a} = ${p}·${a/p})`}`,
            areaLegend: [{ group: 'A', label: `Číslo A = ${a}` }, { group: 'C', label: `Prvočíselný dělitel p = ${p}` }],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + a * u, y: 165, draggable: true, step: 1, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 165 }, b: { x: x0 + a * u, y: 165 }, step: 1 },
              { id: 'seg:_p', a: { x: x0, y: 265 }, b: { x: x0 + p * u, y: 265 }, step: 2 }
            ],
            angles: [],
            polygons: [bar(x0, 165, a * u, 11, 'pA', 1, 'A'), bar(x0, 265, p * u, 11, 'pP', 2, 'C')]
          };
        }
      },

      'VII.33': {
        defaults: { A2: { x: 265, y: 75 }, B2: { x: 345, y: 120 }, C2: { x: 425, y: 165 } },
        build(f) {
          const x0 = 65, u = 18;
          const gcd = (a, b) => (b ? gcd(b, a % b) : a);
          const a = Math.max(4, Math.min(20, Math.round((f.A2.x - x0) / u)));
          const b = Math.max(4, Math.min(20, Math.round((f.B2.x - x0) / u)));
          const c = Math.max(4, Math.min(22, Math.round((f.C2.x - x0) / u)));
          const d = gcd(gcd(a, b), c);
          const e = a / d, fv = b / d, g = c / d;
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `A=${a}, B=${b}, C=${c} | D = NSD = ${d} ⇒ nejmenší poměr E:F:G = ${e}:${fv}:${g}`,
            areaLegend: [
              { group: 'A', label: `Původní A=${a}, B=${b}, C=${c}` },
              { group: 'C', label: `NSD D=${d}` },
              { group: 'B', label: `Nejmenší zástupci E=${e}, F=${fv}, G=${g}` }
            ],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + a * u, y: 75, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B2', label: 'B', x: x0 + b * u, y: 120, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C2', label: 'C', x: x0 + c * u, y: 165, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D', x: x0 + d * u, y: 220, step: 2, dx: 12, dy: 4 },
              { id: 'pt:E', key: 'E', x: x0 + e * u, y: 275, step: 2, dx: 12, dy: 4 },
              { id: 'pt:F', key: 'F', x: x0 + fv * u, y: 320, step: 2, dx: 12, dy: 4 },
              { id: 'pt:G', key: 'G', x: x0 + g * u, y: 365, step: 2, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 75 }, b: { x: x0 + a * u, y: 75 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 120 }, b: { x: x0 + b * u, y: 120 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 165 }, b: { x: x0 + c * u, y: 165 }, step: 1 },
              { id: 'seg:D', a: { x: x0, y: 220 }, b: { x: x0 + d * u, y: 220 }, step: 2 },
              { id: 'seg:E', a: { x: x0, y: 275 }, b: { x: x0 + e * u, y: 275 }, step: 2 },
              { id: 'seg:F', a: { x: x0, y: 320 }, b: { x: x0 + fv * u, y: 320 }, step: 2 },
              { id: 'seg:G', a: { x: x0, y: 365 }, b: { x: x0 + g * u, y: 365 }, step: 2 }
            ],
            angles: [],
            polygons: [
              bar(x0, 75, a * u, 7, 'pA', 1, 'A'), bar(x0, 120, b * u, 7, 'pB', 1, 'A'), bar(x0, 165, c * u, 7, 'pC', 1, 'A'),
              bar(x0, 220, d * u, 8, 'pD', 2, 'C'),
              bar(x0, 275, e * u, 7, 'pE', 2, 'B'), bar(x0, 320, fv * u, 7, 'pF', 2, 'B'), bar(x0, 365, g * u, 7, 'pG', 2, 'B')
            ]
          };
        }
      },

      'VII.34': {
        defaults: { A2: { x: 185, y: 95 }, B2: { x: 245, y: 155 } },
        build(f) {
          const x0 = 65, u = 20;
          const gcd = (a, b) => (b ? gcd(b, a % b) : a);
          const a = Math.max(2, Math.min(10, Math.round((f.A2.x - x0) / u)));
          const b = Math.max(2, Math.min(10, Math.round((f.B2.x - x0) / u)));
          const g = gcd(a, b), e = a / g, fv = b / g, lcm = (a * b) / g;
          const sc = Math.min(18, 410 / Math.max(1, lcm));
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `A=${a}, B=${b} (NSD=${g}, zkráceně E=${e}, F=${fv}) ⇒ NSN(A, B) = A·F = B·E = ${lcm}`,
            areaLegend: [
              { group: 'A', label: `A = ${a}, B = ${b}` },
              { group: 'B', label: `Nejmenší poměr E=${e}, F=${fv}` },
              { group: 'C', label: `NSN(A, B) = ${lcm}` }
            ],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + a * u, y: 95, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B2', label: 'B', x: x0 + b * u, y: 155, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:E', key: 'E', x: x0 + e * u, y: 220, step: 2, dx: 12, dy: 4 },
              { id: 'pt:F', key: 'F', x: x0 + fv * u, y: 270, step: 2, dx: 12, dy: 4 },
              { id: 'pt:G', key: 'G', x: x0 + lcm * sc, y: 340, step: 2, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 95 }, b: { x: x0 + a * u, y: 95 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 155 }, b: { x: x0 + b * u, y: 155 }, step: 1 },
              { id: 'seg:E', a: { x: x0, y: 220 }, b: { x: x0 + e * u, y: 220 }, step: 2 },
              { id: 'seg:F', a: { x: x0, y: 270 }, b: { x: x0 + fv * u, y: 270 }, step: 2 },
              { id: 'seg:C', a: { x: x0, y: 340 }, b: { x: x0 + lcm * sc, y: 340 }, step: 2 },
              { id: 'seg:G', a: { x: x0, y: 340 }, b: { x: x0 + lcm * sc, y: 340 }, step: 2 }
            ],
            angles: [],
            polygons: [
              bar(x0, 95, a * u, 8, 'pA', 1, 'A'), bar(x0, 155, b * u, 8, 'pB', 1, 'A'),
              bar(x0, 220, e * u, 8, 'pE', 2, 'B'), bar(x0, 270, fv * u, 8, 'pF', 2, 'B'),
              bar(x0, 340, lcm * sc, 10, 'pL', 2, 'C')
            ]
          };
        }
      },

      'VII.35': {
        defaults: { A2: { x: 145, y: 90 }, B2: { x: 185, y: 150 }, E2: { x: 425, y: 325 } },
        build(f) {
          const x0 = 65, u = 20;
          const gcd = (a, b) => (b ? gcd(b, a % b) : a);
          const a = Math.max(2, Math.min(7, Math.round((f.A2.x - x0) / u)));
          const b = Math.max(2, Math.min(8, Math.round((f.B2.x - x0) / u)));
          const cd = (a * b) / gcd(a, b);
          const mult = Math.max(2, Math.min(4, Math.round((f.E2.x - x0) / Math.max(10, cd * 9))));
          const e = mult * cd;
          const sc = Math.min(14, 410 / Math.max(1, e));
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          const C = { x: x0, y: 230 }, D = { x: x0 + cd * sc, y: 230 };
          return {
            metrics: `A=${a}, B=${b} ⇒ CD = NSN = ${cd} | Každý společný násobek E = ${e} = ${mult}·CD je dělitelný CD!`,
            areaLegend: [{ group: 'A', label: `A=${a}, B=${b}` }, { group: 'C', label: `NSN CD = ${cd}` }, { group: 'B', label: `Násobek E = ${e} = ${mult}·CD` }],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + a * u, y: 90, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B2', label: 'B', x: x0 + b * u, y: 150, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:E', key: 'E2', label: 'E', x: x0 + e * sc, y: 325, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C', ...C, step: 1, dx: -14, dy: 4 }, { id: 'pt:D', key: 'D', ...D, step: 1, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 90 }, b: { x: x0 + a * u, y: 90 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 150 }, b: { x: x0 + b * u, y: 150 }, step: 1 },
              { id: 'seg:CD', a: C, b: D, step: 1 },
              { id: 'seg:E', a: { x: x0, y: 325 }, b: { x: x0 + e * sc, y: 325 }, step: 1 }
            ],
            angles: [],
            polygons: [
              bar(x0, 90, a * u, 8, 'pA', 1, 'A'), bar(x0, 150, b * u, 8, 'pB', 1, 'A'),
              bar(x0, 230, cd * sc, 9, 'pCD', 1, 'C'), bar(x0, 325, e * sc, 9, 'pE', 1, 'B')
            ]
          };
        }
      },

      'VII.36': {
        defaults: { A2: { x: 145, y: 80 }, B2: { x: 185, y: 135 }, C2: { x: 225, y: 190 } },
        build(f) {
          const x0 = 65, u = 20;
          const gcd = (a, b) => (b ? gcd(b, a % b) : a);
          const lcm2 = (a, b) => (a * b) / gcd(a, b);
          const a = Math.max(2, Math.min(8, Math.round((f.A2.x - x0) / u)));
          const b = Math.max(2, Math.min(8, Math.round((f.B2.x - x0) / u)));
          const c = Math.max(2, Math.min(9, Math.round((f.C2.x - x0) / u)));
          const d = lcm2(a, b), e = lcm2(d, c);
          const sc = Math.min(14, 410 / Math.max(1, e));
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `A=${a}, B=${b}, C=${c} ⇒ D = NSN(A,B) = ${d} ⇒ E = NSN(D,C) = NSN(A,B,C) = ${e}`,
            areaLegend: [
              { group: 'A', label: `Daná čísla A=${a}, B=${b}, C=${c}` },
              { group: 'B', label: `D = NSN(A, B) = ${d}` },
              { group: 'C', label: `E = NSN(A, B, C) = ${e}` }
            ],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + a * u, y: 80, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B2', label: 'B', x: x0 + b * u, y: 135, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C2', label: 'C', x: x0 + c * u, y: 190, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D', x: x0 + d * sc, y: 270, step: 2, dx: 12, dy: 4 },
              { id: 'pt:E', key: 'E', x: x0 + e * sc, y: 345, step: 2, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 80 }, b: { x: x0 + a * u, y: 80 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 135 }, b: { x: x0 + b * u, y: 135 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 190 }, b: { x: x0 + c * u, y: 190 }, step: 1 },
              { id: 'seg:D', a: { x: x0, y: 270 }, b: { x: x0 + d * sc, y: 270 }, step: 2 },
              { id: 'seg:E', a: { x: x0, y: 345 }, b: { x: x0 + e * sc, y: 345 }, step: 2 }
            ],
            angles: [],
            polygons: [
              bar(x0, 80, a * u, 8, 'pA', 1, 'A'), bar(x0, 135, b * u, 8, 'pB', 1, 'A'), bar(x0, 190, c * u, 8, 'pC', 1, 'A'),
              bar(x0, 270, d * sc, 9, 'pD', 2, 'B'), bar(x0, 345, e * sc, 10, 'pE', 2, 'C')
            ]
          };
        }
      },

      'VII.37': {
        defaults: { B2: { x: 165, y: 155 }, C2: { x: 185, y: 235 } },
        build(f) {
          const x0 = 65, u = 22;
          const b = Math.max(2, Math.min(6, Math.round((f.B2.x - x0) / u)));
          const c = Math.max(2, Math.min(6, Math.round((f.C2.x - x0) / u)));
          const a = b * c;
          const sc = Math.min(18, 400 / Math.max(1, a));
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `B=${b} dělí A=${a} (${c}-krát) ⇒ A má díl C=${c} = (1/${b})·A`,
            areaLegend: [{ group: 'A', label: `A = B·C = ${a}` }, { group: 'B', label: `Dělitel B = ${b}` }, { group: 'C', label: `Díl C = A/B = ${c} (1/${b} z A)` }],
            points: [
              { id: 'pt:B', key: 'B2', label: 'B', x: x0 + b * u, y: 155, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C2', label: 'C', x: x0 + c * u, y: 235, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:A', key: 'A', x: x0 + a * sc, y: 90, step: 1, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D', x: x0 + u, y: 315, step: 2, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 90 }, b: { x: x0 + a * sc, y: 90 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 155 }, b: { x: x0 + b * u, y: 155 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 235 }, b: { x: x0 + c * u, y: 235 }, step: 1 },
              { id: 'seg:D', a: { x: x0, y: 315 }, b: { x: x0 + u, y: 315 }, step: 2 }
            ],
            angles: [],
            polygons: [
              bar(x0, 90, a * sc, 9, 'pA', 1, 'A'), bar(x0, 155, b * u, 9, 'pB', 1, 'B'),
              bar(x0, 235, c * u, 9, 'pC', 1, 'C'), bar(x0, 315, u, 8, 'pD', 2, 'C')
            ]
          };
        }
      },

      'VII.38': {
        defaults: { B2: { x: 165, y: 155 }, C2: { x: 185, y: 235 } },
        build(f) {
          const x0 = 65, u = 22;
          const b = Math.max(2, Math.min(6, Math.round((f.B2.x - x0) / u)));
          const c = Math.max(2, Math.min(6, Math.round((f.C2.x - x0) / u)));
          const a = b * c;
          const sc = Math.min(18, 400 / Math.max(1, a));
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `A=${a} má díl B=${b} = (1/${c})·A ⇒ jmenovatel C=${c} dělí A (${b}-krát)!`,
            areaLegend: [{ group: 'A', label: `A = ${a}` }, { group: 'B', label: `Díl B = (1/${c})·A = ${b}` }, { group: 'C', label: `Dělitel C = ${c}` }],
            points: [
              { id: 'pt:B', key: 'B2', label: 'B', x: x0 + b * u, y: 155, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C2', label: 'C', x: x0 + c * u, y: 235, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:A', key: 'A', x: x0 + a * sc, y: 90, step: 1, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D', x: x0 + u, y: 315, step: 2, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 90 }, b: { x: x0 + a * sc, y: 90 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 155 }, b: { x: x0 + b * u, y: 155 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 235 }, b: { x: x0 + c * u, y: 235 }, step: 1 },
              { id: 'seg:D', a: { x: x0, y: 315 }, b: { x: x0 + u, y: 315 }, step: 2 }
            ],
            angles: [],
            polygons: [
              bar(x0, 90, a * sc, 9, 'pA', 1, 'A'), bar(x0, 155, b * u, 9, 'pB', 1, 'B'),
              bar(x0, 235, c * u, 9, 'pC', 1, 'C'), bar(x0, 315, u, 8, 'pD', 2, 'C')
            ]
          };
        }
      },

      'VII.39': {
        defaults: { D2: { x: 125, y: 85 }, E2: { x: 165, y: 140 }, F2: { x: 205, y: 195 } },
        build(f) {
          const x0 = 65, u = 22;
          const gcd = (a, b) => (b ? gcd(b, a % b) : a);
          const lcm2 = (a, b) => (a * b) / gcd(a, b);
          const d = Math.max(2, Math.min(7, Math.round((f.D2.x - x0) / u)));
          const e = Math.max(2, Math.min(7, Math.round((f.E2.x - x0) / u)));
          const fv = Math.max(2, Math.min(8, Math.round((f.F2.x - x0) / u)));
          const g = lcm2(lcm2(d, e), fv);
          const sc = Math.min(14, 410 / Math.max(1, g));
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `Dané díly 1/${d}, 1/${e}, 1/${fv} ⇒ nejmenší číslo G = NSN(${d},${e},${fv}) = ${g} (díly: ${g/d}, ${g/e}, ${g/fv})`,
            areaLegend: [
              { group: 'A', label: `Jmenovatelé D=${d}, E=${e}, F=${fv}` },
              { group: 'C', label: `Nejmenší číslo G = NSN(D, E, F) = ${g}` }
            ],
            points: [
              { id: 'pt:D', key: 'D2', label: 'D', x: x0 + d * u, y: 85, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:E', key: 'E2', label: 'E', x: x0 + e * u, y: 140, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:F', key: 'F2', label: 'F', x: x0 + fv * u, y: 195, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:G', key: 'G', x: x0 + g * sc, y: 295, step: 2, dx: 12, dy: 4 },
              { id: 'pt:H', key: 'H', x: x0 + Math.max(2, g - 2) * sc, y: 365, step: 3, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:D', a: { x: x0, y: 85 }, b: { x: x0 + d * u, y: 85 }, step: 1 },
              { id: 'seg:E', a: { x: x0, y: 140 }, b: { x: x0 + e * u, y: 140 }, step: 1 },
              { id: 'seg:F', a: { x: x0, y: 195 }, b: { x: x0 + fv * u, y: 195 }, step: 1 },
              { id: 'seg:G', a: { x: x0, y: 295 }, b: { x: x0 + g * sc, y: 295 }, step: 2 },
              { id: 'seg:H', a: { x: x0, y: 365 }, b: { x: x0 + Math.max(2, g - 2) * sc, y: 365 }, step: 3, cls: 'hypothetical' }
            ],
            angles: [],
            polygons: [
              bar(x0, 85, d * u, 8, 'pD', 1, 'A'), bar(x0, 140, e * u, 8, 'pE', 1, 'A'), bar(x0, 195, fv * u, 8, 'pF', 1, 'A'),
              bar(x0, 295, g * sc, 10, 'pG', 2, 'C')
            ]
          };
        }
      },
'VIII.1': {
        defaults: { A2: { x: 145, y: 95 }, D2: { x: 205, y: 155 } },
        build(f) {
          const x0 = 65, u = 26;
          const gcd = (a, b) => (b ? gcd(b, a % b) : a);
          const p = Math.max(2, Math.min(4, Math.round((f.A2.x - x0) / u)));
          const q = Math.max(2, Math.min(5, Math.round((f.D2.x - x0) / u)));
          const g = gcd(p, q);
          const a = p * p * p, b = p * p * q, c = p * q * q, d = q * q * q;
          const sc = Math.min(12, 410 / Math.max(1, a, d));
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `Poměr ${p}:${q} (NSD=${g}) ⇒ A=${a}, B=${b}, C=${c}, D=${d} | NSD(A, D) = ${gcd(a, d)} ${g === 1 ? '⇒ nejmenší posloupnost!' : '(lze zkrátit)'}`,
            areaLegend: [{ group: 'A', label: `Krajní členy A=${a}, D=${d}` }, { group: 'B', label: `Prostřední členy B=${b}, C=${c}` }],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + a * sc, y: 95, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D2', label: 'D', x: x0 + d * sc, y: 275, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B', x: x0 + b * sc, y: 155, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C', x: x0 + c * sc, y: 215, step: 1, dx: 12, dy: 4 },
              { id: 'pt:E', key: 'E', x: x0 + Math.max(10, a * sc * 0.6), y: 345, step: 2, dx: 12, dy: 4 },
              { id: 'pt:H', key: 'H', x: x0 + Math.max(10, d * sc * 0.6), y: 385, step: 2, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 95 }, b: { x: x0 + a * sc, y: 95 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 155 }, b: { x: x0 + b * sc, y: 155 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 215 }, b: { x: x0 + c * sc, y: 215 }, step: 1 },
              { id: 'seg:D', a: { x: x0, y: 275 }, b: { x: x0 + d * sc, y: 275 }, step: 1 },
              { id: 'seg:E', a: { x: x0, y: 345 }, b: { x: x0 + Math.max(10, a * sc * 0.6), y: 345 }, step: 2, cls: 'hypothetical' },
              { id: 'seg:H', a: { x: x0, y: 385 }, b: { x: x0 + Math.max(10, d * sc * 0.6), y: 385 }, step: 2, cls: 'hypothetical' }
            ],
            angles: [],
            polygons: [
              bar(x0, 95, a * sc, 9, 'pA', 1, 'A'), bar(x0, 155, b * sc, 9, 'pB', 1, 'B'),
              bar(x0, 215, c * sc, 9, 'pC', 1, 'B'), bar(x0, 275, d * sc, 9, 'pD', 1, 'A')
            ]
          };
        }
      },

      'VIII.2': {
        defaults: { A2: { x: 125, y: 75 }, B2: { x: 155, y: 115 } },
        build(f) {
          const x0 = 65, u = 30;
          const gcd = (a, b) => (b ? gcd(b, a % b) : a);
          let a = Math.max(2, Math.min(4, Math.round((f.A2.x - x0) / u)));
          let b = Math.max(2, Math.min(5, Math.round((f.B2.x - x0) / u)));
          const g = gcd(a, b); a = Math.max(1, a / g); b = Math.max(1, b / g);
          const c = a * a, d = a * b, e = b * b;
          const fv = a * c, gv = a * d, h = a * e, k = b * e;
          const sc = Math.min(10, 410 / Math.max(1, fv, k));
          const bar = (x, y, w, h0, id, step, grp) => ({ id, pts: [{ x, y: y - h0 }, { x: x + w, y: y - h0 }, { x: x + w, y: y + h0 }, { x, y: y + h0 }], step, areaGroup: grp });
          return {
            metrics: `Poměr A:B = ${a}:${b} ⇒ čtverce C=${c}, D=${d}, E=${e} ⇒ krychle F=${fv}, G=${gv}, H=${h}, K=${k}`,
            areaLegend: [
              { group: 'A', label: `Základ A=${a}, B=${b}` },
              { group: 'B', label: `3 členy: ${c}, ${d}, ${e} (krajní čtverce)` },
              { group: 'C', label: `4 členy: ${fv}, ${gv}, ${h}, ${k} (krajní krychle)` }
            ],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + a * u, y: 75, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B2', label: 'B', x: x0 + b * u, y: 115, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C', x: x0 + c * sc, y: 165, step: 2, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D', x: x0 + d * sc, y: 200, step: 2, dx: 12, dy: 4 },
              { id: 'pt:E', key: 'E', x: x0 + e * sc, y: 235, step: 2, dx: 12, dy: 4 },
              { id: 'pt:F', key: 'F', x: x0 + fv * sc, y: 280, step: 2, dx: 12, dy: 4 },
              { id: 'pt:G', key: 'G', x: x0 + gv * sc, y: 315, step: 2, dx: 12, dy: 4 },
              { id: 'pt:H', key: 'H', x: x0 + h * sc, y: 350, step: 2, dx: 12, dy: 4 },
              { id: 'pt:K', key: 'K', x: x0 + k * sc, y: 385, step: 2, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 75 }, b: { x: x0 + a * u, y: 75 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 115 }, b: { x: x0 + b * u, y: 115 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 165 }, b: { x: x0 + c * sc, y: 165 }, step: 2 },
              { id: 'seg:D', a: { x: x0, y: 200 }, b: { x: x0 + d * sc, y: 200 }, step: 2 },
              { id: 'seg:E', a: { x: x0, y: 235 }, b: { x: x0 + e * sc, y: 235 }, step: 2 },
              { id: 'seg:F', a: { x: x0, y: 280 }, b: { x: x0 + fv * sc, y: 280 }, step: 2 },
              { id: 'seg:G', a: { x: x0, y: 315 }, b: { x: x0 + gv * sc, y: 315 }, step: 2 },
              { id: 'seg:H', a: { x: x0, y: 350 }, b: { x: x0 + h * sc, y: 350 }, step: 2 },
              { id: 'seg:K', a: { x: x0, y: 385 }, b: { x: x0 + k * sc, y: 385 }, step: 2 }
            ],
            angles: [],
            polygons: [
              bar(x0, 75, a * u, 6, 'pA', 1, 'A'), bar(x0, 115, b * u, 6, 'pB', 1, 'A'),
              bar(x0, 165, c * sc, 6, 'pC', 2, 'B'), bar(x0, 200, d * sc, 6, 'pD', 2, 'B'), bar(x0, 235, e * sc, 6, 'pE', 2, 'B'),
              bar(x0, 280, fv * sc, 7, 'pF', 2, 'C'), bar(x0, 315, gv * sc, 7, 'pG', 2, 'C'), bar(x0, 350, h * sc, 7, 'pH', 2, 'C'), bar(x0, 385, k * sc, 7, 'pK', 2, 'C')
            ]
          };
        }
      },

      'VIII.3': {
        defaults: { E2: { x: 125, y: 85 }, F2: { x: 155, y: 125 } },
        build(f) {
          const x0 = 65, u = 30;
          const gcd = (a, b) => (b ? gcd(b, a % b) : a);
          let e = Math.max(2, Math.min(4, Math.round((f.E2.x - x0) / u)));
          let fv = Math.max(2, Math.min(5, Math.round((f.F2.x - x0) / u)));
          const g = gcd(e, fv); e = Math.max(1, e / g); fv = Math.max(1, fv / g);
          const a = e * e * e, b = e * e * fv, c = e * fv * fv, d = fv * fv * fv;
          const sc = Math.min(11, 410 / Math.max(1, a, d));
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `Nejmenší řada A=${a}, B=${b}, C=${c}, D=${d} (= E³..F³ pro E=${e}, F=${fv}) ⇒ NSD(A, D) = ${gcd(a, d)} = 1!`,
            areaLegend: [{ group: 'A', label: `Krajní členy A=L=${a}, D=O=${d}` }, { group: 'B', label: `Nejmenší poměr E=${e}, F=${fv}` }],
            points: [
              { id: 'pt:E', key: 'E2', label: 'E', x: x0 + e * u, y: 85, draggable: true, step: 2, dx: 12, dy: 4 },
              { id: 'pt:F', key: 'F2', label: 'F', x: x0 + fv * u, y: 125, draggable: true, step: 2, dx: 12, dy: 4 },
              { id: 'pt:A', key: 'A', x: x0 + a * sc, y: 185, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B', x: x0 + b * sc, y: 235, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C', x: x0 + c * sc, y: 285, step: 1, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D', x: x0 + d * sc, y: 335, step: 1, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:E', a: { x: x0, y: 85 }, b: { x: x0 + e * u, y: 85 }, step: 2 },
              { id: 'seg:F', a: { x: x0, y: 125 }, b: { x: x0 + fv * u, y: 125 }, step: 2 },
              { id: 'seg:A', a: { x: x0, y: 185 }, b: { x: x0 + a * sc, y: 185 }, step: 1 },
              { id: 'seg:L', a: { x: x0, y: 185 }, b: { x: x0 + a * sc, y: 185 }, step: 2 },
              { id: 'seg:B', a: { x: x0, y: 235 }, b: { x: x0 + b * sc, y: 235 }, step: 1 },
              { id: 'seg:M', a: { x: x0, y: 235 }, b: { x: x0 + b * sc, y: 235 }, step: 2 },
              { id: 'seg:C', a: { x: x0, y: 285 }, b: { x: x0 + c * sc, y: 285 }, step: 1 },
              { id: 'seg:N', a: { x: x0, y: 285 }, b: { x: x0 + c * sc, y: 285 }, step: 2 },
              { id: 'seg:D', a: { x: x0, y: 335 }, b: { x: x0 + d * sc, y: 335 }, step: 1 },
              { id: 'seg:O', a: { x: x0, y: 335 }, b: { x: x0 + d * sc, y: 335 }, step: 2 }
            ],
            angles: [],
            polygons: [
              bar(x0, 85, e * u, 7, 'pE', 2, 'B'), bar(x0, 125, fv * u, 7, 'pF', 2, 'B'),
              bar(x0, 185, a * sc, 9, 'pA', 1, 'A'), bar(x0, 235, b * sc, 8, 'pB', 1, 'B'),
              bar(x0, 285, c * sc, 8, 'pC', 1, 'B'), bar(x0, 335, d * sc, 9, 'pD', 1, 'A')
            ]
          };
        }
      },

      'VIII.4': {
        defaults: { B2: { x: 145, y: 80 }, C2: { x: 165, y: 120 }, E2: { x: 185, y: 160 } },
        build(f) {
          const x0 = 65, u = 26;
          const gcd = (a, b) => (b ? gcd(b, a % b) : a);
          const lcm2 = (a, b) => (a * b) / gcd(a, b);
          const a = 2, b = Math.max(2, Math.min(5, Math.round((f.B2.x - x0) / u)));
          const c = Math.max(2, Math.min(5, Math.round((f.C2.x - x0) / u))), d = 3;
          const e = Math.max(2, Math.min(5, Math.round((f.E2.x - x0) / u))), fv = 4;
          const g = lcm2(b, c), h = a * (g / b), k = d * (g / c);
          const p = lcm2(k, e), mult = p / k;
          const n = h * mult, o = g * mult, q = fv * (p / e);
          const sc = Math.min(12, 410 / Math.max(1, n, o, p, q));
          const bar = (x, y, w, h0, id, step, grp) => ({ id, pts: [{ x, y: y - h0 }, { x: x + w, y: y - h0 }, { x: x + w, y: y + h0 }, { x, y: y + h0 }], step, areaGroup: grp });
          return {
            metrics: `Poměry ${a}:${b}, ${c}:${d}, ${e}:${fv} ⇒ nejmenší řada N=${n}, O=${o}, P=${p}, Q=${q}`,
            areaLegend: [{ group: 'A', label: 'Dané poměry A:B, C:D, E:F' }, { group: 'C', label: `Nejmenší řada N=${n}, O=${o}, P=${p}, Q=${q}` }],
            points: [
              { id: 'pt:B', key: 'B2', label: 'B', x: x0 + b * u, y: 80, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C2', label: 'C', x: x0 + c * u, y: 120, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:E', key: 'E2', label: 'E', x: x0 + e * u, y: 160, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:N', key: 'N', x: x0 + n * sc, y: 235, step: 2, dx: 12, dy: 4 },
              { id: 'pt:O', key: 'O', x: x0 + o * sc, y: 280, step: 2, dx: 12, dy: 4 },
              { id: 'pt:P', key: 'P', x: x0 + p * sc, y: 325, step: 2, dx: 12, dy: 4 },
              { id: 'pt:Q', key: 'Q', x: x0 + q * sc, y: 370, step: 2, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 65 }, b: { x: x0 + a * u, y: 65 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 80 }, b: { x: x0 + b * u, y: 80 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 120 }, b: { x: x0 + c * u, y: 120 }, step: 1 },
              { id: 'seg:D', a: { x: x0, y: 135 }, b: { x: x0 + d * u, y: 135 }, step: 1 },
              { id: 'seg:E', a: { x: x0, y: 160 }, b: { x: x0 + e * u, y: 160 }, step: 1 },
              { id: 'seg:F', a: { x: x0, y: 175 }, b: { x: x0 + fv * u, y: 175 }, step: 1 },
              { id: 'seg:G', a: { x: x0, y: 280 }, b: { x: x0 + g * sc, y: 280 }, step: 2 },
              { id: 'seg:H', a: { x: x0, y: 235 }, b: { x: x0 + h * sc, y: 235 }, step: 2 },
              { id: 'seg:K', a: { x: x0, y: 325 }, b: { x: x0 + k * sc, y: 325 }, step: 2 },
              { id: 'seg:N', a: { x: x0, y: 235 }, b: { x: x0 + n * sc, y: 235 }, step: 2 },
              { id: 'seg:O', a: { x: x0, y: 280 }, b: { x: x0 + o * sc, y: 280 }, step: 2 },
              { id: 'seg:P', a: { x: x0, y: 325 }, b: { x: x0 + p * sc, y: 325 }, step: 2 },
              { id: 'seg:Q', a: { x: x0, y: 370 }, b: { x: x0 + q * sc, y: 370 }, step: 2 }
            ],
            angles: [],
            polygons: [
              bar(x0, 235, n * sc, 8, 'pN', 2, 'C'), bar(x0, 280, o * sc, 8, 'pO', 2, 'C'),
              bar(x0, 325, p * sc, 8, 'pP', 2, 'C'), bar(x0, 370, q * sc, 8, 'pQ', 2, 'C')
            ]
          };
        }
      },

      'VIII.5': {
        defaults: { C2: { x: 145, y: 80 }, D2: { x: 185, y: 120 }, E2: { x: 165, y: 165 }, F2: { x: 205, y: 205 } },
        build(f) {
          const x0 = 65, u = 24;
          const c = Math.max(2, Math.min(6, Math.round((f.C2.x - x0) / u)));
          const d = Math.max(2, Math.min(6, Math.round((f.D2.x - x0) / u)));
          const e = Math.max(2, Math.min(6, Math.round((f.E2.x - x0) / u)));
          const fv = Math.max(2, Math.min(6, Math.round((f.F2.x - x0) / u)));
          const a = c * d, b = e * fv, g = d * e;
          const sc = Math.min(11, 410 / Math.max(1, a, b, g));
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `A = ${c}·${d} = ${a}, B = ${e}·${fv} = ${b}, prostředník G = ${d}·${e} = ${g} | A:B = (${c}:${e})·(${d}:${fv}) = ${(a/b).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: `Rovinné A = C·D = ${a}` }, { group: 'C', label: `Prostředník G = D·E = ${g}` }, { group: 'B', label: `Rovinné B = E·F = ${b}` }],
            points: [
              { id: 'pt:C', key: 'C2', label: 'C', x: x0 + c * u, y: 80, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D2', label: 'D', x: x0 + d * u, y: 120, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:E', key: 'E2', label: 'E', x: x0 + e * u, y: 165, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:F', key: 'F2', label: 'F', x: x0 + fv * u, y: 205, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:A', key: 'A', x: x0 + a * sc, y: 270, step: 1, dx: 12, dy: 4 },
              { id: 'pt:G', key: 'G', x: x0 + g * sc, y: 318, step: 2, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B', x: x0 + b * sc, y: 366, step: 1, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:C', a: { x: x0, y: 80 }, b: { x: x0 + c * u, y: 80 }, step: 1 },
              { id: 'seg:D', a: { x: x0, y: 120 }, b: { x: x0 + d * u, y: 120 }, step: 1 },
              { id: 'seg:E', a: { x: x0, y: 165 }, b: { x: x0 + e * u, y: 165 }, step: 1 },
              { id: 'seg:F', a: { x: x0, y: 205 }, b: { x: x0 + fv * u, y: 205 }, step: 1 },
              { id: 'seg:A', a: { x: x0, y: 270 }, b: { x: x0 + a * sc, y: 270 }, step: 1 },
              { id: 'seg:K', a: { x: x0, y: 270 }, b: { x: x0 + a * sc, y: 270 }, step: 2 },
              { id: 'seg:G', a: { x: x0, y: 318 }, b: { x: x0 + g * sc, y: 318 }, step: 2 },
              { id: 'seg:L', a: { x: x0, y: 318 }, b: { x: x0 + g * sc, y: 318 }, step: 2 },
              { id: 'seg:B', a: { x: x0, y: 366 }, b: { x: x0 + b * sc, y: 366 }, step: 1 },
              { id: 'seg:M', a: { x: x0, y: 366 }, b: { x: x0 + b * sc, y: 366 }, step: 2 }
            ],
            angles: [],
            polygons: [
              bar(x0, 270, a * sc, 9, 'pA', 1, 'A'), bar(x0, 318, g * sc, 9, 'pG', 2, 'C'), bar(x0, 366, b * sc, 9, 'pB', 1, 'B')
            ]
          };
        }
      },

      'VIII.6': {
        defaults: { A2: { x: 155, y: 90 }, B2: { x: 185, y: 145 } },
        build(f) {
          const x0 = 65, u = 26;
          const p = Math.max(2, Math.min(3, Math.round((f.A2.x - x0) / u)));
          const q = p === 2 ? 3 : 4;
          const a = p ** 4, b = p ** 3 * q, c = p ** 2 * q ** 2, d = p * q ** 3, e = q ** 4;
          const sc = Math.min(6, 410 / e);
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `Poměr ${p}:${q} (${p} ∤ ${q}) ⇒ A=${a}, B=${b}, C=${c}, D=${d}, E=${e} — žádný člen nedělí žádný jiný!`,
            areaLegend: [{ group: 'A', label: `Posloupnost A..E (poměr ${p}:${q})` }, { group: 'C', label: `Zkrácená trojice F=${p*p}, G=${p*q}, H=${q*q}` }],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + a * sc, y: 90, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B2', label: 'B', x: x0 + b * sc, y: 145, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C', x: x0 + c * sc, y: 200, step: 1, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D', x: x0 + d * sc, y: 255, step: 1, dx: 12, dy: 4 },
              { id: 'pt:E', key: 'E', x: x0 + e * sc, y: 310, step: 1, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 90 }, b: { x: x0 + a * sc, y: 90 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 145 }, b: { x: x0 + b * sc, y: 145 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 200 }, b: { x: x0 + c * sc, y: 200 }, step: 1 },
              { id: 'seg:D', a: { x: x0, y: 255 }, b: { x: x0 + d * sc, y: 255 }, step: 1 },
              { id: 'seg:E', a: { x: x0, y: 310 }, b: { x: x0 + e * sc, y: 310 }, step: 1 },
              { id: 'seg:F', a: { x: x0, y: 365 }, b: { x: x0 + p * p * 12, y: 365 }, step: 2 },
              { id: 'seg:G', a: { x: x0 + 140, y: 365 }, b: { x: x0 + 140 + p * q * 12, y: 365 }, step: 2 },
              { id: 'seg:H', a: { x: x0 + 300, y: 365 }, b: { x: x0 + 300 + q * q * 12, y: 365 }, step: 2 }
            ],
            angles: [],
            polygons: [
              bar(x0, 90, a * sc, 8, 'pA', 1, 'A'), bar(x0, 145, b * sc, 8, 'pB', 1, 'A'),
              bar(x0, 200, c * sc, 8, 'pC', 1, 'A'), bar(x0, 255, d * sc, 8, 'pD', 1, 'A'), bar(x0, 310, e * sc, 8, 'pE', 1, 'A')
            ]
          };
        }
      },

      'VIII.7': {
        defaults: { A2: { x: 125, y: 100 }, B2: { x: 185, y: 170 } },
        build(f) {
          const x0 = 65, u = 22;
          const a = Math.max(2, Math.min(4, Math.round((f.A2.x - x0) / u)));
          const q = Math.max(2, Math.min(3, Math.round((f.B2.x - x0) / (a * u))));
          const b = a * q, c = b * q, d = c * q;
          const sc = Math.min(10, 410 / d);
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `A=${a}, B=${b}, C=${c}, D=${d} (kvocient q=${q}) | A ∣ D (${d}=${q**3}·${a}) ⇒ nutně A ∣ B (${b}=${q}·${a})!`,
            areaLegend: [{ group: 'A', label: `A=${a} dělí D=${d}` }, { group: 'C', label: `Tedy A=${a} dělí B=${b}` }],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + a * sc, y: 100, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B2', label: 'B', x: x0 + b * sc, y: 170, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C', x: x0 + c * sc, y: 240, step: 1, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D', x: x0 + d * sc, y: 310, step: 1, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 100 }, b: { x: x0 + a * sc, y: 100 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 170 }, b: { x: x0 + b * sc, y: 170 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 240 }, b: { x: x0 + c * sc, y: 240 }, step: 1 },
              { id: 'seg:D', a: { x: x0, y: 310 }, b: { x: x0 + d * sc, y: 310 }, step: 1 }
            ],
            angles: [],
            polygons: [
              bar(x0, 100, a * sc, 9, 'pA', 1, 'A'), bar(x0, 170, b * sc, 9, 'pB', 1, 'C'),
              bar(x0, 240, c * sc, 9, 'pC', 1, 'B'), bar(x0, 310, d * sc, 9, 'pD', 1, 'A')
            ]
          };
        }
      },

      'VIII.8': {
        defaults: { E2: { x: 225, y: 265 } },
        build(f) {
          const x0 = 65;
          const g = 8, h = 12, k = 18, l = 27;
          const mult = Math.max(2, Math.min(4, Math.round((f.E2.x - x0) / 55)));
          const a = g, c = h, d = k, b = l;
          const e = mult * g, m = mult * h, n = mult * k, fv = mult * l;
          const sc = Math.min(8, 410 / fv);
          const bar = (x, y, w, h0, id, step, grp) => ({ id, pts: [{ x, y: y - h0 }, { x: x + w, y: y - h0 }, { x: x + w, y: y + h0 }, { x, y: y + h0 }], step, areaGroup: grp });
          return {
            metrics: `A=${a}, C=${c}, D=${d}, B=${b} (poměr 2:3) ⇒ pro násobek ${mult}×: E=${e}, M=${m}, N=${n}, F=${fv}`,
            areaLegend: [{ group: 'A', label: `Původní řada A, C, D, B (2:3)` }, { group: 'B', label: `Přenesená řada E, M, N, F (${mult}×)` }],
            points: [
              { id: 'pt:E', key: 'E2', label: 'E', x: x0 + e * sc, y: 245, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:A', key: 'A', x: x0 + a * sc, y: 80, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C', x: x0 + c * sc, y: 118, step: 1, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D', x: x0 + d * sc, y: 156, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B', x: x0 + b * sc, y: 194, step: 1, dx: 12, dy: 4 },
              { id: 'pt:M', key: 'M', x: x0 + m * sc, y: 285, step: 3, dx: 12, dy: 4 },
              { id: 'pt:N', key: 'N', x: x0 + n * sc, y: 325, step: 3, dx: 12, dy: 4 },
              { id: 'pt:F', key: 'F', x: x0 + fv * sc, y: 365, step: 1, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 80 }, b: { x: x0 + a * sc, y: 80 }, step: 1 },
              { id: 'seg:G', a: { x: x0, y: 80 }, b: { x: x0 + g * sc, y: 80 }, step: 2 },
              { id: 'seg:C', a: { x: x0, y: 118 }, b: { x: x0 + c * sc, y: 118 }, step: 1 },
              { id: 'seg:H', a: { x: x0, y: 118 }, b: { x: x0 + h * sc, y: 118 }, step: 2 },
              { id: 'seg:D', a: { x: x0, y: 156 }, b: { x: x0 + d * sc, y: 156 }, step: 1 },
              { id: 'seg:K', a: { x: x0, y: 156 }, b: { x: x0 + k * sc, y: 156 }, step: 2 },
              { id: 'seg:B', a: { x: x0, y: 194 }, b: { x: x0 + b * sc, y: 194 }, step: 1 },
              { id: 'seg:L', a: { x: x0, y: 194 }, b: { x: x0 + l * sc, y: 194 }, step: 2 },
              { id: 'seg:E', a: { x: x0, y: 245 }, b: { x: x0 + e * sc, y: 245 }, step: 1 },
              { id: 'seg:M', a: { x: x0, y: 285 }, b: { x: x0 + m * sc, y: 285 }, step: 3 },
              { id: 'seg:N', a: { x: x0, y: 325 }, b: { x: x0 + n * sc, y: 325 }, step: 3 },
              { id: 'seg:F', a: { x: x0, y: 365 }, b: { x: x0 + fv * sc, y: 365 }, step: 1 }
            ],
            angles: [],
            polygons: [
              bar(x0, 80, a * sc, 7, 'pA', 1, 'A'), bar(x0, 118, c * sc, 7, 'pC', 1, 'A'), bar(x0, 156, d * sc, 7, 'pD', 1, 'A'), bar(x0, 194, b * sc, 7, 'pB', 1, 'A'),
              bar(x0, 245, e * sc, 7, 'pE', 1, 'B'), bar(x0, 285, m * sc, 7, 'pM', 3, 'B'), bar(x0, 325, n * sc, 7, 'pN', 3, 'B'), bar(x0, 365, fv * sc, 7, 'pF', 1, 'B')
            ]
          };
        }
      },

      'VIII.9': {
        defaults: { E2: { x: 125, y: 235 }, F2: { x: 155, y: 315 } },
        build(f) {
          const x0 = 65, u = 28;
          const gcd = (a, b) => (b ? gcd(b, a % b) : a);
          let e = Math.max(2, Math.min(4, Math.round((f.E2.x - x0) / u)));
          let fv = Math.max(2, Math.min(5, Math.round((f.F2.x - x0) / u)));
          const gg = gcd(e, fv); e = Math.max(1, e / gg); fv = Math.max(1, fv / gg);
          const a = e ** 3, c = e * e * fv, d = e * fv * fv, b = fv ** 3;
          const g = e * e, k = fv * fv;
          const sc = Math.min(10, 410 / Math.max(1, a, b));
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `Nesoudělné A=${a}, B=${b} (s C=${c}, D=${d}) ⇒ 1, E=${e}, G=${g}, A=${a} a 1, F=${fv}, K=${k}, B=${b}`,
            areaLegend: [{ group: 'A', label: `Řada 1, ${e}, ${g}, A=${a}` }, { group: 'B', label: `Řada 1, ${fv}, ${k}, B=${b}` }],
            points: [
              { id: 'pt:E', key: 'E2', label: 'E', x: x0 + e * u, y: 235, draggable: true, step: 2, dx: 12, dy: 4 },
              { id: 'pt:F', key: 'F2', label: 'F', x: x0 + fv * u, y: 315, draggable: true, step: 2, dx: 12, dy: 4 },
              { id: 'pt:A', key: 'A', x: x0 + a * sc, y: 80, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C', x: x0 + c * sc, y: 118, step: 1, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D', x: x0 + d * sc, y: 156, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B', x: x0 + b * sc, y: 194, step: 1, dx: 12, dy: 4 },
              { id: 'pt:G', key: 'G', x: x0 + g * sc, y: 275, step: 2, dx: 12, dy: 4 },
              { id: 'pt:K', key: 'K', x: x0 + k * sc, y: 355, step: 2, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 80 }, b: { x: x0 + a * sc, y: 80 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 118 }, b: { x: x0 + c * sc, y: 118 }, step: 1 },
              { id: 'seg:D', a: { x: x0, y: 156 }, b: { x: x0 + d * sc, y: 156 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 194 }, b: { x: x0 + b * sc, y: 194 }, step: 1 },
              { id: 'seg:E', a: { x: x0, y: 235 }, b: { x: x0 + e * u, y: 235 }, step: 2 },
              { id: 'seg:G', a: { x: x0, y: 275 }, b: { x: x0 + g * sc, y: 275 }, step: 2 },
              { id: 'seg:F', a: { x: x0, y: 315 }, b: { x: x0 + fv * u, y: 315 }, step: 2 },
              { id: 'seg:K', a: { x: x0, y: 355 }, b: { x: x0 + k * sc, y: 355 }, step: 2 }
            ],
            angles: [],
            polygons: [
              bar(x0, 80, a * sc, 7, 'pA', 1, 'A'), bar(x0, 194, b * sc, 7, 'pB', 1, 'B'),
              bar(x0, 235, e * u, 7, 'pE', 2, 'A'), bar(x0, 275, g * sc, 7, 'pG', 2, 'A'),
              bar(x0, 315, fv * u, 7, 'pF', 2, 'B'), bar(x0, 355, k * sc, 7, 'pK', 2, 'B')
            ]
          };
        }
      },

      'VIII.10': {
        defaults: { D2: { x: 125, y: 80 }, F2: { x: 155, y: 165 } },
        build(f) {
          const x0 = 65, u = 28;
          const d = Math.max(2, Math.min(4, Math.round((f.D2.x - x0) / u)));
          const fv = Math.max(2, Math.min(5, Math.round((f.F2.x - x0) / u)));
          const e = d * d, a = d ** 3, g = fv * fv, b = fv ** 3;
          const h = d * fv, k = d * h, l = fv * h;
          const sc = Math.min(10, 410 / Math.max(1, a, b));
          const bar = (x, y, w, h0, id, step, grp) => ({ id, pts: [{ x, y: y - h0 }, { x: x + w, y: y - h0 }, { x: x + w, y: y + h0 }, { x, y: y + h0 }], step, areaGroup: grp });
          return {
            metrics: `1,${d},${e},A=${a} a 1,${fv},${g},B=${b} ⇒ mezi A, B padnou K=${k} (=D²F) a L=${l} (=DF²)!`,
            areaLegend: [{ group: 'A', label: `1, D=${d}, E=${e}, A=${a}` }, { group: 'B', label: `1, F=${fv}, G=${g}, B=${b}` }, { group: 'C', label: `Vložené K=${k}, L=${l}` }],
            points: [
              { id: 'pt:D', key: 'D2', label: 'D', x: x0 + d * u, y: 80, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:F', key: 'F2', label: 'F', x: x0 + fv * u, y: 165, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:E', key: 'E', x: x0 + e * sc, y: 118, step: 1, dx: 12, dy: 4 },
              { id: 'pt:G', key: 'G', x: x0 + g * sc, y: 203, step: 1, dx: 12, dy: 4 },
              { id: 'pt:A', key: 'A', x: x0 + a * sc, y: 255, step: 1, dx: 12, dy: 4 },
              { id: 'pt:K', key: 'K', x: x0 + k * sc, y: 295, step: 2, dx: 12, dy: 4 },
              { id: 'pt:L', key: 'L', x: x0 + l * sc, y: 335, step: 2, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B', x: x0 + b * sc, y: 375, step: 1, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:D', a: { x: x0, y: 80 }, b: { x: x0 + d * u, y: 80 }, step: 1 },
              { id: 'seg:E', a: { x: x0, y: 118 }, b: { x: x0 + e * sc, y: 118 }, step: 1 },
              { id: 'seg:F', a: { x: x0, y: 165 }, b: { x: x0 + fv * u, y: 165 }, step: 1 },
              { id: 'seg:G', a: { x: x0, y: 203 }, b: { x: x0 + g * sc, y: 203 }, step: 1 },
              { id: 'seg:H', a: { x: x0, y: 230 }, b: { x: x0 + h * sc, y: 230 }, step: 2, cls: 'construction' },
              { id: 'seg:A', a: { x: x0, y: 255 }, b: { x: x0 + a * sc, y: 255 }, step: 1 },
              { id: 'seg:K', a: { x: x0, y: 295 }, b: { x: x0 + k * sc, y: 295 }, step: 2 },
              { id: 'seg:L', a: { x: x0, y: 335 }, b: { x: x0 + l * sc, y: 335 }, step: 2 },
              { id: 'seg:B', a: { x: x0, y: 375 }, b: { x: x0 + b * sc, y: 375 }, step: 1 }
            ],
            angles: [],
            polygons: [
              bar(x0, 255, a * sc, 7, 'pA', 1, 'A'), bar(x0, 295, k * sc, 8, 'pK', 2, 'C'),
              bar(x0, 335, l * sc, 8, 'pL', 2, 'C'), bar(x0, 375, b * sc, 7, 'pB', 1, 'B')
            ]
          };
        }
      },

      'VIII.11': {
        defaults: { C2: { x: 145, y: 90 }, D2: { x: 195, y: 145 } },
        build(f) {
          const x0 = 65, u = 26;
          const c = Math.max(2, Math.min(7, Math.round((f.C2.x - x0) / u)));
          const d = Math.max(2, Math.min(7, Math.round((f.D2.x - x0) / u)));
          const a = c * c, e = c * d, b = d * d;
          const sc = Math.min(10, 410 / Math.max(1, a, b));
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `Strany C=${c}, D=${d} ⇒ čtverce A=${a}, B=${b} | střední úměrná E = C·D = ${e} | A:B = (${c}:${d})² = ${(a/b).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: `Čtverec A = C² = ${a}` }, { group: 'C', label: `Střední úměrná E = C·D = ${e}` }, { group: 'B', label: `Čtverec B = D² = ${b}` }],
            points: [
              { id: 'pt:C', key: 'C2', label: 'C', x: x0 + c * u, y: 90, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D2', label: 'D', x: x0 + d * u, y: 145, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:A', key: 'A', x: x0 + a * sc, y: 225, step: 1, dx: 12, dy: 4 },
              { id: 'pt:E', key: 'E', x: x0 + e * sc, y: 290, step: 2, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B', x: x0 + b * sc, y: 355, step: 1, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:C', a: { x: x0, y: 90 }, b: { x: x0 + c * u, y: 90 }, step: 1 },
              { id: 'seg:D', a: { x: x0, y: 145 }, b: { x: x0 + d * u, y: 145 }, step: 1 },
              { id: 'seg:A', a: { x: x0, y: 225 }, b: { x: x0 + a * sc, y: 225 }, step: 1 },
              { id: 'seg:E', a: { x: x0, y: 290 }, b: { x: x0 + e * sc, y: 290 }, step: 2 },
              { id: 'seg:B', a: { x: x0, y: 355 }, b: { x: x0 + b * sc, y: 355 }, step: 1 }
            ],
            angles: [],
            polygons: [bar(x0, 225, a * sc, 10, 'pA', 1, 'A'), bar(x0, 290, e * sc, 10, 'pE', 2, 'C'), bar(x0, 355, b * sc, 10, 'pB', 1, 'B')]
          };
        }
      },

      'VIII.12': {
        defaults: { C2: { x: 125, y: 75 }, D2: { x: 155, y: 120 } },
        build(f) {
          const x0 = 65, u = 28;
          const c = Math.max(2, Math.min(4, Math.round((f.C2.x - x0) / u)));
          const d = Math.max(2, Math.min(5, Math.round((f.D2.x - x0) / u)));
          const a = c ** 3, h = c * c * d, k = c * d * d, b = d ** 3;
          const sc = Math.min(10, 410 / Math.max(1, a, b));
          const bar = (x, y, w, h0, id, step, grp) => ({ id, pts: [{ x, y: y - h0 }, { x: x + w, y: y - h0 }, { x: x + w, y: y + h0 }, { x, y: y + h0 }], step, areaGroup: grp });
          return {
            metrics: `Hrany C=${c}, D=${d} ⇒ krychle A=${a}, B=${b} | 2 střední úměrná H=${h} (=C²D), K=${k} (=CD²) | A:B=(${c}:${d})³`,
            areaLegend: [{ group: 'A', label: `Krychle A=C³=${a}` }, { group: 'C', label: `Střední úměrná H=${h}, K=${k}` }, { group: 'B', label: `Krychle B=D³=${b}` }],
            points: [
              { id: 'pt:C', key: 'C2', label: 'C', x: x0 + c * u, y: 75, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D2', label: 'D', x: x0 + d * u, y: 120, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:A', key: 'A', x: x0 + a * sc, y: 195, step: 1, dx: 12, dy: 4 },
              { id: 'pt:H', key: 'H', x: x0 + h * sc, y: 255, step: 2, dx: 12, dy: 4 },
              { id: 'pt:K', key: 'K', x: x0 + k * sc, y: 315, step: 2, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B', x: x0 + b * sc, y: 375, step: 1, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:C', a: { x: x0, y: 75 }, b: { x: x0 + c * u, y: 75 }, step: 1 },
              { id: 'seg:D', a: { x: x0, y: 120 }, b: { x: x0 + d * u, y: 120 }, step: 1 },
              { id: 'seg:E', a: { x: x0, y: 155 }, b: { x: x0 + c * c * sc, y: 155 }, step: 2, cls: 'construction' },
              { id: 'seg:F', a: { x: x0 + 140, y: 155 }, b: { x: x0 + 140 + c * d * sc, y: 155 }, step: 2, cls: 'construction' },
              { id: 'seg:G', a: { x: x0 + 280, y: 155 }, b: { x: x0 + 280 + d * d * sc, y: 155 }, step: 2, cls: 'construction' },
              { id: 'seg:A', a: { x: x0, y: 195 }, b: { x: x0 + a * sc, y: 195 }, step: 1 },
              { id: 'seg:H', a: { x: x0, y: 255 }, b: { x: x0 + h * sc, y: 255 }, step: 2 },
              { id: 'seg:K', a: { x: x0, y: 315 }, b: { x: x0 + k * sc, y: 315 }, step: 2 },
              { id: 'seg:B', a: { x: x0, y: 375 }, b: { x: x0 + b * sc, y: 375 }, step: 1 }
            ],
            angles: [],
            polygons: [
              bar(x0, 195, a * sc, 9, 'pA', 1, 'A'), bar(x0, 255, h * sc, 9, 'pH', 2, 'C'),
              bar(x0, 315, k * sc, 9, 'pK', 2, 'C'), bar(x0, 375, b * sc, 9, 'pB', 1, 'B')
            ]
          };
        }
      },

      'VIII.13': {
        defaults: { A2: { x: 115, y: 80 }, B2: { x: 145, y: 120 } },
        build(f) {
          const x0 = 65, u = 24;
          const a = Math.max(2, Math.min(3, Math.round((f.A2.x - x0) / u)));
          const q = 2;
          const b = a * q, c = b * q;
          const d = a * a, e = b * b, fv = c * c;
          const g = a ** 3, h = b ** 3, k = c ** 3;
          const sc2 = 400 / fv, sc3 = 400 / k;
          const bar = (x, y, w, h0, id, step, grp) => ({ id, pts: [{ x, y: y - h0 }, { x: x + w, y: y - h0 }, { x: x + w, y: y + h0 }, { x, y: y + h0 }], step, areaGroup: grp });
          return {
            metrics: `A=${a}, B=${b}, C=${c} (q=${q}) ⇒ čtverce D=${d}, E=${e}, F=${fv} (q²=${q*q}) ⇒ krychle G=${g}, H=${h}, K=${k} (q³=${q**3})`,
            areaLegend: [{ group: 'A', label: `Řada A, B, C` }, { group: 'B', label: `Čtverce D, E, F` }, { group: 'C', label: `Krychle G, H, K` }],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + a * u, y: 80, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B2', label: 'B', x: x0 + b * u, y: 115, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C', x: x0 + c * u, y: 150, step: 1, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D', x: x0 + d * sc2, y: 205, step: 1, dx: 12, dy: 4 },
              { id: 'pt:E', key: 'E', x: x0 + e * sc2, y: 240, step: 1, dx: 12, dy: 4 },
              { id: 'pt:F', key: 'F', x: x0 + fv * sc2, y: 275, step: 1, dx: 12, dy: 4 },
              { id: 'pt:G', key: 'G', x: x0 + g * sc3, y: 325, step: 1, dx: 12, dy: 4 },
              { id: 'pt:H', key: 'H', x: x0 + h * sc3, y: 355, step: 1, dx: 12, dy: 4 },
              { id: 'pt:K', key: 'K', x: x0 + k * sc3, y: 385, step: 1, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 80 }, b: { x: x0 + a * u, y: 80 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 115 }, b: { x: x0 + b * u, y: 115 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 150 }, b: { x: x0 + c * u, y: 150 }, step: 1 },
              { id: 'seg:D', a: { x: x0, y: 205 }, b: { x: x0 + d * sc2, y: 205 }, step: 1 },
              { id: 'seg:L', a: { x: x0, y: 222 }, b: { x: x0 + a * b * sc2, y: 222 }, step: 2, cls: 'construction' },
              { id: 'seg:E', a: { x: x0, y: 240 }, b: { x: x0 + e * sc2, y: 240 }, step: 1 },
              { id: 'seg:M', a: { x: x0, y: 257 }, b: { x: x0 + b * c * sc2, y: 257 }, step: 2, cls: 'construction' },
              { id: 'seg:F', a: { x: x0, y: 275 }, b: { x: x0 + fv * sc2, y: 275 }, step: 1 },
              { id: 'seg:G', a: { x: x0, y: 325 }, b: { x: x0 + g * sc3, y: 325 }, step: 1 },
              { id: 'seg:H', a: { x: x0, y: 355 }, b: { x: x0 + h * sc3, y: 355 }, step: 1 },
              { id: 'seg:K', a: { x: x0, y: 385 }, b: { x: x0 + k * sc3, y: 385 }, step: 1 }
            ],
            angles: [],
            polygons: [
              bar(x0, 80, a * u, 6, 'pA', 1, 'A'), bar(x0, 115, b * u, 6, 'pB', 1, 'A'), bar(x0, 150, c * u, 6, 'pC', 1, 'A'),
              bar(x0, 205, d * sc2, 6, 'pD', 1, 'B'), bar(x0, 240, e * sc2, 6, 'pE', 1, 'B'), bar(x0, 275, fv * sc2, 6, 'pF', 1, 'B'),
              bar(x0, 325, g * sc3, 6, 'pG', 1, 'C'), bar(x0, 355, h * sc3, 6, 'pH', 1, 'C'), bar(x0, 385, k * sc3, 6, 'pK', 1, 'C')
            ]
          };
        }
      },

      'VIII.14': {
        defaults: { C2: { x: 125, y: 90 }, D2: { x: 245, y: 145 } },
        build(f) {
          const x0 = 65, u = 26;
          const c = Math.max(2, Math.min(4, Math.round((f.C2.x - x0) / u)));
          const mult = Math.max(2, Math.min(3, Math.round((f.D2.x - x0) / (c * u))));
          const d = c * mult;
          const a = c * c, e = c * d, b = d * d;
          const sc = Math.min(9, 410 / b);
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `C=${c} ∣ D=${d} (${mult}×) ⇔ A=C²=${a} ∣ B=D²=${b} (${mult*mult}×) přes E=C·D=${e}`,
            areaLegend: [{ group: 'A', label: `C=${c}, A=C²=${a}` }, { group: 'C', label: `Střední úměrná E=${e}` }, { group: 'B', label: `D=${d}, B=D²=${b}` }],
            points: [
              { id: 'pt:C', key: 'C2', label: 'C', x: x0 + c * u, y: 90, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D2', label: 'D', x: x0 + d * u, y: 145, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:A', key: 'A', x: x0 + a * sc, y: 225, step: 1, dx: 12, dy: 4 },
              { id: 'pt:E', key: 'E', x: x0 + e * sc, y: 290, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B', x: x0 + b * sc, y: 355, step: 1, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:C', a: { x: x0, y: 90 }, b: { x: x0 + c * u, y: 90 }, step: 1 },
              { id: 'seg:D', a: { x: x0, y: 145 }, b: { x: x0 + d * u, y: 145 }, step: 1 },
              { id: 'seg:A', a: { x: x0, y: 225 }, b: { x: x0 + a * sc, y: 225 }, step: 1 },
              { id: 'seg:E', a: { x: x0, y: 290 }, b: { x: x0 + e * sc, y: 290 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 355 }, b: { x: x0 + b * sc, y: 355 }, step: 1 }
            ],
            angles: [],
            polygons: [bar(x0, 225, a * sc, 9, 'pA', 1, 'A'), bar(x0, 290, e * sc, 9, 'pE', 1, 'C'), bar(x0, 355, b * sc, 9, 'pB', 1, 'B')]
          };
        }
      },

      'VIII.15': {
        defaults: { C2: { x: 125, y: 80 }, D2: { x: 205, y: 125 } },
        build(f) {
          const x0 = 65, u = 28;
          const c = Math.max(2, Math.min(3, Math.round((f.C2.x - x0) / u)));
          const mult = Math.max(2, Math.min(3, Math.round((f.D2.x - x0) / (c * u))));
          const d = c * mult;
          const a = c ** 3, h = c * c * d, k = c * d * d, b = d ** 3;
          const sc = 410 / b;
          const bar = (x, y, w, h0, id, step, grp) => ({ id, pts: [{ x, y: y - h0 }, { x: x + w, y: y - h0 }, { x: x + w, y: y + h0 }, { x, y: y + h0 }], step, areaGroup: grp });
          return {
            metrics: `C=${c} ∣ D=${d} (${mult}×) ⇔ A=C³=${a} ∣ B=D³=${b} (${mult**3}×) přes H=${h}, K=${k}`,
            areaLegend: [{ group: 'A', label: `C=${c}, A=C³=${a}` }, { group: 'C', label: `H=${h}, K=${k}` }, { group: 'B', label: `D=${d}, B=D³=${b}` }],
            points: [
              { id: 'pt:C', key: 'C2', label: 'C', x: x0 + c * u, y: 80, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D2', label: 'D', x: x0 + d * u, y: 125, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:A', key: 'A', x: x0 + a * sc, y: 195, step: 1, dx: 12, dy: 4 },
              { id: 'pt:H', key: 'H', x: x0 + h * sc, y: 255, step: 1, dx: 12, dy: 4 },
              { id: 'pt:K', key: 'K', x: x0 + k * sc, y: 315, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B', x: x0 + b * sc, y: 375, step: 1, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:C', a: { x: x0, y: 80 }, b: { x: x0 + c * u, y: 80 }, step: 1 },
              { id: 'seg:D', a: { x: x0, y: 125 }, b: { x: x0 + d * u, y: 125 }, step: 1 },
              { id: 'seg:A', a: { x: x0, y: 195 }, b: { x: x0 + a * sc, y: 195 }, step: 1 },
              { id: 'seg:H', a: { x: x0, y: 255 }, b: { x: x0 + h * sc, y: 255 }, step: 1 },
              { id: 'seg:K', a: { x: x0, y: 315 }, b: { x: x0 + k * sc, y: 315 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 375 }, b: { x: x0 + b * sc, y: 375 }, step: 1 }
            ],
            angles: [],
            polygons: [
              bar(x0, 195, a * sc, 9, 'pA', 1, 'A'), bar(x0, 255, h * sc, 9, 'pH', 1, 'C'),
              bar(x0, 315, k * sc, 9, 'pK', 1, 'C'), bar(x0, 375, b * sc, 9, 'pB', 1, 'B')
            ]
          };
        }
      },

      'VIII.16': {
        defaults: { C2: { x: 145, y: 95 }, D2: { x: 205, y: 155 } },
        build(f) {
          const x0 = 65, u = 26;
          const c = Math.max(2, Math.min(6, Math.round((f.C2.x - x0) / u)));
          const d = Math.max(2, Math.min(7, Math.round((f.D2.x - x0) / u)));
          const a = c * c, b = d * d;
          const div = (b % c === 0);
          const sc = Math.min(10, 410 / Math.max(1, a, b));
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `C=${c}, D=${d}, A=C²=${a}, B=D²=${b} | ${d % c === 0 ? `C ∣ D ⇒ A ∣ B` : `C ∤ D ⇔ A ∤ B (kontrapozice VIII.14)`}`,
            areaLegend: [{ group: 'A', label: `C=${c}, A=C²=${a}` }, { group: 'B', label: `D=${d}, B=D²=${b}` }],
            points: [
              { id: 'pt:C', key: 'C2', label: 'C', x: x0 + c * u, y: 95, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D2', label: 'D', x: x0 + d * u, y: 155, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:A', key: 'A', x: x0 + a * sc, y: 245, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B', x: x0 + b * sc, y: 325, step: 1, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:C', a: { x: x0, y: 95 }, b: { x: x0 + c * u, y: 95 }, step: 1 },
              { id: 'seg:D', a: { x: x0, y: 155 }, b: { x: x0 + d * u, y: 155 }, step: 1 },
              { id: 'seg:A', a: { x: x0, y: 245 }, b: { x: x0 + a * sc, y: 245 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 325 }, b: { x: x0 + b * sc, y: 325 }, step: 1 }
            ],
            angles: [],
            polygons: [bar(x0, 245, a * sc, 10, 'pA', 1, 'A'), bar(x0, 325, b * sc, 10, 'pB', 1, 'B')]
          };
        }
      },

      'VIII.17': {
        defaults: { C2: { x: 145, y: 95 }, D2: { x: 185, y: 155 } },
        build(f) {
          const x0 = 65, u = 28;
          const c = Math.max(2, Math.min(4, Math.round((f.C2.x - x0) / u)));
          const d = Math.max(2, Math.min(5, Math.round((f.D2.x - x0) / u)));
          const a = c ** 3, b = d ** 3;
          const sc = Math.min(10, 410 / Math.max(1, a, b));
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `C=${c}, D=${d}, A=C³=${a}, B=D³=${b} | ${d % c === 0 ? `C ∣ D ⇒ A ∣ B` : `C ∤ D ⇔ A ∤ B (kontrapozice VIII.15)`}`,
            areaLegend: [{ group: 'A', label: `C=${c}, A=C³=${a}` }, { group: 'B', label: `D=${d}, B=D³=${b}` }],
            points: [
              { id: 'pt:C', key: 'C2', label: 'C', x: x0 + c * u, y: 95, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D2', label: 'D', x: x0 + d * u, y: 155, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:A', key: 'A', x: x0 + a * sc, y: 245, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B', x: x0 + b * sc, y: 325, step: 1, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:C', a: { x: x0, y: 95 }, b: { x: x0 + c * u, y: 95 }, step: 1 },
              { id: 'seg:D', a: { x: x0, y: 155 }, b: { x: x0 + d * u, y: 155 }, step: 1 },
              { id: 'seg:A', a: { x: x0, y: 245 }, b: { x: x0 + a * sc, y: 245 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 325 }, b: { x: x0 + b * sc, y: 325 }, step: 1 }
            ],
            angles: [],
            polygons: [bar(x0, 245, a * sc, 10, 'pA', 1, 'A'), bar(x0, 325, b * sc, 10, 'pB', 1, 'B')]
          };
        }
      },

      'VIII.18': {
        defaults: { C2: { x: 145, y: 80 }, E2: { x: 185, y: 130 } },
        build(f) {
          const x0 = 65, u = 26;
          const k1 = Math.max(1, Math.min(3, Math.round((f.C2.x - x0) / (2 * u))));
          const k2 = Math.max(1, Math.min(4, Math.round((f.E2.x - x0) / (2 * u))));
          const c = 2 * k1, d = 3 * k1, e = 2 * k2, fv = 3 * k2;
          const a = c * d, g = d * e, b = e * fv;
          const sc = Math.min(10, 410 / Math.max(1, a, b));
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `Podobná rovinná A=${c}·${d}=${a}, B=${e}·${fv}=${b} ⇒ střední úměrná G = D·E = ${g} | A:B = (${k1}:${k2})²`,
            areaLegend: [{ group: 'A', label: `A = C·D = ${a}` }, { group: 'C', label: `Střední úměrná G = D·E = ${g}` }, { group: 'B', label: `B = E·F = ${b}` }],
            points: [
              { id: 'pt:C', key: 'C2', label: 'C', x: x0 + c * u, y: 80, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:E', key: 'E2', label: 'E', x: x0 + e * u, y: 130, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D', x: x0 + d * u, y: 105, step: 1, dx: 12, dy: 4 },
              { id: 'pt:F', key: 'F', x: x0 + fv * u, y: 155, step: 1, dx: 12, dy: 4 },
              { id: 'pt:A', key: 'A', x: x0 + a * sc, y: 225, step: 1, dx: 12, dy: 4 },
              { id: 'pt:G', key: 'G', x: x0 + g * sc, y: 290, step: 2, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B', x: x0 + b * sc, y: 355, step: 1, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:C', a: { x: x0, y: 80 }, b: { x: x0 + c * u, y: 80 }, step: 1 },
              { id: 'seg:D', a: { x: x0, y: 105 }, b: { x: x0 + d * u, y: 105 }, step: 1 },
              { id: 'seg:E', a: { x: x0, y: 130 }, b: { x: x0 + e * u, y: 130 }, step: 1 },
              { id: 'seg:F', a: { x: x0, y: 155 }, b: { x: x0 + fv * u, y: 155 }, step: 1 },
              { id: 'seg:A', a: { x: x0, y: 225 }, b: { x: x0 + a * sc, y: 225 }, step: 1 },
              { id: 'seg:G', a: { x: x0, y: 290 }, b: { x: x0 + g * sc, y: 290 }, step: 2 },
              { id: 'seg:B', a: { x: x0, y: 355 }, b: { x: x0 + b * sc, y: 355 }, step: 1 }
            ],
            angles: [],
            polygons: [bar(x0, 225, a * sc, 9, 'pA', 1, 'A'), bar(x0, 290, g * sc, 9, 'pG', 2, 'C'), bar(x0, 355, b * sc, 9, 'pB', 1, 'B')]
          };
        }
      },

      'VIII.19': {
        defaults: { C2: { x: 115, y: 75 }, F2: { x: 165, y: 115 } },
        build(f) {
          const x0 = 65, u = 26;
          const k1 = Math.max(1, Math.min(2, Math.round((f.C2.x - x0) / u)));
          const k2 = Math.max(1, Math.min(3, Math.round((f.F2.x - x0) / u)));
          const c = 1 * k1, d = 2 * k1, e = 3 * k1;
          const fv = 1 * k2, g = 2 * k2, h = 3 * k2;
          const a = c * d * e, b = fv * g * h;
          const m = fv * d * e, n = fv * g * e;
          const sc = Math.min(8, 410 / Math.max(1, a, b));
          const bar = (x, y, w, h0, id, step, grp) => ({ id, pts: [{ x, y: y - h0 }, { x: x + w, y: y - h0 }, { x: x + w, y: y + h0 }, { x, y: y + h0 }], step, areaGroup: grp });
          return {
            metrics: `Podobná tělesová A=${c}·${d}·${e}=${a}, B=${fv}·${g}·${h}=${b} ⇒ 2 střední úměrná M=${m}, N=${n} | A:B=(${k1}:${k2})³`,
            areaLegend: [{ group: 'A', label: `A = CDE = ${a}` }, { group: 'C', label: `Střední úměrná M=${m}, N=${n}` }, { group: 'B', label: `B = FGH = ${b}` }],
            points: [
              { id: 'pt:C', key: 'C2', label: 'C', x: x0 + c * u, y: 75, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:F', key: 'F2', label: 'F', x: x0 + fv * u, y: 115, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:A', key: 'A', x: x0 + a * sc, y: 190, step: 1, dx: 12, dy: 4 },
              { id: 'pt:M', key: 'M', x: x0 + m * sc, y: 250, step: 2, dx: 12, dy: 4 },
              { id: 'pt:N', key: 'N', x: x0 + n * sc, y: 310, step: 2, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B', x: x0 + b * sc, y: 370, step: 1, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:C', a: { x: x0, y: 75 }, b: { x: x0 + c * u, y: 75 }, step: 1 },
              { id: 'seg:D', a: { x: x0 + 130, y: 75 }, b: { x: x0 + 130 + d * u, y: 75 }, step: 1 },
              { id: 'seg:E', a: { x: x0 + 270, y: 75 }, b: { x: x0 + 270 + e * u, y: 75 }, step: 1 },
              { id: 'seg:F', a: { x: x0, y: 115 }, b: { x: x0 + fv * u, y: 115 }, step: 1 },
              { id: 'seg:G', a: { x: x0 + 130, y: 115 }, b: { x: x0 + 130 + g * u, y: 115 }, step: 1 },
              { id: 'seg:H', a: { x: x0 + 270, y: 115 }, b: { x: x0 + 270 + h * u, y: 115 }, step: 1 },
              { id: 'seg:K', a: { x: x0, y: 150 }, b: { x: x0 + d * e * sc, y: 150 }, step: 2, cls: 'construction' },
              { id: 'seg:L', a: { x: x0 + 220, y: 150 }, b: { x: x0 + 220 + fv * g * sc, y: 150 }, step: 2, cls: 'construction' },
              { id: 'seg:A', a: { x: x0, y: 190 }, b: { x: x0 + a * sc, y: 190 }, step: 1 },
              { id: 'seg:M', a: { x: x0, y: 250 }, b: { x: x0 + m * sc, y: 250 }, step: 2 },
              { id: 'seg:N', a: { x: x0, y: 310 }, b: { x: x0 + n * sc, y: 310 }, step: 2 },
              { id: 'seg:B', a: { x: x0, y: 370 }, b: { x: x0 + b * sc, y: 370 }, step: 1 }
            ],
            angles: [],
            polygons: [
              bar(x0, 190, a * sc, 9, 'pA', 1, 'A'), bar(x0, 250, m * sc, 9, 'pM', 2, 'C'),
              bar(x0, 310, n * sc, 9, 'pN', 2, 'C'), bar(x0, 370, b * sc, 9, 'pB', 1, 'B')
            ]
          };
        }
      },

      'VIII.20': {
        defaults: { D2: { x: 125, y: 80 }, E2: { x: 155, y: 120 } },
        build(f) {
          const x0 = 65, u = 28;
          const gcd = (a, b) => (b ? gcd(b, a % b) : a);
          let d = Math.max(2, Math.min(4, Math.round((f.D2.x - x0) / u)));
          let e = Math.max(2, Math.min(5, Math.round((f.E2.x - x0) / u)));
          const g0 = gcd(d, e); d = Math.max(1, d / g0); e = Math.max(1, e / g0);
          const mult = 2;
          const fv = mult * d, gv = mult * e;
          const a = d * fv, c = d * gv, b = e * gv;
          const sc = Math.min(10, 410 / Math.max(1, a, b));
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `A=${a}, C=${c}, B=${b} (A:C=C:B=${d}:${e}) ⇒ A = ${d}·${fv} a B = ${e}·${gv} (podobná rovinná čísla!)`,
            areaLegend: [{ group: 'A', label: `A = D·F = ${d}×${fv} = ${a}` }, { group: 'C', label: `Střední úměrná C = ${c}` }, { group: 'B', label: `B = E·G = ${e}×${gv} = ${b}` }],
            points: [
              { id: 'pt:D', key: 'D2', label: 'D', x: x0 + d * u, y: 80, draggable: true, step: 2, dx: 12, dy: 4 },
              { id: 'pt:E', key: 'E2', label: 'E', x: x0 + e * u, y: 120, draggable: true, step: 2, dx: 12, dy: 4 },
              { id: 'pt:F', key: 'F', x: x0 + fv * u, y: 160, step: 2, dx: 12, dy: 4 },
              { id: 'pt:G', key: 'G', x: x0 + gv * u, y: 200, step: 2, dx: 12, dy: 4 },
              { id: 'pt:A', key: 'A', x: x0 + a * sc, y: 260, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C', x: x0 + c * sc, y: 315, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B', x: x0 + b * sc, y: 370, step: 1, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:D', a: { x: x0, y: 80 }, b: { x: x0 + d * u, y: 80 }, step: 2 },
              { id: 'seg:E', a: { x: x0, y: 120 }, b: { x: x0 + e * u, y: 120 }, step: 2 },
              { id: 'seg:F', a: { x: x0, y: 160 }, b: { x: x0 + fv * u, y: 160 }, step: 2 },
              { id: 'seg:G', a: { x: x0, y: 200 }, b: { x: x0 + gv * u, y: 200 }, step: 2 },
              { id: 'seg:A', a: { x: x0, y: 260 }, b: { x: x0 + a * sc, y: 260 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 315 }, b: { x: x0 + c * sc, y: 315 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 370 }, b: { x: x0 + b * sc, y: 370 }, step: 1 }
            ],
            angles: [],
            polygons: [bar(x0, 260, a * sc, 9, 'pA', 1, 'A'), bar(x0, 315, c * sc, 9, 'pC', 1, 'C'), bar(x0, 370, b * sc, 9, 'pB', 1, 'B')]
          };
        }
      },

      'VIII.21': {
        defaults: { K2: { x: 125, y: 80 }, L2: { x: 155, y: 120 } },
        build(f) {
          const x0 = 65, u = 28;
          const gcd = (a, b) => (b ? gcd(b, a % b) : a);
          let k = Math.max(2, Math.min(3, Math.round((f.K2.x - x0) / u)));
          let l = Math.max(2, Math.min(4, Math.round((f.L2.x - x0) / u)));
          const g0 = gcd(k, l); k = Math.max(1, k / g0); l = Math.max(1, l / g0);
          const m = 2;
          const e = k ** 3, fv = k * k * l, g = k * l * l, h = l ** 3;
          const a = m * e, c = m * fv, d = m * g, b = m * h;
          const sc = Math.min(8, 410 / Math.max(1, a, b));
          const bar = (x, y, w, h0, id, step, grp) => ({ id, pts: [{ x, y: y - h0 }, { x: x + w, y: y - h0 }, { x: x + w, y: y + h0 }, { x, y: y + h0 }], step, areaGroup: grp });
          return {
            metrics: `A=${a}, C=${c}, D=${d}, B=${b} ⇒ A=${k}·${k}·${m*k} a B=${l}·${l}·${m*l} (podobná prostorová čísla!)`,
            areaLegend: [{ group: 'A', label: `A = M·K³ = ${a}` }, { group: 'C', label: `Střední úměrná C=${c}, D=${d}` }, { group: 'B', label: `B = M·L³ = ${b}` }],
            points: [
              { id: 'pt:K', key: 'K2', label: 'K', x: x0 + k * u, y: 80, draggable: true, step: 2, dx: 12, dy: 4 },
              { id: 'pt:L', key: 'L2', label: 'L', x: x0 + l * u, y: 120, draggable: true, step: 2, dx: 12, dy: 4 },
              { id: 'pt:M', key: 'M', x: x0 + m * u, y: 155, step: 2, dx: 12, dy: 4 },
              { id: 'pt:A', key: 'A', x: x0 + a * sc, y: 215, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C', x: x0 + c * sc, y: 268, step: 1, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D', x: x0 + d * sc, y: 321, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B', x: x0 + b * sc, y: 374, step: 1, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:K', a: { x: x0, y: 80 }, b: { x: x0 + k * u, y: 80 }, step: 2 },
              { id: 'seg:L', a: { x: x0, y: 120 }, b: { x: x0 + l * u, y: 120 }, step: 2 },
              { id: 'seg:M', a: { x: x0, y: 155 }, b: { x: x0 + m * u, y: 155 }, step: 2 },
              { id: 'seg:E', a: { x: x0, y: 215 }, b: { x: x0 + e * sc, y: 215 }, step: 2 },
              { id: 'seg:F', a: { x: x0, y: 268 }, b: { x: x0 + fv * sc, y: 268 }, step: 2 },
              { id: 'seg:G', a: { x: x0, y: 321 }, b: { x: x0 + g * sc, y: 321 }, step: 2 },
              { id: 'seg:H', a: { x: x0, y: 374 }, b: { x: x0 + h * sc, y: 374 }, step: 2 },
              { id: 'seg:A', a: { x: x0, y: 215 }, b: { x: x0 + a * sc, y: 215 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 268 }, b: { x: x0 + c * sc, y: 268 }, step: 1 },
              { id: 'seg:D', a: { x: x0, y: 321 }, b: { x: x0 + d * sc, y: 321 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 374 }, b: { x: x0 + b * sc, y: 374 }, step: 1 }
            ],
            angles: [],
            polygons: [
              bar(x0, 215, a * sc, 9, 'pA', 1, 'A'), bar(x0, 268, c * sc, 9, 'pC', 1, 'C'),
              bar(x0, 321, d * sc, 9, 'pD', 1, 'C'), bar(x0, 374, b * sc, 9, 'pB', 1, 'B')
            ]
          };
        }
      },

      'VIII.22': {
        defaults: { A2: { x: 145, y: 120 }, C2: { x: 345, y: 280 } },
        build(f) {
          const x0 = 65;
          const s1 = Math.max(2, Math.min(5, Math.round((f.A2.x - x0) / 30)));
          const s2 = Math.max(2, Math.min(6, Math.round((f.C2.x - x0) / 55)));
          const a = s1 * s1, b = s1 * s2, c = s2 * s2;
          const sc = Math.min(11, 410 / Math.max(1, a, c));
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `A = ${s1}² = ${a} (čtverec), B = ${b}, C = ${s2}² = ${c} (A:B = B:C ⇒ C je také čtverec!)`,
            areaLegend: [{ group: 'A', label: `Čtverec A = ${s1}² = ${a}` }, { group: 'C', label: `Střední úměrná B = ${b}` }, { group: 'B', label: `Čtverec C = ${s2}² = ${c}` }],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + a * sc, y: 120, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C2', label: 'C', x: x0 + c * sc, y: 280, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B', x: x0 + b * sc, y: 200, step: 1, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 120 }, b: { x: x0 + a * sc, y: 120 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 200 }, b: { x: x0 + b * sc, y: 200 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 280 }, b: { x: x0 + c * sc, y: 280 }, step: 1 }
            ],
            angles: [],
            polygons: [bar(x0, 120, a * sc, 11, 'pA', 1, 'A'), bar(x0, 200, b * sc, 11, 'pB', 1, 'C'), bar(x0, 280, c * sc, 11, 'pC', 1, 'B')]
          };
        }
      },

      'VIII.23': {
        defaults: { A2: { x: 145, y: 100 }, D2: { x: 345, y: 310 } },
        build(f) {
          const x0 = 65;
          const s1 = Math.max(2, Math.min(3, Math.round((f.A2.x - x0) / 35)));
          const s2 = Math.max(2, Math.min(4, Math.round((f.D2.x - x0) / 80)));
          const a = s1 ** 3, b = s1 * s1 * s2, c = s1 * s2 * s2, d = s2 ** 3;
          const sc = Math.min(10, 410 / Math.max(1, a, d));
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `A = ${s1}³ = ${a} (krychle), B=${b}, C=${c}, D = ${s2}³ = ${d} (A:B=B:C=C:D ⇒ D je také krychle!)`,
            areaLegend: [{ group: 'A', label: `Krychle A = ${s1}³ = ${a}` }, { group: 'C', label: `B=${b}, C=${c}` }, { group: 'B', label: `Krychle D = ${s2}³ = ${d}` }],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + a * sc, y: 100, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D2', label: 'D', x: x0 + d * sc, y: 310, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B', x: x0 + b * sc, y: 170, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C', x: x0 + c * sc, y: 240, step: 1, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 100 }, b: { x: x0 + a * sc, y: 100 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 170 }, b: { x: x0 + b * sc, y: 170 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 240 }, b: { x: x0 + c * sc, y: 240 }, step: 1 },
              { id: 'seg:D', a: { x: x0, y: 310 }, b: { x: x0 + d * sc, y: 310 }, step: 1 }
            ],
            angles: [],
            polygons: [
              bar(x0, 100, a * sc, 10, 'pA', 1, 'A'), bar(x0, 170, b * sc, 9, 'pB', 1, 'C'),
              bar(x0, 240, c * sc, 9, 'pC', 1, 'C'), bar(x0, 310, d * sc, 10, 'pD', 1, 'B')
            ]
          };
        }
      },

      'VIII.24': {
        defaults: { C2: { x: 145, y: 90 }, D2: { x: 245, y: 145 } },
        build(f) {
          const x0 = 65;
          const s1 = Math.max(2, Math.min(4, Math.round((f.C2.x - x0) / 35)));
          const s2 = Math.max(2, Math.min(5, Math.round((f.D2.x - x0) / 50)));
          const c = s1 * s1, d = s2 * s2;
          const mult = 2; // multiplier on sides -> 4 on squares
          const a = (mult * s1) ** 2, e = (mult * s1) * (mult * s2), b = (mult * s2) ** 2;
          const sc = Math.min(9, 410 / Math.max(1, a, b));
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `A:B = C:D = ${c}:${d} (čtverce ${s1}²:${s2}²), A=${a} (${mult*s1}²) ⇒ ∃ E=${e} ⇒ B=${b} (${mult*s2}²) je čtverec!`,
            areaLegend: [{ group: 'A', label: `Poměr čtverců C=${c}, D=${d}` }, { group: 'B', label: `A=${a}, střední E=${e}, B=${b}` }],
            points: [
              { id: 'pt:C', key: 'C2', label: 'C', x: x0 + c * sc, y: 90, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D2', label: 'D', x: x0 + d * sc, y: 145, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:A', key: 'A', x: x0 + a * sc, y: 225, step: 1, dx: 12, dy: 4 },
              { id: 'pt:E', key: 'E', x: x0 + e * sc, y: 290, step: 2, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B', x: x0 + b * sc, y: 355, step: 1, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:C', a: { x: x0, y: 90 }, b: { x: x0 + c * sc, y: 90 }, step: 1 },
              { id: 'seg:D', a: { x: x0, y: 145 }, b: { x: x0 + d * sc, y: 145 }, step: 1 },
              { id: 'seg:A', a: { x: x0, y: 225 }, b: { x: x0 + a * sc, y: 225 }, step: 1 },
              { id: 'seg:E', a: { x: x0, y: 290 }, b: { x: x0 + e * sc, y: 290 }, step: 2 },
              { id: 'seg:B', a: { x: x0, y: 355 }, b: { x: x0 + b * sc, y: 355 }, step: 1 }
            ],
            angles: [],
            polygons: [
              bar(x0, 90, c * sc, 8, 'pC', 1, 'A'), bar(x0, 145, d * sc, 8, 'pD', 1, 'A'),
              bar(x0, 225, a * sc, 9, 'pA', 1, 'B'), bar(x0, 290, e * sc, 9, 'pE', 2, 'C'), bar(x0, 355, b * sc, 9, 'pB', 1, 'B')
            ]
          };
        }
      },

      'VIII.25': {
        defaults: { C2: { x: 135, y: 80 }, D2: { x: 215, y: 125 } },
        build(f) {
          const x0 = 65;
          const s1 = Math.max(2, Math.min(3, Math.round((f.C2.x - x0) / 35)));
          const s2 = Math.max(2, Math.min(4, Math.round((f.D2.x - x0) / 50)));
          const c = s1 ** 3, d = s2 ** 3;
          const mult = 2;
          const a = (mult * s1) ** 3, e = (mult * s1) ** 2 * (mult * s2), fv = (mult * s1) * (mult * s2) ** 2, b = (mult * s2) ** 3;
          const sc = 410 / Math.max(1, a, b);
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `A:B = C:D = ${c}:${d} (krychle ${s1}³:${s2}³), A=${a} ⇒ ∃ E=${e}, F=${fv} ⇒ B=${b} (${mult*s2}³) je krychle!`,
            areaLegend: [{ group: 'A', label: `Krychle C=${c}, D=${d}` }, { group: 'B', label: `A=${a}, E=${e}, F=${fv}, B=${b}` }],
            points: [
              { id: 'pt:C', key: 'C2', label: 'C', x: x0 + c * sc, y: 80, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D2', label: 'D', x: x0 + d * sc, y: 125, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:A', key: 'A', x: x0 + a * sc, y: 195, step: 1, dx: 12, dy: 4 },
              { id: 'pt:E', key: 'E', x: x0 + e * sc, y: 255, step: 2, dx: 12, dy: 4 },
              { id: 'pt:F', key: 'F', x: x0 + fv * sc, y: 315, step: 2, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B', x: x0 + b * sc, y: 375, step: 1, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:C', a: { x: x0, y: 80 }, b: { x: x0 + c * sc, y: 80 }, step: 1 },
              { id: 'seg:D', a: { x: x0, y: 125 }, b: { x: x0 + d * sc, y: 125 }, step: 1 },
              { id: 'seg:A', a: { x: x0, y: 195 }, b: { x: x0 + a * sc, y: 195 }, step: 1 },
              { id: 'seg:E', a: { x: x0, y: 255 }, b: { x: x0 + e * sc, y: 255 }, step: 2 },
              { id: 'seg:F', a: { x: x0, y: 315 }, b: { x: x0 + fv * sc, y: 315 }, step: 2 },
              { id: 'seg:B', a: { x: x0, y: 375 }, b: { x: x0 + b * sc, y: 375 }, step: 1 }
            ],
            angles: [],
            polygons: [
              bar(x0, 80, c * sc, 7, 'pC', 1, 'A'), bar(x0, 125, d * sc, 7, 'pD', 1, 'A'),
              bar(x0, 195, a * sc, 9, 'pA', 1, 'B'), bar(x0, 255, e * sc, 8, 'pE', 2, 'C'),
              bar(x0, 315, fv * sc, 8, 'pF', 2, 'C'), bar(x0, 375, b * sc, 9, 'pB', 1, 'B')
            ]
          };
        }
      },

      'VIII.26': {
        defaults: { A2: { x: 185, y: 95 }, B2: { x: 345, y: 195 } },
        build(f) {
          const x0 = 65;
          const gcd = (a, b) => (b ? gcd(b, a % b) : a);
          let s1 = Math.max(1, Math.min(3, Math.round((f.A2.x - x0) / 55)));
          let s2 = Math.max(1, Math.min(4, Math.round((f.B2.x - x0) / 80)));
          const g = gcd(s1, s2); s1 = Math.max(1, s1 / g); s2 = Math.max(1, s2 / g);
          const base = 6; // similar plane numbers 6*s1^2 and 6*s2^2
          const a = base * s1 * s1, c = base * s1 * s2, b = base * s2 * s2;
          const d = s1 * s1, e = s1 * s2, fv = s2 * s2;
          const sc = Math.min(9, 410 / Math.max(1, a, b));
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `Podobná rovinná A=${a}, B=${b} (střední C=${c}) ⇒ zkráceně čtverce D=${d}, F=${fv} | A:B = ${d}:${fv} (${s1}²:${s2}²)!`,
            areaLegend: [{ group: 'A', label: `Podobná rovinná A=${a}, C=${c}, B=${b}` }, { group: 'C', label: `Nejmenší čtverce D=${d}, E=${e}, F=${fv}` }],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + a * sc, y: 95, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B2', label: 'B', x: x0 + b * sc, y: 195, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C', x: x0 + c * sc, y: 145, step: 2, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D', x: x0 + d * sc * 2, y: 270, step: 2, dx: 12, dy: 4 },
              { id: 'pt:E', key: 'E', x: x0 + e * sc * 2, y: 315, step: 2, dx: 12, dy: 4 },
              { id: 'pt:F', key: 'F', x: x0 + fv * sc * 2, y: 360, step: 2, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 95 }, b: { x: x0 + a * sc, y: 95 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 145 }, b: { x: x0 + c * sc, y: 145 }, step: 2 },
              { id: 'seg:B', a: { x: x0, y: 195 }, b: { x: x0 + b * sc, y: 195 }, step: 1 },
              { id: 'seg:D', a: { x: x0, y: 270 }, b: { x: x0 + d * sc * 2, y: 270 }, step: 2 },
              { id: 'seg:E', a: { x: x0, y: 315 }, b: { x: x0 + e * sc * 2, y: 315 }, step: 2 },
              { id: 'seg:F', a: { x: x0, y: 360 }, b: { x: x0 + fv * sc * 2, y: 360 }, step: 2 }
            ],
            angles: [],
            polygons: [
              bar(x0, 95, a * sc, 9, 'pA', 1, 'A'), bar(x0, 145, c * sc, 8, 'pC', 2, 'A'), bar(x0, 195, b * sc, 9, 'pB', 1, 'A'),
              bar(x0, 270, d * sc * 2, 8, 'pD', 2, 'C'), bar(x0, 315, e * sc * 2, 8, 'pE', 2, 'C'), bar(x0, 360, fv * sc * 2, 8, 'pF', 2, 'C')
            ]
          };
        }
      },

      'VIII.27': {
        defaults: { A2: { x: 145, y: 80 }, B2: { x: 345, y: 190 } },
        build(f) {
          const x0 = 65;
          const gcd = (a, b) => (b ? gcd(b, a % b) : a);
          let s1 = Math.max(1, Math.min(2, Math.round((f.A2.x - x0) / 55)));
          let s2 = Math.max(2, Math.min(3, Math.round((f.B2.x - x0) / 100)));
          const g = gcd(s1, s2); s1 = Math.max(1, s1 / g); s2 = Math.max(1, s2 / g);
          const base = 6;
          const a = base * s1 ** 3, c = base * s1 * s1 * s2, d = base * s1 * s2 * s2, b = base * s2 ** 3;
          const e = s1 ** 3, fv = s1 * s1 * s2, gv = s1 * s2 * s2, h = s2 ** 3;
          const sc = 410 / Math.max(1, a, b);
          const bar = (x, y, w, h0, id, step, grp) => ({ id, pts: [{ x, y: y - h0 }, { x: x + w, y: y - h0 }, { x: x + w, y: y + h0 }, { x, y: y + h0 }], step, areaGroup: grp });
          return {
            metrics: `Podobná prostorová A=${a}, B=${b} (C=${c}, D=${d}) ⇒ zkráceně krychle E=${e}, H=${h} | A:B = ${e}:${h} (${s1}³:${s2}³)!`,
            areaLegend: [{ group: 'A', label: `Podobná tělesová A=${a}, C=${c}, D=${d}, B=${b}` }, { group: 'C', label: `Nejmenší krychle E=${e}, F=${fv}, G=${gv}, H=${h}` }],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + a * sc, y: 80, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B2', label: 'B', x: x0 + b * sc, y: 190, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C', x: x0 + c * sc, y: 117, step: 2, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D', x: x0 + d * sc, y: 154, step: 2, dx: 12, dy: 4 },
              { id: 'pt:E', key: 'E', x: x0 + e * sc * 3, y: 255, step: 2, dx: 12, dy: 4 },
              { id: 'pt:F', key: 'F', x: x0 + fv * sc * 3, y: 295, step: 2, dx: 12, dy: 4 },
              { id: 'pt:G', key: 'G', x: x0 + gv * sc * 3, y: 335, step: 2, dx: 12, dy: 4 },
              { id: 'pt:H', key: 'H', x: x0 + h * sc * 3, y: 375, step: 2, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 80 }, b: { x: x0 + a * sc, y: 80 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 117 }, b: { x: x0 + c * sc, y: 117 }, step: 2 },
              { id: 'seg:D', a: { x: x0, y: 154 }, b: { x: x0 + d * sc, y: 154 }, step: 2 },
              { id: 'seg:B', a: { x: x0, y: 190 }, b: { x: x0 + b * sc, y: 190 }, step: 1 },
              { id: 'seg:E', a: { x: x0, y: 255 }, b: { x: x0 + e * sc * 3, y: 255 }, step: 2 },
              { id: 'seg:F', a: { x: x0, y: 295 }, b: { x: x0 + fv * sc * 3, y: 295 }, step: 2 },
              { id: 'seg:G', a: { x: x0, y: 335 }, b: { x: x0 + gv * sc * 3, y: 335 }, step: 2 },
              { id: 'seg:H', a: { x: x0, y: 375 }, b: { x: x0 + h * sc * 3, y: 375 }, step: 2 }
            ],
            angles: [],
            polygons: [
              bar(x0, 80, a * sc, 7, 'pA', 1, 'A'), bar(x0, 117, c * sc, 7, 'pC', 2, 'A'), bar(x0, 154, d * sc, 7, 'pD', 2, 'A'), bar(x0, 190, b * sc, 7, 'pB', 1, 'A'),
              bar(x0, 255, e * sc * 3, 7, 'pE', 2, 'C'), bar(x0, 295, fv * sc * 3, 7, 'pF', 2, 'C'), bar(x0, 335, gv * sc * 3, 7, 'pG', 2, 'C'), bar(x0, 375, h * sc * 3, 7, 'pH', 2, 'C')
            ]
          };
        }
      },
'IX.1': {
        defaults: { A2: { x: 185, y: 90 }, B2: { x: 245, y: 150 } },
        build(f) {
          const x0 = 65;
          const k = Math.max(1, Math.min(3, Math.round((f.A2.x - x0) / 55)));
          const m = Math.max(2, Math.min(4, Math.round((f.B2.x - x0) / 55)));
          const p = 2, q = 3;
          const a = (p * k) * (q * k), b = (p * m) * (q * m);
          const c = a * b, d = a * a, e = a * b;
          const rt = Math.round(Math.sqrt(c));
          const sc = Math.min(4.2, 410 / Math.max(1, c, d));
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `Podobná rovinná A=${a} (${p * k}×${q * k}), B=${b} (${p * m}×${q * m}) ⇒ C = A·B = ${c} = ${rt}² (čtverec!)`,
            areaLegend: [{ group: 'A', label: `Podobná A=${a}, B=${b}` }, { group: 'B', label: `Součin C = A·B = ${c} = ${rt}²` }, { group: 'C', label: `Čtverec D = A² = ${d}` }],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + Math.max(30, a * sc * 3), y: 90, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B2', label: 'B', x: x0 + Math.max(45, b * sc * 2), y: 150, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C', x: x0 + c * sc, y: 220, step: 2, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D', x: x0 + d * sc, y: 285, step: 2, dx: 12, dy: 4 },
              { id: 'pt:E', key: 'E', x: x0 + e * sc, y: 345, step: 2, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 90 }, b: { x: x0 + Math.max(30, a * sc * 3), y: 90 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 150 }, b: { x: x0 + Math.max(45, b * sc * 2), y: 150 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 220 }, b: { x: x0 + c * sc, y: 220 }, step: 2 },
              { id: 'seg:D', a: { x: x0, y: 285 }, b: { x: x0 + d * sc, y: 285 }, step: 2 },
              { id: 'seg:E', a: { x: x0, y: 345 }, b: { x: x0 + e * sc, y: 345 }, step: 2, cls: 'construction' }
            ],
            angles: [],
            polygons: [
              bar(x0, 90, Math.max(30, a * sc * 3), 8, 'pA', 1, 'A'), bar(x0, 150, Math.max(45, b * sc * 2), 8, 'pB', 1, 'A'),
              bar(x0, 220, c * sc, 10, 'pC', 2, 'B'), bar(x0, 285, d * sc, 9, 'pD', 2, 'C')
            ]
          };
        }
      },

      'IX.2': {
        defaults: { A2: { x: 165, y: 100 }, B2: { x: 255, y: 165 } },
        build(f) {
          const x0 = 65;
          const k = Math.max(1, Math.min(3, Math.round((f.A2.x - x0) / 50)));
          const m = Math.max(2, Math.min(4, Math.round((f.B2.x - x0) / 55)));
          const a = 6 * k * k, b = 6 * m * m, c = a * b, d = a * a;
          const rt = Math.round(Math.sqrt(c));
          const sc = Math.min(3.5, 405 / Math.max(1, c, d));
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `C = A·B = ${a}·${b} = ${c} = ${rt}² (čtverec) ⇒ A=${a}, B=${b} jsou podobná rovinná čísla (poměr ${k}²:${m}²)`,
            areaLegend: [{ group: 'A', label: `Čtverec C = ${c} = ${rt}²` }, { group: 'B', label: `Podobná A=${a}, B=${b}` }],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + Math.max(35, a * sc * 3), y: 100, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B2', label: 'B', x: x0 + Math.max(50, b * sc * 2), y: 165, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C', x: x0 + c * sc, y: 245, step: 2, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D', x: x0 + d * sc, y: 315, step: 2, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 100 }, b: { x: x0 + Math.max(35, a * sc * 3), y: 100 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 165 }, b: { x: x0 + Math.max(50, b * sc * 2), y: 165 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 245 }, b: { x: x0 + c * sc, y: 245 }, step: 2 },
              { id: 'seg:D', a: { x: x0, y: 315 }, b: { x: x0 + d * sc, y: 315 }, step: 2 }
            ],
            angles: [],
            polygons: [
              bar(x0, 100, Math.max(35, a * sc * 3), 9, 'pA', 1, 'B'), bar(x0, 165, Math.max(50, b * sc * 2), 9, 'pB', 1, 'B'),
              bar(x0, 245, c * sc, 11, 'pC', 2, 'A'), bar(x0, 315, d * sc, 8, 'pD', 2, 'C')
            ]
          };
        }
      },

      'IX.3': {
        defaults: { A2: { x: 185, y: 95 } },
        build(f) {
          const x0 = 65;
          const k = Math.max(2, Math.min(4, Math.round((f.A2.x - x0) / 55)));
          const a = k * k * k, b = a * a, c = k, d = k * k, e = k * k * k;
          const sc = Math.min(5, 405 / Math.max(1, b));
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `Krychle A = ${k}³ = ${a} ⇒ B = A² = ${b} = (${k}²)³ = ${d}³ (opět krychle!)`,
            areaLegend: [{ group: 'A', label: `Krychle A = ${k}³ = ${a}` }, { group: 'B', label: `B = A² = (${k}²)³ = ${b}` }],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + Math.max(35, a * sc * 4), y: 95, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B', x: x0 + b * sc, y: 175, step: 2, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C', x: x0 + c * 35, y: 245, step: 2, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D', x: x0 + d * 22, y: 300, step: 2, dx: 12, dy: 4 },
              { id: 'pt:E', key: 'E', x: x0 + Math.min(390, e * 12), y: 355, step: 2, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 95 }, b: { x: x0 + Math.max(35, a * sc * 4), y: 95 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 175 }, b: { x: x0 + b * sc, y: 175 }, step: 2 },
              { id: 'seg:C', a: { x: x0, y: 245 }, b: { x: x0 + c * 35, y: 245 }, step: 2 },
              { id: 'seg:D', a: { x: x0, y: 300 }, b: { x: x0 + d * 22, y: 300 }, step: 2 },
              { id: 'seg:E', a: { x: x0, y: 355 }, b: { x: x0 + Math.min(390, e * 12), y: 355 }, step: 2 }
            ],
            angles: [],
            polygons: [
              bar(x0, 95, Math.max(35, a * sc * 4), 10, 'pA', 1, 'A'), bar(x0, 175, b * sc, 11, 'pB', 2, 'B'),
              bar(x0, 245, c * 35, 7, 'pC', 2, 'C'), bar(x0, 300, d * 22, 7, 'pD', 2, 'C')
            ]
          };
        }
      },

      'IX.4': {
        defaults: { A2: { x: 165, y: 95 }, B2: { x: 245, y: 160 } },
        build(f) {
          const x0 = 65;
          const p = Math.max(2, Math.min(3, Math.round((f.A2.x - x0) / 50)));
          const q = Math.max(2, Math.min(4, Math.round((f.B2.x - x0) / 55)));
          const a = p * p * p, b = q * q * q, c = a * b, d = a * a;
          const sc = Math.min(3.2, 405 / Math.max(1, c, d));
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `Krychle A=${p}³=${a}, B=${q}³=${b} ⇒ C = A·B = ${c} = (${p * q})³ (krychle!)`,
            areaLegend: [{ group: 'A', label: `Krychle A=${a}, B=${b}` }, { group: 'B', label: `Součin C = (${p * q})³ = ${c}` }],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + Math.max(40, a * sc * 3), y: 95, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B2', label: 'B', x: x0 + Math.max(55, b * sc * 2), y: 160, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C', x: x0 + c * sc, y: 240, step: 2, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D', x: x0 + d * sc, y: 315, step: 2, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 95 }, b: { x: x0 + Math.max(40, a * sc * 3), y: 95 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 160 }, b: { x: x0 + Math.max(55, b * sc * 2), y: 160 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 240 }, b: { x: x0 + c * sc, y: 240 }, step: 2 },
              { id: 'seg:D', a: { x: x0, y: 315 }, b: { x: x0 + d * sc, y: 315 }, step: 2 }
            ],
            angles: [],
            polygons: [
              bar(x0, 95, Math.max(40, a * sc * 3), 9, 'pA', 1, 'A'), bar(x0, 160, Math.max(55, b * sc * 2), 9, 'pB', 1, 'A'),
              bar(x0, 240, c * sc, 11, 'pC', 2, 'B'), bar(x0, 315, d * sc, 8, 'pD', 2, 'C')
            ]
          };
        }
      },

      'IX.5': {
        defaults: { A2: { x: 165, y: 95 }, B2: { x: 245, y: 160 } },
        build(f) {
          const x0 = 65;
          const p = Math.max(2, Math.min(3, Math.round((f.A2.x - x0) / 50)));
          const q = Math.max(2, Math.min(4, Math.round((f.B2.x - x0) / 55)));
          const a = p * p * p, b = q * q * q, c = a * b, d = a * a;
          const sc = Math.min(3.2, 405 / Math.max(1, c, d));
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `A=${p}³=${a} (krychle) a C = A·B = ${c} = (${p * q})³ (krychle) ⇒ B = ${b} = ${q}³ je krychle!`,
            areaLegend: [{ group: 'A', label: `Krychle A=${a}, C=${c}` }, { group: 'B', label: `Vynucená krychle B=${b}=${q}³` }],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + Math.max(40, a * sc * 3), y: 95, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B2', label: 'B', x: x0 + Math.max(55, b * sc * 2), y: 160, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C', x: x0 + c * sc, y: 240, step: 2, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D', x: x0 + d * sc, y: 315, step: 2, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 95 }, b: { x: x0 + Math.max(40, a * sc * 3), y: 95 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 160 }, b: { x: x0 + Math.max(55, b * sc * 2), y: 160 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 240 }, b: { x: x0 + c * sc, y: 240 }, step: 2 },
              { id: 'seg:D', a: { x: x0, y: 315 }, b: { x: x0 + d * sc, y: 315 }, step: 2 }
            ],
            angles: [],
            polygons: [
              bar(x0, 95, Math.max(40, a * sc * 3), 9, 'pA', 1, 'A'), bar(x0, 160, Math.max(55, b * sc * 2), 9, 'pB', 1, 'B'),
              bar(x0, 240, c * sc, 11, 'pC', 2, 'A'), bar(x0, 315, d * sc, 8, 'pD', 2, 'C')
            ]
          };
        }
      },

      'IX.6': {
        defaults: { A2: { x: 185, y: 110 } },
        build(f) {
          const x0 = 65;
          const k = Math.max(2, Math.min(4, Math.round((f.A2.x - x0) / 55)));
          const a = k * k * k, b = a * a, c = a * b;
          const sc = Math.min(2.5, 405 / Math.max(1, b));
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `B = A² = ${b} = (${k * k})³ je krychle ⇒ A = ${a} = ${k}³ je také krychle! (C = A·B = A³ = ${c})`,
            areaLegend: [{ group: 'A', label: `B = A² = ${b} (krychle)` }, { group: 'B', label: `A = ${a} = ${k}³ (krychle)` }],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + Math.max(45, a * sc * 5), y: 110, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B', x: x0 + b * sc, y: 210, step: 2, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C', x: x0 + Math.min(405, b * sc * 1.15), y: 310, step: 2, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 110 }, b: { x: x0 + Math.max(45, a * sc * 5), y: 110 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 210 }, b: { x: x0 + b * sc, y: 210 }, step: 2 },
              { id: 'seg:C', a: { x: x0, y: 310 }, b: { x: x0 + Math.min(405, b * sc * 1.15), y: 310 }, step: 2 }
            ],
            angles: [],
            polygons: [
              bar(x0, 110, Math.max(45, a * sc * 5), 11, 'pA', 1, 'B'),
              bar(x0, 210, b * sc, 11, 'pB', 2, 'A'),
              bar(x0, 310, Math.min(405, b * sc * 1.15), 9, 'pC', 2, 'C')
            ]
          };
        }
      },

      'IX.7': {
        defaults: { A2: { x: 185, y: 90 }, B2: { x: 235, y: 150 } },
        build(f) {
          const x0 = 65;
          const d = Math.max(2, Math.min(4, Math.round((f.A2.x - x0) / 50)));
          const e = 3;
          const a = d * e;
          const b = Math.max(2, Math.min(6, Math.round((f.B2.x - x0) / 40)));
          const c = a * b;
          const sc = Math.min(6, 405 / Math.max(1, c));
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `Složené A = D·E = ${d}·${e} = ${a}, B = ${b} ⇒ C = A·B = ${d}·${e}·${b} = ${c} (tělesové číslo!)`,
            areaLegend: [{ group: 'A', label: `Složené A = ${d}·${e} = ${a}` }, { group: 'B', label: `Tělesové C = ${d}·${e}·${b} = ${c}` }],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + a * sc * 2, y: 90, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B2', label: 'B', x: x0 + b * 35, y: 150, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C', x: x0 + c * sc, y: 220, step: 2, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D', x: x0 + d * 35, y: 285, step: 2, dx: 12, dy: 4 },
              { id: 'pt:E', key: 'E', x: x0 + e * 35, y: 345, step: 2, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 90 }, b: { x: x0 + a * sc * 2, y: 90 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 150 }, b: { x: x0 + b * 35, y: 150 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 220 }, b: { x: x0 + c * sc, y: 220 }, step: 2 },
              { id: 'seg:D', a: { x: x0, y: 285 }, b: { x: x0 + d * 35, y: 285 }, step: 2 },
              { id: 'seg:E', a: { x: x0, y: 345 }, b: { x: x0 + e * 35, y: 345 }, step: 2 }
            ],
            angles: [],
            polygons: [
              bar(x0, 90, a * sc * 2, 9, 'pA', 1, 'A'), bar(x0, 150, b * 35, 8, 'pB', 1, 'C'),
              bar(x0, 220, c * sc, 11, 'pC', 2, 'B')
            ]
          };
        }
      },

      'IX.8': {
        defaults: { A2: { x: 145, y: 75 } },
        build(f) {
          const x0 = 65;
          const q = Math.max(2, Math.min(3, Math.round((f.A2.x - x0) / 40)));
          const vals = [q, q ** 2, q ** 3, q ** 4, q ** 5, q ** 6];
          const names = ['A', 'B', 'C', 'D', 'E', 'F'];
          const ys = [75, 130, 185, 240, 295, 350];
          const sc = 400 / vals[5];
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `1, ${vals.join(', ')} | Čtverce: B=${vals[1]}, D=${vals[3]}, F=${vals[5]} | Krychle: C=${vals[2]}, F=${vals[5]} (F je obojí!)`,
            areaLegend: [
              { group: 'A', label: `Čtverce (2.,4.,6.): B=${vals[1]}, D=${vals[3]}` },
              { group: 'B', label: `Krychle (3.): C=${vals[2]}` },
              { group: 'C', label: `Čtverec i krychle (6.): F=${vals[5]}` }
            ],
            points: names.map((nm, i) => ({
              id: `pt:${nm}`, key: i === 0 ? 'A2' : nm, label: nm,
              x: x0 + Math.max(22, vals[i] * sc), y: ys[i], draggable: i === 0, step: i < 2 ? 1 : 2, dx: 12, dy: 4
            })),
            circles: [],
            segments: names.map((nm, i) => ({
              id: `seg:${nm}`, a: { x: x0, y: ys[i] }, b: { x: x0 + Math.max(22, vals[i] * sc), y: ys[i] }, step: i < 2 ? 1 : 2
            })),
            angles: [],
            polygons: [
              bar(x0, ys[1], Math.max(22, vals[1] * sc), 9, 'pB', 2, 'A'),
              bar(x0, ys[2], Math.max(22, vals[2] * sc), 9, 'pC', 2, 'B'),
              bar(x0, ys[3], Math.max(22, vals[3] * sc), 9, 'pD', 2, 'A'),
              bar(x0, ys[5], Math.max(22, vals[5] * sc), 10, 'pF', 2, 'C')
            ]
          };
        }
      },

      'IX.9': {
        defaults: { A2: { x: 165, y: 75 } },
        build(f) {
          const x0 = 65;
          const k = Math.max(2, Math.min(3, Math.round((f.A2.x - x0) / 50)));
          const a = k * k;
          const vals = [a, a ** 2, a ** 3, a ** 4, a ** 5, a ** 6];
          const names = ['A', 'B', 'C', 'D', 'E', 'F'];
          const ys = [75, 130, 185, 240, 295, 350];
          const logMax = Math.log(vals[5]);
          const wOf = v => Math.max(28, (Math.log(v) / logMax) * 400);
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `A = ${k}² = ${a} (čtverec) ⇒ VŠECHNY členy ${vals.slice(0, 4).join(', ')}, … jsou čtverce (${k}², ${k}⁴, ${k}⁶, ${k}⁸, …)!`,
            areaLegend: [{ group: 'A', label: `Základní čtverec A = ${a}` }, { group: 'B', label: `Všechny další mocniny jsou čtverce` }],
            points: names.map((nm, i) => ({
              id: `pt:${nm}`, key: i === 0 ? 'A2' : nm, label: nm,
              x: x0 + wOf(vals[i]), y: ys[i], draggable: i === 0, step: i === 0 ? 1 : 2, dx: 12, dy: 4
            })),
            circles: [],
            segments: names.map((nm, i) => ({
              id: `seg:${nm}`, a: { x: x0, y: ys[i] }, b: { x: x0 + wOf(vals[i]), y: ys[i] }, step: i === 0 ? 1 : 2
            })),
            angles: [],
            polygons: names.map((nm, i) => bar(x0, ys[i], wOf(vals[i]), 8, 'p' + nm, i === 0 ? 1 : 2, i === 0 ? 'A' : 'B'))
          };
        }
      },

      'IX.10': {
        defaults: { A2: { x: 145, y: 75 } },
        build(f) {
          const x0 = 65;
          const q = [2, 3, 5][Math.max(0, Math.min(2, Math.round((f.A2.x - x0) / 50) - 1))];
          const vals = [q, q ** 2, q ** 3, q ** 4, q ** 5, q ** 6];
          const names = ['A', 'B', 'C', 'D', 'E', 'F'];
          const ys = [75, 130, 185, 240, 295, 350];
          const logMax = Math.log(vals[5]);
          const wOf = v => Math.max(28, (Math.log(v) / logMax) * 400);
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `A = ${q} (není čtverec ani krychle) ⇒ čtverce JEN B=${vals[1]}, D=${vals[3]}, F=${vals[5]}; krychle JEN C=${vals[2]}, F=${vals[5]}`,
            areaLegend: [{ group: 'A', label: `Pouze sudé mocniny čtverce (B, D, F)` }, { group: 'D', label: `Nečtverce (A, C, E)` }],
            points: names.map((nm, i) => ({
              id: `pt:${nm}`, key: i === 0 ? 'A2' : nm, label: nm,
              x: x0 + wOf(vals[i]), y: ys[i], draggable: i === 0, step: i === 0 ? 1 : 2, dx: 12, dy: 4
            })),
            circles: [],
            segments: names.map((nm, i) => ({
              id: `seg:${nm}`, a: { x: x0, y: ys[i] }, b: { x: x0 + wOf(vals[i]), y: ys[i] }, step: i === 0 ? 1 : 2
            })),
            angles: [],
            polygons: names.map((nm, i) => bar(x0, ys[i], wOf(vals[i]), 8, 'p' + nm, i === 0 ? 1 : 2, i % 2 === 1 ? 'A' : 'D'))
          };
        }
      },

      'IX.11': {
        defaults: { A2: { x: 145, y: 120 } },
        build(f) {
          const x0 = 65;
          const q = Math.max(2, Math.min(3, Math.round((f.A2.x - x0) / 40)));
          const e = 1, a = q, b = q ** 2, c = q ** 3, d = q ** 4;
          const sc = 390 / d;
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `1, A=${a}, B=${b}, C=${c}, D=${d} ⇒ B·B = ${b}·${b} = ${d} = D a A·C = ${a}·${c} = ${d} = D (aᵐ·aⁿ = aᵐ⁺ⁿ)`,
            areaLegend: [{ group: 'A', label: `Dělící člen B = ${b}` }, { group: 'B', label: `Dělený člen D = B·B = ${d}` }],
            points: [
              { id: 'pt:E', key: 'E', x: x0 + Math.max(14, e * sc), y: 70, step: 2, dx: 12, dy: 4 },
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + Math.max(26, a * sc), y: 125, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B', x: x0 + Math.max(45, b * sc), y: 190, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C', x: x0 + Math.max(95, c * sc), y: 260, step: 1, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D', x: x0 + d * sc, y: 335, step: 1, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:E', a: { x: x0, y: 70 }, b: { x: x0 + Math.max(14, e * sc), y: 70 }, step: 2 },
              { id: 'seg:A', a: { x: x0, y: 125 }, b: { x: x0 + Math.max(26, a * sc), y: 125 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 190 }, b: { x: x0 + Math.max(45, b * sc), y: 190 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 260 }, b: { x: x0 + Math.max(95, c * sc), y: 260 }, step: 1 },
              { id: 'seg:D', a: { x: x0, y: 335 }, b: { x: x0 + d * sc, y: 335 }, step: 1 }
            ],
            angles: [],
            polygons: [
              bar(x0, 190, Math.max(45, b * sc), 9, 'pB', 1, 'A'),
              bar(x0, 335, d * sc, 11, 'pD', 1, 'B')
            ]
          };
        }
      },

      'IX.12': {
        defaults: { A2: { x: 165, y: 80 } },
        build(f) {
          const x0 = 65;
          const base = [6, 10, 12][Math.max(0, Math.min(2, Math.round((f.A2.x - x0) / 50) - 1))];
          const e = 2; // prime dividing base
          const a = base, b = base * base, c = base ** 3, d = base ** 4;
          const fv = d / e, gv = c / e, h = b / e;
          const logM = Math.log(d);
          const wOf = v => Math.max(22, (Math.log(Math.max(2, v)) / logM) * 390);
          const bar = (x, y, w, h0, id, step, grp) => ({ id, pts: [{ x, y: y - h0 }, { x: x + w, y: y - h0 }, { x: x + w, y: y + h0 }, { x, y: y + h0 }], step, areaGroup: grp });
          return {
            metrics: `Prvočíslo E=${e} dělí D=${base}⁴=${d} ⇒ sestup: E|C=${c}, E|B=${b}, tedy E=${e} dělí A=${a}!`,
            areaLegend: [{ group: 'A', label: `Prvočíslo E = ${e}` }, { group: 'B', label: `Posloupnost A=${a}, B=${b}, C=${c}, D=${d}` }],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + wOf(a), y: 75, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B', x: x0 + wOf(b), y: 120, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C', x: x0 + wOf(c), y: 165, step: 1, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D', x: x0 + wOf(d), y: 210, step: 1, dx: 12, dy: 4 },
              { id: 'pt:E', key: 'E', x: x0 + wOf(e), y: 265, step: 1, dx: 12, dy: 4 },
              { id: 'pt:F', key: 'F', x: x0 + wOf(fv), y: 310, step: 2, dx: 12, dy: 4 },
              { id: 'pt:G', key: 'G', x: x0 + wOf(gv), y: 350, step: 2, dx: 12, dy: 4 },
              { id: 'pt:H', key: 'H', x: x0 + wOf(h), y: 385, step: 2, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 75 }, b: { x: x0 + wOf(a), y: 75 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 120 }, b: { x: x0 + wOf(b), y: 120 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 165 }, b: { x: x0 + wOf(c), y: 165 }, step: 1 },
              { id: 'seg:D', a: { x: x0, y: 210 }, b: { x: x0 + wOf(d), y: 210 }, step: 1 },
              { id: 'seg:E', a: { x: x0, y: 265 }, b: { x: x0 + wOf(e), y: 265 }, step: 1 },
              { id: 'seg:F', a: { x: x0, y: 310 }, b: { x: x0 + wOf(fv), y: 310 }, step: 2, cls: 'construction' },
              { id: 'seg:G', a: { x: x0, y: 350 }, b: { x: x0 + wOf(gv), y: 350 }, step: 2, cls: 'construction' },
              { id: 'seg:H', a: { x: x0, y: 385 }, b: { x: x0 + wOf(h), y: 385 }, step: 2, cls: 'construction' }
            ],
            angles: [],
            polygons: [
              bar(x0, 75, wOf(a), 7, 'pA', 1, 'B'), bar(x0, 210, wOf(d), 8, 'pD', 1, 'B'), bar(x0, 265, wOf(e), 8, 'pE', 1, 'A')
            ]
          };
        }
      },

      'IX.13': {
        defaults: { A2: { x: 145, y: 75 } },
        build(f) {
          const x0 = 65;
          const p = [2, 3, 5][Math.max(0, Math.min(2, Math.round((f.A2.x - x0) / 50) - 1))];
          const a = p, b = p * p, c = p ** 3, d = p ** 4;
          const logM = Math.log(d);
          const wOf = v => Math.max(24, (Math.log(Math.max(2, v)) / logM) * 390);
          const bar = (x, y, w, h0, id, step, grp) => ({ id, pts: [{ x, y: y - h0 }, { x: x + w, y: y - h0 }, { x: x + w, y: y + h0 }, { x, y: y + h0 }], step, areaGroup: grp });
          return {
            metrics: `Prvočíslo A=${p} ⇒ jediní vlastní dělitelé D=${p}⁴=${d} jsou A=${a}, B=${b}, C=${c} (žádné jiné E neexistuje!)`,
            areaLegend: [{ group: 'A', label: `Mocniny prvočísla ${p}: ${a}, ${b}, ${c}, ${d}` }, { group: 'D', label: `Hypotetický dělitel E (spor)` }],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + wOf(a), y: 75, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B', x: x0 + wOf(b), y: 120, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C', x: x0 + wOf(c), y: 165, step: 1, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D', x: x0 + wOf(d), y: 210, step: 1, dx: 12, dy: 4 },
              { id: 'pt:E', key: 'E', x: x0 + wOf(b) * 0.85, y: 265, step: 2, dx: 12, dy: 4 },
              { id: 'pt:F', key: 'F', x: x0 + wOf(c) * 0.75, y: 305, step: 2, dx: 12, dy: 4 },
              { id: 'pt:G', key: 'G', x: x0 + wOf(b) * 0.65, y: 345, step: 2, dx: 12, dy: 4 },
              { id: 'pt:H', key: 'H', x: x0 + wOf(a) * 0.9, y: 385, step: 2, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 75 }, b: { x: x0 + wOf(a), y: 75 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 120 }, b: { x: x0 + wOf(b), y: 120 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 165 }, b: { x: x0 + wOf(c), y: 165 }, step: 1 },
              { id: 'seg:D', a: { x: x0, y: 210 }, b: { x: x0 + wOf(d), y: 210 }, step: 1 },
              { id: 'seg:E', a: { x: x0, y: 265 }, b: { x: x0 + wOf(b) * 0.85, y: 265 }, step: 2, cls: 'hypothetical' },
              { id: 'seg:F', a: { x: x0, y: 305 }, b: { x: x0 + wOf(c) * 0.75, y: 305 }, step: 2, cls: 'hypothetical' },
              { id: 'seg:G', a: { x: x0, y: 345 }, b: { x: x0 + wOf(b) * 0.65, y: 345 }, step: 2, cls: 'hypothetical' },
              { id: 'seg:H', a: { x: x0, y: 385 }, b: { x: x0 + wOf(a) * 0.9, y: 385 }, step: 2, cls: 'hypothetical' }
            ],
            angles: [],
            polygons: [
              bar(x0, 75, wOf(a), 7, 'pA', 1, 'A'), bar(x0, 120, wOf(b), 7, 'pB', 1, 'A'),
              bar(x0, 165, wOf(c), 7, 'pC', 1, 'A'), bar(x0, 210, wOf(d), 8, 'pD', 1, 'A'),
              bar(x0, 265, wOf(b) * 0.85, 7, 'pE', 2, 'D')
            ]
          };
        }
      },

      'IX.14': {
        defaults: { B2: { x: 135, y: 135 }, C2: { x: 165, y: 185 }, D2: { x: 205, y: 235 } },
        build(f) {
          const x0 = 65;
          const primes = [2, 3, 5, 7, 11];
          const pick = (x, defIdx) => primes[Math.max(0, Math.min(4, Math.round((x - x0) / 35) - 1))] ?? primes[defIdx];
          const b = pick(f.B2.x, 0), c = pick(f.C2.x, 1), d = pick(f.D2.x, 2);
          const gcd = (x, y) => (y ? gcd(y, x % y) : x);
          const lcm = (x, y) => (x * y) / gcd(x, y);
          const a = lcm(lcm(b, c), d);
          const e = primes.find(p => p !== b && p !== c && p !== d) || 13;
          const sc = Math.min(11, 400 / Math.max(1, a));
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `Prvočísla B=${b}, C=${c}, D=${d} ⇒ A = nsn(${b},${c},${d}) = ${a} | Jiné prvočíslo E=${e} nedělí A (${a} mod ${e} = ${a % e})!`,
            areaLegend: [
              { group: 'A', label: `Nejmenší násobek A = ${a}` },
              { group: 'B', label: `Prvočíselní dělitelé B=${b}, C=${c}, D=${d}` },
              { group: 'D', label: `Cizí prvočíslo E=${e} (spor: F < A)` }
            ],
            points: [
              { id: 'pt:A', key: 'A', x: x0 + a * sc, y: 80, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B2', label: 'B', x: x0 + Math.max(24, b * 24), y: 135, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C2', label: 'C', x: x0 + Math.max(24, c * 24), y: 185, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D2', label: 'D', x: x0 + Math.max(24, d * 24), y: 235, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:E', key: 'E', x: x0 + Math.max(24, e * 20), y: 295, step: 2, dx: 12, dy: 4 },
              { id: 'pt:F', key: 'F', x: x0 + Math.max(40, (a * sc) * 0.55), y: 350, step: 2, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 80 }, b: { x: x0 + a * sc, y: 80 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 135 }, b: { x: x0 + Math.max(24, b * 24), y: 135 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 185 }, b: { x: x0 + Math.max(24, c * 24), y: 185 }, step: 1 },
              { id: 'seg:D', a: { x: x0, y: 235 }, b: { x: x0 + Math.max(24, d * 24), y: 235 }, step: 1 },
              { id: 'seg:E', a: { x: x0, y: 295 }, b: { x: x0 + Math.max(24, e * 20), y: 295 }, step: 2, cls: 'hypothetical' },
              { id: 'seg:F', a: { x: x0, y: 350 }, b: { x: x0 + Math.max(40, (a * sc) * 0.55), y: 350 }, step: 2, cls: 'hypothetical' }
            ],
            angles: [],
            polygons: [
              bar(x0, 80, a * sc, 10, 'pA', 1, 'A'),
              bar(x0, 135, Math.max(24, b * 24), 7, 'pB', 1, 'B'),
              bar(x0, 185, Math.max(24, c * 24), 7, 'pC', 1, 'B'),
              bar(x0, 235, Math.max(24, d * 24), 7, 'pD', 1, 'B'),
              bar(x0, 295, Math.max(24, e * 20), 7, 'pE', 2, 'D')
            ]
          };
        }
      },

      'IX.15': {
        defaults: { E: { x: 165, y: 295 }, F: { x: 255, y: 295 } },
        build(f) {
          const x0 = 65;
          const gcd = (a, b) => (b ? gcd(b, a % b) : a);
          let p = Math.max(2, Math.min(5, Math.round((f.E.x - x0) / 40)));
          let q = Math.max(2, Math.min(5, Math.round((f.F.x - f.E.x) / 35)));
          const g = gcd(p, q); p /= g; q /= g;
          const a = p * p, b = p * q, c = q * q;
          const sc = Math.min(13, 395 / Math.max(1, a, b, c));
          const u = 38;
          const D = { x: x0, y: 295 }, E = { x: x0 + p * u, y: 295 }, F = { x: x0 + (p + q) * u, y: 295 };
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `DE=${p}, EF=${q} ⇒ A=${a}, B=${b}, C=${c} | nsd(A+B,C)=${gcd(a + b, c)}, nsd(B+C,A)=${gcd(b + c, a)}, nsd(A+C,B)=${gcd(a + c, b)}`,
            areaLegend: [{ group: 'A', label: `Nejmenší trojice A=${a}, B=${b}, C=${c}` }, { group: 'B', label: `Součet DF = DE+EF = ${p + q}` }],
            points: [
              { id: 'pt:A', key: 'A', x: x0 + a * sc, y: 90, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B', x: x0 + b * sc, y: 150, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C', x: x0 + c * sc, y: 210, step: 1, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D', ...D, step: 1, dx: -10, dy: 16 },
              { id: 'pt:E', key: 'E', ...E, draggable: true, step: 1, dx: 0, dy: -12 },
              { id: 'pt:F', key: 'F', ...F, draggable: true, step: 1, dx: 10, dy: 16 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 90 }, b: { x: x0 + a * sc, y: 90 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 150 }, b: { x: x0 + b * sc, y: 150 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 210 }, b: { x: x0 + c * sc, y: 210 }, step: 1 },
              { id: 'seg:DE', a: D, b: E, step: 1 },
              { id: 'seg:EF', a: E, b: F, step: 1 },
              { id: 'seg:DF', a: D, b: F, step: 2, cls: 'construction' }
            ],
            angles: [],
            polygons: [
              bar(x0, 90, a * sc, 8, 'pA', 1, 'A'), bar(x0, 150, b * sc, 8, 'pB', 1, 'A'),
              bar(x0, 210, c * sc, 8, 'pC', 1, 'A'), bar(x0, 295, (p + q) * u, 9, 'pDF', 2, 'B')
            ]
          };
        }
      },

      'IX.16': {
        defaults: { A2: { x: 185, y: 110 }, B2: { x: 265, y: 195 } },
        build(f) {
          const x0 = 65, u = 35;
          const gcd = (a, b) => (b ? gcd(b, a % b) : a);
          const a = Math.max(2, Math.min(8, Math.round((f.A2.x - x0) / u)));
          const b = Math.max(2, Math.min(9, Math.round((f.B2.x - x0) / u)));
          const g = gcd(a, b);
          const cVal = (b * b) / a;
          const ok = Number.isInteger(cVal);
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `A=${a}, B=${b} (nsd=${g}) ⇒ B²/A = ${b * b}/${a} = ${ok ? cVal + ' ∈ ℕ' : cVal.toFixed(2) + ' ∉ ℕ (neexistuje v ℕ!)'}`,
            areaLegend: [{ group: 'A', label: `Nesoudělná A=${a}, B=${b}` }, { group: 'D', label: `Hypotetické C = B²/A (${ok ? 'celé' : 'necelé!'})` }],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + a * u, y: 110, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B2', label: 'B', x: x0 + b * u, y: 195, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C', x: x0 + Math.min(400, cVal * u * 0.7), y: 290, step: 2, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 110 }, b: { x: x0 + a * u, y: 110 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 195 }, b: { x: x0 + b * u, y: 195 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 290 }, b: { x: x0 + Math.min(400, cVal * u * 0.7), y: 290 }, step: 2, cls: ok ? '' : 'hypothetical' }
            ],
            angles: [],
            polygons: [
              bar(x0, 110, a * u, 10, 'pA', 1, 'A'), bar(x0, 195, b * u, 10, 'pB', 1, 'A'),
              bar(x0, 290, Math.min(400, cVal * u * 0.7), 9, 'pC', 2, ok ? 'B' : 'D')
            ]
          };
        }
      },

      'IX.17': {
        defaults: { A2: { x: 145, y: 80 }, D2: { x: 205, y: 260 } },
        build(f) {
          const x0 = 65;
          const gcd = (a, b) => (b ? gcd(b, a % b) : a);
          let p = Math.max(2, Math.min(3, Math.round((f.A2.x - x0) / 40)));
          let q = Math.max(3, Math.min(5, Math.round((f.D2.x - x0) / 40)));
          const g = gcd(p, q); p /= g; q /= g;
          if (p === 1) p = 2;
          const a = p ** 3, b = p * p * q, c = p * q * q, d = q ** 3, eVal = (q ** 4) / p;
          const sc = Math.min(6, 395 / Math.max(1, eVal, d));
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `A=${a}, B=${b}, C=${c}, D=${d} (nsd(A,D)=${gcd(a, d)}) ⇒ další člen E = D·q/p = ${eVal.toFixed(2)} ∉ ℕ!`,
            areaLegend: [{ group: 'A', label: `Řada A=${a}, B=${b}, C=${c}, D=${d}` }, { group: 'D', label: `Hypotetický E = ${eVal.toFixed(2)} ∉ ℕ` }],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + Math.max(25, a * sc), y: 80, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B', x: x0 + Math.max(35, b * sc), y: 140, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C', x: x0 + Math.max(55, c * sc), y: 200, step: 1, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D2', label: 'D', x: x0 + Math.max(80, d * sc), y: 260, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:E', key: 'E', x: x0 + eVal * sc, y: 330, step: 2, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 80 }, b: { x: x0 + Math.max(25, a * sc), y: 80 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 140 }, b: { x: x0 + Math.max(35, b * sc), y: 140 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 200 }, b: { x: x0 + Math.max(55, c * sc), y: 200 }, step: 1 },
              { id: 'seg:D', a: { x: x0, y: 260 }, b: { x: x0 + Math.max(80, d * sc), y: 260 }, step: 1 },
              { id: 'seg:E', a: { x: x0, y: 330 }, b: { x: x0 + eVal * sc, y: 330 }, step: 2, cls: 'hypothetical' }
            ],
            angles: [],
            polygons: [
              bar(x0, 80, Math.max(25, a * sc), 8, 'pA', 1, 'A'), bar(x0, 260, Math.max(80, d * sc), 8, 'pD', 1, 'A'),
              bar(x0, 330, eVal * sc, 9, 'pE', 2, 'D')
            ]
          };
        }
      },

      'IX.18': {
        defaults: { A2: { x: 185, y: 95 }, B2: { x: 245, y: 165 } },
        build(f) {
          const x0 = 65, u = 30;
          const a = Math.max(2, Math.min(9, Math.round((f.A2.x - x0) / u)));
          const b = Math.max(2, Math.min(9, Math.round((f.B2.x - x0) / u)));
          const c = b * b;
          const ok = c % a === 0;
          const d = ok ? c / a : c / a;
          const sc = Math.min(10, 395 / Math.max(1, c, d));
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `A=${a}, B=${b} ⇒ C = B² = ${c} | ${ok ? `A dělí C ⇒ třetí úměrná D = ${d} (${a}:${b}=${b}:${d})` : `A nedělí B² (${c} mod ${a} = ${c % a}) ⇒ neexistuje v ℕ!`}`,
            areaLegend: [{ group: 'A', label: `Daná A=${a}, B=${b}` }, { group: ok ? 'B' : 'D', label: ok ? `Třetí úměrná D = ${d}` : `Neexistuje (${c}/${a} ∉ ℕ)` }],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + a * u, y: 95, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B2', label: 'B', x: x0 + b * u, y: 165, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C', x: x0 + c * sc, y: 240, step: 2, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D', x: x0 + Math.min(395, d * sc * 2), y: 315, step: 2, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 95 }, b: { x: x0 + a * u, y: 95 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 165 }, b: { x: x0 + b * u, y: 165 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 240 }, b: { x: x0 + c * sc, y: 240 }, step: 2 },
              { id: 'seg:D', a: { x: x0, y: 315 }, b: { x: x0 + Math.min(395, d * sc * 2), y: 315 }, step: 2, cls: ok ? '' : 'hypothetical' }
            ],
            angles: [],
            polygons: [
              bar(x0, 95, a * u, 9, 'pA', 1, 'A'), bar(x0, 165, b * u, 9, 'pB', 1, 'A'),
              bar(x0, 240, c * sc, 8, 'pC', 2, 'C'), bar(x0, 315, Math.min(395, d * sc * 2), 10, 'pD', 2, ok ? 'B' : 'D')
            ]
          };
        }
      },

      'IX.19': {
        defaults: { A2: { x: 155, y: 80 }, B2: { x: 245, y: 140 }, C2: { x: 215, y: 200 } },
        build(f) {
          const x0 = 65, u = 30;
          const a = Math.max(2, Math.min(8, Math.round((f.A2.x - x0) / u)));
          const b = Math.max(2, Math.min(9, Math.round((f.B2.x - x0) / u)));
          const c = Math.max(2, Math.min(9, Math.round((f.C2.x - x0) / u)));
          const e = b * c;
          const ok = e % a === 0;
          const d = e / a;
          const sc = Math.min(9, 395 / Math.max(1, e, d));
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `A=${a}, B=${b}, C=${c} ⇒ E = B·C = ${e} | ${ok ? `A|E ⇒ čtvrtá úměrná D = ${d} (${a}:${b}=${c}:${d})` : `A ∤ B·C (${e} mod ${a} = ${e % a}) ⇒ neexistuje!`}`,
            areaLegend: [{ group: 'A', label: `Daná A=${a}, B=${b}, C=${c}` }, { group: ok ? 'B' : 'D', label: ok ? `Čtvrtá úměrná D = ${d}` : `Neexistuje (${e}/${a} ∉ ℕ)` }],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + a * u, y: 80, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B2', label: 'B', x: x0 + b * u, y: 140, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C2', label: 'C', x: x0 + c * u, y: 200, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:E', key: 'E', x: x0 + e * sc, y: 270, step: 2, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D', x: x0 + Math.min(395, d * sc * 2), y: 340, step: 2, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 80 }, b: { x: x0 + a * u, y: 80 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 140 }, b: { x: x0 + b * u, y: 140 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 200 }, b: { x: x0 + c * u, y: 200 }, step: 1 },
              { id: 'seg:E', a: { x: x0, y: 270 }, b: { x: x0 + e * sc, y: 270 }, step: 2 },
              { id: 'seg:D', a: { x: x0, y: 340 }, b: { x: x0 + Math.min(395, d * sc * 2), y: 340 }, step: 2, cls: ok ? '' : 'hypothetical' }
            ],
            angles: [],
            polygons: [
              bar(x0, 80, a * u, 8, 'pA', 1, 'A'), bar(x0, 140, b * u, 8, 'pB', 1, 'A'), bar(x0, 200, c * u, 8, 'pC', 1, 'A'),
              bar(x0, 270, e * sc, 8, 'pE', 2, 'C'), bar(x0, 340, Math.min(395, d * sc * 2), 10, 'pD', 2, ok ? 'B' : 'D')
            ]
          };
        }
      },

      'IX.20': {
        defaults: { A2: { x: 115, y: 75 }, B2: { x: 145, y: 120 }, C2: { x: 185, y: 165 } },
        build(f) {
          const x0 = 65;
          const primes = [2, 3, 5, 7, 11, 13];
          const pick = (x, idx) => primes[Math.max(0, Math.min(5, Math.round((x - x0) / 32) - 1))] ?? primes[idx];
          const a = pick(f.A2.x, 0), b = pick(f.B2.x, 1), c = pick(f.C2.x, 2);
          const gcd = (x, y) => (y ? gcd(y, x % y) : x);
          const lcm = (x, y) => (x * y) / gcd(x, y);
          const de = lcm(lcm(a, b), c);
          const ef = de + 1;
          const smallestFactor = (n) => {
            for (let k = 2; k * k <= n; k++) if (n % k === 0) return k;
            return n;
          };
          const g = smallestFactor(ef);
          const isPrimeEF = (g === ef);
          const sc = Math.min(8, 360 / Math.max(1, ef));
          const D = { x: x0, y: 235 }, E = { x: x0 + de * sc, y: 235 }, F = { x: x0 + ef * sc + 14, y: 235 };
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `Prvočísla A=${a}, B=${b}, C=${c} ⇒ DE = nsn = ${de}, EF = DE + 1 = ${ef} | ${isPrimeEF ? `EF=${ef} JE nové prvočíslo!` : `EF=${ef} je složené ⇒ nový prvočíselný dělitel G = ${g}!`}`,
            areaLegend: [
              { group: 'A', label: `Daná prvočísla A=${a}, B=${b}, C=${c}` },
              { group: 'B', label: `DE = ${de}, jednotka DF = 1 ⇒ EF = ${ef}` },
              { group: 'C', label: `Nové prvočíslo ${isPrimeEF ? 'EF = ' + ef : 'G = ' + g}` }
            ],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + Math.max(24, a * 20), y: 75, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B2', label: 'B', x: x0 + Math.max(24, b * 20), y: 120, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C2', label: 'C', x: x0 + Math.max(24, c * 20), y: 165, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D', ...D, step: 2, dx: -10, dy: 16 },
              { id: 'pt:E', key: 'E', ...E, step: 2, dx: 0, dy: -12 },
              { id: 'pt:F', key: 'F', ...F, step: 2, dx: 10, dy: 16 },
              { id: 'pt:G', key: 'G', x: x0 + Math.max(30, Math.min(360, g * 18)), y: 320, step: 4, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 75 }, b: { x: x0 + Math.max(24, a * 20), y: 75 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 120 }, b: { x: x0 + Math.max(24, b * 20), y: 120 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 165 }, b: { x: x0 + Math.max(24, c * 20), y: 165 }, step: 1 },
              { id: 'seg:DE', a: D, b: E, step: 2 },
              { id: 'seg:DF', a: E, b: F, step: 2, cls: 'construction' },
              { id: 'seg:EF', a: D, b: F, step: 2 },
              { id: 'seg:G', a: { x: x0, y: 320 }, b: { x: x0 + Math.max(30, Math.min(360, g * 18)), y: 320 }, step: 4 }
            ],
            angles: [],
            polygons: [
              bar(x0, 75, Math.max(24, a * 20), 7, 'pA', 1, 'A'),
              bar(x0, 120, Math.max(24, b * 20), 7, 'pB', 1, 'A'),
              bar(x0, 165, Math.max(24, c * 20), 7, 'pC', 1, 'A'),
              bar(x0, 235, de * sc, 9, 'pDE', 2, 'B'),
              bar(E.x, 235, F.x - E.x, 9, 'pDF', 2, 'C'),
              bar(x0, 320, Math.max(30, Math.min(360, g * 18)), 10, 'pG', 4, 'C')
            ]
          };
        }
      },

      'IX.21': {
        defaults: { B: { x: 145, y: 200 }, C: { x: 245, y: 200 }, D: { x: 325, y: 200 }, E: { x: 425, y: 200 } },
        build(f) {
          const x0 = 55, y = 200, u = 18;
          const evenSnap = (v, lo) => Math.max(lo, 2 * Math.round(v / 2));
          const ab = evenSnap(Math.round((f.B.x - x0) / u), 2);
          const bc = evenSnap(Math.round((f.C.x - f.B.x) / u), 2);
          const cd = evenSnap(Math.round((f.D.x - f.C.x) / u), 2);
          const de = evenSnap(Math.round((f.E.x - f.D.x) / u), 2);
          const tot = ab + bc + cd + de;
          const sc = Math.min(20, 420 / Math.max(1, tot));
          const A = { x: x0, y }, B = { x: x0 + ab * sc, y }, C = { x: B.x + bc * sc, y }, D = { x: C.x + cd * sc, y }, E = { x: D.x + de * sc, y };
          const bar = (p1, p2, id, grp) => ({ id, pts: [{ x: p1.x, y: y - 12 }, { x: p2.x, y: y - 12 }, { x: p2.x, y: y + 12 }, { x: p1.x, y: y + 12 }], step: 1, areaGroup: grp });
          return {
            metrics: `Sudá: AB=${ab}, BC=${bc}, CD=${cd}, DE=${de} ⇒ celek AE = ${tot} = 2 · ${tot / 2} (SUDÉ!)`,
            areaLegend: [{ group: 'A', label: `Sudé sčítance AB=${ab}, CD=${cd}` }, { group: 'B', label: `Sudé sčítance BC=${bc}, DE=${de}` }],
            points: [
              { id: 'pt:A', key: 'A', ...A, step: 1, dx: 0, dy: 24 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: 0, dy: -20 },
              { id: 'pt:C', key: 'C', ...C, draggable: true, step: 1, dx: 0, dy: 24 },
              { id: 'pt:D', key: 'D', ...D, draggable: true, step: 1, dx: 0, dy: -20 },
              { id: 'pt:E', key: 'E', ...E, draggable: true, step: 1, dx: 0, dy: 24 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:BC', a: B, b: C, step: 1 },
              { id: 'seg:CD', a: C, b: D, step: 1 },
              { id: 'seg:DE', a: D, b: E, step: 1 },
              { id: 'seg:AE', a: { x: A.x, y: y + 48 }, b: { x: E.x, y: y + 48 }, step: 2 }
            ],
            angles: [],
            polygons: [bar(A, B, 'pAB', 'A'), bar(B, C, 'pBC', 'B'), bar(C, D, 'pCD', 'A'), bar(D, E, 'pDE', 'B')]
          };
        }
      },

      'IX.22': {
        defaults: { B: { x: 145, y: 200 }, C: { x: 245, y: 200 }, D: { x: 335, y: 200 }, E: { x: 425, y: 200 } },
        build(f) {
          const x0 = 55, y = 200, u = 18;
          const oddSnap = (v) => Math.max(3, 2 * Math.floor(Math.max(1, v) / 2) + 1);
          const ab = oddSnap(Math.round((f.B.x - x0) / u));
          const bc = oddSnap(Math.round((f.C.x - f.B.x) / u));
          const cd = oddSnap(Math.round((f.D.x - f.C.x) / u));
          const de = oddSnap(Math.round((f.E.x - f.D.x) / u));
          const tot = ab + bc + cd + de;
          const sc = Math.min(20, 420 / Math.max(1, tot));
          const A = { x: x0, y }, B = { x: x0 + ab * sc, y }, C = { x: B.x + bc * sc, y }, D = { x: C.x + cd * sc, y }, E = { x: D.x + de * sc, y };
          const bar = (p1, p2, id, grp) => ({ id, pts: [{ x: p1.x, y: y - 12 }, { x: p2.x, y: y - 12 }, { x: p2.x, y: y + 12 }, { x: p1.x, y: y + 12 }], step: 1, areaGroup: grp });
          return {
            metrics: `4 lichá: AB=${ab}, BC=${bc}, CD=${cd}, DE=${de} ⇒ (${ab - 1}+${bc - 1}+${cd - 1}+${de - 1}) + 4·1 = ${tot} = 2·${tot / 2} (SUDÉ!)`,
            areaLegend: [{ group: 'A', label: `Sudý počet (4) lichých sčítanců` }, { group: 'B', label: `Celkový součet AE = ${tot} (sudý)` }],
            points: [
              { id: 'pt:A', key: 'A', ...A, step: 1, dx: 0, dy: 24 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: 0, dy: -20 },
              { id: 'pt:C', key: 'C', ...C, draggable: true, step: 1, dx: 0, dy: 24 },
              { id: 'pt:D', key: 'D', ...D, draggable: true, step: 1, dx: 0, dy: -20 },
              { id: 'pt:E', key: 'E', ...E, draggable: true, step: 1, dx: 0, dy: 24 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:BC', a: B, b: C, step: 1 },
              { id: 'seg:CD', a: C, b: D, step: 1 },
              { id: 'seg:DE', a: D, b: E, step: 1 },
              { id: 'seg:AE', a: { x: A.x, y: y + 48 }, b: { x: E.x, y: y + 48 }, step: 2 }
            ],
            angles: [],
            polygons: [bar(A, B, 'pAB', 'A'), bar(B, C, 'pBC', 'B'), bar(C, D, 'pCD', 'A'), bar(D, E, 'pDE', 'B')]
          };
        }
      },

      'IX.23': {
        defaults: { B: { x: 165, y: 195 }, C: { x: 285, y: 195 }, D: { x: 425, y: 195 } },
        build(f) {
          const x0 = 55, y = 195, u = 22;
          const oddSnap = (v) => Math.max(3, 2 * Math.floor(Math.max(1, v) / 2) + 1);
          const ab = oddSnap(Math.round((f.B.x - x0) / u));
          const bc = oddSnap(Math.round((f.C.x - f.B.x) / u));
          const cd = oddSnap(Math.round((f.D.x - f.C.x) / u));
          const tot = ab + bc + cd;
          const sc = Math.min(22, 420 / Math.max(1, tot));
          const A = { x: x0, y }, B = { x: x0 + ab * sc, y }, C = { x: B.x + bc * sc, y }, E = { x: C.x + (cd - 1) * sc, y }, D = { x: E.x + sc, y };
          const bar = (p1, p2, id, step, grp) => ({ id, pts: [{ x: p1.x, y: y - 12 }, { x: p2.x, y: y - 12 }, { x: p2.x, y: y + 12 }, { x: p1.x, y: y + 12 }], step, areaGroup: grp });
          return {
            metrics: `3 lichá: AB=${ab}, BC=${bc}, CD=${cd} ⇒ CA=${ab + bc} (sudé), CE=${cd - 1} (sudé), DE=1 ⇒ AD=${tot} (LICHÉ!)`,
            areaLegend: [{ group: 'A', label: `Sudé CA=${ab + bc} + CE=${cd - 1}` }, { group: 'C', label: `Jednotka DE = 1 ⇒ AD = ${tot} liché` }],
            points: [
              { id: 'pt:A', key: 'A', ...A, step: 1, dx: 0, dy: 24 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: 0, dy: -20 },
              { id: 'pt:C', key: 'C', ...C, draggable: true, step: 1, dx: 0, dy: 24 },
              { id: 'pt:E', key: 'E', ...E, step: 2, dx: 0, dy: -20 },
              { id: 'pt:D', key: 'D', ...D, draggable: true, step: 1, dx: 0, dy: 24 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:BC', a: B, b: C, step: 1 },
              { id: 'seg:CD', a: C, b: D, step: 1 },
              { id: 'seg:CA', a: { x: A.x, y: y - 42 }, b: { x: C.x, y: y - 42 }, step: 2, cls: 'construction' },
              { id: 'seg:CE', a: C, b: E, step: 2 },
              { id: 'seg:DE', a: E, b: D, step: 2 },
              { id: 'seg:AE', a: { x: A.x, y: y + 42 }, b: { x: E.x, y: y + 42 }, step: 2, cls: 'construction' },
              { id: 'seg:AD', a: { x: A.x, y: y + 72 }, b: { x: D.x, y: y + 72 }, step: 1 }
            ],
            angles: [],
            polygons: [bar(A, C, 'pCA', 2, 'A'), bar(C, E, 'pCE', 2, 'B'), bar(E, D, 'pDE', 2, 'C')]
          };
        }
      },

      'IX.24': {
        defaults: { C: { x: 235, y: 200 }, B: { x: 415, y: 200 } },
        build(f) {
          const x0 = 65, y = 200, u = 22;
          const ab = Math.max(6, 2 * Math.round((f.B.x - x0) / (2 * u)));
          const ac = Math.max(2, Math.min(ab - 2, 2 * Math.round((f.C.x - x0) / (2 * u))));
          const bc = ab - ac;
          const sc = Math.min(24, 410 / ab);
          const A = { x: x0, y }, C = { x: x0 + ac * sc, y }, B = { x: x0 + ab * sc, y };
          const bar = (p1, p2, id, grp) => ({ id, pts: [{ x: p1.x, y: y - 12 }, { x: p2.x, y: y - 12 }, { x: p2.x, y: y + 12 }, { x: p1.x, y: y + 12 }], step: 1, areaGroup: grp });
          return {
            metrics: `Sudé AB=${ab} − sudé BC=${bc} ⇒ zbytek AC = ${ac} = 2 · ${ac / 2} (SUDÉ!)`,
            areaLegend: [{ group: 'A', label: `Zbytek AC = ${ac} (sudý)` }, { group: 'B', label: `Odečtené BC = ${bc} (sudé)` }],
            points: [
              { id: 'pt:A', key: 'A', ...A, step: 1, dx: 0, dy: 24 },
              { id: 'pt:C', key: 'C', ...C, draggable: true, step: 1, dx: 0, dy: -20 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: 0, dy: 24 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: { x: A.x, y: y + 46 }, b: { x: B.x, y: y + 46 }, step: 1 },
              { id: 'seg:AC', a: A, b: C, step: 1 },
              { id: 'seg:BC', a: C, b: B, step: 1 }
            ],
            angles: [],
            polygons: [bar(A, C, 'pAC', 'A'), bar(C, B, 'pBC', 'B')]
          };
        }
      },

      'IX.25': {
        defaults: { C: { x: 225, y: 200 }, B: { x: 425, y: 200 } },
        build(f) {
          const x0 = 65, y = 200, u = 22;
          const ab = Math.max(6, 2 * Math.round((f.B.x - x0) / (2 * u)));
          const ca = Math.max(1, Math.min(ab - 3, 2 * Math.floor((f.C.x - x0) / (2 * u)) + 1));
          const bc = ab - ca;
          const sc = Math.min(24, 410 / ab);
          const A = { x: x0, y }, C = { x: x0 + ca * sc, y }, D = { x: C.x + sc, y }, B = { x: x0 + ab * sc, y };
          const bar = (p1, p2, id, step, grp) => ({ id, pts: [{ x: p1.x, y: y - 12 }, { x: p2.x, y: y - 12 }, { x: p2.x, y: y + 12 }, { x: p1.x, y: y + 12 }], step, areaGroup: grp });
          return {
            metrics: `Sudé AB=${ab} − liché BC=${bc} (CD=1, DB=${bc - 1} sudé) ⇒ AD=${ca + 1} (sudé) ⇒ CA = ${ca} (LICHÉ!)`,
            areaLegend: [{ group: 'A', label: `Zbytek CA = ${ca} (lichý)` }, { group: 'C', label: `Jednotka CD = 1` }, { group: 'B', label: `Sudé DB = ${bc - 1}` }],
            points: [
              { id: 'pt:A', key: 'A', ...A, step: 1, dx: 0, dy: 24 },
              { id: 'pt:C', key: 'C', ...C, draggable: true, step: 1, dx: 0, dy: -20 },
              { id: 'pt:D', key: 'D', ...D, step: 2, dx: 0, dy: 24 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: 0, dy: 24 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: { x: A.x, y: y + 52 }, b: { x: B.x, y: y + 52 }, step: 1 },
              { id: 'seg:CA', a: A, b: C, step: 1 },
              { id: 'seg:CD', a: C, b: D, step: 2 },
              { id: 'seg:DB', a: D, b: B, step: 2 },
              { id: 'seg:BC', a: { x: C.x, y: y - 42 }, b: { x: B.x, y: y - 42 }, step: 1, cls: 'construction' },
              { id: 'seg:AD', a: { x: A.x, y: y - 68 }, b: { x: D.x, y: y - 68 }, step: 2, cls: 'construction' }
            ],
            angles: [],
            polygons: [bar(A, C, 'pCA', 1, 'A'), bar(C, D, 'pCD', 2, 'C'), bar(D, B, 'pDB', 2, 'B')]
          };
        }
      },

      'IX.26': {
        defaults: { C: { x: 225, y: 200 }, B: { x: 425, y: 200 } },
        build(f) {
          const x0 = 65, y = 200, u = 22;
          const ab = Math.max(7, 2 * Math.floor((f.B.x - x0) / (2 * u)) + 1);
          const ca = Math.max(2, Math.min(ab - 3, 2 * Math.round((f.C.x - x0) / (2 * u))));
          const bc = ab - ca;
          const sc = Math.min(24, 410 / ab);
          const A = { x: x0, y }, C = { x: x0 + ca * sc, y }, D = { x: x0 + (ab - 1) * sc, y }, B = { x: x0 + ab * sc, y };
          const bar = (p1, p2, id, step, grp) => ({ id, pts: [{ x: p1.x, y: y - 12 }, { x: p2.x, y: y - 12 }, { x: p2.x, y: y + 12 }, { x: p1.x, y: y + 12 }], step, areaGroup: grp });
          return {
            metrics: `Liché AB=${ab} − liché BC=${bc} (BD=1 ⇒ AD=${ab - 1}, CD=${bc - 1} sudá) ⇒ CA = ${ca} (SUDÉ!)`,
            areaLegend: [{ group: 'A', label: `Zbytek CA = ${ca} (sudý)` }, { group: 'B', label: `Sudé CD = ${bc - 1}` }, { group: 'C', label: `Jednotka BD = 1` }],
            points: [
              { id: 'pt:A', key: 'A', ...A, step: 1, dx: 0, dy: 24 },
              { id: 'pt:C', key: 'C', ...C, draggable: true, step: 1, dx: 0, dy: -20 },
              { id: 'pt:D', key: 'D', ...D, step: 2, dx: 0, dy: -20 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: 0, dy: 24 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: { x: A.x, y: y + 52 }, b: { x: B.x, y: y + 52 }, step: 1 },
              { id: 'seg:CA', a: A, b: C, step: 1 },
              { id: 'seg:CD', a: C, b: D, step: 2 },
              { id: 'seg:BD', a: D, b: B, step: 2 },
              { id: 'seg:BC', a: { x: C.x, y: y - 42 }, b: { x: B.x, y: y - 42 }, step: 1, cls: 'construction' },
              { id: 'seg:AD', a: { x: A.x, y: y - 68 }, b: { x: D.x, y: y - 68 }, step: 2, cls: 'construction' }
            ],
            angles: [],
            polygons: [bar(A, C, 'pCA', 1, 'A'), bar(C, D, 'pCD', 2, 'B'), bar(D, B, 'pBD', 2, 'C')]
          };
        }
      },

      'IX.27': {
        defaults: { C: { x: 235, y: 200 }, B: { x: 425, y: 200 } },
        build(f) {
          const x0 = 65, y = 200, u = 22;
          const ab = Math.max(7, 2 * Math.floor((f.B.x - x0) / (2 * u)) + 1);
          const ca = Math.max(3, Math.min(ab - 2, 2 * Math.floor((f.C.x - x0) / (2 * u)) + 1));
          const bc = ab - ca;
          const sc = Math.min(24, 410 / ab);
          const A = { x: x0, y }, D = { x: x0 + sc, y }, C = { x: x0 + ca * sc, y }, B = { x: x0 + ab * sc, y };
          const bar = (p1, p2, id, step, grp) => ({ id, pts: [{ x: p1.x, y: y - 12 }, { x: p2.x, y: y - 12 }, { x: p2.x, y: y + 12 }, { x: p1.x, y: y + 12 }], step, areaGroup: grp });
          return {
            metrics: `Liché AB=${ab} − sudé BC=${bc} (AD=1 ⇒ DB=${ab - 1}, CD=${ca - 1} sudá) ⇒ CA = 1 + ${ca - 1} = ${ca} (LICHÉ!)`,
            areaLegend: [{ group: 'C', label: `Jednotka AD = 1` }, { group: 'A', label: `Sudé CD = ${ca - 1} ⇒ CA = ${ca} liché` }, { group: 'B', label: `Sudé BC = ${bc}` }],
            points: [
              { id: 'pt:A', key: 'A', ...A, step: 1, dx: 0, dy: 24 },
              { id: 'pt:D', key: 'D', ...D, step: 2, dx: 0, dy: -20 },
              { id: 'pt:C', key: 'C', ...C, draggable: true, step: 1, dx: 0, dy: -20 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: 0, dy: 24 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: { x: A.x, y: y + 52 }, b: { x: B.x, y: y + 52 }, step: 1 },
              { id: 'seg:AD', a: A, b: D, step: 2 },
              { id: 'seg:CD', a: D, b: C, step: 2 },
              { id: 'seg:BC', a: C, b: B, step: 1 },
              { id: 'seg:CA', a: { x: A.x, y: y - 42 }, b: { x: C.x, y: y - 42 }, step: 1, cls: 'construction' },
              { id: 'seg:DB', a: { x: D.x, y: y - 68 }, b: { x: B.x, y: y - 68 }, step: 2, cls: 'construction' }
            ],
            angles: [],
            polygons: [bar(A, D, 'pAD', 2, 'C'), bar(D, C, 'pCD', 2, 'A'), bar(C, B, 'pBC', 1, 'B')]
          };
        }
      },

      'IX.28': {
        defaults: { A2: { x: 165, y: 100 }, B2: { x: 225, y: 175 } },
        build(f) {
          const x0 = 65, u = 26;
          const a = Math.max(3, Math.min(7, 2 * Math.floor((f.A2.x - x0) / (2 * u)) + 1));
          const b = Math.max(2, Math.min(8, 2 * Math.round((f.B2.x - x0) / (2 * u))));
          const c = a * b;
          const sc = Math.min(12, 400 / Math.max(1, c));
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `Liché A=${a} × sudé B=${b} ⇒ C = ${a} kopií sudého ${b} = ${c} = 2 · ${c / 2} (SUDÉ!)`,
            areaLegend: [{ group: 'A', label: `Liché A=${a}, sudé B=${b}` }, { group: 'B', label: `Součin C = A·B = ${c} (sudý)` }],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + a * u, y: 100, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B2', label: 'B', x: x0 + b * u, y: 175, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C', x: x0 + c * sc, y: 270, step: 2, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 100 }, b: { x: x0 + a * u, y: 100 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 175 }, b: { x: x0 + b * u, y: 175 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 270 }, b: { x: x0 + c * sc, y: 270 }, step: 2 }
            ],
            angles: [],
            polygons: [bar(x0, 100, a * u, 9, 'pA', 1, 'A'), bar(x0, 175, b * u, 9, 'pB', 1, 'A'), bar(x0, 270, c * sc, 11, 'pC', 2, 'B')]
          };
        }
      },

      'IX.29': {
        defaults: { A2: { x: 165, y: 100 }, B2: { x: 215, y: 175 } },
        build(f) {
          const x0 = 65, u = 26;
          const a = Math.max(3, Math.min(7, 2 * Math.floor((f.A2.x - x0) / (2 * u)) + 1));
          const b = Math.max(3, Math.min(9, 2 * Math.floor((f.B2.x - x0) / (2 * u)) + 1));
          const c = a * b;
          const sc = Math.min(11, 400 / Math.max(1, c));
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `Liché A=${a} × liché B=${b} ⇒ C = ${a} (lichý počet) lichých ${b} = ${c} (LICHÉ!)`,
            areaLegend: [{ group: 'A', label: `Lichá A=${a}, B=${b}` }, { group: 'C', label: `Součin C = A·B = ${c} (lichý)` }],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + a * u, y: 100, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B2', label: 'B', x: x0 + b * u, y: 175, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C', x: x0 + c * sc, y: 270, step: 2, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 100 }, b: { x: x0 + a * u, y: 100 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 175 }, b: { x: x0 + b * u, y: 175 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 270 }, b: { x: x0 + c * sc, y: 270 }, step: 2 }
            ],
            angles: [],
            polygons: [bar(x0, 100, a * u, 9, 'pA', 1, 'A'), bar(x0, 175, b * u, 9, 'pB', 1, 'A'), bar(x0, 270, c * sc, 11, 'pC', 2, 'C')]
          };
        }
      },

      'IX.30': {
        defaults: { A2: { x: 155, y: 100 }, C2: { x: 225, y: 275 } },
        build(f) {
          const x0 = 65, u = 28;
          const a = Math.max(3, Math.min(7, 2 * Math.floor((f.A2.x - x0) / (2 * u)) + 1));
          const c = Math.max(2, Math.min(8, 2 * Math.round((f.C2.x - x0) / (2 * u))));
          const b = a * c;
          const sc = Math.min(11, 400 / Math.max(1, b));
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `Liché A=${a} dělí sudé B=${b} (podíl C=${c} musí být SUDÝ!) ⇒ B/2 = ${b / 2} = ${a} · ${c / 2} (A dělí B/2!)`,
            areaLegend: [{ group: 'A', label: `Liché A = ${a}, sudý podíl C = ${c}` }, { group: 'B', label: `Polovina B/2 = ${b / 2} dělitelná A` }],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + a * u, y: 100, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B', x: x0 + b * sc, y: 185, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C2', label: 'C', x: x0 + c * u, y: 275, draggable: true, step: 2, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 100 }, b: { x: x0 + a * u, y: 100 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 185 }, b: { x: x0 + b * sc, y: 185 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 275 }, b: { x: x0 + c * u, y: 275 }, step: 2 }
            ],
            angles: [],
            polygons: [
              bar(x0, 100, a * u, 9, 'pA', 1, 'A'),
              bar(x0, 185, (b / 2) * sc, 10, 'pB1', 1, 'B'),
              bar(x0 + (b / 2) * sc, 185, (b / 2) * sc, 10, 'pB2', 1, 'C'),
              bar(x0, 275, c * u, 9, 'pC', 2, 'A')
            ]
          };
        }
      },

      'IX.31': {
        defaults: { A2: { x: 165, y: 90 }, B2: { x: 225, y: 160 } },
        build(f) {
          const x0 = 65, u = 26;
          const gcd = (x, y) => (y ? gcd(y, x % y) : x);
          const a = Math.max(3, Math.min(9, 2 * Math.floor((f.A2.x - x0) / (2 * u)) + 1));
          const b = Math.max(2, Math.min(8, Math.round((f.B2.x - x0) / u)));
          const c = 2 * b;
          const g1 = gcd(a, b), g2 = gcd(a, c);
          const sc = Math.min(20, 400 / Math.max(1, c, a));
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `Liché A=${a}, B=${b}, C=2B=${c} | nsd(A, B) = ${g1} ⇒ nsd(A, 2B) = ${g2} ${g1 === 1 ? '(nesoudělná!)' : '(společný lichý dělitel D=' + g1 + ')'}`,
            areaLegend: [{ group: 'A', label: `Liché A=${a}, B=${b}` }, { group: 'B', label: `Dvojnásobek C = 2B = ${c}` }],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + a * sc, y: 90, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B2', label: 'B', x: x0 + b * sc, y: 160, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C', x: x0 + c * sc, y: 235, step: 1, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D', x: x0 + Math.max(28, g2 * sc), y: 315, step: 2, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 90 }, b: { x: x0 + a * sc, y: 90 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 160 }, b: { x: x0 + b * sc, y: 160 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 235 }, b: { x: x0 + c * sc, y: 235 }, step: 1 },
              { id: 'seg:D', a: { x: x0, y: 315 }, b: { x: x0 + Math.max(28, g2 * sc), y: 315 }, step: 2, cls: g1 === 1 ? 'hypothetical' : '' }
            ],
            angles: [],
            polygons: [
              bar(x0, 90, a * sc, 9, 'pA', 1, 'A'), bar(x0, 160, b * sc, 9, 'pB', 1, 'A'),
              bar(x0, 235, c * sc, 10, 'pC', 1, 'B'), bar(x0, 315, Math.max(28, g2 * sc), 8, 'pD', 2, 'D')
            ]
          };
        }
      },

      'IX.32': {
        defaults: { D2: { x: 425, y: 305 } },
        build(f) {
          const x0 = 65;
          const k = Math.max(3, Math.min(5, Math.round((f.D2.x - x0) / 85)));
          const a = 2, b = 4, c = 8, d = 2 ** k;
          const sc = 395 / d;
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `Mocniny dvojky: A=2, B=4, C=8, D=2^${k}=${d} ⇒ jediní dělitelé jsou sudí (IX.13) ⇒ JEN sudosudá!`,
            areaLegend: [{ group: 'A', label: `Mocniny dvojky 2, 4, 8, …, ${d}` }],
            points: [
              { id: 'pt:A', key: 'A', x: x0 + Math.max(22, a * sc), y: 90, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B', x: x0 + Math.max(44, b * sc), y: 160, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C', x: x0 + Math.max(88, c * sc), y: 230, step: 1, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D2', label: 'D', x: x0 + d * sc, y: 305, draggable: true, step: 1, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 90 }, b: { x: x0 + Math.max(22, a * sc), y: 90 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 160 }, b: { x: x0 + Math.max(44, b * sc), y: 160 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 230 }, b: { x: x0 + Math.max(88, c * sc), y: 230 }, step: 1 },
              { id: 'seg:D', a: { x: x0, y: 305 }, b: { x: x0 + d * sc, y: 305 }, step: 1 }
            ],
            angles: [],
            polygons: [
              bar(x0, 90, Math.max(22, a * sc), 9, 'pA', 1, 'A'), bar(x0, 160, Math.max(44, b * sc), 9, 'pB', 1, 'A'),
              bar(x0, 230, Math.max(88, c * sc), 9, 'pC', 1, 'A'), bar(x0, 305, d * sc, 10, 'pD', 1, 'B')
            ]
          };
        }
      },

      'IX.33': {
        defaults: { A2: { x: 305, y: 200 } },
        build(f) {
          const x0 = 65, y = 200;
          const half = Math.max(3, Math.min(11, 2 * Math.floor((f.A2.x - x0) / 38) + 1));
          const a = 2 * half;
          const sc = Math.min(20, 410 / a);
          const mid = x0 + half * sc, end = x0 + a * sc;
          const bar = (x1, x2, id, grp) => ({ id, pts: [{ x: x1, y: y - 14 }, { x: x2, y: y - 14 }, { x: x2, y: y + 14 }, { x: x1, y: y + 14 }], step: 1, areaGroup: grp });
          return {
            metrics: `A = ${a} = 2 · ${half} (polovina ${half} je LICHÁ!) ⇒ 4 nedělí A ⇒ A je JEN sudoliché!`,
            areaLegend: [{ group: 'A', label: `Lichá polovina A/2 = ${half}` }, { group: 'B', label: `Druhá lichá polovina A/2 = ${half}` }],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: end, y, draggable: true, step: 1, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y }, b: { x: end, y }, step: 1 }
            ],
            angles: [],
            polygons: [bar(x0, mid, 'pH1', 'A'), bar(mid, end, 'pH2', 'B')]
          };
        }
      },

      'IX.34': {
        defaults: { A2: { x: 325, y: 200 } },
        build(f) {
          const x0 = 65, y = 200;
          const choices = [12, 20, 24, 28, 36, 40];
          const a = choices[Math.max(0, Math.min(choices.length - 1, Math.round((f.A2.x - x0) / 65) - 1))];
          let k = 0, odd = a;
          while (odd % 2 === 0) { odd /= 2; k++; }
          const p2 = 2 ** k;
          const sc = Math.min(12, 410 / a);
          const bar = (x1, x2, id, grp) => ({ id, pts: [{ x: x1, y: y - 14 }, { x: x2, y: y - 14 }, { x: x2, y: y + 14 }, { x: x1, y: y + 14 }], step: 1, areaGroup: grp });
          const polys = [];
          for (let i = 0; i < p2; i++) {
            polys.push(bar(x0 + i * odd * sc, x0 + (i + 1) * odd * sc, 'p' + i, i % 2 === 0 ? 'A' : 'B'));
          }
          return {
            metrics: `A = ${a} = ${p2} · ${odd} = 2 · ${a / 2} ⇒ A/2=${a / 2} sudé (SUDOSUDÉ) a lichý dělitel ${odd} (SUDOLICHÉ)!`,
            areaLegend: [{ group: 'A', label: `Rozklad A = ${p2} × ${odd} (sudosudé i sudoliché)` }],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + a * sc, y, draggable: true, step: 1, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y }, b: { x: x0 + a * sc, y }, step: 1 }
            ],
            angles: [],
            polygons: polys
          };
        }
      },

      'IX.35': {
        defaults: { A2: { x: 115, y: 75 }, C2: { x: 165, y: 140 } },
        build(f) {
          const x0 = 60;
          const a = Math.max(1, Math.min(3, Math.round((f.A2.x - x0) / 35)));
          const q = Math.max(2, Math.min(3, Math.round((f.C2.x - x0) / 55)));
          const bc = a * q, d = a * q * q, ef = a * q * q * q;
          const sc = Math.min(14, 415 / ef);
          const yA = 75, yBC = 140, yD = 205, yEF = 285;
          const B = { x: x0, y: yBC }, G = { x: x0 + a * sc, y: yBC }, C = { x: x0 + bc * sc, y: yBC };
          const F = { x: x0, y: yEF }, H = { x: x0 + a * sc, y: yEF }, K = { x: x0 + bc * sc, y: yEF }, L = { x: x0 + d * sc, y: yEF }, E = { x: x0 + ef * sc, y: yEF };
          const bar = (x1, x2, y, h, id, step, grp) => ({ id, pts: [{ x: x1, y: y - h }, { x: x2, y: y - h }, { x: x2, y: y + h }, { x: x1, y: y + h }], step, areaGroup: grp });
          const sumPrev = a + bc + d;
          return {
            metrics: `q=${q}: A=${a}, BC=${bc}, D=${d}, EF=${ef} | CG:A = ${bc - a}:${a} = ${q - 1}:1 = EH:(A+BC+D) = ${ef - a}:${sumPrev}!`,
            areaLegend: [
              { group: 'A', label: `Odečtené A = BG = FH = ${a}` },
              { group: 'B', label: `Rozdíl CG = HK = ${bc - a}` },
              { group: 'C', label: `Zbytek EH = ${ef - a} (součet ${sumPrev})` }
            ],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + a * sc, y: yA, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B', ...B, step: 1, dx: -10, dy: 18 },
              { id: 'pt:G', key: 'G', ...G, step: 1, dx: 0, dy: -16 },
              { id: 'pt:C', key: 'C2', label: 'C', ...C, draggable: true, step: 1, dx: 10, dy: 18 },
              { id: 'pt:D', key: 'D', x: x0 + d * sc, y: yD, step: 1, dx: 12, dy: 4 },
              { id: 'pt:F', key: 'F', ...F, step: 1, dx: -10, dy: 20 },
              { id: 'pt:H', key: 'H', ...H, step: 1, dx: 0, dy: -16 },
              { id: 'pt:K', key: 'K', ...K, step: 2, dx: 0, dy: 20 },
              { id: 'pt:L', key: 'L', ...L, step: 2, dx: 0, dy: -16 },
              { id: 'pt:E', key: 'E', ...E, step: 1, dx: 10, dy: 20 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: yA }, b: { x: x0 + a * sc, y: yA }, step: 1 },
              { id: 'seg:BG', a: B, b: G, step: 1 },
              { id: 'seg:CG', a: G, b: C, step: 1 },
              { id: 'seg:BC', a: { x: B.x, y: yBC + 24 }, b: { x: C.x, y: yBC + 24 }, step: 1, cls: 'construction' },
              { id: 'seg:D', a: { x: x0, y: yD }, b: { x: x0 + d * sc, y: yD }, step: 1 },
              { id: 'seg:FH', a: F, b: H, step: 1 },
              { id: 'seg:HK', a: H, b: K, step: 2 },
              { id: 'seg:LK', a: K, b: L, step: 2 },
              { id: 'seg:EL', a: L, b: E, step: 2 },
              { id: 'seg:FK', a: { x: F.x, y: yEF + 26 }, b: { x: K.x, y: yEF + 26 }, step: 2, cls: 'construction' },
              { id: 'seg:FL', a: { x: F.x, y: yEF + 46 }, b: { x: L.x, y: yEF + 46 }, step: 2, cls: 'construction' },
              { id: 'seg:EH', a: { x: H.x, y: yEF - 28 }, b: { x: E.x, y: yEF - 28 }, step: 1, cls: 'construction' },
              { id: 'seg:EF', a: { x: F.x, y: yEF + 66 }, b: { x: E.x, y: yEF + 66 }, step: 1 }
            ],
            angles: [],
            polygons: [
              bar(x0, x0 + a * sc, yA, 7, 'pA', 1, 'A'),
              bar(B.x, G.x, yBC, 8, 'pBG', 1, 'A'), bar(G.x, C.x, yBC, 8, 'pCG', 1, 'B'),
              bar(F.x, H.x, yEF, 9, 'pFH', 1, 'A'), bar(H.x, K.x, yEF, 9, 'pHK', 2, 'B'), bar(K.x, E.x, yEF, 9, 'pKE', 2, 'C')
            ]
          };
        }
      },

      'IX.36': {
        defaults: { D2: { x: 245, y: 125 } },
        build(f) {
          const x0 = 60;
          const n = Math.max(2, Math.min(5, Math.round((f.D2.x - x0) / 60)));
          const a = 2, b = 4, c = 8, d = 2 ** (n - 1);
          const e = (2 ** n) - 1;
          const isPrime = (num) => {
            if (num < 2) return false;
            for (let k = 2; k * k <= num; k++) if (num % k === 0) return false;
            return true;
          };
          const ePrime = isPrime(e);
          const fg = d * e;
          const hk = 2 * e, l = 4 * e, m = Math.max(e, fg / 2);
          const logM = Math.log(Math.max(10, fg));
          const wOf = v => Math.max(20, (Math.log(Math.max(1.5, v)) / logM) * 390);
          const yA = 55, yB = 82, yC = 109, yD = 136, yE = 175, yHK = 212, yL = 248, yM = 282, yFG = 326, yPQ = 372;
          const H = { x: x0, y: yHK }, N = { x: x0 + wOf(e), y: yHK }, K = { x: x0 + wOf(hk), y: yHK };
          const F = { x: x0, y: yFG }, O = { x: x0 + wOf(e), y: yFG }, G = { x: x0 + wOf(fg), y: yFG };
          const bar = (x1, x2, y, h, id, step, grp) => ({ id, pts: [{ x: x1, y: y - h }, { x: x2, y: y - h }, { x: x2, y: y + h }, { x: x1, y: y + h }], step, areaGroup: grp });
          return {
            broken: !ePrime,
            warnings: ePrime ? [] : [`Pozor! Pro n=${n} je E = 2^${n}−1 = ${e} SLOŽENÉ (${e} = 3·5) ⇒ FG = ${d}·${e} = ${fg} NENÍ dokonalé!`],
            metrics: `n=${n}: D=2^${n - 1}=${d}, E=2^${n}−1=${e} (${ePrime ? 'Mersennovo prvočíslo!' : 'SLOŽENÉ!'}) ⇒ FG = D·E = ${fg} ${ePrime ? '(DOKONALÉ ČÍSLO!)' : '(není dokonalé)'}`,
            areaLegend: [
              { group: 'A', label: `Mocniny dvojky A..D (max D=${d})` },
              { group: ePrime ? 'B' : 'D', label: `Mersennův součet E = ${e} (${ePrime ? 'prvočíslo' : 'složené!'})` },
              { group: ePrime ? 'C' : 'D', label: `FG = D·E = ${fg}` }
            ],
            points: [
              { id: 'pt:A', key: 'A', x: x0 + wOf(a), y: yA, step: 1, dx: 10, dy: 4 },
              { id: 'pt:B', key: 'B', x: x0 + wOf(b), y: yB, step: 1, dx: 10, dy: 4 },
              { id: 'pt:C', key: 'C', x: x0 + wOf(c), y: yC, step: 1, dx: 10, dy: 4 },
              { id: 'pt:D', key: 'D2', label: 'D', x: x0 + wOf(d), y: yD, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:E', key: 'E', x: x0 + wOf(e), y: yE, step: 1, dx: 12, dy: 4 },
              { id: 'pt:H', key: 'H', ...H, step: 2, dx: -10, dy: 14 },
              { id: 'pt:N', key: 'N', ...N, step: 3, dx: 0, dy: -12 },
              { id: 'pt:K', key: 'K', ...K, step: 2, dx: 10, dy: 14 },
              { id: 'pt:L', key: 'L', x: x0 + wOf(l), y: yL, step: 2, dx: 12, dy: 4 },
              { id: 'pt:M', key: 'M', x: x0 + wOf(m), y: yM, step: 2, dx: 12, dy: 4 },
              { id: 'pt:F', key: 'F', ...F, step: 1, dx: -10, dy: 16 },
              { id: 'pt:O', key: 'O', ...O, step: 3, dx: 0, dy: -12 },
              { id: 'pt:G', key: 'G', ...G, step: 1, dx: 10, dy: 16 },
              { id: 'pt:P', key: 'P', x: x0 + 140, y: yPQ, step: 4, dx: 10, dy: 4 },
              { id: 'pt:Q', key: 'Q', x: x0 + 270, y: yPQ, step: 4, dx: 10, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: yA }, b: { x: x0 + wOf(a), y: yA }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: yB }, b: { x: x0 + wOf(b), y: yB }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: yC }, b: { x: x0 + wOf(c), y: yC }, step: 1 },
              { id: 'seg:D', a: { x: x0, y: yD }, b: { x: x0 + wOf(d), y: yD }, step: 1 },
              { id: 'seg:E', a: { x: x0, y: yE }, b: { x: x0 + wOf(e), y: yE }, step: 1 },
              { id: 'seg:HN', a: H, b: N, step: 3 },
              { id: 'seg:NK', a: N, b: K, step: 3 },
              { id: 'seg:HK', a: { x: H.x, y: yHK + 14 }, b: { x: K.x, y: yHK + 14 }, step: 2, cls: 'construction' },
              { id: 'seg:L', a: { x: x0, y: yL }, b: { x: x0 + wOf(l), y: yL }, step: 2 },
              { id: 'seg:M', a: { x: x0, y: yM }, b: { x: x0 + wOf(m), y: yM }, step: 2 },
              { id: 'seg:FO', a: F, b: O, step: 3 },
              { id: 'seg:OG', a: O, b: G, step: 3 },
              { id: 'seg:FG', a: { x: F.x, y: yFG + 16 }, b: { x: G.x, y: yFG + 16 }, step: 1 },
              { id: 'seg:P', a: { x: x0, y: yPQ }, b: { x: x0 + 140, y: yPQ }, step: 4, cls: 'hypothetical' },
              { id: 'seg:Q', a: { x: x0 + 180, y: yPQ }, b: { x: x0 + 270, y: yPQ }, step: 4, cls: 'hypothetical' }
            ],
            angles: [],
            polygons: [
              bar(x0, x0 + wOf(d), yD, 6, 'pD', 1, 'A'),
              bar(x0, x0 + wOf(e), yE, 8, 'pE', 1, ePrime ? 'B' : 'D'),
              bar(F.x, O.x, yFG, 9, 'pFO', 3, ePrime ? 'B' : 'D'),
              bar(O.x, G.x, yFG, 9, 'pOG', 3, ePrime ? 'C' : 'D')
            ]
          };
        }
      },
'X.1': {
        defaults: { A2: { x: 455, y: 85 }, C2: { x: 135, y: 145 } },
        build(f) {
          const x0 = 65;
          const big = Math.max(120, Math.min(410, f.A2.x - x0));
          const eps = Math.max(16, Math.min(big * 0.45, f.C2.x - x0));
          let rem = big, steps = 0;
          const rems = [big];
          while (rem >= eps && steps < 6) { rem *= 0.45; steps++; rems.push(rem); }
          const segNames = ["AB", "AH", "AK", "BH", "C", "DE", "DF", "FG", "GD", "GE", "HK"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const points = [];
          const segments = [];
          const polygons = [];
          const seenPt = new Set();
          segNames.forEach((nm, i) => {
            const y = 75 + i * Math.min(34, 310 / Math.max(1, segNames.length));
            const w = i === 0 ? big : (i === 1 ? eps : Math.max(18, rems[Math.min(i - 1, rems.length - 1)] || big * Math.pow(0.55, i)));
            const st = i < 2 ? 1 : 2;
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 7, 'p' + nm, st, i === 0 ? 'A' : (i === 1 ? 'C' : 'B')));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'C2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 75 + (idx % 6) * 45, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(x0, 340 + idx * 24, Math.max(60, eps * 2), 9, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Princip vyčerpání (X.1): AB=${Math.round(big)}, C=${Math.round(eps)} ⇒ po ${steps} půleních zbytek ${rem.toFixed(1)} < ${Math.round(eps)}!`,
            areaLegend: [{ group: 'A', label: 'Větší veličina AB' }, { group: 'C', label: 'Menší veličina C' }, { group: 'B', label: 'Postupné zbytky (< ½)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.2': {
        defaults: { A2: { x: 425, y: 90 }, B2: { x: 265, y: 150 } },
        build(f) {
          const x0 = 65;
          const a = Math.max(60, Math.min(410, f.A2.x - x0));
          const b = Math.max(35, Math.min(a - 10, f.B2.x - x0));
          const rems = [a, b];
          let u = a, v = b;
          for (let k = 0; k < 6 && v > 3; k++) { const r = u % v; rems.push(Math.max(8, r)); u = v; v = r; }
          const segNames = ["AB", "AG", "BG", "CD", "CF", "E", "FD"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const points = [], segments = [], polygons = [], seenPt = new Set();
          segNames.forEach((nm, i) => {
            const y = 78 + i * Math.min(34, 310 / Math.max(1, segNames.length));
            const w = rems[Math.min(i, rems.length - 1)] || Math.max(20, b * Math.pow(0.65, i));
            const st = i < 2 ? 1 : 2;
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 7, 'p' + nm, st, i === 0 ? 'A' : (i === 1 ? 'B' : 'C')));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 78 + (idx % 6) * 44, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(x0, 345 + idx * 22, Math.max(50, rems[2] || 40), 8, 'tri:' + pn, 2, 'C')));
          const ratio = (a / b).toFixed(3);
          return {
            metrics: `Antanairesis (X.2): a=${Math.round(a)}, b=${Math.round(b)} (a/b ≈ ${ratio}) ⇒ zbytky ${rems.slice(2, 5).map(Math.round).join(', ')}`,
            areaLegend: [{ group: 'A', label: 'Větší veličina' }, { group: 'B', label: 'Menší veličina' }, { group: 'C', label: 'Postupné zbytky (NSM)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.3': {
        defaults: { A2: { x: 425, y: 90 }, B2: { x: 265, y: 150 } },
        build(f) {
          const x0 = 65;
          const a = Math.max(60, Math.min(410, f.A2.x - x0));
          const b = Math.max(35, Math.min(a - 10, f.B2.x - x0));
          const rems = [a, b];
          let u = a, v = b;
          for (let k = 0; k < 6 && v > 3; k++) { const r = u % v; rems.push(Math.max(8, r)); u = v; v = r; }
          const segNames = ["AB", "AF", "CD", "EC", "ED", "FB", "G"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const points = [], segments = [], polygons = [], seenPt = new Set();
          segNames.forEach((nm, i) => {
            const y = 78 + i * Math.min(34, 310 / Math.max(1, segNames.length));
            const w = rems[Math.min(i, rems.length - 1)] || Math.max(20, b * Math.pow(0.65, i));
            const st = i < 2 ? 1 : 2;
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 7, 'p' + nm, st, i === 0 ? 'A' : (i === 1 ? 'B' : 'C')));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 78 + (idx % 6) * 44, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(x0, 345 + idx * 22, Math.max(50, rems[2] || 40), 8, 'tri:' + pn, 2, 'C')));
          const ratio = (a / b).toFixed(3);
          return {
            metrics: `Antanairesis (X.3): a=${Math.round(a)}, b=${Math.round(b)} (a/b ≈ ${ratio}) ⇒ zbytky ${rems.slice(2, 5).map(Math.round).join(', ')}`,
            areaLegend: [{ group: 'A', label: 'Větší veličina' }, { group: 'B', label: 'Menší veličina' }, { group: 'C', label: 'Postupné zbytky (NSM)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.4': {
        defaults: { A2: { x: 425, y: 90 }, B2: { x: 265, y: 150 } },
        build(f) {
          const x0 = 65;
          const a = Math.max(60, Math.min(410, f.A2.x - x0));
          const b = Math.max(35, Math.min(a - 10, f.B2.x - x0));
          const rems = [a, b];
          let u = a, v = b;
          for (let k = 0; k < 6 && v > 3; k++) { const r = u % v; rems.push(Math.max(8, r)); u = v; v = r; }
          const segNames = ["A", "B", "C", "D", "E", "F"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const points = [], segments = [], polygons = [], seenPt = new Set();
          segNames.forEach((nm, i) => {
            const y = 78 + i * Math.min(34, 310 / Math.max(1, segNames.length));
            const w = rems[Math.min(i, rems.length - 1)] || Math.max(20, b * Math.pow(0.65, i));
            const st = i < 2 ? 1 : 2;
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 7, 'p' + nm, st, i === 0 ? 'A' : (i === 1 ? 'B' : 'C')));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 78 + (idx % 6) * 44, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(x0, 345 + idx * 22, Math.max(50, rems[2] || 40), 8, 'tri:' + pn, 2, 'C')));
          const ratio = (a / b).toFixed(3);
          return {
            metrics: `Antanairesis (X.4): a=${Math.round(a)}, b=${Math.round(b)} (a/b ≈ ${ratio}) ⇒ zbytky ${rems.slice(2, 5).map(Math.round).join(', ')}`,
            areaLegend: [{ group: 'A', label: 'Větší veličina' }, { group: 'B', label: 'Menší veličina' }, { group: 'C', label: 'Postupné zbytky (NSM)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.5': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["A", "B", "C", "D", "E"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Souměřitelnost (X.5): a=${a.toFixed(1)}, b=${b.toFixed(1)} | a/b = ${(a/b).toFixed(3)}, a²/b² = ${(a*a/(b*b)).toFixed(3)}`,
            areaLegend: [{ group: 'A', label: 'Veličiny / úsečky A, B' }, { group: 'B', label: 'Poměry čtverců / čísel' }, { group: 'C', label: 'Společná míra / nesouměřitelnost' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.6': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["A", "B", "C", "D", "E", "F"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Souměřitelnost (X.6): a=${a.toFixed(1)}, b=${b.toFixed(1)} | a/b = ${(a/b).toFixed(3)}, a²/b² = ${(a*a/(b*b)).toFixed(3)}`,
            areaLegend: [{ group: 'A', label: 'Veličiny / úsečky A, B' }, { group: 'B', label: 'Poměry čtverců / čísel' }, { group: 'C', label: 'Společná míra / nesouměřitelnost' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.7': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["A", "B"];
          const polyNames = [];
          const ptNames = ["A", "B"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Souměřitelnost (X.7): a=${a.toFixed(1)}, b=${b.toFixed(1)} | a/b = ${(a/b).toFixed(3)}, a²/b² = ${(a*a/(b*b)).toFixed(3)}`,
            areaLegend: [{ group: 'A', label: 'Veličiny / úsečky A, B' }, { group: 'B', label: 'Poměry čtverců / čísel' }, { group: 'C', label: 'Společná míra / nesouměřitelnost' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.8': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["A", "B"];
          const polyNames = [];
          const ptNames = ["A", "B"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Souměřitelnost (X.8): a=${a.toFixed(1)}, b=${b.toFixed(1)} | a/b = ${(a/b).toFixed(3)}, a²/b² = ${(a*a/(b*b)).toFixed(3)}`,
            areaLegend: [{ group: 'A', label: 'Veličiny / úsečky A, B' }, { group: 'B', label: 'Poměry čtverců / čísel' }, { group: 'C', label: 'Společná míra / nesouměřitelnost' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.9': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["A", "B", "C", "D"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Souměřitelnost (X.9): a=${a.toFixed(1)}, b=${b.toFixed(1)} | a/b = ${(a/b).toFixed(3)}, a²/b² = ${(a*a/(b*b)).toFixed(3)}`,
            areaLegend: [{ group: 'A', label: 'Veličiny / úsečky A, B' }, { group: 'B', label: 'Poměry čtverců / čísel' }, { group: 'C', label: 'Společná míra / nesouměřitelnost' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.10': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["A", "B", "C", "D", "E"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Souměřitelnost (X.10): a=${a.toFixed(1)}, b=${b.toFixed(1)} | a/b = ${(a/b).toFixed(3)}, a²/b² = ${(a*a/(b*b)).toFixed(3)}`,
            areaLegend: [{ group: 'A', label: 'Veličiny / úsečky A, B' }, { group: 'B', label: 'Poměry čtverců / čísel' }, { group: 'C', label: 'Společná míra / nesouměřitelnost' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.11': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["A", "B", "C", "D"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Souměřitelnost (X.11): a=${a.toFixed(1)}, b=${b.toFixed(1)} | a/b = ${(a/b).toFixed(3)}, a²/b² = ${(a*a/(b*b)).toFixed(3)}`,
            areaLegend: [{ group: 'A', label: 'Veličiny / úsečky A, B' }, { group: 'B', label: 'Poměry čtverců / čísel' }, { group: 'C', label: 'Společná míra / nesouměřitelnost' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.12': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Souměřitelnost (X.12): a=${a.toFixed(1)}, b=${b.toFixed(1)} | a/b = ${(a/b).toFixed(3)}, a²/b² = ${(a*a/(b*b)).toFixed(3)}`,
            areaLegend: [{ group: 'A', label: 'Veličiny / úsečky A, B' }, { group: 'B', label: 'Poměry čtverců / čísel' }, { group: 'C', label: 'Společná míra / nesouměřitelnost' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.13': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["A", "AB", "AD", "B", "C", "DB"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Souměřitelnost (X.13): a=${a.toFixed(1)}, b=${b.toFixed(1)} | a/b = ${(a/b).toFixed(3)}, a²/b² = ${(a*a/(b*b)).toFixed(3)}`,
            areaLegend: [{ group: 'A', label: 'Veličiny / úsečky A, B' }, { group: 'B', label: 'Poměry čtverců / čísel' }, { group: 'C', label: 'Společná míra / nesouměřitelnost' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.14': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["A", "B", "C", "D", "E", "F"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Souměřitelnost (X.14): a=${a.toFixed(1)}, b=${b.toFixed(1)} | a/b = ${(a/b).toFixed(3)}, a²/b² = ${(a*a/(b*b)).toFixed(3)}`,
            areaLegend: [{ group: 'A', label: 'Veličiny / úsečky A, B' }, { group: 'B', label: 'Poměry čtverců / čísel' }, { group: 'C', label: 'Společná míra / nesouměřitelnost' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.15': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "BC", "D"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Souměřitelnost (X.15): a=${a.toFixed(1)}, b=${b.toFixed(1)} | a/b = ${(a/b).toFixed(3)}, a²/b² = ${(a*a/(b*b)).toFixed(3)}`,
            areaLegend: [{ group: 'A', label: 'Veličiny / úsečky A, B' }, { group: 'B', label: 'Poměry čtverců / čísel' }, { group: 'C', label: 'Společná míra / nesouměřitelnost' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.16': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "AD", "BC", "D", "DB", "DC"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Souměřitelnost (X.16): a=${a.toFixed(1)}, b=${b.toFixed(1)} | a/b = ${(a/b).toFixed(3)}, a²/b² = ${(a*a/(b*b)).toFixed(3)}`,
            areaLegend: [{ group: 'A', label: 'Veličiny / úsečky A, B' }, { group: 'B', label: 'Poměry čtverců / čísel' }, { group: 'C', label: 'Společná míra / nesouměřitelnost' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.17': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["A", "BC", "BD", "BF", "D", "DC", "DE", "DF", "E", "EC", "EF"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Přikládání obdélníků (X.17): a=${a.toFixed(1)}, b=${b.toFixed(1)} ⇒ √(a²−b²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Hlavní úsečka a' }, { group: 'B', label: 'Přiložený obdélník b²/4' }, { group: 'C', label: 'Diskriminant √(a² − b²)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.18': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["A", "BC", "BD", "BF", "DC", "FD"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "F"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Přikládání obdélníků (X.18): a=${a.toFixed(1)}, b=${b.toFixed(1)} ⇒ √(a²−b²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Hlavní úsečka a' }, { group: 'B', label: 'Přiložený obdélník b²/4' }, { group: 'C', label: 'Diskriminant √(a² − b²)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.19': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "AD", "BC", "BD"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Přikládání obdélníků (X.19): a=${a.toFixed(1)}, b=${b.toFixed(1)} ⇒ √(a²−b²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Hlavní úsečka a' }, { group: 'B', label: 'Přiložený obdélník b²/4' }, { group: 'C', label: 'Diskriminant √(a² − b²)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.20': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "AD", "BC", "DB"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Přikládání obdélníků (X.20): a=${a.toFixed(1)}, b=${b.toFixed(1)} ⇒ √(a²−b²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Hlavní úsečka a' }, { group: 'B', label: 'Přiložený obdélník b²/4' }, { group: 'C', label: 'Diskriminant √(a² − b²)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.21': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "AD", "BC", "BD", "DE", "DF", "EG", "FE", "GD"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Střední úsečka (X.21): a=${a.toFixed(1)}, b=${b.toFixed(1)} ⇒ střední √(a·b) = ${Math.sqrt(a*b).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Racionální úsečky (ve čtverci)' }, { group: 'B', label: 'Střední (mediální) úsečka ∜k' }, { group: 'C', label: 'Střední plocha' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.22': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["BD", "CB", "CD", "EF", "EG", "GF"];
          const polyNames = [];
          const ptNames = ["B", "C", "D", "E", "F", "G"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Střední úsečka (X.22): a=${a.toFixed(1)}, b=${b.toFixed(1)} ⇒ střední √(a·b) = ${Math.sqrt(a*b).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Racionální úsečky (ve čtverci)' }, { group: 'B', label: 'Střední (mediální) úsečka ∜k' }, { group: 'C', label: 'Střední plocha' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.23': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["A", "B", "CD", "CE", "CF", "DF", "ED"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Střední úsečka (X.23): a=${a.toFixed(1)}, b=${b.toFixed(1)} ⇒ střední √(a·b) = ${Math.sqrt(a*b).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Racionální úsečky (ve čtverci)' }, { group: 'B', label: 'Střední (mediální) úsečka ∜k' }, { group: 'C', label: 'Střední plocha' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.24': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "AD", "BC", "BD"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Střední úsečka (X.24): a=${a.toFixed(1)}, b=${b.toFixed(1)} ⇒ střední √(a·b) = ${Math.sqrt(a*b).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Racionální úsečky (ve čtverci)' }, { group: 'B', label: 'Střední (mediální) úsečka ∜k' }, { group: 'C', label: 'Střední plocha' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.25': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "AD", "BC", "BE", "FG", "FH", "GH", "HK", "HM", "KL", "KN", "MK", "NL"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N", "O"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Střední úsečka (X.25): a=${a.toFixed(1)}, b=${b.toFixed(1)} ⇒ střední √(a·b) = ${Math.sqrt(a*b).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Racionální úsečky (ve čtverci)' }, { group: 'B', label: 'Střední (mediální) úsečka ∜k' }, { group: 'C', label: 'Střední plocha' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.26': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "DB", "EF", "EG", "EH", "FG", "FH", "GH", "KH"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Střední úsečka (X.26): a=${a.toFixed(1)}, b=${b.toFixed(1)} ⇒ střední √(a·b) = ${Math.sqrt(a*b).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Racionální úsečky (ve čtverci)' }, { group: 'B', label: 'Střední (mediální) úsečka ∜k' }, { group: 'C', label: 'Střední plocha' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.27': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["A", "B", "C", "D"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Střední úsečka (X.27): a=${a.toFixed(1)}, b=${b.toFixed(1)} ⇒ střední √(a·b) = ${Math.sqrt(a*b).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Racionální úsečky (ve čtverci)' }, { group: 'B', label: 'Střední (mediální) úsečka ∜k' }, { group: 'C', label: 'Střední plocha' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.28': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["A", "AB", "AC", "B", "BC", "BD", "BE", "C", "CD", "CE", "D", "DE", "E", "GA"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Střední úsečka (X.28): a=${a.toFixed(1)}, b=${b.toFixed(1)} ⇒ střední √(a·b) = ${Math.sqrt(a*b).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Racionální úsečky (ve čtverci)' }, { group: 'B', label: 'Střední (mediální) úsečka ∜k' }, { group: 'C', label: 'Střední plocha' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.29': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AF", "CD", "CE", "DE", "FB"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Střední úsečka (X.29): a=${a.toFixed(1)}, b=${b.toFixed(1)} ⇒ střední √(a·b) = ${Math.sqrt(a*b).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Racionální úsečky (ve čtverci)' }, { group: 'B', label: 'Střední (mediální) úsečka ∜k' }, { group: 'C', label: 'Střední plocha' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.30': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AF", "CD", "CE", "ED", "FB"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Střední úsečka (X.30): a=${a.toFixed(1)}, b=${b.toFixed(1)} ⇒ střední √(a·b) = ${Math.sqrt(a*b).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Racionální úsečky (ve čtverci)' }, { group: 'B', label: 'Střední (mediální) úsečka ∜k' }, { group: 'C', label: 'Střední plocha' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.31': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["A", "B", "C", "D"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Střední úsečka (X.31): a=${a.toFixed(1)}, b=${b.toFixed(1)} ⇒ střední √(a·b) = ${Math.sqrt(a*b).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Racionální úsečky (ve čtverci)' }, { group: 'B', label: 'Střední (mediální) úsečka ∜k' }, { group: 'C', label: 'Střední plocha' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.32': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["A", "AD", "B", "BA", "BD", "C", "CA", "CB", "CD", "D", "E"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Střední úsečka (X.32): a=${a.toFixed(1)}, b=${b.toFixed(1)} ⇒ střední √(a·b) = ${Math.sqrt(a*b).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Racionální úsečky (ve čtverci)' }, { group: 'B', label: 'Střední (mediální) úsečka ∜k' }, { group: 'C', label: 'Střední plocha' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.33': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AE", "AF", "BC", "BD", "D", "DC", "EB", "EF", "FB"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Střední úsečka (X.33): a=${a.toFixed(1)}, b=${b.toFixed(1)} ⇒ střední √(a·b) = ${Math.sqrt(a*b).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Racionální úsečky (ve čtverci)' }, { group: 'B', label: 'Střední (mediální) úsečka ∜k' }, { group: 'C', label: 'Střední plocha' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.34': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AD", "AF", "BC", "BE", "DB", "E", "F", "FB", "FD"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Střední úsečka (X.34): a=${a.toFixed(1)}, b=${b.toFixed(1)} ⇒ střední √(a·b) = ${Math.sqrt(a*b).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Racionální úsečky (ve čtverci)' }, { group: 'B', label: 'Střední (mediální) úsečka ∜k' }, { group: 'C', label: 'Střední plocha' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.35': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AD", "AF", "BC", "BE", "DB", "DF", "FB"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Střední úsečka (X.35): a=${a.toFixed(1)}, b=${b.toFixed(1)} ⇒ střední √(a·b) = ${Math.sqrt(a*b).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Racionální úsečky (ve čtverci)' }, { group: 'B', label: 'Střední (mediální) úsečka ∜k' }, { group: 'C', label: 'Střední plocha' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.36': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "BC"];
          const polyNames = [];
          const ptNames = ["A", "B", "C"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Dvojčlenka (X.36): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x+y = ${(a+b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Větší člen x' }, { group: 'B', label: 'Menší člen y' }, { group: 'C', label: 'Dvojčlenka x + y (řády 1–6)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.37': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "BC"];
          const polyNames = [];
          const ptNames = ["A", "B", "C"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Dvojčlenka (X.37): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x+y = ${(a+b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Větší člen x' }, { group: 'B', label: 'Menší člen y' }, { group: 'C', label: 'Dvojčlenka x + y (řády 1–6)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.38': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "BC", "DE", "DF", "DG", "DH", "EH", "HF", "HG"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Dvojčlenka (X.38): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x+y = ${(a+b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Větší člen x' }, { group: 'B', label: 'Menší člen y' }, { group: 'C', label: 'Dvojčlenka x + y (řády 1–6)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.39': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "BC"];
          const polyNames = [];
          const ptNames = ["A", "B", "C"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Dvojčlenka (X.39): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x+y = ${(a+b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Větší člen x' }, { group: 'B', label: 'Menší člen y' }, { group: 'C', label: 'Dvojčlenka x + y (řády 1–6)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.40': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "BC"];
          const polyNames = [];
          const ptNames = ["A", "B", "C"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Dvojčlenka (X.40): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x+y = ${(a+b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Větší člen x' }, { group: 'B', label: 'Menší člen y' }, { group: 'C', label: 'Dvojčlenka x + y (řády 1–6)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.41': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "BC", "C", "D", "DB", "DE", "DF", "DG", "DH", "DK", "GF", "GH", "GK"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Dvojčlenka (X.41): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x+y = ${(a+b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Větší člen x' }, { group: 'B', label: 'Menší člen y' }, { group: 'C', label: 'Dvojčlenka x + y (řády 1–6)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.42': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "AD", "C", "CB", "D", "DB"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Dvojčlenka (X.42): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x+y = ${(a+b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Větší člen x' }, { group: 'B', label: 'Menší člen y' }, { group: 'C', label: 'Dvojčlenka x + y (řády 1–6)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.43': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "AD", "C", "CB", "D", "DB"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Dvojčlenka (X.43): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x+y = ${(a+b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Větší člen x' }, { group: 'B', label: 'Menší člen y' }, { group: 'C', label: 'Dvojčlenka x + y (řády 1–6)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.44': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "AD", "C", "CB", "D", "DB", "EF", "EG", "EH", "EK", "EL", "HK", "MK"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Dvojčlenka (X.44): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x+y = ${(a+b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Větší člen x' }, { group: 'B', label: 'Menší člen y' }, { group: 'C', label: 'Dvojčlenka x + y (řády 1–6)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.45': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "AD", "C", "CB", "D", "DB"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Dvojčlenka (X.45): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x+y = ${(a+b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Větší člen x' }, { group: 'B', label: 'Menší člen y' }, { group: 'C', label: 'Dvojčlenka x + y (řády 1–6)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.46': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "AD", "C", "CB", "D", "DB"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Dvojčlenka (X.46): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x+y = ${(a+b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Větší člen x' }, { group: 'B', label: 'Menší člen y' }, { group: 'C', label: 'Dvojčlenka x + y (řády 1–6)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.47': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "AD", "BD", "C", "CB", "D", "EF", "EG", "EK", "EL", "HE", "HK", "MK"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Dvojčlenka (X.47): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x+y = ${(a+b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Větší člen x' }, { group: 'B', label: 'Menší člen y' }, { group: 'C', label: 'Dvojčlenka x + y (řády 1–6)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.48': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "CB", "D", "EF", "EG", "FG", "H"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Dvojčlenka (X.48): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x+y = ${(a+b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Větší člen x' }, { group: 'B', label: 'Menší člen y' }, { group: 'C', label: 'Dvojčlenka x + y (řády 1–6)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.49': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "CB", "D", "EF", "EG", "FG", "H"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Dvojčlenka (X.49): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x+y = ${(a+b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Větší člen x' }, { group: 'B', label: 'Menší člen y' }, { group: 'C', label: 'Dvojčlenka x + y (řády 1–6)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.50': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "CB", "D", "E", "FG", "FH", "GH", "K"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Dvojčlenka (X.50): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x+y = ${(a+b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Větší člen x' }, { group: 'B', label: 'Menší člen y' }, { group: 'C', label: 'Dvojčlenka x + y (řády 1–6)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.51': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "CB", "D", "EF", "EG", "FG", "H"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Dvojčlenka (X.51): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x+y = ${(a+b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Větší člen x' }, { group: 'B', label: 'Menší člen y' }, { group: 'C', label: 'Dvojčlenka x + y (řády 1–6)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.52': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "CB", "D", "EF", "EG", "FG", "H"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Dvojčlenka (X.52): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x+y = ${(a+b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Větší člen x' }, { group: 'B', label: 'Menší člen y' }, { group: 'C', label: 'Dvojčlenka x + y (řády 1–6)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.53': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "BE", "BG", "CB", "D", "DB", "DG", "E", "FB", "FG", "FH", "GH", "K"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Dvojčlenka (X.53): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x+y = ${(a+b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Větší člen x' }, { group: 'B', label: 'Menší člen y' }, { group: 'C', label: 'Dvojčlenka x + y (řády 1–6)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.54': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "AD", "AE", "AG", "E", "ED", "EF", "EK", "F", "FL", "G", "GE", "GH"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N", "O", "P", "Q", "R", "S"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Dvojčlenka (X.54): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x+y = ${(a+b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Větší člen x' }, { group: 'B', label: 'Menší člen y' }, { group: 'C', label: 'Dvojčlenka x + y (řády 1–6)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.55': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "AD", "AE", "AG", "E", "ED", "EF", "EK", "F", "FL", "G", "GE", "GH"];
          const polyNames = ["ABCD"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N", "O", "P", "Q", "R", "S"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Dvojčlenka (X.55): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x+y = ${(a+b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Větší člen x' }, { group: 'B', label: 'Menší člen y' }, { group: 'C', label: 'Dvojčlenka x + y (řády 1–6)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.56': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "AD", "AE", "E", "ED", "EF", "EK", "EL", "MN", "MO", "MR", "NO"];
          const polyNames = ["ABCD"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "K", "L", "M", "N", "O", "R"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Dvojčlenka (X.56): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x+y = ${(a+b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Větší člen x' }, { group: 'B', label: 'Menší člen y' }, { group: 'C', label: 'Dvojčlenka x + y (řády 1–6)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.57': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "AD", "AE", "AG", "E", "ED", "EF", "EK", "F", "FL", "GE", "GH", "MO"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N", "O", "Q", "R", "S"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Dvojčlenka (X.57): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x+y = ${(a+b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Větší člen x' }, { group: 'B', label: 'Menší člen y' }, { group: 'C', label: 'Dvojčlenka x + y (řády 1–6)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.58': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "AD", "AE", "AG", "AH", "AK", "E", "ED", "GE", "HE", "MN", "MO", "NO"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N", "O", "R"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Dvojčlenka (X.58): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x+y = ${(a+b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Větší člen x' }, { group: 'B', label: 'Menší člen y' }, { group: 'C', label: 'Dvojčlenka x + y (řády 1–6)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.59': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "AD", "AE", "AK", "E", "ED", "EK", "EL", "FE", "MN", "MO", "MR", "NO"];
          const polyNames = ["ABCD"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "K", "L", "M", "N", "O", "R"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Dvojčlenka (X.59): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x+y = ${(a+b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Větší člen x' }, { group: 'B', label: 'Menší člen y' }, { group: 'C', label: 'Dvojčlenka x + y (řády 1–6)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.60': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "BC", "C", "DE", "DG", "DH", "KL", "MF", "MG", "MO", "N", "NF", "NO"];
          const polyNames = ["DEFG"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N", "O"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Dvojčlenka (X.60): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x+y = ${(a+b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Větší člen x' }, { group: 'B', label: 'Menší člen y' }, { group: 'C', label: 'Dvojčlenka x + y (řády 1–6)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.61': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "C", "CB", "DE", "DF", "DG", "DH", "DL", "KL", "MD", "MF", "MG", "ML"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Dvojčlenka (X.61): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x+y = ${(a+b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Větší člen x' }, { group: 'B', label: 'Menší člen y' }, { group: 'C', label: 'Dvojčlenka x + y (řády 1–6)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.62': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "C", "CB", "DE", "DF", "DG", "DK", "DL", "KM", "MD", "MF", "MG", "ML"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "K", "L", "M", "N"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Dvojčlenka (X.62): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x+y = ${(a+b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Větší člen x' }, { group: 'B', label: 'Menší člen y' }, { group: 'C', label: 'Dvojčlenka x + y (řády 1–6)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.63': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "C", "CB", "DE", "DF", "DG", "DK", "DL", "DM", "KM", "MF", "MG", "ML"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Dvojčlenka (X.63): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x+y = ${(a+b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Větší člen x' }, { group: 'B', label: 'Menší člen y' }, { group: 'C', label: 'Dvojčlenka x + y (řády 1–6)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.64': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "C", "CB", "DE", "DF", "DG", "DK", "DL", "DM", "KM", "MF", "MG", "MN"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "K", "L", "M", "N"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Dvojčlenka (X.64): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x+y = ${(a+b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Větší člen x' }, { group: 'B', label: 'Menší člen y' }, { group: 'C', label: 'Dvojčlenka x + y (řády 1–6)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.65': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "C", "CB", "DE", "DF", "DG", "DK", "DL", "DM", "KM", "MF", "MG", "MN"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "K", "L", "M", "N"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Dvojčlenka (X.65): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x+y = ${(a+b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Větší člen x' }, { group: 'B', label: 'Menší člen y' }, { group: 'C', label: 'Dvojčlenka x + y (řády 1–6)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.66': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AE", "CD", "CF", "E", "EB", "FD"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Dvojčlenka (X.66): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x+y = ${(a+b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Větší člen x' }, { group: 'B', label: 'Menší člen y' }, { group: 'C', label: 'Dvojčlenka x + y (řády 1–6)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.67': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AE", "CD", "CF", "E", "EB", "FD"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Dvojčlenka (X.67): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x+y = ${(a+b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Větší člen x' }, { group: 'B', label: 'Menší člen y' }, { group: 'C', label: 'Dvojčlenka x + y (řády 1–6)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.68': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AE", "CD", "CF", "E", "EB", "FD"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Dvojčlenka (X.68): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x+y = ${(a+b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Větší člen x' }, { group: 'B', label: 'Menší člen y' }, { group: 'C', label: 'Dvojčlenka x + y (řády 1–6)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.69': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AE", "CD", "CF", "E", "EB", "FD"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Dvojčlenka (X.69): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x+y = ${(a+b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Větší člen x' }, { group: 'B', label: 'Menší člen y' }, { group: 'C', label: 'Dvojčlenka x + y (řády 1–6)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.70': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AE", "CD", "CF", "E", "EB", "FD"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Dvojčlenka (X.70): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x+y = ${(a+b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Větší člen x' }, { group: 'B', label: 'Menší člen y' }, { group: 'C', label: 'Dvojčlenka x + y (řády 1–6)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.71': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AD", "CD", "EF", "EG", "EH", "EI", "EK", "H", "HI", "HK"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "K"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Dvojčlenka (X.71): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x+y = ${(a+b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Větší člen x' }, { group: 'B', label: 'Menší člen y' }, { group: 'C', label: 'Dvojčlenka x + y (řády 1–6)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.72': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AD", "CD", "EF", "EG", "EH", "EI", "EK", "HI", "HK"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "K"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Dvojčlenka (X.72): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x+y = ${(a+b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Větší člen x' }, { group: 'B', label: 'Menší člen y' }, { group: 'C', label: 'Dvojčlenka x + y (řády 1–6)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.73': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "BC"];
          const polyNames = [];
          const ptNames = ["A", "B", "C"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Úsečnice (X.73): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x−y = ${Math.max(0.1, a-b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Celá úsečka x' }, { group: 'B', label: 'Přídavek y' }, { group: 'C', label: 'Úsečnice (apotoma) x − y' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.74': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "BC"];
          const polyNames = [];
          const ptNames = ["A", "B", "C"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Úsečnice (X.74): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x−y = ${Math.max(0.1, a-b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Celá úsečka x' }, { group: 'B', label: 'Přídavek y' }, { group: 'C', label: 'Úsečnice (apotoma) x − y' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.75': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "CB", "DE", "DF", "DG", "DH", "DI", "FE", "FG"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "I"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Úsečnice (X.75): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x−y = ${Math.max(0.1, a-b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Celá úsečka x' }, { group: 'B', label: 'Přídavek y' }, { group: 'C', label: 'Úsečnice (apotoma) x − y' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.76': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "BC"];
          const polyNames = [];
          const ptNames = ["A", "B", "C"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Úsečnice (X.76): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x−y = ${Math.max(0.1, a-b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Celá úsečka x' }, { group: 'B', label: 'Přídavek y' }, { group: 'C', label: 'Úsečnice (apotoma) x − y' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.77': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "BC"];
          const polyNames = [];
          const ptNames = ["A", "B", "C"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Úsečnice (X.77): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x−y = ${Math.max(0.1, a-b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Celá úsečka x' }, { group: 'B', label: 'Přídavek y' }, { group: 'C', label: 'Úsečnice (apotoma) x − y' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.78': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "BC", "DE", "DF", "DG", "DH", "DI", "FE", "FG", "FH"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "I"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Úsečnice (X.78): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x−y = ${Math.max(0.1, a-b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Celá úsečka x' }, { group: 'B', label: 'Přídavek y' }, { group: 'C', label: 'Úsečnice (apotoma) x − y' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.79': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "AD", "BC", "BD"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Úsečnice (X.79): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x−y = ${Math.max(0.1, a-b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Celá úsečka x' }, { group: 'B', label: 'Přídavek y' }, { group: 'C', label: 'Úsečnice (apotoma) x − y' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.80': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "AD", "BC", "DB"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Úsečnice (X.80): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x−y = ${Math.max(0.1, a-b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Celá úsečka x' }, { group: 'B', label: 'Přídavek y' }, { group: 'C', label: 'Úsečnice (apotoma) x − y' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.81': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "AD", "BC", "BD", "EF", "EG", "EI", "EL", "EM", "EN", "HG", "HI", "HM"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "L", "M", "N"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Úsečnice (X.81): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x−y = ${Math.max(0.1, a-b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Celá úsečka x' }, { group: 'B', label: 'Přídavek y' }, { group: 'C', label: 'Úsečnice (apotoma) x − y' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.82': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "AD", "BC", "BD"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Úsečnice (X.82): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x−y = ${Math.max(0.1, a-b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Celá úsečka x' }, { group: 'B', label: 'Přídavek y' }, { group: 'C', label: 'Úsečnice (apotoma) x − y' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.83': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "AD", "BC", "BD"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Úsečnice (X.83): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x−y = ${Math.max(0.1, a-b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Celá úsečka x' }, { group: 'B', label: 'Přídavek y' }, { group: 'C', label: 'Úsečnice (apotoma) x − y' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.84': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "AD", "BC", "BD", "EF", "EG", "EI", "EL", "EM", "EN", "HG", "HI", "HM"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "L", "M", "N"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Úsečnice (X.84): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x−y = ${Math.max(0.1, a-b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Celá úsečka x' }, { group: 'B', label: 'Přídavek y' }, { group: 'C', label: 'Úsečnice (apotoma) x − y' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.85': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["A", "BC", "BG", "DE", "EF", "FD", "GC", "H"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Úsečnice (X.85): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x−y = ${Math.max(0.1, a-b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Celá úsečka x' }, { group: 'B', label: 'Přídavek y' }, { group: 'C', label: 'Úsečnice (apotoma) x − y' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.86': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["A", "BC", "DE", "DF", "EF", "GB", "GC", "H"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Úsečnice (X.86): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x−y = ${Math.max(0.1, a-b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Celá úsečka x' }, { group: 'B', label: 'Přídavek y' }, { group: 'C', label: 'Úsečnice (apotoma) x − y' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.87': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["A", "BC", "BD", "CD", "E", "FG", "FH", "GH", "K"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Úsečnice (X.87): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x−y = ${Math.max(0.1, a-b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Celá úsečka x' }, { group: 'B', label: 'Přídavek y' }, { group: 'C', label: 'Úsečnice (apotoma) x − y' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.88': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["A", "BC", "BG", "DE", "DF", "FE", "GC", "H"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Úsečnice (X.88): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x−y = ${Math.max(0.1, a-b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Celá úsečka x' }, { group: 'B', label: 'Přídavek y' }, { group: 'C', label: 'Úsečnice (apotoma) x − y' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.89': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["A", "BC", "CG", "DE", "DF", "FE", "GB", "H"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Úsečnice (X.89): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x−y = ${Math.max(0.1, a-b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Celá úsečka x' }, { group: 'B', label: 'Přídavek y' }, { group: 'C', label: 'Úsečnice (apotoma) x − y' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.90': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["A", "BC", "BD", "CD", "E", "FG", "FH", "GH", "K"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Úsečnice (X.90): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x−y = ${Math.max(0.1, a-b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Celá úsečka x' }, { group: 'B', label: 'Přídavek y' }, { group: 'C', label: 'Úsečnice (apotoma) x − y' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.91': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "AD", "AF", "AG", "DG", "E", "EG", "EH", "F", "FG", "FI", "G", "GK"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "K", "L", "M", "N", "O", "P", "R", "S", "T"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Úsečnice (X.91): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x−y = ${Math.max(0.1, a-b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Celá úsečka x' }, { group: 'B', label: 'Přídavek y' }, { group: 'C', label: 'Úsečnice (apotoma) x − y' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.92': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "AD", "AF", "AG", "AI", "DE", "DG", "DH", "E", "EG", "EK", "FG", "FK"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "K", "L", "M", "N", "O", "P", "R", "S", "T"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Úsečnice (X.92): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x−y = ${Math.max(0.1, a-b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Celá úsečka x' }, { group: 'B', label: 'Přídavek y' }, { group: 'C', label: 'Úsečnice (apotoma) x − y' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.93': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "AD", "AF", "AG", "DG", "E", "EG", "EH", "F", "FG", "FI", "G", "GK"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "K", "L", "M", "N", "O", "P", "R", "S", "T"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Úsečnice (X.93): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x−y = ${Math.max(0.1, a-b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Celá úsečka x' }, { group: 'B', label: 'Přídavek y' }, { group: 'C', label: 'Úsečnice (apotoma) x − y' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.94': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "AD", "AF", "AG", "DG", "E", "EG", "EH", "F", "FG", "FI", "G", "GK"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "K", "L", "M", "N", "O", "P", "R", "S", "T"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Úsečnice (X.94): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x−y = ${Math.max(0.1, a-b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Celá úsečka x' }, { group: 'B', label: 'Přídavek y' }, { group: 'C', label: 'Úsečnice (apotoma) x − y' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.95': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "AD", "AF", "AG", "AI", "AK", "DG", "DK", "E", "EG", "FG", "LM", "NO"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "I", "K", "L", "M", "N", "O", "P", "R"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Úsečnice (X.95): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x−y = ${Math.max(0.1, a-b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Celá úsečka x' }, { group: 'B', label: 'Přídavek y' }, { group: 'C', label: 'Úsečnice (apotoma) x − y' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.96': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "AD", "AF", "AG", "AI", "AK", "DG", "DK", "E", "EG", "FG", "FK", "LM"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "I", "K", "L", "M", "N", "O", "P", "R"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Úsečnice (X.96): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x−y = ${Math.max(0.1, a-b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Celá úsečka x' }, { group: 'B', label: 'Přídavek y' }, { group: 'C', label: 'Úsečnice (apotoma) x − y' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.97': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AG", "BG", "CD", "CE", "CF", "CH", "CL", "FL", "FM", "FO", "KL", "N", "NO"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N", "O"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Úsečnice (X.97): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x−y = ${Math.max(0.1, a-b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Celá úsečka x' }, { group: 'B', label: 'Přídavek y' }, { group: 'C', label: 'Úsečnice (apotoma) x − y' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.98': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AG", "BG", "CD", "CE", "CF", "CH", "CK", "CL", "CM", "FE", "FL", "KL", "KM"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N", "O"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Úsečnice (X.98): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x−y = ${Math.max(0.1, a-b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Celá úsečka x' }, { group: 'B', label: 'Přídavek y' }, { group: 'C', label: 'Úsečnice (apotoma) x − y' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.99': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AG", "BG", "CD", "CE", "CF", "CH", "CK", "CL", "CM", "KH", "KL", "KM", "LF"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N", "O"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Úsečnice (X.99): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x−y = ${Math.max(0.1, a-b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Celá úsečka x' }, { group: 'B', label: 'Přídavek y' }, { group: 'C', label: 'Úsečnice (apotoma) x − y' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.100': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AG", "BG", "CD", "CE", "CF", "CH", "CK", "CL", "CM", "FL", "FM", "KL", "KM"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N", "O"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Úsečnice (X.100): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x−y = ${Math.max(0.1, a-b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Celá úsečka x' }, { group: 'B', label: 'Přídavek y' }, { group: 'C', label: 'Úsečnice (apotoma) x − y' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.101': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AG", "BG", "CD", "CE", "CF", "CH", "CL", "CM", "FL", "FM", "KL", "N", "NO"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N", "O"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Úsečnice (X.101): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x−y = ${Math.max(0.1, a-b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Celá úsečka x' }, { group: 'B', label: 'Přídavek y' }, { group: 'C', label: 'Úsečnice (apotoma) x − y' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.102': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AG", "BG", "CD", "CE", "CF", "CH", "CK", "CL", "CM", "FE", "FL", "FM", "KL"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N", "O"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Úsečnice (X.102): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x−y = ${Math.max(0.1, a-b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Celá úsečka x' }, { group: 'B', label: 'Přídavek y' }, { group: 'C', label: 'Úsečnice (apotoma) x − y' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.103': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AE", "BE", "CD", "CF", "DF"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Úsečnice (X.103): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x−y = ${Math.max(0.1, a-b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Celá úsečka x' }, { group: 'B', label: 'Přídavek y' }, { group: 'C', label: 'Úsečnice (apotoma) x − y' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.104': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AE", "CD", "CF", "DF", "EB"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Úsečnice (X.104): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x−y = ${Math.max(0.1, a-b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Celá úsečka x' }, { group: 'B', label: 'Přídavek y' }, { group: 'C', label: 'Úsečnice (apotoma) x − y' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.105': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AE", "CD", "CF", "EB", "FD"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Úsečnice (X.105): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x−y = ${Math.max(0.1, a-b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Celá úsečka x' }, { group: 'B', label: 'Přídavek y' }, { group: 'C', label: 'Úsečnice (apotoma) x − y' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.106': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AE", "BE", "CD", "CF", "FD"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Úsečnice (X.106): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x−y = ${Math.max(0.1, a-b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Celá úsečka x' }, { group: 'B', label: 'Přídavek y' }, { group: 'C', label: 'Úsečnice (apotoma) x − y' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.107': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AE", "BE", "CD", "CF", "FD"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Úsečnice (X.107): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x−y = ${Math.max(0.1, a-b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Celá úsečka x' }, { group: 'B', label: 'Přídavek y' }, { group: 'C', label: 'Úsečnice (apotoma) x − y' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.108': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["BC", "BD", "EC", "FG", "FH", "FK", "GH", "GK", "KH", "LH"];
          const polyNames = [];
          const ptNames = ["B", "C", "D", "E", "F", "G", "H", "K", "L"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Úsečnice (X.108): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x−y = ${Math.max(0.1, a-b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Celá úsečka x' }, { group: 'B', label: 'Přídavek y' }, { group: 'C', label: 'Úsečnice (apotoma) x − y' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.109': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["BC", "BD", "EC", "FG", "FH", "KF", "KH", "LH"];
          const polyNames = [];
          const ptNames = ["B", "C", "D", "E", "F", "G", "H", "K", "L"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Úsečnice (X.109): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x−y = ${Math.max(0.1, a-b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Celá úsečka x' }, { group: 'B', label: 'Přídavek y' }, { group: 'C', label: 'Úsečnice (apotoma) x − y' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.110': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["BC", "BD", "EC", "FG", "FH", "FK", "GH", "GK", "KH", "KL", "LH"];
          const polyNames = [];
          const ptNames = ["B", "C", "D", "E", "F", "G", "H", "K", "L"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Úsečnice (X.110): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x−y = ${Math.max(0.1, a-b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Celá úsečka x' }, { group: 'B', label: 'Přídavek y' }, { group: 'C', label: 'Úsečnice (apotoma) x − y' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.111': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "CE", "DC", "DE", "DF", "DG", "EF", "G", "GE", "GF"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Úsečnice (X.111): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x−y = ${Math.max(0.1, a-b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Celá úsečka x' }, { group: 'B', label: 'Přídavek y' }, { group: 'C', label: 'Úsečnice (apotoma) x − y' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.112': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["BC", "DB", "DC", "EF", "EH", "FK", "G", "HF", "HK", "KE"];
          const polyNames = [];
          const ptNames = ["B", "C", "D", "E", "F", "G", "H", "K"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Úsečnice (X.112): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x−y = ${Math.max(0.1, a-b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Celá úsečka x' }, { group: 'B', label: 'Přídavek y' }, { group: 'C', label: 'Úsečnice (apotoma) x − y' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.113': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["A", "BC", "BD", "DC", "FE", "G", "HE", "HF", "KE", "KF", "KH"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Úsečnice (X.113): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x−y = ${Math.max(0.1, a-b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Celá úsečka x' }, { group: 'B', label: 'Přídavek y' }, { group: 'C', label: 'Úsečnice (apotoma) x − y' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.114': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AF", "CD", "CE", "ED", "FB", "G", "H", "KL", "KM", "ML"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Úsečnice (X.114): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x−y = ${Math.max(0.1, a-b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Celá úsečka x' }, { group: 'B', label: 'Přídavek y' }, { group: 'C', label: 'Úsečnice (apotoma) x − y' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.115': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["B", "C", "D"];
          const polyNames = [];
          const ptNames = ["B", "C", "D"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Úsečnice (X.115): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x−y = ${Math.max(0.1, a-b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Celá úsečka x' }, { group: 'B', label: 'Přídavek y' }, { group: 'C', label: 'Úsečnice (apotoma) x − y' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      }
  };
})(window);
