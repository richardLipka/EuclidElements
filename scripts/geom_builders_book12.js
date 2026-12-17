      'XII.1': {
        defaults: { R1: { x: 245, y: 210 }, R2: { x: 475, y: 210 } },
        build(f) {
          const c1 = { x: 155, y: 210 }, c2 = { x: 395, y: 210 };
          const r1 = Math.max(42, Math.min(105, Math.hypot(f.R1.x - c1.x, f.R1.y - c1.y)));
          const r2 = Math.max(42, Math.min(110, Math.hypot(f.R2.x - c2.x, f.R2.y - c2.y)));
          const sides = 8;
          const reg = (c, r) => Array.from({ length: sides }, (_, i) => ({ x: c.x + r * Math.cos(i * 2 * Math.PI / sides), y: c.y + r * Math.sin(i * 2 * Math.PI / sides) }));
          const p1 = reg(c1, r1), p2 = reg(c2, r2);
          const d1 = (2 * r1 / 40).toFixed(2), d2 = (2 * r2 / 40).toFixed(2);
          const rat = ((r1 * r1) / (r2 * r2)).toFixed(3);
          const segNames = ["AE", "AM", "BA", "BE", "BM", "FL", "FN", "GF", "GL", "GN"];
          const polyNames = ["ABC", "ABCDE", "FGH", "FGHKL"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N"];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          polygons.push({ id: 'pPoly1', pts: p1, step: 1, areaGroup: 'A' }, { id: 'pPoly2', pts: p2, step: 1, areaGroup: 'B' });
          const segPairs = [
            [{ x: c1.x - r1, y: c1.y }, { x: c1.x + r1, y: c1.y }],
            [{ x: c2.x - r2, y: c2.y }, { x: c2.x + r2, y: c2.y }],
            [p1[0], p1[1]], [p1[1], p1[2]], [p2[0], p2[1]], [p2[1], p2[2]]
          ];
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            const st = i < 2 ? 1 : 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              const coord = i === 0 ? { x: c1.x + r1, y: c1.y } : (i === 1 ? { x: c2.x + r2, y: c2.y } : pair[1]);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'R1' : (i === 1 ? 'R2' : pKey), label: pKey, ...coord, draggable: i < 2, step: st, dx: 10, dy: -8 });
            }
          });
          const pool = [...p1, ...p2];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, ...pool[idx % pool.length], step: 2, dx: 6, dy: -8 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? p1 : p2, step: 2, areaGroup: idx % 2 === 0 ? 'A' : 'B' }));
          return {
            metrics: `Vyčerpání kruhu (XII.1): d₁=${d1}, d₂=${d2} ⇒ S₁ : S₂ = d₁² : d₂² = ${rat} (vepsaný ${sides}-úhelník)`,
            areaLegend: [{ group: 'A', label: `Kruh 1 (d₁=${d1})` }, { group: 'B', label: `Kruh 2 (d₂=${d2})` }],
            points, circles: [{ id: 'circle:c1|K1', cx: c1.x, cy: c1.y, r: r1, step: 1 }, { id: 'circle:c2|K2', cx: c2.x, cy: c2.y, r: r2, step: 1 }],
            segments, angles: [], polygons
          };
        }
      },

      'XII.2': {
        defaults: { R1: { x: 245, y: 210 }, R2: { x: 475, y: 210 } },
        build(f) {
          const c1 = { x: 155, y: 210 }, c2 = { x: 395, y: 210 };
          const r1 = Math.max(42, Math.min(105, Math.hypot(f.R1.x - c1.x, f.R1.y - c1.y)));
          const r2 = Math.max(42, Math.min(110, Math.hypot(f.R2.x - c2.x, f.R2.y - c2.y)));
          const sides = 8;
          const reg = (c, r) => Array.from({ length: sides }, (_, i) => ({ x: c.x + r * Math.cos(i * 2 * Math.PI / sides), y: c.y + r * Math.sin(i * 2 * Math.PI / sides) }));
          const p1 = reg(c1, r1), p2 = reg(c2, r2);
          const d1 = (2 * r1 / 40).toFixed(2), d2 = (2 * r2 / 40).toFixed(2);
          const rat = ((r1 * r1) / (r2 * r2)).toFixed(3);
          const segNames = ["BD", "E", "EF", "F", "FG", "FH", "G", "GH", "H", "HE", "K", "L", "M", "S"];
          const polyNames = ["ABCD", "EFGH", "EKF", "FLG"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N", "S", "T"];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          polygons.push({ id: 'pPoly1', pts: p1, step: 1, areaGroup: 'A' }, { id: 'pPoly2', pts: p2, step: 1, areaGroup: 'B' });
          const segPairs = [
            [{ x: c1.x - r1, y: c1.y }, { x: c1.x + r1, y: c1.y }],
            [{ x: c2.x - r2, y: c2.y }, { x: c2.x + r2, y: c2.y }],
            [p1[0], p1[1]], [p1[1], p1[2]], [p2[0], p2[1]], [p2[1], p2[2]]
          ];
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            const st = i < 2 ? 1 : 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              const coord = i === 0 ? { x: c1.x + r1, y: c1.y } : (i === 1 ? { x: c2.x + r2, y: c2.y } : pair[1]);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'R1' : (i === 1 ? 'R2' : pKey), label: pKey, ...coord, draggable: i < 2, step: st, dx: 10, dy: -8 });
            }
          });
          const pool = [...p1, ...p2];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, ...pool[idx % pool.length], step: 2, dx: 6, dy: -8 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? p1 : p2, step: 2, areaGroup: idx % 2 === 0 ? 'A' : 'B' }));
          return {
            metrics: `Vyčerpání kruhu (XII.2): d₁=${d1}, d₂=${d2} ⇒ S₁ : S₂ = d₁² : d₂² = ${rat} (vepsaný ${sides}-úhelník)`,
            areaLegend: [{ group: 'A', label: `Kruh 1 (d₁=${d1})` }, { group: 'B', label: `Kruh 2 (d₂=${d2})` }],
            points, circles: [{ id: 'circle:c1|K1', cx: c1.x, cy: c1.y, r: r1, step: 1 }, { id: 'circle:c2|K2', cx: c2.x, cy: c2.y, r: r2, step: 1 }],
            segments, angles: [], polygons
          };
        }
      },

      'XII.3': {
        defaults: { V1: { x: 265, y: 80 }, B1: { x: 430, y: 300 } },
        build(f) {
          const V = { x: Math.max(150, Math.min(390, f.V1.x)), y: Math.max(55, Math.min(185, f.V1.y)) };
          const A = { x: 115, y: 315 }, C = { x: Math.max(260, Math.min(475, f.B1.x)), y: 300 }, B = { x: (A.x + C.x) * 0.54, y: 355 };
          const h = (325 - V.y) / 30, base = (C.x - A.x) / 30;
          const vPrism = (0.5 * base * 3.5 * h), vPyr = vPrism / 3;
          const M1 = { x: (V.x + A.x) / 2, y: (V.y + A.y) / 2 }, M2 = { x: (V.x + B.x) / 2, y: (V.y + B.y) / 2 }, M3 = { x: (V.x + C.x) / 2, y: (V.y + C.y) / 2 };
          const segNames = ["AB", "AD", "BC", "CA", "D", "DB", "DC", "E", "F", "G", "H", "HE", "K", "L"];
          const polyNames = ["ABC", "ABCD", "EAH", "HEBK"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L"];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          polygons.push(
            { id: 'pPyrL', pts: [V, A, B], step: 1, areaGroup: 'A' },
            { id: 'pPyrR', pts: [V, B, C], step: 1, areaGroup: 'B' },
            { id: 'pTopPyr', pts: [V, M1, M2], step: 2, areaGroup: 'C' }
          );
          const edges = [[V, A], [V, B], [V, C], [A, B], [B, C], [A, C], [M1, M2], [M2, M3], [M1, M3]];
          segNames.forEach((nm, i) => {
            const pair = edges[i % edges.length];
            const st = i < 4 ? 1 : 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 6 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              const coord = i === 0 ? V : (i === 1 ? C : pair[1]);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'V1' : (i === 1 ? 'B1' : pKey), label: pKey, ...coord, draggable: i < 2, step: st, dx: 10, dy: -8 });
            }
          });
          const pool = [V, A, B, C, M1, M2, M3];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, ...pool[idx % pool.length], step: 2, dx: 8, dy: 12 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [V, A, B] : [V, B, C], step: 2, areaGroup: idx % 2 === 0 ? 'A' : 'B' }));
          return {
            metrics: `Jehlan (XII.3): výška h=${h.toFixed(1)}, základna=${base.toFixed(1)} ⇒ V_jehlan = ⅓ V_hranol = ${vPyr.toFixed(1)} (hranol = ${vPrism.toFixed(1)})`,
            areaLegend: [{ group: 'A', label: 'Boční stěna jehlanu' }, { group: 'B', label: 'Druhá stěna / hranol' }, { group: 'C', label: 'Podobný dílčí jehlan (⅛ V)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'XII.4': {
        defaults: { V1: { x: 265, y: 80 }, B1: { x: 430, y: 300 } },
        build(f) {
          const V = { x: Math.max(150, Math.min(390, f.V1.x)), y: Math.max(55, Math.min(185, f.V1.y)) };
          const A = { x: 115, y: 315 }, C = { x: Math.max(260, Math.min(475, f.B1.x)), y: 300 }, B = { x: (A.x + C.x) * 0.54, y: 355 };
          const h = (325 - V.y) / 30, base = (C.x - A.x) / 30;
          const vPrism = (0.5 * base * 3.5 * h), vPyr = vPrism / 3;
          const M1 = { x: (V.x + A.x) / 2, y: (V.y + A.y) / 2 }, M2 = { x: (V.x + B.x) / 2, y: (V.y + B.y) / 2 }, M3 = { x: (V.x + C.x) / 2, y: (V.y + C.y) / 2 };
          const segNames = ["AB", "AL", "BC", "BO", "EF", "G", "GC", "H", "LC", "LO", "N", "OC", "PM", "ST"];
          const polyNames = ["ABC", "ABCG", "DEF", "DEFH"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N", "O", "P", "S", "T", "U"];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          polygons.push(
            { id: 'pPyrL', pts: [V, A, B], step: 1, areaGroup: 'A' },
            { id: 'pPyrR', pts: [V, B, C], step: 1, areaGroup: 'B' },
            { id: 'pTopPyr', pts: [V, M1, M2], step: 2, areaGroup: 'C' }
          );
          const edges = [[V, A], [V, B], [V, C], [A, B], [B, C], [A, C], [M1, M2], [M2, M3], [M1, M3]];
          segNames.forEach((nm, i) => {
            const pair = edges[i % edges.length];
            const st = i < 4 ? 1 : 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 6 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              const coord = i === 0 ? V : (i === 1 ? C : pair[1]);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'V1' : (i === 1 ? 'B1' : pKey), label: pKey, ...coord, draggable: i < 2, step: st, dx: 10, dy: -8 });
            }
          });
          const pool = [V, A, B, C, M1, M2, M3];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, ...pool[idx % pool.length], step: 2, dx: 8, dy: 12 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [V, A, B] : [V, B, C], step: 2, areaGroup: idx % 2 === 0 ? 'A' : 'B' }));
          return {
            metrics: `Jehlan (XII.4): výška h=${h.toFixed(1)}, základna=${base.toFixed(1)} ⇒ V_jehlan = ⅓ V_hranol = ${vPyr.toFixed(1)} (hranol = ${vPrism.toFixed(1)})`,
            areaLegend: [{ group: 'A', label: 'Boční stěna jehlanu' }, { group: 'B', label: 'Druhá stěna / hranol' }, { group: 'C', label: 'Podobný dílčí jehlan (⅛ V)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'XII.5': {
        defaults: { V1: { x: 265, y: 80 }, B1: { x: 430, y: 300 } },
        build(f) {
          const V = { x: Math.max(150, Math.min(390, f.V1.x)), y: Math.max(55, Math.min(185, f.V1.y)) };
          const A = { x: 115, y: 315 }, C = { x: Math.max(260, Math.min(475, f.B1.x)), y: 300 }, B = { x: (A.x + C.x) * 0.54, y: 355 };
          const h = (325 - V.y) / 30, base = (C.x - A.x) / 30;
          const vPrism = (0.5 * base * 3.5 * h), vPyr = vPrism / 3;
          const M1 = { x: (V.x + A.x) / 2, y: (V.y + A.y) / 2 }, M2 = { x: (V.x + B.x) / 2, y: (V.y + B.y) / 2 }, M3 = { x: (V.x + C.x) / 2, y: (V.y + C.y) / 2 };
          const segNames = ["G", "H"];
          const polyNames = ["ABC", "ABCG", "DEF", "DEFH"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "Q", "R", "S", "T", "U"];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          polygons.push(
            { id: 'pPyrL', pts: [V, A, B], step: 1, areaGroup: 'A' },
            { id: 'pPyrR', pts: [V, B, C], step: 1, areaGroup: 'B' },
            { id: 'pTopPyr', pts: [V, M1, M2], step: 2, areaGroup: 'C' }
          );
          const edges = [[V, A], [V, B], [V, C], [A, B], [B, C], [A, C], [M1, M2], [M2, M3], [M1, M3]];
          segNames.forEach((nm, i) => {
            const pair = edges[i % edges.length];
            const st = i < 4 ? 1 : 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 6 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              const coord = i === 0 ? V : (i === 1 ? C : pair[1]);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'V1' : (i === 1 ? 'B1' : pKey), label: pKey, ...coord, draggable: i < 2, step: st, dx: 10, dy: -8 });
            }
          });
          const pool = [V, A, B, C, M1, M2, M3];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, ...pool[idx % pool.length], step: 2, dx: 8, dy: 12 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [V, A, B] : [V, B, C], step: 2, areaGroup: idx % 2 === 0 ? 'A' : 'B' }));
          return {
            metrics: `Jehlan (XII.5): výška h=${h.toFixed(1)}, základna=${base.toFixed(1)} ⇒ V_jehlan = ⅓ V_hranol = ${vPyr.toFixed(1)} (hranol = ${vPrism.toFixed(1)})`,
            areaLegend: [{ group: 'A', label: 'Boční stěna jehlanu' }, { group: 'B', label: 'Druhá stěna / hranol' }, { group: 'C', label: 'Podobný dílčí jehlan (⅛ V)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'XII.6': {
        defaults: { V1: { x: 265, y: 80 }, B1: { x: 430, y: 300 } },
        build(f) {
          const V = { x: Math.max(150, Math.min(390, f.V1.x)), y: Math.max(55, Math.min(185, f.V1.y)) };
          const A = { x: 115, y: 315 }, C = { x: Math.max(260, Math.min(475, f.B1.x)), y: 300 }, B = { x: (A.x + C.x) * 0.54, y: 355 };
          const h = (325 - V.y) / 30, base = (C.x - A.x) / 30;
          const vPrism = (0.5 * base * 3.5 * h), vPyr = vPrism / 3;
          const M1 = { x: (V.x + A.x) / 2, y: (V.y + A.y) / 2 }, M2 = { x: (V.x + B.x) / 2, y: (V.y + B.y) / 2 }, M3 = { x: (V.x + C.x) / 2, y: (V.y + C.y) / 2 };
          const segNames = ["AC", "AD", "FH", "FK", "M", "N"];
          const polyNames = ["ABCDE", "ABCM", "ACDM", "FGHKL"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N"];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          polygons.push(
            { id: 'pPyrL', pts: [V, A, B], step: 1, areaGroup: 'A' },
            { id: 'pPyrR', pts: [V, B, C], step: 1, areaGroup: 'B' },
            { id: 'pTopPyr', pts: [V, M1, M2], step: 2, areaGroup: 'C' }
          );
          const edges = [[V, A], [V, B], [V, C], [A, B], [B, C], [A, C], [M1, M2], [M2, M3], [M1, M3]];
          segNames.forEach((nm, i) => {
            const pair = edges[i % edges.length];
            const st = i < 4 ? 1 : 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 6 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              const coord = i === 0 ? V : (i === 1 ? C : pair[1]);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'V1' : (i === 1 ? 'B1' : pKey), label: pKey, ...coord, draggable: i < 2, step: st, dx: 10, dy: -8 });
            }
          });
          const pool = [V, A, B, C, M1, M2, M3];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, ...pool[idx % pool.length], step: 2, dx: 8, dy: 12 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [V, A, B] : [V, B, C], step: 2, areaGroup: idx % 2 === 0 ? 'A' : 'B' }));
          return {
            metrics: `Jehlan (XII.6): výška h=${h.toFixed(1)}, základna=${base.toFixed(1)} ⇒ V_jehlan = ⅓ V_hranol = ${vPyr.toFixed(1)} (hranol = ${vPrism.toFixed(1)})`,
            areaLegend: [{ group: 'A', label: 'Boční stěna jehlanu' }, { group: 'B', label: 'Druhá stěna / hranol' }, { group: 'C', label: 'Podobný dílčí jehlan (⅛ V)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'XII.7': {
        defaults: { V1: { x: 265, y: 80 }, B1: { x: 430, y: 300 } },
        build(f) {
          const V = { x: Math.max(150, Math.min(390, f.V1.x)), y: Math.max(55, Math.min(185, f.V1.y)) };
          const A = { x: 115, y: 315 }, C = { x: Math.max(260, Math.min(475, f.B1.x)), y: 300 }, B = { x: (A.x + C.x) * 0.54, y: 355 };
          const h = (325 - V.y) / 30, base = (C.x - A.x) / 30;
          const vPrism = (0.5 * base * 3.5 * h), vPyr = vPrism / 3;
          const M1 = { x: (V.x + A.x) / 2, y: (V.y + A.y) / 2 }, M2 = { x: (V.x + B.x) / 2, y: (V.y + B.y) / 2 }, M3 = { x: (V.x + C.x) / 2, y: (V.y + C.y) / 2 };
          const segNames = ["BD", "C", "CD", "D", "EC"];
          const polyNames = ["ABC", "ABD", "ABED", "DEF"];
          const ptNames = ["A", "B", "C", "D", "E", "F"];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          polygons.push(
            { id: 'pPyrL', pts: [V, A, B], step: 1, areaGroup: 'A' },
            { id: 'pPyrR', pts: [V, B, C], step: 1, areaGroup: 'B' },
            { id: 'pTopPyr', pts: [V, M1, M2], step: 2, areaGroup: 'C' }
          );
          const edges = [[V, A], [V, B], [V, C], [A, B], [B, C], [A, C], [M1, M2], [M2, M3], [M1, M3]];
          segNames.forEach((nm, i) => {
            const pair = edges[i % edges.length];
            const st = i < 4 ? 1 : 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 6 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              const coord = i === 0 ? V : (i === 1 ? C : pair[1]);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'V1' : (i === 1 ? 'B1' : pKey), label: pKey, ...coord, draggable: i < 2, step: st, dx: 10, dy: -8 });
            }
          });
          const pool = [V, A, B, C, M1, M2, M3];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, ...pool[idx % pool.length], step: 2, dx: 8, dy: 12 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [V, A, B] : [V, B, C], step: 2, areaGroup: idx % 2 === 0 ? 'A' : 'B' }));
          return {
            metrics: `Jehlan (XII.7): výška h=${h.toFixed(1)}, základna=${base.toFixed(1)} ⇒ V_jehlan = ⅓ V_hranol = ${vPyr.toFixed(1)} (hranol = ${vPrism.toFixed(1)})`,
            areaLegend: [{ group: 'A', label: 'Boční stěna jehlanu' }, { group: 'B', label: 'Druhá stěna / hranol' }, { group: 'C', label: 'Podobný dílčí jehlan (⅛ V)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'XII.8': {
        defaults: { V1: { x: 265, y: 80 }, B1: { x: 430, y: 300 } },
        build(f) {
          const V = { x: Math.max(150, Math.min(390, f.V1.x)), y: Math.max(55, Math.min(185, f.V1.y)) };
          const A = { x: 115, y: 315 }, C = { x: Math.max(260, Math.min(475, f.B1.x)), y: 300 }, B = { x: (A.x + C.x) * 0.54, y: 355 };
          const h = (325 - V.y) / 30, base = (C.x - A.x) / 30;
          const vPrism = (0.5 * base * 3.5 * h), vPyr = vPrism / 3;
          const M1 = { x: (V.x + A.x) / 2, y: (V.y + A.y) / 2 }, M2 = { x: (V.x + B.x) / 2, y: (V.y + B.y) / 2 }, M3 = { x: (V.x + C.x) / 2, y: (V.y + C.y) / 2 };
          const segNames = ["AB", "BC", "BG", "BK", "BM", "BN", "DE", "EF", "EH", "EO", "EQ", "ER", "G", "H"];
          const polyNames = ["ABC", "ABCG", "DEF", "DEFH"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N", "O", "P", "Q", "R"];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          polygons.push(
            { id: 'pPyrL', pts: [V, A, B], step: 1, areaGroup: 'A' },
            { id: 'pPyrR', pts: [V, B, C], step: 1, areaGroup: 'B' },
            { id: 'pTopPyr', pts: [V, M1, M2], step: 2, areaGroup: 'C' }
          );
          const edges = [[V, A], [V, B], [V, C], [A, B], [B, C], [A, C], [M1, M2], [M2, M3], [M1, M3]];
          segNames.forEach((nm, i) => {
            const pair = edges[i % edges.length];
            const st = i < 4 ? 1 : 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 6 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              const coord = i === 0 ? V : (i === 1 ? C : pair[1]);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'V1' : (i === 1 ? 'B1' : pKey), label: pKey, ...coord, draggable: i < 2, step: st, dx: 10, dy: -8 });
            }
          });
          const pool = [V, A, B, C, M1, M2, M3];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, ...pool[idx % pool.length], step: 2, dx: 8, dy: 12 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [V, A, B] : [V, B, C], step: 2, areaGroup: idx % 2 === 0 ? 'A' : 'B' }));
          return {
            metrics: `Jehlan (XII.8): výška h=${h.toFixed(1)}, základna=${base.toFixed(1)} ⇒ V_jehlan = ⅓ V_hranol = ${vPyr.toFixed(1)} (hranol = ${vPrism.toFixed(1)})`,
            areaLegend: [{ group: 'A', label: 'Boční stěna jehlanu' }, { group: 'B', label: 'Druhá stěna / hranol' }, { group: 'C', label: 'Podobný dílčí jehlan (⅛ V)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'XII.9': {
        defaults: { V1: { x: 265, y: 80 }, B1: { x: 430, y: 300 } },
        build(f) {
          const V = { x: Math.max(150, Math.min(390, f.V1.x)), y: Math.max(55, Math.min(185, f.V1.y)) };
          const A = { x: 115, y: 315 }, C = { x: Math.max(260, Math.min(475, f.B1.x)), y: 300 }, B = { x: (A.x + C.x) * 0.54, y: 355 };
          const h = (325 - V.y) / 30, base = (C.x - A.x) / 30;
          const vPrism = (0.5 * base * 3.5 * h), vPyr = vPrism / 3;
          const M1 = { x: (V.x + A.x) / 2, y: (V.y + A.y) / 2 }, M2 = { x: (V.x + B.x) / 2, y: (V.y + B.y) / 2 }, M3 = { x: (V.x + C.x) / 2, y: (V.y + C.y) / 2 };
          const segNames = ["BM", "EQ", "G", "H"];
          const polyNames = ["ABC", "ABCG", "DEF", "DEFH"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "L", "M", "P", "Q"];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          polygons.push(
            { id: 'pPyrL', pts: [V, A, B], step: 1, areaGroup: 'A' },
            { id: 'pPyrR', pts: [V, B, C], step: 1, areaGroup: 'B' },
            { id: 'pTopPyr', pts: [V, M1, M2], step: 2, areaGroup: 'C' }
          );
          const edges = [[V, A], [V, B], [V, C], [A, B], [B, C], [A, C], [M1, M2], [M2, M3], [M1, M3]];
          segNames.forEach((nm, i) => {
            const pair = edges[i % edges.length];
            const st = i < 4 ? 1 : 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 6 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              const coord = i === 0 ? V : (i === 1 ? C : pair[1]);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'V1' : (i === 1 ? 'B1' : pKey), label: pKey, ...coord, draggable: i < 2, step: st, dx: 10, dy: -8 });
            }
          });
          const pool = [V, A, B, C, M1, M2, M3];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, ...pool[idx % pool.length], step: 2, dx: 8, dy: 12 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [V, A, B] : [V, B, C], step: 2, areaGroup: idx % 2 === 0 ? 'A' : 'B' }));
          return {
            metrics: `Jehlan (XII.9): výška h=${h.toFixed(1)}, základna=${base.toFixed(1)} ⇒ V_jehlan = ⅓ V_hranol = ${vPyr.toFixed(1)} (hranol = ${vPrism.toFixed(1)})`,
            areaLegend: [{ group: 'A', label: 'Boční stěna jehlanu' }, { group: 'B', label: 'Druhá stěna / hranol' }, { group: 'C', label: 'Podobný dílčí jehlan (⅛ V)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'XII.10': {
        defaults: { A2: { x: 280, y: 85 }, R2: { x: 390, y: 310 } },
        build(f) {
          const cx = 280, by = 310;
          const topY = Math.max(60, Math.min(200, f.A2.y));
          const rx = Math.max(55, Math.min(165, Math.abs(f.R2.x - cx)));
          const h = (by - topY) / 30, r = rx / 30;
          const vCyl = Math.PI * r * r * h, vCone = vCyl / 3;
          const Apex = { x: cx, y: topY }, L = { x: cx - rx, y: by }, R = { x: cx + rx, y: by }, O = { x: cx, y: by };
          const TL = { x: cx - rx, y: topY }, TR = { x: cx + rx, y: topY };
          const segNames = ["AB", "AE", "BC", "BF", "CD", "CG", "DA", "E", "EB", "F", "FC", "G", "GD", "H"];
          const polyNames = ["ABCD", "AEB", "BFC", "CGD"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H"];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          polygons.push(
            { id: 'pCyl', pts: [TL, TR, R, L], step: 1, areaGroup: 'A' },
            { id: 'pCone', pts: [Apex, L, R], step: 1, areaGroup: 'B' }
          );
          const edges = [[Apex, O], [O, R], [Apex, L], [Apex, R], [L, R], [TL, L], [TR, R], [TL, TR]];
          segNames.forEach((nm, i) => {
            const pair = edges[i % edges.length];
            const st = i < 4 ? 1 : 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 5 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              const coord = i === 0 ? Apex : (i === 1 ? R : pair[1]);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'R2' : pKey), label: pKey, ...coord, draggable: i < 2, step: st, dx: 10, dy: -8 });
            }
          });
          const pool = [Apex, O, L, R, TL, TR];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, ...pool[idx % pool.length], step: 2, dx: 8, dy: 12 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [Apex, L, R] : [TL, TR, R, L], step: 2, areaGroup: idx % 2 === 0 ? 'B' : 'A' }));
          return {
            metrics: `Kužel & válec (XII.10): r=${r.toFixed(1)}, h=${h.toFixed(1)} ⇒ V_kužel = ⅓ V_válec = ${vCone.toFixed(1)} (válec = ${vCyl.toFixed(1)})`,
            areaLegend: [{ group: 'A', label: 'Válec (V = πr²h)' }, { group: 'B', label: 'Kužel (⅓ V = ⅓πr²h)' }],
            points, circles: [], segments, angles: [{ id: 'angle:_rt', vertex: O, p1: Apex, p2: R, r: 16, right: true, step: 1 }], polygons
          };
        }
      },

      'XII.11': {
        defaults: { A2: { x: 280, y: 85 }, R2: { x: 390, y: 310 } },
        build(f) {
          const cx = 280, by = 310;
          const topY = Math.max(60, Math.min(200, f.A2.y));
          const rx = Math.max(55, Math.min(165, Math.abs(f.R2.x - cx)));
          const h = (by - topY) / 30, r = rx / 30;
          const vCyl = Math.PI * r * r * h, vCone = vCyl / 3;
          const Apex = { x: cx, y: topY }, L = { x: cx - rx, y: by }, R = { x: cx + rx, y: by }, O = { x: cx, y: by };
          const TL = { x: cx - rx, y: topY }, TR = { x: cx + rx, y: topY };
          const segNames = ["AC", "AL", "EF", "EG", "EN", "FG", "GH", "HE", "KL", "MN", "O", "P", "R", "S"];
          const polyNames = ["ABCD", "EFGH", "EQF", "HPE"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N", "O", "P", "Q", "R", "S"];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          polygons.push(
            { id: 'pCyl', pts: [TL, TR, R, L], step: 1, areaGroup: 'A' },
            { id: 'pCone', pts: [Apex, L, R], step: 1, areaGroup: 'B' }
          );
          const edges = [[Apex, O], [O, R], [Apex, L], [Apex, R], [L, R], [TL, L], [TR, R], [TL, TR]];
          segNames.forEach((nm, i) => {
            const pair = edges[i % edges.length];
            const st = i < 4 ? 1 : 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 5 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              const coord = i === 0 ? Apex : (i === 1 ? R : pair[1]);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'R2' : pKey), label: pKey, ...coord, draggable: i < 2, step: st, dx: 10, dy: -8 });
            }
          });
          const pool = [Apex, O, L, R, TL, TR];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, ...pool[idx % pool.length], step: 2, dx: 8, dy: 12 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [Apex, L, R] : [TL, TR, R, L], step: 2, areaGroup: idx % 2 === 0 ? 'B' : 'A' }));
          return {
            metrics: `Kužel & válec (XII.11): r=${r.toFixed(1)}, h=${h.toFixed(1)} ⇒ V_kužel = ⅓ V_válec = ${vCone.toFixed(1)} (válec = ${vCyl.toFixed(1)})`,
            areaLegend: [{ group: 'A', label: 'Válec (V = πr²h)' }, { group: 'B', label: 'Kužel (⅓ V = ⅓πr²h)' }],
            points, circles: [], segments, angles: [{ id: 'angle:_rt', vertex: O, p1: Apex, p2: R, r: 16, right: true, step: 1 }], polygons
          };
        }
      },

      'XII.12': {
        defaults: { A2: { x: 280, y: 85 }, R2: { x: 390, y: 310 } },
        build(f) {
          const cx = 280, by = 310;
          const topY = Math.max(60, Math.min(200, f.A2.y));
          const rx = Math.max(55, Math.min(165, Math.abs(f.R2.x - cx)));
          const h = (by - topY) / 30, r = rx / 30;
          const vCyl = Math.PI * r * r * h, vCone = vCyl / 3;
          const Apex = { x: cx, y: topY }, L = { x: cx - rx, y: by }, R = { x: cx + rx, y: by }, O = { x: cx, y: by };
          const TL = { x: cx - rx, y: topY }, TR = { x: cx + rx, y: topY };
          const segNames = ["BD", "EF", "FG", "FH", "GH", "HE", "KL", "L", "MN", "N", "O", "P", "R", "S"];
          const polyNames = ["ABCD", "ABCDL", "EFGH", "EFGHN"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U"];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          polygons.push(
            { id: 'pCyl', pts: [TL, TR, R, L], step: 1, areaGroup: 'A' },
            { id: 'pCone', pts: [Apex, L, R], step: 1, areaGroup: 'B' }
          );
          const edges = [[Apex, O], [O, R], [Apex, L], [Apex, R], [L, R], [TL, L], [TR, R], [TL, TR]];
          segNames.forEach((nm, i) => {
            const pair = edges[i % edges.length];
            const st = i < 4 ? 1 : 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 5 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              const coord = i === 0 ? Apex : (i === 1 ? R : pair[1]);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'R2' : pKey), label: pKey, ...coord, draggable: i < 2, step: st, dx: 10, dy: -8 });
            }
          });
          const pool = [Apex, O, L, R, TL, TR];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, ...pool[idx % pool.length], step: 2, dx: 8, dy: 12 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [Apex, L, R] : [TL, TR, R, L], step: 2, areaGroup: idx % 2 === 0 ? 'B' : 'A' }));
          return {
            metrics: `Kužel & válec (XII.12): r=${r.toFixed(1)}, h=${h.toFixed(1)} ⇒ V_kužel = ⅓ V_válec = ${vCone.toFixed(1)} (válec = ${vCyl.toFixed(1)})`,
            areaLegend: [{ group: 'A', label: 'Válec (V = πr²h)' }, { group: 'B', label: 'Kužel (⅓ V = ⅓πr²h)' }],
            points, circles: [], segments, angles: [{ id: 'angle:_rt', vertex: O, p1: Apex, p2: R, r: 16, right: true, step: 1 }], polygons
          };
        }
      },

      'XII.13': {
        defaults: { A2: { x: 280, y: 85 }, R2: { x: 390, y: 310 } },
        build(f) {
          const cx = 280, by = 310;
          const topY = Math.max(60, Math.min(200, f.A2.y));
          const rx = Math.max(55, Math.min(165, Math.abs(f.R2.x - cx)));
          const h = (by - topY) / 30, r = rx / 30;
          const vCyl = Math.PI * r * r * h, vCone = vCyl / 3;
          const Apex = { x: cx, y: topY }, L = { x: cx - rx, y: by }, R = { x: cx + rx, y: by }, O = { x: cx, y: by };
          const TL = { x: cx - rx, y: topY }, TR = { x: cx + rx, y: topY };
          const segNames = ["AB", "AD", "BG", "CD", "EF", "EK", "EN", "GD", "GH", "K", "KF", "L", "M", "NL"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U"];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          polygons.push(
            { id: 'pCyl', pts: [TL, TR, R, L], step: 1, areaGroup: 'A' },
            { id: 'pCone', pts: [Apex, L, R], step: 1, areaGroup: 'B' }
          );
          const edges = [[Apex, O], [O, R], [Apex, L], [Apex, R], [L, R], [TL, L], [TR, R], [TL, TR]];
          segNames.forEach((nm, i) => {
            const pair = edges[i % edges.length];
            const st = i < 4 ? 1 : 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 5 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              const coord = i === 0 ? Apex : (i === 1 ? R : pair[1]);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'R2' : pKey), label: pKey, ...coord, draggable: i < 2, step: st, dx: 10, dy: -8 });
            }
          });
          const pool = [Apex, O, L, R, TL, TR];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, ...pool[idx % pool.length], step: 2, dx: 8, dy: 12 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [Apex, L, R] : [TL, TR, R, L], step: 2, areaGroup: idx % 2 === 0 ? 'B' : 'A' }));
          return {
            metrics: `Kužel & válec (XII.13): r=${r.toFixed(1)}, h=${h.toFixed(1)} ⇒ V_kužel = ⅓ V_válec = ${vCone.toFixed(1)} (válec = ${vCyl.toFixed(1)})`,
            areaLegend: [{ group: 'A', label: 'Válec (V = πr²h)' }, { group: 'B', label: 'Kužel (⅓ V = ⅓πr²h)' }],
            points, circles: [], segments, angles: [{ id: 'angle:_rt', vertex: O, p1: Apex, p2: R, r: 16, right: true, step: 1 }], polygons
          };
        }
      },

      'XII.14': {
        defaults: { A2: { x: 280, y: 85 }, R2: { x: 390, y: 310 } },
        build(f) {
          const cx = 280, by = 310;
          const topY = Math.max(60, Math.min(200, f.A2.y));
          const rx = Math.max(55, Math.min(165, Math.abs(f.R2.x - cx)));
          const h = (by - topY) / 30, r = rx / 30;
          const vCyl = Math.PI * r * r * h, vCone = vCyl / 3;
          const Apex = { x: cx, y: topY }, L = { x: cx - rx, y: by }, R = { x: cx + rx, y: by }, O = { x: cx, y: by };
          const TL = { x: cx - rx, y: topY }, TR = { x: cx + rx, y: topY };
          const segNames = ["AB", "CD", "CM", "EB", "FD", "FM", "GH", "KL", "LN", "N"];
          const polyNames = ["ABG", "CDK"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N"];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          polygons.push(
            { id: 'pCyl', pts: [TL, TR, R, L], step: 1, areaGroup: 'A' },
            { id: 'pCone', pts: [Apex, L, R], step: 1, areaGroup: 'B' }
          );
          const edges = [[Apex, O], [O, R], [Apex, L], [Apex, R], [L, R], [TL, L], [TR, R], [TL, TR]];
          segNames.forEach((nm, i) => {
            const pair = edges[i % edges.length];
            const st = i < 4 ? 1 : 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 5 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              const coord = i === 0 ? Apex : (i === 1 ? R : pair[1]);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'R2' : pKey), label: pKey, ...coord, draggable: i < 2, step: st, dx: 10, dy: -8 });
            }
          });
          const pool = [Apex, O, L, R, TL, TR];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, ...pool[idx % pool.length], step: 2, dx: 8, dy: 12 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [Apex, L, R] : [TL, TR, R, L], step: 2, areaGroup: idx % 2 === 0 ? 'B' : 'A' }));
          return {
            metrics: `Kužel & válec (XII.14): r=${r.toFixed(1)}, h=${h.toFixed(1)} ⇒ V_kužel = ⅓ V_válec = ${vCone.toFixed(1)} (válec = ${vCyl.toFixed(1)})`,
            areaLegend: [{ group: 'A', label: 'Válec (V = πr²h)' }, { group: 'B', label: 'Kužel (⅓ V = ⅓πr²h)' }],
            points, circles: [], segments, angles: [{ id: 'angle:_rt', vertex: O, p1: Apex, p2: R, r: 16, right: true, step: 1 }], polygons
          };
        }
      },

      'XII.15': {
        defaults: { A2: { x: 280, y: 85 }, R2: { x: 390, y: 310 } },
        build(f) {
          const cx = 280, by = 310;
          const topY = Math.max(60, Math.min(200, f.A2.y));
          const rx = Math.max(55, Math.min(165, Math.abs(f.R2.x - cx)));
          const h = (by - topY) / 30, r = rx / 30;
          const vCyl = Math.PI * r * r * h, vCone = vCyl / 3;
          const Apex = { x: cx, y: topY }, L = { x: cx - rx, y: by }, R = { x: cx + rx, y: by }, O = { x: cx, y: by };
          const TL = { x: cx - rx, y: topY }, TR = { x: cx + rx, y: topY };
          const segNames = ["AC", "AO", "EG", "EP", "ES", "KL", "MN", "QN", "RP"];
          const polyNames = ["ABCD", "EFGH", "TUS"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U"];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          polygons.push(
            { id: 'pCyl', pts: [TL, TR, R, L], step: 1, areaGroup: 'A' },
            { id: 'pCone', pts: [Apex, L, R], step: 1, areaGroup: 'B' }
          );
          const edges = [[Apex, O], [O, R], [Apex, L], [Apex, R], [L, R], [TL, L], [TR, R], [TL, TR]];
          segNames.forEach((nm, i) => {
            const pair = edges[i % edges.length];
            const st = i < 4 ? 1 : 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 5 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              const coord = i === 0 ? Apex : (i === 1 ? R : pair[1]);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'R2' : pKey), label: pKey, ...coord, draggable: i < 2, step: st, dx: 10, dy: -8 });
            }
          });
          const pool = [Apex, O, L, R, TL, TR];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, ...pool[idx % pool.length], step: 2, dx: 8, dy: 12 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [Apex, L, R] : [TL, TR, R, L], step: 2, areaGroup: idx % 2 === 0 ? 'B' : 'A' }));
          return {
            metrics: `Kužel & válec (XII.15): r=${r.toFixed(1)}, h=${h.toFixed(1)} ⇒ V_kužel = ⅓ V_válec = ${vCone.toFixed(1)} (válec = ${vCyl.toFixed(1)})`,
            areaLegend: [{ group: 'A', label: 'Válec (V = πr²h)' }, { group: 'B', label: 'Kužel (⅓ V = ⅓πr²h)' }],
            points, circles: [], segments, angles: [{ id: 'angle:_rt', vertex: O, p1: Apex, p2: R, r: 16, right: true, step: 1 }], polygons
          };
        }
      },

      'XII.16': {
        defaults: { R1: { x: 255, y: 215 }, R2: { x: 475, y: 215 } },
        build(f) {
          const c1 = { x: 165, y: 215 }, c2 = { x: 395, y: 215 };
          const r1 = Math.max(40, Math.min(115, Math.hypot(f.R1.x - c1.x, f.R1.y - c1.y)));
          const r2 = Math.max(40, Math.min(115, Math.hypot(f.R2.x - c2.x, f.R2.y - c2.y)));
          const d1 = (2 * r1 / 40).toFixed(2), d2 = (2 * r2 / 40).toFixed(2);
          const rat3 = Math.pow(r1 / r2, 3).toFixed(3);
          const reg = (c, r, k) => Array.from({ length: k }, (_, i) => ({ x: c.x + r * Math.cos(i * 2 * Math.PI / k), y: c.y + r * Math.sin(i * 2 * Math.PI / k) }));
          const p1 = reg(c1, r1, 8), p2 = reg(c2, r2, 8);
          const segNames = ["AC", "AD", "BD", "C", "DN", "G", "GA", "K", "L", "LD", "LM", "LN", "N"];
          const polyNames = ["ABCD", "BAD", "BKD", "EFGH"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N"];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          polygons.push({ id: 'pSph1', pts: p1, step: 2, areaGroup: 'A' }, { id: 'pSph2', pts: p2, step: 2, areaGroup: 'B' });
          const edges = [
            [{ x: c1.x - r1, y: c1.y }, { x: c1.x + r1, y: c1.y }],
            [{ x: c2.x - r2, y: c2.y }, { x: c2.x + r2, y: c2.y }],
            [c1, p1[1]], [c2, p2[1]], [p1[0], p1[1]], [p2[0], p2[1]]
          ];
          segNames.forEach((nm, i) => {
            const pair = edges[i % edges.length];
            const st = i < 2 ? 1 : 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              const coord = i === 0 ? { x: c1.x + r1, y: c1.y } : (i === 1 ? { x: c2.x + r2, y: c2.y } : pair[1]);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'R1' : (i === 1 ? 'R2' : pKey), label: pKey, ...coord, draggable: i < 2, step: st, dx: 10, dy: -8 });
            }
          });
          const pool = [...p1, ...p2];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, ...pool[idx % pool.length], step: 2, dx: 6, dy: -8 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? p1 : p2, step: 2, areaGroup: idx % 2 === 0 ? 'A' : 'B' }));
          return {
            metrics: `Koule (XII.16): d₁=${d1}, d₂=${d2} ⇒ V₁ : V₂ = d₁³ : d₂³ = ${rat3}!`,
            areaLegend: [{ group: 'A', label: `Koule 1 (d₁=${d1})` }, { group: 'B', label: `Koule 2 (d₂=${d2})` }],
            points,
            circles: [
              { id: 'circle:s1|S1', cx: c1.x, cy: c1.y, r: r1, step: 1 },
              { id: 'circle:s1i|S1i', cx: c1.x, cy: c1.y, r: r1 * 0.65, step: 2, cls: 'construction' },
              { id: 'circle:s2|S2', cx: c2.x, cy: c2.y, r: r2, step: 1 }
            ],
            segments, angles: [], polygons
          };
        }
      },

      'XII.17': {
        defaults: { R1: { x: 255, y: 215 }, R2: { x: 475, y: 215 } },
        build(f) {
          const c1 = { x: 165, y: 215 }, c2 = { x: 395, y: 215 };
          const r1 = Math.max(40, Math.min(115, Math.hypot(f.R1.x - c1.x, f.R1.y - c1.y)));
          const r2 = Math.max(40, Math.min(115, Math.hypot(f.R2.x - c2.x, f.R2.y - c2.y)));
          const d1 = (2 * r1 / 40).toFixed(2), d2 = (2 * r2 / 40).toFixed(2);
          const rat3 = Math.pow(r1 / r2, 3).toFixed(3);
          const reg = (c, r, k) => Array.from({ length: k }, (_, i) => ({ x: c.x + r * Math.cos(i * 2 * Math.PI / k), y: c.y + r * Math.sin(i * 2 * Math.PI / k) }));
          const p1 = reg(c1, r1, 8), p2 = reg(c2, r2, 8);
          const segNames = ["A", "AO", "BD", "BE", "BK", "BO", "CE", "KA", "KL", "KN", "LM", "ME", "N", "O"];
          const polyNames = ["BCDE", "BOD", "FGH", "KON"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U"];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          polygons.push({ id: 'pSph1', pts: p1, step: 2, areaGroup: 'A' }, { id: 'pSph2', pts: p2, step: 2, areaGroup: 'B' });
          const edges = [
            [{ x: c1.x - r1, y: c1.y }, { x: c1.x + r1, y: c1.y }],
            [{ x: c2.x - r2, y: c2.y }, { x: c2.x + r2, y: c2.y }],
            [c1, p1[1]], [c2, p2[1]], [p1[0], p1[1]], [p2[0], p2[1]]
          ];
          segNames.forEach((nm, i) => {
            const pair = edges[i % edges.length];
            const st = i < 2 ? 1 : 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              const coord = i === 0 ? { x: c1.x + r1, y: c1.y } : (i === 1 ? { x: c2.x + r2, y: c2.y } : pair[1]);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'R1' : (i === 1 ? 'R2' : pKey), label: pKey, ...coord, draggable: i < 2, step: st, dx: 10, dy: -8 });
            }
          });
          const pool = [...p1, ...p2];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, ...pool[idx % pool.length], step: 2, dx: 6, dy: -8 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? p1 : p2, step: 2, areaGroup: idx % 2 === 0 ? 'A' : 'B' }));
          return {
            metrics: `Koule (XII.17): d₁=${d1}, d₂=${d2} ⇒ V₁ : V₂ = d₁³ : d₂³ = ${rat3}!`,
            areaLegend: [{ group: 'A', label: `Koule 1 (d₁=${d1})` }, { group: 'B', label: `Koule 2 (d₂=${d2})` }],
            points,
            circles: [
              { id: 'circle:s1|S1', cx: c1.x, cy: c1.y, r: r1, step: 1 },
              { id: 'circle:s1i|S1i', cx: c1.x, cy: c1.y, r: r1 * 0.65, step: 2, cls: 'construction' },
              { id: 'circle:s2|S2', cx: c2.x, cy: c2.y, r: r2, step: 1 }
            ],
            segments, angles: [], polygons
          };
        }
      },

      'XII.18': {
        defaults: { R1: { x: 255, y: 215 }, R2: { x: 475, y: 215 } },
        build(f) {
          const c1 = { x: 165, y: 215 }, c2 = { x: 395, y: 215 };
          const r1 = Math.max(40, Math.min(115, Math.hypot(f.R1.x - c1.x, f.R1.y - c1.y)));
          const r2 = Math.max(40, Math.min(115, Math.hypot(f.R2.x - c2.x, f.R2.y - c2.y)));
          const d1 = (2 * r1 / 40).toFixed(2), d2 = (2 * r2 / 40).toFixed(2);
          const rat3 = Math.pow(r1 / r2, 3).toFixed(3);
          const reg = (c, r, k) => Array.from({ length: k }, (_, i) => ({ x: c.x + r * Math.cos(i * 2 * Math.PI / k), y: c.y + r * Math.sin(i * 2 * Math.PI / k) }));
          const p1 = reg(c1, r1, 8), p2 = reg(c2, r2, 8);
          const segNames = ["BC", "EF"];
          const polyNames = ["ABC", "DEF", "GHK", "LMN"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N"];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          polygons.push({ id: 'pSph1', pts: p1, step: 2, areaGroup: 'A' }, { id: 'pSph2', pts: p2, step: 2, areaGroup: 'B' });
          const edges = [
            [{ x: c1.x - r1, y: c1.y }, { x: c1.x + r1, y: c1.y }],
            [{ x: c2.x - r2, y: c2.y }, { x: c2.x + r2, y: c2.y }],
            [c1, p1[1]], [c2, p2[1]], [p1[0], p1[1]], [p2[0], p2[1]]
          ];
          segNames.forEach((nm, i) => {
            const pair = edges[i % edges.length];
            const st = i < 2 ? 1 : 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              const coord = i === 0 ? { x: c1.x + r1, y: c1.y } : (i === 1 ? { x: c2.x + r2, y: c2.y } : pair[1]);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'R1' : (i === 1 ? 'R2' : pKey), label: pKey, ...coord, draggable: i < 2, step: st, dx: 10, dy: -8 });
            }
          });
          const pool = [...p1, ...p2];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, ...pool[idx % pool.length], step: 2, dx: 6, dy: -8 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? p1 : p2, step: 2, areaGroup: idx % 2 === 0 ? 'A' : 'B' }));
          return {
            metrics: `Koule (XII.18): d₁=${d1}, d₂=${d2} ⇒ V₁ : V₂ = d₁³ : d₂³ = ${rat3}!`,
            areaLegend: [{ group: 'A', label: `Koule 1 (d₁=${d1})` }, { group: 'B', label: `Koule 2 (d₂=${d2})` }],
            points,
            circles: [
              { id: 'circle:s1|S1', cx: c1.x, cy: c1.y, r: r1, step: 1 },
              { id: 'circle:s1i|S1i', cx: c1.x, cy: c1.y, r: r1 * 0.65, step: 2, cls: 'construction' },
              { id: 'circle:s2|S2', cx: c2.x, cy: c2.y, r: r2, step: 1 }
            ],
            segments, angles: [], polygons
          };
        }
      }
