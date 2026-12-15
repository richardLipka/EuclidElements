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
      }
