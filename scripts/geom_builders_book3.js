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
      }
