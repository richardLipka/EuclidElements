      'VII.1': {
        defaults: { B: { x: 405, y: 145 }, D: { x: 255, y: 275 } },
        build(f) {
          const gcd = (x, y) => (y ? gcd(y, x % y) : x);
          const a = Math.max(5, Math.min(20, Math.round((f.B.x - 58) / 22)));
          const b = Math.max(2, Math.min(a - 1, Math.round((f.D.x - 58) / 22)));
          const g = gcd(a, b), q1 = Math.floor(a / b), r1 = a % b;
          const q2 = r1 ? Math.floor(b / r1) : 0, r2 = r1 ? b % r1 : 0;
          const maxV = Math.max(16, a + 1);
          const nlA = numberLine({ x0: 58, y: 145, maxVal: maxV, width: 440, step: 0, prefix: 'a', title: 'AB' });
          const nlB = numberLine({ x0: 58, y: 275, maxVal: maxV, width: 440, step: 0, prefix: 'b', title: 'CD' });
          const xA = nlA.xOf, xB = nlB.xOf;
          const bar = (x1, x2, y, h, id, st, grp) => ({ id, pts: [{ x: x1, y: y - h }, { x: x2, y: y - h }, { x: x2, y: y + h }, { x: x1, y: y + h }], step: st, areaGroup: grp });
          const arcs = [
            ...jumpArcs({ xOf: xA, y: 145, startVal: 0, jumpLen: b, count: q1, dir: 'up', color: '#1B4F8C', step: 1, labelFn: (i) => `+${b}` }),
            ...(r1 > 0 ? jumpArcs({ xOf: xA, y: 145, startVal: q1 * b, jumpLen: r1, count: 1, dir: 'down', color: '#B07D2B', step: 2, label: `r₁=${r1}`, h: 24 }) : []),
            ...(r1 > 0 ? jumpArcs({ xOf: xB, y: 275, startVal: 0, jumpLen: r1, count: q2, dir: 'up', color: '#1E7680', step: 2, labelFn: () => `+${r1}` }) : []),
            ...(r2 > 0 ? jumpArcs({ xOf: xB, y: 275, startVal: q2 * r1, jumpLen: r2, count: 1, dir: 'down', color: '#9E442A', step: 2, label: `r₂=${r2}`, h: 22 }) : [])
          ];
          const labels = [
            ...nlA.labels, ...nlB.labels,
            { x: 280, y: 365, text: `NSD(${a}, ${b}) = ${g}   (${a} = ${q1}·${b} + ${r1}${r1 ? `,  ${b} = ${q2}·${r1} + ${r2}` : ''})`, size: 12, color: '#1B4F8C', weight: 700, step: 2 }
          ];
          const A = { x: xA(0), y: 145 }, B = { x: xA(a), y: 145 }, F = { x: xA(q1 * b), y: 145 };
          const C = { x: xB(0), y: 275 }, D = { x: xB(b), y: 275 }, G = { x: xB(q2 * r1), y: 275 };
          const E1 = { x: xB(0), y: 340 }, E2 = { x: xB(g), y: 340 };
          const segNames = ["AB", "BF", "CD", "DG", "E", "FA", "FH", "GC", "HA"], polyNames = [], ptNames = ["A", "B", "C", "D", "E", "F", "G", "H"];
          const segments = [...nlA.segments, ...nlB.segments];
          const polygons = [
            bar(xA(0), xA(q1 * b), 145, 7, 'pAB_q', 1, 'A'),
            ...(r1 > 0 ? [bar(xA(q1 * b), xA(a), 145, 7, 'pAB_r', 2, 'C')] : []),
            bar(xB(0), xB(b), 275, 7, 'pCD', 1, 'B'),
            bar(E1.x, E2.x, 340, 6, 'pGCD', 2, 'C')
          ];
          const points = [], seenPt = new Set();
          const segPairs = [[A, B], [C, D], [F, B], [A, F], [G, D], [C, G], [E1, E2]];
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2, cls: i >= 6 ? 'hypothetical' : '' });
            const pk = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const isB = (i === 0), isD = (i === 1);
              points.push({ id: 'pt:' + pk, key: isB ? 'B' : (isD ? 'D' : pk), label: pk, x: isB ? B.x : (isD ? D.x : pair[1].x), y: isB ? B.y : (isD ? D.y : pair[1].y), draggable: isB || isD, step: i < 2 ? 1 : 2, dx: 0, dy: -16 });
            }
          });
          const pool = [A, B, C, D, F, G, E2];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const q = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: q.x, y: q.y, step: 2, dx: 0, dy: -15 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(xA(0), xA(idx % 2 === 0 ? a : b), idx % 2 === 0 ? 145 : 275, 7, 'tri:' + pn, 2, idx % 2 === 0 ? 'A' : 'B')));
          const broken = true && g > 1;
          return {
            broken,
            warnings: broken ? [{ cs: `AB = ${a} a CD = ${b} nejsou nesoudělná (NSD = ${g} > 1) — skoky končí zbytkem ${g}, nikoli 1.`, en: `AB = ${a} and CD = ${b} are not coprime (GCD = ${g} > 1).` }] : [],
            metrics: `Eukleidův algoritmus na ose (VII.1): a=${a}, b=${b} ⇒ skoky ${q1}×${b} + ${r1} | NSD(${a}, ${b}) = ${g}`,
            areaLegend: [{ group: 'A', label: `Násobky menšího (${q1}·${b})` }, { group: 'B', label: `Menší číslo b = ${b}` }, { group: 'C', label: `Zbytky & NSD = ${g}` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'VII.2': {
        defaults: { B: { x: 405, y: 145 }, D: { x: 255, y: 275 } },
        build(f) {
          const gcd = (x, y) => (y ? gcd(y, x % y) : x);
          const a = Math.max(5, Math.min(20, Math.round((f.B.x - 58) / 22)));
          const b = Math.max(2, Math.min(a - 1, Math.round((f.D.x - 58) / 22)));
          const g = gcd(a, b), q1 = Math.floor(a / b), r1 = a % b;
          const q2 = r1 ? Math.floor(b / r1) : 0, r2 = r1 ? b % r1 : 0;
          const maxV = Math.max(16, a + 1);
          const nlA = numberLine({ x0: 58, y: 145, maxVal: maxV, width: 440, step: 0, prefix: 'a', title: 'AB' });
          const nlB = numberLine({ x0: 58, y: 275, maxVal: maxV, width: 440, step: 0, prefix: 'b', title: 'CD' });
          const xA = nlA.xOf, xB = nlB.xOf;
          const bar = (x1, x2, y, h, id, st, grp) => ({ id, pts: [{ x: x1, y: y - h }, { x: x2, y: y - h }, { x: x2, y: y + h }, { x: x1, y: y + h }], step: st, areaGroup: grp });
          const arcs = [
            ...jumpArcs({ xOf: xA, y: 145, startVal: 0, jumpLen: b, count: q1, dir: 'up', color: '#1B4F8C', step: 1, labelFn: (i) => `+${b}` }),
            ...(r1 > 0 ? jumpArcs({ xOf: xA, y: 145, startVal: q1 * b, jumpLen: r1, count: 1, dir: 'down', color: '#B07D2B', step: 2, label: `r₁=${r1}`, h: 24 }) : []),
            ...(r1 > 0 ? jumpArcs({ xOf: xB, y: 275, startVal: 0, jumpLen: r1, count: q2, dir: 'up', color: '#1E7680', step: 2, labelFn: () => `+${r1}` }) : []),
            ...(r2 > 0 ? jumpArcs({ xOf: xB, y: 275, startVal: q2 * r1, jumpLen: r2, count: 1, dir: 'down', color: '#9E442A', step: 2, label: `r₂=${r2}`, h: 22 }) : [])
          ];
          const labels = [
            ...nlA.labels, ...nlB.labels,
            { x: 280, y: 365, text: `NSD(${a}, ${b}) = ${g}   (${a} = ${q1}·${b} + ${r1}${r1 ? `,  ${b} = ${q2}·${r1} + ${r2}` : ''})`, size: 12, color: '#1B4F8C', weight: 700, step: 2 }
          ];
          const A = { x: xA(0), y: 145 }, B = { x: xA(a), y: 145 }, F = { x: xA(q1 * b), y: 145 };
          const C = { x: xB(0), y: 275 }, D = { x: xB(b), y: 275 }, G = { x: xB(q2 * r1), y: 275 };
          const E1 = { x: xB(0), y: 340 }, E2 = { x: xB(g), y: 340 };
          const segNames = ["AB", "AE", "BE", "CD", "CF", "DF", "G"], polyNames = [], ptNames = ["A", "B", "C", "D", "E", "F", "G"];
          const segments = [...nlA.segments, ...nlB.segments];
          const polygons = [
            bar(xA(0), xA(q1 * b), 145, 7, 'pAB_q', 1, 'A'),
            ...(r1 > 0 ? [bar(xA(q1 * b), xA(a), 145, 7, 'pAB_r', 2, 'C')] : []),
            bar(xB(0), xB(b), 275, 7, 'pCD', 1, 'B'),
            bar(E1.x, E2.x, 340, 6, 'pGCD', 2, 'C')
          ];
          const points = [], seenPt = new Set();
          const segPairs = [[A, B], [C, D], [F, B], [A, F], [G, D], [C, G], [E1, E2]];
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2, cls: i >= 6 ? 'hypothetical' : '' });
            const pk = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const isB = (i === 0), isD = (i === 1);
              points.push({ id: 'pt:' + pk, key: isB ? 'B' : (isD ? 'D' : pk), label: pk, x: isB ? B.x : (isD ? D.x : pair[1].x), y: isB ? B.y : (isD ? D.y : pair[1].y), draggable: isB || isD, step: i < 2 ? 1 : 2, dx: 0, dy: -16 });
            }
          });
          const pool = [A, B, C, D, F, G, E2];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const q = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: q.x, y: q.y, step: 2, dx: 0, dy: -15 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(xA(0), xA(idx % 2 === 0 ? a : b), idx % 2 === 0 ? 145 : 275, 7, 'tri:' + pn, 2, idx % 2 === 0 ? 'A' : 'B')));
          const broken = false && g > 1;
          return {
            broken,
            warnings: broken ? [{ cs: `AB = ${a} a CD = ${b} nejsou nesoudělná (NSD = ${g} > 1) — skoky končí zbytkem ${g}, nikoli 1.`, en: `AB = ${a} and CD = ${b} are not coprime (GCD = ${g} > 1).` }] : [],
            metrics: `Eukleidův algoritmus na ose (VII.2): a=${a}, b=${b} ⇒ skoky ${q1}×${b} + ${r1} | NSD(${a}, ${b}) = ${g}`,
            areaLegend: [{ group: 'A', label: `Násobky menšího (${q1}·${b})` }, { group: 'B', label: `Menší číslo b = ${b}` }, { group: 'C', label: `Zbytky & NSD = ${g}` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'VII.3': {
        defaults: { B: { x: 405, y: 145 }, D: { x: 255, y: 275 } },
        build(f) {
          const gcd = (x, y) => (y ? gcd(y, x % y) : x);
          const a = Math.max(5, Math.min(20, Math.round((f.B.x - 58) / 22)));
          const b = Math.max(2, Math.min(a - 1, Math.round((f.D.x - 58) / 22)));
          const g = gcd(a, b), q1 = Math.floor(a / b), r1 = a % b;
          const q2 = r1 ? Math.floor(b / r1) : 0, r2 = r1 ? b % r1 : 0;
          const maxV = Math.max(16, a + 1);
          const nlA = numberLine({ x0: 58, y: 145, maxVal: maxV, width: 440, step: 0, prefix: 'a', title: 'AB' });
          const nlB = numberLine({ x0: 58, y: 275, maxVal: maxV, width: 440, step: 0, prefix: 'b', title: 'CD' });
          const xA = nlA.xOf, xB = nlB.xOf;
          const bar = (x1, x2, y, h, id, st, grp) => ({ id, pts: [{ x: x1, y: y - h }, { x: x2, y: y - h }, { x: x2, y: y + h }, { x: x1, y: y + h }], step: st, areaGroup: grp });
          const arcs = [
            ...jumpArcs({ xOf: xA, y: 145, startVal: 0, jumpLen: b, count: q1, dir: 'up', color: '#1B4F8C', step: 1, labelFn: (i) => `+${b}` }),
            ...(r1 > 0 ? jumpArcs({ xOf: xA, y: 145, startVal: q1 * b, jumpLen: r1, count: 1, dir: 'down', color: '#B07D2B', step: 2, label: `r₁=${r1}`, h: 24 }) : []),
            ...(r1 > 0 ? jumpArcs({ xOf: xB, y: 275, startVal: 0, jumpLen: r1, count: q2, dir: 'up', color: '#1E7680', step: 2, labelFn: () => `+${r1}` }) : []),
            ...(r2 > 0 ? jumpArcs({ xOf: xB, y: 275, startVal: q2 * r1, jumpLen: r2, count: 1, dir: 'down', color: '#9E442A', step: 2, label: `r₂=${r2}`, h: 22 }) : [])
          ];
          const labels = [
            ...nlA.labels, ...nlB.labels,
            { x: 280, y: 365, text: `NSD(${a}, ${b}) = ${g}   (${a} = ${q1}·${b} + ${r1}${r1 ? `,  ${b} = ${q2}·${r1} + ${r2}` : ''})`, size: 12, color: '#1B4F8C', weight: 700, step: 2 }
          ];
          const A = { x: xA(0), y: 145 }, B = { x: xA(a), y: 145 }, F = { x: xA(q1 * b), y: 145 };
          const C = { x: xB(0), y: 275 }, D = { x: xB(b), y: 275 }, G = { x: xB(q2 * r1), y: 275 };
          const E1 = { x: xB(0), y: 340 }, E2 = { x: xB(g), y: 340 };
          const segNames = ["A", "B", "C", "D", "E", "F"], polyNames = [], ptNames = ["A", "B", "C", "D", "E", "F"];
          const segments = [...nlA.segments, ...nlB.segments];
          const polygons = [
            bar(xA(0), xA(q1 * b), 145, 7, 'pAB_q', 1, 'A'),
            ...(r1 > 0 ? [bar(xA(q1 * b), xA(a), 145, 7, 'pAB_r', 2, 'C')] : []),
            bar(xB(0), xB(b), 275, 7, 'pCD', 1, 'B'),
            bar(E1.x, E2.x, 340, 6, 'pGCD', 2, 'C')
          ];
          const points = [], seenPt = new Set();
          const segPairs = [[A, B], [C, D], [F, B], [A, F], [G, D], [C, G], [E1, E2]];
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2, cls: i >= 6 ? 'hypothetical' : '' });
            const pk = nm.length === 1 ? nm : nm[nm.length - 1];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const isB = (i === 0), isD = (i === 1);
              points.push({ id: 'pt:' + pk, key: isB ? 'B' : (isD ? 'D' : pk), label: pk, x: isB ? B.x : (isD ? D.x : pair[1].x), y: isB ? B.y : (isD ? D.y : pair[1].y), draggable: isB || isD, step: i < 2 ? 1 : 2, dx: 0, dy: -16 });
            }
          });
          const pool = [A, B, C, D, F, G, E2];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const q = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: q.x, y: q.y, step: 2, dx: 0, dy: -15 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(xA(0), xA(idx % 2 === 0 ? a : b), idx % 2 === 0 ? 145 : 275, 7, 'tri:' + pn, 2, idx % 2 === 0 ? 'A' : 'B')));
          const broken = false && g > 1;
          return {
            broken,
            warnings: broken ? [{ cs: `AB = ${a} a CD = ${b} nejsou nesoudělná (NSD = ${g} > 1) — skoky končí zbytkem ${g}, nikoli 1.`, en: `AB = ${a} and CD = ${b} are not coprime (GCD = ${g} > 1).` }] : [],
            metrics: `Eukleidův algoritmus na ose (VII.3): a=${a}, b=${b} ⇒ skoky ${q1}×${b} + ${r1} | NSD(${a}, ${b}) = ${g}`,
            areaLegend: [{ group: 'A', label: `Násobky menšího (${q1}·${b})` }, { group: 'B', label: `Menší číslo b = ${b}` }, { group: 'C', label: `Zbytky & NSD = ${g}` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'VII.4': {
        defaults: { A2: { x: 190, y: 145 }, B2: { x: 350, y: 145 } },
        build(f) {
          const k = Math.max(2, Math.min(5, Math.round((f.A2.x - 58) / 36)));
          const m = Math.max(2, Math.min(4, Math.round((f.B2.x - 58) / 85)));
          const a = k, b = k * 2, c = k * m, d = b * m;
          const maxV = Math.max(16, d + 1);
          const nl1 = numberLine({ x0: 58, y: 145, maxVal: maxV, width: 444, step: 0, prefix: 'p1', title: 'A,B' });
          const nl2 = numberLine({ x0: 58, y: 285, maxVal: maxV, width: 444, step: 0, prefix: 'p2', title: 'C,D' });
          const x1 = nl1.xOf, x2 = nl2.xOf;
          const arcs = [
            ...jumpArcs({ xOf: x1, y: 145, startVal: 0, jumpLen: a, count: 2, dir: 'up', color: '#1B4F8C', step: 1, labelFn: () => `+${a}` }),
            ...jumpArcs({ xOf: x2, y: 285, startVal: 0, jumpLen: c, count: 2, dir: 'up', color: '#1E7680', step: 2, labelFn: () => `+${c}` }),
            ...jumpArcs({ xOf: x2, y: 285, startVal: 0, jumpLen: a, count: Math.min(8, Math.floor(c / a)), dir: 'down', color: '#B07D2B', step: 2, labelFn: () => `${a}`, h: 20 })
          ];
          const labels = [
            ...nl1.labels, ...nl2.labels,
            { x: 280, y: 375, text: `Společné měřítko os: A:B = ${a}:${b} = ${c}:${d} = C:D  |  A·D = ${a * d} = B·C`, size: 11.5, color: '#1B4F8C', weight: 700, step: 2 }
          ];
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const P01 = { x: x1(0), y: 145 }, PA = { x: x1(a), y: 145 }, PB = { x: x1(b), y: 145 };
          const P02 = { x: x2(0), y: 285 }, PC = { x: x2(c), y: 285 }, PD = { x: x2(d), y: 285 };
          const segNames = ["A", "BC", "BE", "D", "EF", "FC"], polyNames = [], ptNames = ["A", "B", "C", "D", "E", "F"];
          const segments = [
            ...nl1.segments, ...nl2.segments,
            { id: 'seg:_link1', a: PA, b: PC, step: 2, cls: 'construction' },
            { id: 'seg:_link2', a: PB, b: PD, step: 2, cls: 'construction' }
          ];
          const polygons = [
            bar(x1(0), x1(a), 145, 7, 'pA', 1, 'A'), bar(x1(a), x1(b), 145, 7, 'pB', 1, 'B'),
            bar(x2(0), x2(c), 285, 7, 'pC', 2, 'A'), bar(x2(c), x2(d), 285, 7, 'pD', 2, 'B')
          ];
          const points = [], seenPt = new Set();
          const segPairs = [[P01, PA], [P01, PB], [P02, PC], [P02, PD], [PA, PB], [PC, PD]];
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const isA = (i === 0), isB = (i === 1);
              points.push({ id: 'pt:' + pk, key: isA ? 'A2' : (isB ? 'B2' : pk), label: pk, x: isA ? PA.x : (isB ? PB.x : pair[1].x), y: pair[1].y, draggable: isA || isB, step: i < 2 ? 1 : 2, dx: 0, dy: -16 });
            }
          });
          const pool = [PA, PB, PC, PD, P01, P02];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -15 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(x1(0), x1(b), 145, 6, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Poměr dílů na dvojité ose (VII.4): A=${a}, B=${b}, C=${c}, D=${d} ⇒ ${a}:${b} = ${c}:${d} (A·D = B·C = ${a * d})`,
            areaLegend: [{ group: 'A', label: `První část (A=${a}, C=${c})` }, { group: 'B', label: `Druhá část / celek (B=${b}, D=${d})` }, { group: 'C', label: `Jednotkový díl (${a})` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'VII.5': {
        defaults: { A2: { x: 190, y: 145 }, B2: { x: 350, y: 145 } },
        build(f) {
          const k = Math.max(2, Math.min(5, Math.round((f.A2.x - 58) / 36)));
          const m = Math.max(2, Math.min(4, Math.round((f.B2.x - 58) / 85)));
          const a = k, b = k * 2, c = k * m, d = b * m;
          const maxV = Math.max(16, d + 1);
          const nl1 = numberLine({ x0: 58, y: 145, maxVal: maxV, width: 444, step: 0, prefix: 'p1', title: 'A,B' });
          const nl2 = numberLine({ x0: 58, y: 285, maxVal: maxV, width: 444, step: 0, prefix: 'p2', title: 'C,D' });
          const x1 = nl1.xOf, x2 = nl2.xOf;
          const arcs = [
            ...jumpArcs({ xOf: x1, y: 145, startVal: 0, jumpLen: a, count: 2, dir: 'up', color: '#1B4F8C', step: 1, labelFn: () => `+${a}` }),
            ...jumpArcs({ xOf: x2, y: 285, startVal: 0, jumpLen: c, count: 2, dir: 'up', color: '#1E7680', step: 2, labelFn: () => `+${c}` }),
            ...jumpArcs({ xOf: x2, y: 285, startVal: 0, jumpLen: a, count: Math.min(8, Math.floor(c / a)), dir: 'down', color: '#B07D2B', step: 2, labelFn: () => `${a}`, h: 20 })
          ];
          const labels = [
            ...nl1.labels, ...nl2.labels,
            { x: 280, y: 375, text: `Společné měřítko os: A:B = ${a}:${b} = ${c}:${d} = C:D  |  A·D = ${a * d} = B·C`, size: 11.5, color: '#1B4F8C', weight: 700, step: 2 }
          ];
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const P01 = { x: x1(0), y: 145 }, PA = { x: x1(a), y: 145 }, PB = { x: x1(b), y: 145 };
          const P02 = { x: x2(0), y: 285 }, PC = { x: x2(c), y: 285 }, PD = { x: x2(d), y: 285 };
          const segNames = ["A", "BC", "BG", "D", "EF", "EH", "GC", "HF"], polyNames = [], ptNames = ["A", "B", "C", "D", "E", "F", "G", "H"];
          const segments = [
            ...nl1.segments, ...nl2.segments,
            { id: 'seg:_link1', a: PA, b: PC, step: 2, cls: 'construction' },
            { id: 'seg:_link2', a: PB, b: PD, step: 2, cls: 'construction' }
          ];
          const polygons = [
            bar(x1(0), x1(a), 145, 7, 'pA', 1, 'A'), bar(x1(a), x1(b), 145, 7, 'pB', 1, 'B'),
            bar(x2(0), x2(c), 285, 7, 'pC', 2, 'A'), bar(x2(c), x2(d), 285, 7, 'pD', 2, 'B')
          ];
          const points = [], seenPt = new Set();
          const segPairs = [[P01, PA], [P01, PB], [P02, PC], [P02, PD], [PA, PB], [PC, PD]];
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const isA = (i === 0), isB = (i === 1);
              points.push({ id: 'pt:' + pk, key: isA ? 'A2' : (isB ? 'B2' : pk), label: pk, x: isA ? PA.x : (isB ? PB.x : pair[1].x), y: pair[1].y, draggable: isA || isB, step: i < 2 ? 1 : 2, dx: 0, dy: -16 });
            }
          });
          const pool = [PA, PB, PC, PD, P01, P02];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -15 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(x1(0), x1(b), 145, 6, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Poměr dílů na dvojité ose (VII.5): A=${a}, B=${b}, C=${c}, D=${d} ⇒ ${a}:${b} = ${c}:${d} (A·D = B·C = ${a * d})`,
            areaLegend: [{ group: 'A', label: `První část (A=${a}, C=${c})` }, { group: 'B', label: `Druhá část / celek (B=${b}, D=${d})` }, { group: 'C', label: `Jednotkový díl (${a})` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'VII.6': {
        defaults: { A2: { x: 190, y: 145 }, B2: { x: 350, y: 145 } },
        build(f) {
          const k = Math.max(2, Math.min(5, Math.round((f.A2.x - 58) / 36)));
          const m = Math.max(2, Math.min(4, Math.round((f.B2.x - 58) / 85)));
          const a = k, b = k * 2, c = k * m, d = b * m;
          const maxV = Math.max(16, d + 1);
          const nl1 = numberLine({ x0: 58, y: 145, maxVal: maxV, width: 444, step: 0, prefix: 'p1', title: 'A,B' });
          const nl2 = numberLine({ x0: 58, y: 285, maxVal: maxV, width: 444, step: 0, prefix: 'p2', title: 'C,D' });
          const x1 = nl1.xOf, x2 = nl2.xOf;
          const arcs = [
            ...jumpArcs({ xOf: x1, y: 145, startVal: 0, jumpLen: a, count: 2, dir: 'up', color: '#1B4F8C', step: 1, labelFn: () => `+${a}` }),
            ...jumpArcs({ xOf: x2, y: 285, startVal: 0, jumpLen: c, count: 2, dir: 'up', color: '#1E7680', step: 2, labelFn: () => `+${c}` }),
            ...jumpArcs({ xOf: x2, y: 285, startVal: 0, jumpLen: a, count: Math.min(8, Math.floor(c / a)), dir: 'down', color: '#B07D2B', step: 2, labelFn: () => `${a}`, h: 20 })
          ];
          const labels = [
            ...nl1.labels, ...nl2.labels,
            { x: 280, y: 375, text: `Společné měřítko os: A:B = ${a}:${b} = ${c}:${d} = C:D  |  A·D = ${a * d} = B·C`, size: 11.5, color: '#1B4F8C', weight: 700, step: 2 }
          ];
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const P01 = { x: x1(0), y: 145 }, PA = { x: x1(a), y: 145 }, PB = { x: x1(b), y: 145 };
          const P02 = { x: x2(0), y: 285 }, PC = { x: x2(c), y: 285 }, PD = { x: x2(d), y: 285 };
          const segNames = ["AB", "AG", "C", "DE", "DH", "F", "GB", "HE"], polyNames = [], ptNames = ["A", "B", "C", "D", "E", "F", "G", "H"];
          const segments = [
            ...nl1.segments, ...nl2.segments,
            { id: 'seg:_link1', a: PA, b: PC, step: 2, cls: 'construction' },
            { id: 'seg:_link2', a: PB, b: PD, step: 2, cls: 'construction' }
          ];
          const polygons = [
            bar(x1(0), x1(a), 145, 7, 'pA', 1, 'A'), bar(x1(a), x1(b), 145, 7, 'pB', 1, 'B'),
            bar(x2(0), x2(c), 285, 7, 'pC', 2, 'A'), bar(x2(c), x2(d), 285, 7, 'pD', 2, 'B')
          ];
          const points = [], seenPt = new Set();
          const segPairs = [[P01, PA], [P01, PB], [P02, PC], [P02, PD], [PA, PB], [PC, PD]];
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const isA = (i === 0), isB = (i === 1);
              points.push({ id: 'pt:' + pk, key: isA ? 'A2' : (isB ? 'B2' : pk), label: pk, x: isA ? PA.x : (isB ? PB.x : pair[1].x), y: pair[1].y, draggable: isA || isB, step: i < 2 ? 1 : 2, dx: 0, dy: -16 });
            }
          });
          const pool = [PA, PB, PC, PD, P01, P02];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -15 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(x1(0), x1(b), 145, 6, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Poměr dílů na dvojité ose (VII.6): A=${a}, B=${b}, C=${c}, D=${d} ⇒ ${a}:${b} = ${c}:${d} (A·D = B·C = ${a * d})`,
            areaLegend: [{ group: 'A', label: `První část (A=${a}, C=${c})` }, { group: 'B', label: `Druhá část / celek (B=${b}, D=${d})` }, { group: 'C', label: `Jednotkový díl (${a})` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'VII.7': {
        defaults: { A2: { x: 190, y: 145 }, B2: { x: 350, y: 145 } },
        build(f) {
          const k = Math.max(2, Math.min(5, Math.round((f.A2.x - 58) / 36)));
          const m = Math.max(2, Math.min(4, Math.round((f.B2.x - 58) / 85)));
          const a = k, b = k * 2, c = k * m, d = b * m;
          const maxV = Math.max(16, d + 1);
          const nl1 = numberLine({ x0: 58, y: 145, maxVal: maxV, width: 444, step: 0, prefix: 'p1', title: 'A,B' });
          const nl2 = numberLine({ x0: 58, y: 285, maxVal: maxV, width: 444, step: 0, prefix: 'p2', title: 'C,D' });
          const x1 = nl1.xOf, x2 = nl2.xOf;
          const arcs = [
            ...jumpArcs({ xOf: x1, y: 145, startVal: 0, jumpLen: a, count: 2, dir: 'up', color: '#1B4F8C', step: 1, labelFn: () => `+${a}` }),
            ...jumpArcs({ xOf: x2, y: 285, startVal: 0, jumpLen: c, count: 2, dir: 'up', color: '#1E7680', step: 2, labelFn: () => `+${c}` }),
            ...jumpArcs({ xOf: x2, y: 285, startVal: 0, jumpLen: a, count: Math.min(8, Math.floor(c / a)), dir: 'down', color: '#B07D2B', step: 2, labelFn: () => `${a}`, h: 20 })
          ];
          const labels = [
            ...nl1.labels, ...nl2.labels,
            { x: 280, y: 375, text: `Společné měřítko os: A:B = ${a}:${b} = ${c}:${d} = C:D  |  A·D = ${a * d} = B·C`, size: 11.5, color: '#1B4F8C', weight: 700, step: 2 }
          ];
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const P01 = { x: x1(0), y: 145 }, PA = { x: x1(a), y: 145 }, PB = { x: x1(b), y: 145 };
          const P02 = { x: x2(0), y: 285 }, PC = { x: x2(c), y: 285 }, PD = { x: x2(d), y: 285 };
          const segNames = ["AB", "AE", "CD", "CF", "CG", "EB", "FD", "GF"], polyNames = [], ptNames = ["A", "B", "C", "D", "E", "F", "G"];
          const segments = [
            ...nl1.segments, ...nl2.segments,
            { id: 'seg:_link1', a: PA, b: PC, step: 2, cls: 'construction' },
            { id: 'seg:_link2', a: PB, b: PD, step: 2, cls: 'construction' }
          ];
          const polygons = [
            bar(x1(0), x1(a), 145, 7, 'pA', 1, 'A'), bar(x1(a), x1(b), 145, 7, 'pB', 1, 'B'),
            bar(x2(0), x2(c), 285, 7, 'pC', 2, 'A'), bar(x2(c), x2(d), 285, 7, 'pD', 2, 'B')
          ];
          const points = [], seenPt = new Set();
          const segPairs = [[P01, PA], [P01, PB], [P02, PC], [P02, PD], [PA, PB], [PC, PD]];
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const isA = (i === 0), isB = (i === 1);
              points.push({ id: 'pt:' + pk, key: isA ? 'A2' : (isB ? 'B2' : pk), label: pk, x: isA ? PA.x : (isB ? PB.x : pair[1].x), y: pair[1].y, draggable: isA || isB, step: i < 2 ? 1 : 2, dx: 0, dy: -16 });
            }
          });
          const pool = [PA, PB, PC, PD, P01, P02];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -15 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(x1(0), x1(b), 145, 6, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Poměr dílů na dvojité ose (VII.7): A=${a}, B=${b}, C=${c}, D=${d} ⇒ ${a}:${b} = ${c}:${d} (A·D = B·C = ${a * d})`,
            areaLegend: [{ group: 'A', label: `První část (A=${a}, C=${c})` }, { group: 'B', label: `Druhá část / celek (B=${b}, D=${d})` }, { group: 'C', label: `Jednotkový díl (${a})` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'VII.8': {
        defaults: { A2: { x: 190, y: 145 }, B2: { x: 350, y: 145 } },
        build(f) {
          const k = Math.max(2, Math.min(5, Math.round((f.A2.x - 58) / 36)));
          const m = Math.max(2, Math.min(4, Math.round((f.B2.x - 58) / 85)));
          const a = k, b = k * 2, c = k * m, d = b * m;
          const maxV = Math.max(16, d + 1);
          const nl1 = numberLine({ x0: 58, y: 145, maxVal: maxV, width: 444, step: 0, prefix: 'p1', title: 'A,B' });
          const nl2 = numberLine({ x0: 58, y: 285, maxVal: maxV, width: 444, step: 0, prefix: 'p2', title: 'C,D' });
          const x1 = nl1.xOf, x2 = nl2.xOf;
          const arcs = [
            ...jumpArcs({ xOf: x1, y: 145, startVal: 0, jumpLen: a, count: 2, dir: 'up', color: '#1B4F8C', step: 1, labelFn: () => `+${a}` }),
            ...jumpArcs({ xOf: x2, y: 285, startVal: 0, jumpLen: c, count: 2, dir: 'up', color: '#1E7680', step: 2, labelFn: () => `+${c}` }),
            ...jumpArcs({ xOf: x2, y: 285, startVal: 0, jumpLen: a, count: Math.min(8, Math.floor(c / a)), dir: 'down', color: '#B07D2B', step: 2, labelFn: () => `${a}`, h: 20 })
          ];
          const labels = [
            ...nl1.labels, ...nl2.labels,
            { x: 280, y: 375, text: `Společné měřítko os: A:B = ${a}:${b} = ${c}:${d} = C:D  |  A·D = ${a * d} = B·C`, size: 11.5, color: '#1B4F8C', weight: 700, step: 2 }
          ];
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const P01 = { x: x1(0), y: 145 }, PA = { x: x1(a), y: 145 }, PB = { x: x1(b), y: 145 };
          const P02 = { x: x2(0), y: 285 }, PC = { x: x2(c), y: 285 }, PD = { x: x2(d), y: 285 };
          const segNames = ["AB", "AE", "CD", "CF", "EB", "FD", "GH", "GK", "GM", "KH", "KN", "MK", "NH"], polyNames = [], ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "M", "N"];
          const segments = [
            ...nl1.segments, ...nl2.segments,
            { id: 'seg:_link1', a: PA, b: PC, step: 2, cls: 'construction' },
            { id: 'seg:_link2', a: PB, b: PD, step: 2, cls: 'construction' }
          ];
          const polygons = [
            bar(x1(0), x1(a), 145, 7, 'pA', 1, 'A'), bar(x1(a), x1(b), 145, 7, 'pB', 1, 'B'),
            bar(x2(0), x2(c), 285, 7, 'pC', 2, 'A'), bar(x2(c), x2(d), 285, 7, 'pD', 2, 'B')
          ];
          const points = [], seenPt = new Set();
          const segPairs = [[P01, PA], [P01, PB], [P02, PC], [P02, PD], [PA, PB], [PC, PD]];
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const isA = (i === 0), isB = (i === 1);
              points.push({ id: 'pt:' + pk, key: isA ? 'A2' : (isB ? 'B2' : pk), label: pk, x: isA ? PA.x : (isB ? PB.x : pair[1].x), y: pair[1].y, draggable: isA || isB, step: i < 2 ? 1 : 2, dx: 0, dy: -16 });
            }
          });
          const pool = [PA, PB, PC, PD, P01, P02];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -15 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(x1(0), x1(b), 145, 6, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Poměr dílů na dvojité ose (VII.8): A=${a}, B=${b}, C=${c}, D=${d} ⇒ ${a}:${b} = ${c}:${d} (A·D = B·C = ${a * d})`,
            areaLegend: [{ group: 'A', label: `První část (A=${a}, C=${c})` }, { group: 'B', label: `Druhá část / celek (B=${b}, D=${d})` }, { group: 'C', label: `Jednotkový díl (${a})` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'VII.9': {
        defaults: { A2: { x: 190, y: 145 }, B2: { x: 350, y: 145 } },
        build(f) {
          const k = Math.max(2, Math.min(5, Math.round((f.A2.x - 58) / 36)));
          const m = Math.max(2, Math.min(4, Math.round((f.B2.x - 58) / 85)));
          const a = k, b = k * 2, c = k * m, d = b * m;
          const maxV = Math.max(16, d + 1);
          const nl1 = numberLine({ x0: 58, y: 145, maxVal: maxV, width: 444, step: 0, prefix: 'p1', title: 'A,B' });
          const nl2 = numberLine({ x0: 58, y: 285, maxVal: maxV, width: 444, step: 0, prefix: 'p2', title: 'C,D' });
          const x1 = nl1.xOf, x2 = nl2.xOf;
          const arcs = [
            ...jumpArcs({ xOf: x1, y: 145, startVal: 0, jumpLen: a, count: 2, dir: 'up', color: '#1B4F8C', step: 1, labelFn: () => `+${a}` }),
            ...jumpArcs({ xOf: x2, y: 285, startVal: 0, jumpLen: c, count: 2, dir: 'up', color: '#1E7680', step: 2, labelFn: () => `+${c}` }),
            ...jumpArcs({ xOf: x2, y: 285, startVal: 0, jumpLen: a, count: Math.min(8, Math.floor(c / a)), dir: 'down', color: '#B07D2B', step: 2, labelFn: () => `${a}`, h: 20 })
          ];
          const labels = [
            ...nl1.labels, ...nl2.labels,
            { x: 280, y: 375, text: `Společné měřítko os: A:B = ${a}:${b} = ${c}:${d} = C:D  |  A·D = ${a * d} = B·C`, size: 11.5, color: '#1B4F8C', weight: 700, step: 2 }
          ];
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const P01 = { x: x1(0), y: 145 }, PA = { x: x1(a), y: 145 }, PB = { x: x1(b), y: 145 };
          const P02 = { x: x2(0), y: 285 }, PC = { x: x2(c), y: 285 }, PD = { x: x2(d), y: 285 };
          const segNames = ["A", "BC", "BG", "D", "EF", "EH", "GC", "HF"], polyNames = [], ptNames = ["A", "B", "C", "D", "E", "F", "G", "H"];
          const segments = [
            ...nl1.segments, ...nl2.segments,
            { id: 'seg:_link1', a: PA, b: PC, step: 2, cls: 'construction' },
            { id: 'seg:_link2', a: PB, b: PD, step: 2, cls: 'construction' }
          ];
          const polygons = [
            bar(x1(0), x1(a), 145, 7, 'pA', 1, 'A'), bar(x1(a), x1(b), 145, 7, 'pB', 1, 'B'),
            bar(x2(0), x2(c), 285, 7, 'pC', 2, 'A'), bar(x2(c), x2(d), 285, 7, 'pD', 2, 'B')
          ];
          const points = [], seenPt = new Set();
          const segPairs = [[P01, PA], [P01, PB], [P02, PC], [P02, PD], [PA, PB], [PC, PD]];
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const isA = (i === 0), isB = (i === 1);
              points.push({ id: 'pt:' + pk, key: isA ? 'A2' : (isB ? 'B2' : pk), label: pk, x: isA ? PA.x : (isB ? PB.x : pair[1].x), y: pair[1].y, draggable: isA || isB, step: i < 2 ? 1 : 2, dx: 0, dy: -16 });
            }
          });
          const pool = [PA, PB, PC, PD, P01, P02];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -15 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(x1(0), x1(b), 145, 6, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Poměr dílů na dvojité ose (VII.9): A=${a}, B=${b}, C=${c}, D=${d} ⇒ ${a}:${b} = ${c}:${d} (A·D = B·C = ${a * d})`,
            areaLegend: [{ group: 'A', label: `První část (A=${a}, C=${c})` }, { group: 'B', label: `Druhá část / celek (B=${b}, D=${d})` }, { group: 'C', label: `Jednotkový díl (${a})` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'VII.10': {
        defaults: { A2: { x: 190, y: 145 }, B2: { x: 350, y: 145 } },
        build(f) {
          const k = Math.max(2, Math.min(5, Math.round((f.A2.x - 58) / 36)));
          const m = Math.max(2, Math.min(4, Math.round((f.B2.x - 58) / 85)));
          const a = k, b = k * 2, c = k * m, d = b * m;
          const maxV = Math.max(16, d + 1);
          const nl1 = numberLine({ x0: 58, y: 145, maxVal: maxV, width: 444, step: 0, prefix: 'p1', title: 'A,B' });
          const nl2 = numberLine({ x0: 58, y: 285, maxVal: maxV, width: 444, step: 0, prefix: 'p2', title: 'C,D' });
          const x1 = nl1.xOf, x2 = nl2.xOf;
          const arcs = [
            ...jumpArcs({ xOf: x1, y: 145, startVal: 0, jumpLen: a, count: 2, dir: 'up', color: '#1B4F8C', step: 1, labelFn: () => `+${a}` }),
            ...jumpArcs({ xOf: x2, y: 285, startVal: 0, jumpLen: c, count: 2, dir: 'up', color: '#1E7680', step: 2, labelFn: () => `+${c}` }),
            ...jumpArcs({ xOf: x2, y: 285, startVal: 0, jumpLen: a, count: Math.min(8, Math.floor(c / a)), dir: 'down', color: '#B07D2B', step: 2, labelFn: () => `${a}`, h: 20 })
          ];
          const labels = [
            ...nl1.labels, ...nl2.labels,
            { x: 280, y: 375, text: `Společné měřítko os: A:B = ${a}:${b} = ${c}:${d} = C:D  |  A·D = ${a * d} = B·C`, size: 11.5, color: '#1B4F8C', weight: 700, step: 2 }
          ];
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const P01 = { x: x1(0), y: 145 }, PA = { x: x1(a), y: 145 }, PB = { x: x1(b), y: 145 };
          const P02 = { x: x2(0), y: 285 }, PC = { x: x2(c), y: 285 }, PD = { x: x2(d), y: 285 };
          const segNames = ["AB", "AG", "C", "DE", "DH", "F", "GB", "HE"], polyNames = [], ptNames = ["A", "B", "C", "D", "E", "F", "G", "H"];
          const segments = [
            ...nl1.segments, ...nl2.segments,
            { id: 'seg:_link1', a: PA, b: PC, step: 2, cls: 'construction' },
            { id: 'seg:_link2', a: PB, b: PD, step: 2, cls: 'construction' }
          ];
          const polygons = [
            bar(x1(0), x1(a), 145, 7, 'pA', 1, 'A'), bar(x1(a), x1(b), 145, 7, 'pB', 1, 'B'),
            bar(x2(0), x2(c), 285, 7, 'pC', 2, 'A'), bar(x2(c), x2(d), 285, 7, 'pD', 2, 'B')
          ];
          const points = [], seenPt = new Set();
          const segPairs = [[P01, PA], [P01, PB], [P02, PC], [P02, PD], [PA, PB], [PC, PD]];
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const isA = (i === 0), isB = (i === 1);
              points.push({ id: 'pt:' + pk, key: isA ? 'A2' : (isB ? 'B2' : pk), label: pk, x: isA ? PA.x : (isB ? PB.x : pair[1].x), y: pair[1].y, draggable: isA || isB, step: i < 2 ? 1 : 2, dx: 0, dy: -16 });
            }
          });
          const pool = [PA, PB, PC, PD, P01, P02];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -15 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(x1(0), x1(b), 145, 6, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Poměr dílů na dvojité ose (VII.10): A=${a}, B=${b}, C=${c}, D=${d} ⇒ ${a}:${b} = ${c}:${d} (A·D = B·C = ${a * d})`,
            areaLegend: [{ group: 'A', label: `První část (A=${a}, C=${c})` }, { group: 'B', label: `Druhá část / celek (B=${b}, D=${d})` }, { group: 'C', label: `Jednotkový díl (${a})` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'VII.11': {
        defaults: { A2: { x: 190, y: 145 }, B2: { x: 350, y: 145 } },
        build(f) {
          const k = Math.max(2, Math.min(5, Math.round((f.A2.x - 58) / 36)));
          const m = Math.max(2, Math.min(4, Math.round((f.B2.x - 58) / 85)));
          const a = k, b = k * 2, c = k * m, d = b * m;
          const maxV = Math.max(16, d + 1);
          const nl1 = numberLine({ x0: 58, y: 145, maxVal: maxV, width: 444, step: 0, prefix: 'p1', title: 'A,B' });
          const nl2 = numberLine({ x0: 58, y: 285, maxVal: maxV, width: 444, step: 0, prefix: 'p2', title: 'C,D' });
          const x1 = nl1.xOf, x2 = nl2.xOf;
          const arcs = [
            ...jumpArcs({ xOf: x1, y: 145, startVal: 0, jumpLen: a, count: 2, dir: 'up', color: '#1B4F8C', step: 1, labelFn: () => `+${a}` }),
            ...jumpArcs({ xOf: x2, y: 285, startVal: 0, jumpLen: c, count: 2, dir: 'up', color: '#1E7680', step: 2, labelFn: () => `+${c}` }),
            ...jumpArcs({ xOf: x2, y: 285, startVal: 0, jumpLen: a, count: Math.min(8, Math.floor(c / a)), dir: 'down', color: '#B07D2B', step: 2, labelFn: () => `${a}`, h: 20 })
          ];
          const labels = [
            ...nl1.labels, ...nl2.labels,
            { x: 280, y: 375, text: `Společné měřítko os: A:B = ${a}:${b} = ${c}:${d} = C:D  |  A·D = ${a * d} = B·C`, size: 11.5, color: '#1B4F8C', weight: 700, step: 2 }
          ];
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const P01 = { x: x1(0), y: 145 }, PA = { x: x1(a), y: 145 }, PB = { x: x1(b), y: 145 };
          const P02 = { x: x2(0), y: 285 }, PC = { x: x2(c), y: 285 }, PD = { x: x2(d), y: 285 };
          const segNames = ["AB", "AE", "CD", "CF", "EB", "FD"], polyNames = [], ptNames = ["A", "B", "C", "D", "E", "F"];
          const segments = [
            ...nl1.segments, ...nl2.segments,
            { id: 'seg:_link1', a: PA, b: PC, step: 2, cls: 'construction' },
            { id: 'seg:_link2', a: PB, b: PD, step: 2, cls: 'construction' }
          ];
          const polygons = [
            bar(x1(0), x1(a), 145, 7, 'pA', 1, 'A'), bar(x1(a), x1(b), 145, 7, 'pB', 1, 'B'),
            bar(x2(0), x2(c), 285, 7, 'pC', 2, 'A'), bar(x2(c), x2(d), 285, 7, 'pD', 2, 'B')
          ];
          const points = [], seenPt = new Set();
          const segPairs = [[P01, PA], [P01, PB], [P02, PC], [P02, PD], [PA, PB], [PC, PD]];
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const isA = (i === 0), isB = (i === 1);
              points.push({ id: 'pt:' + pk, key: isA ? 'A2' : (isB ? 'B2' : pk), label: pk, x: isA ? PA.x : (isB ? PB.x : pair[1].x), y: pair[1].y, draggable: isA || isB, step: i < 2 ? 1 : 2, dx: 0, dy: -16 });
            }
          });
          const pool = [PA, PB, PC, PD, P01, P02];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -15 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(x1(0), x1(b), 145, 6, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Poměr dílů na dvojité ose (VII.11): A=${a}, B=${b}, C=${c}, D=${d} ⇒ ${a}:${b} = ${c}:${d} (A·D = B·C = ${a * d})`,
            areaLegend: [{ group: 'A', label: `První část (A=${a}, C=${c})` }, { group: 'B', label: `Druhá část / celek (B=${b}, D=${d})` }, { group: 'C', label: `Jednotkový díl (${a})` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'VII.12': {
        defaults: { A2: { x: 190, y: 145 }, B2: { x: 350, y: 145 } },
        build(f) {
          const k = Math.max(2, Math.min(5, Math.round((f.A2.x - 58) / 36)));
          const m = Math.max(2, Math.min(4, Math.round((f.B2.x - 58) / 85)));
          const a = k, b = k * 2, c = k * m, d = b * m;
          const maxV = Math.max(16, d + 1);
          const nl1 = numberLine({ x0: 58, y: 145, maxVal: maxV, width: 444, step: 0, prefix: 'p1', title: 'A,B' });
          const nl2 = numberLine({ x0: 58, y: 285, maxVal: maxV, width: 444, step: 0, prefix: 'p2', title: 'C,D' });
          const x1 = nl1.xOf, x2 = nl2.xOf;
          const arcs = [
            ...jumpArcs({ xOf: x1, y: 145, startVal: 0, jumpLen: a, count: 2, dir: 'up', color: '#1B4F8C', step: 1, labelFn: () => `+${a}` }),
            ...jumpArcs({ xOf: x2, y: 285, startVal: 0, jumpLen: c, count: 2, dir: 'up', color: '#1E7680', step: 2, labelFn: () => `+${c}` }),
            ...jumpArcs({ xOf: x2, y: 285, startVal: 0, jumpLen: a, count: Math.min(8, Math.floor(c / a)), dir: 'down', color: '#B07D2B', step: 2, labelFn: () => `${a}`, h: 20 })
          ];
          const labels = [
            ...nl1.labels, ...nl2.labels,
            { x: 280, y: 375, text: `Společné měřítko os: A:B = ${a}:${b} = ${c}:${d} = C:D  |  A·D = ${a * d} = B·C`, size: 11.5, color: '#1B4F8C', weight: 700, step: 2 }
          ];
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const P01 = { x: x1(0), y: 145 }, PA = { x: x1(a), y: 145 }, PB = { x: x1(b), y: 145 };
          const P02 = { x: x2(0), y: 285 }, PC = { x: x2(c), y: 285 }, PD = { x: x2(d), y: 285 };
          const segNames = ["A", "B", "C", "D"], polyNames = [], ptNames = ["A", "B", "C", "D"];
          const segments = [
            ...nl1.segments, ...nl2.segments,
            { id: 'seg:_link1', a: PA, b: PC, step: 2, cls: 'construction' },
            { id: 'seg:_link2', a: PB, b: PD, step: 2, cls: 'construction' }
          ];
          const polygons = [
            bar(x1(0), x1(a), 145, 7, 'pA', 1, 'A'), bar(x1(a), x1(b), 145, 7, 'pB', 1, 'B'),
            bar(x2(0), x2(c), 285, 7, 'pC', 2, 'A'), bar(x2(c), x2(d), 285, 7, 'pD', 2, 'B')
          ];
          const points = [], seenPt = new Set();
          const segPairs = [[P01, PA], [P01, PB], [P02, PC], [P02, PD], [PA, PB], [PC, PD]];
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const isA = (i === 0), isB = (i === 1);
              points.push({ id: 'pt:' + pk, key: isA ? 'A2' : (isB ? 'B2' : pk), label: pk, x: isA ? PA.x : (isB ? PB.x : pair[1].x), y: pair[1].y, draggable: isA || isB, step: i < 2 ? 1 : 2, dx: 0, dy: -16 });
            }
          });
          const pool = [PA, PB, PC, PD, P01, P02];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -15 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(x1(0), x1(b), 145, 6, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Poměr dílů na dvojité ose (VII.12): A=${a}, B=${b}, C=${c}, D=${d} ⇒ ${a}:${b} = ${c}:${d} (A·D = B·C = ${a * d})`,
            areaLegend: [{ group: 'A', label: `První část (A=${a}, C=${c})` }, { group: 'B', label: `Druhá část / celek (B=${b}, D=${d})` }, { group: 'C', label: `Jednotkový díl (${a})` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'VII.13': {
        defaults: { A2: { x: 190, y: 145 }, B2: { x: 350, y: 145 } },
        build(f) {
          const k = Math.max(2, Math.min(5, Math.round((f.A2.x - 58) / 36)));
          const m = Math.max(2, Math.min(4, Math.round((f.B2.x - 58) / 85)));
          const a = k, b = k * 2, c = k * m, d = b * m;
          const maxV = Math.max(16, d + 1);
          const nl1 = numberLine({ x0: 58, y: 145, maxVal: maxV, width: 444, step: 0, prefix: 'p1', title: 'A,B' });
          const nl2 = numberLine({ x0: 58, y: 285, maxVal: maxV, width: 444, step: 0, prefix: 'p2', title: 'C,D' });
          const x1 = nl1.xOf, x2 = nl2.xOf;
          const arcs = [
            ...jumpArcs({ xOf: x1, y: 145, startVal: 0, jumpLen: a, count: 2, dir: 'up', color: '#1B4F8C', step: 1, labelFn: () => `+${a}` }),
            ...jumpArcs({ xOf: x2, y: 285, startVal: 0, jumpLen: c, count: 2, dir: 'up', color: '#1E7680', step: 2, labelFn: () => `+${c}` }),
            ...jumpArcs({ xOf: x2, y: 285, startVal: 0, jumpLen: a, count: Math.min(8, Math.floor(c / a)), dir: 'down', color: '#B07D2B', step: 2, labelFn: () => `${a}`, h: 20 })
          ];
          const labels = [
            ...nl1.labels, ...nl2.labels,
            { x: 280, y: 375, text: `Společné měřítko os: A:B = ${a}:${b} = ${c}:${d} = C:D  |  A·D = ${a * d} = B·C`, size: 11.5, color: '#1B4F8C', weight: 700, step: 2 }
          ];
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const P01 = { x: x1(0), y: 145 }, PA = { x: x1(a), y: 145 }, PB = { x: x1(b), y: 145 };
          const P02 = { x: x2(0), y: 285 }, PC = { x: x2(c), y: 285 }, PD = { x: x2(d), y: 285 };
          const segNames = ["A", "B", "C", "D"], polyNames = [], ptNames = ["A", "B", "C", "D"];
          const segments = [
            ...nl1.segments, ...nl2.segments,
            { id: 'seg:_link1', a: PA, b: PC, step: 2, cls: 'construction' },
            { id: 'seg:_link2', a: PB, b: PD, step: 2, cls: 'construction' }
          ];
          const polygons = [
            bar(x1(0), x1(a), 145, 7, 'pA', 1, 'A'), bar(x1(a), x1(b), 145, 7, 'pB', 1, 'B'),
            bar(x2(0), x2(c), 285, 7, 'pC', 2, 'A'), bar(x2(c), x2(d), 285, 7, 'pD', 2, 'B')
          ];
          const points = [], seenPt = new Set();
          const segPairs = [[P01, PA], [P01, PB], [P02, PC], [P02, PD], [PA, PB], [PC, PD]];
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const isA = (i === 0), isB = (i === 1);
              points.push({ id: 'pt:' + pk, key: isA ? 'A2' : (isB ? 'B2' : pk), label: pk, x: isA ? PA.x : (isB ? PB.x : pair[1].x), y: pair[1].y, draggable: isA || isB, step: i < 2 ? 1 : 2, dx: 0, dy: -16 });
            }
          });
          const pool = [PA, PB, PC, PD, P01, P02];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -15 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(x1(0), x1(b), 145, 6, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Poměr dílů na dvojité ose (VII.13): A=${a}, B=${b}, C=${c}, D=${d} ⇒ ${a}:${b} = ${c}:${d} (A·D = B·C = ${a * d})`,
            areaLegend: [{ group: 'A', label: `První část (A=${a}, C=${c})` }, { group: 'B', label: `Druhá část / celek (B=${b}, D=${d})` }, { group: 'C', label: `Jednotkový díl (${a})` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'VII.14': {
        defaults: { A2: { x: 190, y: 145 }, B2: { x: 350, y: 145 } },
        build(f) {
          const k = Math.max(2, Math.min(5, Math.round((f.A2.x - 58) / 36)));
          const m = Math.max(2, Math.min(4, Math.round((f.B2.x - 58) / 85)));
          const a = k, b = k * 2, c = k * m, d = b * m;
          const maxV = Math.max(16, d + 1);
          const nl1 = numberLine({ x0: 58, y: 145, maxVal: maxV, width: 444, step: 0, prefix: 'p1', title: 'A,B' });
          const nl2 = numberLine({ x0: 58, y: 285, maxVal: maxV, width: 444, step: 0, prefix: 'p2', title: 'C,D' });
          const x1 = nl1.xOf, x2 = nl2.xOf;
          const arcs = [
            ...jumpArcs({ xOf: x1, y: 145, startVal: 0, jumpLen: a, count: 2, dir: 'up', color: '#1B4F8C', step: 1, labelFn: () => `+${a}` }),
            ...jumpArcs({ xOf: x2, y: 285, startVal: 0, jumpLen: c, count: 2, dir: 'up', color: '#1E7680', step: 2, labelFn: () => `+${c}` }),
            ...jumpArcs({ xOf: x2, y: 285, startVal: 0, jumpLen: a, count: Math.min(8, Math.floor(c / a)), dir: 'down', color: '#B07D2B', step: 2, labelFn: () => `${a}`, h: 20 })
          ];
          const labels = [
            ...nl1.labels, ...nl2.labels,
            { x: 280, y: 375, text: `Společné měřítko os: A:B = ${a}:${b} = ${c}:${d} = C:D  |  A·D = ${a * d} = B·C`, size: 11.5, color: '#1B4F8C', weight: 700, step: 2 }
          ];
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const P01 = { x: x1(0), y: 145 }, PA = { x: x1(a), y: 145 }, PB = { x: x1(b), y: 145 };
          const P02 = { x: x2(0), y: 285 }, PC = { x: x2(c), y: 285 }, PD = { x: x2(d), y: 285 };
          const segNames = ["A", "B", "C", "D", "E", "F"], polyNames = [], ptNames = ["A", "B", "C", "D", "E", "F"];
          const segments = [
            ...nl1.segments, ...nl2.segments,
            { id: 'seg:_link1', a: PA, b: PC, step: 2, cls: 'construction' },
            { id: 'seg:_link2', a: PB, b: PD, step: 2, cls: 'construction' }
          ];
          const polygons = [
            bar(x1(0), x1(a), 145, 7, 'pA', 1, 'A'), bar(x1(a), x1(b), 145, 7, 'pB', 1, 'B'),
            bar(x2(0), x2(c), 285, 7, 'pC', 2, 'A'), bar(x2(c), x2(d), 285, 7, 'pD', 2, 'B')
          ];
          const points = [], seenPt = new Set();
          const segPairs = [[P01, PA], [P01, PB], [P02, PC], [P02, PD], [PA, PB], [PC, PD]];
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const isA = (i === 0), isB = (i === 1);
              points.push({ id: 'pt:' + pk, key: isA ? 'A2' : (isB ? 'B2' : pk), label: pk, x: isA ? PA.x : (isB ? PB.x : pair[1].x), y: pair[1].y, draggable: isA || isB, step: i < 2 ? 1 : 2, dx: 0, dy: -16 });
            }
          });
          const pool = [PA, PB, PC, PD, P01, P02];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -15 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(x1(0), x1(b), 145, 6, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Poměr dílů na dvojité ose (VII.14): A=${a}, B=${b}, C=${c}, D=${d} ⇒ ${a}:${b} = ${c}:${d} (A·D = B·C = ${a * d})`,
            areaLegend: [{ group: 'A', label: `První část (A=${a}, C=${c})` }, { group: 'B', label: `Druhá část / celek (B=${b}, D=${d})` }, { group: 'C', label: `Jednotkový díl (${a})` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'VII.15': {
        defaults: { A2: { x: 190, y: 145 }, B2: { x: 350, y: 145 } },
        build(f) {
          const k = Math.max(2, Math.min(5, Math.round((f.A2.x - 58) / 36)));
          const m = Math.max(2, Math.min(4, Math.round((f.B2.x - 58) / 85)));
          const a = k, b = k * 2, c = k * m, d = b * m;
          const maxV = Math.max(16, d + 1);
          const nl1 = numberLine({ x0: 58, y: 145, maxVal: maxV, width: 444, step: 0, prefix: 'p1', title: 'A,B' });
          const nl2 = numberLine({ x0: 58, y: 285, maxVal: maxV, width: 444, step: 0, prefix: 'p2', title: 'C,D' });
          const x1 = nl1.xOf, x2 = nl2.xOf;
          const arcs = [
            ...jumpArcs({ xOf: x1, y: 145, startVal: 0, jumpLen: a, count: 2, dir: 'up', color: '#1B4F8C', step: 1, labelFn: () => `+${a}` }),
            ...jumpArcs({ xOf: x2, y: 285, startVal: 0, jumpLen: c, count: 2, dir: 'up', color: '#1E7680', step: 2, labelFn: () => `+${c}` }),
            ...jumpArcs({ xOf: x2, y: 285, startVal: 0, jumpLen: a, count: Math.min(8, Math.floor(c / a)), dir: 'down', color: '#B07D2B', step: 2, labelFn: () => `${a}`, h: 20 })
          ];
          const labels = [
            ...nl1.labels, ...nl2.labels,
            { x: 280, y: 375, text: `Společné měřítko os: A:B = ${a}:${b} = ${c}:${d} = C:D  |  A·D = ${a * d} = B·C`, size: 11.5, color: '#1B4F8C', weight: 700, step: 2 }
          ];
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const P01 = { x: x1(0), y: 145 }, PA = { x: x1(a), y: 145 }, PB = { x: x1(b), y: 145 };
          const P02 = { x: x2(0), y: 285 }, PC = { x: x2(c), y: 285 }, PD = { x: x2(d), y: 285 };
          const segNames = ["A", "BC", "BG", "D", "EF", "EK", "GH", "HC", "KL", "LF"], polyNames = [], ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L"];
          const segments = [
            ...nl1.segments, ...nl2.segments,
            { id: 'seg:_link1', a: PA, b: PC, step: 2, cls: 'construction' },
            { id: 'seg:_link2', a: PB, b: PD, step: 2, cls: 'construction' }
          ];
          const polygons = [
            bar(x1(0), x1(a), 145, 7, 'pA', 1, 'A'), bar(x1(a), x1(b), 145, 7, 'pB', 1, 'B'),
            bar(x2(0), x2(c), 285, 7, 'pC', 2, 'A'), bar(x2(c), x2(d), 285, 7, 'pD', 2, 'B')
          ];
          const points = [], seenPt = new Set();
          const segPairs = [[P01, PA], [P01, PB], [P02, PC], [P02, PD], [PA, PB], [PC, PD]];
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const isA = (i === 0), isB = (i === 1);
              points.push({ id: 'pt:' + pk, key: isA ? 'A2' : (isB ? 'B2' : pk), label: pk, x: isA ? PA.x : (isB ? PB.x : pair[1].x), y: pair[1].y, draggable: isA || isB, step: i < 2 ? 1 : 2, dx: 0, dy: -16 });
            }
          });
          const pool = [PA, PB, PC, PD, P01, P02];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -15 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(x1(0), x1(b), 145, 6, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Poměr dílů na dvojité ose (VII.15): A=${a}, B=${b}, C=${c}, D=${d} ⇒ ${a}:${b} = ${c}:${d} (A·D = B·C = ${a * d})`,
            areaLegend: [{ group: 'A', label: `První část (A=${a}, C=${c})` }, { group: 'B', label: `Druhá část / celek (B=${b}, D=${d})` }, { group: 'C', label: `Jednotkový díl (${a})` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'VII.16': {
        defaults: { A2: { x: 190, y: 145 }, B2: { x: 350, y: 145 } },
        build(f) {
          const k = Math.max(2, Math.min(5, Math.round((f.A2.x - 58) / 36)));
          const m = Math.max(2, Math.min(4, Math.round((f.B2.x - 58) / 85)));
          const a = k, b = k * 2, c = k * m, d = b * m;
          const maxV = Math.max(16, d + 1);
          const nl1 = numberLine({ x0: 58, y: 145, maxVal: maxV, width: 444, step: 0, prefix: 'p1', title: 'A,B' });
          const nl2 = numberLine({ x0: 58, y: 285, maxVal: maxV, width: 444, step: 0, prefix: 'p2', title: 'C,D' });
          const x1 = nl1.xOf, x2 = nl2.xOf;
          const arcs = [
            ...jumpArcs({ xOf: x1, y: 145, startVal: 0, jumpLen: a, count: 2, dir: 'up', color: '#1B4F8C', step: 1, labelFn: () => `+${a}` }),
            ...jumpArcs({ xOf: x2, y: 285, startVal: 0, jumpLen: c, count: 2, dir: 'up', color: '#1E7680', step: 2, labelFn: () => `+${c}` }),
            ...jumpArcs({ xOf: x2, y: 285, startVal: 0, jumpLen: a, count: Math.min(8, Math.floor(c / a)), dir: 'down', color: '#B07D2B', step: 2, labelFn: () => `${a}`, h: 20 })
          ];
          const labels = [
            ...nl1.labels, ...nl2.labels,
            { x: 280, y: 375, text: `Společné měřítko os: A:B = ${a}:${b} = ${c}:${d} = C:D  |  A·D = ${a * d} = B·C`, size: 11.5, color: '#1B4F8C', weight: 700, step: 2 }
          ];
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const P01 = { x: x1(0), y: 145 }, PA = { x: x1(a), y: 145 }, PB = { x: x1(b), y: 145 };
          const P02 = { x: x2(0), y: 285 }, PC = { x: x2(c), y: 285 }, PD = { x: x2(d), y: 285 };
          const segNames = ["A", "B", "C", "D", "E"], polyNames = [], ptNames = ["A", "B", "C", "D", "E"];
          const segments = [
            ...nl1.segments, ...nl2.segments,
            { id: 'seg:_link1', a: PA, b: PC, step: 2, cls: 'construction' },
            { id: 'seg:_link2', a: PB, b: PD, step: 2, cls: 'construction' }
          ];
          const polygons = [
            bar(x1(0), x1(a), 145, 7, 'pA', 1, 'A'), bar(x1(a), x1(b), 145, 7, 'pB', 1, 'B'),
            bar(x2(0), x2(c), 285, 7, 'pC', 2, 'A'), bar(x2(c), x2(d), 285, 7, 'pD', 2, 'B')
          ];
          const points = [], seenPt = new Set();
          const segPairs = [[P01, PA], [P01, PB], [P02, PC], [P02, PD], [PA, PB], [PC, PD]];
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const isA = (i === 0), isB = (i === 1);
              points.push({ id: 'pt:' + pk, key: isA ? 'A2' : (isB ? 'B2' : pk), label: pk, x: isA ? PA.x : (isB ? PB.x : pair[1].x), y: pair[1].y, draggable: isA || isB, step: i < 2 ? 1 : 2, dx: 0, dy: -16 });
            }
          });
          const pool = [PA, PB, PC, PD, P01, P02];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -15 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(x1(0), x1(b), 145, 6, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Poměr dílů na dvojité ose (VII.16): A=${a}, B=${b}, C=${c}, D=${d} ⇒ ${a}:${b} = ${c}:${d} (A·D = B·C = ${a * d})`,
            areaLegend: [{ group: 'A', label: `První část (A=${a}, C=${c})` }, { group: 'B', label: `Druhá část / celek (B=${b}, D=${d})` }, { group: 'C', label: `Jednotkový díl (${a})` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'VII.17': {
        defaults: { A2: { x: 190, y: 145 }, B2: { x: 350, y: 145 } },
        build(f) {
          const k = Math.max(2, Math.min(5, Math.round((f.A2.x - 58) / 36)));
          const m = Math.max(2, Math.min(4, Math.round((f.B2.x - 58) / 85)));
          const a = k, b = k * 2, c = k * m, d = b * m;
          const maxV = Math.max(16, d + 1);
          const nl1 = numberLine({ x0: 58, y: 145, maxVal: maxV, width: 444, step: 0, prefix: 'p1', title: 'A,B' });
          const nl2 = numberLine({ x0: 58, y: 285, maxVal: maxV, width: 444, step: 0, prefix: 'p2', title: 'C,D' });
          const x1 = nl1.xOf, x2 = nl2.xOf;
          const arcs = [
            ...jumpArcs({ xOf: x1, y: 145, startVal: 0, jumpLen: a, count: 2, dir: 'up', color: '#1B4F8C', step: 1, labelFn: () => `+${a}` }),
            ...jumpArcs({ xOf: x2, y: 285, startVal: 0, jumpLen: c, count: 2, dir: 'up', color: '#1E7680', step: 2, labelFn: () => `+${c}` }),
            ...jumpArcs({ xOf: x2, y: 285, startVal: 0, jumpLen: a, count: Math.min(8, Math.floor(c / a)), dir: 'down', color: '#B07D2B', step: 2, labelFn: () => `${a}`, h: 20 })
          ];
          const labels = [
            ...nl1.labels, ...nl2.labels,
            { x: 280, y: 375, text: `Společné měřítko os: A:B = ${a}:${b} = ${c}:${d} = C:D  |  A·D = ${a * d} = B·C`, size: 11.5, color: '#1B4F8C', weight: 700, step: 2 }
          ];
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const P01 = { x: x1(0), y: 145 }, PA = { x: x1(a), y: 145 }, PB = { x: x1(b), y: 145 };
          const P02 = { x: x2(0), y: 285 }, PC = { x: x2(c), y: 285 }, PD = { x: x2(d), y: 285 };
          const segNames = ["A", "B", "C", "D", "E", "F"], polyNames = [], ptNames = ["A", "B", "C", "D", "E", "F"];
          const segments = [
            ...nl1.segments, ...nl2.segments,
            { id: 'seg:_link1', a: PA, b: PC, step: 2, cls: 'construction' },
            { id: 'seg:_link2', a: PB, b: PD, step: 2, cls: 'construction' }
          ];
          const polygons = [
            bar(x1(0), x1(a), 145, 7, 'pA', 1, 'A'), bar(x1(a), x1(b), 145, 7, 'pB', 1, 'B'),
            bar(x2(0), x2(c), 285, 7, 'pC', 2, 'A'), bar(x2(c), x2(d), 285, 7, 'pD', 2, 'B')
          ];
          const points = [], seenPt = new Set();
          const segPairs = [[P01, PA], [P01, PB], [P02, PC], [P02, PD], [PA, PB], [PC, PD]];
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const isA = (i === 0), isB = (i === 1);
              points.push({ id: 'pt:' + pk, key: isA ? 'A2' : (isB ? 'B2' : pk), label: pk, x: isA ? PA.x : (isB ? PB.x : pair[1].x), y: pair[1].y, draggable: isA || isB, step: i < 2 ? 1 : 2, dx: 0, dy: -16 });
            }
          });
          const pool = [PA, PB, PC, PD, P01, P02];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -15 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(x1(0), x1(b), 145, 6, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Poměr dílů na dvojité ose (VII.17): A=${a}, B=${b}, C=${c}, D=${d} ⇒ ${a}:${b} = ${c}:${d} (A·D = B·C = ${a * d})`,
            areaLegend: [{ group: 'A', label: `První část (A=${a}, C=${c})` }, { group: 'B', label: `Druhá část / celek (B=${b}, D=${d})` }, { group: 'C', label: `Jednotkový díl (${a})` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'VII.18': {
        defaults: { A2: { x: 190, y: 145 }, B2: { x: 350, y: 145 } },
        build(f) {
          const k = Math.max(2, Math.min(5, Math.round((f.A2.x - 58) / 36)));
          const m = Math.max(2, Math.min(4, Math.round((f.B2.x - 58) / 85)));
          const a = k, b = k * 2, c = k * m, d = b * m;
          const maxV = Math.max(16, d + 1);
          const nl1 = numberLine({ x0: 58, y: 145, maxVal: maxV, width: 444, step: 0, prefix: 'p1', title: 'A,B' });
          const nl2 = numberLine({ x0: 58, y: 285, maxVal: maxV, width: 444, step: 0, prefix: 'p2', title: 'C,D' });
          const x1 = nl1.xOf, x2 = nl2.xOf;
          const arcs = [
            ...jumpArcs({ xOf: x1, y: 145, startVal: 0, jumpLen: a, count: 2, dir: 'up', color: '#1B4F8C', step: 1, labelFn: () => `+${a}` }),
            ...jumpArcs({ xOf: x2, y: 285, startVal: 0, jumpLen: c, count: 2, dir: 'up', color: '#1E7680', step: 2, labelFn: () => `+${c}` }),
            ...jumpArcs({ xOf: x2, y: 285, startVal: 0, jumpLen: a, count: Math.min(8, Math.floor(c / a)), dir: 'down', color: '#B07D2B', step: 2, labelFn: () => `${a}`, h: 20 })
          ];
          const labels = [
            ...nl1.labels, ...nl2.labels,
            { x: 280, y: 375, text: `Společné měřítko os: A:B = ${a}:${b} = ${c}:${d} = C:D  |  A·D = ${a * d} = B·C`, size: 11.5, color: '#1B4F8C', weight: 700, step: 2 }
          ];
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const P01 = { x: x1(0), y: 145 }, PA = { x: x1(a), y: 145 }, PB = { x: x1(b), y: 145 };
          const P02 = { x: x2(0), y: 285 }, PC = { x: x2(c), y: 285 }, PD = { x: x2(d), y: 285 };
          const segNames = ["A", "B", "C", "D", "E"], polyNames = [], ptNames = ["A", "B", "C", "D", "E"];
          const segments = [
            ...nl1.segments, ...nl2.segments,
            { id: 'seg:_link1', a: PA, b: PC, step: 2, cls: 'construction' },
            { id: 'seg:_link2', a: PB, b: PD, step: 2, cls: 'construction' }
          ];
          const polygons = [
            bar(x1(0), x1(a), 145, 7, 'pA', 1, 'A'), bar(x1(a), x1(b), 145, 7, 'pB', 1, 'B'),
            bar(x2(0), x2(c), 285, 7, 'pC', 2, 'A'), bar(x2(c), x2(d), 285, 7, 'pD', 2, 'B')
          ];
          const points = [], seenPt = new Set();
          const segPairs = [[P01, PA], [P01, PB], [P02, PC], [P02, PD], [PA, PB], [PC, PD]];
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const isA = (i === 0), isB = (i === 1);
              points.push({ id: 'pt:' + pk, key: isA ? 'A2' : (isB ? 'B2' : pk), label: pk, x: isA ? PA.x : (isB ? PB.x : pair[1].x), y: pair[1].y, draggable: isA || isB, step: i < 2 ? 1 : 2, dx: 0, dy: -16 });
            }
          });
          const pool = [PA, PB, PC, PD, P01, P02];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -15 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(x1(0), x1(b), 145, 6, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Poměr dílů na dvojité ose (VII.18): A=${a}, B=${b}, C=${c}, D=${d} ⇒ ${a}:${b} = ${c}:${d} (A·D = B·C = ${a * d})`,
            areaLegend: [{ group: 'A', label: `První část (A=${a}, C=${c})` }, { group: 'B', label: `Druhá část / celek (B=${b}, D=${d})` }, { group: 'C', label: `Jednotkový díl (${a})` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'VII.19': {
        defaults: { A2: { x: 190, y: 145 }, B2: { x: 350, y: 145 } },
        build(f) {
          const k = Math.max(2, Math.min(5, Math.round((f.A2.x - 58) / 36)));
          const m = Math.max(2, Math.min(4, Math.round((f.B2.x - 58) / 85)));
          const a = k, b = k * 2, c = k * m, d = b * m;
          const maxV = Math.max(16, d + 1);
          const nl1 = numberLine({ x0: 58, y: 145, maxVal: maxV, width: 444, step: 0, prefix: 'p1', title: 'A,B' });
          const nl2 = numberLine({ x0: 58, y: 285, maxVal: maxV, width: 444, step: 0, prefix: 'p2', title: 'C,D' });
          const x1 = nl1.xOf, x2 = nl2.xOf;
          const arcs = [
            ...jumpArcs({ xOf: x1, y: 145, startVal: 0, jumpLen: a, count: 2, dir: 'up', color: '#1B4F8C', step: 1, labelFn: () => `+${a}` }),
            ...jumpArcs({ xOf: x2, y: 285, startVal: 0, jumpLen: c, count: 2, dir: 'up', color: '#1E7680', step: 2, labelFn: () => `+${c}` }),
            ...jumpArcs({ xOf: x2, y: 285, startVal: 0, jumpLen: a, count: Math.min(8, Math.floor(c / a)), dir: 'down', color: '#B07D2B', step: 2, labelFn: () => `${a}`, h: 20 })
          ];
          const labels = [
            ...nl1.labels, ...nl2.labels,
            { x: 280, y: 375, text: `Společné měřítko os: A:B = ${a}:${b} = ${c}:${d} = C:D  |  A·D = ${a * d} = B·C`, size: 11.5, color: '#1B4F8C', weight: 700, step: 2 }
          ];
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const P01 = { x: x1(0), y: 145 }, PA = { x: x1(a), y: 145 }, PB = { x: x1(b), y: 145 };
          const P02 = { x: x2(0), y: 285 }, PC = { x: x2(c), y: 285 }, PD = { x: x2(d), y: 285 };
          const segNames = ["A", "B", "C", "D", "E", "F", "G"], polyNames = [], ptNames = ["A", "B", "C", "D", "E", "F", "G"];
          const segments = [
            ...nl1.segments, ...nl2.segments,
            { id: 'seg:_link1', a: PA, b: PC, step: 2, cls: 'construction' },
            { id: 'seg:_link2', a: PB, b: PD, step: 2, cls: 'construction' }
          ];
          const polygons = [
            bar(x1(0), x1(a), 145, 7, 'pA', 1, 'A'), bar(x1(a), x1(b), 145, 7, 'pB', 1, 'B'),
            bar(x2(0), x2(c), 285, 7, 'pC', 2, 'A'), bar(x2(c), x2(d), 285, 7, 'pD', 2, 'B')
          ];
          const points = [], seenPt = new Set();
          const segPairs = [[P01, PA], [P01, PB], [P02, PC], [P02, PD], [PA, PB], [PC, PD]];
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const isA = (i === 0), isB = (i === 1);
              points.push({ id: 'pt:' + pk, key: isA ? 'A2' : (isB ? 'B2' : pk), label: pk, x: isA ? PA.x : (isB ? PB.x : pair[1].x), y: pair[1].y, draggable: isA || isB, step: i < 2 ? 1 : 2, dx: 0, dy: -16 });
            }
          });
          const pool = [PA, PB, PC, PD, P01, P02];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -15 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(x1(0), x1(b), 145, 6, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Poměr dílů na dvojité ose (VII.19): A=${a}, B=${b}, C=${c}, D=${d} ⇒ ${a}:${b} = ${c}:${d} (A·D = B·C = ${a * d})`,
            areaLegend: [{ group: 'A', label: `První část (A=${a}, C=${c})` }, { group: 'B', label: `Druhá část / celek (B=${b}, D=${d})` }, { group: 'C', label: `Jednotkový díl (${a})` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'VII.20': {
        defaults: { A2: { x: 190, y: 145 }, B2: { x: 350, y: 145 } },
        build(f) {
          const k = Math.max(2, Math.min(5, Math.round((f.A2.x - 58) / 36)));
          const m = Math.max(2, Math.min(4, Math.round((f.B2.x - 58) / 85)));
          const a = k, b = k * 2, c = k * m, d = b * m;
          const maxV = Math.max(16, d + 1);
          const nl1 = numberLine({ x0: 58, y: 145, maxVal: maxV, width: 444, step: 0, prefix: 'p1', title: 'A,B' });
          const nl2 = numberLine({ x0: 58, y: 285, maxVal: maxV, width: 444, step: 0, prefix: 'p2', title: 'C,D' });
          const x1 = nl1.xOf, x2 = nl2.xOf;
          const arcs = [
            ...jumpArcs({ xOf: x1, y: 145, startVal: 0, jumpLen: a, count: 2, dir: 'up', color: '#1B4F8C', step: 1, labelFn: () => `+${a}` }),
            ...jumpArcs({ xOf: x2, y: 285, startVal: 0, jumpLen: c, count: 2, dir: 'up', color: '#1E7680', step: 2, labelFn: () => `+${c}` }),
            ...jumpArcs({ xOf: x2, y: 285, startVal: 0, jumpLen: a, count: Math.min(8, Math.floor(c / a)), dir: 'down', color: '#B07D2B', step: 2, labelFn: () => `${a}`, h: 20 })
          ];
          const labels = [
            ...nl1.labels, ...nl2.labels,
            { x: 280, y: 375, text: `Společné měřítko os: A:B = ${a}:${b} = ${c}:${d} = C:D  |  A·D = ${a * d} = B·C`, size: 11.5, color: '#1B4F8C', weight: 700, step: 2 }
          ];
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const P01 = { x: x1(0), y: 145 }, PA = { x: x1(a), y: 145 }, PB = { x: x1(b), y: 145 };
          const P02 = { x: x2(0), y: 285 }, PC = { x: x2(c), y: 285 }, PD = { x: x2(d), y: 285 };
          const segNames = ["A", "B", "CD", "CG", "EF", "EH", "GD", "HF"], polyNames = [], ptNames = ["A", "B", "C", "D", "E", "F", "G", "H"];
          const segments = [
            ...nl1.segments, ...nl2.segments,
            { id: 'seg:_link1', a: PA, b: PC, step: 2, cls: 'construction' },
            { id: 'seg:_link2', a: PB, b: PD, step: 2, cls: 'construction' }
          ];
          const polygons = [
            bar(x1(0), x1(a), 145, 7, 'pA', 1, 'A'), bar(x1(a), x1(b), 145, 7, 'pB', 1, 'B'),
            bar(x2(0), x2(c), 285, 7, 'pC', 2, 'A'), bar(x2(c), x2(d), 285, 7, 'pD', 2, 'B')
          ];
          const points = [], seenPt = new Set();
          const segPairs = [[P01, PA], [P01, PB], [P02, PC], [P02, PD], [PA, PB], [PC, PD]];
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const isA = (i === 0), isB = (i === 1);
              points.push({ id: 'pt:' + pk, key: isA ? 'A2' : (isB ? 'B2' : pk), label: pk, x: isA ? PA.x : (isB ? PB.x : pair[1].x), y: pair[1].y, draggable: isA || isB, step: i < 2 ? 1 : 2, dx: 0, dy: -16 });
            }
          });
          const pool = [PA, PB, PC, PD, P01, P02];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -15 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(x1(0), x1(b), 145, 6, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Poměr dílů na dvojité ose (VII.20): A=${a}, B=${b}, C=${c}, D=${d} ⇒ ${a}:${b} = ${c}:${d} (A·D = B·C = ${a * d})`,
            areaLegend: [{ group: 'A', label: `První část (A=${a}, C=${c})` }, { group: 'B', label: `Druhá část / celek (B=${b}, D=${d})` }, { group: 'C', label: `Jednotkový díl (${a})` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'VII.21': {
        defaults: { A2: { x: 190, y: 145 }, B2: { x: 350, y: 145 } },
        build(f) {
          const k = Math.max(2, Math.min(5, Math.round((f.A2.x - 58) / 36)));
          const m = Math.max(2, Math.min(4, Math.round((f.B2.x - 58) / 85)));
          const a = k, b = k * 2, c = k * m, d = b * m;
          const maxV = Math.max(16, d + 1);
          const nl1 = numberLine({ x0: 58, y: 145, maxVal: maxV, width: 444, step: 0, prefix: 'p1', title: 'A,B' });
          const nl2 = numberLine({ x0: 58, y: 285, maxVal: maxV, width: 444, step: 0, prefix: 'p2', title: 'C,D' });
          const x1 = nl1.xOf, x2 = nl2.xOf;
          const arcs = [
            ...jumpArcs({ xOf: x1, y: 145, startVal: 0, jumpLen: a, count: 2, dir: 'up', color: '#1B4F8C', step: 1, labelFn: () => `+${a}` }),
            ...jumpArcs({ xOf: x2, y: 285, startVal: 0, jumpLen: c, count: 2, dir: 'up', color: '#1E7680', step: 2, labelFn: () => `+${c}` }),
            ...jumpArcs({ xOf: x2, y: 285, startVal: 0, jumpLen: a, count: Math.min(8, Math.floor(c / a)), dir: 'down', color: '#B07D2B', step: 2, labelFn: () => `${a}`, h: 20 })
          ];
          const labels = [
            ...nl1.labels, ...nl2.labels,
            { x: 280, y: 375, text: `Společné měřítko os: A:B = ${a}:${b} = ${c}:${d} = C:D  |  A·D = ${a * d} = B·C`, size: 11.5, color: '#1B4F8C', weight: 700, step: 2 }
          ];
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const P01 = { x: x1(0), y: 145 }, PA = { x: x1(a), y: 145 }, PB = { x: x1(b), y: 145 };
          const P02 = { x: x2(0), y: 285 }, PC = { x: x2(c), y: 285 }, PD = { x: x2(d), y: 285 };
          const segNames = ["A", "B", "C", "D", "E"], polyNames = [], ptNames = ["A", "B", "C", "D", "E"];
          const segments = [
            ...nl1.segments, ...nl2.segments,
            { id: 'seg:_link1', a: PA, b: PC, step: 2, cls: 'construction' },
            { id: 'seg:_link2', a: PB, b: PD, step: 2, cls: 'construction' }
          ];
          const polygons = [
            bar(x1(0), x1(a), 145, 7, 'pA', 1, 'A'), bar(x1(a), x1(b), 145, 7, 'pB', 1, 'B'),
            bar(x2(0), x2(c), 285, 7, 'pC', 2, 'A'), bar(x2(c), x2(d), 285, 7, 'pD', 2, 'B')
          ];
          const points = [], seenPt = new Set();
          const segPairs = [[P01, PA], [P01, PB], [P02, PC], [P02, PD], [PA, PB], [PC, PD]];
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const isA = (i === 0), isB = (i === 1);
              points.push({ id: 'pt:' + pk, key: isA ? 'A2' : (isB ? 'B2' : pk), label: pk, x: isA ? PA.x : (isB ? PB.x : pair[1].x), y: pair[1].y, draggable: isA || isB, step: i < 2 ? 1 : 2, dx: 0, dy: -16 });
            }
          });
          const pool = [PA, PB, PC, PD, P01, P02];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -15 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(x1(0), x1(b), 145, 6, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Poměr dílů na dvojité ose (VII.21): A=${a}, B=${b}, C=${c}, D=${d} ⇒ ${a}:${b} = ${c}:${d} (A·D = B·C = ${a * d})`,
            areaLegend: [{ group: 'A', label: `První část (A=${a}, C=${c})` }, { group: 'B', label: `Druhá část / celek (B=${b}, D=${d})` }, { group: 'C', label: `Jednotkový díl (${a})` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'VII.22': {
        defaults: { A2: { x: 190, y: 145 }, B2: { x: 350, y: 145 } },
        build(f) {
          const k = Math.max(2, Math.min(5, Math.round((f.A2.x - 58) / 36)));
          const m = Math.max(2, Math.min(4, Math.round((f.B2.x - 58) / 85)));
          const a = k, b = k * 2, c = k * m, d = b * m;
          const maxV = Math.max(16, d + 1);
          const nl1 = numberLine({ x0: 58, y: 145, maxVal: maxV, width: 444, step: 0, prefix: 'p1', title: 'A,B' });
          const nl2 = numberLine({ x0: 58, y: 285, maxVal: maxV, width: 444, step: 0, prefix: 'p2', title: 'C,D' });
          const x1 = nl1.xOf, x2 = nl2.xOf;
          const arcs = [
            ...jumpArcs({ xOf: x1, y: 145, startVal: 0, jumpLen: a, count: 2, dir: 'up', color: '#1B4F8C', step: 1, labelFn: () => `+${a}` }),
            ...jumpArcs({ xOf: x2, y: 285, startVal: 0, jumpLen: c, count: 2, dir: 'up', color: '#1E7680', step: 2, labelFn: () => `+${c}` }),
            ...jumpArcs({ xOf: x2, y: 285, startVal: 0, jumpLen: a, count: Math.min(8, Math.floor(c / a)), dir: 'down', color: '#B07D2B', step: 2, labelFn: () => `${a}`, h: 20 })
          ];
          const labels = [
            ...nl1.labels, ...nl2.labels,
            { x: 280, y: 375, text: `Společné měřítko os: A:B = ${a}:${b} = ${c}:${d} = C:D  |  A·D = ${a * d} = B·C`, size: 11.5, color: '#1B4F8C', weight: 700, step: 2 }
          ];
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const P01 = { x: x1(0), y: 145 }, PA = { x: x1(a), y: 145 }, PB = { x: x1(b), y: 145 };
          const P02 = { x: x2(0), y: 285 }, PC = { x: x2(c), y: 285 }, PD = { x: x2(d), y: 285 };
          const segNames = ["A", "B", "C", "D", "E"], polyNames = [], ptNames = ["A", "B", "C", "D", "E"];
          const segments = [
            ...nl1.segments, ...nl2.segments,
            { id: 'seg:_link1', a: PA, b: PC, step: 2, cls: 'construction' },
            { id: 'seg:_link2', a: PB, b: PD, step: 2, cls: 'construction' }
          ];
          const polygons = [
            bar(x1(0), x1(a), 145, 7, 'pA', 1, 'A'), bar(x1(a), x1(b), 145, 7, 'pB', 1, 'B'),
            bar(x2(0), x2(c), 285, 7, 'pC', 2, 'A'), bar(x2(c), x2(d), 285, 7, 'pD', 2, 'B')
          ];
          const points = [], seenPt = new Set();
          const segPairs = [[P01, PA], [P01, PB], [P02, PC], [P02, PD], [PA, PB], [PC, PD]];
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const isA = (i === 0), isB = (i === 1);
              points.push({ id: 'pt:' + pk, key: isA ? 'A2' : (isB ? 'B2' : pk), label: pk, x: isA ? PA.x : (isB ? PB.x : pair[1].x), y: pair[1].y, draggable: isA || isB, step: i < 2 ? 1 : 2, dx: 0, dy: -16 });
            }
          });
          const pool = [PA, PB, PC, PD, P01, P02];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -15 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(x1(0), x1(b), 145, 6, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Poměr dílů na dvojité ose (VII.22): A=${a}, B=${b}, C=${c}, D=${d} ⇒ ${a}:${b} = ${c}:${d} (A·D = B·C = ${a * d})`,
            areaLegend: [{ group: 'A', label: `První část (A=${a}, C=${c})` }, { group: 'B', label: `Druhá část / celek (B=${b}, D=${d})` }, { group: 'C', label: `Jednotkový díl (${a})` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'VII.23': {
        defaults: { A2: { x: 190, y: 145 }, B2: { x: 350, y: 145 } },
        build(f) {
          const k = Math.max(2, Math.min(5, Math.round((f.A2.x - 58) / 36)));
          const m = Math.max(2, Math.min(4, Math.round((f.B2.x - 58) / 85)));
          const a = k, b = k * 2, c = k * m, d = b * m;
          const maxV = Math.max(16, d + 1);
          const nl1 = numberLine({ x0: 58, y: 145, maxVal: maxV, width: 444, step: 0, prefix: 'p1', title: 'A,B' });
          const nl2 = numberLine({ x0: 58, y: 285, maxVal: maxV, width: 444, step: 0, prefix: 'p2', title: 'C,D' });
          const x1 = nl1.xOf, x2 = nl2.xOf;
          const arcs = [
            ...jumpArcs({ xOf: x1, y: 145, startVal: 0, jumpLen: a, count: 2, dir: 'up', color: '#1B4F8C', step: 1, labelFn: () => `+${a}` }),
            ...jumpArcs({ xOf: x2, y: 285, startVal: 0, jumpLen: c, count: 2, dir: 'up', color: '#1E7680', step: 2, labelFn: () => `+${c}` }),
            ...jumpArcs({ xOf: x2, y: 285, startVal: 0, jumpLen: a, count: Math.min(8, Math.floor(c / a)), dir: 'down', color: '#B07D2B', step: 2, labelFn: () => `${a}`, h: 20 })
          ];
          const labels = [
            ...nl1.labels, ...nl2.labels,
            { x: 280, y: 375, text: `Společné měřítko os: A:B = ${a}:${b} = ${c}:${d} = C:D  |  A·D = ${a * d} = B·C`, size: 11.5, color: '#1B4F8C', weight: 700, step: 2 }
          ];
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const P01 = { x: x1(0), y: 145 }, PA = { x: x1(a), y: 145 }, PB = { x: x1(b), y: 145 };
          const P02 = { x: x2(0), y: 285 }, PC = { x: x2(c), y: 285 }, PD = { x: x2(d), y: 285 };
          const segNames = ["A", "B", "C", "D"], polyNames = [], ptNames = ["A", "B", "C", "D"];
          const segments = [
            ...nl1.segments, ...nl2.segments,
            { id: 'seg:_link1', a: PA, b: PC, step: 2, cls: 'construction' },
            { id: 'seg:_link2', a: PB, b: PD, step: 2, cls: 'construction' }
          ];
          const polygons = [
            bar(x1(0), x1(a), 145, 7, 'pA', 1, 'A'), bar(x1(a), x1(b), 145, 7, 'pB', 1, 'B'),
            bar(x2(0), x2(c), 285, 7, 'pC', 2, 'A'), bar(x2(c), x2(d), 285, 7, 'pD', 2, 'B')
          ];
          const points = [], seenPt = new Set();
          const segPairs = [[P01, PA], [P01, PB], [P02, PC], [P02, PD], [PA, PB], [PC, PD]];
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const isA = (i === 0), isB = (i === 1);
              points.push({ id: 'pt:' + pk, key: isA ? 'A2' : (isB ? 'B2' : pk), label: pk, x: isA ? PA.x : (isB ? PB.x : pair[1].x), y: pair[1].y, draggable: isA || isB, step: i < 2 ? 1 : 2, dx: 0, dy: -16 });
            }
          });
          const pool = [PA, PB, PC, PD, P01, P02];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -15 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(x1(0), x1(b), 145, 6, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Poměr dílů na dvojité ose (VII.23): A=${a}, B=${b}, C=${c}, D=${d} ⇒ ${a}:${b} = ${c}:${d} (A·D = B·C = ${a * d})`,
            areaLegend: [{ group: 'A', label: `První část (A=${a}, C=${c})` }, { group: 'B', label: `Druhá část / celek (B=${b}, D=${d})` }, { group: 'C', label: `Jednotkový díl (${a})` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'VII.24': {
        defaults: { A2: { x: 190, y: 145 }, B2: { x: 350, y: 145 } },
        build(f) {
          const k = Math.max(2, Math.min(5, Math.round((f.A2.x - 58) / 36)));
          const m = Math.max(2, Math.min(4, Math.round((f.B2.x - 58) / 85)));
          const a = k, b = k * 2, c = k * m, d = b * m;
          const maxV = Math.max(16, d + 1);
          const nl1 = numberLine({ x0: 58, y: 145, maxVal: maxV, width: 444, step: 0, prefix: 'p1', title: 'A,B' });
          const nl2 = numberLine({ x0: 58, y: 285, maxVal: maxV, width: 444, step: 0, prefix: 'p2', title: 'C,D' });
          const x1 = nl1.xOf, x2 = nl2.xOf;
          const arcs = [
            ...jumpArcs({ xOf: x1, y: 145, startVal: 0, jumpLen: a, count: 2, dir: 'up', color: '#1B4F8C', step: 1, labelFn: () => `+${a}` }),
            ...jumpArcs({ xOf: x2, y: 285, startVal: 0, jumpLen: c, count: 2, dir: 'up', color: '#1E7680', step: 2, labelFn: () => `+${c}` }),
            ...jumpArcs({ xOf: x2, y: 285, startVal: 0, jumpLen: a, count: Math.min(8, Math.floor(c / a)), dir: 'down', color: '#B07D2B', step: 2, labelFn: () => `${a}`, h: 20 })
          ];
          const labels = [
            ...nl1.labels, ...nl2.labels,
            { x: 280, y: 375, text: `Společné měřítko os: A:B = ${a}:${b} = ${c}:${d} = C:D  |  A·D = ${a * d} = B·C`, size: 11.5, color: '#1B4F8C', weight: 700, step: 2 }
          ];
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const P01 = { x: x1(0), y: 145 }, PA = { x: x1(a), y: 145 }, PB = { x: x1(b), y: 145 };
          const P02 = { x: x2(0), y: 285 }, PC = { x: x2(c), y: 285 }, PD = { x: x2(d), y: 285 };
          const segNames = ["A", "B", "C", "D", "E", "F"], polyNames = [], ptNames = ["A", "B", "C", "D", "E", "F"];
          const segments = [
            ...nl1.segments, ...nl2.segments,
            { id: 'seg:_link1', a: PA, b: PC, step: 2, cls: 'construction' },
            { id: 'seg:_link2', a: PB, b: PD, step: 2, cls: 'construction' }
          ];
          const polygons = [
            bar(x1(0), x1(a), 145, 7, 'pA', 1, 'A'), bar(x1(a), x1(b), 145, 7, 'pB', 1, 'B'),
            bar(x2(0), x2(c), 285, 7, 'pC', 2, 'A'), bar(x2(c), x2(d), 285, 7, 'pD', 2, 'B')
          ];
          const points = [], seenPt = new Set();
          const segPairs = [[P01, PA], [P01, PB], [P02, PC], [P02, PD], [PA, PB], [PC, PD]];
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const isA = (i === 0), isB = (i === 1);
              points.push({ id: 'pt:' + pk, key: isA ? 'A2' : (isB ? 'B2' : pk), label: pk, x: isA ? PA.x : (isB ? PB.x : pair[1].x), y: pair[1].y, draggable: isA || isB, step: i < 2 ? 1 : 2, dx: 0, dy: -16 });
            }
          });
          const pool = [PA, PB, PC, PD, P01, P02];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -15 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(x1(0), x1(b), 145, 6, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Poměr dílů na dvojité ose (VII.24): A=${a}, B=${b}, C=${c}, D=${d} ⇒ ${a}:${b} = ${c}:${d} (A·D = B·C = ${a * d})`,
            areaLegend: [{ group: 'A', label: `První část (A=${a}, C=${c})` }, { group: 'B', label: `Druhá část / celek (B=${b}, D=${d})` }, { group: 'C', label: `Jednotkový díl (${a})` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'VII.25': {
        defaults: { A2: { x: 190, y: 145 }, B2: { x: 350, y: 145 } },
        build(f) {
          const k = Math.max(2, Math.min(5, Math.round((f.A2.x - 58) / 36)));
          const m = Math.max(2, Math.min(4, Math.round((f.B2.x - 58) / 85)));
          const a = k, b = k * 2, c = k * m, d = b * m;
          const maxV = Math.max(16, d + 1);
          const nl1 = numberLine({ x0: 58, y: 145, maxVal: maxV, width: 444, step: 0, prefix: 'p1', title: 'A,B' });
          const nl2 = numberLine({ x0: 58, y: 285, maxVal: maxV, width: 444, step: 0, prefix: 'p2', title: 'C,D' });
          const x1 = nl1.xOf, x2 = nl2.xOf;
          const arcs = [
            ...jumpArcs({ xOf: x1, y: 145, startVal: 0, jumpLen: a, count: 2, dir: 'up', color: '#1B4F8C', step: 1, labelFn: () => `+${a}` }),
            ...jumpArcs({ xOf: x2, y: 285, startVal: 0, jumpLen: c, count: 2, dir: 'up', color: '#1E7680', step: 2, labelFn: () => `+${c}` }),
            ...jumpArcs({ xOf: x2, y: 285, startVal: 0, jumpLen: a, count: Math.min(8, Math.floor(c / a)), dir: 'down', color: '#B07D2B', step: 2, labelFn: () => `${a}`, h: 20 })
          ];
          const labels = [
            ...nl1.labels, ...nl2.labels,
            { x: 280, y: 375, text: `Společné měřítko os: A:B = ${a}:${b} = ${c}:${d} = C:D  |  A·D = ${a * d} = B·C`, size: 11.5, color: '#1B4F8C', weight: 700, step: 2 }
          ];
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const P01 = { x: x1(0), y: 145 }, PA = { x: x1(a), y: 145 }, PB = { x: x1(b), y: 145 };
          const P02 = { x: x2(0), y: 285 }, PC = { x: x2(c), y: 285 }, PD = { x: x2(d), y: 285 };
          const segNames = ["A", "B", "C", "D"], polyNames = [], ptNames = ["A", "B", "C", "D"];
          const segments = [
            ...nl1.segments, ...nl2.segments,
            { id: 'seg:_link1', a: PA, b: PC, step: 2, cls: 'construction' },
            { id: 'seg:_link2', a: PB, b: PD, step: 2, cls: 'construction' }
          ];
          const polygons = [
            bar(x1(0), x1(a), 145, 7, 'pA', 1, 'A'), bar(x1(a), x1(b), 145, 7, 'pB', 1, 'B'),
            bar(x2(0), x2(c), 285, 7, 'pC', 2, 'A'), bar(x2(c), x2(d), 285, 7, 'pD', 2, 'B')
          ];
          const points = [], seenPt = new Set();
          const segPairs = [[P01, PA], [P01, PB], [P02, PC], [P02, PD], [PA, PB], [PC, PD]];
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const isA = (i === 0), isB = (i === 1);
              points.push({ id: 'pt:' + pk, key: isA ? 'A2' : (isB ? 'B2' : pk), label: pk, x: isA ? PA.x : (isB ? PB.x : pair[1].x), y: pair[1].y, draggable: isA || isB, step: i < 2 ? 1 : 2, dx: 0, dy: -16 });
            }
          });
          const pool = [PA, PB, PC, PD, P01, P02];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -15 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(x1(0), x1(b), 145, 6, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Poměr dílů na dvojité ose (VII.25): A=${a}, B=${b}, C=${c}, D=${d} ⇒ ${a}:${b} = ${c}:${d} (A·D = B·C = ${a * d})`,
            areaLegend: [{ group: 'A', label: `První část (A=${a}, C=${c})` }, { group: 'B', label: `Druhá část / celek (B=${b}, D=${d})` }, { group: 'C', label: `Jednotkový díl (${a})` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'VII.26': {
        defaults: { A2: { x: 190, y: 145 }, B2: { x: 350, y: 145 } },
        build(f) {
          const k = Math.max(2, Math.min(5, Math.round((f.A2.x - 58) / 36)));
          const m = Math.max(2, Math.min(4, Math.round((f.B2.x - 58) / 85)));
          const a = k, b = k * 2, c = k * m, d = b * m;
          const maxV = Math.max(16, d + 1);
          const nl1 = numberLine({ x0: 58, y: 145, maxVal: maxV, width: 444, step: 0, prefix: 'p1', title: 'A,B' });
          const nl2 = numberLine({ x0: 58, y: 285, maxVal: maxV, width: 444, step: 0, prefix: 'p2', title: 'C,D' });
          const x1 = nl1.xOf, x2 = nl2.xOf;
          const arcs = [
            ...jumpArcs({ xOf: x1, y: 145, startVal: 0, jumpLen: a, count: 2, dir: 'up', color: '#1B4F8C', step: 1, labelFn: () => `+${a}` }),
            ...jumpArcs({ xOf: x2, y: 285, startVal: 0, jumpLen: c, count: 2, dir: 'up', color: '#1E7680', step: 2, labelFn: () => `+${c}` }),
            ...jumpArcs({ xOf: x2, y: 285, startVal: 0, jumpLen: a, count: Math.min(8, Math.floor(c / a)), dir: 'down', color: '#B07D2B', step: 2, labelFn: () => `${a}`, h: 20 })
          ];
          const labels = [
            ...nl1.labels, ...nl2.labels,
            { x: 280, y: 375, text: `Společné měřítko os: A:B = ${a}:${b} = ${c}:${d} = C:D  |  A·D = ${a * d} = B·C`, size: 11.5, color: '#1B4F8C', weight: 700, step: 2 }
          ];
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const P01 = { x: x1(0), y: 145 }, PA = { x: x1(a), y: 145 }, PB = { x: x1(b), y: 145 };
          const P02 = { x: x2(0), y: 285 }, PC = { x: x2(c), y: 285 }, PD = { x: x2(d), y: 285 };
          const segNames = ["A", "B", "C", "D", "E", "F"], polyNames = [], ptNames = ["A", "B", "C", "D", "E", "F"];
          const segments = [
            ...nl1.segments, ...nl2.segments,
            { id: 'seg:_link1', a: PA, b: PC, step: 2, cls: 'construction' },
            { id: 'seg:_link2', a: PB, b: PD, step: 2, cls: 'construction' }
          ];
          const polygons = [
            bar(x1(0), x1(a), 145, 7, 'pA', 1, 'A'), bar(x1(a), x1(b), 145, 7, 'pB', 1, 'B'),
            bar(x2(0), x2(c), 285, 7, 'pC', 2, 'A'), bar(x2(c), x2(d), 285, 7, 'pD', 2, 'B')
          ];
          const points = [], seenPt = new Set();
          const segPairs = [[P01, PA], [P01, PB], [P02, PC], [P02, PD], [PA, PB], [PC, PD]];
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const isA = (i === 0), isB = (i === 1);
              points.push({ id: 'pt:' + pk, key: isA ? 'A2' : (isB ? 'B2' : pk), label: pk, x: isA ? PA.x : (isB ? PB.x : pair[1].x), y: pair[1].y, draggable: isA || isB, step: i < 2 ? 1 : 2, dx: 0, dy: -16 });
            }
          });
          const pool = [PA, PB, PC, PD, P01, P02];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -15 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(x1(0), x1(b), 145, 6, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Poměr dílů na dvojité ose (VII.26): A=${a}, B=${b}, C=${c}, D=${d} ⇒ ${a}:${b} = ${c}:${d} (A·D = B·C = ${a * d})`,
            areaLegend: [{ group: 'A', label: `První část (A=${a}, C=${c})` }, { group: 'B', label: `Druhá část / celek (B=${b}, D=${d})` }, { group: 'C', label: `Jednotkový díl (${a})` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'VII.27': {
        defaults: { A2: { x: 190, y: 145 }, B2: { x: 350, y: 145 } },
        build(f) {
          const k = Math.max(2, Math.min(5, Math.round((f.A2.x - 58) / 36)));
          const m = Math.max(2, Math.min(4, Math.round((f.B2.x - 58) / 85)));
          const a = k, b = k * 2, c = k * m, d = b * m;
          const maxV = Math.max(16, d + 1);
          const nl1 = numberLine({ x0: 58, y: 145, maxVal: maxV, width: 444, step: 0, prefix: 'p1', title: 'A,B' });
          const nl2 = numberLine({ x0: 58, y: 285, maxVal: maxV, width: 444, step: 0, prefix: 'p2', title: 'C,D' });
          const x1 = nl1.xOf, x2 = nl2.xOf;
          const arcs = [
            ...jumpArcs({ xOf: x1, y: 145, startVal: 0, jumpLen: a, count: 2, dir: 'up', color: '#1B4F8C', step: 1, labelFn: () => `+${a}` }),
            ...jumpArcs({ xOf: x2, y: 285, startVal: 0, jumpLen: c, count: 2, dir: 'up', color: '#1E7680', step: 2, labelFn: () => `+${c}` }),
            ...jumpArcs({ xOf: x2, y: 285, startVal: 0, jumpLen: a, count: Math.min(8, Math.floor(c / a)), dir: 'down', color: '#B07D2B', step: 2, labelFn: () => `${a}`, h: 20 })
          ];
          const labels = [
            ...nl1.labels, ...nl2.labels,
            { x: 280, y: 375, text: `Společné měřítko os: A:B = ${a}:${b} = ${c}:${d} = C:D  |  A·D = ${a * d} = B·C`, size: 11.5, color: '#1B4F8C', weight: 700, step: 2 }
          ];
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const P01 = { x: x1(0), y: 145 }, PA = { x: x1(a), y: 145 }, PB = { x: x1(b), y: 145 };
          const P02 = { x: x2(0), y: 285 }, PC = { x: x2(c), y: 285 }, PD = { x: x2(d), y: 285 };
          const segNames = ["A", "B", "C", "D", "E", "F"], polyNames = [], ptNames = ["A", "B", "C", "D", "E", "F"];
          const segments = [
            ...nl1.segments, ...nl2.segments,
            { id: 'seg:_link1', a: PA, b: PC, step: 2, cls: 'construction' },
            { id: 'seg:_link2', a: PB, b: PD, step: 2, cls: 'construction' }
          ];
          const polygons = [
            bar(x1(0), x1(a), 145, 7, 'pA', 1, 'A'), bar(x1(a), x1(b), 145, 7, 'pB', 1, 'B'),
            bar(x2(0), x2(c), 285, 7, 'pC', 2, 'A'), bar(x2(c), x2(d), 285, 7, 'pD', 2, 'B')
          ];
          const points = [], seenPt = new Set();
          const segPairs = [[P01, PA], [P01, PB], [P02, PC], [P02, PD], [PA, PB], [PC, PD]];
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const isA = (i === 0), isB = (i === 1);
              points.push({ id: 'pt:' + pk, key: isA ? 'A2' : (isB ? 'B2' : pk), label: pk, x: isA ? PA.x : (isB ? PB.x : pair[1].x), y: pair[1].y, draggable: isA || isB, step: i < 2 ? 1 : 2, dx: 0, dy: -16 });
            }
          });
          const pool = [PA, PB, PC, PD, P01, P02];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -15 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(x1(0), x1(b), 145, 6, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Poměr dílů na dvojité ose (VII.27): A=${a}, B=${b}, C=${c}, D=${d} ⇒ ${a}:${b} = ${c}:${d} (A·D = B·C = ${a * d})`,
            areaLegend: [{ group: 'A', label: `První část (A=${a}, C=${c})` }, { group: 'B', label: `Druhá část / celek (B=${b}, D=${d})` }, { group: 'C', label: `Jednotkový díl (${a})` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'VII.28': {
        defaults: { A2: { x: 190, y: 145 }, B2: { x: 350, y: 145 } },
        build(f) {
          const k = Math.max(2, Math.min(5, Math.round((f.A2.x - 58) / 36)));
          const m = Math.max(2, Math.min(4, Math.round((f.B2.x - 58) / 85)));
          const a = k, b = k * 2, c = k * m, d = b * m;
          const maxV = Math.max(16, d + 1);
          const nl1 = numberLine({ x0: 58, y: 145, maxVal: maxV, width: 444, step: 0, prefix: 'p1', title: 'A,B' });
          const nl2 = numberLine({ x0: 58, y: 285, maxVal: maxV, width: 444, step: 0, prefix: 'p2', title: 'C,D' });
          const x1 = nl1.xOf, x2 = nl2.xOf;
          const arcs = [
            ...jumpArcs({ xOf: x1, y: 145, startVal: 0, jumpLen: a, count: 2, dir: 'up', color: '#1B4F8C', step: 1, labelFn: () => `+${a}` }),
            ...jumpArcs({ xOf: x2, y: 285, startVal: 0, jumpLen: c, count: 2, dir: 'up', color: '#1E7680', step: 2, labelFn: () => `+${c}` }),
            ...jumpArcs({ xOf: x2, y: 285, startVal: 0, jumpLen: a, count: Math.min(8, Math.floor(c / a)), dir: 'down', color: '#B07D2B', step: 2, labelFn: () => `${a}`, h: 20 })
          ];
          const labels = [
            ...nl1.labels, ...nl2.labels,
            { x: 280, y: 375, text: `Společné měřítko os: A:B = ${a}:${b} = ${c}:${d} = C:D  |  A·D = ${a * d} = B·C`, size: 11.5, color: '#1B4F8C', weight: 700, step: 2 }
          ];
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const P01 = { x: x1(0), y: 145 }, PA = { x: x1(a), y: 145 }, PB = { x: x1(b), y: 145 };
          const P02 = { x: x2(0), y: 285 }, PC = { x: x2(c), y: 285 }, PD = { x: x2(d), y: 285 };
          const segNames = ["AB", "AC", "BC", "D", "E"], polyNames = [], ptNames = ["A", "B", "C", "D", "E"];
          const segments = [
            ...nl1.segments, ...nl2.segments,
            { id: 'seg:_link1', a: PA, b: PC, step: 2, cls: 'construction' },
            { id: 'seg:_link2', a: PB, b: PD, step: 2, cls: 'construction' }
          ];
          const polygons = [
            bar(x1(0), x1(a), 145, 7, 'pA', 1, 'A'), bar(x1(a), x1(b), 145, 7, 'pB', 1, 'B'),
            bar(x2(0), x2(c), 285, 7, 'pC', 2, 'A'), bar(x2(c), x2(d), 285, 7, 'pD', 2, 'B')
          ];
          const points = [], seenPt = new Set();
          const segPairs = [[P01, PA], [P01, PB], [P02, PC], [P02, PD], [PA, PB], [PC, PD]];
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const isA = (i === 0), isB = (i === 1);
              points.push({ id: 'pt:' + pk, key: isA ? 'A2' : (isB ? 'B2' : pk), label: pk, x: isA ? PA.x : (isB ? PB.x : pair[1].x), y: pair[1].y, draggable: isA || isB, step: i < 2 ? 1 : 2, dx: 0, dy: -16 });
            }
          });
          const pool = [PA, PB, PC, PD, P01, P02];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -15 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(x1(0), x1(b), 145, 6, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Poměr dílů na dvojité ose (VII.28): A=${a}, B=${b}, C=${c}, D=${d} ⇒ ${a}:${b} = ${c}:${d} (A·D = B·C = ${a * d})`,
            areaLegend: [{ group: 'A', label: `První část (A=${a}, C=${c})` }, { group: 'B', label: `Druhá část / celek (B=${b}, D=${d})` }, { group: 'C', label: `Jednotkový díl (${a})` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'VII.29': {
        defaults: { A2: { x: 165, y: 185 }, B2: { x: 415, y: 185 } },
        build(f) {
          const primes = [2, 3, 5, 7];
          const pIdx = Math.max(0, Math.min(3, Math.round((f.A2.x - 95) / 55)));
          const p = primes[pIdx];
          const m = Math.max(p + 2, Math.min(24, Math.round((f.B2.x - 58) / 18)));
          const q = Math.floor(m / p), r = m % p;
          const nl = numberLine({ x0: 58, y: 215, maxVal: Math.max(18, m + 1), width: 444, step: 0, prefix: 'pr', title: 'ℕ' });
          const xOf = nl.xOf;
          const arcs = [
            ...jumpArcs({ xOf, y: 215, startVal: 0, jumpLen: p, count: q, dir: 'up', color: '#1B4F8C', step: 1, labelFn: () => `+${p}` }),
            ...(r > 0 ? jumpArcs({ xOf, y: 215, startVal: q * p, jumpLen: r, count: 1, dir: 'down', color: '#9E442A', step: 2, label: `zbytek ${r}`, h: 26 }) : [])
          ];
          const labels = [
            ...nl.labels,
            { x: 280, y: 345, text: r === 0 ? `Prvočíslo p=${p} přesně měří m=${m} (${q}×${p} = ${m})` : `p=${p} neměří m=${m} (${q}×${p} + ${r}) ⇒ nesoudělná!`, size: 12, color: r === 0 ? '#1E7680' : '#9E442A', weight: 700, step: 2 }
          ];
          const P0 = { x: xOf(0), y: 215 }, PP = { x: xOf(p), y: 215 }, PM = { x: xOf(m), y: 215 }, PQ = { x: xOf(q * p), y: 215 };
          const bar = (x1, x2, y, h, id, st, grp) => ({ id, pts: [{ x: x1, y: y - h }, { x: x2, y: y - h }, { x: x2, y: y + h }, { x: x1, y: y + h }], step: st, areaGroup: grp });
          const segNames = ["A", "B", "C"], polyNames = [], ptNames = ["A", "B", "C"];
          const segments = [...nl.segments];
          const polygons = [bar(P0.x, PP.x, 215, 7, 'pPrime', 1, 'A'), bar(P0.x, PM.x, 295, 7, 'pNum', 1, r === 0 ? 'B' : 'C')];
          const points = [], seenPt = new Set();
          const segPairs = [[P0, PP], [P0, PM], [P0, PQ], [PQ, PM]];
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const isA = (i === 0), isB = (i === 1);
              points.push({ id: 'pt:' + pk, key: isA ? 'A2' : (isB ? 'B2' : pk), label: pk, x: isA ? PP.x : (isB ? PM.x : pair[1].x), y: 215, draggable: isA || isB, step: i < 2 ? 1 : 2, dx: 0, dy: isA ? -16 : -26 });
            }
          });
          const pool = [PP, PM, PQ, P0];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: 26 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(P0.x, PM.x, 295, 6, 'tri:' + pn, 2, 'B')));
          return {
            metrics: `Dělitelnost prvočíslem na ose (VII.29): p=${p}, m=${m} ⇒ ${m} = ${q}·${p} + ${r} (${r === 0 ? 'dělí' : 'nesoudělná'})`,
            areaLegend: [{ group: 'A', label: `Krok prvočísla p = ${p}` }, { group: 'B', label: `Dělitelný násobek (${q}·${p})` }, { group: 'C', label: `Nenulový zbytek r = ${r}` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'VII.30': {
        defaults: { A2: { x: 165, y: 185 }, B2: { x: 415, y: 185 } },
        build(f) {
          const primes = [2, 3, 5, 7];
          const pIdx = Math.max(0, Math.min(3, Math.round((f.A2.x - 95) / 55)));
          const p = primes[pIdx];
          const m = Math.max(p + 2, Math.min(24, Math.round((f.B2.x - 58) / 18)));
          const q = Math.floor(m / p), r = m % p;
          const nl = numberLine({ x0: 58, y: 215, maxVal: Math.max(18, m + 1), width: 444, step: 0, prefix: 'pr', title: 'ℕ' });
          const xOf = nl.xOf;
          const arcs = [
            ...jumpArcs({ xOf, y: 215, startVal: 0, jumpLen: p, count: q, dir: 'up', color: '#1B4F8C', step: 1, labelFn: () => `+${p}` }),
            ...(r > 0 ? jumpArcs({ xOf, y: 215, startVal: q * p, jumpLen: r, count: 1, dir: 'down', color: '#9E442A', step: 2, label: `zbytek ${r}`, h: 26 }) : [])
          ];
          const labels = [
            ...nl.labels,
            { x: 280, y: 345, text: r === 0 ? `Prvočíslo p=${p} přesně měří m=${m} (${q}×${p} = ${m})` : `p=${p} neměří m=${m} (${q}×${p} + ${r}) ⇒ nesoudělná!`, size: 12, color: r === 0 ? '#1E7680' : '#9E442A', weight: 700, step: 2 }
          ];
          const P0 = { x: xOf(0), y: 215 }, PP = { x: xOf(p), y: 215 }, PM = { x: xOf(m), y: 215 }, PQ = { x: xOf(q * p), y: 215 };
          const bar = (x1, x2, y, h, id, st, grp) => ({ id, pts: [{ x: x1, y: y - h }, { x: x2, y: y - h }, { x: x2, y: y + h }, { x: x1, y: y + h }], step: st, areaGroup: grp });
          const segNames = ["A", "B", "C", "D", "E"], polyNames = [], ptNames = ["A", "B", "C", "D", "E"];
          const segments = [...nl.segments];
          const polygons = [bar(P0.x, PP.x, 215, 7, 'pPrime', 1, 'A'), bar(P0.x, PM.x, 295, 7, 'pNum', 1, r === 0 ? 'B' : 'C')];
          const points = [], seenPt = new Set();
          const segPairs = [[P0, PP], [P0, PM], [P0, PQ], [PQ, PM]];
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const isA = (i === 0), isB = (i === 1);
              points.push({ id: 'pt:' + pk, key: isA ? 'A2' : (isB ? 'B2' : pk), label: pk, x: isA ? PP.x : (isB ? PM.x : pair[1].x), y: 215, draggable: isA || isB, step: i < 2 ? 1 : 2, dx: 0, dy: isA ? -16 : -26 });
            }
          });
          const pool = [PP, PM, PQ, P0];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: 26 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(P0.x, PM.x, 295, 6, 'tri:' + pn, 2, 'B')));
          return {
            metrics: `Dělitelnost prvočíslem na ose (VII.30): p=${p}, m=${m} ⇒ ${m} = ${q}·${p} + ${r} (${r === 0 ? 'dělí' : 'nesoudělná'})`,
            areaLegend: [{ group: 'A', label: `Krok prvočísla p = ${p}` }, { group: 'B', label: `Dělitelný násobek (${q}·${p})` }, { group: 'C', label: `Nenulový zbytek r = ${r}` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'VII.31': {
        defaults: { A2: { x: 165, y: 185 }, B2: { x: 415, y: 185 } },
        build(f) {
          const primes = [2, 3, 5, 7];
          const pIdx = Math.max(0, Math.min(3, Math.round((f.A2.x - 95) / 55)));
          const p = primes[pIdx];
          const m = Math.max(p + 2, Math.min(24, Math.round((f.B2.x - 58) / 18)));
          const q = Math.floor(m / p), r = m % p;
          const nl = numberLine({ x0: 58, y: 215, maxVal: Math.max(18, m + 1), width: 444, step: 0, prefix: 'pr', title: 'ℕ' });
          const xOf = nl.xOf;
          const arcs = [
            ...jumpArcs({ xOf, y: 215, startVal: 0, jumpLen: p, count: q, dir: 'up', color: '#1B4F8C', step: 1, labelFn: () => `+${p}` }),
            ...(r > 0 ? jumpArcs({ xOf, y: 215, startVal: q * p, jumpLen: r, count: 1, dir: 'down', color: '#9E442A', step: 2, label: `zbytek ${r}`, h: 26 }) : [])
          ];
          const labels = [
            ...nl.labels,
            { x: 280, y: 345, text: r === 0 ? `Prvočíslo p=${p} přesně měří m=${m} (${q}×${p} = ${m})` : `p=${p} neměří m=${m} (${q}×${p} + ${r}) ⇒ nesoudělná!`, size: 12, color: r === 0 ? '#1E7680' : '#9E442A', weight: 700, step: 2 }
          ];
          const P0 = { x: xOf(0), y: 215 }, PP = { x: xOf(p), y: 215 }, PM = { x: xOf(m), y: 215 }, PQ = { x: xOf(q * p), y: 215 };
          const bar = (x1, x2, y, h, id, st, grp) => ({ id, pts: [{ x: x1, y: y - h }, { x: x2, y: y - h }, { x: x2, y: y + h }, { x: x1, y: y + h }], step: st, areaGroup: grp });
          const segNames = ["A", "B", "C"], polyNames = [], ptNames = ["A", "B", "C"];
          const segments = [...nl.segments];
          const polygons = [bar(P0.x, PP.x, 215, 7, 'pPrime', 1, 'A'), bar(P0.x, PM.x, 295, 7, 'pNum', 1, r === 0 ? 'B' : 'C')];
          const points = [], seenPt = new Set();
          const segPairs = [[P0, PP], [P0, PM], [P0, PQ], [PQ, PM]];
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const isA = (i === 0), isB = (i === 1);
              points.push({ id: 'pt:' + pk, key: isA ? 'A2' : (isB ? 'B2' : pk), label: pk, x: isA ? PP.x : (isB ? PM.x : pair[1].x), y: 215, draggable: isA || isB, step: i < 2 ? 1 : 2, dx: 0, dy: isA ? -16 : -26 });
            }
          });
          const pool = [PP, PM, PQ, P0];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: 26 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(P0.x, PM.x, 295, 6, 'tri:' + pn, 2, 'B')));
          return {
            metrics: `Dělitelnost prvočíslem na ose (VII.31): p=${p}, m=${m} ⇒ ${m} = ${q}·${p} + ${r} (${r === 0 ? 'dělí' : 'nesoudělná'})`,
            areaLegend: [{ group: 'A', label: `Krok prvočísla p = ${p}` }, { group: 'B', label: `Dělitelný násobek (${q}·${p})` }, { group: 'C', label: `Nenulový zbytek r = ${r}` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'VII.32': {
        defaults: { A2: { x: 165, y: 185 }, B2: { x: 415, y: 185 } },
        build(f) {
          const primes = [2, 3, 5, 7];
          const pIdx = Math.max(0, Math.min(3, Math.round((f.A2.x - 95) / 55)));
          const p = primes[pIdx];
          const m = Math.max(p + 2, Math.min(24, Math.round((f.B2.x - 58) / 18)));
          const q = Math.floor(m / p), r = m % p;
          const nl = numberLine({ x0: 58, y: 215, maxVal: Math.max(18, m + 1), width: 444, step: 0, prefix: 'pr', title: 'ℕ' });
          const xOf = nl.xOf;
          const arcs = [
            ...jumpArcs({ xOf, y: 215, startVal: 0, jumpLen: p, count: q, dir: 'up', color: '#1B4F8C', step: 1, labelFn: () => `+${p}` }),
            ...(r > 0 ? jumpArcs({ xOf, y: 215, startVal: q * p, jumpLen: r, count: 1, dir: 'down', color: '#9E442A', step: 2, label: `zbytek ${r}`, h: 26 }) : [])
          ];
          const labels = [
            ...nl.labels,
            { x: 280, y: 345, text: r === 0 ? `Prvočíslo p=${p} přesně měří m=${m} (${q}×${p} = ${m})` : `p=${p} neměří m=${m} (${q}×${p} + ${r}) ⇒ nesoudělná!`, size: 12, color: r === 0 ? '#1E7680' : '#9E442A', weight: 700, step: 2 }
          ];
          const P0 = { x: xOf(0), y: 215 }, PP = { x: xOf(p), y: 215 }, PM = { x: xOf(m), y: 215 }, PQ = { x: xOf(q * p), y: 215 };
          const bar = (x1, x2, y, h, id, st, grp) => ({ id, pts: [{ x: x1, y: y - h }, { x: x2, y: y - h }, { x: x2, y: y + h }, { x: x1, y: y + h }], step: st, areaGroup: grp });
          const segNames = ["A"], polyNames = [], ptNames = ["A"];
          const segments = [...nl.segments];
          const polygons = [bar(P0.x, PP.x, 215, 7, 'pPrime', 1, 'A'), bar(P0.x, PM.x, 295, 7, 'pNum', 1, r === 0 ? 'B' : 'C')];
          const points = [], seenPt = new Set();
          const segPairs = [[P0, PP], [P0, PM], [P0, PQ], [PQ, PM]];
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const isA = (i === 0), isB = (i === 1);
              points.push({ id: 'pt:' + pk, key: isA ? 'A2' : (isB ? 'B2' : pk), label: pk, x: isA ? PP.x : (isB ? PM.x : pair[1].x), y: 215, draggable: isA || isB, step: i < 2 ? 1 : 2, dx: 0, dy: isA ? -16 : -26 });
            }
          });
          const pool = [PP, PM, PQ, P0];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: 26 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(P0.x, PM.x, 295, 6, 'tri:' + pn, 2, 'B')));
          return {
            metrics: `Dělitelnost prvočíslem na ose (VII.32): p=${p}, m=${m} ⇒ ${m} = ${q}·${p} + ${r} (${r === 0 ? 'dělí' : 'nesoudělná'})`,
            areaLegend: [{ group: 'A', label: `Krok prvočísla p = ${p}` }, { group: 'B', label: `Dělitelný násobek (${q}·${p})` }, { group: 'C', label: `Nenulový zbytek r = ${r}` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'VII.33': {
        defaults: { A2: { x: 165, y: 185 }, B2: { x: 415, y: 185 } },
        build(f) {
          const primes = [2, 3, 5, 7];
          const pIdx = Math.max(0, Math.min(3, Math.round((f.A2.x - 95) / 55)));
          const p = primes[pIdx];
          const m = Math.max(p + 2, Math.min(24, Math.round((f.B2.x - 58) / 18)));
          const q = Math.floor(m / p), r = m % p;
          const nl = numberLine({ x0: 58, y: 215, maxVal: Math.max(18, m + 1), width: 444, step: 0, prefix: 'pr', title: 'ℕ' });
          const xOf = nl.xOf;
          const arcs = [
            ...jumpArcs({ xOf, y: 215, startVal: 0, jumpLen: p, count: q, dir: 'up', color: '#1B4F8C', step: 1, labelFn: () => `+${p}` }),
            ...(r > 0 ? jumpArcs({ xOf, y: 215, startVal: q * p, jumpLen: r, count: 1, dir: 'down', color: '#9E442A', step: 2, label: `zbytek ${r}`, h: 26 }) : [])
          ];
          const labels = [
            ...nl.labels,
            { x: 280, y: 345, text: r === 0 ? `Prvočíslo p=${p} přesně měří m=${m} (${q}×${p} = ${m})` : `p=${p} neměří m=${m} (${q}×${p} + ${r}) ⇒ nesoudělná!`, size: 12, color: r === 0 ? '#1E7680' : '#9E442A', weight: 700, step: 2 }
          ];
          const P0 = { x: xOf(0), y: 215 }, PP = { x: xOf(p), y: 215 }, PM = { x: xOf(m), y: 215 }, PQ = { x: xOf(q * p), y: 215 };
          const bar = (x1, x2, y, h, id, st, grp) => ({ id, pts: [{ x: x1, y: y - h }, { x: x2, y: y - h }, { x: x2, y: y + h }, { x: x1, y: y + h }], step: st, areaGroup: grp });
          const segNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M"], polyNames = [], ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M"];
          const segments = [...nl.segments];
          const polygons = [bar(P0.x, PP.x, 215, 7, 'pPrime', 1, 'A'), bar(P0.x, PM.x, 295, 7, 'pNum', 1, r === 0 ? 'B' : 'C')];
          const points = [], seenPt = new Set();
          const segPairs = [[P0, PP], [P0, PM], [P0, PQ], [PQ, PM]];
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const isA = (i === 0), isB = (i === 1);
              points.push({ id: 'pt:' + pk, key: isA ? 'A2' : (isB ? 'B2' : pk), label: pk, x: isA ? PP.x : (isB ? PM.x : pair[1].x), y: 215, draggable: isA || isB, step: i < 2 ? 1 : 2, dx: 0, dy: isA ? -16 : -26 });
            }
          });
          const pool = [PP, PM, PQ, P0];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: 26 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(P0.x, PM.x, 295, 6, 'tri:' + pn, 2, 'B')));
          return {
            metrics: `Dělitelnost prvočíslem na ose (VII.33): p=${p}, m=${m} ⇒ ${m} = ${q}·${p} + ${r} (${r === 0 ? 'dělí' : 'nesoudělná'})`,
            areaLegend: [{ group: 'A', label: `Krok prvočísla p = ${p}` }, { group: 'B', label: `Dělitelný násobek (${q}·${p})` }, { group: 'C', label: `Nenulový zbytek r = ${r}` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'VII.34': {
        defaults: { A2: { x: 170, y: 225 }, B2: { x: 245, y: 225 } },
        build(f) {
          const gcd = (x, y) => (y ? gcd(y, x % y) : x);
          const a = Math.max(2, Math.min(8, Math.round((f.A2.x - 58) / 28)));
          const b = Math.max(3, Math.min(9, Math.round((f.B2.x - 58) / 28)));
          const g = gcd(a, b), lcm = Math.min(36, (a * b) / g);
          const maxV = Math.max(12, lcm);
          const nl = numberLine({ x0: 58, y: 225, maxVal: maxV, width: 444, step: 0, prefix: 'lcm', title: 'ℕ' });
          const xOf = nl.xOf;
          const cntA = Math.floor(lcm / a), cntB = Math.floor(lcm / b);
          const arcs = [
            ...jumpArcs({ xOf, y: 225, startVal: 0, jumpLen: a, count: cntA, dir: 'up', color: '#1B4F8C', step: 1, labelFn: (i) => `+${a}` }),
            ...jumpArcs({ xOf, y: 225, startVal: 0, jumpLen: b, count: cntB, dir: 'down', color: '#1E7680', step: 1, labelFn: (i) => `+${b}` })
          ];
          const labels = [
            ...nl.labels,
            { x: xOf(lcm), y: 120, text: `NSN(${a}, ${b}) = ${lcm}`, size: 13, color: '#B07D2B', weight: 700, step: 2 },
            { x: 280, y: 375, text: `Horní skoky po a=${a} (${cntA}×) a spodní po b=${b} (${cntB}×) se poprvé potkají v ${lcm}`, size: 11, color: '#3E362B', weight: 600, step: 2 }
          ];
          const P0 = { x: xOf(0), y: 225 }, PA = { x: xOf(a), y: 225 }, PB = { x: xOf(b), y: 225 }, PL = { x: xOf(lcm), y: 225 };
          const bar = (x1, x2, y, h, id, st, grp) => ({ id, pts: [{ x: x1, y: y - h }, { x: x2, y: y - h }, { x: x2, y: y + h }, { x: x1, y: y + h }], step: st, areaGroup: grp });
          const segNames = ["A", "B", "C", "D", "E", "F", "G", "H"], polyNames = [], ptNames = ["A", "B", "C", "D", "E", "F", "G", "H"];
          const segments = [...nl.segments, { id: 'seg:_lcm_pin', a: { x: PL.x, y: 132 }, b: { x: PL.x, y: 315 }, step: 2, cls: 'hypothetical' }];
          const polygons = [bar(P0.x, PA.x, 225, 6, 'pA', 1, 'A'), bar(P0.x, PB.x, 225, 4, 'pB', 1, 'B'), bar(P0.x, PL.x, 345, 7, 'pLCM', 2, 'C')];
          const points = [], seenPt = new Set();
          const segPairs = [[P0, PA], [P0, PB], [P0, PL], [PA, PL], [PB, PL]];
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const isA = (i === 0), isB = (i === 1);
              points.push({ id: 'pt:' + pk, key: isA ? 'A2' : (isB ? 'B2' : pk), label: pk, x: isA ? PA.x : (isB ? PB.x : pair[1].x), y: pair[1].y, draggable: isA || isB, step: i < 2 ? 1 : 2, dx: 0, dy: isA ? -16 : 26 });
            }
          });
          const pool = [PA, PB, PL, P0];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const q = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: q.x, y: q.y, step: 2, dx: 0, dy: -16 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(P0.x, idx % 2 === 0 ? PA.x : PL.x, 345, 6, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Nejmenší společný násobek na ose (VII.34): a=${a}, b=${b} ⇒ NSN(${a}, ${b}) = ${lcm} (NSD = ${g})`,
            areaLegend: [{ group: 'A', label: `Skoky po a = ${a} (nahoře)` }, { group: 'B', label: `Skoky po b = ${b} (dole)` }, { group: 'C', label: `Společný násobek NSN = ${lcm}` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'VII.35': {
        defaults: { A2: { x: 170, y: 225 }, B2: { x: 245, y: 225 } },
        build(f) {
          const gcd = (x, y) => (y ? gcd(y, x % y) : x);
          const a = Math.max(2, Math.min(8, Math.round((f.A2.x - 58) / 28)));
          const b = Math.max(3, Math.min(9, Math.round((f.B2.x - 58) / 28)));
          const g = gcd(a, b), lcm = Math.min(36, (a * b) / g);
          const maxV = Math.max(12, lcm);
          const nl = numberLine({ x0: 58, y: 225, maxVal: maxV, width: 444, step: 0, prefix: 'lcm', title: 'ℕ' });
          const xOf = nl.xOf;
          const cntA = Math.floor(lcm / a), cntB = Math.floor(lcm / b);
          const arcs = [
            ...jumpArcs({ xOf, y: 225, startVal: 0, jumpLen: a, count: cntA, dir: 'up', color: '#1B4F8C', step: 1, labelFn: (i) => `+${a}` }),
            ...jumpArcs({ xOf, y: 225, startVal: 0, jumpLen: b, count: cntB, dir: 'down', color: '#1E7680', step: 1, labelFn: (i) => `+${b}` })
          ];
          const labels = [
            ...nl.labels,
            { x: xOf(lcm), y: 120, text: `NSN(${a}, ${b}) = ${lcm}`, size: 13, color: '#B07D2B', weight: 700, step: 2 },
            { x: 280, y: 375, text: `Horní skoky po a=${a} (${cntA}×) a spodní po b=${b} (${cntB}×) se poprvé potkají v ${lcm}`, size: 11, color: '#3E362B', weight: 600, step: 2 }
          ];
          const P0 = { x: xOf(0), y: 225 }, PA = { x: xOf(a), y: 225 }, PB = { x: xOf(b), y: 225 }, PL = { x: xOf(lcm), y: 225 };
          const bar = (x1, x2, y, h, id, st, grp) => ({ id, pts: [{ x: x1, y: y - h }, { x: x2, y: y - h }, { x: x2, y: y + h }, { x: x1, y: y + h }], step: st, areaGroup: grp });
          const segNames = ["A", "B", "CD", "CF", "DF", "E"], polyNames = [], ptNames = ["A", "B", "C", "D", "E", "F"];
          const segments = [...nl.segments, { id: 'seg:_lcm_pin', a: { x: PL.x, y: 132 }, b: { x: PL.x, y: 315 }, step: 2, cls: 'hypothetical' }];
          const polygons = [bar(P0.x, PA.x, 225, 6, 'pA', 1, 'A'), bar(P0.x, PB.x, 225, 4, 'pB', 1, 'B'), bar(P0.x, PL.x, 345, 7, 'pLCM', 2, 'C')];
          const points = [], seenPt = new Set();
          const segPairs = [[P0, PA], [P0, PB], [P0, PL], [PA, PL], [PB, PL]];
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const isA = (i === 0), isB = (i === 1);
              points.push({ id: 'pt:' + pk, key: isA ? 'A2' : (isB ? 'B2' : pk), label: pk, x: isA ? PA.x : (isB ? PB.x : pair[1].x), y: pair[1].y, draggable: isA || isB, step: i < 2 ? 1 : 2, dx: 0, dy: isA ? -16 : 26 });
            }
          });
          const pool = [PA, PB, PL, P0];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const q = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: q.x, y: q.y, step: 2, dx: 0, dy: -16 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(P0.x, idx % 2 === 0 ? PA.x : PL.x, 345, 6, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Nejmenší společný násobek na ose (VII.35): a=${a}, b=${b} ⇒ NSN(${a}, ${b}) = ${lcm} (NSD = ${g})`,
            areaLegend: [{ group: 'A', label: `Skoky po a = ${a} (nahoře)` }, { group: 'B', label: `Skoky po b = ${b} (dole)` }, { group: 'C', label: `Společný násobek NSN = ${lcm}` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'VII.36': {
        defaults: { A2: { x: 170, y: 225 }, B2: { x: 245, y: 225 } },
        build(f) {
          const gcd = (x, y) => (y ? gcd(y, x % y) : x);
          const a = Math.max(2, Math.min(8, Math.round((f.A2.x - 58) / 28)));
          const b = Math.max(3, Math.min(9, Math.round((f.B2.x - 58) / 28)));
          const g = gcd(a, b), lcm = Math.min(36, (a * b) / g);
          const maxV = Math.max(12, lcm);
          const nl = numberLine({ x0: 58, y: 225, maxVal: maxV, width: 444, step: 0, prefix: 'lcm', title: 'ℕ' });
          const xOf = nl.xOf;
          const cntA = Math.floor(lcm / a), cntB = Math.floor(lcm / b);
          const arcs = [
            ...jumpArcs({ xOf, y: 225, startVal: 0, jumpLen: a, count: cntA, dir: 'up', color: '#1B4F8C', step: 1, labelFn: (i) => `+${a}` }),
            ...jumpArcs({ xOf, y: 225, startVal: 0, jumpLen: b, count: cntB, dir: 'down', color: '#1E7680', step: 1, labelFn: (i) => `+${b}` })
          ];
          const labels = [
            ...nl.labels,
            { x: xOf(lcm), y: 120, text: `NSN(${a}, ${b}) = ${lcm}`, size: 13, color: '#B07D2B', weight: 700, step: 2 },
            { x: 280, y: 375, text: `Horní skoky po a=${a} (${cntA}×) a spodní po b=${b} (${cntB}×) se poprvé potkají v ${lcm}`, size: 11, color: '#3E362B', weight: 600, step: 2 }
          ];
          const P0 = { x: xOf(0), y: 225 }, PA = { x: xOf(a), y: 225 }, PB = { x: xOf(b), y: 225 }, PL = { x: xOf(lcm), y: 225 };
          const bar = (x1, x2, y, h, id, st, grp) => ({ id, pts: [{ x: x1, y: y - h }, { x: x2, y: y - h }, { x: x2, y: y + h }, { x: x1, y: y + h }], step: st, areaGroup: grp });
          const segNames = ["A", "B", "C", "D", "E", "F"], polyNames = [], ptNames = ["A", "B", "C", "D", "E", "F"];
          const segments = [...nl.segments, { id: 'seg:_lcm_pin', a: { x: PL.x, y: 132 }, b: { x: PL.x, y: 315 }, step: 2, cls: 'hypothetical' }];
          const polygons = [bar(P0.x, PA.x, 225, 6, 'pA', 1, 'A'), bar(P0.x, PB.x, 225, 4, 'pB', 1, 'B'), bar(P0.x, PL.x, 345, 7, 'pLCM', 2, 'C')];
          const points = [], seenPt = new Set();
          const segPairs = [[P0, PA], [P0, PB], [P0, PL], [PA, PL], [PB, PL]];
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const isA = (i === 0), isB = (i === 1);
              points.push({ id: 'pt:' + pk, key: isA ? 'A2' : (isB ? 'B2' : pk), label: pk, x: isA ? PA.x : (isB ? PB.x : pair[1].x), y: pair[1].y, draggable: isA || isB, step: i < 2 ? 1 : 2, dx: 0, dy: isA ? -16 : 26 });
            }
          });
          const pool = [PA, PB, PL, P0];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const q = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: q.x, y: q.y, step: 2, dx: 0, dy: -16 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(P0.x, idx % 2 === 0 ? PA.x : PL.x, 345, 6, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Nejmenší společný násobek na ose (VII.36): a=${a}, b=${b} ⇒ NSN(${a}, ${b}) = ${lcm} (NSD = ${g})`,
            areaLegend: [{ group: 'A', label: `Skoky po a = ${a} (nahoře)` }, { group: 'B', label: `Skoky po b = ${b} (dole)` }, { group: 'C', label: `Společný násobek NSN = ${lcm}` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'VII.37': {
        defaults: { A2: { x: 165, y: 185 }, B2: { x: 415, y: 185 } },
        build(f) {
          const primes = [2, 3, 5, 7];
          const pIdx = Math.max(0, Math.min(3, Math.round((f.A2.x - 95) / 55)));
          const p = primes[pIdx];
          const m = Math.max(p + 2, Math.min(24, Math.round((f.B2.x - 58) / 18)));
          const q = Math.floor(m / p), r = m % p;
          const nl = numberLine({ x0: 58, y: 215, maxVal: Math.max(18, m + 1), width: 444, step: 0, prefix: 'pr', title: 'ℕ' });
          const xOf = nl.xOf;
          const arcs = [
            ...jumpArcs({ xOf, y: 215, startVal: 0, jumpLen: p, count: q, dir: 'up', color: '#1B4F8C', step: 1, labelFn: () => `+${p}` }),
            ...(r > 0 ? jumpArcs({ xOf, y: 215, startVal: q * p, jumpLen: r, count: 1, dir: 'down', color: '#9E442A', step: 2, label: `zbytek ${r}`, h: 26 }) : [])
          ];
          const labels = [
            ...nl.labels,
            { x: 280, y: 345, text: r === 0 ? `Prvočíslo p=${p} přesně měří m=${m} (${q}×${p} = ${m})` : `p=${p} neměří m=${m} (${q}×${p} + ${r}) ⇒ nesoudělná!`, size: 12, color: r === 0 ? '#1E7680' : '#9E442A', weight: 700, step: 2 }
          ];
          const P0 = { x: xOf(0), y: 215 }, PP = { x: xOf(p), y: 215 }, PM = { x: xOf(m), y: 215 }, PQ = { x: xOf(q * p), y: 215 };
          const bar = (x1, x2, y, h, id, st, grp) => ({ id, pts: [{ x: x1, y: y - h }, { x: x2, y: y - h }, { x: x2, y: y + h }, { x: x1, y: y + h }], step: st, areaGroup: grp });
          const segNames = ["A", "B", "C", "D"], polyNames = [], ptNames = ["A", "B", "C", "D"];
          const segments = [...nl.segments];
          const polygons = [bar(P0.x, PP.x, 215, 7, 'pPrime', 1, 'A'), bar(P0.x, PM.x, 295, 7, 'pNum', 1, r === 0 ? 'B' : 'C')];
          const points = [], seenPt = new Set();
          const segPairs = [[P0, PP], [P0, PM], [P0, PQ], [PQ, PM]];
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const isA = (i === 0), isB = (i === 1);
              points.push({ id: 'pt:' + pk, key: isA ? 'A2' : (isB ? 'B2' : pk), label: pk, x: isA ? PP.x : (isB ? PM.x : pair[1].x), y: 215, draggable: isA || isB, step: i < 2 ? 1 : 2, dx: 0, dy: isA ? -16 : -26 });
            }
          });
          const pool = [PP, PM, PQ, P0];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: 26 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(P0.x, PM.x, 295, 6, 'tri:' + pn, 2, 'B')));
          return {
            metrics: `Dělitelnost prvočíslem na ose (VII.37): p=${p}, m=${m} ⇒ ${m} = ${q}·${p} + ${r} (${r === 0 ? 'dělí' : 'nesoudělná'})`,
            areaLegend: [{ group: 'A', label: `Krok prvočísla p = ${p}` }, { group: 'B', label: `Dělitelný násobek (${q}·${p})` }, { group: 'C', label: `Nenulový zbytek r = ${r}` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'VII.38': {
        defaults: { A2: { x: 165, y: 185 }, B2: { x: 415, y: 185 } },
        build(f) {
          const primes = [2, 3, 5, 7];
          const pIdx = Math.max(0, Math.min(3, Math.round((f.A2.x - 95) / 55)));
          const p = primes[pIdx];
          const m = Math.max(p + 2, Math.min(24, Math.round((f.B2.x - 58) / 18)));
          const q = Math.floor(m / p), r = m % p;
          const nl = numberLine({ x0: 58, y: 215, maxVal: Math.max(18, m + 1), width: 444, step: 0, prefix: 'pr', title: 'ℕ' });
          const xOf = nl.xOf;
          const arcs = [
            ...jumpArcs({ xOf, y: 215, startVal: 0, jumpLen: p, count: q, dir: 'up', color: '#1B4F8C', step: 1, labelFn: () => `+${p}` }),
            ...(r > 0 ? jumpArcs({ xOf, y: 215, startVal: q * p, jumpLen: r, count: 1, dir: 'down', color: '#9E442A', step: 2, label: `zbytek ${r}`, h: 26 }) : [])
          ];
          const labels = [
            ...nl.labels,
            { x: 280, y: 345, text: r === 0 ? `Prvočíslo p=${p} přesně měří m=${m} (${q}×${p} = ${m})` : `p=${p} neměří m=${m} (${q}×${p} + ${r}) ⇒ nesoudělná!`, size: 12, color: r === 0 ? '#1E7680' : '#9E442A', weight: 700, step: 2 }
          ];
          const P0 = { x: xOf(0), y: 215 }, PP = { x: xOf(p), y: 215 }, PM = { x: xOf(m), y: 215 }, PQ = { x: xOf(q * p), y: 215 };
          const bar = (x1, x2, y, h, id, st, grp) => ({ id, pts: [{ x: x1, y: y - h }, { x: x2, y: y - h }, { x: x2, y: y + h }, { x: x1, y: y + h }], step: st, areaGroup: grp });
          const segNames = ["A", "B", "C", "D"], polyNames = [], ptNames = ["A", "B", "C", "D"];
          const segments = [...nl.segments];
          const polygons = [bar(P0.x, PP.x, 215, 7, 'pPrime', 1, 'A'), bar(P0.x, PM.x, 295, 7, 'pNum', 1, r === 0 ? 'B' : 'C')];
          const points = [], seenPt = new Set();
          const segPairs = [[P0, PP], [P0, PM], [P0, PQ], [PQ, PM]];
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const isA = (i === 0), isB = (i === 1);
              points.push({ id: 'pt:' + pk, key: isA ? 'A2' : (isB ? 'B2' : pk), label: pk, x: isA ? PP.x : (isB ? PM.x : pair[1].x), y: 215, draggable: isA || isB, step: i < 2 ? 1 : 2, dx: 0, dy: isA ? -16 : -26 });
            }
          });
          const pool = [PP, PM, PQ, P0];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: 26 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(P0.x, PM.x, 295, 6, 'tri:' + pn, 2, 'B')));
          return {
            metrics: `Dělitelnost prvočíslem na ose (VII.38): p=${p}, m=${m} ⇒ ${m} = ${q}·${p} + ${r} (${r === 0 ? 'dělí' : 'nesoudělná'})`,
            areaLegend: [{ group: 'A', label: `Krok prvočísla p = ${p}` }, { group: 'B', label: `Dělitelný násobek (${q}·${p})` }, { group: 'C', label: `Nenulový zbytek r = ${r}` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'VII.39': {
        defaults: { A2: { x: 165, y: 185 }, B2: { x: 415, y: 185 } },
        build(f) {
          const primes = [2, 3, 5, 7];
          const pIdx = Math.max(0, Math.min(3, Math.round((f.A2.x - 95) / 55)));
          const p = primes[pIdx];
          const m = Math.max(p + 2, Math.min(24, Math.round((f.B2.x - 58) / 18)));
          const q = Math.floor(m / p), r = m % p;
          const nl = numberLine({ x0: 58, y: 215, maxVal: Math.max(18, m + 1), width: 444, step: 0, prefix: 'pr', title: 'ℕ' });
          const xOf = nl.xOf;
          const arcs = [
            ...jumpArcs({ xOf, y: 215, startVal: 0, jumpLen: p, count: q, dir: 'up', color: '#1B4F8C', step: 1, labelFn: () => `+${p}` }),
            ...(r > 0 ? jumpArcs({ xOf, y: 215, startVal: q * p, jumpLen: r, count: 1, dir: 'down', color: '#9E442A', step: 2, label: `zbytek ${r}`, h: 26 }) : [])
          ];
          const labels = [
            ...nl.labels,
            { x: 280, y: 345, text: r === 0 ? `Prvočíslo p=${p} přesně měří m=${m} (${q}×${p} = ${m})` : `p=${p} neměří m=${m} (${q}×${p} + ${r}) ⇒ nesoudělná!`, size: 12, color: r === 0 ? '#1E7680' : '#9E442A', weight: 700, step: 2 }
          ];
          const P0 = { x: xOf(0), y: 215 }, PP = { x: xOf(p), y: 215 }, PM = { x: xOf(m), y: 215 }, PQ = { x: xOf(q * p), y: 215 };
          const bar = (x1, x2, y, h, id, st, grp) => ({ id, pts: [{ x: x1, y: y - h }, { x: x2, y: y - h }, { x: x2, y: y + h }, { x: x1, y: y + h }], step: st, areaGroup: grp });
          const segNames = ["D", "E", "F", "G", "H"], polyNames = [], ptNames = ["D", "E", "F", "G", "H"];
          const segments = [...nl.segments];
          const polygons = [bar(P0.x, PP.x, 215, 7, 'pPrime', 1, 'A'), bar(P0.x, PM.x, 295, 7, 'pNum', 1, r === 0 ? 'B' : 'C')];
          const points = [], seenPt = new Set();
          const segPairs = [[P0, PP], [P0, PM], [P0, PQ], [PQ, PM]];
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const isA = (i === 0), isB = (i === 1);
              points.push({ id: 'pt:' + pk, key: isA ? 'A2' : (isB ? 'B2' : pk), label: pk, x: isA ? PP.x : (isB ? PM.x : pair[1].x), y: 215, draggable: isA || isB, step: i < 2 ? 1 : 2, dx: 0, dy: isA ? -16 : -26 });
            }
          });
          const pool = [PP, PM, PQ, P0];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: 26 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(P0.x, PM.x, 295, 6, 'tri:' + pn, 2, 'B')));
          return {
            metrics: `Dělitelnost prvočíslem na ose (VII.39): p=${p}, m=${m} ⇒ ${m} = ${q}·${p} + ${r} (${r === 0 ? 'dělí' : 'nesoudělná'})`,
            areaLegend: [{ group: 'A', label: `Krok prvočísla p = ${p}` }, { group: 'B', label: `Dělitelný násobek (${q}·${p})` }, { group: 'C', label: `Nenulový zbytek r = ${r}` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      }
