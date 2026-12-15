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
