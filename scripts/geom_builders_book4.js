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
      }
