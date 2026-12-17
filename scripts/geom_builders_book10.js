      'X.1': {
        defaults: { A2: { x: 455, y: 85 }, C2: { x: 135, y: 145 } },
        build(f) {
          const x0 = 65;
          const big = Math.max(120, Math.min(410, f.A2.x - x0));
          const eps = Math.max(16, Math.min(big * 0.45, f.C2.x - x0));
          let rem = big, steps = 0;
          const rems = [big];
          while (rem >= eps && steps < 6) { rem *= 0.45; steps++; rems.push(rem); }
          const segNames = ["AB", "AH", "AK", "BH", "C", "DE", "DF", "FG", "GD", "GE", "HK"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const points = [];
          const segments = [];
          const polygons = [];
          const seenPt = new Set();
          segNames.forEach((nm, i) => {
            const y = 75 + i * Math.min(34, 310 / Math.max(1, segNames.length));
            const w = i === 0 ? big : (i === 1 ? eps : Math.max(18, rems[Math.min(i - 1, rems.length - 1)] || big * Math.pow(0.55, i)));
            const st = i < 2 ? 1 : 2;
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 7, 'p' + nm, st, i === 0 ? 'A' : (i === 1 ? 'C' : 'B')));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'C2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 75 + (idx % 6) * 45, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(x0, 340 + idx * 24, Math.max(60, eps * 2), 9, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Princip vyčerpání (X.1): AB=${Math.round(big)}, C=${Math.round(eps)} ⇒ po ${steps} půleních zbytek ${rem.toFixed(1)} < ${Math.round(eps)}!`,
            areaLegend: [{ group: 'A', label: 'Větší veličina AB' }, { group: 'C', label: 'Menší veličina C' }, { group: 'B', label: 'Postupné zbytky (< ½)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.2': {
        defaults: { A2: { x: 425, y: 90 }, B2: { x: 265, y: 150 } },
        build(f) {
          const x0 = 65;
          const a = Math.max(60, Math.min(410, f.A2.x - x0));
          const b = Math.max(35, Math.min(a - 10, f.B2.x - x0));
          const rems = [a, b];
          let u = a, v = b;
          for (let k = 0; k < 6 && v > 3; k++) { const r = u % v; rems.push(Math.max(8, r)); u = v; v = r; }
          const segNames = ["AB", "AG", "BG", "CD", "CF", "E", "FD"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const points = [], segments = [], polygons = [], seenPt = new Set();
          segNames.forEach((nm, i) => {
            const y = 78 + i * Math.min(34, 310 / Math.max(1, segNames.length));
            const w = rems[Math.min(i, rems.length - 1)] || Math.max(20, b * Math.pow(0.65, i));
            const st = i < 2 ? 1 : 2;
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 7, 'p' + nm, st, i === 0 ? 'A' : (i === 1 ? 'B' : 'C')));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 78 + (idx % 6) * 44, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(x0, 345 + idx * 22, Math.max(50, rems[2] || 40), 8, 'tri:' + pn, 2, 'C')));
          const ratio = (a / b).toFixed(3);
          return {
            metrics: `Antanairesis (X.2): a=${Math.round(a)}, b=${Math.round(b)} (a/b ≈ ${ratio}) ⇒ zbytky ${rems.slice(2, 5).map(Math.round).join(', ')}`,
            areaLegend: [{ group: 'A', label: 'Větší veličina' }, { group: 'B', label: 'Menší veličina' }, { group: 'C', label: 'Postupné zbytky (NSM)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.3': {
        defaults: { A2: { x: 425, y: 90 }, B2: { x: 265, y: 150 } },
        build(f) {
          const x0 = 65;
          const a = Math.max(60, Math.min(410, f.A2.x - x0));
          const b = Math.max(35, Math.min(a - 10, f.B2.x - x0));
          const rems = [a, b];
          let u = a, v = b;
          for (let k = 0; k < 6 && v > 3; k++) { const r = u % v; rems.push(Math.max(8, r)); u = v; v = r; }
          const segNames = ["AB", "AF", "CD", "EC", "ED", "FB", "G"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const points = [], segments = [], polygons = [], seenPt = new Set();
          segNames.forEach((nm, i) => {
            const y = 78 + i * Math.min(34, 310 / Math.max(1, segNames.length));
            const w = rems[Math.min(i, rems.length - 1)] || Math.max(20, b * Math.pow(0.65, i));
            const st = i < 2 ? 1 : 2;
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 7, 'p' + nm, st, i === 0 ? 'A' : (i === 1 ? 'B' : 'C')));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 78 + (idx % 6) * 44, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(x0, 345 + idx * 22, Math.max(50, rems[2] || 40), 8, 'tri:' + pn, 2, 'C')));
          const ratio = (a / b).toFixed(3);
          return {
            metrics: `Antanairesis (X.3): a=${Math.round(a)}, b=${Math.round(b)} (a/b ≈ ${ratio}) ⇒ zbytky ${rems.slice(2, 5).map(Math.round).join(', ')}`,
            areaLegend: [{ group: 'A', label: 'Větší veličina' }, { group: 'B', label: 'Menší veličina' }, { group: 'C', label: 'Postupné zbytky (NSM)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.4': {
        defaults: { A2: { x: 425, y: 90 }, B2: { x: 265, y: 150 } },
        build(f) {
          const x0 = 65;
          const a = Math.max(60, Math.min(410, f.A2.x - x0));
          const b = Math.max(35, Math.min(a - 10, f.B2.x - x0));
          const rems = [a, b];
          let u = a, v = b;
          for (let k = 0; k < 6 && v > 3; k++) { const r = u % v; rems.push(Math.max(8, r)); u = v; v = r; }
          const segNames = ["A", "B", "C", "D", "E", "F"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const points = [], segments = [], polygons = [], seenPt = new Set();
          segNames.forEach((nm, i) => {
            const y = 78 + i * Math.min(34, 310 / Math.max(1, segNames.length));
            const w = rems[Math.min(i, rems.length - 1)] || Math.max(20, b * Math.pow(0.65, i));
            const st = i < 2 ? 1 : 2;
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 7, 'p' + nm, st, i === 0 ? 'A' : (i === 1 ? 'B' : 'C')));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 78 + (idx % 6) * 44, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(x0, 345 + idx * 22, Math.max(50, rems[2] || 40), 8, 'tri:' + pn, 2, 'C')));
          const ratio = (a / b).toFixed(3);
          return {
            metrics: `Antanairesis (X.4): a=${Math.round(a)}, b=${Math.round(b)} (a/b ≈ ${ratio}) ⇒ zbytky ${rems.slice(2, 5).map(Math.round).join(', ')}`,
            areaLegend: [{ group: 'A', label: 'Větší veličina' }, { group: 'B', label: 'Menší veličina' }, { group: 'C', label: 'Postupné zbytky (NSM)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.5': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["A", "B", "C", "D", "E"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Souměřitelnost (X.5): a=${a.toFixed(1)}, b=${b.toFixed(1)} | a/b = ${(a/b).toFixed(3)}, a²/b² = ${(a*a/(b*b)).toFixed(3)}`,
            areaLegend: [{ group: 'A', label: 'Veličiny / úsečky A, B' }, { group: 'B', label: 'Poměry čtverců / čísel' }, { group: 'C', label: 'Společná míra / nesouměřitelnost' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.6': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["A", "B", "C", "D", "E", "F"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Souměřitelnost (X.6): a=${a.toFixed(1)}, b=${b.toFixed(1)} | a/b = ${(a/b).toFixed(3)}, a²/b² = ${(a*a/(b*b)).toFixed(3)}`,
            areaLegend: [{ group: 'A', label: 'Veličiny / úsečky A, B' }, { group: 'B', label: 'Poměry čtverců / čísel' }, { group: 'C', label: 'Společná míra / nesouměřitelnost' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.7': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["A", "B"];
          const polyNames = [];
          const ptNames = ["A", "B"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Souměřitelnost (X.7): a=${a.toFixed(1)}, b=${b.toFixed(1)} | a/b = ${(a/b).toFixed(3)}, a²/b² = ${(a*a/(b*b)).toFixed(3)}`,
            areaLegend: [{ group: 'A', label: 'Veličiny / úsečky A, B' }, { group: 'B', label: 'Poměry čtverců / čísel' }, { group: 'C', label: 'Společná míra / nesouměřitelnost' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.8': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["A", "B"];
          const polyNames = [];
          const ptNames = ["A", "B"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Souměřitelnost (X.8): a=${a.toFixed(1)}, b=${b.toFixed(1)} | a/b = ${(a/b).toFixed(3)}, a²/b² = ${(a*a/(b*b)).toFixed(3)}`,
            areaLegend: [{ group: 'A', label: 'Veličiny / úsečky A, B' }, { group: 'B', label: 'Poměry čtverců / čísel' }, { group: 'C', label: 'Společná míra / nesouměřitelnost' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.9': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["A", "B", "C", "D"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Souměřitelnost (X.9): a=${a.toFixed(1)}, b=${b.toFixed(1)} | a/b = ${(a/b).toFixed(3)}, a²/b² = ${(a*a/(b*b)).toFixed(3)}`,
            areaLegend: [{ group: 'A', label: 'Veličiny / úsečky A, B' }, { group: 'B', label: 'Poměry čtverců / čísel' }, { group: 'C', label: 'Společná míra / nesouměřitelnost' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.10': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["A", "B", "C", "D", "E"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Souměřitelnost (X.10): a=${a.toFixed(1)}, b=${b.toFixed(1)} | a/b = ${(a/b).toFixed(3)}, a²/b² = ${(a*a/(b*b)).toFixed(3)}`,
            areaLegend: [{ group: 'A', label: 'Veličiny / úsečky A, B' }, { group: 'B', label: 'Poměry čtverců / čísel' }, { group: 'C', label: 'Společná míra / nesouměřitelnost' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.11': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["A", "B", "C", "D"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Souměřitelnost (X.11): a=${a.toFixed(1)}, b=${b.toFixed(1)} | a/b = ${(a/b).toFixed(3)}, a²/b² = ${(a*a/(b*b)).toFixed(3)}`,
            areaLegend: [{ group: 'A', label: 'Veličiny / úsečky A, B' }, { group: 'B', label: 'Poměry čtverců / čísel' }, { group: 'C', label: 'Společná míra / nesouměřitelnost' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.12': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Souměřitelnost (X.12): a=${a.toFixed(1)}, b=${b.toFixed(1)} | a/b = ${(a/b).toFixed(3)}, a²/b² = ${(a*a/(b*b)).toFixed(3)}`,
            areaLegend: [{ group: 'A', label: 'Veličiny / úsečky A, B' }, { group: 'B', label: 'Poměry čtverců / čísel' }, { group: 'C', label: 'Společná míra / nesouměřitelnost' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.13': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["A", "AB", "AD", "B", "C", "DB"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Souměřitelnost (X.13): a=${a.toFixed(1)}, b=${b.toFixed(1)} | a/b = ${(a/b).toFixed(3)}, a²/b² = ${(a*a/(b*b)).toFixed(3)}`,
            areaLegend: [{ group: 'A', label: 'Veličiny / úsečky A, B' }, { group: 'B', label: 'Poměry čtverců / čísel' }, { group: 'C', label: 'Společná míra / nesouměřitelnost' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.14': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["A", "B", "C", "D", "E", "F"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Souměřitelnost (X.14): a=${a.toFixed(1)}, b=${b.toFixed(1)} | a/b = ${(a/b).toFixed(3)}, a²/b² = ${(a*a/(b*b)).toFixed(3)}`,
            areaLegend: [{ group: 'A', label: 'Veličiny / úsečky A, B' }, { group: 'B', label: 'Poměry čtverců / čísel' }, { group: 'C', label: 'Společná míra / nesouměřitelnost' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.15': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "BC", "D"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Souměřitelnost (X.15): a=${a.toFixed(1)}, b=${b.toFixed(1)} | a/b = ${(a/b).toFixed(3)}, a²/b² = ${(a*a/(b*b)).toFixed(3)}`,
            areaLegend: [{ group: 'A', label: 'Veličiny / úsečky A, B' }, { group: 'B', label: 'Poměry čtverců / čísel' }, { group: 'C', label: 'Společná míra / nesouměřitelnost' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.16': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "AD", "BC", "D", "DB", "DC"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Souměřitelnost (X.16): a=${a.toFixed(1)}, b=${b.toFixed(1)} | a/b = ${(a/b).toFixed(3)}, a²/b² = ${(a*a/(b*b)).toFixed(3)}`,
            areaLegend: [{ group: 'A', label: 'Veličiny / úsečky A, B' }, { group: 'B', label: 'Poměry čtverců / čísel' }, { group: 'C', label: 'Společná míra / nesouměřitelnost' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.17': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["A", "BC", "BD", "BF", "D", "DC", "DE", "DF", "E", "EC", "EF"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Přikládání obdélníků (X.17): a=${a.toFixed(1)}, b=${b.toFixed(1)} ⇒ √(a²−b²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Hlavní úsečka a' }, { group: 'B', label: 'Přiložený obdélník b²/4' }, { group: 'C', label: 'Diskriminant √(a² − b²)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.18': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["A", "BC", "BD", "BF", "DC", "FD"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "F"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Přikládání obdélníků (X.18): a=${a.toFixed(1)}, b=${b.toFixed(1)} ⇒ √(a²−b²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Hlavní úsečka a' }, { group: 'B', label: 'Přiložený obdélník b²/4' }, { group: 'C', label: 'Diskriminant √(a² − b²)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.19': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "AD", "BC", "BD"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Přikládání obdélníků (X.19): a=${a.toFixed(1)}, b=${b.toFixed(1)} ⇒ √(a²−b²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Hlavní úsečka a' }, { group: 'B', label: 'Přiložený obdélník b²/4' }, { group: 'C', label: 'Diskriminant √(a² − b²)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.20': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "AD", "BC", "DB"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Přikládání obdélníků (X.20): a=${a.toFixed(1)}, b=${b.toFixed(1)} ⇒ √(a²−b²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Hlavní úsečka a' }, { group: 'B', label: 'Přiložený obdélník b²/4' }, { group: 'C', label: 'Diskriminant √(a² − b²)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.21': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "AD", "BC", "BD", "DE", "DF", "EG", "FE", "GD"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Střední úsečka (X.21): a=${a.toFixed(1)}, b=${b.toFixed(1)} ⇒ střední √(a·b) = ${Math.sqrt(a*b).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Racionální úsečky (ve čtverci)' }, { group: 'B', label: 'Střední (mediální) úsečka ∜k' }, { group: 'C', label: 'Střední plocha' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.22': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["BD", "CB", "CD", "EF", "EG", "GF"];
          const polyNames = [];
          const ptNames = ["B", "C", "D", "E", "F", "G"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Střední úsečka (X.22): a=${a.toFixed(1)}, b=${b.toFixed(1)} ⇒ střední √(a·b) = ${Math.sqrt(a*b).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Racionální úsečky (ve čtverci)' }, { group: 'B', label: 'Střední (mediální) úsečka ∜k' }, { group: 'C', label: 'Střední plocha' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.23': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["A", "B", "CD", "CE", "CF", "DF", "ED"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Střední úsečka (X.23): a=${a.toFixed(1)}, b=${b.toFixed(1)} ⇒ střední √(a·b) = ${Math.sqrt(a*b).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Racionální úsečky (ve čtverci)' }, { group: 'B', label: 'Střední (mediální) úsečka ∜k' }, { group: 'C', label: 'Střední plocha' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.24': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "AD", "BC", "BD"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Střední úsečka (X.24): a=${a.toFixed(1)}, b=${b.toFixed(1)} ⇒ střední √(a·b) = ${Math.sqrt(a*b).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Racionální úsečky (ve čtverci)' }, { group: 'B', label: 'Střední (mediální) úsečka ∜k' }, { group: 'C', label: 'Střední plocha' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.25': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "AD", "BC", "BE", "FG", "FH", "GH", "HK", "HM", "KL", "KN", "MK", "NL"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N", "O"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Střední úsečka (X.25): a=${a.toFixed(1)}, b=${b.toFixed(1)} ⇒ střední √(a·b) = ${Math.sqrt(a*b).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Racionální úsečky (ve čtverci)' }, { group: 'B', label: 'Střední (mediální) úsečka ∜k' }, { group: 'C', label: 'Střední plocha' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.26': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "DB", "EF", "EG", "EH", "FG", "FH", "GH", "KH"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Střední úsečka (X.26): a=${a.toFixed(1)}, b=${b.toFixed(1)} ⇒ střední √(a·b) = ${Math.sqrt(a*b).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Racionální úsečky (ve čtverci)' }, { group: 'B', label: 'Střední (mediální) úsečka ∜k' }, { group: 'C', label: 'Střední plocha' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.27': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["A", "B", "C", "D"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Střední úsečka (X.27): a=${a.toFixed(1)}, b=${b.toFixed(1)} ⇒ střední √(a·b) = ${Math.sqrt(a*b).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Racionální úsečky (ve čtverci)' }, { group: 'B', label: 'Střední (mediální) úsečka ∜k' }, { group: 'C', label: 'Střední plocha' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.28': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["A", "AB", "AC", "B", "BC", "BD", "BE", "C", "CD", "CE", "D", "DE", "E", "GA"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Střední úsečka (X.28): a=${a.toFixed(1)}, b=${b.toFixed(1)} ⇒ střední √(a·b) = ${Math.sqrt(a*b).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Racionální úsečky (ve čtverci)' }, { group: 'B', label: 'Střední (mediální) úsečka ∜k' }, { group: 'C', label: 'Střední plocha' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.29': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AF", "CD", "CE", "DE", "FB"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Střední úsečka (X.29): a=${a.toFixed(1)}, b=${b.toFixed(1)} ⇒ střední √(a·b) = ${Math.sqrt(a*b).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Racionální úsečky (ve čtverci)' }, { group: 'B', label: 'Střední (mediální) úsečka ∜k' }, { group: 'C', label: 'Střední plocha' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.30': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AF", "CD", "CE", "ED", "FB"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Střední úsečka (X.30): a=${a.toFixed(1)}, b=${b.toFixed(1)} ⇒ střední √(a·b) = ${Math.sqrt(a*b).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Racionální úsečky (ve čtverci)' }, { group: 'B', label: 'Střední (mediální) úsečka ∜k' }, { group: 'C', label: 'Střední plocha' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.31': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["A", "B", "C", "D"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Střední úsečka (X.31): a=${a.toFixed(1)}, b=${b.toFixed(1)} ⇒ střední √(a·b) = ${Math.sqrt(a*b).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Racionální úsečky (ve čtverci)' }, { group: 'B', label: 'Střední (mediální) úsečka ∜k' }, { group: 'C', label: 'Střední plocha' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.32': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["A", "AD", "B", "BA", "BD", "C", "CA", "CB", "CD", "D", "E"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Střední úsečka (X.32): a=${a.toFixed(1)}, b=${b.toFixed(1)} ⇒ střední √(a·b) = ${Math.sqrt(a*b).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Racionální úsečky (ve čtverci)' }, { group: 'B', label: 'Střední (mediální) úsečka ∜k' }, { group: 'C', label: 'Střední plocha' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.33': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AE", "AF", "BC", "BD", "D", "DC", "EB", "EF", "FB"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Střední úsečka (X.33): a=${a.toFixed(1)}, b=${b.toFixed(1)} ⇒ střední √(a·b) = ${Math.sqrt(a*b).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Racionální úsečky (ve čtverci)' }, { group: 'B', label: 'Střední (mediální) úsečka ∜k' }, { group: 'C', label: 'Střední plocha' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.34': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AD", "AF", "BC", "BE", "DB", "E", "F", "FB", "FD"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Střední úsečka (X.34): a=${a.toFixed(1)}, b=${b.toFixed(1)} ⇒ střední √(a·b) = ${Math.sqrt(a*b).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Racionální úsečky (ve čtverci)' }, { group: 'B', label: 'Střední (mediální) úsečka ∜k' }, { group: 'C', label: 'Střední plocha' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.35': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AD", "AF", "BC", "BE", "DB", "DF", "FB"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Střední úsečka (X.35): a=${a.toFixed(1)}, b=${b.toFixed(1)} ⇒ střední √(a·b) = ${Math.sqrt(a*b).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Racionální úsečky (ve čtverci)' }, { group: 'B', label: 'Střední (mediální) úsečka ∜k' }, { group: 'C', label: 'Střední plocha' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.36': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "BC"];
          const polyNames = [];
          const ptNames = ["A", "B", "C"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Dvojčlenka (X.36): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x+y = ${(a+b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Větší člen x' }, { group: 'B', label: 'Menší člen y' }, { group: 'C', label: 'Dvojčlenka x + y (řády 1–6)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.37': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "BC"];
          const polyNames = [];
          const ptNames = ["A", "B", "C"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Dvojčlenka (X.37): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x+y = ${(a+b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Větší člen x' }, { group: 'B', label: 'Menší člen y' }, { group: 'C', label: 'Dvojčlenka x + y (řády 1–6)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.38': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "BC", "DE", "DF", "DG", "DH", "EH", "HF", "HG"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Dvojčlenka (X.38): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x+y = ${(a+b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Větší člen x' }, { group: 'B', label: 'Menší člen y' }, { group: 'C', label: 'Dvojčlenka x + y (řády 1–6)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.39': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "BC"];
          const polyNames = [];
          const ptNames = ["A", "B", "C"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Dvojčlenka (X.39): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x+y = ${(a+b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Větší člen x' }, { group: 'B', label: 'Menší člen y' }, { group: 'C', label: 'Dvojčlenka x + y (řády 1–6)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.40': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "BC"];
          const polyNames = [];
          const ptNames = ["A", "B", "C"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Dvojčlenka (X.40): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x+y = ${(a+b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Větší člen x' }, { group: 'B', label: 'Menší člen y' }, { group: 'C', label: 'Dvojčlenka x + y (řády 1–6)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.41': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "BC", "C", "D", "DB", "DE", "DF", "DG", "DH", "DK", "GF", "GH", "GK"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Dvojčlenka (X.41): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x+y = ${(a+b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Větší člen x' }, { group: 'B', label: 'Menší člen y' }, { group: 'C', label: 'Dvojčlenka x + y (řády 1–6)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.42': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "AD", "C", "CB", "D", "DB"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Dvojčlenka (X.42): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x+y = ${(a+b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Větší člen x' }, { group: 'B', label: 'Menší člen y' }, { group: 'C', label: 'Dvojčlenka x + y (řády 1–6)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.43': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "AD", "C", "CB", "D", "DB"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Dvojčlenka (X.43): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x+y = ${(a+b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Větší člen x' }, { group: 'B', label: 'Menší člen y' }, { group: 'C', label: 'Dvojčlenka x + y (řády 1–6)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.44': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "AD", "C", "CB", "D", "DB", "EF", "EG", "EH", "EK", "EL", "HK", "MK"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Dvojčlenka (X.44): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x+y = ${(a+b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Větší člen x' }, { group: 'B', label: 'Menší člen y' }, { group: 'C', label: 'Dvojčlenka x + y (řády 1–6)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.45': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "AD", "C", "CB", "D", "DB"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Dvojčlenka (X.45): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x+y = ${(a+b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Větší člen x' }, { group: 'B', label: 'Menší člen y' }, { group: 'C', label: 'Dvojčlenka x + y (řády 1–6)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.46': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "AD", "C", "CB", "D", "DB"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Dvojčlenka (X.46): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x+y = ${(a+b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Větší člen x' }, { group: 'B', label: 'Menší člen y' }, { group: 'C', label: 'Dvojčlenka x + y (řády 1–6)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.47': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "AD", "BD", "C", "CB", "D", "EF", "EG", "EK", "EL", "HE", "HK", "MK"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Dvojčlenka (X.47): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x+y = ${(a+b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Větší člen x' }, { group: 'B', label: 'Menší člen y' }, { group: 'C', label: 'Dvojčlenka x + y (řády 1–6)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.48': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "CB", "D", "EF", "EG", "FG", "H"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Dvojčlenka (X.48): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x+y = ${(a+b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Větší člen x' }, { group: 'B', label: 'Menší člen y' }, { group: 'C', label: 'Dvojčlenka x + y (řády 1–6)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.49': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "CB", "D", "EF", "EG", "FG", "H"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Dvojčlenka (X.49): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x+y = ${(a+b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Větší člen x' }, { group: 'B', label: 'Menší člen y' }, { group: 'C', label: 'Dvojčlenka x + y (řády 1–6)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.50': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "CB", "D", "E", "FG", "FH", "GH", "K"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Dvojčlenka (X.50): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x+y = ${(a+b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Větší člen x' }, { group: 'B', label: 'Menší člen y' }, { group: 'C', label: 'Dvojčlenka x + y (řády 1–6)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.51': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "CB", "D", "EF", "EG", "FG", "H"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Dvojčlenka (X.51): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x+y = ${(a+b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Větší člen x' }, { group: 'B', label: 'Menší člen y' }, { group: 'C', label: 'Dvojčlenka x + y (řády 1–6)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.52': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "CB", "D", "EF", "EG", "FG", "H"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Dvojčlenka (X.52): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x+y = ${(a+b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Větší člen x' }, { group: 'B', label: 'Menší člen y' }, { group: 'C', label: 'Dvojčlenka x + y (řády 1–6)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.53': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "BE", "BG", "CB", "D", "DB", "DG", "E", "FB", "FG", "FH", "GH", "K"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Dvojčlenka (X.53): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x+y = ${(a+b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Větší člen x' }, { group: 'B', label: 'Menší člen y' }, { group: 'C', label: 'Dvojčlenka x + y (řády 1–6)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.54': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "AD", "AE", "AG", "E", "ED", "EF", "EK", "F", "FL", "G", "GE", "GH"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N", "O", "P", "Q", "R", "S"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Dvojčlenka (X.54): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x+y = ${(a+b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Větší člen x' }, { group: 'B', label: 'Menší člen y' }, { group: 'C', label: 'Dvojčlenka x + y (řády 1–6)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.55': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "AD", "AE", "AG", "E", "ED", "EF", "EK", "F", "FL", "G", "GE", "GH"];
          const polyNames = ["ABCD"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N", "O", "P", "Q", "R", "S"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Dvojčlenka (X.55): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x+y = ${(a+b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Větší člen x' }, { group: 'B', label: 'Menší člen y' }, { group: 'C', label: 'Dvojčlenka x + y (řády 1–6)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.56': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "AD", "AE", "E", "ED", "EF", "EK", "EL", "MN", "MO", "MR", "NO"];
          const polyNames = ["ABCD"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "K", "L", "M", "N", "O", "R"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Dvojčlenka (X.56): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x+y = ${(a+b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Větší člen x' }, { group: 'B', label: 'Menší člen y' }, { group: 'C', label: 'Dvojčlenka x + y (řády 1–6)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.57': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "AD", "AE", "AG", "E", "ED", "EF", "EK", "F", "FL", "GE", "GH", "MO"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N", "O", "Q", "R", "S"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Dvojčlenka (X.57): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x+y = ${(a+b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Větší člen x' }, { group: 'B', label: 'Menší člen y' }, { group: 'C', label: 'Dvojčlenka x + y (řády 1–6)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.58': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "AD", "AE", "AG", "AH", "AK", "E", "ED", "GE", "HE", "MN", "MO", "NO"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N", "O", "R"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Dvojčlenka (X.58): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x+y = ${(a+b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Větší člen x' }, { group: 'B', label: 'Menší člen y' }, { group: 'C', label: 'Dvojčlenka x + y (řády 1–6)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.59': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "AD", "AE", "AK", "E", "ED", "EK", "EL", "FE", "MN", "MO", "MR", "NO"];
          const polyNames = ["ABCD"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "K", "L", "M", "N", "O", "R"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Dvojčlenka (X.59): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x+y = ${(a+b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Větší člen x' }, { group: 'B', label: 'Menší člen y' }, { group: 'C', label: 'Dvojčlenka x + y (řády 1–6)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.60': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "BC", "C", "DE", "DG", "DH", "KL", "MF", "MG", "MO", "N", "NF", "NO"];
          const polyNames = ["DEFG"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N", "O"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Dvojčlenka (X.60): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x+y = ${(a+b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Větší člen x' }, { group: 'B', label: 'Menší člen y' }, { group: 'C', label: 'Dvojčlenka x + y (řády 1–6)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.61': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "C", "CB", "DE", "DF", "DG", "DH", "DL", "KL", "MD", "MF", "MG", "ML"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Dvojčlenka (X.61): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x+y = ${(a+b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Větší člen x' }, { group: 'B', label: 'Menší člen y' }, { group: 'C', label: 'Dvojčlenka x + y (řády 1–6)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.62': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "C", "CB", "DE", "DF", "DG", "DK", "DL", "KM", "MD", "MF", "MG", "ML"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "K", "L", "M", "N"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Dvojčlenka (X.62): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x+y = ${(a+b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Větší člen x' }, { group: 'B', label: 'Menší člen y' }, { group: 'C', label: 'Dvojčlenka x + y (řády 1–6)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.63': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "C", "CB", "DE", "DF", "DG", "DK", "DL", "DM", "KM", "MF", "MG", "ML"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Dvojčlenka (X.63): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x+y = ${(a+b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Větší člen x' }, { group: 'B', label: 'Menší člen y' }, { group: 'C', label: 'Dvojčlenka x + y (řády 1–6)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.64': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "C", "CB", "DE", "DF", "DG", "DK", "DL", "DM", "KM", "MF", "MG", "MN"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "K", "L", "M", "N"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Dvojčlenka (X.64): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x+y = ${(a+b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Větší člen x' }, { group: 'B', label: 'Menší člen y' }, { group: 'C', label: 'Dvojčlenka x + y (řády 1–6)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.65': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "C", "CB", "DE", "DF", "DG", "DK", "DL", "DM", "KM", "MF", "MG", "MN"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "K", "L", "M", "N"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Dvojčlenka (X.65): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x+y = ${(a+b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Větší člen x' }, { group: 'B', label: 'Menší člen y' }, { group: 'C', label: 'Dvojčlenka x + y (řády 1–6)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.66': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AE", "CD", "CF", "E", "EB", "FD"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Dvojčlenka (X.66): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x+y = ${(a+b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Větší člen x' }, { group: 'B', label: 'Menší člen y' }, { group: 'C', label: 'Dvojčlenka x + y (řády 1–6)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.67': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AE", "CD", "CF", "E", "EB", "FD"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Dvojčlenka (X.67): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x+y = ${(a+b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Větší člen x' }, { group: 'B', label: 'Menší člen y' }, { group: 'C', label: 'Dvojčlenka x + y (řády 1–6)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.68': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AE", "CD", "CF", "E", "EB", "FD"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Dvojčlenka (X.68): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x+y = ${(a+b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Větší člen x' }, { group: 'B', label: 'Menší člen y' }, { group: 'C', label: 'Dvojčlenka x + y (řády 1–6)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.69': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AE", "CD", "CF", "E", "EB", "FD"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Dvojčlenka (X.69): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x+y = ${(a+b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Větší člen x' }, { group: 'B', label: 'Menší člen y' }, { group: 'C', label: 'Dvojčlenka x + y (řády 1–6)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.70': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AE", "CD", "CF", "E", "EB", "FD"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Dvojčlenka (X.70): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x+y = ${(a+b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Větší člen x' }, { group: 'B', label: 'Menší člen y' }, { group: 'C', label: 'Dvojčlenka x + y (řády 1–6)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.71': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AD", "CD", "EF", "EG", "EH", "EI", "EK", "H", "HI", "HK"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "K"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Dvojčlenka (X.71): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x+y = ${(a+b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Větší člen x' }, { group: 'B', label: 'Menší člen y' }, { group: 'C', label: 'Dvojčlenka x + y (řády 1–6)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.72': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AD", "CD", "EF", "EG", "EH", "EI", "EK", "HI", "HK"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "K"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Dvojčlenka (X.72): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x+y = ${(a+b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Větší člen x' }, { group: 'B', label: 'Menší člen y' }, { group: 'C', label: 'Dvojčlenka x + y (řády 1–6)' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.73': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "BC"];
          const polyNames = [];
          const ptNames = ["A", "B", "C"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Úsečnice (X.73): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x−y = ${Math.max(0.1, a-b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Celá úsečka x' }, { group: 'B', label: 'Přídavek y' }, { group: 'C', label: 'Úsečnice (apotoma) x − y' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.74': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "BC"];
          const polyNames = [];
          const ptNames = ["A", "B", "C"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Úsečnice (X.74): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x−y = ${Math.max(0.1, a-b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Celá úsečka x' }, { group: 'B', label: 'Přídavek y' }, { group: 'C', label: 'Úsečnice (apotoma) x − y' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.75': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "CB", "DE", "DF", "DG", "DH", "DI", "FE", "FG"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "I"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Úsečnice (X.75): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x−y = ${Math.max(0.1, a-b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Celá úsečka x' }, { group: 'B', label: 'Přídavek y' }, { group: 'C', label: 'Úsečnice (apotoma) x − y' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.76': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "BC"];
          const polyNames = [];
          const ptNames = ["A", "B", "C"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Úsečnice (X.76): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x−y = ${Math.max(0.1, a-b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Celá úsečka x' }, { group: 'B', label: 'Přídavek y' }, { group: 'C', label: 'Úsečnice (apotoma) x − y' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.77': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "BC"];
          const polyNames = [];
          const ptNames = ["A", "B", "C"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Úsečnice (X.77): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x−y = ${Math.max(0.1, a-b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Celá úsečka x' }, { group: 'B', label: 'Přídavek y' }, { group: 'C', label: 'Úsečnice (apotoma) x − y' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.78': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "BC", "DE", "DF", "DG", "DH", "DI", "FE", "FG", "FH"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "I"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Úsečnice (X.78): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x−y = ${Math.max(0.1, a-b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Celá úsečka x' }, { group: 'B', label: 'Přídavek y' }, { group: 'C', label: 'Úsečnice (apotoma) x − y' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.79': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "AD", "BC", "BD"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Úsečnice (X.79): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x−y = ${Math.max(0.1, a-b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Celá úsečka x' }, { group: 'B', label: 'Přídavek y' }, { group: 'C', label: 'Úsečnice (apotoma) x − y' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.80': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "AD", "BC", "DB"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Úsečnice (X.80): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x−y = ${Math.max(0.1, a-b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Celá úsečka x' }, { group: 'B', label: 'Přídavek y' }, { group: 'C', label: 'Úsečnice (apotoma) x − y' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.81': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "AD", "BC", "BD", "EF", "EG", "EI", "EL", "EM", "EN", "HG", "HI", "HM"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "L", "M", "N"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Úsečnice (X.81): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x−y = ${Math.max(0.1, a-b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Celá úsečka x' }, { group: 'B', label: 'Přídavek y' }, { group: 'C', label: 'Úsečnice (apotoma) x − y' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.82': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "AD", "BC", "BD"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Úsečnice (X.82): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x−y = ${Math.max(0.1, a-b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Celá úsečka x' }, { group: 'B', label: 'Přídavek y' }, { group: 'C', label: 'Úsečnice (apotoma) x − y' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.83': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "AD", "BC", "BD"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Úsečnice (X.83): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x−y = ${Math.max(0.1, a-b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Celá úsečka x' }, { group: 'B', label: 'Přídavek y' }, { group: 'C', label: 'Úsečnice (apotoma) x − y' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.84': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "AD", "BC", "BD", "EF", "EG", "EI", "EL", "EM", "EN", "HG", "HI", "HM"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "L", "M", "N"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Úsečnice (X.84): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x−y = ${Math.max(0.1, a-b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Celá úsečka x' }, { group: 'B', label: 'Přídavek y' }, { group: 'C', label: 'Úsečnice (apotoma) x − y' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.85': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["A", "BC", "BG", "DE", "EF", "FD", "GC", "H"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Úsečnice (X.85): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x−y = ${Math.max(0.1, a-b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Celá úsečka x' }, { group: 'B', label: 'Přídavek y' }, { group: 'C', label: 'Úsečnice (apotoma) x − y' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.86': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["A", "BC", "DE", "DF", "EF", "GB", "GC", "H"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Úsečnice (X.86): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x−y = ${Math.max(0.1, a-b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Celá úsečka x' }, { group: 'B', label: 'Přídavek y' }, { group: 'C', label: 'Úsečnice (apotoma) x − y' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.87': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["A", "BC", "BD", "CD", "E", "FG", "FH", "GH", "K"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Úsečnice (X.87): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x−y = ${Math.max(0.1, a-b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Celá úsečka x' }, { group: 'B', label: 'Přídavek y' }, { group: 'C', label: 'Úsečnice (apotoma) x − y' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.88': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["A", "BC", "BG", "DE", "DF", "FE", "GC", "H"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Úsečnice (X.88): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x−y = ${Math.max(0.1, a-b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Celá úsečka x' }, { group: 'B', label: 'Přídavek y' }, { group: 'C', label: 'Úsečnice (apotoma) x − y' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.89': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["A", "BC", "CG", "DE", "DF", "FE", "GB", "H"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Úsečnice (X.89): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x−y = ${Math.max(0.1, a-b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Celá úsečka x' }, { group: 'B', label: 'Přídavek y' }, { group: 'C', label: 'Úsečnice (apotoma) x − y' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.90': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["A", "BC", "BD", "CD", "E", "FG", "FH", "GH", "K"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Úsečnice (X.90): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x−y = ${Math.max(0.1, a-b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Celá úsečka x' }, { group: 'B', label: 'Přídavek y' }, { group: 'C', label: 'Úsečnice (apotoma) x − y' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.91': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "AD", "AF", "AG", "DG", "E", "EG", "EH", "F", "FG", "FI", "G", "GK"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "K", "L", "M", "N", "O", "P", "R", "S", "T"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Úsečnice (X.91): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x−y = ${Math.max(0.1, a-b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Celá úsečka x' }, { group: 'B', label: 'Přídavek y' }, { group: 'C', label: 'Úsečnice (apotoma) x − y' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.92': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "AD", "AF", "AG", "AI", "DE", "DG", "DH", "E", "EG", "EK", "FG", "FK"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "K", "L", "M", "N", "O", "P", "R", "S", "T"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Úsečnice (X.92): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x−y = ${Math.max(0.1, a-b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Celá úsečka x' }, { group: 'B', label: 'Přídavek y' }, { group: 'C', label: 'Úsečnice (apotoma) x − y' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.93': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "AD", "AF", "AG", "DG", "E", "EG", "EH", "F", "FG", "FI", "G", "GK"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "K", "L", "M", "N", "O", "P", "R", "S", "T"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Úsečnice (X.93): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x−y = ${Math.max(0.1, a-b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Celá úsečka x' }, { group: 'B', label: 'Přídavek y' }, { group: 'C', label: 'Úsečnice (apotoma) x − y' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.94': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "AD", "AF", "AG", "DG", "E", "EG", "EH", "F", "FG", "FI", "G", "GK"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "K", "L", "M", "N", "O", "P", "R", "S", "T"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Úsečnice (X.94): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x−y = ${Math.max(0.1, a-b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Celá úsečka x' }, { group: 'B', label: 'Přídavek y' }, { group: 'C', label: 'Úsečnice (apotoma) x − y' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.95': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "AD", "AF", "AG", "AI", "AK", "DG", "DK", "E", "EG", "FG", "LM", "NO"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "I", "K", "L", "M", "N", "O", "P", "R"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Úsečnice (X.95): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x−y = ${Math.max(0.1, a-b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Celá úsečka x' }, { group: 'B', label: 'Přídavek y' }, { group: 'C', label: 'Úsečnice (apotoma) x − y' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.96': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AC", "AD", "AF", "AG", "AI", "AK", "DG", "DK", "E", "EG", "FG", "FK", "LM"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "I", "K", "L", "M", "N", "O", "P", "R"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Úsečnice (X.96): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x−y = ${Math.max(0.1, a-b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Celá úsečka x' }, { group: 'B', label: 'Přídavek y' }, { group: 'C', label: 'Úsečnice (apotoma) x − y' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.97': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AG", "BG", "CD", "CE", "CF", "CH", "CL", "FL", "FM", "FO", "KL", "N", "NO"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N", "O"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Úsečnice (X.97): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x−y = ${Math.max(0.1, a-b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Celá úsečka x' }, { group: 'B', label: 'Přídavek y' }, { group: 'C', label: 'Úsečnice (apotoma) x − y' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.98': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AG", "BG", "CD", "CE", "CF", "CH", "CK", "CL", "CM", "FE", "FL", "KL", "KM"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N", "O"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Úsečnice (X.98): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x−y = ${Math.max(0.1, a-b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Celá úsečka x' }, { group: 'B', label: 'Přídavek y' }, { group: 'C', label: 'Úsečnice (apotoma) x − y' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.99': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AG", "BG", "CD", "CE", "CF", "CH", "CK", "CL", "CM", "KH", "KL", "KM", "LF"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N", "O"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Úsečnice (X.99): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x−y = ${Math.max(0.1, a-b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Celá úsečka x' }, { group: 'B', label: 'Přídavek y' }, { group: 'C', label: 'Úsečnice (apotoma) x − y' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.100': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AG", "BG", "CD", "CE", "CF", "CH", "CK", "CL", "CM", "FL", "FM", "KL", "KM"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N", "O"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Úsečnice (X.100): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x−y = ${Math.max(0.1, a-b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Celá úsečka x' }, { group: 'B', label: 'Přídavek y' }, { group: 'C', label: 'Úsečnice (apotoma) x − y' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.101': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AG", "BG", "CD", "CE", "CF", "CH", "CL", "CM", "FL", "FM", "KL", "N", "NO"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N", "O"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Úsečnice (X.101): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x−y = ${Math.max(0.1, a-b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Celá úsečka x' }, { group: 'B', label: 'Přídavek y' }, { group: 'C', label: 'Úsečnice (apotoma) x − y' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.102': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AG", "BG", "CD", "CE", "CF", "CH", "CK", "CL", "CM", "FE", "FL", "FM", "KL"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N", "O"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Úsečnice (X.102): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x−y = ${Math.max(0.1, a-b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Celá úsečka x' }, { group: 'B', label: 'Přídavek y' }, { group: 'C', label: 'Úsečnice (apotoma) x − y' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.103': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AE", "BE", "CD", "CF", "DF"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Úsečnice (X.103): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x−y = ${Math.max(0.1, a-b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Celá úsečka x' }, { group: 'B', label: 'Přídavek y' }, { group: 'C', label: 'Úsečnice (apotoma) x − y' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.104': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AE", "CD", "CF", "DF", "EB"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Úsečnice (X.104): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x−y = ${Math.max(0.1, a-b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Celá úsečka x' }, { group: 'B', label: 'Přídavek y' }, { group: 'C', label: 'Úsečnice (apotoma) x − y' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.105': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AE", "CD", "CF", "EB", "FD"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Úsečnice (X.105): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x−y = ${Math.max(0.1, a-b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Celá úsečka x' }, { group: 'B', label: 'Přídavek y' }, { group: 'C', label: 'Úsečnice (apotoma) x − y' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.106': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AE", "BE", "CD", "CF", "FD"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Úsečnice (X.106): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x−y = ${Math.max(0.1, a-b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Celá úsečka x' }, { group: 'B', label: 'Přídavek y' }, { group: 'C', label: 'Úsečnice (apotoma) x − y' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.107': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AE", "BE", "CD", "CF", "FD"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Úsečnice (X.107): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x−y = ${Math.max(0.1, a-b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Celá úsečka x' }, { group: 'B', label: 'Přídavek y' }, { group: 'C', label: 'Úsečnice (apotoma) x − y' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.108': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["BC", "BD", "EC", "FG", "FH", "FK", "GH", "GK", "KH", "LH"];
          const polyNames = [];
          const ptNames = ["B", "C", "D", "E", "F", "G", "H", "K", "L"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Úsečnice (X.108): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x−y = ${Math.max(0.1, a-b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Celá úsečka x' }, { group: 'B', label: 'Přídavek y' }, { group: 'C', label: 'Úsečnice (apotoma) x − y' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.109': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["BC", "BD", "EC", "FG", "FH", "KF", "KH", "LH"];
          const polyNames = [];
          const ptNames = ["B", "C", "D", "E", "F", "G", "H", "K", "L"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Úsečnice (X.109): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x−y = ${Math.max(0.1, a-b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Celá úsečka x' }, { group: 'B', label: 'Přídavek y' }, { group: 'C', label: 'Úsečnice (apotoma) x − y' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.110': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["BC", "BD", "EC", "FG", "FH", "FK", "GH", "GK", "KH", "KL", "LH"];
          const polyNames = [];
          const ptNames = ["B", "C", "D", "E", "F", "G", "H", "K", "L"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Úsečnice (X.110): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x−y = ${Math.max(0.1, a-b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Celá úsečka x' }, { group: 'B', label: 'Přídavek y' }, { group: 'C', label: 'Úsečnice (apotoma) x − y' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.111': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "CE", "DC", "DE", "DF", "DG", "EF", "G", "GE", "GF"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Úsečnice (X.111): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x−y = ${Math.max(0.1, a-b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Celá úsečka x' }, { group: 'B', label: 'Přídavek y' }, { group: 'C', label: 'Úsečnice (apotoma) x − y' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.112': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["BC", "DB", "DC", "EF", "EH", "FK", "G", "HF", "HK", "KE"];
          const polyNames = [];
          const ptNames = ["B", "C", "D", "E", "F", "G", "H", "K"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Úsečnice (X.112): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x−y = ${Math.max(0.1, a-b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Celá úsečka x' }, { group: 'B', label: 'Přídavek y' }, { group: 'C', label: 'Úsečnice (apotoma) x − y' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.113': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["A", "BC", "BD", "DC", "FE", "G", "HE", "HF", "KE", "KF", "KH"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Úsečnice (X.113): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x−y = ${Math.max(0.1, a-b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Celá úsečka x' }, { group: 'B', label: 'Přídavek y' }, { group: 'C', label: 'Úsečnice (apotoma) x − y' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.114': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["AB", "AF", "CD", "CE", "ED", "FB", "G", "H", "KL", "KM", "ML"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Úsečnice (X.114): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x−y = ${Math.max(0.1, a-b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Celá úsečka x' }, { group: 'B', label: 'Přídavek y' }, { group: 'C', label: 'Úsečnice (apotoma) x − y' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'X.115': {
        defaults: { A2: { x: 345, y: 80 }, B2: { x: 235, y: 130 } },
        build(f) {
          const x0 = 65;
          const aPx = Math.max(85, Math.min(400, f.A2.x - x0));
          const bPx = Math.max(40, Math.min(aPx - 12, f.B2.x - x0));
          const a = aPx / 40, b = bPx / 40;
          const disc = Math.sqrt(Math.max(0.01, a * a - b * b));
          const mean = Math.sqrt(a * b);
          const segNames = ["B", "C", "D"];
          const polyNames = [];
          const ptNames = ["B", "C", "D"];
          const bar = (x, y, w, h, id, st, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step: st, areaGroup: grp });
          const widths = [aPx, bPx, Math.min(400, (a + b) * 28), Math.max(24, (a - b) * 40), Math.min(390, disc * 40), Math.min(390, mean * 40)];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          const dy = Math.min(34, 300 / Math.max(1, segNames.length));
          segNames.forEach((nm, i) => {
            const y = 72 + i * dy;
            const w = widths[i % widths.length] * (i >= 6 ? Math.max(0.45, 1 - (i - 5) * 0.08) : 1);
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            const grp = i === 0 ? 'A' : (i === 1 ? 'B' : (i % 2 === 0 ? 'C' : 'B'));
            segments.push({ id: 'seg:' + nm, a: { x: x0, y }, b: { x: x0 + w, y }, step: st });
            polygons.push(bar(x0, y, w, 6.5, 'p' + nm, st, grp));
            const pKey = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: x0 + w, y, draggable: i < 2, step: st, dx: 10, dy: 4 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: x0, y: 72 + (idx % Math.max(1, segNames.length)) * dy, step: 1, dx: -12, dy: 4 });
            }
          });
          polyNames.forEach((pn, idx) => {
            const py = 355 + idx * 20;
            polygons.push(bar(x0, py, Math.max(70, mean * 36), 8, 'tri:' + pn, 2, 'C'));
          });
          return {
            metrics: `Úsečnice (X.115): x=${a.toFixed(1)}, y=${b.toFixed(1)} ⇒ x−y = ${Math.max(0.1, a-b).toFixed(2)}, √(x²−y²) = ${Math.sqrt(Math.max(0, a*a - b*b)).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: 'Celá úsečka x' }, { group: 'B', label: 'Přídavek y' }, { group: 'C', label: 'Úsečnice (apotoma) x − y' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      }
