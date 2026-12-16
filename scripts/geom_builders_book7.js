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
      }
