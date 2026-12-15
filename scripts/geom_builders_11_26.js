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
      }
