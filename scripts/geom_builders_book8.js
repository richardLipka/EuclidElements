      'VIII.1': {
        defaults: { A2: { x: 145, y: 95 }, D2: { x: 225, y: 95 } },
        build(f) {
          const gcd = (x, y) => (y ? gcd(y, x % y) : x);
          const p0 = Math.max(1, Math.min(3, Math.round((f.A2.x - 58) / 42)));
          const q0 = Math.max(p0 + 1, Math.min(4, Math.round((f.D2.x - 58) / 52)));
          const g = gcd(p0, q0), p = p0 / g, q = q0 / g;
          const terms = [p * p * p, p * p * q, p * q * q, q * q * q];
          const maxV = Math.max(12, terms[terms.length - 1] + 1);
          const nl = numberLine({ x0: 58, y: 245, maxVal: maxV, width: 444, step: 0, prefix: 'gp', title: 'ℕ' });
          const xOf = nl.xOf;
          const mulLbl = p === 1 ? `×${q}` : `×${q}/${p}`;
          const arcs = [];
          for (let i = 0; i < terms.length - 1; i++) {
            const x1 = xOf(terms[i]), x2 = xOf(terms[i + 1]);
            arcs.push({ x1, x2, y: 245, h: Math.max(24, Math.min(58, (x2 - x1) * 0.45)), dir: 'up', color: i % 2 === 0 ? '#1B4F8C' : '#1E7680', label: mulLbl, step: i === 0 ? 1 : 2, arrow: true });
          }
          arcs.push({ x1: xOf(terms[0]), x2: xOf(terms[terms.length - 1]), y: 245, h: 42, dir: 'down', color: '#B07D2B', dash: '5 3', label: `${terms[0]} → ${terms[terms.length - 1]}`, step: 2, arrow: true });
          const labels = [
            ...nl.labels,
            ...terms.map((tv, i) => ({ x: xOf(tv), y: 224, text: String(tv), size: 11, color: '#1B4F8C', weight: 700, step: 1 })),
            { x: 280, y: 360, text: `Spojitá úměra (${p}:${q}):  ${terms.join('  :  ')}  (každý skok ${mulLbl})`, size: 12, color: '#1B4F8C', weight: 700, step: 2 }
          ];
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const P0 = { x: xOf(0), y: 245 };
          const Tpts = terms.map(v => ({ x: xOf(v), y: 245 }));
          const CtrlA = { x: 58 + p0 * 42, y: 95 }, CtrlD = { x: 58 + q0 * 52, y: 95 };
          const segNames = ["A", "B", "C", "D", "E", "F", "G", "H"], polyNames = [], ptNames = ["A", "B", "C", "D", "E", "F", "G", "H"];
          const segments = [
            ...nl.segments,
            { id: 'seg:_c_p', a: { x: 58, y: 95 }, b: CtrlA, step: 1, cls: 'construction' },
            { id: 'seg:_c_q', a: { x: 58, y: 115 }, b: { x: CtrlD.x, y: 115 }, step: 1, cls: 'construction' }
          ];
          const polygons = [
            bar(58, CtrlA.x, 95, 6, 'pP', 1, 'A'),
            bar(58, CtrlD.x, 115, 6, 'pQ', 1, 'B'),
            ...terms.map((tv, idx) => bar(xOf(0), xOf(tv), 245 + (idx === 0 ? -4 : 0), 4, 'pT' + idx, 1, idx === 0 || idx === terms.length - 1 ? 'A' : 'B'))
          ];
          const points = [], seenPt = new Set();
          const segPairs = Tpts.map(tp => [P0, tp]);
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const isA = (i === 0), isD = (i === 1);
              points.push({ id: 'pt:' + pk, key: isA ? 'A2' : (isD ? 'D2' : pk), label: pk, x: isA ? CtrlA.x : (isD ? CtrlD.x : pair[1].x), y: isA || isD ? 95 : pair[1].y, draggable: isA || isD, step: i < 2 ? 1 : 2, dx: 0, dy: -14 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = Tpts[idx % Tpts.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -16 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(xOf(0), Tpts[idx % Tpts.length].x, 245, 5, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Geometrická posloupnost na ose (VIII.1): poměr ${p}:${q} ⇒ členy ${terms.join(', ')} (násobné skoky ${mulLbl})`,
            areaLegend: [{ group: 'A', label: `Krajní členy (${terms[0]}, ${terms[terms.length - 1]})` }, { group: 'B', label: `Střední úměrné (${terms.slice(1, -1).join(', ')})` }, { group: 'C', label: `Krok ${mulLbl}` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'VIII.2': {
        defaults: { A2: { x: 145, y: 95 }, D2: { x: 225, y: 95 } },
        build(f) {
          const gcd = (x, y) => (y ? gcd(y, x % y) : x);
          const p0 = Math.max(1, Math.min(3, Math.round((f.A2.x - 58) / 42)));
          const q0 = Math.max(p0 + 1, Math.min(4, Math.round((f.D2.x - 58) / 52)));
          const g = gcd(p0, q0), p = p0 / g, q = q0 / g;
          const terms = [p * p * p, p * p * q, p * q * q, q * q * q];
          const maxV = Math.max(12, terms[terms.length - 1] + 1);
          const nl = numberLine({ x0: 58, y: 245, maxVal: maxV, width: 444, step: 0, prefix: 'gp', title: 'ℕ' });
          const xOf = nl.xOf;
          const mulLbl = p === 1 ? `×${q}` : `×${q}/${p}`;
          const arcs = [];
          for (let i = 0; i < terms.length - 1; i++) {
            const x1 = xOf(terms[i]), x2 = xOf(terms[i + 1]);
            arcs.push({ x1, x2, y: 245, h: Math.max(24, Math.min(58, (x2 - x1) * 0.45)), dir: 'up', color: i % 2 === 0 ? '#1B4F8C' : '#1E7680', label: mulLbl, step: i === 0 ? 1 : 2, arrow: true });
          }
          arcs.push({ x1: xOf(terms[0]), x2: xOf(terms[terms.length - 1]), y: 245, h: 42, dir: 'down', color: '#B07D2B', dash: '5 3', label: `${terms[0]} → ${terms[terms.length - 1]}`, step: 2, arrow: true });
          const labels = [
            ...nl.labels,
            ...terms.map((tv, i) => ({ x: xOf(tv), y: 224, text: String(tv), size: 11, color: '#1B4F8C', weight: 700, step: 1 })),
            { x: 280, y: 360, text: `Spojitá úměra (${p}:${q}):  ${terms.join('  :  ')}  (každý skok ${mulLbl})`, size: 12, color: '#1B4F8C', weight: 700, step: 2 }
          ];
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const P0 = { x: xOf(0), y: 245 };
          const Tpts = terms.map(v => ({ x: xOf(v), y: 245 }));
          const CtrlA = { x: 58 + p0 * 42, y: 95 }, CtrlD = { x: 58 + q0 * 52, y: 95 };
          const segNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K"], polyNames = [], ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K"];
          const segments = [
            ...nl.segments,
            { id: 'seg:_c_p', a: { x: 58, y: 95 }, b: CtrlA, step: 1, cls: 'construction' },
            { id: 'seg:_c_q', a: { x: 58, y: 115 }, b: { x: CtrlD.x, y: 115 }, step: 1, cls: 'construction' }
          ];
          const polygons = [
            bar(58, CtrlA.x, 95, 6, 'pP', 1, 'A'),
            bar(58, CtrlD.x, 115, 6, 'pQ', 1, 'B'),
            ...terms.map((tv, idx) => bar(xOf(0), xOf(tv), 245 + (idx === 0 ? -4 : 0), 4, 'pT' + idx, 1, idx === 0 || idx === terms.length - 1 ? 'A' : 'B'))
          ];
          const points = [], seenPt = new Set();
          const segPairs = Tpts.map(tp => [P0, tp]);
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const isA = (i === 0), isD = (i === 1);
              points.push({ id: 'pt:' + pk, key: isA ? 'A2' : (isD ? 'D2' : pk), label: pk, x: isA ? CtrlA.x : (isD ? CtrlD.x : pair[1].x), y: isA || isD ? 95 : pair[1].y, draggable: isA || isD, step: i < 2 ? 1 : 2, dx: 0, dy: -14 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = Tpts[idx % Tpts.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -16 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(xOf(0), Tpts[idx % Tpts.length].x, 245, 5, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Geometrická posloupnost na ose (VIII.2): poměr ${p}:${q} ⇒ členy ${terms.join(', ')} (násobné skoky ${mulLbl})`,
            areaLegend: [{ group: 'A', label: `Krajní členy (${terms[0]}, ${terms[terms.length - 1]})` }, { group: 'B', label: `Střední úměrné (${terms.slice(1, -1).join(', ')})` }, { group: 'C', label: `Krok ${mulLbl}` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'VIII.3': {
        defaults: { A2: { x: 145, y: 95 }, D2: { x: 225, y: 95 } },
        build(f) {
          const gcd = (x, y) => (y ? gcd(y, x % y) : x);
          const p0 = Math.max(1, Math.min(3, Math.round((f.A2.x - 58) / 42)));
          const q0 = Math.max(p0 + 1, Math.min(4, Math.round((f.D2.x - 58) / 52)));
          const g = gcd(p0, q0), p = p0 / g, q = q0 / g;
          const terms = [p * p * p, p * p * q, p * q * q, q * q * q];
          const maxV = Math.max(12, terms[terms.length - 1] + 1);
          const nl = numberLine({ x0: 58, y: 245, maxVal: maxV, width: 444, step: 0, prefix: 'gp', title: 'ℕ' });
          const xOf = nl.xOf;
          const mulLbl = p === 1 ? `×${q}` : `×${q}/${p}`;
          const arcs = [];
          for (let i = 0; i < terms.length - 1; i++) {
            const x1 = xOf(terms[i]), x2 = xOf(terms[i + 1]);
            arcs.push({ x1, x2, y: 245, h: Math.max(24, Math.min(58, (x2 - x1) * 0.45)), dir: 'up', color: i % 2 === 0 ? '#1B4F8C' : '#1E7680', label: mulLbl, step: i === 0 ? 1 : 2, arrow: true });
          }
          arcs.push({ x1: xOf(terms[0]), x2: xOf(terms[terms.length - 1]), y: 245, h: 42, dir: 'down', color: '#B07D2B', dash: '5 3', label: `${terms[0]} → ${terms[terms.length - 1]}`, step: 2, arrow: true });
          const labels = [
            ...nl.labels,
            ...terms.map((tv, i) => ({ x: xOf(tv), y: 224, text: String(tv), size: 11, color: '#1B4F8C', weight: 700, step: 1 })),
            { x: 280, y: 360, text: `Spojitá úměra (${p}:${q}):  ${terms.join('  :  ')}  (každý skok ${mulLbl})`, size: 12, color: '#1B4F8C', weight: 700, step: 2 }
          ];
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const P0 = { x: xOf(0), y: 245 };
          const Tpts = terms.map(v => ({ x: xOf(v), y: 245 }));
          const CtrlA = { x: 58 + p0 * 42, y: 95 }, CtrlD = { x: 58 + q0 * 52, y: 95 };
          const segNames = ["A", "B", "C", "D", "E", "F", "L", "M", "N", "O"], polyNames = [], ptNames = ["A", "B", "C", "D", "E", "F", "L", "M", "N", "O"];
          const segments = [
            ...nl.segments,
            { id: 'seg:_c_p', a: { x: 58, y: 95 }, b: CtrlA, step: 1, cls: 'construction' },
            { id: 'seg:_c_q', a: { x: 58, y: 115 }, b: { x: CtrlD.x, y: 115 }, step: 1, cls: 'construction' }
          ];
          const polygons = [
            bar(58, CtrlA.x, 95, 6, 'pP', 1, 'A'),
            bar(58, CtrlD.x, 115, 6, 'pQ', 1, 'B'),
            ...terms.map((tv, idx) => bar(xOf(0), xOf(tv), 245 + (idx === 0 ? -4 : 0), 4, 'pT' + idx, 1, idx === 0 || idx === terms.length - 1 ? 'A' : 'B'))
          ];
          const points = [], seenPt = new Set();
          const segPairs = Tpts.map(tp => [P0, tp]);
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const isA = (i === 0), isD = (i === 1);
              points.push({ id: 'pt:' + pk, key: isA ? 'A2' : (isD ? 'D2' : pk), label: pk, x: isA ? CtrlA.x : (isD ? CtrlD.x : pair[1].x), y: isA || isD ? 95 : pair[1].y, draggable: isA || isD, step: i < 2 ? 1 : 2, dx: 0, dy: -14 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = Tpts[idx % Tpts.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -16 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(xOf(0), Tpts[idx % Tpts.length].x, 245, 5, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Geometrická posloupnost na ose (VIII.3): poměr ${p}:${q} ⇒ členy ${terms.join(', ')} (násobné skoky ${mulLbl})`,
            areaLegend: [{ group: 'A', label: `Krajní členy (${terms[0]}, ${terms[terms.length - 1]})` }, { group: 'B', label: `Střední úměrné (${terms.slice(1, -1).join(', ')})` }, { group: 'C', label: `Krok ${mulLbl}` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'VIII.4': {
        defaults: { A2: { x: 145, y: 95 }, D2: { x: 225, y: 95 } },
        build(f) {
          const gcd = (x, y) => (y ? gcd(y, x % y) : x);
          const p0 = Math.max(1, Math.min(3, Math.round((f.A2.x - 58) / 42)));
          const q0 = Math.max(p0 + 1, Math.min(4, Math.round((f.D2.x - 58) / 52)));
          const g = gcd(p0, q0), p = p0 / g, q = q0 / g;
          const terms = [p * p * p, p * p * q, p * q * q, q * q * q];
          const maxV = Math.max(12, terms[terms.length - 1] + 1);
          const nl = numberLine({ x0: 58, y: 245, maxVal: maxV, width: 444, step: 0, prefix: 'gp', title: 'ℕ' });
          const xOf = nl.xOf;
          const mulLbl = p === 1 ? `×${q}` : `×${q}/${p}`;
          const arcs = [];
          for (let i = 0; i < terms.length - 1; i++) {
            const x1 = xOf(terms[i]), x2 = xOf(terms[i + 1]);
            arcs.push({ x1, x2, y: 245, h: Math.max(24, Math.min(58, (x2 - x1) * 0.45)), dir: 'up', color: i % 2 === 0 ? '#1B4F8C' : '#1E7680', label: mulLbl, step: i === 0 ? 1 : 2, arrow: true });
          }
          arcs.push({ x1: xOf(terms[0]), x2: xOf(terms[terms.length - 1]), y: 245, h: 42, dir: 'down', color: '#B07D2B', dash: '5 3', label: `${terms[0]} → ${terms[terms.length - 1]}`, step: 2, arrow: true });
          const labels = [
            ...nl.labels,
            ...terms.map((tv, i) => ({ x: xOf(tv), y: 224, text: String(tv), size: 11, color: '#1B4F8C', weight: 700, step: 1 })),
            { x: 280, y: 360, text: `Spojitá úměra (${p}:${q}):  ${terms.join('  :  ')}  (každý skok ${mulLbl})`, size: 12, color: '#1B4F8C', weight: 700, step: 2 }
          ];
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const P0 = { x: xOf(0), y: 245 };
          const Tpts = terms.map(v => ({ x: xOf(v), y: 245 }));
          const CtrlA = { x: 58 + p0 * 42, y: 95 }, CtrlD = { x: 58 + q0 * 52, y: 95 };
          const segNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "N", "O", "P", "Q"], polyNames = [], ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "N", "O", "P", "Q"];
          const segments = [
            ...nl.segments,
            { id: 'seg:_c_p', a: { x: 58, y: 95 }, b: CtrlA, step: 1, cls: 'construction' },
            { id: 'seg:_c_q', a: { x: 58, y: 115 }, b: { x: CtrlD.x, y: 115 }, step: 1, cls: 'construction' }
          ];
          const polygons = [
            bar(58, CtrlA.x, 95, 6, 'pP', 1, 'A'),
            bar(58, CtrlD.x, 115, 6, 'pQ', 1, 'B'),
            ...terms.map((tv, idx) => bar(xOf(0), xOf(tv), 245 + (idx === 0 ? -4 : 0), 4, 'pT' + idx, 1, idx === 0 || idx === terms.length - 1 ? 'A' : 'B'))
          ];
          const points = [], seenPt = new Set();
          const segPairs = Tpts.map(tp => [P0, tp]);
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const isA = (i === 0), isD = (i === 1);
              points.push({ id: 'pt:' + pk, key: isA ? 'A2' : (isD ? 'D2' : pk), label: pk, x: isA ? CtrlA.x : (isD ? CtrlD.x : pair[1].x), y: isA || isD ? 95 : pair[1].y, draggable: isA || isD, step: i < 2 ? 1 : 2, dx: 0, dy: -14 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = Tpts[idx % Tpts.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -16 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(xOf(0), Tpts[idx % Tpts.length].x, 245, 5, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Geometrická posloupnost na ose (VIII.4): poměr ${p}:${q} ⇒ členy ${terms.join(', ')} (násobné skoky ${mulLbl})`,
            areaLegend: [{ group: 'A', label: `Krajní členy (${terms[0]}, ${terms[terms.length - 1]})` }, { group: 'B', label: `Střední úměrné (${terms.slice(1, -1).join(', ')})` }, { group: 'C', label: `Krok ${mulLbl}` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'VIII.5': {
        defaults: { A2: { x: 145, y: 95 }, D2: { x: 225, y: 95 } },
        build(f) {
          const gcd = (x, y) => (y ? gcd(y, x % y) : x);
          const p0 = Math.max(1, Math.min(3, Math.round((f.A2.x - 58) / 42)));
          const q0 = Math.max(p0 + 1, Math.min(4, Math.round((f.D2.x - 58) / 52)));
          const g = gcd(p0, q0), p = p0 / g, q = q0 / g;
          const terms = [p * p * p, p * p * q, p * q * q, q * q * q];
          const maxV = Math.max(12, terms[terms.length - 1] + 1);
          const nl = numberLine({ x0: 58, y: 245, maxVal: maxV, width: 444, step: 0, prefix: 'gp', title: 'ℕ' });
          const xOf = nl.xOf;
          const mulLbl = p === 1 ? `×${q}` : `×${q}/${p}`;
          const arcs = [];
          for (let i = 0; i < terms.length - 1; i++) {
            const x1 = xOf(terms[i]), x2 = xOf(terms[i + 1]);
            arcs.push({ x1, x2, y: 245, h: Math.max(24, Math.min(58, (x2 - x1) * 0.45)), dir: 'up', color: i % 2 === 0 ? '#1B4F8C' : '#1E7680', label: mulLbl, step: i === 0 ? 1 : 2, arrow: true });
          }
          arcs.push({ x1: xOf(terms[0]), x2: xOf(terms[terms.length - 1]), y: 245, h: 42, dir: 'down', color: '#B07D2B', dash: '5 3', label: `${terms[0]} → ${terms[terms.length - 1]}`, step: 2, arrow: true });
          const labels = [
            ...nl.labels,
            ...terms.map((tv, i) => ({ x: xOf(tv), y: 224, text: String(tv), size: 11, color: '#1B4F8C', weight: 700, step: 1 })),
            { x: 280, y: 360, text: `Spojitá úměra (${p}:${q}):  ${terms.join('  :  ')}  (každý skok ${mulLbl})`, size: 12, color: '#1B4F8C', weight: 700, step: 2 }
          ];
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const P0 = { x: xOf(0), y: 245 };
          const Tpts = terms.map(v => ({ x: xOf(v), y: 245 }));
          const CtrlA = { x: 58 + p0 * 42, y: 95 }, CtrlD = { x: 58 + q0 * 52, y: 95 };
          const segNames = ["A", "B", "C", "D", "E", "F", "G", "K", "L", "M"], polyNames = [], ptNames = ["A", "B", "C", "D", "E", "F", "G", "K", "L", "M"];
          const segments = [
            ...nl.segments,
            { id: 'seg:_c_p', a: { x: 58, y: 95 }, b: CtrlA, step: 1, cls: 'construction' },
            { id: 'seg:_c_q', a: { x: 58, y: 115 }, b: { x: CtrlD.x, y: 115 }, step: 1, cls: 'construction' }
          ];
          const polygons = [
            bar(58, CtrlA.x, 95, 6, 'pP', 1, 'A'),
            bar(58, CtrlD.x, 115, 6, 'pQ', 1, 'B'),
            ...terms.map((tv, idx) => bar(xOf(0), xOf(tv), 245 + (idx === 0 ? -4 : 0), 4, 'pT' + idx, 1, idx === 0 || idx === terms.length - 1 ? 'A' : 'B'))
          ];
          const points = [], seenPt = new Set();
          const segPairs = Tpts.map(tp => [P0, tp]);
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const isA = (i === 0), isD = (i === 1);
              points.push({ id: 'pt:' + pk, key: isA ? 'A2' : (isD ? 'D2' : pk), label: pk, x: isA ? CtrlA.x : (isD ? CtrlD.x : pair[1].x), y: isA || isD ? 95 : pair[1].y, draggable: isA || isD, step: i < 2 ? 1 : 2, dx: 0, dy: -14 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = Tpts[idx % Tpts.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -16 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(xOf(0), Tpts[idx % Tpts.length].x, 245, 5, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Geometrická posloupnost na ose (VIII.5): poměr ${p}:${q} ⇒ členy ${terms.join(', ')} (násobné skoky ${mulLbl})`,
            areaLegend: [{ group: 'A', label: `Krajní členy (${terms[0]}, ${terms[terms.length - 1]})` }, { group: 'B', label: `Střední úměrné (${terms.slice(1, -1).join(', ')})` }, { group: 'C', label: `Krok ${mulLbl}` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'VIII.6': {
        defaults: { A2: { x: 145, y: 95 }, D2: { x: 225, y: 95 } },
        build(f) {
          const gcd = (x, y) => (y ? gcd(y, x % y) : x);
          const p0 = Math.max(1, Math.min(3, Math.round((f.A2.x - 58) / 42)));
          const q0 = Math.max(p0 + 1, Math.min(4, Math.round((f.D2.x - 58) / 52)));
          const g = gcd(p0, q0), p = p0 / g, q = q0 / g;
          const terms = [p * p * p, p * p * q, p * q * q, q * q * q];
          const maxV = Math.max(12, terms[terms.length - 1] + 1);
          const nl = numberLine({ x0: 58, y: 245, maxVal: maxV, width: 444, step: 0, prefix: 'gp', title: 'ℕ' });
          const xOf = nl.xOf;
          const mulLbl = p === 1 ? `×${q}` : `×${q}/${p}`;
          const arcs = [];
          for (let i = 0; i < terms.length - 1; i++) {
            const x1 = xOf(terms[i]), x2 = xOf(terms[i + 1]);
            arcs.push({ x1, x2, y: 245, h: Math.max(24, Math.min(58, (x2 - x1) * 0.45)), dir: 'up', color: i % 2 === 0 ? '#1B4F8C' : '#1E7680', label: mulLbl, step: i === 0 ? 1 : 2, arrow: true });
          }
          arcs.push({ x1: xOf(terms[0]), x2: xOf(terms[terms.length - 1]), y: 245, h: 42, dir: 'down', color: '#B07D2B', dash: '5 3', label: `${terms[0]} → ${terms[terms.length - 1]}`, step: 2, arrow: true });
          const labels = [
            ...nl.labels,
            ...terms.map((tv, i) => ({ x: xOf(tv), y: 224, text: String(tv), size: 11, color: '#1B4F8C', weight: 700, step: 1 })),
            { x: 280, y: 360, text: `Spojitá úměra (${p}:${q}):  ${terms.join('  :  ')}  (každý skok ${mulLbl})`, size: 12, color: '#1B4F8C', weight: 700, step: 2 }
          ];
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const P0 = { x: xOf(0), y: 245 };
          const Tpts = terms.map(v => ({ x: xOf(v), y: 245 }));
          const CtrlA = { x: 58 + p0 * 42, y: 95 }, CtrlD = { x: 58 + q0 * 52, y: 95 };
          const segNames = ["A", "B", "C", "D", "E", "F", "G", "H"], polyNames = [], ptNames = ["A", "B", "C", "D", "E", "F", "G", "H"];
          const segments = [
            ...nl.segments,
            { id: 'seg:_c_p', a: { x: 58, y: 95 }, b: CtrlA, step: 1, cls: 'construction' },
            { id: 'seg:_c_q', a: { x: 58, y: 115 }, b: { x: CtrlD.x, y: 115 }, step: 1, cls: 'construction' }
          ];
          const polygons = [
            bar(58, CtrlA.x, 95, 6, 'pP', 1, 'A'),
            bar(58, CtrlD.x, 115, 6, 'pQ', 1, 'B'),
            ...terms.map((tv, idx) => bar(xOf(0), xOf(tv), 245 + (idx === 0 ? -4 : 0), 4, 'pT' + idx, 1, idx === 0 || idx === terms.length - 1 ? 'A' : 'B'))
          ];
          const points = [], seenPt = new Set();
          const segPairs = Tpts.map(tp => [P0, tp]);
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const isA = (i === 0), isD = (i === 1);
              points.push({ id: 'pt:' + pk, key: isA ? 'A2' : (isD ? 'D2' : pk), label: pk, x: isA ? CtrlA.x : (isD ? CtrlD.x : pair[1].x), y: isA || isD ? 95 : pair[1].y, draggable: isA || isD, step: i < 2 ? 1 : 2, dx: 0, dy: -14 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = Tpts[idx % Tpts.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -16 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(xOf(0), Tpts[idx % Tpts.length].x, 245, 5, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Geometrická posloupnost na ose (VIII.6): poměr ${p}:${q} ⇒ členy ${terms.join(', ')} (násobné skoky ${mulLbl})`,
            areaLegend: [{ group: 'A', label: `Krajní členy (${terms[0]}, ${terms[terms.length - 1]})` }, { group: 'B', label: `Střední úměrné (${terms.slice(1, -1).join(', ')})` }, { group: 'C', label: `Krok ${mulLbl}` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'VIII.7': {
        defaults: { A2: { x: 145, y: 95 }, D2: { x: 225, y: 95 } },
        build(f) {
          const gcd = (x, y) => (y ? gcd(y, x % y) : x);
          const p0 = Math.max(1, Math.min(3, Math.round((f.A2.x - 58) / 42)));
          const q0 = Math.max(p0 + 1, Math.min(4, Math.round((f.D2.x - 58) / 52)));
          const g = gcd(p0, q0), p = p0 / g, q = q0 / g;
          const terms = [p * p * p, p * p * q, p * q * q, q * q * q];
          const maxV = Math.max(12, terms[terms.length - 1] + 1);
          const nl = numberLine({ x0: 58, y: 245, maxVal: maxV, width: 444, step: 0, prefix: 'gp', title: 'ℕ' });
          const xOf = nl.xOf;
          const mulLbl = p === 1 ? `×${q}` : `×${q}/${p}`;
          const arcs = [];
          for (let i = 0; i < terms.length - 1; i++) {
            const x1 = xOf(terms[i]), x2 = xOf(terms[i + 1]);
            arcs.push({ x1, x2, y: 245, h: Math.max(24, Math.min(58, (x2 - x1) * 0.45)), dir: 'up', color: i % 2 === 0 ? '#1B4F8C' : '#1E7680', label: mulLbl, step: i === 0 ? 1 : 2, arrow: true });
          }
          arcs.push({ x1: xOf(terms[0]), x2: xOf(terms[terms.length - 1]), y: 245, h: 42, dir: 'down', color: '#B07D2B', dash: '5 3', label: `${terms[0]} → ${terms[terms.length - 1]}`, step: 2, arrow: true });
          const labels = [
            ...nl.labels,
            ...terms.map((tv, i) => ({ x: xOf(tv), y: 224, text: String(tv), size: 11, color: '#1B4F8C', weight: 700, step: 1 })),
            { x: 280, y: 360, text: `Spojitá úměra (${p}:${q}):  ${terms.join('  :  ')}  (každý skok ${mulLbl})`, size: 12, color: '#1B4F8C', weight: 700, step: 2 }
          ];
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const P0 = { x: xOf(0), y: 245 };
          const Tpts = terms.map(v => ({ x: xOf(v), y: 245 }));
          const CtrlA = { x: 58 + p0 * 42, y: 95 }, CtrlD = { x: 58 + q0 * 52, y: 95 };
          const segNames = ["A", "B", "C", "D"], polyNames = [], ptNames = ["A", "B", "C", "D"];
          const segments = [
            ...nl.segments,
            { id: 'seg:_c_p', a: { x: 58, y: 95 }, b: CtrlA, step: 1, cls: 'construction' },
            { id: 'seg:_c_q', a: { x: 58, y: 115 }, b: { x: CtrlD.x, y: 115 }, step: 1, cls: 'construction' }
          ];
          const polygons = [
            bar(58, CtrlA.x, 95, 6, 'pP', 1, 'A'),
            bar(58, CtrlD.x, 115, 6, 'pQ', 1, 'B'),
            ...terms.map((tv, idx) => bar(xOf(0), xOf(tv), 245 + (idx === 0 ? -4 : 0), 4, 'pT' + idx, 1, idx === 0 || idx === terms.length - 1 ? 'A' : 'B'))
          ];
          const points = [], seenPt = new Set();
          const segPairs = Tpts.map(tp => [P0, tp]);
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const isA = (i === 0), isD = (i === 1);
              points.push({ id: 'pt:' + pk, key: isA ? 'A2' : (isD ? 'D2' : pk), label: pk, x: isA ? CtrlA.x : (isD ? CtrlD.x : pair[1].x), y: isA || isD ? 95 : pair[1].y, draggable: isA || isD, step: i < 2 ? 1 : 2, dx: 0, dy: -14 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = Tpts[idx % Tpts.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -16 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(xOf(0), Tpts[idx % Tpts.length].x, 245, 5, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Geometrická posloupnost na ose (VIII.7): poměr ${p}:${q} ⇒ členy ${terms.join(', ')} (násobné skoky ${mulLbl})`,
            areaLegend: [{ group: 'A', label: `Krajní členy (${terms[0]}, ${terms[terms.length - 1]})` }, { group: 'B', label: `Střední úměrné (${terms.slice(1, -1).join(', ')})` }, { group: 'C', label: `Krok ${mulLbl}` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'VIII.8': {
        defaults: { A2: { x: 145, y: 95 }, D2: { x: 225, y: 95 } },
        build(f) {
          const gcd = (x, y) => (y ? gcd(y, x % y) : x);
          const p0 = Math.max(1, Math.min(3, Math.round((f.A2.x - 58) / 42)));
          const q0 = Math.max(p0 + 1, Math.min(4, Math.round((f.D2.x - 58) / 52)));
          const g = gcd(p0, q0), p = p0 / g, q = q0 / g;
          const terms = [p * p * p, p * p * q, p * q * q, q * q * q];
          const maxV = Math.max(12, terms[terms.length - 1] + 1);
          const nl = numberLine({ x0: 58, y: 245, maxVal: maxV, width: 444, step: 0, prefix: 'gp', title: 'ℕ' });
          const xOf = nl.xOf;
          const mulLbl = p === 1 ? `×${q}` : `×${q}/${p}`;
          const arcs = [];
          for (let i = 0; i < terms.length - 1; i++) {
            const x1 = xOf(terms[i]), x2 = xOf(terms[i + 1]);
            arcs.push({ x1, x2, y: 245, h: Math.max(24, Math.min(58, (x2 - x1) * 0.45)), dir: 'up', color: i % 2 === 0 ? '#1B4F8C' : '#1E7680', label: mulLbl, step: i === 0 ? 1 : 2, arrow: true });
          }
          arcs.push({ x1: xOf(terms[0]), x2: xOf(terms[terms.length - 1]), y: 245, h: 42, dir: 'down', color: '#B07D2B', dash: '5 3', label: `${terms[0]} → ${terms[terms.length - 1]}`, step: 2, arrow: true });
          const labels = [
            ...nl.labels,
            ...terms.map((tv, i) => ({ x: xOf(tv), y: 224, text: String(tv), size: 11, color: '#1B4F8C', weight: 700, step: 1 })),
            { x: 280, y: 360, text: `Spojitá úměra (${p}:${q}):  ${terms.join('  :  ')}  (každý skok ${mulLbl})`, size: 12, color: '#1B4F8C', weight: 700, step: 2 }
          ];
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const P0 = { x: xOf(0), y: 245 };
          const Tpts = terms.map(v => ({ x: xOf(v), y: 245 }));
          const CtrlA = { x: 58 + p0 * 42, y: 95 }, CtrlD = { x: 58 + q0 * 52, y: 95 };
          const segNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N"], polyNames = [], ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N"];
          const segments = [
            ...nl.segments,
            { id: 'seg:_c_p', a: { x: 58, y: 95 }, b: CtrlA, step: 1, cls: 'construction' },
            { id: 'seg:_c_q', a: { x: 58, y: 115 }, b: { x: CtrlD.x, y: 115 }, step: 1, cls: 'construction' }
          ];
          const polygons = [
            bar(58, CtrlA.x, 95, 6, 'pP', 1, 'A'),
            bar(58, CtrlD.x, 115, 6, 'pQ', 1, 'B'),
            ...terms.map((tv, idx) => bar(xOf(0), xOf(tv), 245 + (idx === 0 ? -4 : 0), 4, 'pT' + idx, 1, idx === 0 || idx === terms.length - 1 ? 'A' : 'B'))
          ];
          const points = [], seenPt = new Set();
          const segPairs = Tpts.map(tp => [P0, tp]);
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const isA = (i === 0), isD = (i === 1);
              points.push({ id: 'pt:' + pk, key: isA ? 'A2' : (isD ? 'D2' : pk), label: pk, x: isA ? CtrlA.x : (isD ? CtrlD.x : pair[1].x), y: isA || isD ? 95 : pair[1].y, draggable: isA || isD, step: i < 2 ? 1 : 2, dx: 0, dy: -14 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = Tpts[idx % Tpts.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -16 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(xOf(0), Tpts[idx % Tpts.length].x, 245, 5, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Geometrická posloupnost na ose (VIII.8): poměr ${p}:${q} ⇒ členy ${terms.join(', ')} (násobné skoky ${mulLbl})`,
            areaLegend: [{ group: 'A', label: `Krajní členy (${terms[0]}, ${terms[terms.length - 1]})` }, { group: 'B', label: `Střední úměrné (${terms.slice(1, -1).join(', ')})` }, { group: 'C', label: `Krok ${mulLbl}` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'VIII.9': {
        defaults: { A2: { x: 145, y: 95 }, D2: { x: 225, y: 95 } },
        build(f) {
          const gcd = (x, y) => (y ? gcd(y, x % y) : x);
          const p0 = Math.max(1, Math.min(3, Math.round((f.A2.x - 58) / 42)));
          const q0 = Math.max(p0 + 1, Math.min(4, Math.round((f.D2.x - 58) / 52)));
          const g = gcd(p0, q0), p = p0 / g, q = q0 / g;
          const terms = [p * p * p, p * p * q, p * q * q, q * q * q];
          const maxV = Math.max(12, terms[terms.length - 1] + 1);
          const nl = numberLine({ x0: 58, y: 245, maxVal: maxV, width: 444, step: 0, prefix: 'gp', title: 'ℕ' });
          const xOf = nl.xOf;
          const mulLbl = p === 1 ? `×${q}` : `×${q}/${p}`;
          const arcs = [];
          for (let i = 0; i < terms.length - 1; i++) {
            const x1 = xOf(terms[i]), x2 = xOf(terms[i + 1]);
            arcs.push({ x1, x2, y: 245, h: Math.max(24, Math.min(58, (x2 - x1) * 0.45)), dir: 'up', color: i % 2 === 0 ? '#1B4F8C' : '#1E7680', label: mulLbl, step: i === 0 ? 1 : 2, arrow: true });
          }
          arcs.push({ x1: xOf(terms[0]), x2: xOf(terms[terms.length - 1]), y: 245, h: 42, dir: 'down', color: '#B07D2B', dash: '5 3', label: `${terms[0]} → ${terms[terms.length - 1]}`, step: 2, arrow: true });
          const labels = [
            ...nl.labels,
            ...terms.map((tv, i) => ({ x: xOf(tv), y: 224, text: String(tv), size: 11, color: '#1B4F8C', weight: 700, step: 1 })),
            { x: 280, y: 360, text: `Spojitá úměra (${p}:${q}):  ${terms.join('  :  ')}  (každý skok ${mulLbl})`, size: 12, color: '#1B4F8C', weight: 700, step: 2 }
          ];
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const P0 = { x: xOf(0), y: 245 };
          const Tpts = terms.map(v => ({ x: xOf(v), y: 245 }));
          const CtrlA = { x: 58 + p0 * 42, y: 95 }, CtrlD = { x: 58 + q0 * 52, y: 95 };
          const segNames = ["A", "B", "C", "D", "E", "F", "G", "K"], polyNames = [], ptNames = ["A", "B", "C", "D", "E", "F", "G", "K"];
          const segments = [
            ...nl.segments,
            { id: 'seg:_c_p', a: { x: 58, y: 95 }, b: CtrlA, step: 1, cls: 'construction' },
            { id: 'seg:_c_q', a: { x: 58, y: 115 }, b: { x: CtrlD.x, y: 115 }, step: 1, cls: 'construction' }
          ];
          const polygons = [
            bar(58, CtrlA.x, 95, 6, 'pP', 1, 'A'),
            bar(58, CtrlD.x, 115, 6, 'pQ', 1, 'B'),
            ...terms.map((tv, idx) => bar(xOf(0), xOf(tv), 245 + (idx === 0 ? -4 : 0), 4, 'pT' + idx, 1, idx === 0 || idx === terms.length - 1 ? 'A' : 'B'))
          ];
          const points = [], seenPt = new Set();
          const segPairs = Tpts.map(tp => [P0, tp]);
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const isA = (i === 0), isD = (i === 1);
              points.push({ id: 'pt:' + pk, key: isA ? 'A2' : (isD ? 'D2' : pk), label: pk, x: isA ? CtrlA.x : (isD ? CtrlD.x : pair[1].x), y: isA || isD ? 95 : pair[1].y, draggable: isA || isD, step: i < 2 ? 1 : 2, dx: 0, dy: -14 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = Tpts[idx % Tpts.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -16 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(xOf(0), Tpts[idx % Tpts.length].x, 245, 5, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Geometrická posloupnost na ose (VIII.9): poměr ${p}:${q} ⇒ členy ${terms.join(', ')} (násobné skoky ${mulLbl})`,
            areaLegend: [{ group: 'A', label: `Krajní členy (${terms[0]}, ${terms[terms.length - 1]})` }, { group: 'B', label: `Střední úměrné (${terms.slice(1, -1).join(', ')})` }, { group: 'C', label: `Krok ${mulLbl}` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'VIII.10': {
        defaults: { A2: { x: 145, y: 95 }, D2: { x: 225, y: 95 } },
        build(f) {
          const gcd = (x, y) => (y ? gcd(y, x % y) : x);
          const p0 = Math.max(1, Math.min(3, Math.round((f.A2.x - 58) / 42)));
          const q0 = Math.max(p0 + 1, Math.min(4, Math.round((f.D2.x - 58) / 52)));
          const g = gcd(p0, q0), p = p0 / g, q = q0 / g;
          const terms = [p * p * p, p * p * q, p * q * q, q * q * q];
          const maxV = Math.max(12, terms[terms.length - 1] + 1);
          const nl = numberLine({ x0: 58, y: 245, maxVal: maxV, width: 444, step: 0, prefix: 'gp', title: 'ℕ' });
          const xOf = nl.xOf;
          const mulLbl = p === 1 ? `×${q}` : `×${q}/${p}`;
          const arcs = [];
          for (let i = 0; i < terms.length - 1; i++) {
            const x1 = xOf(terms[i]), x2 = xOf(terms[i + 1]);
            arcs.push({ x1, x2, y: 245, h: Math.max(24, Math.min(58, (x2 - x1) * 0.45)), dir: 'up', color: i % 2 === 0 ? '#1B4F8C' : '#1E7680', label: mulLbl, step: i === 0 ? 1 : 2, arrow: true });
          }
          arcs.push({ x1: xOf(terms[0]), x2: xOf(terms[terms.length - 1]), y: 245, h: 42, dir: 'down', color: '#B07D2B', dash: '5 3', label: `${terms[0]} → ${terms[terms.length - 1]}`, step: 2, arrow: true });
          const labels = [
            ...nl.labels,
            ...terms.map((tv, i) => ({ x: xOf(tv), y: 224, text: String(tv), size: 11, color: '#1B4F8C', weight: 700, step: 1 })),
            { x: 280, y: 360, text: `Spojitá úměra (${p}:${q}):  ${terms.join('  :  ')}  (každý skok ${mulLbl})`, size: 12, color: '#1B4F8C', weight: 700, step: 2 }
          ];
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const P0 = { x: xOf(0), y: 245 };
          const Tpts = terms.map(v => ({ x: xOf(v), y: 245 }));
          const CtrlA = { x: 58 + p0 * 42, y: 95 }, CtrlD = { x: 58 + q0 * 52, y: 95 };
          const segNames = ["A", "B", "D", "E", "F", "G", "H", "K", "L"], polyNames = [], ptNames = ["A", "B", "D", "E", "F", "G", "H", "K", "L"];
          const segments = [
            ...nl.segments,
            { id: 'seg:_c_p', a: { x: 58, y: 95 }, b: CtrlA, step: 1, cls: 'construction' },
            { id: 'seg:_c_q', a: { x: 58, y: 115 }, b: { x: CtrlD.x, y: 115 }, step: 1, cls: 'construction' }
          ];
          const polygons = [
            bar(58, CtrlA.x, 95, 6, 'pP', 1, 'A'),
            bar(58, CtrlD.x, 115, 6, 'pQ', 1, 'B'),
            ...terms.map((tv, idx) => bar(xOf(0), xOf(tv), 245 + (idx === 0 ? -4 : 0), 4, 'pT' + idx, 1, idx === 0 || idx === terms.length - 1 ? 'A' : 'B'))
          ];
          const points = [], seenPt = new Set();
          const segPairs = Tpts.map(tp => [P0, tp]);
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const isA = (i === 0), isD = (i === 1);
              points.push({ id: 'pt:' + pk, key: isA ? 'A2' : (isD ? 'D2' : pk), label: pk, x: isA ? CtrlA.x : (isD ? CtrlD.x : pair[1].x), y: isA || isD ? 95 : pair[1].y, draggable: isA || isD, step: i < 2 ? 1 : 2, dx: 0, dy: -14 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = Tpts[idx % Tpts.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -16 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(xOf(0), Tpts[idx % Tpts.length].x, 245, 5, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Geometrická posloupnost na ose (VIII.10): poměr ${p}:${q} ⇒ členy ${terms.join(', ')} (násobné skoky ${mulLbl})`,
            areaLegend: [{ group: 'A', label: `Krajní členy (${terms[0]}, ${terms[terms.length - 1]})` }, { group: 'B', label: `Střední úměrné (${terms.slice(1, -1).join(', ')})` }, { group: 'C', label: `Krok ${mulLbl}` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'VIII.11': {
        defaults: { A2: { x: 145, y: 95 }, D2: { x: 225, y: 95 } },
        build(f) {
          const gcd = (x, y) => (y ? gcd(y, x % y) : x);
          const p0 = Math.max(1, Math.min(3, Math.round((f.A2.x - 58) / 42)));
          const q0 = Math.max(p0 + 1, Math.min(4, Math.round((f.D2.x - 58) / 52)));
          const g = gcd(p0, q0), p = p0 / g, q = q0 / g;
          const terms = [p * p, p * q, q * q];
          const maxV = Math.max(12, terms[terms.length - 1] + 1);
          const nl = numberLine({ x0: 58, y: 245, maxVal: maxV, width: 444, step: 0, prefix: 'gp', title: 'ℕ' });
          const xOf = nl.xOf;
          const mulLbl = p === 1 ? `×${q}` : `×${q}/${p}`;
          const arcs = [];
          for (let i = 0; i < terms.length - 1; i++) {
            const x1 = xOf(terms[i]), x2 = xOf(terms[i + 1]);
            arcs.push({ x1, x2, y: 245, h: Math.max(24, Math.min(58, (x2 - x1) * 0.45)), dir: 'up', color: i % 2 === 0 ? '#1B4F8C' : '#1E7680', label: mulLbl, step: i === 0 ? 1 : 2, arrow: true });
          }
          arcs.push({ x1: xOf(terms[0]), x2: xOf(terms[terms.length - 1]), y: 245, h: 42, dir: 'down', color: '#B07D2B', dash: '5 3', label: `${terms[0]} → ${terms[terms.length - 1]}`, step: 2, arrow: true });
          const labels = [
            ...nl.labels,
            ...terms.map((tv, i) => ({ x: xOf(tv), y: 224, text: String(tv), size: 11, color: '#1B4F8C', weight: 700, step: 1 })),
            { x: 280, y: 360, text: `Spojitá úměra (${p}:${q}):  ${terms.join('  :  ')}  (každý skok ${mulLbl})`, size: 12, color: '#1B4F8C', weight: 700, step: 2 }
          ];
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const P0 = { x: xOf(0), y: 245 };
          const Tpts = terms.map(v => ({ x: xOf(v), y: 245 }));
          const CtrlA = { x: 58 + p0 * 42, y: 95 }, CtrlD = { x: 58 + q0 * 52, y: 95 };
          const segNames = ["A", "B", "C", "D", "E"], polyNames = [], ptNames = ["A", "B", "C", "D", "E"];
          const segments = [
            ...nl.segments,
            { id: 'seg:_c_p', a: { x: 58, y: 95 }, b: CtrlA, step: 1, cls: 'construction' },
            { id: 'seg:_c_q', a: { x: 58, y: 115 }, b: { x: CtrlD.x, y: 115 }, step: 1, cls: 'construction' }
          ];
          const polygons = [
            bar(58, CtrlA.x, 95, 6, 'pP', 1, 'A'),
            bar(58, CtrlD.x, 115, 6, 'pQ', 1, 'B'),
            ...terms.map((tv, idx) => bar(xOf(0), xOf(tv), 245 + (idx === 0 ? -4 : 0), 4, 'pT' + idx, 1, idx === 0 || idx === terms.length - 1 ? 'A' : 'B'))
          ];
          const points = [], seenPt = new Set();
          const segPairs = Tpts.map(tp => [P0, tp]);
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const isA = (i === 0), isD = (i === 1);
              points.push({ id: 'pt:' + pk, key: isA ? 'A2' : (isD ? 'D2' : pk), label: pk, x: isA ? CtrlA.x : (isD ? CtrlD.x : pair[1].x), y: isA || isD ? 95 : pair[1].y, draggable: isA || isD, step: i < 2 ? 1 : 2, dx: 0, dy: -14 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = Tpts[idx % Tpts.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -16 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(xOf(0), Tpts[idx % Tpts.length].x, 245, 5, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Geometrická posloupnost na ose (VIII.11): poměr ${p}:${q} ⇒ členy ${terms.join(', ')} (násobné skoky ${mulLbl})`,
            areaLegend: [{ group: 'A', label: `Krajní členy (${terms[0]}, ${terms[terms.length - 1]})` }, { group: 'B', label: `Střední úměrné (${terms.slice(1, -1).join(', ')})` }, { group: 'C', label: `Krok ${mulLbl}` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'VIII.12': {
        defaults: { A2: { x: 145, y: 95 }, D2: { x: 225, y: 95 } },
        build(f) {
          const gcd = (x, y) => (y ? gcd(y, x % y) : x);
          const p0 = Math.max(1, Math.min(3, Math.round((f.A2.x - 58) / 42)));
          const q0 = Math.max(p0 + 1, Math.min(4, Math.round((f.D2.x - 58) / 52)));
          const g = gcd(p0, q0), p = p0 / g, q = q0 / g;
          const terms = [p * p, p * q, q * q];
          const maxV = Math.max(12, terms[terms.length - 1] + 1);
          const nl = numberLine({ x0: 58, y: 245, maxVal: maxV, width: 444, step: 0, prefix: 'gp', title: 'ℕ' });
          const xOf = nl.xOf;
          const mulLbl = p === 1 ? `×${q}` : `×${q}/${p}`;
          const arcs = [];
          for (let i = 0; i < terms.length - 1; i++) {
            const x1 = xOf(terms[i]), x2 = xOf(terms[i + 1]);
            arcs.push({ x1, x2, y: 245, h: Math.max(24, Math.min(58, (x2 - x1) * 0.45)), dir: 'up', color: i % 2 === 0 ? '#1B4F8C' : '#1E7680', label: mulLbl, step: i === 0 ? 1 : 2, arrow: true });
          }
          arcs.push({ x1: xOf(terms[0]), x2: xOf(terms[terms.length - 1]), y: 245, h: 42, dir: 'down', color: '#B07D2B', dash: '5 3', label: `${terms[0]} → ${terms[terms.length - 1]}`, step: 2, arrow: true });
          const labels = [
            ...nl.labels,
            ...terms.map((tv, i) => ({ x: xOf(tv), y: 224, text: String(tv), size: 11, color: '#1B4F8C', weight: 700, step: 1 })),
            { x: 280, y: 360, text: `Spojitá úměra (${p}:${q}):  ${terms.join('  :  ')}  (každý skok ${mulLbl})`, size: 12, color: '#1B4F8C', weight: 700, step: 2 }
          ];
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const P0 = { x: xOf(0), y: 245 };
          const Tpts = terms.map(v => ({ x: xOf(v), y: 245 }));
          const CtrlA = { x: 58 + p0 * 42, y: 95 }, CtrlD = { x: 58 + q0 * 52, y: 95 };
          const segNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K"], polyNames = [], ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K"];
          const segments = [
            ...nl.segments,
            { id: 'seg:_c_p', a: { x: 58, y: 95 }, b: CtrlA, step: 1, cls: 'construction' },
            { id: 'seg:_c_q', a: { x: 58, y: 115 }, b: { x: CtrlD.x, y: 115 }, step: 1, cls: 'construction' }
          ];
          const polygons = [
            bar(58, CtrlA.x, 95, 6, 'pP', 1, 'A'),
            bar(58, CtrlD.x, 115, 6, 'pQ', 1, 'B'),
            ...terms.map((tv, idx) => bar(xOf(0), xOf(tv), 245 + (idx === 0 ? -4 : 0), 4, 'pT' + idx, 1, idx === 0 || idx === terms.length - 1 ? 'A' : 'B'))
          ];
          const points = [], seenPt = new Set();
          const segPairs = Tpts.map(tp => [P0, tp]);
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const isA = (i === 0), isD = (i === 1);
              points.push({ id: 'pt:' + pk, key: isA ? 'A2' : (isD ? 'D2' : pk), label: pk, x: isA ? CtrlA.x : (isD ? CtrlD.x : pair[1].x), y: isA || isD ? 95 : pair[1].y, draggable: isA || isD, step: i < 2 ? 1 : 2, dx: 0, dy: -14 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = Tpts[idx % Tpts.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -16 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(xOf(0), Tpts[idx % Tpts.length].x, 245, 5, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Geometrická posloupnost na ose (VIII.12): poměr ${p}:${q} ⇒ členy ${terms.join(', ')} (násobné skoky ${mulLbl})`,
            areaLegend: [{ group: 'A', label: `Krajní členy (${terms[0]}, ${terms[terms.length - 1]})` }, { group: 'B', label: `Střední úměrné (${terms.slice(1, -1).join(', ')})` }, { group: 'C', label: `Krok ${mulLbl}` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'VIII.13': {
        defaults: { A2: { x: 145, y: 95 }, D2: { x: 225, y: 95 } },
        build(f) {
          const gcd = (x, y) => (y ? gcd(y, x % y) : x);
          const p0 = Math.max(1, Math.min(3, Math.round((f.A2.x - 58) / 42)));
          const q0 = Math.max(p0 + 1, Math.min(4, Math.round((f.D2.x - 58) / 52)));
          const g = gcd(p0, q0), p = p0 / g, q = q0 / g;
          const terms = [p * p * p, p * p * q, p * q * q, q * q * q];
          const maxV = Math.max(12, terms[terms.length - 1] + 1);
          const nl = numberLine({ x0: 58, y: 245, maxVal: maxV, width: 444, step: 0, prefix: 'gp', title: 'ℕ' });
          const xOf = nl.xOf;
          const mulLbl = p === 1 ? `×${q}` : `×${q}/${p}`;
          const arcs = [];
          for (let i = 0; i < terms.length - 1; i++) {
            const x1 = xOf(terms[i]), x2 = xOf(terms[i + 1]);
            arcs.push({ x1, x2, y: 245, h: Math.max(24, Math.min(58, (x2 - x1) * 0.45)), dir: 'up', color: i % 2 === 0 ? '#1B4F8C' : '#1E7680', label: mulLbl, step: i === 0 ? 1 : 2, arrow: true });
          }
          arcs.push({ x1: xOf(terms[0]), x2: xOf(terms[terms.length - 1]), y: 245, h: 42, dir: 'down', color: '#B07D2B', dash: '5 3', label: `${terms[0]} → ${terms[terms.length - 1]}`, step: 2, arrow: true });
          const labels = [
            ...nl.labels,
            ...terms.map((tv, i) => ({ x: xOf(tv), y: 224, text: String(tv), size: 11, color: '#1B4F8C', weight: 700, step: 1 })),
            { x: 280, y: 360, text: `Spojitá úměra (${p}:${q}):  ${terms.join('  :  ')}  (každý skok ${mulLbl})`, size: 12, color: '#1B4F8C', weight: 700, step: 2 }
          ];
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const P0 = { x: xOf(0), y: 245 };
          const Tpts = terms.map(v => ({ x: xOf(v), y: 245 }));
          const CtrlA = { x: 58 + p0 * 42, y: 95 }, CtrlD = { x: 58 + q0 * 52, y: 95 };
          const segNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M"], polyNames = [], ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M"];
          const segments = [
            ...nl.segments,
            { id: 'seg:_c_p', a: { x: 58, y: 95 }, b: CtrlA, step: 1, cls: 'construction' },
            { id: 'seg:_c_q', a: { x: 58, y: 115 }, b: { x: CtrlD.x, y: 115 }, step: 1, cls: 'construction' }
          ];
          const polygons = [
            bar(58, CtrlA.x, 95, 6, 'pP', 1, 'A'),
            bar(58, CtrlD.x, 115, 6, 'pQ', 1, 'B'),
            ...terms.map((tv, idx) => bar(xOf(0), xOf(tv), 245 + (idx === 0 ? -4 : 0), 4, 'pT' + idx, 1, idx === 0 || idx === terms.length - 1 ? 'A' : 'B'))
          ];
          const points = [], seenPt = new Set();
          const segPairs = Tpts.map(tp => [P0, tp]);
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const isA = (i === 0), isD = (i === 1);
              points.push({ id: 'pt:' + pk, key: isA ? 'A2' : (isD ? 'D2' : pk), label: pk, x: isA ? CtrlA.x : (isD ? CtrlD.x : pair[1].x), y: isA || isD ? 95 : pair[1].y, draggable: isA || isD, step: i < 2 ? 1 : 2, dx: 0, dy: -14 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = Tpts[idx % Tpts.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -16 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(xOf(0), Tpts[idx % Tpts.length].x, 245, 5, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Geometrická posloupnost na ose (VIII.13): poměr ${p}:${q} ⇒ členy ${terms.join(', ')} (násobné skoky ${mulLbl})`,
            areaLegend: [{ group: 'A', label: `Krajní členy (${terms[0]}, ${terms[terms.length - 1]})` }, { group: 'B', label: `Střední úměrné (${terms.slice(1, -1).join(', ')})` }, { group: 'C', label: `Krok ${mulLbl}` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'VIII.14': {
        defaults: { A2: { x: 145, y: 95 }, D2: { x: 225, y: 95 } },
        build(f) {
          const gcd = (x, y) => (y ? gcd(y, x % y) : x);
          const p0 = Math.max(1, Math.min(3, Math.round((f.A2.x - 58) / 42)));
          const q0 = Math.max(p0 + 1, Math.min(4, Math.round((f.D2.x - 58) / 52)));
          const g = gcd(p0, q0), p = p0 / g, q = q0 / g;
          const terms = [p * p, p * q, q * q];
          const maxV = Math.max(12, terms[terms.length - 1] + 1);
          const nl = numberLine({ x0: 58, y: 245, maxVal: maxV, width: 444, step: 0, prefix: 'gp', title: 'ℕ' });
          const xOf = nl.xOf;
          const mulLbl = p === 1 ? `×${q}` : `×${q}/${p}`;
          const arcs = [];
          for (let i = 0; i < terms.length - 1; i++) {
            const x1 = xOf(terms[i]), x2 = xOf(terms[i + 1]);
            arcs.push({ x1, x2, y: 245, h: Math.max(24, Math.min(58, (x2 - x1) * 0.45)), dir: 'up', color: i % 2 === 0 ? '#1B4F8C' : '#1E7680', label: mulLbl, step: i === 0 ? 1 : 2, arrow: true });
          }
          arcs.push({ x1: xOf(terms[0]), x2: xOf(terms[terms.length - 1]), y: 245, h: 42, dir: 'down', color: '#B07D2B', dash: '5 3', label: `${terms[0]} → ${terms[terms.length - 1]}`, step: 2, arrow: true });
          const labels = [
            ...nl.labels,
            ...terms.map((tv, i) => ({ x: xOf(tv), y: 224, text: String(tv), size: 11, color: '#1B4F8C', weight: 700, step: 1 })),
            { x: 280, y: 360, text: `Spojitá úměra (${p}:${q}):  ${terms.join('  :  ')}  (každý skok ${mulLbl})`, size: 12, color: '#1B4F8C', weight: 700, step: 2 }
          ];
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const P0 = { x: xOf(0), y: 245 };
          const Tpts = terms.map(v => ({ x: xOf(v), y: 245 }));
          const CtrlA = { x: 58 + p0 * 42, y: 95 }, CtrlD = { x: 58 + q0 * 52, y: 95 };
          const segNames = ["A", "B", "C", "D", "E"], polyNames = [], ptNames = ["A", "B", "C", "D", "E"];
          const segments = [
            ...nl.segments,
            { id: 'seg:_c_p', a: { x: 58, y: 95 }, b: CtrlA, step: 1, cls: 'construction' },
            { id: 'seg:_c_q', a: { x: 58, y: 115 }, b: { x: CtrlD.x, y: 115 }, step: 1, cls: 'construction' }
          ];
          const polygons = [
            bar(58, CtrlA.x, 95, 6, 'pP', 1, 'A'),
            bar(58, CtrlD.x, 115, 6, 'pQ', 1, 'B'),
            ...terms.map((tv, idx) => bar(xOf(0), xOf(tv), 245 + (idx === 0 ? -4 : 0), 4, 'pT' + idx, 1, idx === 0 || idx === terms.length - 1 ? 'A' : 'B'))
          ];
          const points = [], seenPt = new Set();
          const segPairs = Tpts.map(tp => [P0, tp]);
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const isA = (i === 0), isD = (i === 1);
              points.push({ id: 'pt:' + pk, key: isA ? 'A2' : (isD ? 'D2' : pk), label: pk, x: isA ? CtrlA.x : (isD ? CtrlD.x : pair[1].x), y: isA || isD ? 95 : pair[1].y, draggable: isA || isD, step: i < 2 ? 1 : 2, dx: 0, dy: -14 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = Tpts[idx % Tpts.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -16 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(xOf(0), Tpts[idx % Tpts.length].x, 245, 5, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Geometrická posloupnost na ose (VIII.14): poměr ${p}:${q} ⇒ členy ${terms.join(', ')} (násobné skoky ${mulLbl})`,
            areaLegend: [{ group: 'A', label: `Krajní členy (${terms[0]}, ${terms[terms.length - 1]})` }, { group: 'B', label: `Střední úměrné (${terms.slice(1, -1).join(', ')})` }, { group: 'C', label: `Krok ${mulLbl}` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'VIII.15': {
        defaults: { A2: { x: 145, y: 95 }, D2: { x: 225, y: 95 } },
        build(f) {
          const gcd = (x, y) => (y ? gcd(y, x % y) : x);
          const p0 = Math.max(1, Math.min(3, Math.round((f.A2.x - 58) / 42)));
          const q0 = Math.max(p0 + 1, Math.min(4, Math.round((f.D2.x - 58) / 52)));
          const g = gcd(p0, q0), p = p0 / g, q = q0 / g;
          const terms = [p * p, p * q, q * q];
          const maxV = Math.max(12, terms[terms.length - 1] + 1);
          const nl = numberLine({ x0: 58, y: 245, maxVal: maxV, width: 444, step: 0, prefix: 'gp', title: 'ℕ' });
          const xOf = nl.xOf;
          const mulLbl = p === 1 ? `×${q}` : `×${q}/${p}`;
          const arcs = [];
          for (let i = 0; i < terms.length - 1; i++) {
            const x1 = xOf(terms[i]), x2 = xOf(terms[i + 1]);
            arcs.push({ x1, x2, y: 245, h: Math.max(24, Math.min(58, (x2 - x1) * 0.45)), dir: 'up', color: i % 2 === 0 ? '#1B4F8C' : '#1E7680', label: mulLbl, step: i === 0 ? 1 : 2, arrow: true });
          }
          arcs.push({ x1: xOf(terms[0]), x2: xOf(terms[terms.length - 1]), y: 245, h: 42, dir: 'down', color: '#B07D2B', dash: '5 3', label: `${terms[0]} → ${terms[terms.length - 1]}`, step: 2, arrow: true });
          const labels = [
            ...nl.labels,
            ...terms.map((tv, i) => ({ x: xOf(tv), y: 224, text: String(tv), size: 11, color: '#1B4F8C', weight: 700, step: 1 })),
            { x: 280, y: 360, text: `Spojitá úměra (${p}:${q}):  ${terms.join('  :  ')}  (každý skok ${mulLbl})`, size: 12, color: '#1B4F8C', weight: 700, step: 2 }
          ];
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const P0 = { x: xOf(0), y: 245 };
          const Tpts = terms.map(v => ({ x: xOf(v), y: 245 }));
          const CtrlA = { x: 58 + p0 * 42, y: 95 }, CtrlD = { x: 58 + q0 * 52, y: 95 };
          const segNames = ["A", "B", "C", "D", "H", "K"], polyNames = [], ptNames = ["A", "B", "C", "D", "H", "K"];
          const segments = [
            ...nl.segments,
            { id: 'seg:_c_p', a: { x: 58, y: 95 }, b: CtrlA, step: 1, cls: 'construction' },
            { id: 'seg:_c_q', a: { x: 58, y: 115 }, b: { x: CtrlD.x, y: 115 }, step: 1, cls: 'construction' }
          ];
          const polygons = [
            bar(58, CtrlA.x, 95, 6, 'pP', 1, 'A'),
            bar(58, CtrlD.x, 115, 6, 'pQ', 1, 'B'),
            ...terms.map((tv, idx) => bar(xOf(0), xOf(tv), 245 + (idx === 0 ? -4 : 0), 4, 'pT' + idx, 1, idx === 0 || idx === terms.length - 1 ? 'A' : 'B'))
          ];
          const points = [], seenPt = new Set();
          const segPairs = Tpts.map(tp => [P0, tp]);
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const isA = (i === 0), isD = (i === 1);
              points.push({ id: 'pt:' + pk, key: isA ? 'A2' : (isD ? 'D2' : pk), label: pk, x: isA ? CtrlA.x : (isD ? CtrlD.x : pair[1].x), y: isA || isD ? 95 : pair[1].y, draggable: isA || isD, step: i < 2 ? 1 : 2, dx: 0, dy: -14 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = Tpts[idx % Tpts.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -16 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(xOf(0), Tpts[idx % Tpts.length].x, 245, 5, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Geometrická posloupnost na ose (VIII.15): poměr ${p}:${q} ⇒ členy ${terms.join(', ')} (násobné skoky ${mulLbl})`,
            areaLegend: [{ group: 'A', label: `Krajní členy (${terms[0]}, ${terms[terms.length - 1]})` }, { group: 'B', label: `Střední úměrné (${terms.slice(1, -1).join(', ')})` }, { group: 'C', label: `Krok ${mulLbl}` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'VIII.16': {
        defaults: { A2: { x: 145, y: 95 }, D2: { x: 225, y: 95 } },
        build(f) {
          const gcd = (x, y) => (y ? gcd(y, x % y) : x);
          const p0 = Math.max(1, Math.min(3, Math.round((f.A2.x - 58) / 42)));
          const q0 = Math.max(p0 + 1, Math.min(4, Math.round((f.D2.x - 58) / 52)));
          const g = gcd(p0, q0), p = p0 / g, q = q0 / g;
          const terms = [p * p, p * q, q * q];
          const maxV = Math.max(12, terms[terms.length - 1] + 1);
          const nl = numberLine({ x0: 58, y: 245, maxVal: maxV, width: 444, step: 0, prefix: 'gp', title: 'ℕ' });
          const xOf = nl.xOf;
          const mulLbl = p === 1 ? `×${q}` : `×${q}/${p}`;
          const arcs = [];
          for (let i = 0; i < terms.length - 1; i++) {
            const x1 = xOf(terms[i]), x2 = xOf(terms[i + 1]);
            arcs.push({ x1, x2, y: 245, h: Math.max(24, Math.min(58, (x2 - x1) * 0.45)), dir: 'up', color: i % 2 === 0 ? '#1B4F8C' : '#1E7680', label: mulLbl, step: i === 0 ? 1 : 2, arrow: true });
          }
          arcs.push({ x1: xOf(terms[0]), x2: xOf(terms[terms.length - 1]), y: 245, h: 42, dir: 'down', color: '#B07D2B', dash: '5 3', label: `${terms[0]} → ${terms[terms.length - 1]}`, step: 2, arrow: true });
          const labels = [
            ...nl.labels,
            ...terms.map((tv, i) => ({ x: xOf(tv), y: 224, text: String(tv), size: 11, color: '#1B4F8C', weight: 700, step: 1 })),
            { x: 280, y: 360, text: `Spojitá úměra (${p}:${q}):  ${terms.join('  :  ')}  (každý skok ${mulLbl})`, size: 12, color: '#1B4F8C', weight: 700, step: 2 }
          ];
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const P0 = { x: xOf(0), y: 245 };
          const Tpts = terms.map(v => ({ x: xOf(v), y: 245 }));
          const CtrlA = { x: 58 + p0 * 42, y: 95 }, CtrlD = { x: 58 + q0 * 52, y: 95 };
          const segNames = ["A", "B", "C", "D"], polyNames = [], ptNames = ["A", "B", "C", "D"];
          const segments = [
            ...nl.segments,
            { id: 'seg:_c_p', a: { x: 58, y: 95 }, b: CtrlA, step: 1, cls: 'construction' },
            { id: 'seg:_c_q', a: { x: 58, y: 115 }, b: { x: CtrlD.x, y: 115 }, step: 1, cls: 'construction' }
          ];
          const polygons = [
            bar(58, CtrlA.x, 95, 6, 'pP', 1, 'A'),
            bar(58, CtrlD.x, 115, 6, 'pQ', 1, 'B'),
            ...terms.map((tv, idx) => bar(xOf(0), xOf(tv), 245 + (idx === 0 ? -4 : 0), 4, 'pT' + idx, 1, idx === 0 || idx === terms.length - 1 ? 'A' : 'B'))
          ];
          const points = [], seenPt = new Set();
          const segPairs = Tpts.map(tp => [P0, tp]);
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const isA = (i === 0), isD = (i === 1);
              points.push({ id: 'pt:' + pk, key: isA ? 'A2' : (isD ? 'D2' : pk), label: pk, x: isA ? CtrlA.x : (isD ? CtrlD.x : pair[1].x), y: isA || isD ? 95 : pair[1].y, draggable: isA || isD, step: i < 2 ? 1 : 2, dx: 0, dy: -14 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = Tpts[idx % Tpts.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -16 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(xOf(0), Tpts[idx % Tpts.length].x, 245, 5, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Geometrická posloupnost na ose (VIII.16): poměr ${p}:${q} ⇒ členy ${terms.join(', ')} (násobné skoky ${mulLbl})`,
            areaLegend: [{ group: 'A', label: `Krajní členy (${terms[0]}, ${terms[terms.length - 1]})` }, { group: 'B', label: `Střední úměrné (${terms.slice(1, -1).join(', ')})` }, { group: 'C', label: `Krok ${mulLbl}` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'VIII.17': {
        defaults: { A2: { x: 145, y: 95 }, D2: { x: 225, y: 95 } },
        build(f) {
          const gcd = (x, y) => (y ? gcd(y, x % y) : x);
          const p0 = Math.max(1, Math.min(3, Math.round((f.A2.x - 58) / 42)));
          const q0 = Math.max(p0 + 1, Math.min(4, Math.round((f.D2.x - 58) / 52)));
          const g = gcd(p0, q0), p = p0 / g, q = q0 / g;
          const terms = [p * p, p * q, q * q];
          const maxV = Math.max(12, terms[terms.length - 1] + 1);
          const nl = numberLine({ x0: 58, y: 245, maxVal: maxV, width: 444, step: 0, prefix: 'gp', title: 'ℕ' });
          const xOf = nl.xOf;
          const mulLbl = p === 1 ? `×${q}` : `×${q}/${p}`;
          const arcs = [];
          for (let i = 0; i < terms.length - 1; i++) {
            const x1 = xOf(terms[i]), x2 = xOf(terms[i + 1]);
            arcs.push({ x1, x2, y: 245, h: Math.max(24, Math.min(58, (x2 - x1) * 0.45)), dir: 'up', color: i % 2 === 0 ? '#1B4F8C' : '#1E7680', label: mulLbl, step: i === 0 ? 1 : 2, arrow: true });
          }
          arcs.push({ x1: xOf(terms[0]), x2: xOf(terms[terms.length - 1]), y: 245, h: 42, dir: 'down', color: '#B07D2B', dash: '5 3', label: `${terms[0]} → ${terms[terms.length - 1]}`, step: 2, arrow: true });
          const labels = [
            ...nl.labels,
            ...terms.map((tv, i) => ({ x: xOf(tv), y: 224, text: String(tv), size: 11, color: '#1B4F8C', weight: 700, step: 1 })),
            { x: 280, y: 360, text: `Spojitá úměra (${p}:${q}):  ${terms.join('  :  ')}  (každý skok ${mulLbl})`, size: 12, color: '#1B4F8C', weight: 700, step: 2 }
          ];
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const P0 = { x: xOf(0), y: 245 };
          const Tpts = terms.map(v => ({ x: xOf(v), y: 245 }));
          const CtrlA = { x: 58 + p0 * 42, y: 95 }, CtrlD = { x: 58 + q0 * 52, y: 95 };
          const segNames = ["A", "B", "C", "D"], polyNames = [], ptNames = ["A", "B", "C", "D"];
          const segments = [
            ...nl.segments,
            { id: 'seg:_c_p', a: { x: 58, y: 95 }, b: CtrlA, step: 1, cls: 'construction' },
            { id: 'seg:_c_q', a: { x: 58, y: 115 }, b: { x: CtrlD.x, y: 115 }, step: 1, cls: 'construction' }
          ];
          const polygons = [
            bar(58, CtrlA.x, 95, 6, 'pP', 1, 'A'),
            bar(58, CtrlD.x, 115, 6, 'pQ', 1, 'B'),
            ...terms.map((tv, idx) => bar(xOf(0), xOf(tv), 245 + (idx === 0 ? -4 : 0), 4, 'pT' + idx, 1, idx === 0 || idx === terms.length - 1 ? 'A' : 'B'))
          ];
          const points = [], seenPt = new Set();
          const segPairs = Tpts.map(tp => [P0, tp]);
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const isA = (i === 0), isD = (i === 1);
              points.push({ id: 'pt:' + pk, key: isA ? 'A2' : (isD ? 'D2' : pk), label: pk, x: isA ? CtrlA.x : (isD ? CtrlD.x : pair[1].x), y: isA || isD ? 95 : pair[1].y, draggable: isA || isD, step: i < 2 ? 1 : 2, dx: 0, dy: -14 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = Tpts[idx % Tpts.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -16 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(xOf(0), Tpts[idx % Tpts.length].x, 245, 5, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Geometrická posloupnost na ose (VIII.17): poměr ${p}:${q} ⇒ členy ${terms.join(', ')} (násobné skoky ${mulLbl})`,
            areaLegend: [{ group: 'A', label: `Krajní členy (${terms[0]}, ${terms[terms.length - 1]})` }, { group: 'B', label: `Střední úměrné (${terms.slice(1, -1).join(', ')})` }, { group: 'C', label: `Krok ${mulLbl}` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'VIII.18': {
        defaults: { A2: { x: 145, y: 95 }, D2: { x: 225, y: 95 } },
        build(f) {
          const gcd = (x, y) => (y ? gcd(y, x % y) : x);
          const p0 = Math.max(1, Math.min(3, Math.round((f.A2.x - 58) / 42)));
          const q0 = Math.max(p0 + 1, Math.min(4, Math.round((f.D2.x - 58) / 52)));
          const g = gcd(p0, q0), p = p0 / g, q = q0 / g;
          const terms = [p * p, p * q, q * q];
          const maxV = Math.max(12, terms[terms.length - 1] + 1);
          const nl = numberLine({ x0: 58, y: 245, maxVal: maxV, width: 444, step: 0, prefix: 'gp', title: 'ℕ' });
          const xOf = nl.xOf;
          const mulLbl = p === 1 ? `×${q}` : `×${q}/${p}`;
          const arcs = [];
          for (let i = 0; i < terms.length - 1; i++) {
            const x1 = xOf(terms[i]), x2 = xOf(terms[i + 1]);
            arcs.push({ x1, x2, y: 245, h: Math.max(24, Math.min(58, (x2 - x1) * 0.45)), dir: 'up', color: i % 2 === 0 ? '#1B4F8C' : '#1E7680', label: mulLbl, step: i === 0 ? 1 : 2, arrow: true });
          }
          arcs.push({ x1: xOf(terms[0]), x2: xOf(terms[terms.length - 1]), y: 245, h: 42, dir: 'down', color: '#B07D2B', dash: '5 3', label: `${terms[0]} → ${terms[terms.length - 1]}`, step: 2, arrow: true });
          const labels = [
            ...nl.labels,
            ...terms.map((tv, i) => ({ x: xOf(tv), y: 224, text: String(tv), size: 11, color: '#1B4F8C', weight: 700, step: 1 })),
            { x: 280, y: 360, text: `Spojitá úměra (${p}:${q}):  ${terms.join('  :  ')}  (každý skok ${mulLbl})`, size: 12, color: '#1B4F8C', weight: 700, step: 2 }
          ];
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const P0 = { x: xOf(0), y: 245 };
          const Tpts = terms.map(v => ({ x: xOf(v), y: 245 }));
          const CtrlA = { x: 58 + p0 * 42, y: 95 }, CtrlD = { x: 58 + q0 * 52, y: 95 };
          const segNames = ["A", "B", "C", "D", "E", "F", "G"], polyNames = [], ptNames = ["A", "B", "C", "D", "E", "F", "G"];
          const segments = [
            ...nl.segments,
            { id: 'seg:_c_p', a: { x: 58, y: 95 }, b: CtrlA, step: 1, cls: 'construction' },
            { id: 'seg:_c_q', a: { x: 58, y: 115 }, b: { x: CtrlD.x, y: 115 }, step: 1, cls: 'construction' }
          ];
          const polygons = [
            bar(58, CtrlA.x, 95, 6, 'pP', 1, 'A'),
            bar(58, CtrlD.x, 115, 6, 'pQ', 1, 'B'),
            ...terms.map((tv, idx) => bar(xOf(0), xOf(tv), 245 + (idx === 0 ? -4 : 0), 4, 'pT' + idx, 1, idx === 0 || idx === terms.length - 1 ? 'A' : 'B'))
          ];
          const points = [], seenPt = new Set();
          const segPairs = Tpts.map(tp => [P0, tp]);
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const isA = (i === 0), isD = (i === 1);
              points.push({ id: 'pt:' + pk, key: isA ? 'A2' : (isD ? 'D2' : pk), label: pk, x: isA ? CtrlA.x : (isD ? CtrlD.x : pair[1].x), y: isA || isD ? 95 : pair[1].y, draggable: isA || isD, step: i < 2 ? 1 : 2, dx: 0, dy: -14 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = Tpts[idx % Tpts.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -16 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(xOf(0), Tpts[idx % Tpts.length].x, 245, 5, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Geometrická posloupnost na ose (VIII.18): poměr ${p}:${q} ⇒ členy ${terms.join(', ')} (násobné skoky ${mulLbl})`,
            areaLegend: [{ group: 'A', label: `Krajní členy (${terms[0]}, ${terms[terms.length - 1]})` }, { group: 'B', label: `Střední úměrné (${terms.slice(1, -1).join(', ')})` }, { group: 'C', label: `Krok ${mulLbl}` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'VIII.19': {
        defaults: { A2: { x: 145, y: 95 }, D2: { x: 225, y: 95 } },
        build(f) {
          const gcd = (x, y) => (y ? gcd(y, x % y) : x);
          const p0 = Math.max(1, Math.min(3, Math.round((f.A2.x - 58) / 42)));
          const q0 = Math.max(p0 + 1, Math.min(4, Math.round((f.D2.x - 58) / 52)));
          const g = gcd(p0, q0), p = p0 / g, q = q0 / g;
          const terms = [p * p * p, p * p * q, p * q * q, q * q * q];
          const maxV = Math.max(12, terms[terms.length - 1] + 1);
          const nl = numberLine({ x0: 58, y: 245, maxVal: maxV, width: 444, step: 0, prefix: 'gp', title: 'ℕ' });
          const xOf = nl.xOf;
          const mulLbl = p === 1 ? `×${q}` : `×${q}/${p}`;
          const arcs = [];
          for (let i = 0; i < terms.length - 1; i++) {
            const x1 = xOf(terms[i]), x2 = xOf(terms[i + 1]);
            arcs.push({ x1, x2, y: 245, h: Math.max(24, Math.min(58, (x2 - x1) * 0.45)), dir: 'up', color: i % 2 === 0 ? '#1B4F8C' : '#1E7680', label: mulLbl, step: i === 0 ? 1 : 2, arrow: true });
          }
          arcs.push({ x1: xOf(terms[0]), x2: xOf(terms[terms.length - 1]), y: 245, h: 42, dir: 'down', color: '#B07D2B', dash: '5 3', label: `${terms[0]} → ${terms[terms.length - 1]}`, step: 2, arrow: true });
          const labels = [
            ...nl.labels,
            ...terms.map((tv, i) => ({ x: xOf(tv), y: 224, text: String(tv), size: 11, color: '#1B4F8C', weight: 700, step: 1 })),
            { x: 280, y: 360, text: `Spojitá úměra (${p}:${q}):  ${terms.join('  :  ')}  (každý skok ${mulLbl})`, size: 12, color: '#1B4F8C', weight: 700, step: 2 }
          ];
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const P0 = { x: xOf(0), y: 245 };
          const Tpts = terms.map(v => ({ x: xOf(v), y: 245 }));
          const CtrlA = { x: 58 + p0 * 42, y: 95 }, CtrlD = { x: 58 + q0 * 52, y: 95 };
          const segNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N"], polyNames = [], ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N"];
          const segments = [
            ...nl.segments,
            { id: 'seg:_c_p', a: { x: 58, y: 95 }, b: CtrlA, step: 1, cls: 'construction' },
            { id: 'seg:_c_q', a: { x: 58, y: 115 }, b: { x: CtrlD.x, y: 115 }, step: 1, cls: 'construction' }
          ];
          const polygons = [
            bar(58, CtrlA.x, 95, 6, 'pP', 1, 'A'),
            bar(58, CtrlD.x, 115, 6, 'pQ', 1, 'B'),
            ...terms.map((tv, idx) => bar(xOf(0), xOf(tv), 245 + (idx === 0 ? -4 : 0), 4, 'pT' + idx, 1, idx === 0 || idx === terms.length - 1 ? 'A' : 'B'))
          ];
          const points = [], seenPt = new Set();
          const segPairs = Tpts.map(tp => [P0, tp]);
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const isA = (i === 0), isD = (i === 1);
              points.push({ id: 'pt:' + pk, key: isA ? 'A2' : (isD ? 'D2' : pk), label: pk, x: isA ? CtrlA.x : (isD ? CtrlD.x : pair[1].x), y: isA || isD ? 95 : pair[1].y, draggable: isA || isD, step: i < 2 ? 1 : 2, dx: 0, dy: -14 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = Tpts[idx % Tpts.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -16 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(xOf(0), Tpts[idx % Tpts.length].x, 245, 5, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Geometrická posloupnost na ose (VIII.19): poměr ${p}:${q} ⇒ členy ${terms.join(', ')} (násobné skoky ${mulLbl})`,
            areaLegend: [{ group: 'A', label: `Krajní členy (${terms[0]}, ${terms[terms.length - 1]})` }, { group: 'B', label: `Střední úměrné (${terms.slice(1, -1).join(', ')})` }, { group: 'C', label: `Krok ${mulLbl}` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'VIII.20': {
        defaults: { A2: { x: 145, y: 95 }, D2: { x: 225, y: 95 } },
        build(f) {
          const gcd = (x, y) => (y ? gcd(y, x % y) : x);
          const p0 = Math.max(1, Math.min(3, Math.round((f.A2.x - 58) / 42)));
          const q0 = Math.max(p0 + 1, Math.min(4, Math.round((f.D2.x - 58) / 52)));
          const g = gcd(p0, q0), p = p0 / g, q = q0 / g;
          const terms = [p * p, p * q, q * q];
          const maxV = Math.max(12, terms[terms.length - 1] + 1);
          const nl = numberLine({ x0: 58, y: 245, maxVal: maxV, width: 444, step: 0, prefix: 'gp', title: 'ℕ' });
          const xOf = nl.xOf;
          const mulLbl = p === 1 ? `×${q}` : `×${q}/${p}`;
          const arcs = [];
          for (let i = 0; i < terms.length - 1; i++) {
            const x1 = xOf(terms[i]), x2 = xOf(terms[i + 1]);
            arcs.push({ x1, x2, y: 245, h: Math.max(24, Math.min(58, (x2 - x1) * 0.45)), dir: 'up', color: i % 2 === 0 ? '#1B4F8C' : '#1E7680', label: mulLbl, step: i === 0 ? 1 : 2, arrow: true });
          }
          arcs.push({ x1: xOf(terms[0]), x2: xOf(terms[terms.length - 1]), y: 245, h: 42, dir: 'down', color: '#B07D2B', dash: '5 3', label: `${terms[0]} → ${terms[terms.length - 1]}`, step: 2, arrow: true });
          const labels = [
            ...nl.labels,
            ...terms.map((tv, i) => ({ x: xOf(tv), y: 224, text: String(tv), size: 11, color: '#1B4F8C', weight: 700, step: 1 })),
            { x: 280, y: 360, text: `Spojitá úměra (${p}:${q}):  ${terms.join('  :  ')}  (každý skok ${mulLbl})`, size: 12, color: '#1B4F8C', weight: 700, step: 2 }
          ];
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const P0 = { x: xOf(0), y: 245 };
          const Tpts = terms.map(v => ({ x: xOf(v), y: 245 }));
          const CtrlA = { x: 58 + p0 * 42, y: 95 }, CtrlD = { x: 58 + q0 * 52, y: 95 };
          const segNames = ["A", "B", "C", "D", "E", "F", "G"], polyNames = [], ptNames = ["A", "B", "C", "D", "E", "F", "G"];
          const segments = [
            ...nl.segments,
            { id: 'seg:_c_p', a: { x: 58, y: 95 }, b: CtrlA, step: 1, cls: 'construction' },
            { id: 'seg:_c_q', a: { x: 58, y: 115 }, b: { x: CtrlD.x, y: 115 }, step: 1, cls: 'construction' }
          ];
          const polygons = [
            bar(58, CtrlA.x, 95, 6, 'pP', 1, 'A'),
            bar(58, CtrlD.x, 115, 6, 'pQ', 1, 'B'),
            ...terms.map((tv, idx) => bar(xOf(0), xOf(tv), 245 + (idx === 0 ? -4 : 0), 4, 'pT' + idx, 1, idx === 0 || idx === terms.length - 1 ? 'A' : 'B'))
          ];
          const points = [], seenPt = new Set();
          const segPairs = Tpts.map(tp => [P0, tp]);
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const isA = (i === 0), isD = (i === 1);
              points.push({ id: 'pt:' + pk, key: isA ? 'A2' : (isD ? 'D2' : pk), label: pk, x: isA ? CtrlA.x : (isD ? CtrlD.x : pair[1].x), y: isA || isD ? 95 : pair[1].y, draggable: isA || isD, step: i < 2 ? 1 : 2, dx: 0, dy: -14 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = Tpts[idx % Tpts.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -16 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(xOf(0), Tpts[idx % Tpts.length].x, 245, 5, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Geometrická posloupnost na ose (VIII.20): poměr ${p}:${q} ⇒ členy ${terms.join(', ')} (násobné skoky ${mulLbl})`,
            areaLegend: [{ group: 'A', label: `Krajní členy (${terms[0]}, ${terms[terms.length - 1]})` }, { group: 'B', label: `Střední úměrné (${terms.slice(1, -1).join(', ')})` }, { group: 'C', label: `Krok ${mulLbl}` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'VIII.21': {
        defaults: { A2: { x: 145, y: 95 }, D2: { x: 225, y: 95 } },
        build(f) {
          const gcd = (x, y) => (y ? gcd(y, x % y) : x);
          const p0 = Math.max(1, Math.min(3, Math.round((f.A2.x - 58) / 42)));
          const q0 = Math.max(p0 + 1, Math.min(4, Math.round((f.D2.x - 58) / 52)));
          const g = gcd(p0, q0), p = p0 / g, q = q0 / g;
          const terms = [p * p * p, p * p * q, p * q * q, q * q * q];
          const maxV = Math.max(12, terms[terms.length - 1] + 1);
          const nl = numberLine({ x0: 58, y: 245, maxVal: maxV, width: 444, step: 0, prefix: 'gp', title: 'ℕ' });
          const xOf = nl.xOf;
          const mulLbl = p === 1 ? `×${q}` : `×${q}/${p}`;
          const arcs = [];
          for (let i = 0; i < terms.length - 1; i++) {
            const x1 = xOf(terms[i]), x2 = xOf(terms[i + 1]);
            arcs.push({ x1, x2, y: 245, h: Math.max(24, Math.min(58, (x2 - x1) * 0.45)), dir: 'up', color: i % 2 === 0 ? '#1B4F8C' : '#1E7680', label: mulLbl, step: i === 0 ? 1 : 2, arrow: true });
          }
          arcs.push({ x1: xOf(terms[0]), x2: xOf(terms[terms.length - 1]), y: 245, h: 42, dir: 'down', color: '#B07D2B', dash: '5 3', label: `${terms[0]} → ${terms[terms.length - 1]}`, step: 2, arrow: true });
          const labels = [
            ...nl.labels,
            ...terms.map((tv, i) => ({ x: xOf(tv), y: 224, text: String(tv), size: 11, color: '#1B4F8C', weight: 700, step: 1 })),
            { x: 280, y: 360, text: `Spojitá úměra (${p}:${q}):  ${terms.join('  :  ')}  (každý skok ${mulLbl})`, size: 12, color: '#1B4F8C', weight: 700, step: 2 }
          ];
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const P0 = { x: xOf(0), y: 245 };
          const Tpts = terms.map(v => ({ x: xOf(v), y: 245 }));
          const CtrlA = { x: 58 + p0 * 42, y: 95 }, CtrlD = { x: 58 + q0 * 52, y: 95 };
          const segNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M"], polyNames = [], ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M"];
          const segments = [
            ...nl.segments,
            { id: 'seg:_c_p', a: { x: 58, y: 95 }, b: CtrlA, step: 1, cls: 'construction' },
            { id: 'seg:_c_q', a: { x: 58, y: 115 }, b: { x: CtrlD.x, y: 115 }, step: 1, cls: 'construction' }
          ];
          const polygons = [
            bar(58, CtrlA.x, 95, 6, 'pP', 1, 'A'),
            bar(58, CtrlD.x, 115, 6, 'pQ', 1, 'B'),
            ...terms.map((tv, idx) => bar(xOf(0), xOf(tv), 245 + (idx === 0 ? -4 : 0), 4, 'pT' + idx, 1, idx === 0 || idx === terms.length - 1 ? 'A' : 'B'))
          ];
          const points = [], seenPt = new Set();
          const segPairs = Tpts.map(tp => [P0, tp]);
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const isA = (i === 0), isD = (i === 1);
              points.push({ id: 'pt:' + pk, key: isA ? 'A2' : (isD ? 'D2' : pk), label: pk, x: isA ? CtrlA.x : (isD ? CtrlD.x : pair[1].x), y: isA || isD ? 95 : pair[1].y, draggable: isA || isD, step: i < 2 ? 1 : 2, dx: 0, dy: -14 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = Tpts[idx % Tpts.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -16 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(xOf(0), Tpts[idx % Tpts.length].x, 245, 5, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Geometrická posloupnost na ose (VIII.21): poměr ${p}:${q} ⇒ členy ${terms.join(', ')} (násobné skoky ${mulLbl})`,
            areaLegend: [{ group: 'A', label: `Krajní členy (${terms[0]}, ${terms[terms.length - 1]})` }, { group: 'B', label: `Střední úměrné (${terms.slice(1, -1).join(', ')})` }, { group: 'C', label: `Krok ${mulLbl}` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'VIII.22': {
        defaults: { A2: { x: 145, y: 95 }, D2: { x: 225, y: 95 } },
        build(f) {
          const gcd = (x, y) => (y ? gcd(y, x % y) : x);
          const p0 = Math.max(1, Math.min(3, Math.round((f.A2.x - 58) / 42)));
          const q0 = Math.max(p0 + 1, Math.min(4, Math.round((f.D2.x - 58) / 52)));
          const g = gcd(p0, q0), p = p0 / g, q = q0 / g;
          const terms = [p * p, p * q, q * q];
          const maxV = Math.max(12, terms[terms.length - 1] + 1);
          const nl = numberLine({ x0: 58, y: 245, maxVal: maxV, width: 444, step: 0, prefix: 'gp', title: 'ℕ' });
          const xOf = nl.xOf;
          const mulLbl = p === 1 ? `×${q}` : `×${q}/${p}`;
          const arcs = [];
          for (let i = 0; i < terms.length - 1; i++) {
            const x1 = xOf(terms[i]), x2 = xOf(terms[i + 1]);
            arcs.push({ x1, x2, y: 245, h: Math.max(24, Math.min(58, (x2 - x1) * 0.45)), dir: 'up', color: i % 2 === 0 ? '#1B4F8C' : '#1E7680', label: mulLbl, step: i === 0 ? 1 : 2, arrow: true });
          }
          arcs.push({ x1: xOf(terms[0]), x2: xOf(terms[terms.length - 1]), y: 245, h: 42, dir: 'down', color: '#B07D2B', dash: '5 3', label: `${terms[0]} → ${terms[terms.length - 1]}`, step: 2, arrow: true });
          const labels = [
            ...nl.labels,
            ...terms.map((tv, i) => ({ x: xOf(tv), y: 224, text: String(tv), size: 11, color: '#1B4F8C', weight: 700, step: 1 })),
            { x: 280, y: 360, text: `Spojitá úměra (${p}:${q}):  ${terms.join('  :  ')}  (každý skok ${mulLbl})`, size: 12, color: '#1B4F8C', weight: 700, step: 2 }
          ];
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const P0 = { x: xOf(0), y: 245 };
          const Tpts = terms.map(v => ({ x: xOf(v), y: 245 }));
          const CtrlA = { x: 58 + p0 * 42, y: 95 }, CtrlD = { x: 58 + q0 * 52, y: 95 };
          const segNames = ["A", "B", "C"], polyNames = [], ptNames = ["A", "B", "C"];
          const segments = [
            ...nl.segments,
            { id: 'seg:_c_p', a: { x: 58, y: 95 }, b: CtrlA, step: 1, cls: 'construction' },
            { id: 'seg:_c_q', a: { x: 58, y: 115 }, b: { x: CtrlD.x, y: 115 }, step: 1, cls: 'construction' }
          ];
          const polygons = [
            bar(58, CtrlA.x, 95, 6, 'pP', 1, 'A'),
            bar(58, CtrlD.x, 115, 6, 'pQ', 1, 'B'),
            ...terms.map((tv, idx) => bar(xOf(0), xOf(tv), 245 + (idx === 0 ? -4 : 0), 4, 'pT' + idx, 1, idx === 0 || idx === terms.length - 1 ? 'A' : 'B'))
          ];
          const points = [], seenPt = new Set();
          const segPairs = Tpts.map(tp => [P0, tp]);
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const isA = (i === 0), isD = (i === 1);
              points.push({ id: 'pt:' + pk, key: isA ? 'A2' : (isD ? 'D2' : pk), label: pk, x: isA ? CtrlA.x : (isD ? CtrlD.x : pair[1].x), y: isA || isD ? 95 : pair[1].y, draggable: isA || isD, step: i < 2 ? 1 : 2, dx: 0, dy: -14 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = Tpts[idx % Tpts.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -16 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(xOf(0), Tpts[idx % Tpts.length].x, 245, 5, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Geometrická posloupnost na ose (VIII.22): poměr ${p}:${q} ⇒ členy ${terms.join(', ')} (násobné skoky ${mulLbl})`,
            areaLegend: [{ group: 'A', label: `Krajní členy (${terms[0]}, ${terms[terms.length - 1]})` }, { group: 'B', label: `Střední úměrné (${terms.slice(1, -1).join(', ')})` }, { group: 'C', label: `Krok ${mulLbl}` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'VIII.23': {
        defaults: { A2: { x: 145, y: 95 }, D2: { x: 225, y: 95 } },
        build(f) {
          const gcd = (x, y) => (y ? gcd(y, x % y) : x);
          const p0 = Math.max(1, Math.min(3, Math.round((f.A2.x - 58) / 42)));
          const q0 = Math.max(p0 + 1, Math.min(4, Math.round((f.D2.x - 58) / 52)));
          const g = gcd(p0, q0), p = p0 / g, q = q0 / g;
          const terms = [p * p * p, p * p * q, p * q * q, q * q * q];
          const maxV = Math.max(12, terms[terms.length - 1] + 1);
          const nl = numberLine({ x0: 58, y: 245, maxVal: maxV, width: 444, step: 0, prefix: 'gp', title: 'ℕ' });
          const xOf = nl.xOf;
          const mulLbl = p === 1 ? `×${q}` : `×${q}/${p}`;
          const arcs = [];
          for (let i = 0; i < terms.length - 1; i++) {
            const x1 = xOf(terms[i]), x2 = xOf(terms[i + 1]);
            arcs.push({ x1, x2, y: 245, h: Math.max(24, Math.min(58, (x2 - x1) * 0.45)), dir: 'up', color: i % 2 === 0 ? '#1B4F8C' : '#1E7680', label: mulLbl, step: i === 0 ? 1 : 2, arrow: true });
          }
          arcs.push({ x1: xOf(terms[0]), x2: xOf(terms[terms.length - 1]), y: 245, h: 42, dir: 'down', color: '#B07D2B', dash: '5 3', label: `${terms[0]} → ${terms[terms.length - 1]}`, step: 2, arrow: true });
          const labels = [
            ...nl.labels,
            ...terms.map((tv, i) => ({ x: xOf(tv), y: 224, text: String(tv), size: 11, color: '#1B4F8C', weight: 700, step: 1 })),
            { x: 280, y: 360, text: `Spojitá úměra (${p}:${q}):  ${terms.join('  :  ')}  (každý skok ${mulLbl})`, size: 12, color: '#1B4F8C', weight: 700, step: 2 }
          ];
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const P0 = { x: xOf(0), y: 245 };
          const Tpts = terms.map(v => ({ x: xOf(v), y: 245 }));
          const CtrlA = { x: 58 + p0 * 42, y: 95 }, CtrlD = { x: 58 + q0 * 52, y: 95 };
          const segNames = ["A", "B", "C", "D"], polyNames = [], ptNames = ["A", "B", "C", "D"];
          const segments = [
            ...nl.segments,
            { id: 'seg:_c_p', a: { x: 58, y: 95 }, b: CtrlA, step: 1, cls: 'construction' },
            { id: 'seg:_c_q', a: { x: 58, y: 115 }, b: { x: CtrlD.x, y: 115 }, step: 1, cls: 'construction' }
          ];
          const polygons = [
            bar(58, CtrlA.x, 95, 6, 'pP', 1, 'A'),
            bar(58, CtrlD.x, 115, 6, 'pQ', 1, 'B'),
            ...terms.map((tv, idx) => bar(xOf(0), xOf(tv), 245 + (idx === 0 ? -4 : 0), 4, 'pT' + idx, 1, idx === 0 || idx === terms.length - 1 ? 'A' : 'B'))
          ];
          const points = [], seenPt = new Set();
          const segPairs = Tpts.map(tp => [P0, tp]);
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const isA = (i === 0), isD = (i === 1);
              points.push({ id: 'pt:' + pk, key: isA ? 'A2' : (isD ? 'D2' : pk), label: pk, x: isA ? CtrlA.x : (isD ? CtrlD.x : pair[1].x), y: isA || isD ? 95 : pair[1].y, draggable: isA || isD, step: i < 2 ? 1 : 2, dx: 0, dy: -14 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = Tpts[idx % Tpts.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -16 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(xOf(0), Tpts[idx % Tpts.length].x, 245, 5, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Geometrická posloupnost na ose (VIII.23): poměr ${p}:${q} ⇒ členy ${terms.join(', ')} (násobné skoky ${mulLbl})`,
            areaLegend: [{ group: 'A', label: `Krajní členy (${terms[0]}, ${terms[terms.length - 1]})` }, { group: 'B', label: `Střední úměrné (${terms.slice(1, -1).join(', ')})` }, { group: 'C', label: `Krok ${mulLbl}` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'VIII.24': {
        defaults: { A2: { x: 145, y: 95 }, D2: { x: 225, y: 95 } },
        build(f) {
          const gcd = (x, y) => (y ? gcd(y, x % y) : x);
          const p0 = Math.max(1, Math.min(3, Math.round((f.A2.x - 58) / 42)));
          const q0 = Math.max(p0 + 1, Math.min(4, Math.round((f.D2.x - 58) / 52)));
          const g = gcd(p0, q0), p = p0 / g, q = q0 / g;
          const terms = [p * p, p * q, q * q];
          const maxV = Math.max(12, terms[terms.length - 1] + 1);
          const nl = numberLine({ x0: 58, y: 245, maxVal: maxV, width: 444, step: 0, prefix: 'gp', title: 'ℕ' });
          const xOf = nl.xOf;
          const mulLbl = p === 1 ? `×${q}` : `×${q}/${p}`;
          const arcs = [];
          for (let i = 0; i < terms.length - 1; i++) {
            const x1 = xOf(terms[i]), x2 = xOf(terms[i + 1]);
            arcs.push({ x1, x2, y: 245, h: Math.max(24, Math.min(58, (x2 - x1) * 0.45)), dir: 'up', color: i % 2 === 0 ? '#1B4F8C' : '#1E7680', label: mulLbl, step: i === 0 ? 1 : 2, arrow: true });
          }
          arcs.push({ x1: xOf(terms[0]), x2: xOf(terms[terms.length - 1]), y: 245, h: 42, dir: 'down', color: '#B07D2B', dash: '5 3', label: `${terms[0]} → ${terms[terms.length - 1]}`, step: 2, arrow: true });
          const labels = [
            ...nl.labels,
            ...terms.map((tv, i) => ({ x: xOf(tv), y: 224, text: String(tv), size: 11, color: '#1B4F8C', weight: 700, step: 1 })),
            { x: 280, y: 360, text: `Spojitá úměra (${p}:${q}):  ${terms.join('  :  ')}  (každý skok ${mulLbl})`, size: 12, color: '#1B4F8C', weight: 700, step: 2 }
          ];
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const P0 = { x: xOf(0), y: 245 };
          const Tpts = terms.map(v => ({ x: xOf(v), y: 245 }));
          const CtrlA = { x: 58 + p0 * 42, y: 95 }, CtrlD = { x: 58 + q0 * 52, y: 95 };
          const segNames = ["A", "B", "C", "D", "E"], polyNames = [], ptNames = ["A", "B", "C", "D", "E"];
          const segments = [
            ...nl.segments,
            { id: 'seg:_c_p', a: { x: 58, y: 95 }, b: CtrlA, step: 1, cls: 'construction' },
            { id: 'seg:_c_q', a: { x: 58, y: 115 }, b: { x: CtrlD.x, y: 115 }, step: 1, cls: 'construction' }
          ];
          const polygons = [
            bar(58, CtrlA.x, 95, 6, 'pP', 1, 'A'),
            bar(58, CtrlD.x, 115, 6, 'pQ', 1, 'B'),
            ...terms.map((tv, idx) => bar(xOf(0), xOf(tv), 245 + (idx === 0 ? -4 : 0), 4, 'pT' + idx, 1, idx === 0 || idx === terms.length - 1 ? 'A' : 'B'))
          ];
          const points = [], seenPt = new Set();
          const segPairs = Tpts.map(tp => [P0, tp]);
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const isA = (i === 0), isD = (i === 1);
              points.push({ id: 'pt:' + pk, key: isA ? 'A2' : (isD ? 'D2' : pk), label: pk, x: isA ? CtrlA.x : (isD ? CtrlD.x : pair[1].x), y: isA || isD ? 95 : pair[1].y, draggable: isA || isD, step: i < 2 ? 1 : 2, dx: 0, dy: -14 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = Tpts[idx % Tpts.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -16 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(xOf(0), Tpts[idx % Tpts.length].x, 245, 5, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Geometrická posloupnost na ose (VIII.24): poměr ${p}:${q} ⇒ členy ${terms.join(', ')} (násobné skoky ${mulLbl})`,
            areaLegend: [{ group: 'A', label: `Krajní členy (${terms[0]}, ${terms[terms.length - 1]})` }, { group: 'B', label: `Střední úměrné (${terms.slice(1, -1).join(', ')})` }, { group: 'C', label: `Krok ${mulLbl}` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'VIII.25': {
        defaults: { A2: { x: 145, y: 95 }, D2: { x: 225, y: 95 } },
        build(f) {
          const gcd = (x, y) => (y ? gcd(y, x % y) : x);
          const p0 = Math.max(1, Math.min(3, Math.round((f.A2.x - 58) / 42)));
          const q0 = Math.max(p0 + 1, Math.min(4, Math.round((f.D2.x - 58) / 52)));
          const g = gcd(p0, q0), p = p0 / g, q = q0 / g;
          const terms = [p * p * p, p * p * q, p * q * q, q * q * q];
          const maxV = Math.max(12, terms[terms.length - 1] + 1);
          const nl = numberLine({ x0: 58, y: 245, maxVal: maxV, width: 444, step: 0, prefix: 'gp', title: 'ℕ' });
          const xOf = nl.xOf;
          const mulLbl = p === 1 ? `×${q}` : `×${q}/${p}`;
          const arcs = [];
          for (let i = 0; i < terms.length - 1; i++) {
            const x1 = xOf(terms[i]), x2 = xOf(terms[i + 1]);
            arcs.push({ x1, x2, y: 245, h: Math.max(24, Math.min(58, (x2 - x1) * 0.45)), dir: 'up', color: i % 2 === 0 ? '#1B4F8C' : '#1E7680', label: mulLbl, step: i === 0 ? 1 : 2, arrow: true });
          }
          arcs.push({ x1: xOf(terms[0]), x2: xOf(terms[terms.length - 1]), y: 245, h: 42, dir: 'down', color: '#B07D2B', dash: '5 3', label: `${terms[0]} → ${terms[terms.length - 1]}`, step: 2, arrow: true });
          const labels = [
            ...nl.labels,
            ...terms.map((tv, i) => ({ x: xOf(tv), y: 224, text: String(tv), size: 11, color: '#1B4F8C', weight: 700, step: 1 })),
            { x: 280, y: 360, text: `Spojitá úměra (${p}:${q}):  ${terms.join('  :  ')}  (každý skok ${mulLbl})`, size: 12, color: '#1B4F8C', weight: 700, step: 2 }
          ];
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const P0 = { x: xOf(0), y: 245 };
          const Tpts = terms.map(v => ({ x: xOf(v), y: 245 }));
          const CtrlA = { x: 58 + p0 * 42, y: 95 }, CtrlD = { x: 58 + q0 * 52, y: 95 };
          const segNames = ["A", "B", "C", "D", "E", "F"], polyNames = [], ptNames = ["A", "B", "C", "D", "E", "F"];
          const segments = [
            ...nl.segments,
            { id: 'seg:_c_p', a: { x: 58, y: 95 }, b: CtrlA, step: 1, cls: 'construction' },
            { id: 'seg:_c_q', a: { x: 58, y: 115 }, b: { x: CtrlD.x, y: 115 }, step: 1, cls: 'construction' }
          ];
          const polygons = [
            bar(58, CtrlA.x, 95, 6, 'pP', 1, 'A'),
            bar(58, CtrlD.x, 115, 6, 'pQ', 1, 'B'),
            ...terms.map((tv, idx) => bar(xOf(0), xOf(tv), 245 + (idx === 0 ? -4 : 0), 4, 'pT' + idx, 1, idx === 0 || idx === terms.length - 1 ? 'A' : 'B'))
          ];
          const points = [], seenPt = new Set();
          const segPairs = Tpts.map(tp => [P0, tp]);
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const isA = (i === 0), isD = (i === 1);
              points.push({ id: 'pt:' + pk, key: isA ? 'A2' : (isD ? 'D2' : pk), label: pk, x: isA ? CtrlA.x : (isD ? CtrlD.x : pair[1].x), y: isA || isD ? 95 : pair[1].y, draggable: isA || isD, step: i < 2 ? 1 : 2, dx: 0, dy: -14 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = Tpts[idx % Tpts.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -16 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(xOf(0), Tpts[idx % Tpts.length].x, 245, 5, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Geometrická posloupnost na ose (VIII.25): poměr ${p}:${q} ⇒ členy ${terms.join(', ')} (násobné skoky ${mulLbl})`,
            areaLegend: [{ group: 'A', label: `Krajní členy (${terms[0]}, ${terms[terms.length - 1]})` }, { group: 'B', label: `Střední úměrné (${terms.slice(1, -1).join(', ')})` }, { group: 'C', label: `Krok ${mulLbl}` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'VIII.26': {
        defaults: { A2: { x: 145, y: 95 }, D2: { x: 225, y: 95 } },
        build(f) {
          const gcd = (x, y) => (y ? gcd(y, x % y) : x);
          const p0 = Math.max(1, Math.min(3, Math.round((f.A2.x - 58) / 42)));
          const q0 = Math.max(p0 + 1, Math.min(4, Math.round((f.D2.x - 58) / 52)));
          const g = gcd(p0, q0), p = p0 / g, q = q0 / g;
          const terms = [p * p, p * q, q * q];
          const maxV = Math.max(12, terms[terms.length - 1] + 1);
          const nl = numberLine({ x0: 58, y: 245, maxVal: maxV, width: 444, step: 0, prefix: 'gp', title: 'ℕ' });
          const xOf = nl.xOf;
          const mulLbl = p === 1 ? `×${q}` : `×${q}/${p}`;
          const arcs = [];
          for (let i = 0; i < terms.length - 1; i++) {
            const x1 = xOf(terms[i]), x2 = xOf(terms[i + 1]);
            arcs.push({ x1, x2, y: 245, h: Math.max(24, Math.min(58, (x2 - x1) * 0.45)), dir: 'up', color: i % 2 === 0 ? '#1B4F8C' : '#1E7680', label: mulLbl, step: i === 0 ? 1 : 2, arrow: true });
          }
          arcs.push({ x1: xOf(terms[0]), x2: xOf(terms[terms.length - 1]), y: 245, h: 42, dir: 'down', color: '#B07D2B', dash: '5 3', label: `${terms[0]} → ${terms[terms.length - 1]}`, step: 2, arrow: true });
          const labels = [
            ...nl.labels,
            ...terms.map((tv, i) => ({ x: xOf(tv), y: 224, text: String(tv), size: 11, color: '#1B4F8C', weight: 700, step: 1 })),
            { x: 280, y: 360, text: `Spojitá úměra (${p}:${q}):  ${terms.join('  :  ')}  (každý skok ${mulLbl})`, size: 12, color: '#1B4F8C', weight: 700, step: 2 }
          ];
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const P0 = { x: xOf(0), y: 245 };
          const Tpts = terms.map(v => ({ x: xOf(v), y: 245 }));
          const CtrlA = { x: 58 + p0 * 42, y: 95 }, CtrlD = { x: 58 + q0 * 52, y: 95 };
          const segNames = ["A", "B", "C", "D", "E", "F"], polyNames = [], ptNames = ["A", "B", "C", "D", "E", "F"];
          const segments = [
            ...nl.segments,
            { id: 'seg:_c_p', a: { x: 58, y: 95 }, b: CtrlA, step: 1, cls: 'construction' },
            { id: 'seg:_c_q', a: { x: 58, y: 115 }, b: { x: CtrlD.x, y: 115 }, step: 1, cls: 'construction' }
          ];
          const polygons = [
            bar(58, CtrlA.x, 95, 6, 'pP', 1, 'A'),
            bar(58, CtrlD.x, 115, 6, 'pQ', 1, 'B'),
            ...terms.map((tv, idx) => bar(xOf(0), xOf(tv), 245 + (idx === 0 ? -4 : 0), 4, 'pT' + idx, 1, idx === 0 || idx === terms.length - 1 ? 'A' : 'B'))
          ];
          const points = [], seenPt = new Set();
          const segPairs = Tpts.map(tp => [P0, tp]);
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const isA = (i === 0), isD = (i === 1);
              points.push({ id: 'pt:' + pk, key: isA ? 'A2' : (isD ? 'D2' : pk), label: pk, x: isA ? CtrlA.x : (isD ? CtrlD.x : pair[1].x), y: isA || isD ? 95 : pair[1].y, draggable: isA || isD, step: i < 2 ? 1 : 2, dx: 0, dy: -14 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = Tpts[idx % Tpts.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -16 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(xOf(0), Tpts[idx % Tpts.length].x, 245, 5, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Geometrická posloupnost na ose (VIII.26): poměr ${p}:${q} ⇒ členy ${terms.join(', ')} (násobné skoky ${mulLbl})`,
            areaLegend: [{ group: 'A', label: `Krajní členy (${terms[0]}, ${terms[terms.length - 1]})` }, { group: 'B', label: `Střední úměrné (${terms.slice(1, -1).join(', ')})` }, { group: 'C', label: `Krok ${mulLbl}` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      },

      'VIII.27': {
        defaults: { A2: { x: 145, y: 95 }, D2: { x: 225, y: 95 } },
        build(f) {
          const gcd = (x, y) => (y ? gcd(y, x % y) : x);
          const p0 = Math.max(1, Math.min(3, Math.round((f.A2.x - 58) / 42)));
          const q0 = Math.max(p0 + 1, Math.min(4, Math.round((f.D2.x - 58) / 52)));
          const g = gcd(p0, q0), p = p0 / g, q = q0 / g;
          const terms = [p * p * p, p * p * q, p * q * q, q * q * q];
          const maxV = Math.max(12, terms[terms.length - 1] + 1);
          const nl = numberLine({ x0: 58, y: 245, maxVal: maxV, width: 444, step: 0, prefix: 'gp', title: 'ℕ' });
          const xOf = nl.xOf;
          const mulLbl = p === 1 ? `×${q}` : `×${q}/${p}`;
          const arcs = [];
          for (let i = 0; i < terms.length - 1; i++) {
            const x1 = xOf(terms[i]), x2 = xOf(terms[i + 1]);
            arcs.push({ x1, x2, y: 245, h: Math.max(24, Math.min(58, (x2 - x1) * 0.45)), dir: 'up', color: i % 2 === 0 ? '#1B4F8C' : '#1E7680', label: mulLbl, step: i === 0 ? 1 : 2, arrow: true });
          }
          arcs.push({ x1: xOf(terms[0]), x2: xOf(terms[terms.length - 1]), y: 245, h: 42, dir: 'down', color: '#B07D2B', dash: '5 3', label: `${terms[0]} → ${terms[terms.length - 1]}`, step: 2, arrow: true });
          const labels = [
            ...nl.labels,
            ...terms.map((tv, i) => ({ x: xOf(tv), y: 224, text: String(tv), size: 11, color: '#1B4F8C', weight: 700, step: 1 })),
            { x: 280, y: 360, text: `Spojitá úměra (${p}:${q}):  ${terms.join('  :  ')}  (každý skok ${mulLbl})`, size: 12, color: '#1B4F8C', weight: 700, step: 2 }
          ];
          const bar = (xa, xb, y, h, id, st, grp) => ({ id, pts: [{ x: xa, y: y - h }, { x: xb, y: y - h }, { x: xb, y: y + h }, { x: xa, y: y + h }], step: st, areaGroup: grp });
          const P0 = { x: xOf(0), y: 245 };
          const Tpts = terms.map(v => ({ x: xOf(v), y: 245 }));
          const CtrlA = { x: 58 + p0 * 42, y: 95 }, CtrlD = { x: 58 + q0 * 52, y: 95 };
          const segNames = ["A", "B", "C", "D", "E", "F", "G", "H"], polyNames = [], ptNames = ["A", "B", "C", "D", "E", "F", "G", "H"];
          const segments = [
            ...nl.segments,
            { id: 'seg:_c_p', a: { x: 58, y: 95 }, b: CtrlA, step: 1, cls: 'construction' },
            { id: 'seg:_c_q', a: { x: 58, y: 115 }, b: { x: CtrlD.x, y: 115 }, step: 1, cls: 'construction' }
          ];
          const polygons = [
            bar(58, CtrlA.x, 95, 6, 'pP', 1, 'A'),
            bar(58, CtrlD.x, 115, 6, 'pQ', 1, 'B'),
            ...terms.map((tv, idx) => bar(xOf(0), xOf(tv), 245 + (idx === 0 ? -4 : 0), 4, 'pT' + idx, 1, idx === 0 || idx === terms.length - 1 ? 'A' : 'B'))
          ];
          const points = [], seenPt = new Set();
          const segPairs = Tpts.map(tp => [P0, tp]);
          segNames.forEach((nm, i) => {
            const pair = segPairs[i % segPairs.length];
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: i < 2 ? 1 : 2 });
            const pk = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const isA = (i === 0), isD = (i === 1);
              points.push({ id: 'pt:' + pk, key: isA ? 'A2' : (isD ? 'D2' : pk), label: pk, x: isA ? CtrlA.x : (isD ? CtrlD.x : pair[1].x), y: isA || isD ? 95 : pair[1].y, draggable: isA || isD, step: i < 2 ? 1 : 2, dx: 0, dy: -14 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const qpt = Tpts[idx % Tpts.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: qpt.x, y: qpt.y, step: 2, dx: 0, dy: -16 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push(bar(xOf(0), Tpts[idx % Tpts.length].x, 245, 5, 'tri:' + pn, 2, 'C')));
          return {
            metrics: `Geometrická posloupnost na ose (VIII.27): poměr ${p}:${q} ⇒ členy ${terms.join(', ')} (násobné skoky ${mulLbl})`,
            areaLegend: [{ group: 'A', label: `Krajní členy (${terms[0]}, ${terms[terms.length - 1]})` }, { group: 'B', label: `Střední úměrné (${terms.slice(1, -1).join(', ')})` }, { group: 'C', label: `Krok ${mulLbl}` }],
            points, circles: [], segments, angles: [], polygons, arcs, labels
          };
        }
      }
