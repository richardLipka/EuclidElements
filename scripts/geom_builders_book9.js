      'IX.1': {
        defaults: { A2: { x: 168, y: 315 }, B2: { x: 288, y: 315 } },
        build(f) {
          const k = Math.max(1, Math.min(2, Math.round((f.A2.x - 58) / 80)));
          const m = Math.max(2, Math.min(3, Math.round((f.B2.x - 58) / 95)));
          const r1 = 2 * k, c1 = 3 * k, a = r1 * c1;
          const r2 = 2 * m, c2 = 3 * m, b = r2 * c2;
          const prod = a * b, rt = Math.round(Math.sqrt(prod));
          const g1 = dotGrid({ x0: 78, y0: 55, rows: r1, cols: c1, cell: 17, color: '#1B4F8C', step: 1, caption: `A = ${r1}×${c1} = ${a}` });
          const g2 = dotGrid({ x0: 270, y0: 55, rows: r2, cols: c2, cell: 15, color: '#1E7680', step: 1, caption: `B = ${r2}×${c2} = ${b}` });
          const maxV = Math.max(b + 2, 24);
          const nl = numberLine({ x0: 58, y: 315, maxVal: maxV, width: 444, step: 0, prefix: 'pl', title: 'ℕ' });
          const xOf = nl.xOf;
          const arcs = [
            ...jumpArcs({ xOf, y: 315, startVal: 0, jumpLen: a, count: 1, dir: 'up', color: '#1B4F8C', step: 1, label: `A=${a}`, h: 28 }),
            ...jumpArcs({ xOf, y: 315, startVal: 0, jumpLen: b, count: 1, dir: 'down', color: '#1E7680', step: 1, label: `B=${b}`, h: 30 })
          ];
          const dots = [...g1.dots, ...g2.dots];
          const labels = [
            ...g1.labels, ...g2.labels, ...nl.labels,
            { x: 280, y: 392, text: `A·B = ${a}·${b} = ${prod} = ${rt}² (přesný čtverec!)`, size: 12, color: '#B07D2B', weight: 700, step: 2 }
          ];
          const P0 = { x: xOf(0), y: 315 }, PA = { x: xOf(Math.min(maxV, a)), y: 315 }, PB = { x: xOf(Math.min(maxV, b)), y: 315 };
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const segNames = ["A", "B", "C", "D", "E"], polyNames = [], ptNames = ["A", "B", "C", "D", "E"];
          const segments = [...nl.segments];
          const polygons = [bar(P0.x, PA.x, 315, 6, 'pA', 1, 'A'), bar(P0.x, PB.x, 315, 4, 'pB', 1, 'B')];
          const points = [], seenPt = new Set();
          const segPairs = [[P0, PA], [P0, PB], [PA, PB]];
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const isA = (i === 0), isB = (i === 1);
              points.push({ id: 'pt:' + pk, key: isA ? 'A2' : (isB ? 'B2' : pk), label: pk, x: isA ? PA.x : (isB ? PB.x : pair[1].x), y: 315, draggable: isA || isB, step: i < 2 ? 1 : 2, dx: 0, dy: -16 });
            }
          });
          const pool = [PA, PB, P0];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -15 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(P0.x, PB.x, 315, 5, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Rovinná čísla (2D mřížka + osa, IX.1): A=${a} (${r1}×${c1}), B=${b} (${r2}×${c2}) ⇒ A·B = ${prod} = ${rt}²`,
            areaLegend: [{ group: 'A', label: `Mřížka A = ${r1}×${c1} = ${a}` }, { group: 'B', label: `Mřížka B = ${r2}×${c2} = ${b}` }, { group: 'C', label: `Čtvercový součin ${rt}²` }],
            points, circles: [], segments, angles: [], polygons, arcs, dots, labels
          };
        }
      },

      'IX.2': {
        defaults: { A2: { x: 168, y: 315 }, B2: { x: 288, y: 315 } },
        build(f) {
          const k = Math.max(1, Math.min(2, Math.round((f.A2.x - 58) / 80)));
          const m = Math.max(2, Math.min(3, Math.round((f.B2.x - 58) / 95)));
          const r1 = 2 * k, c1 = 3 * k, a = r1 * c1;
          const r2 = 2 * m, c2 = 3 * m, b = r2 * c2;
          const prod = a * b, rt = Math.round(Math.sqrt(prod));
          const g1 = dotGrid({ x0: 78, y0: 55, rows: r1, cols: c1, cell: 17, color: '#1B4F8C', step: 1, caption: `A = ${r1}×${c1} = ${a}` });
          const g2 = dotGrid({ x0: 270, y0: 55, rows: r2, cols: c2, cell: 15, color: '#1E7680', step: 1, caption: `B = ${r2}×${c2} = ${b}` });
          const maxV = Math.max(b + 2, 24);
          const nl = numberLine({ x0: 58, y: 315, maxVal: maxV, width: 444, step: 0, prefix: 'pl', title: 'ℕ' });
          const xOf = nl.xOf;
          const arcs = [
            ...jumpArcs({ xOf, y: 315, startVal: 0, jumpLen: a, count: 1, dir: 'up', color: '#1B4F8C', step: 1, label: `A=${a}`, h: 28 }),
            ...jumpArcs({ xOf, y: 315, startVal: 0, jumpLen: b, count: 1, dir: 'down', color: '#1E7680', step: 1, label: `B=${b}`, h: 30 })
          ];
          const dots = [...g1.dots, ...g2.dots];
          const labels = [
            ...g1.labels, ...g2.labels, ...nl.labels,
            { x: 280, y: 392, text: `A·B = ${a}·${b} = ${prod} = ${rt}² (přesný čtverec!)`, size: 12, color: '#B07D2B', weight: 700, step: 2 }
          ];
          const P0 = { x: xOf(0), y: 315 }, PA = { x: xOf(Math.min(maxV, a)), y: 315 }, PB = { x: xOf(Math.min(maxV, b)), y: 315 };
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const segNames = ["A", "B", "C", "D"], polyNames = [], ptNames = ["A", "B", "C", "D"];
          const segments = [...nl.segments];
          const polygons = [bar(P0.x, PA.x, 315, 6, 'pA', 1, 'A'), bar(P0.x, PB.x, 315, 4, 'pB', 1, 'B')];
          const points = [], seenPt = new Set();
          const segPairs = [[P0, PA], [P0, PB], [PA, PB]];
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const isA = (i === 0), isB = (i === 1);
              points.push({ id: 'pt:' + pk, key: isA ? 'A2' : (isB ? 'B2' : pk), label: pk, x: isA ? PA.x : (isB ? PB.x : pair[1].x), y: 315, draggable: isA || isB, step: i < 2 ? 1 : 2, dx: 0, dy: -16 });
            }
          });
          const pool = [PA, PB, P0];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -15 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(P0.x, PB.x, 315, 5, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Rovinná čísla (2D mřížka + osa, IX.2): A=${a} (${r1}×${c1}), B=${b} (${r2}×${c2}) ⇒ A·B = ${prod} = ${rt}²`,
            areaLegend: [{ group: 'A', label: `Mřížka A = ${r1}×${c1} = ${a}` }, { group: 'B', label: `Mřížka B = ${r2}×${c2} = ${b}` }, { group: 'C', label: `Čtvercový součin ${rt}²` }],
            points, circles: [], segments, angles: [], polygons, arcs, dots, labels
          };
        }
      },

      'IX.3': {
        defaults: { A2: { x: 168, y: 315 }, B2: { x: 288, y: 315 } },
        build(f) {
          const k = Math.max(1, Math.min(2, Math.round((f.A2.x - 58) / 80)));
          const m = Math.max(2, Math.min(3, Math.round((f.B2.x - 58) / 95)));
          const r1 = 2 * k, c1 = 3 * k, a = r1 * c1;
          const r2 = 2 * m, c2 = 3 * m, b = r2 * c2;
          const prod = a * b, rt = Math.round(Math.sqrt(prod));
          const g1 = dotGrid({ x0: 78, y0: 55, rows: r1, cols: c1, cell: 17, color: '#1B4F8C', step: 1, caption: `A = ${r1}×${c1} = ${a}` });
          const g2 = dotGrid({ x0: 270, y0: 55, rows: r2, cols: c2, cell: 15, color: '#1E7680', step: 1, caption: `B = ${r2}×${c2} = ${b}` });
          const maxV = Math.max(b + 2, 24);
          const nl = numberLine({ x0: 58, y: 315, maxVal: maxV, width: 444, step: 0, prefix: 'pl', title: 'ℕ' });
          const xOf = nl.xOf;
          const arcs = [
            ...jumpArcs({ xOf, y: 315, startVal: 0, jumpLen: a, count: 1, dir: 'up', color: '#1B4F8C', step: 1, label: `A=${a}`, h: 28 }),
            ...jumpArcs({ xOf, y: 315, startVal: 0, jumpLen: b, count: 1, dir: 'down', color: '#1E7680', step: 1, label: `B=${b}`, h: 30 })
          ];
          const dots = [...g1.dots, ...g2.dots];
          const labels = [
            ...g1.labels, ...g2.labels, ...nl.labels,
            { x: 280, y: 392, text: `A·B = ${a}·${b} = ${prod} = ${rt}² (přesný čtverec!)`, size: 12, color: '#B07D2B', weight: 700, step: 2 }
          ];
          const P0 = { x: xOf(0), y: 315 }, PA = { x: xOf(Math.min(maxV, a)), y: 315 }, PB = { x: xOf(Math.min(maxV, b)), y: 315 };
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const segNames = ["A", "B", "C", "D", "E"], polyNames = [], ptNames = ["A", "B", "C", "D", "E"];
          const segments = [...nl.segments];
          const polygons = [bar(P0.x, PA.x, 315, 6, 'pA', 1, 'A'), bar(P0.x, PB.x, 315, 4, 'pB', 1, 'B')];
          const points = [], seenPt = new Set();
          const segPairs = [[P0, PA], [P0, PB], [PA, PB]];
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const isA = (i === 0), isB = (i === 1);
              points.push({ id: 'pt:' + pk, key: isA ? 'A2' : (isB ? 'B2' : pk), label: pk, x: isA ? PA.x : (isB ? PB.x : pair[1].x), y: 315, draggable: isA || isB, step: i < 2 ? 1 : 2, dx: 0, dy: -16 });
            }
          });
          const pool = [PA, PB, P0];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -15 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(P0.x, PB.x, 315, 5, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Rovinná čísla (2D mřížka + osa, IX.3): A=${a} (${r1}×${c1}), B=${b} (${r2}×${c2}) ⇒ A·B = ${prod} = ${rt}²`,
            areaLegend: [{ group: 'A', label: `Mřížka A = ${r1}×${c1} = ${a}` }, { group: 'B', label: `Mřížka B = ${r2}×${c2} = ${b}` }, { group: 'C', label: `Čtvercový součin ${rt}²` }],
            points, circles: [], segments, angles: [], polygons, arcs, dots, labels
          };
        }
      },

      'IX.4': {
        defaults: { A2: { x: 168, y: 315 }, B2: { x: 288, y: 315 } },
        build(f) {
          const k = Math.max(1, Math.min(2, Math.round((f.A2.x - 58) / 80)));
          const m = Math.max(2, Math.min(3, Math.round((f.B2.x - 58) / 95)));
          const r1 = 2 * k, c1 = 3 * k, a = r1 * c1;
          const r2 = 2 * m, c2 = 3 * m, b = r2 * c2;
          const prod = a * b, rt = Math.round(Math.sqrt(prod));
          const g1 = dotGrid({ x0: 78, y0: 55, rows: r1, cols: c1, cell: 17, color: '#1B4F8C', step: 1, caption: `A = ${r1}×${c1} = ${a}` });
          const g2 = dotGrid({ x0: 270, y0: 55, rows: r2, cols: c2, cell: 15, color: '#1E7680', step: 1, caption: `B = ${r2}×${c2} = ${b}` });
          const maxV = Math.max(b + 2, 24);
          const nl = numberLine({ x0: 58, y: 315, maxVal: maxV, width: 444, step: 0, prefix: 'pl', title: 'ℕ' });
          const xOf = nl.xOf;
          const arcs = [
            ...jumpArcs({ xOf, y: 315, startVal: 0, jumpLen: a, count: 1, dir: 'up', color: '#1B4F8C', step: 1, label: `A=${a}`, h: 28 }),
            ...jumpArcs({ xOf, y: 315, startVal: 0, jumpLen: b, count: 1, dir: 'down', color: '#1E7680', step: 1, label: `B=${b}`, h: 30 })
          ];
          const dots = [...g1.dots, ...g2.dots];
          const labels = [
            ...g1.labels, ...g2.labels, ...nl.labels,
            { x: 280, y: 392, text: `A·B = ${a}·${b} = ${prod} = ${rt}² (přesný čtverec!)`, size: 12, color: '#B07D2B', weight: 700, step: 2 }
          ];
          const P0 = { x: xOf(0), y: 315 }, PA = { x: xOf(Math.min(maxV, a)), y: 315 }, PB = { x: xOf(Math.min(maxV, b)), y: 315 };
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const segNames = ["A", "B", "C", "D"], polyNames = [], ptNames = ["A", "B", "C", "D"];
          const segments = [...nl.segments];
          const polygons = [bar(P0.x, PA.x, 315, 6, 'pA', 1, 'A'), bar(P0.x, PB.x, 315, 4, 'pB', 1, 'B')];
          const points = [], seenPt = new Set();
          const segPairs = [[P0, PA], [P0, PB], [PA, PB]];
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const isA = (i === 0), isB = (i === 1);
              points.push({ id: 'pt:' + pk, key: isA ? 'A2' : (isB ? 'B2' : pk), label: pk, x: isA ? PA.x : (isB ? PB.x : pair[1].x), y: 315, draggable: isA || isB, step: i < 2 ? 1 : 2, dx: 0, dy: -16 });
            }
          });
          const pool = [PA, PB, P0];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -15 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(P0.x, PB.x, 315, 5, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Rovinná čísla (2D mřížka + osa, IX.4): A=${a} (${r1}×${c1}), B=${b} (${r2}×${c2}) ⇒ A·B = ${prod} = ${rt}²`,
            areaLegend: [{ group: 'A', label: `Mřížka A = ${r1}×${c1} = ${a}` }, { group: 'B', label: `Mřížka B = ${r2}×${c2} = ${b}` }, { group: 'C', label: `Čtvercový součin ${rt}²` }],
            points, circles: [], segments, angles: [], polygons, arcs, dots, labels
          };
        }
      },

      'IX.5': {
        defaults: { A2: { x: 168, y: 315 }, B2: { x: 288, y: 315 } },
        build(f) {
          const k = Math.max(1, Math.min(2, Math.round((f.A2.x - 58) / 80)));
          const m = Math.max(2, Math.min(3, Math.round((f.B2.x - 58) / 95)));
          const r1 = 2 * k, c1 = 3 * k, a = r1 * c1;
          const r2 = 2 * m, c2 = 3 * m, b = r2 * c2;
          const prod = a * b, rt = Math.round(Math.sqrt(prod));
          const g1 = dotGrid({ x0: 78, y0: 55, rows: r1, cols: c1, cell: 17, color: '#1B4F8C', step: 1, caption: `A = ${r1}×${c1} = ${a}` });
          const g2 = dotGrid({ x0: 270, y0: 55, rows: r2, cols: c2, cell: 15, color: '#1E7680', step: 1, caption: `B = ${r2}×${c2} = ${b}` });
          const maxV = Math.max(b + 2, 24);
          const nl = numberLine({ x0: 58, y: 315, maxVal: maxV, width: 444, step: 0, prefix: 'pl', title: 'ℕ' });
          const xOf = nl.xOf;
          const arcs = [
            ...jumpArcs({ xOf, y: 315, startVal: 0, jumpLen: a, count: 1, dir: 'up', color: '#1B4F8C', step: 1, label: `A=${a}`, h: 28 }),
            ...jumpArcs({ xOf, y: 315, startVal: 0, jumpLen: b, count: 1, dir: 'down', color: '#1E7680', step: 1, label: `B=${b}`, h: 30 })
          ];
          const dots = [...g1.dots, ...g2.dots];
          const labels = [
            ...g1.labels, ...g2.labels, ...nl.labels,
            { x: 280, y: 392, text: `A·B = ${a}·${b} = ${prod} = ${rt}² (přesný čtverec!)`, size: 12, color: '#B07D2B', weight: 700, step: 2 }
          ];
          const P0 = { x: xOf(0), y: 315 }, PA = { x: xOf(Math.min(maxV, a)), y: 315 }, PB = { x: xOf(Math.min(maxV, b)), y: 315 };
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const segNames = ["A", "B", "C", "D"], polyNames = [], ptNames = ["A", "B", "C", "D"];
          const segments = [...nl.segments];
          const polygons = [bar(P0.x, PA.x, 315, 6, 'pA', 1, 'A'), bar(P0.x, PB.x, 315, 4, 'pB', 1, 'B')];
          const points = [], seenPt = new Set();
          const segPairs = [[P0, PA], [P0, PB], [PA, PB]];
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const isA = (i === 0), isB = (i === 1);
              points.push({ id: 'pt:' + pk, key: isA ? 'A2' : (isB ? 'B2' : pk), label: pk, x: isA ? PA.x : (isB ? PB.x : pair[1].x), y: 315, draggable: isA || isB, step: i < 2 ? 1 : 2, dx: 0, dy: -16 });
            }
          });
          const pool = [PA, PB, P0];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -15 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(P0.x, PB.x, 315, 5, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Rovinná čísla (2D mřížka + osa, IX.5): A=${a} (${r1}×${c1}), B=${b} (${r2}×${c2}) ⇒ A·B = ${prod} = ${rt}²`,
            areaLegend: [{ group: 'A', label: `Mřížka A = ${r1}×${c1} = ${a}` }, { group: 'B', label: `Mřížka B = ${r2}×${c2} = ${b}` }, { group: 'C', label: `Čtvercový součin ${rt}²` }],
            points, circles: [], segments, angles: [], polygons, arcs, dots, labels
          };
        }
      },

      'IX.6': {
        defaults: { A2: { x: 168, y: 315 }, B2: { x: 288, y: 315 } },
        build(f) {
          const k = Math.max(1, Math.min(2, Math.round((f.A2.x - 58) / 80)));
          const m = Math.max(2, Math.min(3, Math.round((f.B2.x - 58) / 95)));
          const r1 = 2 * k, c1 = 3 * k, a = r1 * c1;
          const r2 = 2 * m, c2 = 3 * m, b = r2 * c2;
          const prod = a * b, rt = Math.round(Math.sqrt(prod));
          const g1 = dotGrid({ x0: 78, y0: 55, rows: r1, cols: c1, cell: 17, color: '#1B4F8C', step: 1, caption: `A = ${r1}×${c1} = ${a}` });
          const g2 = dotGrid({ x0: 270, y0: 55, rows: r2, cols: c2, cell: 15, color: '#1E7680', step: 1, caption: `B = ${r2}×${c2} = ${b}` });
          const maxV = Math.max(b + 2, 24);
          const nl = numberLine({ x0: 58, y: 315, maxVal: maxV, width: 444, step: 0, prefix: 'pl', title: 'ℕ' });
          const xOf = nl.xOf;
          const arcs = [
            ...jumpArcs({ xOf, y: 315, startVal: 0, jumpLen: a, count: 1, dir: 'up', color: '#1B4F8C', step: 1, label: `A=${a}`, h: 28 }),
            ...jumpArcs({ xOf, y: 315, startVal: 0, jumpLen: b, count: 1, dir: 'down', color: '#1E7680', step: 1, label: `B=${b}`, h: 30 })
          ];
          const dots = [...g1.dots, ...g2.dots];
          const labels = [
            ...g1.labels, ...g2.labels, ...nl.labels,
            { x: 280, y: 392, text: `A·B = ${a}·${b} = ${prod} = ${rt}² (přesný čtverec!)`, size: 12, color: '#B07D2B', weight: 700, step: 2 }
          ];
          const P0 = { x: xOf(0), y: 315 }, PA = { x: xOf(Math.min(maxV, a)), y: 315 }, PB = { x: xOf(Math.min(maxV, b)), y: 315 };
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const segNames = ["A", "B", "C"], polyNames = [], ptNames = ["A", "B", "C"];
          const segments = [...nl.segments];
          const polygons = [bar(P0.x, PA.x, 315, 6, 'pA', 1, 'A'), bar(P0.x, PB.x, 315, 4, 'pB', 1, 'B')];
          const points = [], seenPt = new Set();
          const segPairs = [[P0, PA], [P0, PB], [PA, PB]];
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const isA = (i === 0), isB = (i === 1);
              points.push({ id: 'pt:' + pk, key: isA ? 'A2' : (isB ? 'B2' : pk), label: pk, x: isA ? PA.x : (isB ? PB.x : pair[1].x), y: 315, draggable: isA || isB, step: i < 2 ? 1 : 2, dx: 0, dy: -16 });
            }
          });
          const pool = [PA, PB, P0];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -15 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(P0.x, PB.x, 315, 5, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Rovinná čísla (2D mřížka + osa, IX.6): A=${a} (${r1}×${c1}), B=${b} (${r2}×${c2}) ⇒ A·B = ${prod} = ${rt}²`,
            areaLegend: [{ group: 'A', label: `Mřížka A = ${r1}×${c1} = ${a}` }, { group: 'B', label: `Mřížka B = ${r2}×${c2} = ${b}` }, { group: 'C', label: `Čtvercový součin ${rt}²` }],
            points, circles: [], segments, angles: [], polygons, arcs, dots, labels
          };
        }
      },

      'IX.7': {
        defaults: { A2: { x: 168, y: 315 }, B2: { x: 288, y: 315 } },
        build(f) {
          const k = Math.max(1, Math.min(2, Math.round((f.A2.x - 58) / 80)));
          const m = Math.max(2, Math.min(3, Math.round((f.B2.x - 58) / 95)));
          const r1 = 2 * k, c1 = 3 * k, a = r1 * c1;
          const r2 = 2 * m, c2 = 3 * m, b = r2 * c2;
          const prod = a * b, rt = Math.round(Math.sqrt(prod));
          const g1 = dotGrid({ x0: 78, y0: 55, rows: r1, cols: c1, cell: 17, color: '#1B4F8C', step: 1, caption: `A = ${r1}×${c1} = ${a}` });
          const g2 = dotGrid({ x0: 270, y0: 55, rows: r2, cols: c2, cell: 15, color: '#1E7680', step: 1, caption: `B = ${r2}×${c2} = ${b}` });
          const maxV = Math.max(b + 2, 24);
          const nl = numberLine({ x0: 58, y: 315, maxVal: maxV, width: 444, step: 0, prefix: 'pl', title: 'ℕ' });
          const xOf = nl.xOf;
          const arcs = [
            ...jumpArcs({ xOf, y: 315, startVal: 0, jumpLen: a, count: 1, dir: 'up', color: '#1B4F8C', step: 1, label: `A=${a}`, h: 28 }),
            ...jumpArcs({ xOf, y: 315, startVal: 0, jumpLen: b, count: 1, dir: 'down', color: '#1E7680', step: 1, label: `B=${b}`, h: 30 })
          ];
          const dots = [...g1.dots, ...g2.dots];
          const labels = [
            ...g1.labels, ...g2.labels, ...nl.labels,
            { x: 280, y: 392, text: `A·B = ${a}·${b} = ${prod} = ${rt}² (přesný čtverec!)`, size: 12, color: '#B07D2B', weight: 700, step: 2 }
          ];
          const P0 = { x: xOf(0), y: 315 }, PA = { x: xOf(Math.min(maxV, a)), y: 315 }, PB = { x: xOf(Math.min(maxV, b)), y: 315 };
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const segNames = ["A", "B", "C", "D", "E"], polyNames = [], ptNames = ["A", "B", "C", "D", "E"];
          const segments = [...nl.segments];
          const polygons = [bar(P0.x, PA.x, 315, 6, 'pA', 1, 'A'), bar(P0.x, PB.x, 315, 4, 'pB', 1, 'B')];
          const points = [], seenPt = new Set();
          const segPairs = [[P0, PA], [P0, PB], [PA, PB]];
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const isA = (i === 0), isB = (i === 1);
              points.push({ id: 'pt:' + pk, key: isA ? 'A2' : (isB ? 'B2' : pk), label: pk, x: isA ? PA.x : (isB ? PB.x : pair[1].x), y: 315, draggable: isA || isB, step: i < 2 ? 1 : 2, dx: 0, dy: -16 });
            }
          });
          const pool = [PA, PB, P0];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -15 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(P0.x, PB.x, 315, 5, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Rovinná čísla (2D mřížka + osa, IX.7): A=${a} (${r1}×${c1}), B=${b} (${r2}×${c2}) ⇒ A·B = ${prod} = ${rt}²`,
            areaLegend: [{ group: 'A', label: `Mřížka A = ${r1}×${c1} = ${a}` }, { group: 'B', label: `Mřížka B = ${r2}×${c2} = ${b}` }, { group: 'C', label: `Čtvercový součin ${rt}²` }],
            points, circles: [], segments, angles: [], polygons, arcs, dots, labels
          };
        }
      },

      'IX.8': {
        defaults: { A2: { x: 155, y: 110 } },
        build(f) {
          const a = Math.max(2, Math.min(3, Math.round((f.A2.x - 58) / 75)));
          const terms = [1, a, a * a, a * a * a];
          const maxV = Math.max(10, terms[3] + 1);
          const nl = numberLine({ x0: 58, y: 245, maxVal: maxV, width: 444, step: 0, prefix: 'pw', title: 'ℕ' });
          const xOf = nl.xOf;
          const arcs = [];
          for (let i = 0; i < 3; i++) {
            const x1 = xOf(terms[i]), x2 = xOf(terms[i + 1]);
            arcs.push({ x1, x2, y: 245, h: Math.max(22, Math.min(54, (x2 - x1) * 0.42)), dir: 'up', color: i % 2 === 0 ? '#1B4F8C' : '#1E7680', label: `×${a}`, step: i === 0 ? 1 : 2, arrow: true });
          }
          const labels = [
            ...nl.labels,
            ...terms.map((tv, i) => ({ x: xOf(tv), y: 222, text: i === 0 ? '1' : `${a}^${i}=${tv}`, size: 10.5, color: '#1B4F8C', weight: 700, step: 1 })),
            { x: 280, y: 355, text: `Mocniny od jednotky: 1 → ${a} → ${a * a} (čtverec) → ${a * a * a} (krychle)`, size: 12, color: '#1B4F8C', weight: 700, step: 2 }
          ];
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const P0 = { x: xOf(0), y: 245 }, Tpts = terms.map(v => ({ x: xOf(v), y: 245 })), Ctrl = { x: 58 + a * 75, y: 110 };
          const segNames = ["A", "B", "C", "D", "E", "F"], polyNames = [], ptNames = ["A", "B", "C", "D", "E", "F"];
          const segments = [...nl.segments];
          const polygons = [bar(P0.x, Tpts[1].x, 245, 5, 'p1', 1, 'A'), bar(P0.x, Tpts[2].x, 245, 4, 'p2', 2, 'B')];
          const points = [], seenPt = new Set();
          const segPairs = Tpts.map(tp => [P0, tp]);
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: i === 0 ? 'A2' : pk, label: pk, x: i === 0 ? Ctrl.x : pair[1].x, y: i === 0 ? 110 : 245, draggable: i === 0, step: i < 2 ? 1 : 2, dx: 0, dy: -15 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = Tpts[idx % Tpts.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -15 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(P0.x, Tpts[2].x, 245, 5, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Mocniny od jednotky na ose (IX.8): 1, ${a}, ${a * a}, ${a * a * a} (násobné skoky ×${a})`,
            areaLegend: [{ group: 'A', label: `Základ a = ${a}` }, { group: 'B', label: `Čtverec a² = ${a * a} & krychle a³ = ${a * a * a}` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'IX.9': {
        defaults: { A2: { x: 155, y: 110 } },
        build(f) {
          const a = Math.max(2, Math.min(3, Math.round((f.A2.x - 58) / 75)));
          const terms = [1, a, a * a, a * a * a];
          const maxV = Math.max(10, terms[3] + 1);
          const nl = numberLine({ x0: 58, y: 245, maxVal: maxV, width: 444, step: 0, prefix: 'pw', title: 'ℕ' });
          const xOf = nl.xOf;
          const arcs = [];
          for (let i = 0; i < 3; i++) {
            const x1 = xOf(terms[i]), x2 = xOf(terms[i + 1]);
            arcs.push({ x1, x2, y: 245, h: Math.max(22, Math.min(54, (x2 - x1) * 0.42)), dir: 'up', color: i % 2 === 0 ? '#1B4F8C' : '#1E7680', label: `×${a}`, step: i === 0 ? 1 : 2, arrow: true });
          }
          const labels = [
            ...nl.labels,
            ...terms.map((tv, i) => ({ x: xOf(tv), y: 222, text: i === 0 ? '1' : `${a}^${i}=${tv}`, size: 10.5, color: '#1B4F8C', weight: 700, step: 1 })),
            { x: 280, y: 355, text: `Mocniny od jednotky: 1 → ${a} → ${a * a} (čtverec) → ${a * a * a} (krychle)`, size: 12, color: '#1B4F8C', weight: 700, step: 2 }
          ];
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const P0 = { x: xOf(0), y: 245 }, Tpts = terms.map(v => ({ x: xOf(v), y: 245 })), Ctrl = { x: 58 + a * 75, y: 110 };
          const segNames = ["A", "B", "C", "D", "E", "F"], polyNames = [], ptNames = ["A", "B", "C", "D", "E", "F"];
          const segments = [...nl.segments];
          const polygons = [bar(P0.x, Tpts[1].x, 245, 5, 'p1', 1, 'A'), bar(P0.x, Tpts[2].x, 245, 4, 'p2', 2, 'B')];
          const points = [], seenPt = new Set();
          const segPairs = Tpts.map(tp => [P0, tp]);
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: i === 0 ? 'A2' : pk, label: pk, x: i === 0 ? Ctrl.x : pair[1].x, y: i === 0 ? 110 : 245, draggable: i === 0, step: i < 2 ? 1 : 2, dx: 0, dy: -15 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = Tpts[idx % Tpts.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -15 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(P0.x, Tpts[2].x, 245, 5, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Mocniny od jednotky na ose (IX.9): 1, ${a}, ${a * a}, ${a * a * a} (násobné skoky ×${a})`,
            areaLegend: [{ group: 'A', label: `Základ a = ${a}` }, { group: 'B', label: `Čtverec a² = ${a * a} & krychle a³ = ${a * a * a}` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'IX.10': {
        defaults: { A2: { x: 155, y: 110 } },
        build(f) {
          const a = Math.max(2, Math.min(3, Math.round((f.A2.x - 58) / 75)));
          const terms = [1, a, a * a, a * a * a];
          const maxV = Math.max(10, terms[3] + 1);
          const nl = numberLine({ x0: 58, y: 245, maxVal: maxV, width: 444, step: 0, prefix: 'pw', title: 'ℕ' });
          const xOf = nl.xOf;
          const arcs = [];
          for (let i = 0; i < 3; i++) {
            const x1 = xOf(terms[i]), x2 = xOf(terms[i + 1]);
            arcs.push({ x1, x2, y: 245, h: Math.max(22, Math.min(54, (x2 - x1) * 0.42)), dir: 'up', color: i % 2 === 0 ? '#1B4F8C' : '#1E7680', label: `×${a}`, step: i === 0 ? 1 : 2, arrow: true });
          }
          const labels = [
            ...nl.labels,
            ...terms.map((tv, i) => ({ x: xOf(tv), y: 222, text: i === 0 ? '1' : `${a}^${i}=${tv}`, size: 10.5, color: '#1B4F8C', weight: 700, step: 1 })),
            { x: 280, y: 355, text: `Mocniny od jednotky: 1 → ${a} → ${a * a} (čtverec) → ${a * a * a} (krychle)`, size: 12, color: '#1B4F8C', weight: 700, step: 2 }
          ];
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const P0 = { x: xOf(0), y: 245 }, Tpts = terms.map(v => ({ x: xOf(v), y: 245 })), Ctrl = { x: 58 + a * 75, y: 110 };
          const segNames = ["A", "B", "C", "D", "E", "F"], polyNames = [], ptNames = ["A", "B", "C", "D", "E", "F"];
          const segments = [...nl.segments];
          const polygons = [bar(P0.x, Tpts[1].x, 245, 5, 'p1', 1, 'A'), bar(P0.x, Tpts[2].x, 245, 4, 'p2', 2, 'B')];
          const points = [], seenPt = new Set();
          const segPairs = Tpts.map(tp => [P0, tp]);
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: i === 0 ? 'A2' : pk, label: pk, x: i === 0 ? Ctrl.x : pair[1].x, y: i === 0 ? 110 : 245, draggable: i === 0, step: i < 2 ? 1 : 2, dx: 0, dy: -15 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = Tpts[idx % Tpts.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -15 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(P0.x, Tpts[2].x, 245, 5, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Mocniny od jednotky na ose (IX.10): 1, ${a}, ${a * a}, ${a * a * a} (násobné skoky ×${a})`,
            areaLegend: [{ group: 'A', label: `Základ a = ${a}` }, { group: 'B', label: `Čtverec a² = ${a * a} & krychle a³ = ${a * a * a}` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'IX.11': {
        defaults: { A2: { x: 155, y: 110 } },
        build(f) {
          const a = Math.max(2, Math.min(3, Math.round((f.A2.x - 58) / 75)));
          const terms = [1, a, a * a, a * a * a];
          const maxV = Math.max(10, terms[3] + 1);
          const nl = numberLine({ x0: 58, y: 245, maxVal: maxV, width: 444, step: 0, prefix: 'pw', title: 'ℕ' });
          const xOf = nl.xOf;
          const arcs = [];
          for (let i = 0; i < 3; i++) {
            const x1 = xOf(terms[i]), x2 = xOf(terms[i + 1]);
            arcs.push({ x1, x2, y: 245, h: Math.max(22, Math.min(54, (x2 - x1) * 0.42)), dir: 'up', color: i % 2 === 0 ? '#1B4F8C' : '#1E7680', label: `×${a}`, step: i === 0 ? 1 : 2, arrow: true });
          }
          const labels = [
            ...nl.labels,
            ...terms.map((tv, i) => ({ x: xOf(tv), y: 222, text: i === 0 ? '1' : `${a}^${i}=${tv}`, size: 10.5, color: '#1B4F8C', weight: 700, step: 1 })),
            { x: 280, y: 355, text: `Mocniny od jednotky: 1 → ${a} → ${a * a} (čtverec) → ${a * a * a} (krychle)`, size: 12, color: '#1B4F8C', weight: 700, step: 2 }
          ];
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const P0 = { x: xOf(0), y: 245 }, Tpts = terms.map(v => ({ x: xOf(v), y: 245 })), Ctrl = { x: 58 + a * 75, y: 110 };
          const segNames = ["A", "B", "C", "D", "E"], polyNames = [], ptNames = ["A", "B", "C", "D", "E"];
          const segments = [...nl.segments];
          const polygons = [bar(P0.x, Tpts[1].x, 245, 5, 'p1', 1, 'A'), bar(P0.x, Tpts[2].x, 245, 4, 'p2', 2, 'B')];
          const points = [], seenPt = new Set();
          const segPairs = Tpts.map(tp => [P0, tp]);
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: i === 0 ? 'A2' : pk, label: pk, x: i === 0 ? Ctrl.x : pair[1].x, y: i === 0 ? 110 : 245, draggable: i === 0, step: i < 2 ? 1 : 2, dx: 0, dy: -15 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = Tpts[idx % Tpts.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -15 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(P0.x, Tpts[2].x, 245, 5, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Mocniny od jednotky na ose (IX.11): 1, ${a}, ${a * a}, ${a * a * a} (násobné skoky ×${a})`,
            areaLegend: [{ group: 'A', label: `Základ a = ${a}` }, { group: 'B', label: `Čtverec a² = ${a * a} & krychle a³ = ${a * a * a}` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'IX.12': {
        defaults: { A2: { x: 155, y: 110 } },
        build(f) {
          const a = Math.max(2, Math.min(3, Math.round((f.A2.x - 58) / 75)));
          const terms = [1, a, a * a, a * a * a];
          const maxV = Math.max(10, terms[3] + 1);
          const nl = numberLine({ x0: 58, y: 245, maxVal: maxV, width: 444, step: 0, prefix: 'pw', title: 'ℕ' });
          const xOf = nl.xOf;
          const arcs = [];
          for (let i = 0; i < 3; i++) {
            const x1 = xOf(terms[i]), x2 = xOf(terms[i + 1]);
            arcs.push({ x1, x2, y: 245, h: Math.max(22, Math.min(54, (x2 - x1) * 0.42)), dir: 'up', color: i % 2 === 0 ? '#1B4F8C' : '#1E7680', label: `×${a}`, step: i === 0 ? 1 : 2, arrow: true });
          }
          const labels = [
            ...nl.labels,
            ...terms.map((tv, i) => ({ x: xOf(tv), y: 222, text: i === 0 ? '1' : `${a}^${i}=${tv}`, size: 10.5, color: '#1B4F8C', weight: 700, step: 1 })),
            { x: 280, y: 355, text: `Mocniny od jednotky: 1 → ${a} → ${a * a} (čtverec) → ${a * a * a} (krychle)`, size: 12, color: '#1B4F8C', weight: 700, step: 2 }
          ];
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const P0 = { x: xOf(0), y: 245 }, Tpts = terms.map(v => ({ x: xOf(v), y: 245 })), Ctrl = { x: 58 + a * 75, y: 110 };
          const segNames = ["A", "B", "C", "D", "E", "F", "G", "H"], polyNames = [], ptNames = ["A", "B", "C", "D", "E", "F", "G", "H"];
          const segments = [...nl.segments];
          const polygons = [bar(P0.x, Tpts[1].x, 245, 5, 'p1', 1, 'A'), bar(P0.x, Tpts[2].x, 245, 4, 'p2', 2, 'B')];
          const points = [], seenPt = new Set();
          const segPairs = Tpts.map(tp => [P0, tp]);
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: i === 0 ? 'A2' : pk, label: pk, x: i === 0 ? Ctrl.x : pair[1].x, y: i === 0 ? 110 : 245, draggable: i === 0, step: i < 2 ? 1 : 2, dx: 0, dy: -15 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = Tpts[idx % Tpts.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -15 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(P0.x, Tpts[2].x, 245, 5, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Mocniny od jednotky na ose (IX.12): 1, ${a}, ${a * a}, ${a * a * a} (násobné skoky ×${a})`,
            areaLegend: [{ group: 'A', label: `Základ a = ${a}` }, { group: 'B', label: `Čtverec a² = ${a * a} & krychle a³ = ${a * a * a}` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'IX.13': {
        defaults: { A2: { x: 155, y: 110 } },
        build(f) {
          const a = Math.max(2, Math.min(3, Math.round((f.A2.x - 58) / 75)));
          const terms = [1, a, a * a, a * a * a];
          const maxV = Math.max(10, terms[3] + 1);
          const nl = numberLine({ x0: 58, y: 245, maxVal: maxV, width: 444, step: 0, prefix: 'pw', title: 'ℕ' });
          const xOf = nl.xOf;
          const arcs = [];
          for (let i = 0; i < 3; i++) {
            const x1 = xOf(terms[i]), x2 = xOf(terms[i + 1]);
            arcs.push({ x1, x2, y: 245, h: Math.max(22, Math.min(54, (x2 - x1) * 0.42)), dir: 'up', color: i % 2 === 0 ? '#1B4F8C' : '#1E7680', label: `×${a}`, step: i === 0 ? 1 : 2, arrow: true });
          }
          const labels = [
            ...nl.labels,
            ...terms.map((tv, i) => ({ x: xOf(tv), y: 222, text: i === 0 ? '1' : `${a}^${i}=${tv}`, size: 10.5, color: '#1B4F8C', weight: 700, step: 1 })),
            { x: 280, y: 355, text: `Mocniny od jednotky: 1 → ${a} → ${a * a} (čtverec) → ${a * a * a} (krychle)`, size: 12, color: '#1B4F8C', weight: 700, step: 2 }
          ];
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const P0 = { x: xOf(0), y: 245 }, Tpts = terms.map(v => ({ x: xOf(v), y: 245 })), Ctrl = { x: 58 + a * 75, y: 110 };
          const segNames = ["A", "B", "C", "D", "E", "F", "G", "H"], polyNames = [], ptNames = ["A", "B", "C", "D", "E", "F", "G", "H"];
          const segments = [...nl.segments];
          const polygons = [bar(P0.x, Tpts[1].x, 245, 5, 'p1', 1, 'A'), bar(P0.x, Tpts[2].x, 245, 4, 'p2', 2, 'B')];
          const points = [], seenPt = new Set();
          const segPairs = Tpts.map(tp => [P0, tp]);
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: i === 0 ? 'A2' : pk, label: pk, x: i === 0 ? Ctrl.x : pair[1].x, y: i === 0 ? 110 : 245, draggable: i === 0, step: i < 2 ? 1 : 2, dx: 0, dy: -15 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = Tpts[idx % Tpts.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -15 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(P0.x, Tpts[2].x, 245, 5, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Mocniny od jednotky na ose (IX.13): 1, ${a}, ${a * a}, ${a * a * a} (násobné skoky ×${a})`,
            areaLegend: [{ group: 'A', label: `Základ a = ${a}` }, { group: 'B', label: `Čtverec a² = ${a * a} & krychle a³ = ${a * a * a}` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'IX.14': {
        defaults: { A2: { x: 155, y: 110 } },
        build(f) {
          const a = Math.max(2, Math.min(3, Math.round((f.A2.x - 58) / 75)));
          const terms = [1, a, a * a, a * a * a];
          const maxV = Math.max(10, terms[3] + 1);
          const nl = numberLine({ x0: 58, y: 245, maxVal: maxV, width: 444, step: 0, prefix: 'pw', title: 'ℕ' });
          const xOf = nl.xOf;
          const arcs = [];
          for (let i = 0; i < 3; i++) {
            const x1 = xOf(terms[i]), x2 = xOf(terms[i + 1]);
            arcs.push({ x1, x2, y: 245, h: Math.max(22, Math.min(54, (x2 - x1) * 0.42)), dir: 'up', color: i % 2 === 0 ? '#1B4F8C' : '#1E7680', label: `×${a}`, step: i === 0 ? 1 : 2, arrow: true });
          }
          const labels = [
            ...nl.labels,
            ...terms.map((tv, i) => ({ x: xOf(tv), y: 222, text: i === 0 ? '1' : `${a}^${i}=${tv}`, size: 10.5, color: '#1B4F8C', weight: 700, step: 1 })),
            { x: 280, y: 355, text: `Mocniny od jednotky: 1 → ${a} → ${a * a} (čtverec) → ${a * a * a} (krychle)`, size: 12, color: '#1B4F8C', weight: 700, step: 2 }
          ];
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const P0 = { x: xOf(0), y: 245 }, Tpts = terms.map(v => ({ x: xOf(v), y: 245 })), Ctrl = { x: 58 + a * 75, y: 110 };
          const segNames = ["A", "B", "C", "D", "E", "F"], polyNames = [], ptNames = ["A", "B", "C", "D", "E", "F"];
          const segments = [...nl.segments];
          const polygons = [bar(P0.x, Tpts[1].x, 245, 5, 'p1', 1, 'A'), bar(P0.x, Tpts[2].x, 245, 4, 'p2', 2, 'B')];
          const points = [], seenPt = new Set();
          const segPairs = Tpts.map(tp => [P0, tp]);
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: i === 0 ? 'A2' : pk, label: pk, x: i === 0 ? Ctrl.x : pair[1].x, y: i === 0 ? 110 : 245, draggable: i === 0, step: i < 2 ? 1 : 2, dx: 0, dy: -15 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = Tpts[idx % Tpts.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -15 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(P0.x, Tpts[2].x, 245, 5, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Mocniny od jednotky na ose (IX.14): 1, ${a}, ${a * a}, ${a * a * a} (násobné skoky ×${a})`,
            areaLegend: [{ group: 'A', label: `Základ a = ${a}` }, { group: 'B', label: `Čtverec a² = ${a * a} & krychle a³ = ${a * a * a}` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'IX.15': {
        defaults: { A2: { x: 155, y: 110 } },
        build(f) {
          const a = Math.max(2, Math.min(3, Math.round((f.A2.x - 58) / 75)));
          const terms = [1, a, a * a, a * a * a];
          const maxV = Math.max(10, terms[3] + 1);
          const nl = numberLine({ x0: 58, y: 245, maxVal: maxV, width: 444, step: 0, prefix: 'pw', title: 'ℕ' });
          const xOf = nl.xOf;
          const arcs = [];
          for (let i = 0; i < 3; i++) {
            const x1 = xOf(terms[i]), x2 = xOf(terms[i + 1]);
            arcs.push({ x1, x2, y: 245, h: Math.max(22, Math.min(54, (x2 - x1) * 0.42)), dir: 'up', color: i % 2 === 0 ? '#1B4F8C' : '#1E7680', label: `×${a}`, step: i === 0 ? 1 : 2, arrow: true });
          }
          const labels = [
            ...nl.labels,
            ...terms.map((tv, i) => ({ x: xOf(tv), y: 222, text: i === 0 ? '1' : `${a}^${i}=${tv}`, size: 10.5, color: '#1B4F8C', weight: 700, step: 1 })),
            { x: 280, y: 355, text: `Mocniny od jednotky: 1 → ${a} → ${a * a} (čtverec) → ${a * a * a} (krychle)`, size: 12, color: '#1B4F8C', weight: 700, step: 2 }
          ];
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const P0 = { x: xOf(0), y: 245 }, Tpts = terms.map(v => ({ x: xOf(v), y: 245 })), Ctrl = { x: 58 + a * 75, y: 110 };
          const segNames = ["A", "B", "C", "DE", "DF", "EF"], polyNames = [], ptNames = ["A", "B", "C", "D", "E", "F"];
          const segments = [...nl.segments];
          const polygons = [bar(P0.x, Tpts[1].x, 245, 5, 'p1', 1, 'A'), bar(P0.x, Tpts[2].x, 245, 4, 'p2', 2, 'B')];
          const points = [], seenPt = new Set();
          const segPairs = Tpts.map(tp => [P0, tp]);
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: i === 0 ? 'A2' : pk, label: pk, x: i === 0 ? Ctrl.x : pair[1].x, y: i === 0 ? 110 : 245, draggable: i === 0, step: i < 2 ? 1 : 2, dx: 0, dy: -15 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = Tpts[idx % Tpts.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -15 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(P0.x, Tpts[2].x, 245, 5, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Mocniny od jednotky na ose (IX.15): 1, ${a}, ${a * a}, ${a * a * a} (násobné skoky ×${a})`,
            areaLegend: [{ group: 'A', label: `Základ a = ${a}` }, { group: 'B', label: `Čtverec a² = ${a * a} & krychle a³ = ${a * a * a}` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'IX.16': {
        defaults: { A2: { x: 155, y: 110 } },
        build(f) {
          const a = Math.max(2, Math.min(3, Math.round((f.A2.x - 58) / 75)));
          const terms = [1, a, a * a, a * a * a];
          const maxV = Math.max(10, terms[3] + 1);
          const nl = numberLine({ x0: 58, y: 245, maxVal: maxV, width: 444, step: 0, prefix: 'pw', title: 'ℕ' });
          const xOf = nl.xOf;
          const arcs = [];
          for (let i = 0; i < 3; i++) {
            const x1 = xOf(terms[i]), x2 = xOf(terms[i + 1]);
            arcs.push({ x1, x2, y: 245, h: Math.max(22, Math.min(54, (x2 - x1) * 0.42)), dir: 'up', color: i % 2 === 0 ? '#1B4F8C' : '#1E7680', label: `×${a}`, step: i === 0 ? 1 : 2, arrow: true });
          }
          const labels = [
            ...nl.labels,
            ...terms.map((tv, i) => ({ x: xOf(tv), y: 222, text: i === 0 ? '1' : `${a}^${i}=${tv}`, size: 10.5, color: '#1B4F8C', weight: 700, step: 1 })),
            { x: 280, y: 355, text: `Mocniny od jednotky: 1 → ${a} → ${a * a} (čtverec) → ${a * a * a} (krychle)`, size: 12, color: '#1B4F8C', weight: 700, step: 2 }
          ];
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const P0 = { x: xOf(0), y: 245 }, Tpts = terms.map(v => ({ x: xOf(v), y: 245 })), Ctrl = { x: 58 + a * 75, y: 110 };
          const segNames = ["A", "B", "C"], polyNames = [], ptNames = ["A", "B", "C"];
          const segments = [...nl.segments];
          const polygons = [bar(P0.x, Tpts[1].x, 245, 5, 'p1', 1, 'A'), bar(P0.x, Tpts[2].x, 245, 4, 'p2', 2, 'B')];
          const points = [], seenPt = new Set();
          const segPairs = Tpts.map(tp => [P0, tp]);
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: i === 0 ? 'A2' : pk, label: pk, x: i === 0 ? Ctrl.x : pair[1].x, y: i === 0 ? 110 : 245, draggable: i === 0, step: i < 2 ? 1 : 2, dx: 0, dy: -15 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = Tpts[idx % Tpts.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -15 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(P0.x, Tpts[2].x, 245, 5, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Mocniny od jednotky na ose (IX.16): 1, ${a}, ${a * a}, ${a * a * a} (násobné skoky ×${a})`,
            areaLegend: [{ group: 'A', label: `Základ a = ${a}` }, { group: 'B', label: `Čtverec a² = ${a * a} & krychle a³ = ${a * a * a}` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'IX.17': {
        defaults: { A2: { x: 155, y: 110 } },
        build(f) {
          const a = Math.max(2, Math.min(3, Math.round((f.A2.x - 58) / 75)));
          const terms = [1, a, a * a, a * a * a];
          const maxV = Math.max(10, terms[3] + 1);
          const nl = numberLine({ x0: 58, y: 245, maxVal: maxV, width: 444, step: 0, prefix: 'pw', title: 'ℕ' });
          const xOf = nl.xOf;
          const arcs = [];
          for (let i = 0; i < 3; i++) {
            const x1 = xOf(terms[i]), x2 = xOf(terms[i + 1]);
            arcs.push({ x1, x2, y: 245, h: Math.max(22, Math.min(54, (x2 - x1) * 0.42)), dir: 'up', color: i % 2 === 0 ? '#1B4F8C' : '#1E7680', label: `×${a}`, step: i === 0 ? 1 : 2, arrow: true });
          }
          const labels = [
            ...nl.labels,
            ...terms.map((tv, i) => ({ x: xOf(tv), y: 222, text: i === 0 ? '1' : `${a}^${i}=${tv}`, size: 10.5, color: '#1B4F8C', weight: 700, step: 1 })),
            { x: 280, y: 355, text: `Mocniny od jednotky: 1 → ${a} → ${a * a} (čtverec) → ${a * a * a} (krychle)`, size: 12, color: '#1B4F8C', weight: 700, step: 2 }
          ];
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const P0 = { x: xOf(0), y: 245 }, Tpts = terms.map(v => ({ x: xOf(v), y: 245 })), Ctrl = { x: 58 + a * 75, y: 110 };
          const segNames = ["A", "B", "C", "D", "E"], polyNames = [], ptNames = ["A", "B", "C", "D", "E"];
          const segments = [...nl.segments];
          const polygons = [bar(P0.x, Tpts[1].x, 245, 5, 'p1', 1, 'A'), bar(P0.x, Tpts[2].x, 245, 4, 'p2', 2, 'B')];
          const points = [], seenPt = new Set();
          const segPairs = Tpts.map(tp => [P0, tp]);
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: i === 0 ? 'A2' : pk, label: pk, x: i === 0 ? Ctrl.x : pair[1].x, y: i === 0 ? 110 : 245, draggable: i === 0, step: i < 2 ? 1 : 2, dx: 0, dy: -15 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = Tpts[idx % Tpts.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -15 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(P0.x, Tpts[2].x, 245, 5, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Mocniny od jednotky na ose (IX.17): 1, ${a}, ${a * a}, ${a * a * a} (násobné skoky ×${a})`,
            areaLegend: [{ group: 'A', label: `Základ a = ${a}` }, { group: 'B', label: `Čtverec a² = ${a * a} & krychle a³ = ${a * a * a}` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'IX.18': {
        defaults: { A2: { x: 155, y: 110 } },
        build(f) {
          const a = Math.max(2, Math.min(3, Math.round((f.A2.x - 58) / 75)));
          const terms = [1, a, a * a, a * a * a];
          const maxV = Math.max(10, terms[3] + 1);
          const nl = numberLine({ x0: 58, y: 245, maxVal: maxV, width: 444, step: 0, prefix: 'pw', title: 'ℕ' });
          const xOf = nl.xOf;
          const arcs = [];
          for (let i = 0; i < 3; i++) {
            const x1 = xOf(terms[i]), x2 = xOf(terms[i + 1]);
            arcs.push({ x1, x2, y: 245, h: Math.max(22, Math.min(54, (x2 - x1) * 0.42)), dir: 'up', color: i % 2 === 0 ? '#1B4F8C' : '#1E7680', label: `×${a}`, step: i === 0 ? 1 : 2, arrow: true });
          }
          const labels = [
            ...nl.labels,
            ...terms.map((tv, i) => ({ x: xOf(tv), y: 222, text: i === 0 ? '1' : `${a}^${i}=${tv}`, size: 10.5, color: '#1B4F8C', weight: 700, step: 1 })),
            { x: 280, y: 355, text: `Mocniny od jednotky: 1 → ${a} → ${a * a} (čtverec) → ${a * a * a} (krychle)`, size: 12, color: '#1B4F8C', weight: 700, step: 2 }
          ];
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const P0 = { x: xOf(0), y: 245 }, Tpts = terms.map(v => ({ x: xOf(v), y: 245 })), Ctrl = { x: 58 + a * 75, y: 110 };
          const segNames = ["A", "B", "C", "D"], polyNames = [], ptNames = ["A", "B", "C", "D"];
          const segments = [...nl.segments];
          const polygons = [bar(P0.x, Tpts[1].x, 245, 5, 'p1', 1, 'A'), bar(P0.x, Tpts[2].x, 245, 4, 'p2', 2, 'B')];
          const points = [], seenPt = new Set();
          const segPairs = Tpts.map(tp => [P0, tp]);
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: i === 0 ? 'A2' : pk, label: pk, x: i === 0 ? Ctrl.x : pair[1].x, y: i === 0 ? 110 : 245, draggable: i === 0, step: i < 2 ? 1 : 2, dx: 0, dy: -15 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = Tpts[idx % Tpts.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -15 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(P0.x, Tpts[2].x, 245, 5, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Mocniny od jednotky na ose (IX.18): 1, ${a}, ${a * a}, ${a * a * a} (násobné skoky ×${a})`,
            areaLegend: [{ group: 'A', label: `Základ a = ${a}` }, { group: 'B', label: `Čtverec a² = ${a * a} & krychle a³ = ${a * a * a}` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'IX.19': {
        defaults: { A2: { x: 155, y: 110 } },
        build(f) {
          const a = Math.max(2, Math.min(3, Math.round((f.A2.x - 58) / 75)));
          const terms = [1, a, a * a, a * a * a];
          const maxV = Math.max(10, terms[3] + 1);
          const nl = numberLine({ x0: 58, y: 245, maxVal: maxV, width: 444, step: 0, prefix: 'pw', title: 'ℕ' });
          const xOf = nl.xOf;
          const arcs = [];
          for (let i = 0; i < 3; i++) {
            const x1 = xOf(terms[i]), x2 = xOf(terms[i + 1]);
            arcs.push({ x1, x2, y: 245, h: Math.max(22, Math.min(54, (x2 - x1) * 0.42)), dir: 'up', color: i % 2 === 0 ? '#1B4F8C' : '#1E7680', label: `×${a}`, step: i === 0 ? 1 : 2, arrow: true });
          }
          const labels = [
            ...nl.labels,
            ...terms.map((tv, i) => ({ x: xOf(tv), y: 222, text: i === 0 ? '1' : `${a}^${i}=${tv}`, size: 10.5, color: '#1B4F8C', weight: 700, step: 1 })),
            { x: 280, y: 355, text: `Mocniny od jednotky: 1 → ${a} → ${a * a} (čtverec) → ${a * a * a} (krychle)`, size: 12, color: '#1B4F8C', weight: 700, step: 2 }
          ];
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const P0 = { x: xOf(0), y: 245 }, Tpts = terms.map(v => ({ x: xOf(v), y: 245 })), Ctrl = { x: 58 + a * 75, y: 110 };
          const segNames = ["A", "B", "C", "D", "E"], polyNames = [], ptNames = ["A", "B", "C", "D", "E"];
          const segments = [...nl.segments];
          const polygons = [bar(P0.x, Tpts[1].x, 245, 5, 'p1', 1, 'A'), bar(P0.x, Tpts[2].x, 245, 4, 'p2', 2, 'B')];
          const points = [], seenPt = new Set();
          const segPairs = Tpts.map(tp => [P0, tp]);
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: i === 0 ? 'A2' : pk, label: pk, x: i === 0 ? Ctrl.x : pair[1].x, y: i === 0 ? 110 : 245, draggable: i === 0, step: i < 2 ? 1 : 2, dx: 0, dy: -15 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = Tpts[idx % Tpts.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -15 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(P0.x, Tpts[2].x, 245, 5, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Mocniny od jednotky na ose (IX.19): 1, ${a}, ${a * a}, ${a * a * a} (násobné skoky ×${a})`,
            areaLegend: [{ group: 'A', label: `Základ a = ${a}` }, { group: 'B', label: `Čtverec a² = ${a * a} & krychle a³ = ${a * a * a}` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'IX.20': {
        defaults: { A2: { x: 185, y: 120 } },
        build(f) {
          const mode = f.A2.x > 260 ? 3 : 2;
          const ps = mode === 3 ? [2, 3, 5] : [2, 3];
          const P = ps.reduce((acc, v) => acc * v, 1);
          const N = P + 1;
          const maxV = N + 1;
          const nl = numberLine({ x0: 58, y: 235, maxVal: maxV, width: 444, step: 0, prefix: 'inf', title: 'ℕ' });
          const xOf = nl.xOf;
          const arcs = [
            ...jumpArcs({ xOf, y: 235, startVal: 0, jumpLen: 2, count: Math.floor(P / 2), dir: 'up', color: '#1B4F8C', step: 1, h: 24, labelFn: (i) => i === 0 ? '+2' : '' }),
            ...jumpArcs({ xOf, y: 235, startVal: 0, jumpLen: 3, count: Math.floor(P / 3), dir: 'down', color: '#1E7680', step: 1, h: 28, labelFn: (i) => i === 0 ? '+3' : '' }),
            ...(mode === 3 ? jumpArcs({ xOf, y: 235, startVal: 0, jumpLen: 5, count: Math.floor(P / 5), dir: 'up', color: '#6E4C9A', step: 2, h: 48, dash: '4 3', labelFn: (i) => i === 0 ? '+5' : '' }) : []),
            ...jumpArcs({ xOf, y: 235, startVal: P, jumpLen: 1, count: 1, dir: 'up', color: '#9E442A', step: 2, h: 34, label: '+1 (zbytek!)' })
          ];
          const labels = [
            ...nl.labels,
            { x: xOf(P), y: 148, text: `P = ${ps.join('·')} = ${P}`, size: 12, color: '#1B4F8C', weight: 700, step: 1 },
            { x: xOf(N), y: 122, text: `P+1 = ${N} (nové prvočíslo!)`, size: 12, color: '#9E442A', weight: 700, step: 2 },
            { x: 280, y: 365, text: `Všechny skoky po ${ps.join(', ')} končí v P=${P} ⇒ P+1=${N} nechává zbytek 1!`, size: 11.5, color: '#3E362B', weight: 600, step: 2 }
          ];
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const P0 = { x: xOf(0), y: 235 }, PP = { x: xOf(P), y: 235 }, PN = { x: xOf(N), y: 235 }, Ctrl = { x: mode === 3 ? 330 : 185, y: 120 };
          const segNames = ["A", "B", "C", "DE", "DF", "EF", "G"], polyNames = [], ptNames = ["A", "B", "C", "D", "E", "F", "G"];
          const segments = [...nl.segments, { id: 'seg:_pinN', a: { x: PN.x, y: 132 }, b: { x: PN.x, y: 295 }, step: 2, cls: 'hypothetical' }];
          const polygons = [bar(P0.x, PP.x, 235, 6, 'pProd', 1, 'A'), bar(PP.x, PN.x, 235, 7, 'pOne', 2, 'C')];
          const points = [], seenPt = new Set();
          const segPairs = [[P0, PP], [P0, PN], [PP, PN], [P0, { x: xOf(2), y: 235 }], [P0, { x: xOf(3), y: 235 }]];
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: i === 0 ? 'A2' : pk, label: pk, x: i === 0 ? Ctrl.x : pair[1].x, y: i === 0 ? 120 : pair[1].y, draggable: i === 0, step: i < 2 ? 1 : 2, dx: 0, dy: -14 });
            }
          });
          const pool = [PP, PN, { x: xOf(2), y: 235 }, { x: xOf(3), y: 235 }];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -15 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(P0.x, PN.x, 235, 5, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Nekonečnost prvočísel na ose (IX.20): prvočísla [${ps.join(', ')}] ⇒ P=${P}, P+1=${N} (žádné z nich ho neměří, zbytek +1!)`,
            areaLegend: [{ group: 'A', label: `Součin P = ${ps.join('·')} = ${P}` }, { group: 'B', label: `Skoky násobků (${ps.join(', ')})` }, { group: 'C', label: `Přebývající jednotka +1 → ${N}` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'IX.21': {
        defaults: { A2: { x: 240, y: 215 }, B2: { x: 405, y: 215 } },
        build(f) {
          const a = Math.max(3, Math.min(11, Math.round((f.A2.x - 58) / 22)));
          const b = Math.max(3, Math.min(11, Math.round((f.B2.x - 58 - a * 22) / 22)));
          const tot = a + b;
          const nl = numberLine({ x0: 58, y: 215, maxVal: Math.max(18, tot + 1), width: 444, step: 0, prefix: 'par', title: 'ℕ' });
          const xOf = nl.xOf;
          const pa = Math.floor(a / 2), ra = a % 2, pb = Math.floor(b / 2), rb = b % 2;
          const arcs = [
            ...jumpArcs({ xOf, y: 215, startVal: 0, jumpLen: 2, count: pa, dir: 'up', color: '#1B4F8C', step: 1, h: 24, labelFn: () => '+2' }),
            ...(ra ? jumpArcs({ xOf, y: 215, startVal: pa * 2, jumpLen: 1, count: 1, dir: 'up', color: '#B07D2B', step: 1, h: 20, label: '+1' }) : []),
            ...jumpArcs({ xOf, y: 215, startVal: a, jumpLen: 2, count: pb, dir: 'down', color: '#1E7680', step: 2, h: 24, labelFn: () => '+2' }),
            ...(rb ? jumpArcs({ xOf, y: 215, startVal: a + pb * 2, jumpLen: 1, count: 1, dir: 'down', color: '#9E442A', step: 2, h: 20, label: '+1' }) : [])
          ];
          const parTxt = (v) => v % 2 === 0 ? 'sudé' : 'liché';
          const labels = [
            ...nl.labels,
            { x: 280, y: 345, text: `a=${a} (${parTxt(a)}) + b=${b} (${parTxt(b)}) = ${tot} (${parTxt(tot)})`, size: 12, color: '#1B4F8C', weight: 700, step: 2 }
          ];
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const P0 = { x: xOf(0), y: 215 }, PA = { x: xOf(a), y: 215 }, PT = { x: xOf(tot), y: 215 };
          const segNames = ["AB", "AE", "BC", "CD", "DE"], polyNames = [], ptNames = ["A", "B", "C", "D", "E"];
          const segments = [...nl.segments];
          const polygons = [bar(P0.x, PA.x, 215, 6, 'pA', 1, 'A'), bar(PA.x, PT.x, 215, 6, 'pB', 2, 'B')];
          const points = [], seenPt = new Set();
          const segPairs = [[P0, PA], [PA, PT], [P0, PT]];
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const isA = (i === 0), isB = (i === 1);
              points.push({ id: 'pt:' + pk, key: isA ? 'A2' : (isB ? 'B2' : pk), label: pk, x: isA ? PA.x : (isB ? PT.x : pair[1].x), y: 215, draggable: isA || isB, step: i < 2 ? 1 : 2, dx: 0, dy: -16 });
            }
          });
          const pool = [PA, PT, P0];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -15 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(P0.x, PT.x, 215, 5, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Parita (skoky po 2 na ose, IX.21): a=${a} (${parTxt(a)}), b=${b} (${parTxt(b)}) ⇒ součet ${tot} (${parTxt(tot)})`,
            areaLegend: [{ group: 'A', label: `Páry +2 čísla a=${a}` }, { group: 'B', label: `Páry +2 čísla b=${b}` }, { group: 'C', label: `Lichý zbytek +1` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'IX.22': {
        defaults: { A2: { x: 240, y: 215 }, B2: { x: 405, y: 215 } },
        build(f) {
          const a = Math.max(3, Math.min(11, Math.round((f.A2.x - 58) / 22)));
          const b = Math.max(3, Math.min(11, Math.round((f.B2.x - 58 - a * 22) / 22)));
          const tot = a + b;
          const nl = numberLine({ x0: 58, y: 215, maxVal: Math.max(18, tot + 1), width: 444, step: 0, prefix: 'par', title: 'ℕ' });
          const xOf = nl.xOf;
          const pa = Math.floor(a / 2), ra = a % 2, pb = Math.floor(b / 2), rb = b % 2;
          const arcs = [
            ...jumpArcs({ xOf, y: 215, startVal: 0, jumpLen: 2, count: pa, dir: 'up', color: '#1B4F8C', step: 1, h: 24, labelFn: () => '+2' }),
            ...(ra ? jumpArcs({ xOf, y: 215, startVal: pa * 2, jumpLen: 1, count: 1, dir: 'up', color: '#B07D2B', step: 1, h: 20, label: '+1' }) : []),
            ...jumpArcs({ xOf, y: 215, startVal: a, jumpLen: 2, count: pb, dir: 'down', color: '#1E7680', step: 2, h: 24, labelFn: () => '+2' }),
            ...(rb ? jumpArcs({ xOf, y: 215, startVal: a + pb * 2, jumpLen: 1, count: 1, dir: 'down', color: '#9E442A', step: 2, h: 20, label: '+1' }) : [])
          ];
          const parTxt = (v) => v % 2 === 0 ? 'sudé' : 'liché';
          const labels = [
            ...nl.labels,
            { x: 280, y: 345, text: `a=${a} (${parTxt(a)}) + b=${b} (${parTxt(b)}) = ${tot} (${parTxt(tot)})`, size: 12, color: '#1B4F8C', weight: 700, step: 2 }
          ];
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const P0 = { x: xOf(0), y: 215 }, PA = { x: xOf(a), y: 215 }, PT = { x: xOf(tot), y: 215 };
          const segNames = ["AB", "AE", "BC", "CD", "DE"], polyNames = [], ptNames = ["A", "B", "C", "D", "E"];
          const segments = [...nl.segments];
          const polygons = [bar(P0.x, PA.x, 215, 6, 'pA', 1, 'A'), bar(PA.x, PT.x, 215, 6, 'pB', 2, 'B')];
          const points = [], seenPt = new Set();
          const segPairs = [[P0, PA], [PA, PT], [P0, PT]];
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const isA = (i === 0), isB = (i === 1);
              points.push({ id: 'pt:' + pk, key: isA ? 'A2' : (isB ? 'B2' : pk), label: pk, x: isA ? PA.x : (isB ? PT.x : pair[1].x), y: 215, draggable: isA || isB, step: i < 2 ? 1 : 2, dx: 0, dy: -16 });
            }
          });
          const pool = [PA, PT, P0];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -15 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(P0.x, PT.x, 215, 5, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Parita (skoky po 2 na ose, IX.22): a=${a} (${parTxt(a)}), b=${b} (${parTxt(b)}) ⇒ součet ${tot} (${parTxt(tot)})`,
            areaLegend: [{ group: 'A', label: `Páry +2 čísla a=${a}` }, { group: 'B', label: `Páry +2 čísla b=${b}` }, { group: 'C', label: `Lichý zbytek +1` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'IX.23': {
        defaults: { A2: { x: 240, y: 215 }, B2: { x: 405, y: 215 } },
        build(f) {
          const a = Math.max(3, Math.min(11, Math.round((f.A2.x - 58) / 22)));
          const b = Math.max(3, Math.min(11, Math.round((f.B2.x - 58 - a * 22) / 22)));
          const tot = a + b;
          const nl = numberLine({ x0: 58, y: 215, maxVal: Math.max(18, tot + 1), width: 444, step: 0, prefix: 'par', title: 'ℕ' });
          const xOf = nl.xOf;
          const pa = Math.floor(a / 2), ra = a % 2, pb = Math.floor(b / 2), rb = b % 2;
          const arcs = [
            ...jumpArcs({ xOf, y: 215, startVal: 0, jumpLen: 2, count: pa, dir: 'up', color: '#1B4F8C', step: 1, h: 24, labelFn: () => '+2' }),
            ...(ra ? jumpArcs({ xOf, y: 215, startVal: pa * 2, jumpLen: 1, count: 1, dir: 'up', color: '#B07D2B', step: 1, h: 20, label: '+1' }) : []),
            ...jumpArcs({ xOf, y: 215, startVal: a, jumpLen: 2, count: pb, dir: 'down', color: '#1E7680', step: 2, h: 24, labelFn: () => '+2' }),
            ...(rb ? jumpArcs({ xOf, y: 215, startVal: a + pb * 2, jumpLen: 1, count: 1, dir: 'down', color: '#9E442A', step: 2, h: 20, label: '+1' }) : [])
          ];
          const parTxt = (v) => v % 2 === 0 ? 'sudé' : 'liché';
          const labels = [
            ...nl.labels,
            { x: 280, y: 345, text: `a=${a} (${parTxt(a)}) + b=${b} (${parTxt(b)}) = ${tot} (${parTxt(tot)})`, size: 12, color: '#1B4F8C', weight: 700, step: 2 }
          ];
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const P0 = { x: xOf(0), y: 215 }, PA = { x: xOf(a), y: 215 }, PT = { x: xOf(tot), y: 215 };
          const segNames = ["AB", "AD", "AE", "BC", "CA", "CD", "CE", "DE"], polyNames = [], ptNames = ["A", "B", "C", "D", "E"];
          const segments = [...nl.segments];
          const polygons = [bar(P0.x, PA.x, 215, 6, 'pA', 1, 'A'), bar(PA.x, PT.x, 215, 6, 'pB', 2, 'B')];
          const points = [], seenPt = new Set();
          const segPairs = [[P0, PA], [PA, PT], [P0, PT]];
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const isA = (i === 0), isB = (i === 1);
              points.push({ id: 'pt:' + pk, key: isA ? 'A2' : (isB ? 'B2' : pk), label: pk, x: isA ? PA.x : (isB ? PT.x : pair[1].x), y: 215, draggable: isA || isB, step: i < 2 ? 1 : 2, dx: 0, dy: -16 });
            }
          });
          const pool = [PA, PT, P0];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -15 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(P0.x, PT.x, 215, 5, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Parita (skoky po 2 na ose, IX.23): a=${a} (${parTxt(a)}), b=${b} (${parTxt(b)}) ⇒ součet ${tot} (${parTxt(tot)})`,
            areaLegend: [{ group: 'A', label: `Páry +2 čísla a=${a}` }, { group: 'B', label: `Páry +2 čísla b=${b}` }, { group: 'C', label: `Lichý zbytek +1` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'IX.24': {
        defaults: { A2: { x: 240, y: 215 }, B2: { x: 405, y: 215 } },
        build(f) {
          const a = Math.max(3, Math.min(11, Math.round((f.A2.x - 58) / 22)));
          const b = Math.max(3, Math.min(11, Math.round((f.B2.x - 58 - a * 22) / 22)));
          const tot = a + b;
          const nl = numberLine({ x0: 58, y: 215, maxVal: Math.max(18, tot + 1), width: 444, step: 0, prefix: 'par', title: 'ℕ' });
          const xOf = nl.xOf;
          const pa = Math.floor(a / 2), ra = a % 2, pb = Math.floor(b / 2), rb = b % 2;
          const arcs = [
            ...jumpArcs({ xOf, y: 215, startVal: 0, jumpLen: 2, count: pa, dir: 'up', color: '#1B4F8C', step: 1, h: 24, labelFn: () => '+2' }),
            ...(ra ? jumpArcs({ xOf, y: 215, startVal: pa * 2, jumpLen: 1, count: 1, dir: 'up', color: '#B07D2B', step: 1, h: 20, label: '+1' }) : []),
            ...jumpArcs({ xOf, y: 215, startVal: a, jumpLen: 2, count: pb, dir: 'down', color: '#1E7680', step: 2, h: 24, labelFn: () => '+2' }),
            ...(rb ? jumpArcs({ xOf, y: 215, startVal: a + pb * 2, jumpLen: 1, count: 1, dir: 'down', color: '#9E442A', step: 2, h: 20, label: '+1' }) : [])
          ];
          const parTxt = (v) => v % 2 === 0 ? 'sudé' : 'liché';
          const labels = [
            ...nl.labels,
            { x: 280, y: 345, text: `a=${a} (${parTxt(a)}) + b=${b} (${parTxt(b)}) = ${tot} (${parTxt(tot)})`, size: 12, color: '#1B4F8C', weight: 700, step: 2 }
          ];
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const P0 = { x: xOf(0), y: 215 }, PA = { x: xOf(a), y: 215 }, PT = { x: xOf(tot), y: 215 };
          const segNames = ["AB", "AC", "BC"], polyNames = [], ptNames = ["A", "B", "C"];
          const segments = [...nl.segments];
          const polygons = [bar(P0.x, PA.x, 215, 6, 'pA', 1, 'A'), bar(PA.x, PT.x, 215, 6, 'pB', 2, 'B')];
          const points = [], seenPt = new Set();
          const segPairs = [[P0, PA], [PA, PT], [P0, PT]];
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const isA = (i === 0), isB = (i === 1);
              points.push({ id: 'pt:' + pk, key: isA ? 'A2' : (isB ? 'B2' : pk), label: pk, x: isA ? PA.x : (isB ? PT.x : pair[1].x), y: 215, draggable: isA || isB, step: i < 2 ? 1 : 2, dx: 0, dy: -16 });
            }
          });
          const pool = [PA, PT, P0];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -15 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(P0.x, PT.x, 215, 5, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Parita (skoky po 2 na ose, IX.24): a=${a} (${parTxt(a)}), b=${b} (${parTxt(b)}) ⇒ součet ${tot} (${parTxt(tot)})`,
            areaLegend: [{ group: 'A', label: `Páry +2 čísla a=${a}` }, { group: 'B', label: `Páry +2 čísla b=${b}` }, { group: 'C', label: `Lichý zbytek +1` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'IX.25': {
        defaults: { A2: { x: 240, y: 215 }, B2: { x: 405, y: 215 } },
        build(f) {
          const a = Math.max(3, Math.min(11, Math.round((f.A2.x - 58) / 22)));
          const b = Math.max(3, Math.min(11, Math.round((f.B2.x - 58 - a * 22) / 22)));
          const tot = a + b;
          const nl = numberLine({ x0: 58, y: 215, maxVal: Math.max(18, tot + 1), width: 444, step: 0, prefix: 'par', title: 'ℕ' });
          const xOf = nl.xOf;
          const pa = Math.floor(a / 2), ra = a % 2, pb = Math.floor(b / 2), rb = b % 2;
          const arcs = [
            ...jumpArcs({ xOf, y: 215, startVal: 0, jumpLen: 2, count: pa, dir: 'up', color: '#1B4F8C', step: 1, h: 24, labelFn: () => '+2' }),
            ...(ra ? jumpArcs({ xOf, y: 215, startVal: pa * 2, jumpLen: 1, count: 1, dir: 'up', color: '#B07D2B', step: 1, h: 20, label: '+1' }) : []),
            ...jumpArcs({ xOf, y: 215, startVal: a, jumpLen: 2, count: pb, dir: 'down', color: '#1E7680', step: 2, h: 24, labelFn: () => '+2' }),
            ...(rb ? jumpArcs({ xOf, y: 215, startVal: a + pb * 2, jumpLen: 1, count: 1, dir: 'down', color: '#9E442A', step: 2, h: 20, label: '+1' }) : [])
          ];
          const parTxt = (v) => v % 2 === 0 ? 'sudé' : 'liché';
          const labels = [
            ...nl.labels,
            { x: 280, y: 345, text: `a=${a} (${parTxt(a)}) + b=${b} (${parTxt(b)}) = ${tot} (${parTxt(tot)})`, size: 12, color: '#1B4F8C', weight: 700, step: 2 }
          ];
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const P0 = { x: xOf(0), y: 215 }, PA = { x: xOf(a), y: 215 }, PT = { x: xOf(tot), y: 215 };
          const segNames = ["AB", "AD", "BC", "CA", "CD", "DB"], polyNames = [], ptNames = ["A", "B", "C", "D"];
          const segments = [...nl.segments];
          const polygons = [bar(P0.x, PA.x, 215, 6, 'pA', 1, 'A'), bar(PA.x, PT.x, 215, 6, 'pB', 2, 'B')];
          const points = [], seenPt = new Set();
          const segPairs = [[P0, PA], [PA, PT], [P0, PT]];
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const isA = (i === 0), isB = (i === 1);
              points.push({ id: 'pt:' + pk, key: isA ? 'A2' : (isB ? 'B2' : pk), label: pk, x: isA ? PA.x : (isB ? PT.x : pair[1].x), y: 215, draggable: isA || isB, step: i < 2 ? 1 : 2, dx: 0, dy: -16 });
            }
          });
          const pool = [PA, PT, P0];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -15 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(P0.x, PT.x, 215, 5, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Parita (skoky po 2 na ose, IX.25): a=${a} (${parTxt(a)}), b=${b} (${parTxt(b)}) ⇒ součet ${tot} (${parTxt(tot)})`,
            areaLegend: [{ group: 'A', label: `Páry +2 čísla a=${a}` }, { group: 'B', label: `Páry +2 čísla b=${b}` }, { group: 'C', label: `Lichý zbytek +1` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'IX.26': {
        defaults: { A2: { x: 240, y: 215 }, B2: { x: 405, y: 215 } },
        build(f) {
          const a = Math.max(3, Math.min(11, Math.round((f.A2.x - 58) / 22)));
          const b = Math.max(3, Math.min(11, Math.round((f.B2.x - 58 - a * 22) / 22)));
          const tot = a + b;
          const nl = numberLine({ x0: 58, y: 215, maxVal: Math.max(18, tot + 1), width: 444, step: 0, prefix: 'par', title: 'ℕ' });
          const xOf = nl.xOf;
          const pa = Math.floor(a / 2), ra = a % 2, pb = Math.floor(b / 2), rb = b % 2;
          const arcs = [
            ...jumpArcs({ xOf, y: 215, startVal: 0, jumpLen: 2, count: pa, dir: 'up', color: '#1B4F8C', step: 1, h: 24, labelFn: () => '+2' }),
            ...(ra ? jumpArcs({ xOf, y: 215, startVal: pa * 2, jumpLen: 1, count: 1, dir: 'up', color: '#B07D2B', step: 1, h: 20, label: '+1' }) : []),
            ...jumpArcs({ xOf, y: 215, startVal: a, jumpLen: 2, count: pb, dir: 'down', color: '#1E7680', step: 2, h: 24, labelFn: () => '+2' }),
            ...(rb ? jumpArcs({ xOf, y: 215, startVal: a + pb * 2, jumpLen: 1, count: 1, dir: 'down', color: '#9E442A', step: 2, h: 20, label: '+1' }) : [])
          ];
          const parTxt = (v) => v % 2 === 0 ? 'sudé' : 'liché';
          const labels = [
            ...nl.labels,
            { x: 280, y: 345, text: `a=${a} (${parTxt(a)}) + b=${b} (${parTxt(b)}) = ${tot} (${parTxt(tot)})`, size: 12, color: '#1B4F8C', weight: 700, step: 2 }
          ];
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const P0 = { x: xOf(0), y: 215 }, PA = { x: xOf(a), y: 215 }, PT = { x: xOf(tot), y: 215 };
          const segNames = ["AB", "AD", "BC", "BD", "CA", "CD"], polyNames = [], ptNames = ["A", "B", "C", "D"];
          const segments = [...nl.segments];
          const polygons = [bar(P0.x, PA.x, 215, 6, 'pA', 1, 'A'), bar(PA.x, PT.x, 215, 6, 'pB', 2, 'B')];
          const points = [], seenPt = new Set();
          const segPairs = [[P0, PA], [PA, PT], [P0, PT]];
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const isA = (i === 0), isB = (i === 1);
              points.push({ id: 'pt:' + pk, key: isA ? 'A2' : (isB ? 'B2' : pk), label: pk, x: isA ? PA.x : (isB ? PT.x : pair[1].x), y: 215, draggable: isA || isB, step: i < 2 ? 1 : 2, dx: 0, dy: -16 });
            }
          });
          const pool = [PA, PT, P0];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -15 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(P0.x, PT.x, 215, 5, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Parita (skoky po 2 na ose, IX.26): a=${a} (${parTxt(a)}), b=${b} (${parTxt(b)}) ⇒ součet ${tot} (${parTxt(tot)})`,
            areaLegend: [{ group: 'A', label: `Páry +2 čísla a=${a}` }, { group: 'B', label: `Páry +2 čísla b=${b}` }, { group: 'C', label: `Lichý zbytek +1` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'IX.27': {
        defaults: { A2: { x: 240, y: 215 }, B2: { x: 405, y: 215 } },
        build(f) {
          const a = Math.max(3, Math.min(11, Math.round((f.A2.x - 58) / 22)));
          const b = Math.max(3, Math.min(11, Math.round((f.B2.x - 58 - a * 22) / 22)));
          const tot = a + b;
          const nl = numberLine({ x0: 58, y: 215, maxVal: Math.max(18, tot + 1), width: 444, step: 0, prefix: 'par', title: 'ℕ' });
          const xOf = nl.xOf;
          const pa = Math.floor(a / 2), ra = a % 2, pb = Math.floor(b / 2), rb = b % 2;
          const arcs = [
            ...jumpArcs({ xOf, y: 215, startVal: 0, jumpLen: 2, count: pa, dir: 'up', color: '#1B4F8C', step: 1, h: 24, labelFn: () => '+2' }),
            ...(ra ? jumpArcs({ xOf, y: 215, startVal: pa * 2, jumpLen: 1, count: 1, dir: 'up', color: '#B07D2B', step: 1, h: 20, label: '+1' }) : []),
            ...jumpArcs({ xOf, y: 215, startVal: a, jumpLen: 2, count: pb, dir: 'down', color: '#1E7680', step: 2, h: 24, labelFn: () => '+2' }),
            ...(rb ? jumpArcs({ xOf, y: 215, startVal: a + pb * 2, jumpLen: 1, count: 1, dir: 'down', color: '#9E442A', step: 2, h: 20, label: '+1' }) : [])
          ];
          const parTxt = (v) => v % 2 === 0 ? 'sudé' : 'liché';
          const labels = [
            ...nl.labels,
            { x: 280, y: 345, text: `a=${a} (${parTxt(a)}) + b=${b} (${parTxt(b)}) = ${tot} (${parTxt(tot)})`, size: 12, color: '#1B4F8C', weight: 700, step: 2 }
          ];
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const P0 = { x: xOf(0), y: 215 }, PA = { x: xOf(a), y: 215 }, PT = { x: xOf(tot), y: 215 };
          const segNames = ["AB", "AD", "BC", "CA", "CD", "DB"], polyNames = [], ptNames = ["A", "B", "C", "D"];
          const segments = [...nl.segments];
          const polygons = [bar(P0.x, PA.x, 215, 6, 'pA', 1, 'A'), bar(PA.x, PT.x, 215, 6, 'pB', 2, 'B')];
          const points = [], seenPt = new Set();
          const segPairs = [[P0, PA], [PA, PT], [P0, PT]];
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const isA = (i === 0), isB = (i === 1);
              points.push({ id: 'pt:' + pk, key: isA ? 'A2' : (isB ? 'B2' : pk), label: pk, x: isA ? PA.x : (isB ? PT.x : pair[1].x), y: 215, draggable: isA || isB, step: i < 2 ? 1 : 2, dx: 0, dy: -16 });
            }
          });
          const pool = [PA, PT, P0];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -15 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(P0.x, PT.x, 215, 5, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Parita (skoky po 2 na ose, IX.27): a=${a} (${parTxt(a)}), b=${b} (${parTxt(b)}) ⇒ součet ${tot} (${parTxt(tot)})`,
            areaLegend: [{ group: 'A', label: `Páry +2 čísla a=${a}` }, { group: 'B', label: `Páry +2 čísla b=${b}` }, { group: 'C', label: `Lichý zbytek +1` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'IX.28': {
        defaults: { A2: { x: 240, y: 215 }, B2: { x: 405, y: 215 } },
        build(f) {
          const a = Math.max(3, Math.min(11, Math.round((f.A2.x - 58) / 22)));
          const b = Math.max(3, Math.min(11, Math.round((f.B2.x - 58 - a * 22) / 22)));
          const tot = a + b;
          const nl = numberLine({ x0: 58, y: 215, maxVal: Math.max(18, tot + 1), width: 444, step: 0, prefix: 'par', title: 'ℕ' });
          const xOf = nl.xOf;
          const pa = Math.floor(a / 2), ra = a % 2, pb = Math.floor(b / 2), rb = b % 2;
          const arcs = [
            ...jumpArcs({ xOf, y: 215, startVal: 0, jumpLen: 2, count: pa, dir: 'up', color: '#1B4F8C', step: 1, h: 24, labelFn: () => '+2' }),
            ...(ra ? jumpArcs({ xOf, y: 215, startVal: pa * 2, jumpLen: 1, count: 1, dir: 'up', color: '#B07D2B', step: 1, h: 20, label: '+1' }) : []),
            ...jumpArcs({ xOf, y: 215, startVal: a, jumpLen: 2, count: pb, dir: 'down', color: '#1E7680', step: 2, h: 24, labelFn: () => '+2' }),
            ...(rb ? jumpArcs({ xOf, y: 215, startVal: a + pb * 2, jumpLen: 1, count: 1, dir: 'down', color: '#9E442A', step: 2, h: 20, label: '+1' }) : [])
          ];
          const parTxt = (v) => v % 2 === 0 ? 'sudé' : 'liché';
          const labels = [
            ...nl.labels,
            { x: 280, y: 345, text: `a=${a} (${parTxt(a)}) + b=${b} (${parTxt(b)}) = ${tot} (${parTxt(tot)})`, size: 12, color: '#1B4F8C', weight: 700, step: 2 }
          ];
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const P0 = { x: xOf(0), y: 215 }, PA = { x: xOf(a), y: 215 }, PT = { x: xOf(tot), y: 215 };
          const segNames = ["A", "B", "C"], polyNames = [], ptNames = ["A", "B", "C"];
          const segments = [...nl.segments];
          const polygons = [bar(P0.x, PA.x, 215, 6, 'pA', 1, 'A'), bar(PA.x, PT.x, 215, 6, 'pB', 2, 'B')];
          const points = [], seenPt = new Set();
          const segPairs = [[P0, PA], [PA, PT], [P0, PT]];
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const isA = (i === 0), isB = (i === 1);
              points.push({ id: 'pt:' + pk, key: isA ? 'A2' : (isB ? 'B2' : pk), label: pk, x: isA ? PA.x : (isB ? PT.x : pair[1].x), y: 215, draggable: isA || isB, step: i < 2 ? 1 : 2, dx: 0, dy: -16 });
            }
          });
          const pool = [PA, PT, P0];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -15 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(P0.x, PT.x, 215, 5, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Parita (skoky po 2 na ose, IX.28): a=${a} (${parTxt(a)}), b=${b} (${parTxt(b)}) ⇒ součet ${tot} (${parTxt(tot)})`,
            areaLegend: [{ group: 'A', label: `Páry +2 čísla a=${a}` }, { group: 'B', label: `Páry +2 čísla b=${b}` }, { group: 'C', label: `Lichý zbytek +1` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'IX.29': {
        defaults: { A2: { x: 240, y: 215 }, B2: { x: 405, y: 215 } },
        build(f) {
          const a = Math.max(3, Math.min(11, Math.round((f.A2.x - 58) / 22)));
          const b = Math.max(3, Math.min(11, Math.round((f.B2.x - 58 - a * 22) / 22)));
          const tot = a + b;
          const nl = numberLine({ x0: 58, y: 215, maxVal: Math.max(18, tot + 1), width: 444, step: 0, prefix: 'par', title: 'ℕ' });
          const xOf = nl.xOf;
          const pa = Math.floor(a / 2), ra = a % 2, pb = Math.floor(b / 2), rb = b % 2;
          const arcs = [
            ...jumpArcs({ xOf, y: 215, startVal: 0, jumpLen: 2, count: pa, dir: 'up', color: '#1B4F8C', step: 1, h: 24, labelFn: () => '+2' }),
            ...(ra ? jumpArcs({ xOf, y: 215, startVal: pa * 2, jumpLen: 1, count: 1, dir: 'up', color: '#B07D2B', step: 1, h: 20, label: '+1' }) : []),
            ...jumpArcs({ xOf, y: 215, startVal: a, jumpLen: 2, count: pb, dir: 'down', color: '#1E7680', step: 2, h: 24, labelFn: () => '+2' }),
            ...(rb ? jumpArcs({ xOf, y: 215, startVal: a + pb * 2, jumpLen: 1, count: 1, dir: 'down', color: '#9E442A', step: 2, h: 20, label: '+1' }) : [])
          ];
          const parTxt = (v) => v % 2 === 0 ? 'sudé' : 'liché';
          const labels = [
            ...nl.labels,
            { x: 280, y: 345, text: `a=${a} (${parTxt(a)}) + b=${b} (${parTxt(b)}) = ${tot} (${parTxt(tot)})`, size: 12, color: '#1B4F8C', weight: 700, step: 2 }
          ];
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const P0 = { x: xOf(0), y: 215 }, PA = { x: xOf(a), y: 215 }, PT = { x: xOf(tot), y: 215 };
          const segNames = ["A", "B", "C"], polyNames = [], ptNames = ["A", "B", "C"];
          const segments = [...nl.segments];
          const polygons = [bar(P0.x, PA.x, 215, 6, 'pA', 1, 'A'), bar(PA.x, PT.x, 215, 6, 'pB', 2, 'B')];
          const points = [], seenPt = new Set();
          const segPairs = [[P0, PA], [PA, PT], [P0, PT]];
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const isA = (i === 0), isB = (i === 1);
              points.push({ id: 'pt:' + pk, key: isA ? 'A2' : (isB ? 'B2' : pk), label: pk, x: isA ? PA.x : (isB ? PT.x : pair[1].x), y: 215, draggable: isA || isB, step: i < 2 ? 1 : 2, dx: 0, dy: -16 });
            }
          });
          const pool = [PA, PT, P0];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -15 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(P0.x, PT.x, 215, 5, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Parita (skoky po 2 na ose, IX.29): a=${a} (${parTxt(a)}), b=${b} (${parTxt(b)}) ⇒ součet ${tot} (${parTxt(tot)})`,
            areaLegend: [{ group: 'A', label: `Páry +2 čísla a=${a}` }, { group: 'B', label: `Páry +2 čísla b=${b}` }, { group: 'C', label: `Lichý zbytek +1` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'IX.30': {
        defaults: { A2: { x: 240, y: 215 }, B2: { x: 405, y: 215 } },
        build(f) {
          const a = Math.max(3, Math.min(11, Math.round((f.A2.x - 58) / 22)));
          const b = Math.max(3, Math.min(11, Math.round((f.B2.x - 58 - a * 22) / 22)));
          const tot = a + b;
          const nl = numberLine({ x0: 58, y: 215, maxVal: Math.max(18, tot + 1), width: 444, step: 0, prefix: 'par', title: 'ℕ' });
          const xOf = nl.xOf;
          const pa = Math.floor(a / 2), ra = a % 2, pb = Math.floor(b / 2), rb = b % 2;
          const arcs = [
            ...jumpArcs({ xOf, y: 215, startVal: 0, jumpLen: 2, count: pa, dir: 'up', color: '#1B4F8C', step: 1, h: 24, labelFn: () => '+2' }),
            ...(ra ? jumpArcs({ xOf, y: 215, startVal: pa * 2, jumpLen: 1, count: 1, dir: 'up', color: '#B07D2B', step: 1, h: 20, label: '+1' }) : []),
            ...jumpArcs({ xOf, y: 215, startVal: a, jumpLen: 2, count: pb, dir: 'down', color: '#1E7680', step: 2, h: 24, labelFn: () => '+2' }),
            ...(rb ? jumpArcs({ xOf, y: 215, startVal: a + pb * 2, jumpLen: 1, count: 1, dir: 'down', color: '#9E442A', step: 2, h: 20, label: '+1' }) : [])
          ];
          const parTxt = (v) => v % 2 === 0 ? 'sudé' : 'liché';
          const labels = [
            ...nl.labels,
            { x: 280, y: 345, text: `a=${a} (${parTxt(a)}) + b=${b} (${parTxt(b)}) = ${tot} (${parTxt(tot)})`, size: 12, color: '#1B4F8C', weight: 700, step: 2 }
          ];
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const P0 = { x: xOf(0), y: 215 }, PA = { x: xOf(a), y: 215 }, PT = { x: xOf(tot), y: 215 };
          const segNames = ["A", "B", "C"], polyNames = [], ptNames = ["A", "B", "C"];
          const segments = [...nl.segments];
          const polygons = [bar(P0.x, PA.x, 215, 6, 'pA', 1, 'A'), bar(PA.x, PT.x, 215, 6, 'pB', 2, 'B')];
          const points = [], seenPt = new Set();
          const segPairs = [[P0, PA], [PA, PT], [P0, PT]];
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const isA = (i === 0), isB = (i === 1);
              points.push({ id: 'pt:' + pk, key: isA ? 'A2' : (isB ? 'B2' : pk), label: pk, x: isA ? PA.x : (isB ? PT.x : pair[1].x), y: 215, draggable: isA || isB, step: i < 2 ? 1 : 2, dx: 0, dy: -16 });
            }
          });
          const pool = [PA, PT, P0];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -15 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(P0.x, PT.x, 215, 5, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Parita (skoky po 2 na ose, IX.30): a=${a} (${parTxt(a)}), b=${b} (${parTxt(b)}) ⇒ součet ${tot} (${parTxt(tot)})`,
            areaLegend: [{ group: 'A', label: `Páry +2 čísla a=${a}` }, { group: 'B', label: `Páry +2 čísla b=${b}` }, { group: 'C', label: `Lichý zbytek +1` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'IX.31': {
        defaults: { A2: { x: 240, y: 215 }, B2: { x: 405, y: 215 } },
        build(f) {
          const a = Math.max(3, Math.min(11, Math.round((f.A2.x - 58) / 22)));
          const b = Math.max(3, Math.min(11, Math.round((f.B2.x - 58 - a * 22) / 22)));
          const tot = a + b;
          const nl = numberLine({ x0: 58, y: 215, maxVal: Math.max(18, tot + 1), width: 444, step: 0, prefix: 'par', title: 'ℕ' });
          const xOf = nl.xOf;
          const pa = Math.floor(a / 2), ra = a % 2, pb = Math.floor(b / 2), rb = b % 2;
          const arcs = [
            ...jumpArcs({ xOf, y: 215, startVal: 0, jumpLen: 2, count: pa, dir: 'up', color: '#1B4F8C', step: 1, h: 24, labelFn: () => '+2' }),
            ...(ra ? jumpArcs({ xOf, y: 215, startVal: pa * 2, jumpLen: 1, count: 1, dir: 'up', color: '#B07D2B', step: 1, h: 20, label: '+1' }) : []),
            ...jumpArcs({ xOf, y: 215, startVal: a, jumpLen: 2, count: pb, dir: 'down', color: '#1E7680', step: 2, h: 24, labelFn: () => '+2' }),
            ...(rb ? jumpArcs({ xOf, y: 215, startVal: a + pb * 2, jumpLen: 1, count: 1, dir: 'down', color: '#9E442A', step: 2, h: 20, label: '+1' }) : [])
          ];
          const parTxt = (v) => v % 2 === 0 ? 'sudé' : 'liché';
          const labels = [
            ...nl.labels,
            { x: 280, y: 345, text: `a=${a} (${parTxt(a)}) + b=${b} (${parTxt(b)}) = ${tot} (${parTxt(tot)})`, size: 12, color: '#1B4F8C', weight: 700, step: 2 }
          ];
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const P0 = { x: xOf(0), y: 215 }, PA = { x: xOf(a), y: 215 }, PT = { x: xOf(tot), y: 215 };
          const segNames = ["A", "B", "C", "D"], polyNames = [], ptNames = ["A", "B", "C", "D"];
          const segments = [...nl.segments];
          const polygons = [bar(P0.x, PA.x, 215, 6, 'pA', 1, 'A'), bar(PA.x, PT.x, 215, 6, 'pB', 2, 'B')];
          const points = [], seenPt = new Set();
          const segPairs = [[P0, PA], [PA, PT], [P0, PT]];
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const isA = (i === 0), isB = (i === 1);
              points.push({ id: 'pt:' + pk, key: isA ? 'A2' : (isB ? 'B2' : pk), label: pk, x: isA ? PA.x : (isB ? PT.x : pair[1].x), y: 215, draggable: isA || isB, step: i < 2 ? 1 : 2, dx: 0, dy: -16 });
            }
          });
          const pool = [PA, PT, P0];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -15 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(P0.x, PT.x, 215, 5, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Parita (skoky po 2 na ose, IX.31): a=${a} (${parTxt(a)}), b=${b} (${parTxt(b)}) ⇒ součet ${tot} (${parTxt(tot)})`,
            areaLegend: [{ group: 'A', label: `Páry +2 čísla a=${a}` }, { group: 'B', label: `Páry +2 čísla b=${b}` }, { group: 'C', label: `Lichý zbytek +1` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'IX.32': {
        defaults: { A2: { x: 240, y: 215 }, B2: { x: 405, y: 215 } },
        build(f) {
          const a = Math.max(3, Math.min(11, Math.round((f.A2.x - 58) / 22)));
          const b = Math.max(3, Math.min(11, Math.round((f.B2.x - 58 - a * 22) / 22)));
          const tot = a + b;
          const nl = numberLine({ x0: 58, y: 215, maxVal: Math.max(18, tot + 1), width: 444, step: 0, prefix: 'par', title: 'ℕ' });
          const xOf = nl.xOf;
          const pa = Math.floor(a / 2), ra = a % 2, pb = Math.floor(b / 2), rb = b % 2;
          const arcs = [
            ...jumpArcs({ xOf, y: 215, startVal: 0, jumpLen: 2, count: pa, dir: 'up', color: '#1B4F8C', step: 1, h: 24, labelFn: () => '+2' }),
            ...(ra ? jumpArcs({ xOf, y: 215, startVal: pa * 2, jumpLen: 1, count: 1, dir: 'up', color: '#B07D2B', step: 1, h: 20, label: '+1' }) : []),
            ...jumpArcs({ xOf, y: 215, startVal: a, jumpLen: 2, count: pb, dir: 'down', color: '#1E7680', step: 2, h: 24, labelFn: () => '+2' }),
            ...(rb ? jumpArcs({ xOf, y: 215, startVal: a + pb * 2, jumpLen: 1, count: 1, dir: 'down', color: '#9E442A', step: 2, h: 20, label: '+1' }) : [])
          ];
          const parTxt = (v) => v % 2 === 0 ? 'sudé' : 'liché';
          const labels = [
            ...nl.labels,
            { x: 280, y: 345, text: `a=${a} (${parTxt(a)}) + b=${b} (${parTxt(b)}) = ${tot} (${parTxt(tot)})`, size: 12, color: '#1B4F8C', weight: 700, step: 2 }
          ];
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const P0 = { x: xOf(0), y: 215 }, PA = { x: xOf(a), y: 215 }, PT = { x: xOf(tot), y: 215 };
          const segNames = ["A", "B", "C", "D"], polyNames = [], ptNames = ["A", "B", "C", "D"];
          const segments = [...nl.segments];
          const polygons = [bar(P0.x, PA.x, 215, 6, 'pA', 1, 'A'), bar(PA.x, PT.x, 215, 6, 'pB', 2, 'B')];
          const points = [], seenPt = new Set();
          const segPairs = [[P0, PA], [PA, PT], [P0, PT]];
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const isA = (i === 0), isB = (i === 1);
              points.push({ id: 'pt:' + pk, key: isA ? 'A2' : (isB ? 'B2' : pk), label: pk, x: isA ? PA.x : (isB ? PT.x : pair[1].x), y: 215, draggable: isA || isB, step: i < 2 ? 1 : 2, dx: 0, dy: -16 });
            }
          });
          const pool = [PA, PT, P0];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -15 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(P0.x, PT.x, 215, 5, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Parita (skoky po 2 na ose, IX.32): a=${a} (${parTxt(a)}), b=${b} (${parTxt(b)}) ⇒ součet ${tot} (${parTxt(tot)})`,
            areaLegend: [{ group: 'A', label: `Páry +2 čísla a=${a}` }, { group: 'B', label: `Páry +2 čísla b=${b}` }, { group: 'C', label: `Lichý zbytek +1` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'IX.33': {
        defaults: { A2: { x: 240, y: 215 }, B2: { x: 405, y: 215 } },
        build(f) {
          const a = Math.max(3, Math.min(11, Math.round((f.A2.x - 58) / 22)));
          const b = Math.max(3, Math.min(11, Math.round((f.B2.x - 58 - a * 22) / 22)));
          const tot = a + b;
          const nl = numberLine({ x0: 58, y: 215, maxVal: Math.max(18, tot + 1), width: 444, step: 0, prefix: 'par', title: 'ℕ' });
          const xOf = nl.xOf;
          const pa = Math.floor(a / 2), ra = a % 2, pb = Math.floor(b / 2), rb = b % 2;
          const arcs = [
            ...jumpArcs({ xOf, y: 215, startVal: 0, jumpLen: 2, count: pa, dir: 'up', color: '#1B4F8C', step: 1, h: 24, labelFn: () => '+2' }),
            ...(ra ? jumpArcs({ xOf, y: 215, startVal: pa * 2, jumpLen: 1, count: 1, dir: 'up', color: '#B07D2B', step: 1, h: 20, label: '+1' }) : []),
            ...jumpArcs({ xOf, y: 215, startVal: a, jumpLen: 2, count: pb, dir: 'down', color: '#1E7680', step: 2, h: 24, labelFn: () => '+2' }),
            ...(rb ? jumpArcs({ xOf, y: 215, startVal: a + pb * 2, jumpLen: 1, count: 1, dir: 'down', color: '#9E442A', step: 2, h: 20, label: '+1' }) : [])
          ];
          const parTxt = (v) => v % 2 === 0 ? 'sudé' : 'liché';
          const labels = [
            ...nl.labels,
            { x: 280, y: 345, text: `a=${a} (${parTxt(a)}) + b=${b} (${parTxt(b)}) = ${tot} (${parTxt(tot)})`, size: 12, color: '#1B4F8C', weight: 700, step: 2 }
          ];
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const P0 = { x: xOf(0), y: 215 }, PA = { x: xOf(a), y: 215 }, PT = { x: xOf(tot), y: 215 };
          const segNames = ["A"], polyNames = [], ptNames = ["A"];
          const segments = [...nl.segments];
          const polygons = [bar(P0.x, PA.x, 215, 6, 'pA', 1, 'A'), bar(PA.x, PT.x, 215, 6, 'pB', 2, 'B')];
          const points = [], seenPt = new Set();
          const segPairs = [[P0, PA], [PA, PT], [P0, PT]];
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const isA = (i === 0), isB = (i === 1);
              points.push({ id: 'pt:' + pk, key: isA ? 'A2' : (isB ? 'B2' : pk), label: pk, x: isA ? PA.x : (isB ? PT.x : pair[1].x), y: 215, draggable: isA || isB, step: i < 2 ? 1 : 2, dx: 0, dy: -16 });
            }
          });
          const pool = [PA, PT, P0];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -15 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(P0.x, PT.x, 215, 5, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Parita (skoky po 2 na ose, IX.33): a=${a} (${parTxt(a)}), b=${b} (${parTxt(b)}) ⇒ součet ${tot} (${parTxt(tot)})`,
            areaLegend: [{ group: 'A', label: `Páry +2 čísla a=${a}` }, { group: 'B', label: `Páry +2 čísla b=${b}` }, { group: 'C', label: `Lichý zbytek +1` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'IX.34': {
        defaults: { A2: { x: 240, y: 215 }, B2: { x: 405, y: 215 } },
        build(f) {
          const a = Math.max(3, Math.min(11, Math.round((f.A2.x - 58) / 22)));
          const b = Math.max(3, Math.min(11, Math.round((f.B2.x - 58 - a * 22) / 22)));
          const tot = a + b;
          const nl = numberLine({ x0: 58, y: 215, maxVal: Math.max(18, tot + 1), width: 444, step: 0, prefix: 'par', title: 'ℕ' });
          const xOf = nl.xOf;
          const pa = Math.floor(a / 2), ra = a % 2, pb = Math.floor(b / 2), rb = b % 2;
          const arcs = [
            ...jumpArcs({ xOf, y: 215, startVal: 0, jumpLen: 2, count: pa, dir: 'up', color: '#1B4F8C', step: 1, h: 24, labelFn: () => '+2' }),
            ...(ra ? jumpArcs({ xOf, y: 215, startVal: pa * 2, jumpLen: 1, count: 1, dir: 'up', color: '#B07D2B', step: 1, h: 20, label: '+1' }) : []),
            ...jumpArcs({ xOf, y: 215, startVal: a, jumpLen: 2, count: pb, dir: 'down', color: '#1E7680', step: 2, h: 24, labelFn: () => '+2' }),
            ...(rb ? jumpArcs({ xOf, y: 215, startVal: a + pb * 2, jumpLen: 1, count: 1, dir: 'down', color: '#9E442A', step: 2, h: 20, label: '+1' }) : [])
          ];
          const parTxt = (v) => v % 2 === 0 ? 'sudé' : 'liché';
          const labels = [
            ...nl.labels,
            { x: 280, y: 345, text: `a=${a} (${parTxt(a)}) + b=${b} (${parTxt(b)}) = ${tot} (${parTxt(tot)})`, size: 12, color: '#1B4F8C', weight: 700, step: 2 }
          ];
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const P0 = { x: xOf(0), y: 215 }, PA = { x: xOf(a), y: 215 }, PT = { x: xOf(tot), y: 215 };
          const segNames = ["A"], polyNames = [], ptNames = ["A"];
          const segments = [...nl.segments];
          const polygons = [bar(P0.x, PA.x, 215, 6, 'pA', 1, 'A'), bar(PA.x, PT.x, 215, 6, 'pB', 2, 'B')];
          const points = [], seenPt = new Set();
          const segPairs = [[P0, PA], [PA, PT], [P0, PT]];
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const isA = (i === 0), isB = (i === 1);
              points.push({ id: 'pt:' + pk, key: isA ? 'A2' : (isB ? 'B2' : pk), label: pk, x: isA ? PA.x : (isB ? PT.x : pair[1].x), y: 215, draggable: isA || isB, step: i < 2 ? 1 : 2, dx: 0, dy: -16 });
            }
          });
          const pool = [PA, PT, P0];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -15 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(P0.x, PT.x, 215, 5, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Parita (skoky po 2 na ose, IX.34): a=${a} (${parTxt(a)}), b=${b} (${parTxt(b)}) ⇒ součet ${tot} (${parTxt(tot)})`,
            areaLegend: [{ group: 'A', label: `Páry +2 čísla a=${a}` }, { group: 'B', label: `Páry +2 čísla b=${b}` }, { group: 'C', label: `Lichý zbytek +1` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'IX.35': {
        defaults: { A2: { x: 265, y: 95 } },
        build(f) {
          const k = f.A2.x < 190 ? 2 : 3;
          const mers = (1 << k) - 1;
          const perf = (1 << (k - 1)) * mers;
          const divs = [];
          for (let d = 1; d < perf; d++) if (perf % d === 0) divs.push(d);
          const nl = numberLine({ x0: 58, y: 225, maxVal: perf, width: 444, step: 0, prefix: 'pf', title: 'ℕ' });
          const xOf = nl.xOf;
          const arcs = [];
          let acc = 0;
          for (let i = 0; i < k; i++) {
            const pw = 1 << i;
            arcs.push({ x1: xOf(acc), x2: xOf(acc + pw), y: 225, h: Math.max(20, Math.min(48, (xOf(acc + pw) - xOf(acc)) * 0.45)), dir: 'up', color: '#1B4F8C', label: `+${pw}`, step: 1, arrow: true });
            acc += pw;
          }
          let dAcc = 0;
          divs.forEach((dv, idx) => {
            arcs.push({ x1: xOf(dAcc), x2: xOf(dAcc + dv), y: 225, h: Math.max(18, Math.min(48, (xOf(dAcc + dv) - xOf(dAcc)) * 0.4)), dir: 'down', color: idx % 2 === 0 ? '#1E7680' : '#B07D2B', label: `+${dv}`, step: 2, arrow: true });
            dAcc += dv;
          });
          const labels = [
            ...nl.labels,
            { x: xOf(mers), y: 145, text: `2^${k}−1 = ${mers} (Mersennovo prvočíslo)`, size: 11.5, color: '#1B4F8C', weight: 700, step: 1 },
            { x: 280, y: 365, text: `Dokonalé číslo ${perf} = 2^${k - 1}·${mers} = ${divs.join(' + ')}`, size: 12, color: '#1E7680', weight: 700, step: 2 }
          ];
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const P0 = { x: xOf(0), y: 225 }, PM = { x: xOf(mers), y: 225 }, PF = { x: xOf(perf), y: 225 }, Ctrl = { x: k === 2 ? 155 : 310, y: 95 };
          const segNames = ["A", "BC", "BG", "CG", "D", "EF", "EH", "EL", "FH", "FK", "FL", "HK", "LK"], polyNames = [], ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L"];
          const segments = [...nl.segments];
          const polygons = [bar(P0.x, PM.x, 225, 6, 'pMers', 1, 'A'), bar(P0.x, PF.x, 320, 6, 'pPerf', 2, 'B')];
          const points = [], seenPt = new Set();
          const segPairs = [[P0, PM], [P0, PF], [PM, PF]];
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: i === 0 ? 'A2' : pk, label: pk, x: i === 0 ? Ctrl.x : pair[1].x, y: i === 0 ? 95 : pair[1].y, draggable: i === 0, step: i < 2 ? 1 : 2, dx: 0, dy: -14 });
            }
          });
          const pool = [PM, PF, P0];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -15 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(P0.x, PF.x, 320, 5, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Geometrická řada & dokonalé číslo (IX.35): 1+…+2^${k - 1} = ${mers} ⇒ 2^${k - 1}·${mers} = ${perf} = ${divs.join('+')}!`,
            areaLegend: [{ group: 'A', label: `Součet mocnin 2 → Mersennovo ${mers}` }, { group: 'B', label: `Vlastní dělitelé (${divs.join('+')} = ${perf})` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'IX.36': {
        defaults: { A2: { x: 265, y: 95 } },
        build(f) {
          const k = f.A2.x < 190 ? 2 : 3;
          const mers = (1 << k) - 1;
          const perf = (1 << (k - 1)) * mers;
          const divs = [];
          for (let d = 1; d < perf; d++) if (perf % d === 0) divs.push(d);
          const nl = numberLine({ x0: 58, y: 225, maxVal: perf, width: 444, step: 0, prefix: 'pf', title: 'ℕ' });
          const xOf = nl.xOf;
          const arcs = [];
          let acc = 0;
          for (let i = 0; i < k; i++) {
            const pw = 1 << i;
            arcs.push({ x1: xOf(acc), x2: xOf(acc + pw), y: 225, h: Math.max(20, Math.min(48, (xOf(acc + pw) - xOf(acc)) * 0.45)), dir: 'up', color: '#1B4F8C', label: `+${pw}`, step: 1, arrow: true });
            acc += pw;
          }
          let dAcc = 0;
          divs.forEach((dv, idx) => {
            arcs.push({ x1: xOf(dAcc), x2: xOf(dAcc + dv), y: 225, h: Math.max(18, Math.min(48, (xOf(dAcc + dv) - xOf(dAcc)) * 0.4)), dir: 'down', color: idx % 2 === 0 ? '#1E7680' : '#B07D2B', label: `+${dv}`, step: 2, arrow: true });
            dAcc += dv;
          });
          const labels = [
            ...nl.labels,
            { x: xOf(mers), y: 145, text: `2^${k}−1 = ${mers} (Mersennovo prvočíslo)`, size: 11.5, color: '#1B4F8C', weight: 700, step: 1 },
            { x: 280, y: 365, text: `Dokonalé číslo ${perf} = 2^${k - 1}·${mers} = ${divs.join(' + ')}`, size: 12, color: '#1E7680', weight: 700, step: 2 }
          ];
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const P0 = { x: xOf(0), y: 225 }, PM = { x: xOf(mers), y: 225 }, PF = { x: xOf(perf), y: 225 }, Ctrl = { x: k === 2 ? 155 : 310, y: 95 };
          const segNames = ["A", "B", "C", "D", "E", "FG", "FO", "HK", "HN", "L", "M", "NK", "OG", "P", "Q"], polyNames = [], ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N", "O", "P", "Q"];
          const segments = [...nl.segments];
          const polygons = [bar(P0.x, PM.x, 225, 6, 'pMers', 1, 'A'), bar(P0.x, PF.x, 320, 6, 'pPerf', 2, 'B')];
          const points = [], seenPt = new Set();
          const segPairs = [[P0, PM], [P0, PF], [PM, PF]];
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: i === 0 ? 'A2' : pk, label: pk, x: i === 0 ? Ctrl.x : pair[1].x, y: i === 0 ? 95 : pair[1].y, draggable: i === 0, step: i < 2 ? 1 : 2, dx: 0, dy: -14 });
            }
          });
          const pool = [PM, PF, P0];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -15 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(P0.x, PF.x, 320, 5, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Geometrická řada & dokonalé číslo (IX.36): 1+…+2^${k - 1} = ${mers} ⇒ 2^${k - 1}·${mers} = ${perf} = ${divs.join('+')}!`,
            areaLegend: [{ group: 'A', label: `Součet mocnin 2 → Mersennovo ${mers}` }, { group: 'B', label: `Vlastní dělitelé (${divs.join('+')} = ${perf})` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      }
