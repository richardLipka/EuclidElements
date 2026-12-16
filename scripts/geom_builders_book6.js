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
      }
