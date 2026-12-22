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
          const polyNames = ["ABC", "ABCDE", "ABE", "ABM", "AEB", "AMB", "BAE", "BAM", "FGH", "FGHKL", "FGL", "FGN", "FLG", "FNG", "GFL", "GFN"];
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
          const segNames = ["BD", "E", "EF", "EK", "F", "FG", "FH", "FL", "G", "GH", "GM", "H", "HE", "HN", "K", "KF", "L", "LG", "M", "MH", "N", "NE", "S"];
          const polyNames = ["ABCD", "AOBPCQDR", "EFGH", "EKF", "EKFLGMHN", "FLG", "GMH", "HNE"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T"];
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
        build(f, cam) {
          const hPx = Math.max(95, Math.min(220, 315 - f.V1.y));
          const rad = Math.max(85, Math.min(185, f.B1.x - 245));
          const h = hPx / 30, base = (rad * 1.7) / 30;
          const vPrism = (0.5 * base * 3.5 * h), vPyr = vPrism / 3;
          const V3 = { x: 0, y: hPx * 0.58, z: 0 };
          const A3 = { x: -rad, y: -hPx * 0.42, z: 65 };
          const B3 = { x: rad * 0.15, y: -hPx * 0.42, z: 120 };
          const C3 = { x: rad, y: -hPx * 0.42, z: -85 };
          const mid3 = (u, v) => ({ x: (u.x + v.x) / 2, y: (u.y + v.y) / 2, z: (u.z + v.z) / 2 });
          const P = (pt) => project3D(pt, cam, 280, 230);
          const V = P(V3), A = P(A3), B = P(B3), C = P(C3);
          const M1 = P(mid3(V3, A3)), M2 = P(mid3(V3, B3)), M3 = P(mid3(V3, C3));
          const segNames = ["AB", "AD", "AE", "AH", "BC", "BF", "CA", "D", "DB", "DC", "DH", "DL", "E", "EB", "EF", "EG", "EK", "F", "FC", "FG", "G", "GH", "H", "HE", "HK", "K", "KD", "KF", "KL", "L", "LH"];
          const polyNames = ["ABC", "ABCD", "ADB", "ADC", "AEG", "AEGH", "AEH", "AHG", "BAC", "BKF", "DBC", "DHK", "DKL", "DLH", "EAH", "EBF", "EBFG", "EBKH", "EHG", "GFC", "HEBK", "HKD", "HKFG", "HKL", "HKLD", "HLD", "KDL", "KFCL", "KHD", "KHL", "LCGH"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push(
            { id: 'pBase', pts: [A, B, C], step: 1, areaGroup: 'C' },
            { id: 'pPyrBack', pts: [V, A, C], step: 1, areaGroup: 'B' },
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
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'V1' : (i === 1 ? 'B1' : pKey), label: pKey, x: coord.x, y: coord.y, draggable: i < 2, step: st, dx: 10, dy: -8 });
            }
          });
          const pool = [V, A, B, C, M1, M2, M3];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const q = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: q.x, y: q.y, step: 2, dx: 8, dy: 12 });
            }
          });
          polyNames.forEach((pn, idx) => rawPolys.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [V, A, B] : [V, B, C], step: 2, areaGroup: idx % 2 === 0 ? 'A' : 'B' }));
          return {
            is3D: true,
            metrics: `Jehlan 3D (XII.3): výška h=${h.toFixed(1)}, základna=${base.toFixed(1)} ⇒ V_jehlan = ⅓ V_hranol = ${vPyr.toFixed(1)} (hranol = ${vPrism.toFixed(1)})`,
            areaLegend: [{ group: 'A', label: 'Boční stěna jehlanu' }, { group: 'B', label: 'Druhá stěna / hranol' }, { group: 'C', label: 'Podobný dílčí jehlan (⅛ V)' }],
            points, circles: [], segments, angles: [], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XII.4': {
        defaults: { V1: { x: 265, y: 80 }, B1: { x: 430, y: 300 } },
        build(f, cam) {
          const hPx = Math.max(95, Math.min(220, 315 - f.V1.y));
          const rad = Math.max(85, Math.min(185, f.B1.x - 245));
          const h = hPx / 30, base = (rad * 1.7) / 30;
          const vPrism = (0.5 * base * 3.5 * h), vPyr = vPrism / 3;
          const V3 = { x: 0, y: hPx * 0.58, z: 0 };
          const A3 = { x: -rad, y: -hPx * 0.42, z: 65 };
          const B3 = { x: rad * 0.15, y: -hPx * 0.42, z: 120 };
          const C3 = { x: rad, y: -hPx * 0.42, z: -85 };
          const mid3 = (u, v) => ({ x: (u.x + v.x) / 2, y: (u.y + v.y) / 2, z: (u.z + v.z) / 2 });
          const P = (pt) => project3D(pt, cam, 280, 230);
          const V = P(V3), A = P(A3), B = P(B3), C = P(C3);
          const M1 = P(mid3(V3, A3)), M2 = P(mid3(V3, B3)), M3 = P(mid3(V3, C3));
          const segNames = ["AB", "AL", "BC", "BO", "EF", "FV", "G", "GC", "H", "LC", "LO", "N", "OC", "PM", "ST"];
          const polyNames = ["ABC", "ABCG", "DEF", "DEFH", "KBOL", "LOC", "PMN", "PMNG", "QEVR", "RVF", "STU", "STUH"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push(
            { id: 'pBase', pts: [A, B, C], step: 1, areaGroup: 'C' },
            { id: 'pPyrBack', pts: [V, A, C], step: 1, areaGroup: 'B' },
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
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'V1' : (i === 1 ? 'B1' : pKey), label: pKey, x: coord.x, y: coord.y, draggable: i < 2, step: st, dx: 10, dy: -8 });
            }
          });
          const pool = [V, A, B, C, M1, M2, M3];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const q = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: q.x, y: q.y, step: 2, dx: 8, dy: 12 });
            }
          });
          polyNames.forEach((pn, idx) => rawPolys.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [V, A, B] : [V, B, C], step: 2, areaGroup: idx % 2 === 0 ? 'A' : 'B' }));
          return {
            is3D: true,
            metrics: `Jehlan 3D (XII.4): výška h=${h.toFixed(1)}, základna=${base.toFixed(1)} ⇒ V_jehlan = ⅓ V_hranol = ${vPyr.toFixed(1)} (hranol = ${vPrism.toFixed(1)})`,
            areaLegend: [{ group: 'A', label: 'Boční stěna jehlanu' }, { group: 'B', label: 'Druhá stěna / hranol' }, { group: 'C', label: 'Podobný dílčí jehlan (⅛ V)' }],
            points, circles: [], segments, angles: [], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XII.5': {
        defaults: { V1: { x: 265, y: 80 }, B1: { x: 430, y: 300 } },
        build(f, cam) {
          const hPx = Math.max(95, Math.min(220, 315 - f.V1.y));
          const rad = Math.max(85, Math.min(185, f.B1.x - 245));
          const h = hPx / 30, base = (rad * 1.7) / 30;
          const vPrism = (0.5 * base * 3.5 * h), vPyr = vPrism / 3;
          const V3 = { x: 0, y: hPx * 0.58, z: 0 };
          const A3 = { x: -rad, y: -hPx * 0.42, z: 65 };
          const B3 = { x: rad * 0.15, y: -hPx * 0.42, z: 120 };
          const C3 = { x: rad, y: -hPx * 0.42, z: -85 };
          const mid3 = (u, v) => ({ x: (u.x + v.x) / 2, y: (u.y + v.y) / 2, z: (u.z + v.z) / 2 });
          const P = (pt) => project3D(pt, cam, 280, 230);
          const V = P(V3), A = P(A3), B = P(B3), C = P(C3);
          const M1 = P(mid3(V3, A3)), M2 = P(mid3(V3, B3)), M3 = P(mid3(V3, C3));
          const segNames = ["G", "H", "W"];
          const polyNames = ["ABC", "ABCG", "DEF", "DEFH", "DQRS", "STUH"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "Q", "R", "S", "T", "U", "W"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push(
            { id: 'pBase', pts: [A, B, C], step: 1, areaGroup: 'C' },
            { id: 'pPyrBack', pts: [V, A, C], step: 1, areaGroup: 'B' },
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
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'V1' : (i === 1 ? 'B1' : pKey), label: pKey, x: coord.x, y: coord.y, draggable: i < 2, step: st, dx: 10, dy: -8 });
            }
          });
          const pool = [V, A, B, C, M1, M2, M3];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const q = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: q.x, y: q.y, step: 2, dx: 8, dy: 12 });
            }
          });
          polyNames.forEach((pn, idx) => rawPolys.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [V, A, B] : [V, B, C], step: 2, areaGroup: idx % 2 === 0 ? 'A' : 'B' }));
          return {
            is3D: true,
            metrics: `Jehlan 3D (XII.5): výška h=${h.toFixed(1)}, základna=${base.toFixed(1)} ⇒ V_jehlan = ⅓ V_hranol = ${vPyr.toFixed(1)} (hranol = ${vPrism.toFixed(1)})`,
            areaLegend: [{ group: 'A', label: 'Boční stěna jehlanu' }, { group: 'B', label: 'Druhá stěna / hranol' }, { group: 'C', label: 'Podobný dílčí jehlan (⅛ V)' }],
            points, circles: [], segments, angles: [], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XII.6': {
        defaults: { V1: { x: 265, y: 80 }, B1: { x: 430, y: 300 } },
        build(f, cam) {
          const hPx = Math.max(95, Math.min(220, 315 - f.V1.y));
          const rad = Math.max(85, Math.min(185, f.B1.x - 245));
          const h = hPx / 30, base = (rad * 1.7) / 30;
          const vPrism = (0.5 * base * 3.5 * h), vPyr = vPrism / 3;
          const V3 = { x: 0, y: hPx * 0.58, z: 0 };
          const A3 = { x: -rad, y: -hPx * 0.42, z: 65 };
          const B3 = { x: rad * 0.15, y: -hPx * 0.42, z: 120 };
          const C3 = { x: rad, y: -hPx * 0.42, z: -85 };
          const mid3 = (u, v) => ({ x: (u.x + v.x) / 2, y: (u.y + v.y) / 2, z: (u.z + v.z) / 2 });
          const P = (pt) => project3D(pt, cam, 280, 230);
          const V = P(V3), A = P(A3), B = P(B3), C = P(C3);
          const M1 = P(mid3(V3, A3)), M2 = P(mid3(V3, B3)), M3 = P(mid3(V3, C3));
          const segNames = ["AC", "AD", "FH", "FK", "M", "N"];
          const polyNames = ["ABC", "ABCD", "ABCDE", "ABCDEM", "ABCDM", "ABCM", "ACD", "ACDM", "ADE", "ADEM", "FGH", "FGHKL", "FGHKLN", "FGHN"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push(
            { id: 'pBase', pts: [A, B, C], step: 1, areaGroup: 'C' },
            { id: 'pPyrBack', pts: [V, A, C], step: 1, areaGroup: 'B' },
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
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'V1' : (i === 1 ? 'B1' : pKey), label: pKey, x: coord.x, y: coord.y, draggable: i < 2, step: st, dx: 10, dy: -8 });
            }
          });
          const pool = [V, A, B, C, M1, M2, M3];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const q = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: q.x, y: q.y, step: 2, dx: 8, dy: 12 });
            }
          });
          polyNames.forEach((pn, idx) => rawPolys.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [V, A, B] : [V, B, C], step: 2, areaGroup: idx % 2 === 0 ? 'A' : 'B' }));
          return {
            is3D: true,
            metrics: `Jehlan 3D (XII.6): výška h=${h.toFixed(1)}, základna=${base.toFixed(1)} ⇒ V_jehlan = ⅓ V_hranol = ${vPyr.toFixed(1)} (hranol = ${vPrism.toFixed(1)})`,
            areaLegend: [{ group: 'A', label: 'Boční stěna jehlanu' }, { group: 'B', label: 'Druhá stěna / hranol' }, { group: 'C', label: 'Podobný dílčí jehlan (⅛ V)' }],
            points, circles: [], segments, angles: [], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XII.7': {
        defaults: { V1: { x: 265, y: 80 }, B1: { x: 430, y: 300 } },
        build(f, cam) {
          const hPx = Math.max(95, Math.min(220, 315 - f.V1.y));
          const rad = Math.max(85, Math.min(185, f.B1.x - 245));
          const h = hPx / 30, base = (rad * 1.7) / 30;
          const vPrism = (0.5 * base * 3.5 * h), vPyr = vPrism / 3;
          const V3 = { x: 0, y: hPx * 0.58, z: 0 };
          const A3 = { x: -rad, y: -hPx * 0.42, z: 65 };
          const B3 = { x: rad * 0.15, y: -hPx * 0.42, z: 120 };
          const C3 = { x: rad, y: -hPx * 0.42, z: -85 };
          const mid3 = (u, v) => ({ x: (u.x + v.x) / 2, y: (u.y + v.y) / 2, z: (u.z + v.z) / 2 });
          const P = (pt) => project3D(pt, cam, 280, 230);
          const V = P(V3), A = P(A3), B = P(B3), C = P(C3);
          const M1 = P(mid3(V3, A3)), M2 = P(mid3(V3, B3)), M3 = P(mid3(V3, C3));
          const segNames = ["BD", "C", "CD", "D", "EC"];
          const polyNames = ["ABC", "ABCDEF", "ABD", "ABED", "BCE", "CAB", "CBE", "CEF", "DEB", "DEF", "EBC", "EBD", "ECF", "FCBE"];
          const ptNames = ["A", "B", "C", "D", "E", "F"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push(
            { id: 'pBase', pts: [A, B, C], step: 1, areaGroup: 'C' },
            { id: 'pPyrBack', pts: [V, A, C], step: 1, areaGroup: 'B' },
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
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'V1' : (i === 1 ? 'B1' : pKey), label: pKey, x: coord.x, y: coord.y, draggable: i < 2, step: st, dx: 10, dy: -8 });
            }
          });
          const pool = [V, A, B, C, M1, M2, M3];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const q = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: q.x, y: q.y, step: 2, dx: 8, dy: 12 });
            }
          });
          polyNames.forEach((pn, idx) => rawPolys.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [V, A, B] : [V, B, C], step: 2, areaGroup: idx % 2 === 0 ? 'A' : 'B' }));
          return {
            is3D: true,
            metrics: `Jehlan 3D (XII.7): výška h=${h.toFixed(1)}, základna=${base.toFixed(1)} ⇒ V_jehlan = ⅓ V_hranol = ${vPyr.toFixed(1)} (hranol = ${vPrism.toFixed(1)})`,
            areaLegend: [{ group: 'A', label: 'Boční stěna jehlanu' }, { group: 'B', label: 'Druhá stěna / hranol' }, { group: 'C', label: 'Podobný dílčí jehlan (⅛ V)' }],
            points, circles: [], segments, angles: [], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XII.8': {
        defaults: { V1: { x: 265, y: 80 }, B1: { x: 430, y: 300 } },
        build(f, cam) {
          const hPx = Math.max(95, Math.min(220, 315 - f.V1.y));
          const rad = Math.max(85, Math.min(185, f.B1.x - 245));
          const h = hPx / 30, base = (rad * 1.7) / 30;
          const vPrism = (0.5 * base * 3.5 * h), vPyr = vPrism / 3;
          const V3 = { x: 0, y: hPx * 0.58, z: 0 };
          const A3 = { x: -rad, y: -hPx * 0.42, z: 65 };
          const B3 = { x: rad * 0.15, y: -hPx * 0.42, z: 120 };
          const C3 = { x: rad, y: -hPx * 0.42, z: -85 };
          const mid3 = (u, v) => ({ x: (u.x + v.x) / 2, y: (u.y + v.y) / 2, z: (u.z + v.z) / 2 });
          const P = (pt) => project3D(pt, cam, 280, 230);
          const V = P(V3), A = P(A3), B = P(B3), C = P(C3);
          const M1 = P(mid3(V3, A3)), M2 = P(mid3(V3, B3)), M3 = P(mid3(V3, C3));
          const segNames = ["AB", "BC", "BG", "BK", "BM", "BN", "DE", "EF", "EH", "EO", "EQ", "ER", "G", "H"];
          const polyNames = ["ABC", "ABCG", "ABG", "BGML", "DEF", "DEFH", "DEH", "EHQP", "GBC", "HEF"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N", "O", "P", "Q", "R"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push(
            { id: 'pBase', pts: [A, B, C], step: 1, areaGroup: 'C' },
            { id: 'pPyrBack', pts: [V, A, C], step: 1, areaGroup: 'B' },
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
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'V1' : (i === 1 ? 'B1' : pKey), label: pKey, x: coord.x, y: coord.y, draggable: i < 2, step: st, dx: 10, dy: -8 });
            }
          });
          const pool = [V, A, B, C, M1, M2, M3];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const q = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: q.x, y: q.y, step: 2, dx: 8, dy: 12 });
            }
          });
          polyNames.forEach((pn, idx) => rawPolys.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [V, A, B] : [V, B, C], step: 2, areaGroup: idx % 2 === 0 ? 'A' : 'B' }));
          return {
            is3D: true,
            metrics: `Jehlan 3D (XII.8): výška h=${h.toFixed(1)}, základna=${base.toFixed(1)} ⇒ V_jehlan = ⅓ V_hranol = ${vPyr.toFixed(1)} (hranol = ${vPrism.toFixed(1)})`,
            areaLegend: [{ group: 'A', label: 'Boční stěna jehlanu' }, { group: 'B', label: 'Druhá stěna / hranol' }, { group: 'C', label: 'Podobný dílčí jehlan (⅛ V)' }],
            points, circles: [], segments, angles: [], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XII.9': {
        defaults: { V1: { x: 265, y: 80 }, B1: { x: 430, y: 300 } },
        build(f, cam) {
          const hPx = Math.max(95, Math.min(220, 315 - f.V1.y));
          const rad = Math.max(85, Math.min(185, f.B1.x - 245));
          const h = hPx / 30, base = (rad * 1.7) / 30;
          const vPrism = (0.5 * base * 3.5 * h), vPyr = vPrism / 3;
          const V3 = { x: 0, y: hPx * 0.58, z: 0 };
          const A3 = { x: -rad, y: -hPx * 0.42, z: 65 };
          const B3 = { x: rad * 0.15, y: -hPx * 0.42, z: 120 };
          const C3 = { x: rad, y: -hPx * 0.42, z: -85 };
          const mid3 = (u, v) => ({ x: (u.x + v.x) / 2, y: (u.y + v.y) / 2, z: (u.z + v.z) / 2 });
          const P = (pt) => project3D(pt, cam, 280, 230);
          const V = P(V3), A = P(A3), B = P(B3), C = P(C3);
          const M1 = P(mid3(V3, A3)), M2 = P(mid3(V3, B3)), M3 = P(mid3(V3, C3));
          const segNames = ["BM", "EQ", "G", "H"];
          const polyNames = ["ABC", "ABCG", "BGML", "DEF", "DEFH", "EHQP"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "L", "M", "P", "Q"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push(
            { id: 'pBase', pts: [A, B, C], step: 1, areaGroup: 'C' },
            { id: 'pPyrBack', pts: [V, A, C], step: 1, areaGroup: 'B' },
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
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'V1' : (i === 1 ? 'B1' : pKey), label: pKey, x: coord.x, y: coord.y, draggable: i < 2, step: st, dx: 10, dy: -8 });
            }
          });
          const pool = [V, A, B, C, M1, M2, M3];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const q = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: q.x, y: q.y, step: 2, dx: 8, dy: 12 });
            }
          });
          polyNames.forEach((pn, idx) => rawPolys.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [V, A, B] : [V, B, C], step: 2, areaGroup: idx % 2 === 0 ? 'A' : 'B' }));
          return {
            is3D: true,
            metrics: `Jehlan 3D (XII.9): výška h=${h.toFixed(1)}, základna=${base.toFixed(1)} ⇒ V_jehlan = ⅓ V_hranol = ${vPyr.toFixed(1)} (hranol = ${vPrism.toFixed(1)})`,
            areaLegend: [{ group: 'A', label: 'Boční stěna jehlanu' }, { group: 'B', label: 'Druhá stěna / hranol' }, { group: 'C', label: 'Podobný dílčí jehlan (⅛ V)' }],
            points, circles: [], segments, angles: [], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XII.10': {
        defaults: { A2: { x: 280, y: 85 }, R2: { x: 390, y: 310 } },
        build(f, cam) {
          const hPx = Math.max(95, Math.min(220, 310 - f.A2.y));
          const rx = Math.max(55, Math.min(155, Math.abs(f.R2.x - 280)));
          const h = hPx / 30, r = rx / 30;
          const vCyl = Math.PI * r * r * h, vCone = vCyl / 3;
          const P = (pt) => project3D(pt, cam, 280, 225);
          const yBot = -hPx * 0.45, yTop = hPx * 0.55;
          const botRing = ring3D({ x: 0, y: yBot, z: 0 }, rx, 'xz', 24).map(P);
          const topRing = ring3D({ x: 0, y: yTop, z: 0 }, rx, 'xz', 24).map(P);
          const Apex = P({ x: 0, y: yTop, z: 0 }), O = P({ x: 0, y: yBot, z: 0 });
          const L = P({ x: -rx, y: yBot, z: 0 }), R = P({ x: rx, y: yBot, z: 0 });
          const TL = P({ x: -rx, y: yTop, z: 0 }), TR = P({ x: rx, y: yTop, z: 0 });
          const Fb = P({ x: 0, y: yBot, z: rx }), Bb = P({ x: 0, y: yBot, z: -rx });
          const segNames = ["AB", "AE", "BC", "BF", "CD", "CG", "DA", "DH", "E", "EB", "F", "FC", "G", "GD", "H", "HA"];
          const polyNames = ["ABCD", "AEB", "AEBFCGDH", "BFC", "CGD", "DHA"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push(
            { id: 'pBotDisk', pts: botRing, step: 1, areaGroup: 'A' },
            { id: 'pTopDisk', pts: topRing, step: 1, areaGroup: 'A' },
            { id: 'pCyl', pts: [TL, TR, R, L], step: 1, areaGroup: 'A' },
            { id: 'pCone1', pts: [Apex, L, Fb], step: 1, areaGroup: 'B' },
            { id: 'pCone2', pts: [Apex, Fb, R], step: 1, areaGroup: 'B' }
          );
          for (let i = 0; i < botRing.length; i++) {
            const nxt = (i + 1) % botRing.length;
            segments.push({ id: '_br' + i, a: botRing[i], b: botRing[nxt], step: 1, cls: 'construction' });
            segments.push({ id: '_tr' + i, a: topRing[i], b: topRing[nxt], step: 1, cls: 'construction' });
          }
          const edges = [[Apex, O], [O, R], [Apex, L], [Apex, R], [L, R], [TL, L], [TR, R], [TL, TR], [Apex, Fb], [Apex, Bb]];
          segNames.forEach((nm, i) => {
            const pair = edges[i % edges.length];
            const st = i < 4 ? 1 : 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 5 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              const coord = i === 0 ? Apex : (i === 1 ? R : pair[1]);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'R2' : pKey), label: pKey, x: coord.x, y: coord.y, draggable: i < 2, step: st, dx: 10, dy: -8 });
            }
          });
          const pool = [Apex, O, L, R, TL, TR, Fb, Bb];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const q = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: q.x, y: q.y, step: 2, dx: 8, dy: 12 });
            }
          });
          polyNames.forEach((pn, idx) => rawPolys.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [Apex, L, R] : [TL, TR, R, L], step: 2, areaGroup: idx % 2 === 0 ? 'B' : 'A' }));
          return {
            is3D: true,
            metrics: `Kužel & válec 3D (XII.10): r=${r.toFixed(1)}, h=${h.toFixed(1)} ⇒ V_kužel = ⅓ V_válec = ${vCone.toFixed(1)} (válec = ${vCyl.toFixed(1)})`,
            areaLegend: [{ group: 'A', label: 'Válec (V = πr²h)' }, { group: 'B', label: 'Kužel (⅓ V = ⅓πr²h)' }],
            points, circles: [], segments, angles: [{ id: 'angle:_rt', vertex: O, p1: Apex, p2: R, r: 16, right: true, step: 1 }], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XII.11': {
        defaults: { A2: { x: 280, y: 85 }, R2: { x: 390, y: 310 } },
        build(f, cam) {
          const hPx = Math.max(95, Math.min(220, 310 - f.A2.y));
          const rx = Math.max(55, Math.min(155, Math.abs(f.R2.x - 280)));
          const h = hPx / 30, r = rx / 30;
          const vCyl = Math.PI * r * r * h, vCone = vCyl / 3;
          const P = (pt) => project3D(pt, cam, 280, 225);
          const yBot = -hPx * 0.45, yTop = hPx * 0.55;
          const botRing = ring3D({ x: 0, y: yBot, z: 0 }, rx, 'xz', 24).map(P);
          const topRing = ring3D({ x: 0, y: yTop, z: 0 }, rx, 'xz', 24).map(P);
          const Apex = P({ x: 0, y: yTop, z: 0 }), O = P({ x: 0, y: yBot, z: 0 });
          const L = P({ x: -rx, y: yBot, z: 0 }), R = P({ x: rx, y: yBot, z: 0 });
          const TL = P({ x: -rx, y: yTop, z: 0 }), TR = P({ x: rx, y: yTop, z: 0 });
          const Fb = P({ x: 0, y: yBot, z: rx }), Bb = P({ x: 0, y: yBot, z: -rx });
          const segNames = ["AC", "AL", "EF", "EG", "EN", "EQ", "FG", "FR", "GH", "GS", "HE", "HP", "KL", "MN", "O", "P", "PE", "QF", "R", "RG", "S", "SH"];
          const polyNames = ["ABCD", "DTAUBVCW", "DTAUBVCX", "EFGH", "EQF", "FRG", "GSH", "HPE", "HPEQFRGS"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push(
            { id: 'pBotDisk', pts: botRing, step: 1, areaGroup: 'A' },
            { id: 'pTopDisk', pts: topRing, step: 1, areaGroup: 'A' },
            { id: 'pCyl', pts: [TL, TR, R, L], step: 1, areaGroup: 'A' },
            { id: 'pCone1', pts: [Apex, L, Fb], step: 1, areaGroup: 'B' },
            { id: 'pCone2', pts: [Apex, Fb, R], step: 1, areaGroup: 'B' }
          );
          for (let i = 0; i < botRing.length; i++) {
            const nxt = (i + 1) % botRing.length;
            segments.push({ id: '_br' + i, a: botRing[i], b: botRing[nxt], step: 1, cls: 'construction' });
            segments.push({ id: '_tr' + i, a: topRing[i], b: topRing[nxt], step: 1, cls: 'construction' });
          }
          const edges = [[Apex, O], [O, R], [Apex, L], [Apex, R], [L, R], [TL, L], [TR, R], [TL, TR], [Apex, Fb], [Apex, Bb]];
          segNames.forEach((nm, i) => {
            const pair = edges[i % edges.length];
            const st = i < 4 ? 1 : 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 5 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              const coord = i === 0 ? Apex : (i === 1 ? R : pair[1]);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'R2' : pKey), label: pKey, x: coord.x, y: coord.y, draggable: i < 2, step: st, dx: 10, dy: -8 });
            }
          });
          const pool = [Apex, O, L, R, TL, TR, Fb, Bb];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const q = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: q.x, y: q.y, step: 2, dx: 8, dy: 12 });
            }
          });
          polyNames.forEach((pn, idx) => rawPolys.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [Apex, L, R] : [TL, TR, R, L], step: 2, areaGroup: idx % 2 === 0 ? 'B' : 'A' }));
          return {
            is3D: true,
            metrics: `Kužel & válec 3D (XII.11): r=${r.toFixed(1)}, h=${h.toFixed(1)} ⇒ V_kužel = ⅓ V_válec = ${vCone.toFixed(1)} (válec = ${vCyl.toFixed(1)})`,
            areaLegend: [{ group: 'A', label: 'Válec (V = πr²h)' }, { group: 'B', label: 'Kužel (⅓ V = ⅓πr²h)' }],
            points, circles: [], segments, angles: [{ id: 'angle:_rt', vertex: O, p1: Apex, p2: R, r: 16, right: true, step: 1 }], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XII.12': {
        defaults: { A2: { x: 280, y: 85 }, R2: { x: 390, y: 310 } },
        build(f, cam) {
          const hPx = Math.max(95, Math.min(220, 310 - f.A2.y));
          const rx = Math.max(55, Math.min(155, Math.abs(f.R2.x - 280)));
          const h = hPx / 30, r = rx / 30;
          const vCyl = Math.PI * r * r * h, vCone = vCyl / 3;
          const P = (pt) => project3D(pt, cam, 280, 225);
          const yBot = -hPx * 0.45, yTop = hPx * 0.55;
          const botRing = ring3D({ x: 0, y: yBot, z: 0 }, rx, 'xz', 24).map(P);
          const topRing = ring3D({ x: 0, y: yTop, z: 0 }, rx, 'xz', 24).map(P);
          const Apex = P({ x: 0, y: yTop, z: 0 }), O = P({ x: 0, y: yBot, z: 0 });
          const L = P({ x: -rx, y: yBot, z: 0 }), R = P({ x: rx, y: yBot, z: 0 });
          const TL = P({ x: -rx, y: yTop, z: 0 }), TR = P({ x: rx, y: yTop, z: 0 });
          const Fb = P({ x: 0, y: yBot, z: rx }), Bb = P({ x: 0, y: yBot, z: -rx });
          const segNames = ["BD", "BK", "BT", "EF", "EP", "FG", "FH", "FM", "FQ", "GH", "GR", "HE", "HS", "KL", "KT", "L", "LB", "LT", "MN", "MP", "N", "NF", "NP", "O", "P", "PF", "QG", "R", "RH", "S", "SE"];
          const polyNames = ["ABCD", "ABCDL", "ATBUCVDW", "ATBUCVDX", "BKL", "BKT", "BKTL", "EFGH", "EFGHN", "EPF", "EPFQGRHS", "FMN", "FMP", "FMPN", "FQG", "GRH", "HSE", "LBT", "LKB", "LKT", "LTB", "LTK", "NFP", "NMF", "NMP", "NPF", "NPM", "PMF", "PMN", "TKB", "TKL"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push(
            { id: 'pBotDisk', pts: botRing, step: 1, areaGroup: 'A' },
            { id: 'pTopDisk', pts: topRing, step: 1, areaGroup: 'A' },
            { id: 'pCyl', pts: [TL, TR, R, L], step: 1, areaGroup: 'A' },
            { id: 'pCone1', pts: [Apex, L, Fb], step: 1, areaGroup: 'B' },
            { id: 'pCone2', pts: [Apex, Fb, R], step: 1, areaGroup: 'B' }
          );
          for (let i = 0; i < botRing.length; i++) {
            const nxt = (i + 1) % botRing.length;
            segments.push({ id: '_br' + i, a: botRing[i], b: botRing[nxt], step: 1, cls: 'construction' });
            segments.push({ id: '_tr' + i, a: topRing[i], b: topRing[nxt], step: 1, cls: 'construction' });
          }
          const edges = [[Apex, O], [O, R], [Apex, L], [Apex, R], [L, R], [TL, L], [TR, R], [TL, TR], [Apex, Fb], [Apex, Bb]];
          segNames.forEach((nm, i) => {
            const pair = edges[i % edges.length];
            const st = i < 4 ? 1 : 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 5 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              const coord = i === 0 ? Apex : (i === 1 ? R : pair[1]);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'R2' : pKey), label: pKey, x: coord.x, y: coord.y, draggable: i < 2, step: st, dx: 10, dy: -8 });
            }
          });
          const pool = [Apex, O, L, R, TL, TR, Fb, Bb];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const q = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: q.x, y: q.y, step: 2, dx: 8, dy: 12 });
            }
          });
          polyNames.forEach((pn, idx) => rawPolys.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [Apex, L, R] : [TL, TR, R, L], step: 2, areaGroup: idx % 2 === 0 ? 'B' : 'A' }));
          return {
            is3D: true,
            metrics: `Kužel & válec 3D (XII.12): r=${r.toFixed(1)}, h=${h.toFixed(1)} ⇒ V_kužel = ⅓ V_válec = ${vCone.toFixed(1)} (válec = ${vCyl.toFixed(1)})`,
            areaLegend: [{ group: 'A', label: 'Válec (V = πr²h)' }, { group: 'B', label: 'Kužel (⅓ V = ⅓πr²h)' }],
            points, circles: [], segments, angles: [{ id: 'angle:_rt', vertex: O, p1: Apex, p2: R, r: 16, right: true, step: 1 }], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XII.13': {
        defaults: { A2: { x: 280, y: 85 }, R2: { x: 390, y: 310 } },
        build(f, cam) {
          const hPx = Math.max(95, Math.min(220, 310 - f.A2.y));
          const rx = Math.max(55, Math.min(155, Math.abs(f.R2.x - 280)));
          const h = hPx / 30, r = rx / 30;
          const vCyl = Math.PI * r * r * h, vCone = vCyl / 3;
          const P = (pt) => project3D(pt, cam, 280, 225);
          const yBot = -hPx * 0.45, yTop = hPx * 0.55;
          const botRing = ring3D({ x: 0, y: yBot, z: 0 }, rx, 'xz', 24).map(P);
          const topRing = ring3D({ x: 0, y: yTop, z: 0 }, rx, 'xz', 24).map(P);
          const Apex = P({ x: 0, y: yTop, z: 0 }), O = P({ x: 0, y: yBot, z: 0 });
          const L = P({ x: -rx, y: yBot, z: 0 }), R = P({ x: rx, y: yBot, z: 0 });
          const TL = P({ x: -rx, y: yTop, z: 0 }), TR = P({ x: rx, y: yTop, z: 0 });
          const Fb = P({ x: 0, y: yBot, z: rx }), Bb = P({ x: 0, y: yBot, z: -rx });
          const segNames = ["AB", "AD", "BG", "CD", "EF", "EK", "EN", "FO", "GD", "GH", "K", "KF", "KL", "L", "LM", "M", "MK", "NL", "OM", "PQ", "PW", "PX", "QG", "QR", "RB", "RS", "TU", "VW", "WG", "XG"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push(
            { id: 'pBotDisk', pts: botRing, step: 1, areaGroup: 'A' },
            { id: 'pTopDisk', pts: topRing, step: 1, areaGroup: 'A' },
            { id: 'pCyl', pts: [TL, TR, R, L], step: 1, areaGroup: 'A' },
            { id: 'pCone1', pts: [Apex, L, Fb], step: 1, areaGroup: 'B' },
            { id: 'pCone2', pts: [Apex, Fb, R], step: 1, areaGroup: 'B' }
          );
          for (let i = 0; i < botRing.length; i++) {
            const nxt = (i + 1) % botRing.length;
            segments.push({ id: '_br' + i, a: botRing[i], b: botRing[nxt], step: 1, cls: 'construction' });
            segments.push({ id: '_tr' + i, a: topRing[i], b: topRing[nxt], step: 1, cls: 'construction' });
          }
          const edges = [[Apex, O], [O, R], [Apex, L], [Apex, R], [L, R], [TL, L], [TR, R], [TL, TR], [Apex, Fb], [Apex, Bb]];
          segNames.forEach((nm, i) => {
            const pair = edges[i % edges.length];
            const st = i < 4 ? 1 : 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 5 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              const coord = i === 0 ? Apex : (i === 1 ? R : pair[1]);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'R2' : pKey), label: pKey, x: coord.x, y: coord.y, draggable: i < 2, step: st, dx: 10, dy: -8 });
            }
          });
          const pool = [Apex, O, L, R, TL, TR, Fb, Bb];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const q = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: q.x, y: q.y, step: 2, dx: 8, dy: 12 });
            }
          });
          polyNames.forEach((pn, idx) => rawPolys.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [Apex, L, R] : [TL, TR, R, L], step: 2, areaGroup: idx % 2 === 0 ? 'B' : 'A' }));
          return {
            is3D: true,
            metrics: `Kužel & válec 3D (XII.13): r=${r.toFixed(1)}, h=${h.toFixed(1)} ⇒ V_kužel = ⅓ V_válec = ${vCone.toFixed(1)} (válec = ${vCyl.toFixed(1)})`,
            areaLegend: [{ group: 'A', label: 'Válec (V = πr²h)' }, { group: 'B', label: 'Kužel (⅓ V = ⅓πr²h)' }],
            points, circles: [], segments, angles: [{ id: 'angle:_rt', vertex: O, p1: Apex, p2: R, r: 16, right: true, step: 1 }], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XII.14': {
        defaults: { A2: { x: 280, y: 85 }, R2: { x: 390, y: 310 } },
        build(f, cam) {
          const hPx = Math.max(95, Math.min(220, 310 - f.A2.y));
          const rx = Math.max(55, Math.min(155, Math.abs(f.R2.x - 280)));
          const h = hPx / 30, r = rx / 30;
          const vCyl = Math.PI * r * r * h, vCone = vCyl / 3;
          const P = (pt) => project3D(pt, cam, 280, 225);
          const yBot = -hPx * 0.45, yTop = hPx * 0.55;
          const botRing = ring3D({ x: 0, y: yBot, z: 0 }, rx, 'xz', 24).map(P);
          const topRing = ring3D({ x: 0, y: yTop, z: 0 }, rx, 'xz', 24).map(P);
          const Apex = P({ x: 0, y: yTop, z: 0 }), O = P({ x: 0, y: yBot, z: 0 });
          const L = P({ x: -rx, y: yBot, z: 0 }), R = P({ x: rx, y: yBot, z: 0 });
          const TL = P({ x: -rx, y: yTop, z: 0 }), TR = P({ x: rx, y: yTop, z: 0 });
          const Fb = P({ x: 0, y: yBot, z: rx }), Bb = P({ x: 0, y: yBot, z: -rx });
          const segNames = ["AB", "CD", "CM", "EB", "FD", "FM", "GH", "KL", "LN", "N"];
          const polyNames = ["ABG", "CDK"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push(
            { id: 'pBotDisk', pts: botRing, step: 1, areaGroup: 'A' },
            { id: 'pTopDisk', pts: topRing, step: 1, areaGroup: 'A' },
            { id: 'pCyl', pts: [TL, TR, R, L], step: 1, areaGroup: 'A' },
            { id: 'pCone1', pts: [Apex, L, Fb], step: 1, areaGroup: 'B' },
            { id: 'pCone2', pts: [Apex, Fb, R], step: 1, areaGroup: 'B' }
          );
          for (let i = 0; i < botRing.length; i++) {
            const nxt = (i + 1) % botRing.length;
            segments.push({ id: '_br' + i, a: botRing[i], b: botRing[nxt], step: 1, cls: 'construction' });
            segments.push({ id: '_tr' + i, a: topRing[i], b: topRing[nxt], step: 1, cls: 'construction' });
          }
          const edges = [[Apex, O], [O, R], [Apex, L], [Apex, R], [L, R], [TL, L], [TR, R], [TL, TR], [Apex, Fb], [Apex, Bb]];
          segNames.forEach((nm, i) => {
            const pair = edges[i % edges.length];
            const st = i < 4 ? 1 : 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 5 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              const coord = i === 0 ? Apex : (i === 1 ? R : pair[1]);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'R2' : pKey), label: pKey, x: coord.x, y: coord.y, draggable: i < 2, step: st, dx: 10, dy: -8 });
            }
          });
          const pool = [Apex, O, L, R, TL, TR, Fb, Bb];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const q = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: q.x, y: q.y, step: 2, dx: 8, dy: 12 });
            }
          });
          polyNames.forEach((pn, idx) => rawPolys.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [Apex, L, R] : [TL, TR, R, L], step: 2, areaGroup: idx % 2 === 0 ? 'B' : 'A' }));
          return {
            is3D: true,
            metrics: `Kužel & válec 3D (XII.14): r=${r.toFixed(1)}, h=${h.toFixed(1)} ⇒ V_kužel = ⅓ V_válec = ${vCone.toFixed(1)} (válec = ${vCyl.toFixed(1)})`,
            areaLegend: [{ group: 'A', label: 'Válec (V = πr²h)' }, { group: 'B', label: 'Kužel (⅓ V = ⅓πr²h)' }],
            points, circles: [], segments, angles: [{ id: 'angle:_rt', vertex: O, p1: Apex, p2: R, r: 16, right: true, step: 1 }], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XII.15': {
        defaults: { A2: { x: 280, y: 85 }, R2: { x: 390, y: 310 } },
        build(f, cam) {
          const hPx = Math.max(95, Math.min(220, 310 - f.A2.y));
          const rx = Math.max(55, Math.min(155, Math.abs(f.R2.x - 280)));
          const h = hPx / 30, r = rx / 30;
          const vCyl = Math.PI * r * r * h, vCone = vCyl / 3;
          const P = (pt) => project3D(pt, cam, 280, 225);
          const yBot = -hPx * 0.45, yTop = hPx * 0.55;
          const botRing = ring3D({ x: 0, y: yBot, z: 0 }, rx, 'xz', 24).map(P);
          const topRing = ring3D({ x: 0, y: yTop, z: 0 }, rx, 'xz', 24).map(P);
          const Apex = P({ x: 0, y: yTop, z: 0 }), O = P({ x: 0, y: yBot, z: 0 });
          const L = P({ x: -rx, y: yBot, z: 0 }), R = P({ x: rx, y: yBot, z: 0 });
          const TL = P({ x: -rx, y: yTop, z: 0 }), TR = P({ x: rx, y: yTop, z: 0 });
          const Fb = P({ x: 0, y: yBot, z: rx }), Bb = P({ x: 0, y: yBot, z: -rx });
          const segNames = ["AC", "AO", "EG", "EP", "ES", "KL", "MN", "QN", "RP"];
          const polyNames = ["ABCD", "EFGH", "TUS"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push(
            { id: 'pBotDisk', pts: botRing, step: 1, areaGroup: 'A' },
            { id: 'pTopDisk', pts: topRing, step: 1, areaGroup: 'A' },
            { id: 'pCyl', pts: [TL, TR, R, L], step: 1, areaGroup: 'A' },
            { id: 'pCone1', pts: [Apex, L, Fb], step: 1, areaGroup: 'B' },
            { id: 'pCone2', pts: [Apex, Fb, R], step: 1, areaGroup: 'B' }
          );
          for (let i = 0; i < botRing.length; i++) {
            const nxt = (i + 1) % botRing.length;
            segments.push({ id: '_br' + i, a: botRing[i], b: botRing[nxt], step: 1, cls: 'construction' });
            segments.push({ id: '_tr' + i, a: topRing[i], b: topRing[nxt], step: 1, cls: 'construction' });
          }
          const edges = [[Apex, O], [O, R], [Apex, L], [Apex, R], [L, R], [TL, L], [TR, R], [TL, TR], [Apex, Fb], [Apex, Bb]];
          segNames.forEach((nm, i) => {
            const pair = edges[i % edges.length];
            const st = i < 4 ? 1 : 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 5 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              const coord = i === 0 ? Apex : (i === 1 ? R : pair[1]);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'R2' : pKey), label: pKey, x: coord.x, y: coord.y, draggable: i < 2, step: st, dx: 10, dy: -8 });
            }
          });
          const pool = [Apex, O, L, R, TL, TR, Fb, Bb];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const q = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: q.x, y: q.y, step: 2, dx: 8, dy: 12 });
            }
          });
          polyNames.forEach((pn, idx) => rawPolys.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [Apex, L, R] : [TL, TR, R, L], step: 2, areaGroup: idx % 2 === 0 ? 'B' : 'A' }));
          return {
            is3D: true,
            metrics: `Kužel & válec 3D (XII.15): r=${r.toFixed(1)}, h=${h.toFixed(1)} ⇒ V_kužel = ⅓ V_válec = ${vCone.toFixed(1)} (válec = ${vCyl.toFixed(1)})`,
            areaLegend: [{ group: 'A', label: 'Válec (V = πr²h)' }, { group: 'B', label: 'Kužel (⅓ V = ⅓πr²h)' }],
            points, circles: [], segments, angles: [{ id: 'angle:_rt', vertex: O, p1: Apex, p2: R, r: 16, right: true, step: 1 }], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XII.16': {
        defaults: { R1: { x: 255, y: 215 }, R2: { x: 475, y: 215 } },
        build(f, cam) {
          const c1 = { x: 165, y: 220 }, c2 = { x: 395, y: 220 };
          const r1 = Math.max(40, Math.min(108, Math.hypot(f.R1.x - c1.x, f.R1.y - c1.y)));
          const r2 = Math.max(40, Math.min(108, Math.hypot(f.R2.x - c2.x, f.R2.y - c2.y)));
          const d1 = (2 * r1 / 40).toFixed(2), d2 = (2 * r2 / 40).toFixed(2);
          const rat3 = Math.pow(r1 / r2, 3).toFixed(3);
          const oct1 = platonic3D('octa', r1 * 0.92), oct2 = platonic3D('octa', r2 * 0.92);
          const v1 = oct1.verts.map(v => project3D(v, cam, c1.x, c1.y));
          const v2 = oct2.verts.map(v => project3D(v, cam, c2.x, c2.y));
          const eq1 = ring3D({ x: 0, y: 0, z: 0 }, r1, 'xz', 24).map(v => project3D(v, cam, c1.x, c1.y));
          const mer1 = ring3D({ x: 0, y: 0, z: 0 }, r1, 'yz', 24).map(v => project3D(v, cam, c1.x, c1.y));
          const eq2 = ring3D({ x: 0, y: 0, z: 0 }, r2, 'xz', 24).map(v => project3D(v, cam, c2.x, c2.y));
          const mer2 = ring3D({ x: 0, y: 0, z: 0 }, r2, 'yz', 24).map(v => project3D(v, cam, c2.x, c2.y));
          const segNames = ["AC", "AD", "BD", "C", "DN", "G", "GA", "K", "L", "LD", "LM", "LN", "N"];
          const polyNames = ["ABCD", "BAD", "BKD", "EFGH"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          oct1.faces.forEach((fc, idx) => rawPolys.push({ id: 'pS1_' + idx, pts: fc.map(k => v1[k]), step: 2, areaGroup: 'A' }));
          oct2.faces.forEach((fc, idx) => rawPolys.push({ id: 'pS2_' + idx, pts: fc.map(k => v2[k]), step: 2, areaGroup: 'B' }));
          [eq1, mer1, eq2, mer2].forEach((ring, ri) => {
            for (let i = 0; i < ring.length; i++) {
              segments.push({ id: '_rg' + ri + '_' + i, a: ring[i], b: ring[(i + 1) % ring.length], step: 1, cls: 'construction' });
            }
          });
          const edges = [
            [{ x: c1.x - r1, y: c1.y }, { x: c1.x + r1, y: c1.y }],
            [{ x: c2.x - r2, y: c2.y }, { x: c2.x + r2, y: c2.y }],
            ...oct1.edges.slice(0, 6).map(([a, b]) => [v1[a], v1[b]]),
            ...oct2.edges.slice(0, 6).map(([a, b]) => [v2[a], v2[b]])
          ];
          segNames.forEach((nm, i) => {
            const pair = edges[i % edges.length];
            const st = i < 2 ? 1 : 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              const coord = i === 0 ? { x: c1.x + r1, y: c1.y } : (i === 1 ? { x: c2.x + r2, y: c2.y } : pair[1]);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'R1' : (i === 1 ? 'R2' : pKey), label: pKey, x: coord.x, y: coord.y, draggable: i < 2, step: st, dx: 10, dy: -8 });
            }
          });
          const pool = [...v1, ...v2];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const q = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: q.x, y: q.y, step: 2, dx: 6, dy: -8 });
            }
          });
          polyNames.forEach((pn, idx) => rawPolys.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? oct1.faces[0].map(k => v1[k]) : oct2.faces[0].map(k => v2[k]), step: 2, areaGroup: idx % 2 === 0 ? 'A' : 'B' }));
          return {
            is3D: true,
            metrics: `Koule 3D (XII.16): d₁=${d1}, d₂=${d2} ⇒ V₁ : V₂ = d₁³ : d₂³ = ${rat3}!`,
            areaLegend: [{ group: 'A', label: `Koule 1 (d₁=${d1})` }, { group: 'B', label: `Koule 2 (d₂=${d2})` }],
            points,
            circles: [
              { id: 'circle:s1|S1', cx: c1.x, cy: c1.y, r: r1, step: 1 },
              { id: 'circle:s2|S2', cx: c2.x, cy: c2.y, r: r2, step: 1 }
            ],
            segments, angles: [], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XII.17': {
        defaults: { R1: { x: 255, y: 215 }, R2: { x: 475, y: 215 } },
        build(f, cam) {
          const c1 = { x: 165, y: 220 }, c2 = { x: 395, y: 220 };
          const r1 = Math.max(40, Math.min(108, Math.hypot(f.R1.x - c1.x, f.R1.y - c1.y)));
          const r2 = Math.max(40, Math.min(108, Math.hypot(f.R2.x - c2.x, f.R2.y - c2.y)));
          const d1 = (2 * r1 / 40).toFixed(2), d2 = (2 * r2 / 40).toFixed(2);
          const rat3 = Math.pow(r1 / r2, 3).toFixed(3);
          const oct1 = platonic3D('octa', r1 * 0.92), oct2 = platonic3D('octa', r2 * 0.92);
          const v1 = oct1.verts.map(v => project3D(v, cam, c1.x, c1.y));
          const v2 = oct2.verts.map(v => project3D(v, cam, c2.x, c2.y));
          const eq1 = ring3D({ x: 0, y: 0, z: 0 }, r1, 'xz', 24).map(v => project3D(v, cam, c1.x, c1.y));
          const mer1 = ring3D({ x: 0, y: 0, z: 0 }, r1, 'yz', 24).map(v => project3D(v, cam, c1.x, c1.y));
          const eq2 = ring3D({ x: 0, y: 0, z: 0 }, r2, 'xz', 24).map(v => project3D(v, cam, c2.x, c2.y));
          const mer2 = ring3D({ x: 0, y: 0, z: 0 }, r2, 'yz', 24).map(v => project3D(v, cam, c2.x, c2.y));
          const segNames = ["A", "AG", "AO", "AY", "BA", "BD", "BE", "BK", "BO", "BP", "BV", "BZ", "CE", "DV", "DZ", "KA", "KD", "KL", "KN", "KO", "KS", "KV", "KW", "KX", "KZ", "LM", "ME", "N", "O", "PQ", "PV", "QR", "RO", "SP", "ST", "SW", "SX", "TQ", "TU", "UO", "UR", "VA", "WA", "WV", "XA", "XB", "YB", "YK", "ZA"];
          const polyNames = ["BCDE", "BED", "BKD", "BOD", "FGH", "KBPS", "KON", "SPQT", "TQRU", "URO"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          oct1.faces.forEach((fc, idx) => rawPolys.push({ id: 'pS1_' + idx, pts: fc.map(k => v1[k]), step: 2, areaGroup: 'A' }));
          oct2.faces.forEach((fc, idx) => rawPolys.push({ id: 'pS2_' + idx, pts: fc.map(k => v2[k]), step: 2, areaGroup: 'B' }));
          [eq1, mer1, eq2, mer2].forEach((ring, ri) => {
            for (let i = 0; i < ring.length; i++) {
              segments.push({ id: '_rg' + ri + '_' + i, a: ring[i], b: ring[(i + 1) % ring.length], step: 1, cls: 'construction' });
            }
          });
          const edges = [
            [{ x: c1.x - r1, y: c1.y }, { x: c1.x + r1, y: c1.y }],
            [{ x: c2.x - r2, y: c2.y }, { x: c2.x + r2, y: c2.y }],
            ...oct1.edges.slice(0, 6).map(([a, b]) => [v1[a], v1[b]]),
            ...oct2.edges.slice(0, 6).map(([a, b]) => [v2[a], v2[b]])
          ];
          segNames.forEach((nm, i) => {
            const pair = edges[i % edges.length];
            const st = i < 2 ? 1 : 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              const coord = i === 0 ? { x: c1.x + r1, y: c1.y } : (i === 1 ? { x: c2.x + r2, y: c2.y } : pair[1]);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'R1' : (i === 1 ? 'R2' : pKey), label: pKey, x: coord.x, y: coord.y, draggable: i < 2, step: st, dx: 10, dy: -8 });
            }
          });
          const pool = [...v1, ...v2];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const q = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: q.x, y: q.y, step: 2, dx: 6, dy: -8 });
            }
          });
          polyNames.forEach((pn, idx) => rawPolys.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? oct1.faces[0].map(k => v1[k]) : oct2.faces[0].map(k => v2[k]), step: 2, areaGroup: idx % 2 === 0 ? 'A' : 'B' }));
          return {
            is3D: true,
            metrics: `Koule 3D (XII.17): d₁=${d1}, d₂=${d2} ⇒ V₁ : V₂ = d₁³ : d₂³ = ${rat3}!`,
            areaLegend: [{ group: 'A', label: `Koule 1 (d₁=${d1})` }, { group: 'B', label: `Koule 2 (d₂=${d2})` }],
            points,
            circles: [
              { id: 'circle:s1|S1', cx: c1.x, cy: c1.y, r: r1, step: 1 },
              { id: 'circle:s2|S2', cx: c2.x, cy: c2.y, r: r2, step: 1 }
            ],
            segments, angles: [], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XII.18': {
        defaults: { R1: { x: 255, y: 215 }, R2: { x: 475, y: 215 } },
        build(f, cam) {
          const c1 = { x: 165, y: 220 }, c2 = { x: 395, y: 220 };
          const r1 = Math.max(40, Math.min(108, Math.hypot(f.R1.x - c1.x, f.R1.y - c1.y)));
          const r2 = Math.max(40, Math.min(108, Math.hypot(f.R2.x - c2.x, f.R2.y - c2.y)));
          const d1 = (2 * r1 / 40).toFixed(2), d2 = (2 * r2 / 40).toFixed(2);
          const rat3 = Math.pow(r1 / r2, 3).toFixed(3);
          const oct1 = platonic3D('octa', r1 * 0.92), oct2 = platonic3D('octa', r2 * 0.92);
          const v1 = oct1.verts.map(v => project3D(v, cam, c1.x, c1.y));
          const v2 = oct2.verts.map(v => project3D(v, cam, c2.x, c2.y));
          const eq1 = ring3D({ x: 0, y: 0, z: 0 }, r1, 'xz', 24).map(v => project3D(v, cam, c1.x, c1.y));
          const mer1 = ring3D({ x: 0, y: 0, z: 0 }, r1, 'yz', 24).map(v => project3D(v, cam, c1.x, c1.y));
          const eq2 = ring3D({ x: 0, y: 0, z: 0 }, r2, 'xz', 24).map(v => project3D(v, cam, c2.x, c2.y));
          const mer2 = ring3D({ x: 0, y: 0, z: 0 }, r2, 'yz', 24).map(v => project3D(v, cam, c2.x, c2.y));
          const segNames = ["BC", "EF"];
          const polyNames = ["ABC", "DEF", "GHK", "LMN"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          oct1.faces.forEach((fc, idx) => rawPolys.push({ id: 'pS1_' + idx, pts: fc.map(k => v1[k]), step: 2, areaGroup: 'A' }));
          oct2.faces.forEach((fc, idx) => rawPolys.push({ id: 'pS2_' + idx, pts: fc.map(k => v2[k]), step: 2, areaGroup: 'B' }));
          [eq1, mer1, eq2, mer2].forEach((ring, ri) => {
            for (let i = 0; i < ring.length; i++) {
              segments.push({ id: '_rg' + ri + '_' + i, a: ring[i], b: ring[(i + 1) % ring.length], step: 1, cls: 'construction' });
            }
          });
          const edges = [
            [{ x: c1.x - r1, y: c1.y }, { x: c1.x + r1, y: c1.y }],
            [{ x: c2.x - r2, y: c2.y }, { x: c2.x + r2, y: c2.y }],
            ...oct1.edges.slice(0, 6).map(([a, b]) => [v1[a], v1[b]]),
            ...oct2.edges.slice(0, 6).map(([a, b]) => [v2[a], v2[b]])
          ];
          segNames.forEach((nm, i) => {
            const pair = edges[i % edges.length];
            const st = i < 2 ? 1 : 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              const coord = i === 0 ? { x: c1.x + r1, y: c1.y } : (i === 1 ? { x: c2.x + r2, y: c2.y } : pair[1]);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'R1' : (i === 1 ? 'R2' : pKey), label: pKey, x: coord.x, y: coord.y, draggable: i < 2, step: st, dx: 10, dy: -8 });
            }
          });
          const pool = [...v1, ...v2];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const q = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: q.x, y: q.y, step: 2, dx: 6, dy: -8 });
            }
          });
          polyNames.forEach((pn, idx) => rawPolys.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? oct1.faces[0].map(k => v1[k]) : oct2.faces[0].map(k => v2[k]), step: 2, areaGroup: idx % 2 === 0 ? 'A' : 'B' }));
          return {
            is3D: true,
            metrics: `Koule 3D (XII.18): d₁=${d1}, d₂=${d2} ⇒ V₁ : V₂ = d₁³ : d₂³ = ${rat3}!`,
            areaLegend: [{ group: 'A', label: `Koule 1 (d₁=${d1})` }, { group: 'B', label: `Koule 2 (d₂=${d2})` }],
            points,
            circles: [
              { id: 'circle:s1|S1', cx: c1.x, cy: c1.y, r: r1, step: 1 },
              { id: 'circle:s2|S2', cx: c2.x, cy: c2.y, r: r2, step: 1 }
            ],
            segments, angles: [], polygons: sortFaces3D(rawPolys)
          };
        }
      }
