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
