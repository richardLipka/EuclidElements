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
      }
