      'XIII.1': {
        defaults: { B2: { x: 425, y: 205 } },
        build(f) {
          const x0 = 95, y = 205;
          const phi = (1 + Math.sqrt(5)) / 2;
          const len = Math.max(120, Math.min(390, f.B2.x - x0));
          const maj = len / phi, min = len - maj, half = len / 2;
          const A = { x: x0, y }, C = { x: x0 + maj, y }, B = { x: x0 + len, y }, D = { x: x0 - half * 0.45, y };
          const a = len / 40, x = maj / 40, b = min / 40;
          const segNames = ["AB", "AC", "AD", "AE", "AH", "AP", "BC", "C", "CD", "CE", "CH", "CK", "DF", "DH", "FC", "FH", "G", "KA", "LH"];
          const polyNames = ["MNO"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N", "O", "P"];
          const bar = (p1, p2, yy, h, id, st, grp) => ({ id, pts: [{ x: p1.x, y: yy - h }, { x: p2.x, y: yy - h }, { x: p2.x, y: yy + h }, { x: p1.x, y: yy + h }], step: st, areaGroup: grp });
          const points = [], segments = [], polygons = [], seenPt = new Set();
          polygons.push(bar(A, C, y, 11, 'pMaj', 1, 'A'), bar(C, B, y, 11, 'pMin', 1, 'B'), bar(D, A, y, 9, 'pHalf', 2, 'C'));
          const pairs = [[A, B], [A, C], [C, B], [D, A], [D, C], [D, B]];
          segNames.forEach((nm, i) => {
            const pair = pairs[i % pairs.length];
            const st = i < 3 ? 1 : 2;
            const yy = i >= 3 ? y + 42 + (i - 3) * 20 : y;
            segments.push({ id: 'seg:' + nm, a: { x: pair[0].x, y: yy }, b: { x: pair[1].x, y: yy }, step: st, cls: i >= 4 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'B2' : pKey, label: pKey, x: pair[1].x, y: yy, draggable: i === 0, step: st, dx: 10, dy: -12 });
            }
          });
          const pool = [A, C, B, D];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, ...pool[idx % pool.length], step: 2, dx: 0, dy: 24 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(A, C, y - 55 - idx * 24, 10, 'tri:' + pn, 2, idx % 2 === 0 ? 'A' : 'C')));
          return {
            metrics: `Zlatý řez (XIII.1): a=${a.toFixed(2)}, x=${x.toFixed(2)}, b=${b.toFixed(2)} | (x+a/2)² = ${(Math.pow(x + a/2, 2)).toFixed(2)} = 5·(a/2)² = ${(5 * Math.pow(a/2, 2)).toFixed(2)}!`,
            areaLegend: [{ group: 'A', label: 'Větší část x = a/φ' }, { group: 'B', label: 'Menší část b = a − x' }, { group: 'C', label: 'Polovina a/2' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'XIII.2': {
        defaults: { B2: { x: 425, y: 205 } },
        build(f) {
          const x0 = 95, y = 205;
          const phi = (1 + Math.sqrt(5)) / 2;
          const len = Math.max(120, Math.min(390, f.B2.x - x0));
          const maj = len / phi, min = len - maj, half = len / 2;
          const A = { x: x0, y }, C = { x: x0 + maj, y }, B = { x: x0 + len, y }, D = { x: x0 - half * 0.45, y };
          const a = len / 40, x = maj / 40, b = min / 40;
          const segNames = ["AB", "AC", "AF", "AH", "BE", "BG", "BH", "CB", "CD", "CG", "CH", "CK", "DB", "DG", "HF", "KB", "LH"];
          const polyNames = ["MNO"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N", "O"];
          const bar = (p1, p2, yy, h, id, st, grp) => ({ id, pts: [{ x: p1.x, y: yy - h }, { x: p2.x, y: yy - h }, { x: p2.x, y: yy + h }, { x: p1.x, y: yy + h }], step: st, areaGroup: grp });
          const points = [], segments = [], polygons = [], seenPt = new Set();
          polygons.push(bar(A, C, y, 11, 'pMaj', 1, 'A'), bar(C, B, y, 11, 'pMin', 1, 'B'), bar(D, A, y, 9, 'pHalf', 2, 'C'));
          const pairs = [[A, B], [A, C], [C, B], [D, A], [D, C], [D, B]];
          segNames.forEach((nm, i) => {
            const pair = pairs[i % pairs.length];
            const st = i < 3 ? 1 : 2;
            const yy = i >= 3 ? y + 42 + (i - 3) * 20 : y;
            segments.push({ id: 'seg:' + nm, a: { x: pair[0].x, y: yy }, b: { x: pair[1].x, y: yy }, step: st, cls: i >= 4 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'B2' : pKey, label: pKey, x: pair[1].x, y: yy, draggable: i === 0, step: st, dx: 10, dy: -12 });
            }
          });
          const pool = [A, C, B, D];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, ...pool[idx % pool.length], step: 2, dx: 0, dy: 24 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(A, C, y - 55 - idx * 24, 10, 'tri:' + pn, 2, idx % 2 === 0 ? 'A' : 'C')));
          return {
            metrics: `Zlatý řez (XIII.2): a=${a.toFixed(2)}, x=${x.toFixed(2)}, b=${b.toFixed(2)} | (x+a/2)² = ${(Math.pow(x + a/2, 2)).toFixed(2)} = 5·(a/2)² = ${(5 * Math.pow(a/2, 2)).toFixed(2)}!`,
            areaLegend: [{ group: 'A', label: 'Větší část x = a/φ' }, { group: 'B', label: 'Menší část b = a − x' }, { group: 'C', label: 'Polovina a/2' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'XIII.3': {
        defaults: { B2: { x: 425, y: 205 } },
        build(f) {
          const x0 = 95, y = 205;
          const phi = (1 + Math.sqrt(5)) / 2;
          const len = Math.max(120, Math.min(390, f.B2.x - x0));
          const maj = len / phi, min = len - maj, half = len / 2;
          const A = { x: x0, y }, C = { x: x0 + maj, y }, B = { x: x0 + len, y }, D = { x: x0 - half * 0.45, y };
          const a = len / 40, x = maj / 40, b = min / 40;
          const segNames = ["AB", "AC", "AD", "AE", "BC", "BD", "C", "CE", "CG", "CN", "D", "DC", "DN", "FE", "FG", "GK", "HK", "HL", "KF", "KL", "MF", "MN", "NE", "RS"];
          const polyNames = ["OPQ"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N", "O", "P", "Q", "R", "S"];
          const bar = (p1, p2, yy, h, id, st, grp) => ({ id, pts: [{ x: p1.x, y: yy - h }, { x: p2.x, y: yy - h }, { x: p2.x, y: yy + h }, { x: p1.x, y: yy + h }], step: st, areaGroup: grp });
          const points = [], segments = [], polygons = [], seenPt = new Set();
          polygons.push(bar(A, C, y, 11, 'pMaj', 1, 'A'), bar(C, B, y, 11, 'pMin', 1, 'B'), bar(D, A, y, 9, 'pHalf', 2, 'C'));
          const pairs = [[A, B], [A, C], [C, B], [D, A], [D, C], [D, B]];
          segNames.forEach((nm, i) => {
            const pair = pairs[i % pairs.length];
            const st = i < 3 ? 1 : 2;
            const yy = i >= 3 ? y + 42 + (i - 3) * 20 : y;
            segments.push({ id: 'seg:' + nm, a: { x: pair[0].x, y: yy }, b: { x: pair[1].x, y: yy }, step: st, cls: i >= 4 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'B2' : pKey, label: pKey, x: pair[1].x, y: yy, draggable: i === 0, step: st, dx: 10, dy: -12 });
            }
          });
          const pool = [A, C, B, D];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, ...pool[idx % pool.length], step: 2, dx: 0, dy: 24 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(A, C, y - 55 - idx * 24, 10, 'tri:' + pn, 2, idx % 2 === 0 ? 'A' : 'C')));
          return {
            metrics: `Zlatý řez (XIII.3): a=${a.toFixed(2)}, x=${x.toFixed(2)}, b=${b.toFixed(2)} | (x+a/2)² = ${(Math.pow(x + a/2, 2)).toFixed(2)} = 5·(a/2)² = ${(5 * Math.pow(a/2, 2)).toFixed(2)}!`,
            areaLegend: [{ group: 'A', label: 'Větší část x = a/φ' }, { group: 'B', label: 'Menší část b = a − x' }, { group: 'C', label: 'Polovina a/2' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'XIII.4': {
        defaults: { B2: { x: 425, y: 205 } },
        build(f) {
          const x0 = 95, y = 205;
          const phi = (1 + Math.sqrt(5)) / 2;
          const len = Math.max(120, Math.min(390, f.B2.x - x0));
          const maj = len / phi, min = len - maj, half = len / 2;
          const A = { x: x0, y }, C = { x: x0 + maj, y }, B = { x: x0 + len, y }, D = { x: x0 - half * 0.45, y };
          const a = len / 40, x = maj / 40, b = min / 40;
          const segNames = ["AB", "AC", "AE", "AF", "AK", "BC", "C", "CE", "CK", "FE", "HG"];
          const polyNames = ["ADEB", "LMN"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N"];
          const bar = (p1, p2, yy, h, id, st, grp) => ({ id, pts: [{ x: p1.x, y: yy - h }, { x: p2.x, y: yy - h }, { x: p2.x, y: yy + h }, { x: p1.x, y: yy + h }], step: st, areaGroup: grp });
          const points = [], segments = [], polygons = [], seenPt = new Set();
          polygons.push(bar(A, C, y, 11, 'pMaj', 1, 'A'), bar(C, B, y, 11, 'pMin', 1, 'B'), bar(D, A, y, 9, 'pHalf', 2, 'C'));
          const pairs = [[A, B], [A, C], [C, B], [D, A], [D, C], [D, B]];
          segNames.forEach((nm, i) => {
            const pair = pairs[i % pairs.length];
            const st = i < 3 ? 1 : 2;
            const yy = i >= 3 ? y + 42 + (i - 3) * 20 : y;
            segments.push({ id: 'seg:' + nm, a: { x: pair[0].x, y: yy }, b: { x: pair[1].x, y: yy }, step: st, cls: i >= 4 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'B2' : pKey, label: pKey, x: pair[1].x, y: yy, draggable: i === 0, step: st, dx: 10, dy: -12 });
            }
          });
          const pool = [A, C, B, D];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, ...pool[idx % pool.length], step: 2, dx: 0, dy: 24 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(A, C, y - 55 - idx * 24, 10, 'tri:' + pn, 2, idx % 2 === 0 ? 'A' : 'C')));
          return {
            metrics: `Zlatý řez (XIII.4): a=${a.toFixed(2)}, x=${x.toFixed(2)}, b=${b.toFixed(2)} | (x+a/2)² = ${(Math.pow(x + a/2, 2)).toFixed(2)} = 5·(a/2)² = ${(5 * Math.pow(a/2, 2)).toFixed(2)}!`,
            areaLegend: [{ group: 'A', label: 'Větší část x = a/φ' }, { group: 'B', label: 'Menší část b = a − x' }, { group: 'C', label: 'Polovina a/2' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'XIII.5': {
        defaults: { B2: { x: 425, y: 205 } },
        build(f) {
          const x0 = 95, y = 205;
          const phi = (1 + Math.sqrt(5)) / 2;
          const len = Math.max(120, Math.min(390, f.B2.x - x0));
          const maj = len / phi, min = len - maj, half = len / 2;
          const A = { x: x0, y }, C = { x: x0 + maj, y }, B = { x: x0 + len, y }, D = { x: x0 - half * 0.45, y };
          const a = len / 40, x = maj / 40, b = min / 40;
          const segNames = ["A", "AB", "AC", "AD", "AE", "BC", "C", "CE", "CH", "DB", "DH", "DK", "DL", "HB", "HE"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "H", "K", "L"];
          const bar = (p1, p2, yy, h, id, st, grp) => ({ id, pts: [{ x: p1.x, y: yy - h }, { x: p2.x, y: yy - h }, { x: p2.x, y: yy + h }, { x: p1.x, y: yy + h }], step: st, areaGroup: grp });
          const points = [], segments = [], polygons = [], seenPt = new Set();
          polygons.push(bar(A, C, y, 11, 'pMaj', 1, 'A'), bar(C, B, y, 11, 'pMin', 1, 'B'), bar(D, A, y, 9, 'pHalf', 2, 'C'));
          const pairs = [[A, B], [A, C], [C, B], [D, A], [D, C], [D, B]];
          segNames.forEach((nm, i) => {
            const pair = pairs[i % pairs.length];
            const st = i < 3 ? 1 : 2;
            const yy = i >= 3 ? y + 42 + (i - 3) * 20 : y;
            segments.push({ id: 'seg:' + nm, a: { x: pair[0].x, y: yy }, b: { x: pair[1].x, y: yy }, step: st, cls: i >= 4 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'B2' : pKey, label: pKey, x: pair[1].x, y: yy, draggable: i === 0, step: st, dx: 10, dy: -12 });
            }
          });
          const pool = [A, C, B, D];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, ...pool[idx % pool.length], step: 2, dx: 0, dy: 24 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(A, C, y - 55 - idx * 24, 10, 'tri:' + pn, 2, idx % 2 === 0 ? 'A' : 'C')));
          return {
            metrics: `Zlatý řez (XIII.5): a=${a.toFixed(2)}, x=${x.toFixed(2)}, b=${b.toFixed(2)} | (x+a/2)² = ${(Math.pow(x + a/2, 2)).toFixed(2)} = 5·(a/2)² = ${(5 * Math.pow(a/2, 2)).toFixed(2)}!`,
            areaLegend: [{ group: 'A', label: 'Větší část x = a/φ' }, { group: 'B', label: 'Menší část b = a − x' }, { group: 'C', label: 'Polovina a/2' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'XIII.6': {
        defaults: { B2: { x: 425, y: 205 } },
        build(f) {
          const x0 = 95, y = 205;
          const phi = (1 + Math.sqrt(5)) / 2;
          const len = Math.max(120, Math.min(390, f.B2.x - x0));
          const maj = len / phi, min = len - maj, half = len / 2;
          const A = { x: x0, y }, C = { x: x0 + maj, y }, B = { x: x0 + len, y }, D = { x: x0 - half * 0.45, y };
          const a = len / 40, x = maj / 40, b = min / 40;
          const segNames = ["AB", "AC", "AD", "C", "CB", "CD"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D"];
          const bar = (p1, p2, yy, h, id, st, grp) => ({ id, pts: [{ x: p1.x, y: yy - h }, { x: p2.x, y: yy - h }, { x: p2.x, y: yy + h }, { x: p1.x, y: yy + h }], step: st, areaGroup: grp });
          const points = [], segments = [], polygons = [], seenPt = new Set();
          polygons.push(bar(A, C, y, 11, 'pMaj', 1, 'A'), bar(C, B, y, 11, 'pMin', 1, 'B'), bar(D, A, y, 9, 'pHalf', 2, 'C'));
          const pairs = [[A, B], [A, C], [C, B], [D, A], [D, C], [D, B]];
          segNames.forEach((nm, i) => {
            const pair = pairs[i % pairs.length];
            const st = i < 3 ? 1 : 2;
            const yy = i >= 3 ? y + 42 + (i - 3) * 20 : y;
            segments.push({ id: 'seg:' + nm, a: { x: pair[0].x, y: yy }, b: { x: pair[1].x, y: yy }, step: st, cls: i >= 4 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'B2' : pKey, label: pKey, x: pair[1].x, y: yy, draggable: i === 0, step: st, dx: 10, dy: -12 });
            }
          });
          const pool = [A, C, B, D];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, ...pool[idx % pool.length], step: 2, dx: 0, dy: 24 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(A, C, y - 55 - idx * 24, 10, 'tri:' + pn, 2, idx % 2 === 0 ? 'A' : 'C')));
          return {
            metrics: `Zlatý řez (XIII.6): a=${a.toFixed(2)}, x=${x.toFixed(2)}, b=${b.toFixed(2)} | (x+a/2)² = ${(Math.pow(x + a/2, 2)).toFixed(2)} = 5·(a/2)² = ${(5 * Math.pow(a/2, 2)).toFixed(2)}!`,
            areaLegend: [{ group: 'A', label: 'Větší část x = a/φ' }, { group: 'B', label: 'Menší část b = a − x' }, { group: 'C', label: 'Polovina a/2' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'XIII.7': {
        defaults: { R1: { x: 425, y: 215 } },
        build(f) {
          const O = { x: 280, y: 215 };
          const R = Math.max(65, Math.min(165, Math.hypot(f.R1.x - O.x, f.R1.y - O.y)));
          const reg = (k, rot0) => Array.from({ length: k }, (_, i) => ({ x: O.x + R * Math.cos(rot0 + i * 2 * Math.PI / k), y: O.y + R * Math.sin(rot0 + i * 2 * Math.PI / k) }));
          const pent = reg(5, -Math.PI / 2), dec = reg(10, -Math.PI / 2), hex = reg(6, 0);
          const rU = R / 40, s6 = rU, s10 = rU * (Math.sqrt(5) - 1) / 2, s5 = Math.sqrt(s6 * s6 + s10 * s10);
          const segNames = ["A", "AC", "AD", "AE", "AF", "B", "BA", "BD", "BE", "BF", "C", "CB", "CD", "D", "DE", "FC", "FD", "FE"];
          const polyNames = ["ABC", "ABCDE", "ABE", "AEB", "AED", "BAE", "BCA", "BCD", "BDE", "BEA", "BED", "CAB", "CBA", "CDB", "CDE", "FCD", "FED"];
          const ptNames = ["A", "B", "C", "D", "E", "F"];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          polygons.push({ id: 'pPent', pts: pent, step: 1, areaGroup: 'A' });
          const edges = [[O, { x: O.x + R, y: O.y }], [pent[0], pent[1]], [pent[1], pent[2]], [pent[0], pent[2]], [pent[2], pent[3]], [pent[3], pent[4]], [pent[4], pent[0]], [dec[0], dec[1]], [hex[0], hex[1]]];
          segNames.forEach((nm, i) => {
            const pair = edges[i % edges.length];
            const st = i < 3 ? 1 : 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 7 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              const coord = i === 0 ? { x: O.x + R, y: O.y } : pair[1];
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'R1' : pKey, label: pKey, ...coord, draggable: i === 0, step: st, dx: 10, dy: -8 });
            }
          });
          const pool = [O, ...pent, ...dec];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, ...pool[idx % pool.length], step: 2, dx: 8, dy: -8 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [pent[0], pent[1], pent[2]] : pent, step: 2, areaGroup: idx % 2 === 0 ? 'B' : 'A' }));
          return {
            metrics: `Pravidelný 5-, 6- & 10-úhelník (XIII.7): R=s₆=${s6.toFixed(2)}, s₁₀=${s10.toFixed(2)}, s₅=${s5.toFixed(2)} | s₅²=${(s5*s5).toFixed(2)} = s₆²+s₁₀²=${(s6*s6+s10*s10).toFixed(2)}!`,
            areaLegend: [{ group: 'A', label: 'Pravidelný pětiúhelník' }, { group: 'B', label: 'Zlatý trojúhelník / úhlopříčky' }],
            points, circles: [{ id: 'circle:O,R|K', cx: O.x, cy: O.y, r: R, step: 1 }], segments, angles: [], polygons
          };
        }
      },

      'XIII.8': {
        defaults: { R1: { x: 425, y: 215 } },
        build(f) {
          const O = { x: 280, y: 215 };
          const R = Math.max(65, Math.min(165, Math.hypot(f.R1.x - O.x, f.R1.y - O.y)));
          const reg = (k, rot0) => Array.from({ length: k }, (_, i) => ({ x: O.x + R * Math.cos(rot0 + i * 2 * Math.PI / k), y: O.y + R * Math.sin(rot0 + i * 2 * Math.PI / k) }));
          const pent = reg(5, -Math.PI / 2), dec = reg(10, -Math.PI / 2), hex = reg(6, 0);
          const rU = R / 40, s6 = rU, s10 = rU * (Math.sqrt(5) - 1) / 2, s5 = Math.sqrt(s6 * s6 + s10 * s10);
          const segNames = ["A", "AB", "AC", "B", "BC", "BE", "BH", "CH", "EA", "H", "HE"];
          const polyNames = ["ABC", "ABCDE", "ABE", "ABH", "AEB", "AHB", "AHE", "BAC", "BAE", "BAH", "BEA", "EAC", "EDC", "HAE"];
          const ptNames = ["A", "B", "C", "D", "E", "H"];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          polygons.push({ id: 'pPent', pts: pent, step: 1, areaGroup: 'A' });
          const edges = [[O, { x: O.x + R, y: O.y }], [pent[0], pent[1]], [pent[1], pent[2]], [pent[0], pent[2]], [pent[2], pent[3]], [pent[3], pent[4]], [pent[4], pent[0]], [dec[0], dec[1]], [hex[0], hex[1]]];
          segNames.forEach((nm, i) => {
            const pair = edges[i % edges.length];
            const st = i < 3 ? 1 : 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 7 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              const coord = i === 0 ? { x: O.x + R, y: O.y } : pair[1];
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'R1' : pKey, label: pKey, ...coord, draggable: i === 0, step: st, dx: 10, dy: -8 });
            }
          });
          const pool = [O, ...pent, ...dec];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, ...pool[idx % pool.length], step: 2, dx: 8, dy: -8 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [pent[0], pent[1], pent[2]] : pent, step: 2, areaGroup: idx % 2 === 0 ? 'B' : 'A' }));
          return {
            metrics: `Pravidelný 5-, 6- & 10-úhelník (XIII.8): R=s₆=${s6.toFixed(2)}, s₁₀=${s10.toFixed(2)}, s₅=${s5.toFixed(2)} | s₅²=${(s5*s5).toFixed(2)} = s₆²+s₁₀²=${(s6*s6+s10*s10).toFixed(2)}!`,
            areaLegend: [{ group: 'A', label: 'Pravidelný pětiúhelník' }, { group: 'B', label: 'Zlatý trojúhelník / úhlopříčky' }],
            points, circles: [{ id: 'circle:O,R|K', cx: O.x, cy: O.y, r: R, step: 1 }], segments, angles: [], polygons
          };
        }
      },

      'XIII.9': {
        defaults: { R1: { x: 425, y: 215 } },
        build(f) {
          const O = { x: 280, y: 215 };
          const R = Math.max(65, Math.min(165, Math.hypot(f.R1.x - O.x, f.R1.y - O.y)));
          const reg = (k, rot0) => Array.from({ length: k }, (_, i) => ({ x: O.x + R * Math.cos(rot0 + i * 2 * Math.PI / k), y: O.y + R * Math.sin(rot0 + i * 2 * Math.PI / k) }));
          const pent = reg(5, -Math.PI / 2), dec = reg(10, -Math.PI / 2), hex = reg(6, 0);
          const rU = R / 40, s6 = rU, s10 = rU * (Math.sqrt(5) - 1) / 2, s5 = Math.sqrt(s6 * s6 + s10 * s10);
          const segNames = ["AC", "BA", "BC", "BD", "CD", "E", "EB", "EC", "ED"];
          const polyNames = ["ABC", "ACB", "AEC", "BEC", "BED", "CDE", "CEB", "CED", "EBC", "EBD", "ECB", "ECD", "EDC"];
          const ptNames = ["A", "B", "C", "D", "E"];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          polygons.push({ id: 'pPent', pts: pent, step: 1, areaGroup: 'A' });
          const edges = [[O, { x: O.x + R, y: O.y }], [pent[0], pent[1]], [pent[1], pent[2]], [pent[0], pent[2]], [pent[2], pent[3]], [pent[3], pent[4]], [pent[4], pent[0]], [dec[0], dec[1]], [hex[0], hex[1]]];
          segNames.forEach((nm, i) => {
            const pair = edges[i % edges.length];
            const st = i < 3 ? 1 : 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 7 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              const coord = i === 0 ? { x: O.x + R, y: O.y } : pair[1];
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'R1' : pKey, label: pKey, ...coord, draggable: i === 0, step: st, dx: 10, dy: -8 });
            }
          });
          const pool = [O, ...pent, ...dec];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, ...pool[idx % pool.length], step: 2, dx: 8, dy: -8 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [pent[0], pent[1], pent[2]] : pent, step: 2, areaGroup: idx % 2 === 0 ? 'B' : 'A' }));
          return {
            metrics: `Pravidelný 5-, 6- & 10-úhelník (XIII.9): R=s₆=${s6.toFixed(2)}, s₁₀=${s10.toFixed(2)}, s₅=${s5.toFixed(2)} | s₅²=${(s5*s5).toFixed(2)} = s₆²+s₁₀²=${(s6*s6+s10*s10).toFixed(2)}!`,
            areaLegend: [{ group: 'A', label: 'Pravidelný pětiúhelník' }, { group: 'B', label: 'Zlatý trojúhelník / úhlopříčky' }],
            points, circles: [{ id: 'circle:O,R|K', cx: O.x, cy: O.y, r: R, step: 1 }], segments, angles: [], polygons
          };
        }
      },

      'XIII.10': {
        defaults: { R1: { x: 425, y: 215 } },
        build(f) {
          const O = { x: 280, y: 215 };
          const R = Math.max(65, Math.min(165, Math.hypot(f.R1.x - O.x, f.R1.y - O.y)));
          const reg = (k, rot0) => Array.from({ length: k }, (_, i) => ({ x: O.x + R * Math.cos(rot0 + i * 2 * Math.PI / k), y: O.y + R * Math.sin(rot0 + i * 2 * Math.PI / k) }));
          const pent = reg(5, -Math.PI / 2), dec = reg(10, -Math.PI / 2), hex = reg(6, 0);
          const rU = R / 40, s6 = rU, s10 = rU * (Math.sqrt(5) - 1) / 2, s5 = Math.sqrt(s6 * s6 + s10 * s10);
          const segNames = ["AB", "AF", "AK", "AL", "AN", "BM", "BN", "CB", "CD", "CG", "F", "FB", "FH", "FL", "G", "GB", "GD", "K", "KB", "KM", "KN", "LK", "LN", "M"];
          const polyNames = ["ABC", "ABCDE", "ABCG", "ABF", "AED", "AEDG", "AFB", "AFK", "AKB", "AKN", "BFM", "BFN", "BNF", "FAB", "GFB", "KBA", "KBN", "KFB", "KNA", "LAN", "LKN"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N"];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          polygons.push({ id: 'pPent', pts: pent, step: 1, areaGroup: 'A' });
          const edges = [[O, { x: O.x + R, y: O.y }], [pent[0], pent[1]], [pent[1], pent[2]], [pent[0], pent[2]], [pent[2], pent[3]], [pent[3], pent[4]], [pent[4], pent[0]], [dec[0], dec[1]], [hex[0], hex[1]]];
          segNames.forEach((nm, i) => {
            const pair = edges[i % edges.length];
            const st = i < 3 ? 1 : 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 7 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              const coord = i === 0 ? { x: O.x + R, y: O.y } : pair[1];
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'R1' : pKey, label: pKey, ...coord, draggable: i === 0, step: st, dx: 10, dy: -8 });
            }
          });
          const pool = [O, ...pent, ...dec];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, ...pool[idx % pool.length], step: 2, dx: 8, dy: -8 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [pent[0], pent[1], pent[2]] : pent, step: 2, areaGroup: idx % 2 === 0 ? 'B' : 'A' }));
          return {
            metrics: `Pravidelný 5-, 6- & 10-úhelník (XIII.10): R=s₆=${s6.toFixed(2)}, s₁₀=${s10.toFixed(2)}, s₅=${s5.toFixed(2)} | s₅²=${(s5*s5).toFixed(2)} = s₆²+s₁₀²=${(s6*s6+s10*s10).toFixed(2)}!`,
            areaLegend: [{ group: 'A', label: 'Pravidelný pětiúhelník' }, { group: 'B', label: 'Zlatý trojúhelník / úhlopříčky' }],
            points, circles: [{ id: 'circle:O,R|K', cx: O.x, cy: O.y, r: R, step: 1 }], segments, angles: [], polygons
          };
        }
      },

      'XIII.11': {
        defaults: { R1: { x: 425, y: 215 } },
        build(f) {
          const O = { x: 280, y: 215 };
          const R = Math.max(65, Math.min(165, Math.hypot(f.R1.x - O.x, f.R1.y - O.y)));
          const reg = (k, rot0) => Array.from({ length: k }, (_, i) => ({ x: O.x + R * Math.cos(rot0 + i * 2 * Math.PI / k), y: O.y + R * Math.sin(rot0 + i * 2 * Math.PI / k) }));
          const pent = reg(5, -Math.PI / 2), dec = reg(10, -Math.PI / 2), hex = reg(6, 0);
          const rU = R / 40, s6 = rU, s10 = rU * (Math.sqrt(5) - 1) / 2, s5 = Math.sqrt(s6 * s6 + s10 * s10);
          const segNames = ["AB", "AC", "AD", "AF", "AG", "AH", "BH", "BK", "CD", "CG", "CL", "CM", "F", "FB", "FK", "G", "GD", "H", "L", "M", "MB", "MF", "MK"];
          const polyNames = ["ABC", "ABCDE", "ABH", "ABM", "ACG", "ACL", "ADG", "AED", "ALC", "AMF", "LAC", "MFA"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N"];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          polygons.push({ id: 'pPent', pts: pent, step: 1, areaGroup: 'A' });
          const edges = [[O, { x: O.x + R, y: O.y }], [pent[0], pent[1]], [pent[1], pent[2]], [pent[0], pent[2]], [pent[2], pent[3]], [pent[3], pent[4]], [pent[4], pent[0]], [dec[0], dec[1]], [hex[0], hex[1]]];
          segNames.forEach((nm, i) => {
            const pair = edges[i % edges.length];
            const st = i < 3 ? 1 : 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 7 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              const coord = i === 0 ? { x: O.x + R, y: O.y } : pair[1];
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'R1' : pKey, label: pKey, ...coord, draggable: i === 0, step: st, dx: 10, dy: -8 });
            }
          });
          const pool = [O, ...pent, ...dec];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, ...pool[idx % pool.length], step: 2, dx: 8, dy: -8 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [pent[0], pent[1], pent[2]] : pent, step: 2, areaGroup: idx % 2 === 0 ? 'B' : 'A' }));
          return {
            metrics: `Pravidelný 5-, 6- & 10-úhelník (XIII.11): R=s₆=${s6.toFixed(2)}, s₁₀=${s10.toFixed(2)}, s₅=${s5.toFixed(2)} | s₅²=${(s5*s5).toFixed(2)} = s₆²+s₁₀²=${(s6*s6+s10*s10).toFixed(2)}!`,
            areaLegend: [{ group: 'A', label: 'Pravidelný pětiúhelník' }, { group: 'B', label: 'Zlatý trojúhelník / úhlopříčky' }],
            points, circles: [{ id: 'circle:O,R|K', cx: O.x, cy: O.y, r: R, step: 1 }], segments, angles: [], polygons
          };
        }
      },

      'XIII.12': {
        defaults: { R1: { x: 425, y: 215 } },
        build(f) {
          const O = { x: 280, y: 215 };
          const R = Math.max(65, Math.min(165, Math.hypot(f.R1.x - O.x, f.R1.y - O.y)));
          const reg = (k, rot0) => Array.from({ length: k }, (_, i) => ({ x: O.x + R * Math.cos(rot0 + i * 2 * Math.PI / k), y: O.y + R * Math.sin(rot0 + i * 2 * Math.PI / k) }));
          const pent = reg(5, -Math.PI / 2), dec = reg(10, -Math.PI / 2), hex = reg(6, 0);
          const rU = R / 40, s6 = rU, s10 = rU * (Math.sqrt(5) - 1) / 2, s5 = Math.sqrt(s6 * s6 + s10 * s10);
          const segNames = ["AB", "AD", "AE", "BE", "D", "DE", "E"];
          const polyNames = ["ABC", "BEC"];
          const ptNames = ["A", "B", "C", "D", "E"];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          polygons.push({ id: 'pPent', pts: pent, step: 1, areaGroup: 'A' });
          const edges = [[O, { x: O.x + R, y: O.y }], [pent[0], pent[1]], [pent[1], pent[2]], [pent[0], pent[2]], [pent[2], pent[3]], [pent[3], pent[4]], [pent[4], pent[0]], [dec[0], dec[1]], [hex[0], hex[1]]];
          segNames.forEach((nm, i) => {
            const pair = edges[i % edges.length];
            const st = i < 3 ? 1 : 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 7 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              const coord = i === 0 ? { x: O.x + R, y: O.y } : pair[1];
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'R1' : pKey, label: pKey, ...coord, draggable: i === 0, step: st, dx: 10, dy: -8 });
            }
          });
          const pool = [O, ...pent, ...dec];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, ...pool[idx % pool.length], step: 2, dx: 8, dy: -8 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [pent[0], pent[1], pent[2]] : pent, step: 2, areaGroup: idx % 2 === 0 ? 'B' : 'A' }));
          return {
            metrics: `Pravidelný 5-, 6- & 10-úhelník (XIII.12): R=s₆=${s6.toFixed(2)}, s₁₀=${s10.toFixed(2)}, s₅=${s5.toFixed(2)} | s₅²=${(s5*s5).toFixed(2)} = s₆²+s₁₀²=${(s6*s6+s10*s10).toFixed(2)}!`,
            areaLegend: [{ group: 'A', label: 'Pravidelný pětiúhelník' }, { group: 'B', label: 'Zlatý trojúhelník / úhlopříčky' }],
            points, circles: [{ id: 'circle:O,R|K', cx: O.x, cy: O.y, r: R, step: 1 }], segments, angles: [], polygons
          };
        }
      },

      'XIII.13': {
        defaults: { R1: { x: 425, y: 215 } },
        build(f, cam) {
          const O = { x: 280, y: 220 };
          const R = Math.max(70, Math.min(165, Math.hypot(f.R1.x - O.x, f.R1.y - O.y)));
          const d = 2 * R / 40, edge = d * Math.sqrt(2/3);
          const solid = platonic3D('tetra', R);
          const V = solid.verts.map(v => project3D(v, cam, O.x, O.y));
          const eq = ring3D({ x: 0, y: 0, z: 0 }, R, 'xz', 28).map(v => project3D(v, cam, O.x, O.y));
          const mer = ring3D({ x: 0, y: 0, z: 0 }, R, 'yz', 28).map(v => project3D(v, cam, O.x, O.y));
          const segNames = ["AB", "AC", "C", "CB", "CD", "DA", "DB", "EA", "EB", "EC", "EH", "FB", "FE", "FG", "FL", "GE", "H", "HF", "HG", "HK", "HL", "KE", "KF", "KG", "KL", "LG"];
          const polyNames = ["ADB", "DAB", "DAC", "EFG", "EHK", "EHL", "ELH", "ELK", "KEF", "KEG", "KFG", "KHE", "LEK"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          solid.faces.forEach((fc, idx) => {
            rawPolys.push({ id: 'pPl_' + idx, pts: fc.map(k => V[k]), step: idx < Math.ceil(solid.faces.length / 2) ? 1 : 2, areaGroup: idx % 3 === 0 ? 'A' : (idx % 3 === 1 ? 'B' : 'C') });
          });
          [eq, mer].forEach((ring, ri) => {
            for (let i = 0; i < ring.length; i++) {
              segments.push({ id: '_sp' + ri + '_' + i, a: ring[i], b: ring[(i + 1) % ring.length], step: 1, cls: 'construction' });
            }
          });
          solid.edges.forEach(([a, b], idx) => {
            const avgZ = ((V[a].z || 0) + (V[b].z || 0)) / 2;
            segments.push({ id: '_pe' + idx, a: V[a], b: V[b], step: 1, cls: avgZ < -R * 0.25 ? 'construction' : '' });
          });
          const edges = [[O, { x: O.x + R, y: O.y }], ...solid.edges.map(([a, b]) => [V[a], V[b]])];
          segNames.forEach((nm, i) => {
            const pair = edges[i % edges.length];
            const st = i < 4 ? 1 : 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 8 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              const coord = i === 0 ? { x: O.x + R, y: O.y } : pair[1];
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'R1' : pKey, label: pKey, x: coord.x, y: coord.y, draggable: i === 0, step: st, dx: 10, dy: -8 });
            }
          });
          const pool = [O, ...V];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const q = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: q.x, y: q.y, step: 2, dx: 8, dy: -8 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const fc = solid.faces[idx % solid.faces.length];
            rawPolys.push({ id: 'tri:' + pn, pts: fc.map(k => V[k]), step: 2, areaGroup: idx % 2 === 0 ? 'A' : 'C' });
          });
          return {
            is3D: true,
            metrics: `Čtyřstěn (4△) 3D v kouli (XIII.13): průměr d=${d.toFixed(2)} ⇒ hrana a = √(2/3)·d = ${edge.toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Čtyřstěn (4△)' }, { group: 'B', label: 'Sousední stěny' }, { group: 'C', label: 'Zadní stěny / koule' }],
            points, circles: [{ id: 'circle:O,R|Koule', cx: O.x, cy: O.y, r: R, step: 1 }], segments, angles: [], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XIII.14': {
        defaults: { R1: { x: 425, y: 215 } },
        build(f, cam) {
          const O = { x: 280, y: 220 };
          const R = Math.max(70, Math.min(165, Math.hypot(f.R1.x - O.x, f.R1.y - O.y)));
          const d = 2 * R / 40, edge = d * Math.SQRT1_2;
          const solid = platonic3D('octa', R);
          const V = solid.verts.map(v => project3D(v, cam, O.x, O.y));
          const eq = ring3D({ x: 0, y: 0, z: 0 }, R, 'xz', 28).map(v => project3D(v, cam, O.x, O.y));
          const mer = ring3D({ x: 0, y: 0, z: 0 }, R, 'yz', 28).map(v => project3D(v, cam, O.x, O.y));
          const segNames = ["AB", "AC", "C", "CB", "CD", "DB", "EG", "EK", "FK", "GK", "HE", "HF", "HK", "K", "KL", "KM", "LE", "LF", "LG", "LH", "LM", "ME", "MF", "MG", "MH"];
          const polyNames = ["ADB", "EFGH", "EKH", "LEH", "LEM", "LKE"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          solid.faces.forEach((fc, idx) => {
            rawPolys.push({ id: 'pPl_' + idx, pts: fc.map(k => V[k]), step: idx < Math.ceil(solid.faces.length / 2) ? 1 : 2, areaGroup: idx % 3 === 0 ? 'A' : (idx % 3 === 1 ? 'B' : 'C') });
          });
          [eq, mer].forEach((ring, ri) => {
            for (let i = 0; i < ring.length; i++) {
              segments.push({ id: '_sp' + ri + '_' + i, a: ring[i], b: ring[(i + 1) % ring.length], step: 1, cls: 'construction' });
            }
          });
          solid.edges.forEach(([a, b], idx) => {
            const avgZ = ((V[a].z || 0) + (V[b].z || 0)) / 2;
            segments.push({ id: '_pe' + idx, a: V[a], b: V[b], step: 1, cls: avgZ < -R * 0.25 ? 'construction' : '' });
          });
          const edges = [[O, { x: O.x + R, y: O.y }], ...solid.edges.map(([a, b]) => [V[a], V[b]])];
          segNames.forEach((nm, i) => {
            const pair = edges[i % edges.length];
            const st = i < 4 ? 1 : 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 8 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              const coord = i === 0 ? { x: O.x + R, y: O.y } : pair[1];
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'R1' : pKey, label: pKey, x: coord.x, y: coord.y, draggable: i === 0, step: st, dx: 10, dy: -8 });
            }
          });
          const pool = [O, ...V];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const q = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: q.x, y: q.y, step: 2, dx: 8, dy: -8 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const fc = solid.faces[idx % solid.faces.length];
            rawPolys.push({ id: 'tri:' + pn, pts: fc.map(k => V[k]), step: 2, areaGroup: idx % 2 === 0 ? 'A' : 'C' });
          });
          return {
            is3D: true,
            metrics: `Osmistěn (8△) 3D v kouli (XIII.14): průměr d=${d.toFixed(2)} ⇒ hrana a = d/√2 = ${edge.toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Osmistěn (8△)' }, { group: 'B', label: 'Sousední stěny' }, { group: 'C', label: 'Zadní stěny / koule' }],
            points, circles: [{ id: 'circle:O,R|Koule', cx: O.x, cy: O.y, r: R, step: 1 }], segments, angles: [], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XIII.15': {
        defaults: { R1: { x: 425, y: 215 } },
        build(f, cam) {
          const O = { x: 280, y: 220 };
          const R = Math.max(70, Math.min(165, Math.hypot(f.R1.x - O.x, f.R1.y - O.y)));
          const d = 2 * R / 40, edge = d * 1/Math.sqrt(3);
          const solid = platonic3D('cube', R);
          const V = solid.verts.map(v => project3D(v, cam, O.x, O.y));
          const eq = ring3D({ x: 0, y: 0, z: 0 }, R, 'xz', 28).map(v => project3D(v, cam, O.x, O.y));
          const mer = ring3D({ x: 0, y: 0, z: 0 }, R, 'yz', 28).map(v => project3D(v, cam, O.x, O.y));
          const segNames = ["AB", "AC", "C", "CB", "CD", "DB", "E", "EF", "EG", "EK", "F", "FG", "FK", "FL", "FN", "G", "GH", "GM", "H", "HE", "HN", "KG", "KL", "LM", "MN", "NK"];
          const polyNames = ["ADB", "EFGH", "KEG"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          solid.faces.forEach((fc, idx) => {
            rawPolys.push({ id: 'pPl_' + idx, pts: fc.map(k => V[k]), step: idx < Math.ceil(solid.faces.length / 2) ? 1 : 2, areaGroup: idx % 3 === 0 ? 'A' : (idx % 3 === 1 ? 'B' : 'C') });
          });
          [eq, mer].forEach((ring, ri) => {
            for (let i = 0; i < ring.length; i++) {
              segments.push({ id: '_sp' + ri + '_' + i, a: ring[i], b: ring[(i + 1) % ring.length], step: 1, cls: 'construction' });
            }
          });
          solid.edges.forEach(([a, b], idx) => {
            const avgZ = ((V[a].z || 0) + (V[b].z || 0)) / 2;
            segments.push({ id: '_pe' + idx, a: V[a], b: V[b], step: 1, cls: avgZ < -R * 0.25 ? 'construction' : '' });
          });
          const edges = [[O, { x: O.x + R, y: O.y }], ...solid.edges.map(([a, b]) => [V[a], V[b]])];
          segNames.forEach((nm, i) => {
            const pair = edges[i % edges.length];
            const st = i < 4 ? 1 : 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 8 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              const coord = i === 0 ? { x: O.x + R, y: O.y } : pair[1];
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'R1' : pKey, label: pKey, x: coord.x, y: coord.y, draggable: i === 0, step: st, dx: 10, dy: -8 });
            }
          });
          const pool = [O, ...V];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const q = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: q.x, y: q.y, step: 2, dx: 8, dy: -8 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const fc = solid.faces[idx % solid.faces.length];
            rawPolys.push({ id: 'tri:' + pn, pts: fc.map(k => V[k]), step: 2, areaGroup: idx % 2 === 0 ? 'A' : 'C' });
          });
          return {
            is3D: true,
            metrics: `Krychle (6□) 3D v kouli (XIII.15): průměr d=${d.toFixed(2)} ⇒ hrana a = d/√3 = ${edge.toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Krychle (6□)' }, { group: 'B', label: 'Sousední stěny' }, { group: 'C', label: 'Zadní stěny / koule' }],
            points, circles: [{ id: 'circle:O,R|Koule', cx: O.x, cy: O.y, r: R, step: 1 }], segments, angles: [], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XIII.16': {
        defaults: { R1: { x: 425, y: 215 } },
        build(f, cam) {
          const O = { x: 280, y: 220 };
          const R = Math.max(70, Math.min(165, Math.hypot(f.R1.x - O.x, f.R1.y - O.y)));
          const d = 2 * R / 40, edge = d * 0.525731;
          const solid = platonic3D('icosa', R);
          const V = solid.verts.map(v => project3D(v, cam, O.x, O.y));
          const eq = ring3D({ x: 0, y: 0, z: 0 }, R, 'xz', 28).map(v => project3D(v, cam, O.x, O.y));
          const mer = ring3D({ x: 0, y: 0, z: 0 }, R, 'yz', 28).map(v => project3D(v, cam, O.x, O.y));
          const segNames = ["AB", "AC", "C", "CB", "CD", "DB", "EF", "EP", "EQ", "EV", "EZ", "FG", "FR", "GH", "GS", "HK", "HT", "KE", "KU", "L", "LM", "LR", "LY", "M", "MN", "MS", "MV", "N", "NO", "NT", "O", "OP", "OU", "P", "PL", "PQ", "QL", "QR", "QW", "QX", "QY", "QZ", "RM", "RS", "SN", "ST", "TO", "TU", "UP", "UQ", "UZ", "VK", "VW", "VY", "VZ", "WA", "WU", "WZ", "XM", "XU", "XW", "XZ", "YM", "YX", "YZ", "ZA"];
          const polyNames = ["ADB", "EFGHK", "EVX", "EVY", "LMNOP", "LMX", "LMY", "LRM", "LVY", "MSN", "NTO", "OUP", "QEP", "QLP", "QLR", "QPU", "QRSTU", "QUZ", "QWZ", "QXZ", "RMS", "SNT", "TOU", "UWZ", "UXZ", "VEZ", "XEZ", "YEZ", "ZVE"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          solid.faces.forEach((fc, idx) => {
            rawPolys.push({ id: 'pPl_' + idx, pts: fc.map(k => V[k]), step: idx < Math.ceil(solid.faces.length / 2) ? 1 : 2, areaGroup: idx % 3 === 0 ? 'A' : (idx % 3 === 1 ? 'B' : 'C') });
          });
          [eq, mer].forEach((ring, ri) => {
            for (let i = 0; i < ring.length; i++) {
              segments.push({ id: '_sp' + ri + '_' + i, a: ring[i], b: ring[(i + 1) % ring.length], step: 1, cls: 'construction' });
            }
          });
          solid.edges.forEach(([a, b], idx) => {
            const avgZ = ((V[a].z || 0) + (V[b].z || 0)) / 2;
            segments.push({ id: '_pe' + idx, a: V[a], b: V[b], step: 1, cls: avgZ < -R * 0.25 ? 'construction' : '' });
          });
          const edges = [[O, { x: O.x + R, y: O.y }], ...solid.edges.map(([a, b]) => [V[a], V[b]])];
          segNames.forEach((nm, i) => {
            const pair = edges[i % edges.length];
            const st = i < 4 ? 1 : 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 8 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              const coord = i === 0 ? { x: O.x + R, y: O.y } : pair[1];
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'R1' : pKey, label: pKey, x: coord.x, y: coord.y, draggable: i === 0, step: st, dx: 10, dy: -8 });
            }
          });
          const pool = [O, ...V];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const q = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: q.x, y: q.y, step: 2, dx: 8, dy: -8 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const fc = solid.faces[idx % solid.faces.length];
            rawPolys.push({ id: 'tri:' + pn, pts: fc.map(k => V[k]), step: 2, areaGroup: idx % 2 === 0 ? 'A' : 'C' });
          });
          return {
            is3D: true,
            metrics: `Dvacetistěn (20△) 3D v kouli (XIII.16): průměr d=${d.toFixed(2)} ⇒ hrana a = ≈0.5257·d = ${edge.toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Dvacetistěn (20△)' }, { group: 'B', label: 'Sousední stěny' }, { group: 'C', label: 'Zadní stěny / koule' }],
            points, circles: [{ id: 'circle:O,R|Koule', cx: O.x, cy: O.y, r: R, step: 1 }], segments, angles: [], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XIII.17': {
        defaults: { R1: { x: 425, y: 215 } },
        build(f, cam) {
          const O = { x: 280, y: 220 };
          const R = Math.max(70, Math.min(165, Math.hypot(f.R1.x - O.x, f.R1.y - O.y)));
          const d = 2 * R / 40, edge = d * 0.356822;
          const solid = platonic3D('dodeca', R);
          const V = solid.verts.map(v => project3D(v, cam, O.x, O.y));
          const eq = ring3D({ x: 0, y: 0, z: 0 }, R, 'xz', 28).map(v => project3D(v, cam, O.x, O.y));
          const mer = ring3D({ x: 0, y: 0, z: 0 }, R, 'yz', 28).map(v => project3D(v, cam, O.x, O.y));
          const segNames = ["AB", "BC", "BD", "BF", "BV", "BW", "BX", "CD", "CV", "DA", "EB", "EF", "FC", "G", "GK", "H", "HL", "HP", "HQ", "HW", "K", "L", "M", "MH", "N", "NB", "NO", "NP", "NR", "NS", "O", "PO", "PS", "PX", "PY", "PZ", "RB", "RP", "RS", "RU", "SB", "SO", "SV", "TH", "TQ", "TW", "TX", "UB", "UZ", "VU", "WC", "XH", "XU", "XZ", "YH", "YU", "YZ"];
          const polyNames = ["ABCD", "BUV", "BUVCW", "BUVCX", "BWC", "BXC", "CBEF", "HTW", "HTX", "UBWCV", "UBXCV", "UVC", "VSB", "XHW", "XPH", "YHX", "YPH"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          solid.faces.forEach((fc, idx) => {
            rawPolys.push({ id: 'pPl_' + idx, pts: fc.map(k => V[k]), step: idx < Math.ceil(solid.faces.length / 2) ? 1 : 2, areaGroup: idx % 3 === 0 ? 'A' : (idx % 3 === 1 ? 'B' : 'C') });
          });
          [eq, mer].forEach((ring, ri) => {
            for (let i = 0; i < ring.length; i++) {
              segments.push({ id: '_sp' + ri + '_' + i, a: ring[i], b: ring[(i + 1) % ring.length], step: 1, cls: 'construction' });
            }
          });
          solid.edges.forEach(([a, b], idx) => {
            const avgZ = ((V[a].z || 0) + (V[b].z || 0)) / 2;
            segments.push({ id: '_pe' + idx, a: V[a], b: V[b], step: 1, cls: avgZ < -R * 0.25 ? 'construction' : '' });
          });
          const edges = [[O, { x: O.x + R, y: O.y }], ...solid.edges.map(([a, b]) => [V[a], V[b]])];
          segNames.forEach((nm, i) => {
            const pair = edges[i % edges.length];
            const st = i < 4 ? 1 : 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 8 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              const coord = i === 0 ? { x: O.x + R, y: O.y } : pair[1];
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'R1' : pKey, label: pKey, x: coord.x, y: coord.y, draggable: i === 0, step: st, dx: 10, dy: -8 });
            }
          });
          const pool = [O, ...V];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const q = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: q.x, y: q.y, step: 2, dx: 8, dy: -8 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const fc = solid.faces[idx % solid.faces.length];
            rawPolys.push({ id: 'tri:' + pn, pts: fc.map(k => V[k]), step: 2, areaGroup: idx % 2 === 0 ? 'A' : 'C' });
          });
          return {
            is3D: true,
            metrics: `Dvanáctistěn (12⬠) 3D v kouli (XIII.17): průměr d=${d.toFixed(2)} ⇒ hrana a = ≈0.3568·d = ${edge.toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Dvanáctistěn (12⬠)' }, { group: 'B', label: 'Sousední stěny' }, { group: 'C', label: 'Zadní stěny / koule' }],
            points, circles: [{ id: 'circle:O,R|Koule', cx: O.x, cy: O.y, r: R, step: 1 }], segments, angles: [], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XIII.18': {
        defaults: { B2: { x: 470, y: 315 } },
        build(f) {
          const A = { x: 90, y: 315 };
          const B = { x: Math.max(250, Math.min(490, f.B2.x)), y: 315 };
          const O = { x: (A.x + B.x) / 2, y: 315 };
          const R = (B.x - A.x) / 2;
          const d = 2 * R / 40;
          const a4 = d * Math.sqrt(2 / 3), a8 = d * Math.SQRT1_2, a6 = d / Math.sqrt(3), a20 = d * 0.525731, a12 = d * 0.356822;
          const ptOnSemi = (frac) => {
            const x = A.x + frac * (B.x - A.x);
            const dx = x - O.x;
            return { x, y: O.y - Math.sqrt(Math.max(0, R * R - dx * dx)) };
          };
          const P_oct = ptOnSemi(0.5);
          const P_tet = ptOnSemi(2 / 3);
          const P_cub = ptOnSemi(1 / 3);
          const P_ico = ptOnSemi(0.276);
          const P_dod = ptOnSemi(0.127);
          const segNames = ["A", "AB", "AC", "AD", "AF", "AG", "AK", "AL", "C", "CB", "CE", "D", "DB", "DC", "DF", "EB", "FB", "FC", "FE", "GC", "H", "HC", "HK", "KC", "KL", "LB", "LM", "MB", "NB"];
          const polyNames = ["ABC", "ABCDE", "ABF", "AEB", "AFB", "AFD", "FAB", "FBC", "FDB", "GAC", "HKC"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N"];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          polygons.push(
            { id: 'pTet', pts: [A, B, P_tet], step: 1, areaGroup: 'A' },
            { id: 'pOct', pts: [A, B, P_oct], step: 2, areaGroup: 'B' },
            { id: 'pCub', pts: [A, B, P_cub], step: 2, areaGroup: 'C' }
          );
          const edges = [[A, B], [A, P_tet], [A, P_oct], [A, P_cub], [A, P_ico], [A, P_dod], [B, P_tet], [B, P_oct], [B, P_cub], [O, P_oct]];
          segNames.forEach((nm, i) => {
            const pair = edges[i % edges.length];
            const st = i < 3 ? 1 : 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 6 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'B2' : pKey, label: pKey, ...pair[1], draggable: i === 0, step: st, dx: 8, dy: -10 });
            }
          });
          const pool = [A, B, O, P_tet, P_oct, P_cub, P_ico, P_dod];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, ...pool[idx % pool.length], step: 2, dx: 8, dy: 14 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [A, B, P_tet] : [A, B, P_oct], step: 2, areaGroup: idx % 2 === 0 ? 'A' : 'B' }));
          return {
            metrics: `5 Platónských hran (d=${d.toFixed(2)}): a₄=${a4.toFixed(2)} > a₈=${a8.toFixed(2)} > a₆=${a6.toFixed(2)} > a₂₀=${a20.toFixed(2)} > a₁₂=${a12.toFixed(2)} (jen 5 těles!)`,
            areaLegend: [{ group: 'A', label: 'Čtyřstěn a₄' }, { group: 'B', label: 'Osmistěn a₈' }, { group: 'C', label: 'Krychle a₆, 20-stěn, 12-stěn' }],
            points, circles: [{ id: 'circle:O,R|Polokruh', cx: O.x, cy: O.y, r: R, step: 1 }], segments, angles: [], polygons
          };
        }
      }
