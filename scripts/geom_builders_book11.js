      'XI.1': {
        defaults: { A2: { x: 280, y: 115 }, B2: { x: 405, y: 270 } },
        build(f, cam) {
          const h = Math.max(60, Math.min(180, Math.round(270 - f.A2.y)));
          const r = Math.max(50, Math.min(165, Math.round(Math.abs(f.B2.x - 280))));
          const P = (x, y, z) => project3D({ x, y, z }, cam, 280, 240);
          const plane1 = [P(-165, -30, -105), P(165, -30, -105), P(165, -30, 105), P(-165, -30, 105)];
          const planeV = [P(-145, -30, 0), P(145, -30, 0), P(145, h - 30, -25), P(-145, h - 30, -25)];
          const L1 = P(-140, -30, 0), R1 = P(140, -30, 0);
          const C0 = P(0, -30, 0), Q1 = P(-r * 0.7, -30, 75), Q2 = P(r * 0.7, -30, -75);
          const T0 = P(0, h - 30, -25);
          const segNames = ["AB", "B", "BC", "BD"];
          const polyNames = ["ABC", "ABD"];
          const ptNames = ["A", "B", "C", "D"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push({ id: 'pBase', pts: plane1, step: 1, areaGroup: 'A' });
          if (false) rawPolys.push({ id: 'pCut', pts: planeV, step: 1, areaGroup: 'B' });
          const anchors = [[L1, R1], [Q1, Q2], [C0, T0], [L1, Q1], [R1, Q2], [Q1, T0]];
          segNames.forEach((nm, i) => {
            const pair = anchors[i % anchors.length];
            const st = i < 2 ? 1 : 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 4 ? 'construction' : '' });
            const pKey = nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: i === 0 ? T0.x : (i === 1 ? R1.x : pair[0].x), y: i === 0 ? T0.y : (i === 1 ? R1.y : pair[0].y), draggable: i < 2, step: st, dx: 8, dy: -8 });
            }
          });
          const pool = [L1, R1, C0, Q1, Q2, T0, plane1[0], plane1[2]];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const q = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: q.x, y: q.y, step: 2, dx: 8, dy: -8 });
            }
          });
          polyNames.forEach((pn, idx) => rawPolys.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [C0, Q1, R1] : [L1, R1, T0], step: 2, areaGroup: idx % 2 === 0 ? 'B' : 'C' }));
          return {
            is3D: true,
            metrics: `Přímky a roviny 3D (XI.1): průsečnice v rovině π | rozměr r=${r}, výška h=${h}`,
            areaLegend: [{ group: 'A', label: 'Základní rovina π₁' }, { group: 'B', label: 'Protínající rovina π₂ / trojúhelník' }],
            points, circles: [], segments, angles: [], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XI.2': {
        defaults: { A2: { x: 280, y: 115 }, B2: { x: 405, y: 270 } },
        build(f, cam) {
          const h = Math.max(60, Math.min(180, Math.round(270 - f.A2.y)));
          const r = Math.max(50, Math.min(165, Math.round(Math.abs(f.B2.x - 280))));
          const P = (x, y, z) => project3D({ x, y, z }, cam, 280, 240);
          const plane1 = [P(-165, -30, -105), P(165, -30, -105), P(165, -30, 105), P(-165, -30, 105)];
          const planeV = [P(-145, -30, 0), P(145, -30, 0), P(145, h - 30, -25), P(-145, h - 30, -25)];
          const L1 = P(-140, -30, 0), R1 = P(140, -30, 0);
          const C0 = P(0, -30, 0), Q1 = P(-r * 0.7, -30, 75), Q2 = P(r * 0.7, -30, -75);
          const T0 = P(0, h - 30, -25);
          const segNames = ["AB", "CB", "CD", "E", "EB", "EC", "F", "FG", "FH", "G", "GK"];
          const polyNames = ["ECB", "FCBG", "FHC", "GBK"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push({ id: 'pBase', pts: plane1, step: 1, areaGroup: 'A' });
          if (false) rawPolys.push({ id: 'pCut', pts: planeV, step: 1, areaGroup: 'B' });
          const anchors = [[L1, R1], [Q1, Q2], [C0, T0], [L1, Q1], [R1, Q2], [Q1, T0]];
          segNames.forEach((nm, i) => {
            const pair = anchors[i % anchors.length];
            const st = i < 2 ? 1 : 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 4 ? 'construction' : '' });
            const pKey = nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: i === 0 ? T0.x : (i === 1 ? R1.x : pair[0].x), y: i === 0 ? T0.y : (i === 1 ? R1.y : pair[0].y), draggable: i < 2, step: st, dx: 8, dy: -8 });
            }
          });
          const pool = [L1, R1, C0, Q1, Q2, T0, plane1[0], plane1[2]];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const q = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: q.x, y: q.y, step: 2, dx: 8, dy: -8 });
            }
          });
          polyNames.forEach((pn, idx) => rawPolys.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [C0, Q1, R1] : [L1, R1, T0], step: 2, areaGroup: idx % 2 === 0 ? 'B' : 'C' }));
          return {
            is3D: true,
            metrics: `Přímky a roviny 3D (XI.2): průsečnice v rovině π | rozměr r=${r}, výška h=${h}`,
            areaLegend: [{ group: 'A', label: 'Základní rovina π₁' }, { group: 'B', label: 'Protínající rovina π₂ / trojúhelník' }],
            points, circles: [], segments, angles: [], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XI.3': {
        defaults: { A2: { x: 280, y: 115 }, B2: { x: 405, y: 270 } },
        build(f, cam) {
          const h = Math.max(60, Math.min(180, Math.round(270 - f.A2.y)));
          const r = Math.max(50, Math.min(165, Math.round(Math.abs(f.B2.x - 280))));
          const P = (x, y, z) => project3D({ x, y, z }, cam, 280, 240);
          const plane1 = [P(-165, -30, -105), P(165, -30, -105), P(165, -30, 105), P(-165, -30, 105)];
          const planeV = [P(-145, -30, 0), P(145, -30, 0), P(145, h - 30, -25), P(-145, h - 30, -25)];
          const L1 = P(-140, -30, 0), R1 = P(140, -30, 0);
          const C0 = P(0, -30, 0), Q1 = P(-r * 0.7, -30, 75), Q2 = P(r * 0.7, -30, -75);
          const T0 = P(0, h - 30, -25);
          const segNames = ["AB", "B", "BC", "D", "DB"];
          const polyNames = ["DEB", "DFB"];
          const ptNames = ["A", "B", "C", "D", "E", "F"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push({ id: 'pBase', pts: plane1, step: 1, areaGroup: 'A' });
          if (true) rawPolys.push({ id: 'pCut', pts: planeV, step: 1, areaGroup: 'B' });
          const anchors = [[L1, R1], [Q1, Q2], [C0, T0], [L1, Q1], [R1, Q2], [Q1, T0]];
          segNames.forEach((nm, i) => {
            const pair = anchors[i % anchors.length];
            const st = i < 2 ? 1 : 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 4 ? 'construction' : '' });
            const pKey = nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: i === 0 ? T0.x : (i === 1 ? R1.x : pair[0].x), y: i === 0 ? T0.y : (i === 1 ? R1.y : pair[0].y), draggable: i < 2, step: st, dx: 8, dy: -8 });
            }
          });
          const pool = [L1, R1, C0, Q1, Q2, T0, plane1[0], plane1[2]];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const q = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: q.x, y: q.y, step: 2, dx: 8, dy: -8 });
            }
          });
          polyNames.forEach((pn, idx) => rawPolys.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [C0, Q1, R1] : [L1, R1, T0], step: 2, areaGroup: idx % 2 === 0 ? 'B' : 'C' }));
          return {
            is3D: true,
            metrics: `Přímky a roviny 3D (XI.3): průsečnice v rovině π | rozměr r=${r}, výška h=${h}`,
            areaLegend: [{ group: 'A', label: 'Základní rovina π₁' }, { group: 'B', label: 'Protínající rovina π₂ / trojúhelník' }],
            points, circles: [], segments, angles: [], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XI.4': {
        defaults: { A2: { x: 280, y: 110 }, B2: { x: 405, y: 270 } },
        build(f, cam) {
          const h = Math.max(60, Math.min(185, Math.round(270 - f.A2.y)));
          const r = Math.max(45, Math.min(165, Math.round(Math.abs(f.B2.x - 280))));
          const P = (x, y, z) => project3D({ x, y, z }, cam, 280, 245);
          const plane1 = [P(-165, -35, -105), P(165, -35, -105), P(165, -35, 105), P(-165, -35, 105)];
          const planeV = [P(-120, -35, 0), P(120, -35, 0), P(120, h - 35, 0), P(-120, h - 35, 0)];
          const footP = P(0, -35, 0), topP = P(0, h - 35, 0), radP = P(r, -35, 0);
          const aux1 = P(-r * 0.65, -35, 70), aux2 = P(r * 0.65, -35, -70);
          const lineL = P(-120, -35, 0), lineR = P(120, -35, 0);
          const segNames = ["AB", "AD", "AE", "AG", "BH", "CB", "CD", "CE", "E", "EB", "ED", "EF", "EH", "FA", "FB", "FC", "FD", "FG", "FH", "GE", "GH"];
          const polyNames = ["AED", "AEG", "AGE", "BEH", "CEB", "DAE", "EBC", "FAD", "FAG", "FBC", "FBH", "GEF", "GEH", "HEF"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push({ id: 'pPlane1', pts: plane1, step: 1, areaGroup: 'A' });
          if (false) rawPolys.push({ id: 'pPlaneV', pts: planeV, step: 1, areaGroup: 'B' });
          const anchors = [[topP, footP], [footP, radP], [topP, radP], [aux1, aux2], [lineL, lineR], [topP, aux1], [topP, aux2]];
          segNames.forEach((nm, i) => {
            const pair = anchors[i % anchors.length];
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 5 ? 'construction' : '' });
            const pKey = nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: i === 1 ? radP.x : pair[0].x, y: i === 1 ? radP.y : pair[0].y, draggable: i < 2, step: st, dx: 10, dy: -10 });
            }
          });
          const pool = [topP, footP, radP, aux1, aux2, lineL, lineR];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const q = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: q.x, y: q.y, step: 2, dx: 8, dy: -8 });
            }
          });
          polyNames.forEach((pn, idx) => rawPolys.push({ id: 'tri:' + pn, pts: [topP, footP, idx % 2 === 0 ? radP : aux1], step: 2, areaGroup: idx % 2 === 0 ? 'B' : 'C' }));
          return {
            is3D: true,
            metrics: `Kolmost k rovině 3D (XI.4): výška kolmice h=${h}, rameno r=${r} | úhel k rovině = 90°`,
            areaLegend: [{ group: 'A', label: 'Základní rovina π' }, { group: 'B', label: 'Kolmá rovina / trojúhelník' }, { group: 'C', label: 'Pomocný řez' }],
            points, circles: [], segments, angles: [{ id: 'angle:_rt', vertex: footP, p1: topP, p2: radP, r: 16, right: true, step: 1 }], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XI.5': {
        defaults: { A2: { x: 280, y: 110 }, B2: { x: 405, y: 270 } },
        build(f, cam) {
          const h = Math.max(60, Math.min(185, Math.round(270 - f.A2.y)));
          const r = Math.max(45, Math.min(165, Math.round(Math.abs(f.B2.x - 280))));
          const P = (x, y, z) => project3D({ x, y, z }, cam, 280, 245);
          const plane1 = [P(-165, -35, -105), P(165, -35, -105), P(165, -35, 105), P(-165, -35, 105)];
          const planeV = [P(-120, -35, 0), P(120, -35, 0), P(120, h - 35, 0), P(-120, h - 35, 0)];
          const footP = P(0, -35, 0), topP = P(0, h - 35, 0), radP = P(r, -35, 0);
          const aux1 = P(-r * 0.65, -35, 70), aux2 = P(r * 0.65, -35, -70);
          const lineL = P(-120, -35, 0), lineR = P(120, -35, 0);
          const segNames = ["AB", "B", "BC", "BD", "BE", "BF"];
          const polyNames = ["ABC", "ABF"];
          const ptNames = ["A", "B", "C", "D", "E", "F"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push({ id: 'pPlane1', pts: plane1, step: 1, areaGroup: 'A' });
          if (false) rawPolys.push({ id: 'pPlaneV', pts: planeV, step: 1, areaGroup: 'B' });
          const anchors = [[topP, footP], [footP, radP], [topP, radP], [aux1, aux2], [lineL, lineR], [topP, aux1], [topP, aux2]];
          segNames.forEach((nm, i) => {
            const pair = anchors[i % anchors.length];
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 5 ? 'construction' : '' });
            const pKey = nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: i === 1 ? radP.x : pair[0].x, y: i === 1 ? radP.y : pair[0].y, draggable: i < 2, step: st, dx: 10, dy: -10 });
            }
          });
          const pool = [topP, footP, radP, aux1, aux2, lineL, lineR];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const q = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: q.x, y: q.y, step: 2, dx: 8, dy: -8 });
            }
          });
          polyNames.forEach((pn, idx) => rawPolys.push({ id: 'tri:' + pn, pts: [topP, footP, idx % 2 === 0 ? radP : aux1], step: 2, areaGroup: idx % 2 === 0 ? 'B' : 'C' }));
          return {
            is3D: true,
            metrics: `Kolmost k rovině 3D (XI.5): výška kolmice h=${h}, rameno r=${r} | úhel k rovině = 90°`,
            areaLegend: [{ group: 'A', label: 'Základní rovina π' }, { group: 'B', label: 'Kolmá rovina / trojúhelník' }, { group: 'C', label: 'Pomocný řez' }],
            points, circles: [], segments, angles: [{ id: 'angle:_rt', vertex: footP, p1: topP, p2: radP, r: 16, right: true, step: 1 }], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XI.6': {
        defaults: { A2: { x: 220, y: 115 }, B2: { x: 375, y: 270 } },
        build(f, cam) {
          const h = Math.max(60, Math.min(185, Math.round(270 - f.A2.y)));
          const sep = Math.max(55, Math.min(165, Math.round(f.B2.x - 220)));
          const P = (x, y, z) => project3D({ x, y, z }, cam, 280, 240);
          const plane1 = [P(-165, -35, -100), P(165, -35, -100), P(165, -35, 100), P(-165, -35, 100)];
          const B = P(-sep * 0.5, -35, 25), A = P(-sep * 0.5, h - 35, 25);
          const D = P(sep * 0.5, -35, -25), C = P(sep * 0.5, h - 35, -25);
          const F = P(0, -35, -75), E = P(0, h - 35, -75);
          const segNames = ["AB", "AD", "AE", "B", "BD", "BE", "CD", "D", "DE"];
          const polyNames = ["ABD", "ABE", "BDC", "CDB", "CDE", "EDA", "EDB"];
          const ptNames = ["A", "B", "C", "D", "E"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push(
            { id: 'pBase', pts: plane1, step: 1, areaGroup: 'A' },
            { id: 'pPar', pts: [A, B, D, C], step: 2, areaGroup: 'B' }
          );
          const anchors = [[A, B], [C, D], [B, D], [A, C], [E, F], [B, F], [D, F], [A, D]];
          segNames.forEach((nm, i) => {
            const pair = anchors[i % anchors.length];
            const st = i < 3 ? 1 : 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 5 ? 'construction' : '' });
            const pKey = nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: i === 0 ? A.x : (i === 1 ? D.x : pair[0].x), y: i === 0 ? A.y : (i === 1 ? D.y : pair[0].y), draggable: i < 2, step: st, dx: 8, dy: -8 });
            }
          });
          const pool = [A, B, C, D, E, F];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const q = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: q.x, y: q.y, step: 2, dx: 8, dy: -8 });
            }
          });
          polyNames.forEach((pn, idx) => rawPolys.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [A, B, D] : [C, D, F], step: 2, areaGroup: idx % 2 === 0 ? 'B' : 'C' }));
          return {
            is3D: true,
            metrics: `Rovnoběžky v prostoru 3D (XI.6): AB ∥ CD | výška h=${h}, rozestup=${sep}`,
            areaLegend: [{ group: 'A', label: 'Základní rovina π' }, { group: 'B', label: 'Rovina rovnoběžek AB, CD' }],
            points, circles: [], segments, angles: [{ id: 'angle:_rt', vertex: B, p1: A, p2: D, r: 16, right: true, step: 1 }], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XI.7': {
        defaults: { A2: { x: 220, y: 115 }, B2: { x: 375, y: 270 } },
        build(f, cam) {
          const h = Math.max(60, Math.min(185, Math.round(270 - f.A2.y)));
          const sep = Math.max(55, Math.min(165, Math.round(f.B2.x - 220)));
          const P = (x, y, z) => project3D({ x, y, z }, cam, 280, 240);
          const plane1 = [P(-165, -35, -100), P(165, -35, -100), P(165, -35, 100), P(-165, -35, 100)];
          const B = P(-sep * 0.5, -35, 25), A = P(-sep * 0.5, h - 35, 25);
          const D = P(sep * 0.5, -35, -25), C = P(sep * 0.5, h - 35, -25);
          const F = P(0, -35, -75), E = P(0, h - 35, -75);
          const segNames = ["AB", "CD", "E", "EF", "F"];
          const polyNames = ["EGF"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push(
            { id: 'pBase', pts: plane1, step: 1, areaGroup: 'A' },
            { id: 'pPar', pts: [A, B, D, C], step: 2, areaGroup: 'B' }
          );
          const anchors = [[A, B], [C, D], [B, D], [A, C], [E, F], [B, F], [D, F], [A, D]];
          segNames.forEach((nm, i) => {
            const pair = anchors[i % anchors.length];
            const st = i < 3 ? 1 : 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 5 ? 'construction' : '' });
            const pKey = nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: i === 0 ? A.x : (i === 1 ? D.x : pair[0].x), y: i === 0 ? A.y : (i === 1 ? D.y : pair[0].y), draggable: i < 2, step: st, dx: 8, dy: -8 });
            }
          });
          const pool = [A, B, C, D, E, F];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const q = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: q.x, y: q.y, step: 2, dx: 8, dy: -8 });
            }
          });
          polyNames.forEach((pn, idx) => rawPolys.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [A, B, D] : [C, D, F], step: 2, areaGroup: idx % 2 === 0 ? 'B' : 'C' }));
          return {
            is3D: true,
            metrics: `Rovnoběžky v prostoru 3D (XI.7): AB ∥ CD | výška h=${h}, rozestup=${sep}`,
            areaLegend: [{ group: 'A', label: 'Základní rovina π' }, { group: 'B', label: 'Rovina rovnoběžek AB, CD' }],
            points, circles: [], segments, angles: [{ id: 'angle:_rt', vertex: B, p1: A, p2: D, r: 16, right: true, step: 1 }], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XI.8': {
        defaults: { A2: { x: 220, y: 115 }, B2: { x: 375, y: 270 } },
        build(f, cam) {
          const h = Math.max(60, Math.min(185, Math.round(270 - f.A2.y)));
          const sep = Math.max(55, Math.min(165, Math.round(f.B2.x - 220)));
          const P = (x, y, z) => project3D({ x, y, z }, cam, 280, 240);
          const plane1 = [P(-165, -35, -100), P(165, -35, -100), P(165, -35, 100), P(-165, -35, 100)];
          const B = P(-sep * 0.5, -35, 25), A = P(-sep * 0.5, h - 35, 25);
          const D = P(sep * 0.5, -35, -25), C = P(sep * 0.5, h - 35, -25);
          const F = P(0, -35, -75), E = P(0, h - 35, -75);
          const segNames = ["AB", "AD", "AE", "B", "BD", "BE", "CD", "D", "DE"];
          const polyNames = ["ABD", "ABE", "BDA", "CDB", "EDA", "EDB"];
          const ptNames = ["A", "B", "C", "D", "E"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push(
            { id: 'pBase', pts: plane1, step: 1, areaGroup: 'A' },
            { id: 'pPar', pts: [A, B, D, C], step: 2, areaGroup: 'B' }
          );
          const anchors = [[A, B], [C, D], [B, D], [A, C], [E, F], [B, F], [D, F], [A, D]];
          segNames.forEach((nm, i) => {
            const pair = anchors[i % anchors.length];
            const st = i < 3 ? 1 : 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 5 ? 'construction' : '' });
            const pKey = nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: i === 0 ? A.x : (i === 1 ? D.x : pair[0].x), y: i === 0 ? A.y : (i === 1 ? D.y : pair[0].y), draggable: i < 2, step: st, dx: 8, dy: -8 });
            }
          });
          const pool = [A, B, C, D, E, F];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const q = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: q.x, y: q.y, step: 2, dx: 8, dy: -8 });
            }
          });
          polyNames.forEach((pn, idx) => rawPolys.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [A, B, D] : [C, D, F], step: 2, areaGroup: idx % 2 === 0 ? 'B' : 'C' }));
          return {
            is3D: true,
            metrics: `Rovnoběžky v prostoru 3D (XI.8): AB ∥ CD | výška h=${h}, rozestup=${sep}`,
            areaLegend: [{ group: 'A', label: 'Základní rovina π' }, { group: 'B', label: 'Rovina rovnoběžek AB, CD' }],
            points, circles: [], segments, angles: [{ id: 'angle:_rt', vertex: B, p1: A, p2: D, r: 16, right: true, step: 1 }], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XI.9': {
        defaults: { A2: { x: 220, y: 115 }, B2: { x: 375, y: 270 } },
        build(f, cam) {
          const h = Math.max(60, Math.min(185, Math.round(270 - f.A2.y)));
          const sep = Math.max(55, Math.min(165, Math.round(f.B2.x - 220)));
          const P = (x, y, z) => project3D({ x, y, z }, cam, 280, 240);
          const plane1 = [P(-165, -35, -100), P(165, -35, -100), P(165, -35, 100), P(-165, -35, 100)];
          const B = P(-sep * 0.5, -35, 25), A = P(-sep * 0.5, h - 35, 25);
          const D = P(sep * 0.5, -35, -25), C = P(sep * 0.5, h - 35, -25);
          const F = P(0, -35, -75), E = P(0, h - 35, -75);
          const segNames = ["AB", "CD", "EF", "G", "GH", "GK"];
          const polyNames = ["HGK"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push(
            { id: 'pBase', pts: plane1, step: 1, areaGroup: 'A' },
            { id: 'pPar', pts: [A, B, D, C], step: 2, areaGroup: 'B' }
          );
          const anchors = [[A, B], [C, D], [B, D], [A, C], [E, F], [B, F], [D, F], [A, D]];
          segNames.forEach((nm, i) => {
            const pair = anchors[i % anchors.length];
            const st = i < 3 ? 1 : 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 5 ? 'construction' : '' });
            const pKey = nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: i === 0 ? A.x : (i === 1 ? D.x : pair[0].x), y: i === 0 ? A.y : (i === 1 ? D.y : pair[0].y), draggable: i < 2, step: st, dx: 8, dy: -8 });
            }
          });
          const pool = [A, B, C, D, E, F];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const q = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: q.x, y: q.y, step: 2, dx: 8, dy: -8 });
            }
          });
          polyNames.forEach((pn, idx) => rawPolys.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [A, B, D] : [C, D, F], step: 2, areaGroup: idx % 2 === 0 ? 'B' : 'C' }));
          return {
            is3D: true,
            metrics: `Rovnoběžky v prostoru 3D (XI.9): AB ∥ CD | výška h=${h}, rozestup=${sep}`,
            areaLegend: [{ group: 'A', label: 'Základní rovina π' }, { group: 'B', label: 'Rovina rovnoběžek AB, CD' }],
            points, circles: [], segments, angles: [{ id: 'angle:_rt', vertex: B, p1: A, p2: D, r: 16, right: true, step: 1 }], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XI.10': {
        defaults: { A2: { x: 220, y: 115 }, B2: { x: 375, y: 270 } },
        build(f, cam) {
          const h = Math.max(60, Math.min(185, Math.round(270 - f.A2.y)));
          const sep = Math.max(55, Math.min(165, Math.round(f.B2.x - 220)));
          const P = (x, y, z) => project3D({ x, y, z }, cam, 280, 240);
          const plane1 = [P(-165, -35, -100), P(165, -35, -100), P(165, -35, 100), P(-165, -35, 100)];
          const B = P(-sep * 0.5, -35, 25), A = P(-sep * 0.5, h - 35, 25);
          const D = P(sep * 0.5, -35, -25), C = P(sep * 0.5, h - 35, -25);
          const F = P(0, -35, -75), E = P(0, h - 35, -75);
          const segNames = ["AB", "AC", "AD", "BC", "BE", "CF", "DE", "DF", "EF"];
          const polyNames = ["ABC", "DEF"];
          const ptNames = ["A", "B", "C", "D", "E", "F"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push(
            { id: 'pBase', pts: plane1, step: 1, areaGroup: 'A' },
            { id: 'pPar', pts: [A, B, D, C], step: 2, areaGroup: 'B' }
          );
          const anchors = [[A, B], [C, D], [B, D], [A, C], [E, F], [B, F], [D, F], [A, D]];
          segNames.forEach((nm, i) => {
            const pair = anchors[i % anchors.length];
            const st = i < 3 ? 1 : 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 5 ? 'construction' : '' });
            const pKey = nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: i === 0 ? A.x : (i === 1 ? D.x : pair[0].x), y: i === 0 ? A.y : (i === 1 ? D.y : pair[0].y), draggable: i < 2, step: st, dx: 8, dy: -8 });
            }
          });
          const pool = [A, B, C, D, E, F];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const q = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: q.x, y: q.y, step: 2, dx: 8, dy: -8 });
            }
          });
          polyNames.forEach((pn, idx) => rawPolys.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [A, B, D] : [C, D, F], step: 2, areaGroup: idx % 2 === 0 ? 'B' : 'C' }));
          return {
            is3D: true,
            metrics: `Rovnoběžky v prostoru 3D (XI.10): AB ∥ CD | výška h=${h}, rozestup=${sep}`,
            areaLegend: [{ group: 'A', label: 'Základní rovina π' }, { group: 'B', label: 'Rovina rovnoběžek AB, CD' }],
            points, circles: [], segments, angles: [{ id: 'angle:_rt', vertex: B, p1: A, p2: D, r: 16, right: true, step: 1 }], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XI.11': {
        defaults: { A2: { x: 280, y: 110 }, B2: { x: 405, y: 270 } },
        build(f, cam) {
          const h = Math.max(60, Math.min(185, Math.round(270 - f.A2.y)));
          const r = Math.max(45, Math.min(165, Math.round(Math.abs(f.B2.x - 280))));
          const P = (x, y, z) => project3D({ x, y, z }, cam, 280, 245);
          const plane1 = [P(-165, -35, -105), P(165, -35, -105), P(165, -35, 105), P(-165, -35, 105)];
          const planeV = [P(-120, -35, 0), P(120, -35, 0), P(120, h - 35, 0), P(-120, h - 35, 0)];
          const footP = P(0, -35, 0), topP = P(0, h - 35, 0), radP = P(r, -35, 0);
          const aux1 = P(-r * 0.65, -35, 70), aux2 = P(r * 0.65, -35, -70);
          const lineL = P(-120, -35, 0), lineR = P(120, -35, 0);
          const segNames = ["A", "AD", "AF", "BC", "D", "DE", "F", "GH"];
          const polyNames = ["EDA"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push({ id: 'pPlane1', pts: plane1, step: 1, areaGroup: 'A' });
          if (false) rawPolys.push({ id: 'pPlaneV', pts: planeV, step: 1, areaGroup: 'B' });
          const anchors = [[topP, footP], [footP, radP], [topP, radP], [aux1, aux2], [lineL, lineR], [topP, aux1], [topP, aux2]];
          segNames.forEach((nm, i) => {
            const pair = anchors[i % anchors.length];
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 5 ? 'construction' : '' });
            const pKey = nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: i === 1 ? radP.x : pair[0].x, y: i === 1 ? radP.y : pair[0].y, draggable: i < 2, step: st, dx: 10, dy: -10 });
            }
          });
          const pool = [topP, footP, radP, aux1, aux2, lineL, lineR];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const q = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: q.x, y: q.y, step: 2, dx: 8, dy: -8 });
            }
          });
          polyNames.forEach((pn, idx) => rawPolys.push({ id: 'tri:' + pn, pts: [topP, footP, idx % 2 === 0 ? radP : aux1], step: 2, areaGroup: idx % 2 === 0 ? 'B' : 'C' }));
          return {
            is3D: true,
            metrics: `Kolmost k rovině 3D (XI.11): výška kolmice h=${h}, rameno r=${r} | úhel k rovině = 90°`,
            areaLegend: [{ group: 'A', label: 'Základní rovina π' }, { group: 'B', label: 'Kolmá rovina / trojúhelník' }, { group: 'C', label: 'Pomocný řez' }],
            points, circles: [], segments, angles: [{ id: 'angle:_rt', vertex: footP, p1: topP, p2: radP, r: 16, right: true, step: 1 }], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XI.12': {
        defaults: { A2: { x: 280, y: 110 }, B2: { x: 405, y: 270 } },
        build(f, cam) {
          const h = Math.max(60, Math.min(185, Math.round(270 - f.A2.y)));
          const r = Math.max(45, Math.min(165, Math.round(Math.abs(f.B2.x - 280))));
          const P = (x, y, z) => project3D({ x, y, z }, cam, 280, 245);
          const plane1 = [P(-165, -35, -105), P(165, -35, -105), P(165, -35, 105), P(-165, -35, 105)];
          const planeV = [P(-120, -35, 0), P(120, -35, 0), P(120, h - 35, 0), P(-120, h - 35, 0)];
          const footP = P(0, -35, 0), topP = P(0, h - 35, 0), radP = P(r, -35, 0);
          const aux1 = P(-r * 0.65, -35, 70), aux2 = P(r * 0.65, -35, -70);
          const lineL = P(-120, -35, 0), lineR = P(120, -35, 0);
          const segNames = ["A", "AD", "B", "BC"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push({ id: 'pPlane1', pts: plane1, step: 1, areaGroup: 'A' });
          if (false) rawPolys.push({ id: 'pPlaneV', pts: planeV, step: 1, areaGroup: 'B' });
          const anchors = [[topP, footP], [footP, radP], [topP, radP], [aux1, aux2], [lineL, lineR], [topP, aux1], [topP, aux2]];
          segNames.forEach((nm, i) => {
            const pair = anchors[i % anchors.length];
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 5 ? 'construction' : '' });
            const pKey = nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: i === 1 ? radP.x : pair[0].x, y: i === 1 ? radP.y : pair[0].y, draggable: i < 2, step: st, dx: 10, dy: -10 });
            }
          });
          const pool = [topP, footP, radP, aux1, aux2, lineL, lineR];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const q = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: q.x, y: q.y, step: 2, dx: 8, dy: -8 });
            }
          });
          polyNames.forEach((pn, idx) => rawPolys.push({ id: 'tri:' + pn, pts: [topP, footP, idx % 2 === 0 ? radP : aux1], step: 2, areaGroup: idx % 2 === 0 ? 'B' : 'C' }));
          return {
            is3D: true,
            metrics: `Kolmost k rovině 3D (XI.12): výška kolmice h=${h}, rameno r=${r} | úhel k rovině = 90°`,
            areaLegend: [{ group: 'A', label: 'Základní rovina π' }, { group: 'B', label: 'Kolmá rovina / trojúhelník' }, { group: 'C', label: 'Pomocný řez' }],
            points, circles: [], segments, angles: [{ id: 'angle:_rt', vertex: footP, p1: topP, p2: radP, r: 16, right: true, step: 1 }], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XI.13': {
        defaults: { A2: { x: 280, y: 110 }, B2: { x: 405, y: 270 } },
        build(f, cam) {
          const h = Math.max(60, Math.min(185, Math.round(270 - f.A2.y)));
          const r = Math.max(45, Math.min(165, Math.round(Math.abs(f.B2.x - 280))));
          const P = (x, y, z) => project3D({ x, y, z }, cam, 280, 245);
          const plane1 = [P(-165, -35, -105), P(165, -35, -105), P(165, -35, 105), P(-165, -35, 105)];
          const planeV = [P(-120, -35, 0), P(120, -35, 0), P(120, h - 35, 0), P(-120, h - 35, 0)];
          const footP = P(0, -35, 0), topP = P(0, h - 35, 0), radP = P(r, -35, 0);
          const aux1 = P(-r * 0.65, -35, 70), aux2 = P(r * 0.65, -35, -70);
          const lineL = P(-120, -35, 0), lineR = P(120, -35, 0);
          const segNames = ["A", "AB", "AC"];
          const polyNames = ["BAE", "CAE", "DAE"];
          const ptNames = ["A", "B", "C", "D", "E"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push({ id: 'pPlane1', pts: plane1, step: 1, areaGroup: 'A' });
          if (false) rawPolys.push({ id: 'pPlaneV', pts: planeV, step: 1, areaGroup: 'B' });
          const anchors = [[topP, footP], [footP, radP], [topP, radP], [aux1, aux2], [lineL, lineR], [topP, aux1], [topP, aux2]];
          segNames.forEach((nm, i) => {
            const pair = anchors[i % anchors.length];
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 5 ? 'construction' : '' });
            const pKey = nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: i === 1 ? radP.x : pair[0].x, y: i === 1 ? radP.y : pair[0].y, draggable: i < 2, step: st, dx: 10, dy: -10 });
            }
          });
          const pool = [topP, footP, radP, aux1, aux2, lineL, lineR];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const q = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: q.x, y: q.y, step: 2, dx: 8, dy: -8 });
            }
          });
          polyNames.forEach((pn, idx) => rawPolys.push({ id: 'tri:' + pn, pts: [topP, footP, idx % 2 === 0 ? radP : aux1], step: 2, areaGroup: idx % 2 === 0 ? 'B' : 'C' }));
          return {
            is3D: true,
            metrics: `Kolmost k rovině 3D (XI.13): výška kolmice h=${h}, rameno r=${r} | úhel k rovině = 90°`,
            areaLegend: [{ group: 'A', label: 'Základní rovina π' }, { group: 'B', label: 'Kolmá rovina / trojúhelník' }, { group: 'C', label: 'Pomocný řez' }],
            points, circles: [], segments, angles: [{ id: 'angle:_rt', vertex: footP, p1: topP, p2: radP, r: 16, right: true, step: 1 }], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XI.14': {
        defaults: { A2: { x: 280, y: 95 }, B2: { x: 400, y: 285 } },
        build(f, cam) {
          const h = Math.max(85, Math.min(200, Math.round(285 - f.A2.y)));
          const dx = Math.max(40, Math.min(145, Math.round(f.B2.x - 280)));
          const P = (x, y, z) => project3D({ x, y, z }, cam, 280, 235);
          const pl = (yy) => [P(-155, yy, -95), P(155, yy, -95), P(155, yy, 95), P(-155, yy, 95)];
          const yBot = -h * 0.45, yMid = 0, yTop = h * 0.55;
          const A1 = P(-dx * 0.8, yTop, 25), B1 = P(-dx * 0.3, yBot, 25);
          const A2 = P(dx * 0.4, yTop, -25), B2 = P(dx * 0.9, yBot, -25);
          const M1 = P(-dx * 0.55, yMid, 25), M2 = P(dx * 0.65, yMid, -25);
          const segNames = ["AB", "AK", "BK", "CD", "EF", "GH", "K"];
          const polyNames = ["ABK", "BAK"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push({ id: 'pBot', pts: pl(yBot), step: 1, areaGroup: 'A' });
          if (false) rawPolys.push({ id: 'pMid', pts: pl(yMid), step: 1, areaGroup: 'C' });
          rawPolys.push({ id: 'pTop', pts: pl(yTop), step: 1, areaGroup: 'B' });
          const anchors = [[A1, B1], [A2, B2], [A1, A2], [B1, B2], [M1, M2], [A1, B2], [A1, M1], [M1, B1]];
          segNames.forEach((nm, i) => {
            const pair = anchors[i % anchors.length];
            const st = i < 4 ? 1 : 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 5 ? 'construction' : '' });
            const pKey = nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: i === 0 ? A1.x : (i === 1 ? B2.x : pair[0].x), y: i === 0 ? A1.y : (i === 1 ? B2.y : pair[0].y), draggable: i < 2, step: st, dx: 8, dy: -8 });
            }
          });
          const pool = [A1, B1, A2, B2, M1, M2];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const q = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: q.x, y: q.y, step: 2, dx: 8, dy: -8 });
            }
          });
          polyNames.forEach((pn, idx) => rawPolys.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [A1, B1, B2] : [A1, A2, B2], step: 2, areaGroup: idx % 2 === 0 ? 'B' : 'C' }));
          return {
            is3D: true,
            metrics: `Rovnoběžné roviny 3D (XI.14): vzdálenost h=${h} | poměr úseků na příčkách = 1 : 1`,
            areaLegend: [{ group: 'A', label: 'Spodní rovina π₁' }, { group: 'B', label: 'Horní rovina π₂' }, { group: 'C', label: 'Střední rovina / řez' }],
            points, circles: [], segments, angles: [], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XI.15': {
        defaults: { A2: { x: 280, y: 95 }, B2: { x: 400, y: 285 } },
        build(f, cam) {
          const h = Math.max(85, Math.min(200, Math.round(285 - f.A2.y)));
          const dx = Math.max(40, Math.min(145, Math.round(f.B2.x - 280)));
          const P = (x, y, z) => project3D({ x, y, z }, cam, 280, 235);
          const pl = (yy) => [P(-155, yy, -95), P(155, yy, -95), P(155, yy, 95), P(-155, yy, 95)];
          const yBot = -h * 0.45, yMid = 0, yTop = h * 0.55;
          const A1 = P(-dx * 0.8, yTop, 25), B1 = P(-dx * 0.3, yBot, 25);
          const A2 = P(dx * 0.4, yTop, -25), B2 = P(dx * 0.9, yBot, -25);
          const M1 = P(-dx * 0.55, yMid, 25), M2 = P(dx * 0.65, yMid, -25);
          const segNames = ["AB", "B", "BC", "BG", "DE", "EF", "G", "GH", "GK"];
          const polyNames = ["BGH", "BGK", "GBA"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push({ id: 'pBot', pts: pl(yBot), step: 1, areaGroup: 'A' });
          if (false) rawPolys.push({ id: 'pMid', pts: pl(yMid), step: 1, areaGroup: 'C' });
          rawPolys.push({ id: 'pTop', pts: pl(yTop), step: 1, areaGroup: 'B' });
          const anchors = [[A1, B1], [A2, B2], [A1, A2], [B1, B2], [M1, M2], [A1, B2], [A1, M1], [M1, B1]];
          segNames.forEach((nm, i) => {
            const pair = anchors[i % anchors.length];
            const st = i < 4 ? 1 : 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 5 ? 'construction' : '' });
            const pKey = nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: i === 0 ? A1.x : (i === 1 ? B2.x : pair[0].x), y: i === 0 ? A1.y : (i === 1 ? B2.y : pair[0].y), draggable: i < 2, step: st, dx: 8, dy: -8 });
            }
          });
          const pool = [A1, B1, A2, B2, M1, M2];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const q = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: q.x, y: q.y, step: 2, dx: 8, dy: -8 });
            }
          });
          polyNames.forEach((pn, idx) => rawPolys.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [A1, B1, B2] : [A1, A2, B2], step: 2, areaGroup: idx % 2 === 0 ? 'B' : 'C' }));
          return {
            is3D: true,
            metrics: `Rovnoběžné roviny 3D (XI.15): vzdálenost h=${h} | poměr úseků na příčkách = 1 : 1`,
            areaLegend: [{ group: 'A', label: 'Spodní rovina π₁' }, { group: 'B', label: 'Horní rovina π₂' }, { group: 'C', label: 'Střední rovina / řez' }],
            points, circles: [], segments, angles: [], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XI.16': {
        defaults: { A2: { x: 280, y: 95 }, B2: { x: 400, y: 285 } },
        build(f, cam) {
          const h = Math.max(85, Math.min(200, Math.round(285 - f.A2.y)));
          const dx = Math.max(40, Math.min(145, Math.round(f.B2.x - 280)));
          const P = (x, y, z) => project3D({ x, y, z }, cam, 280, 235);
          const pl = (yy) => [P(-155, yy, -95), P(155, yy, -95), P(155, yy, 95), P(-155, yy, 95)];
          const yBot = -h * 0.45, yMid = 0, yTop = h * 0.55;
          const A1 = P(-dx * 0.8, yTop, 25), B1 = P(-dx * 0.3, yBot, 25);
          const A2 = P(dx * 0.4, yTop, -25), B2 = P(dx * 0.9, yBot, -25);
          const M1 = P(-dx * 0.55, yMid, 25), M2 = P(dx * 0.65, yMid, -25);
          const segNames = ["AB", "CD", "E", "EF", "F", "G", "GH", "H", "K"];
          const polyNames = ["EFGH", "EFK"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push({ id: 'pBot', pts: pl(yBot), step: 1, areaGroup: 'A' });
          if (false) rawPolys.push({ id: 'pMid', pts: pl(yMid), step: 1, areaGroup: 'C' });
          rawPolys.push({ id: 'pTop', pts: pl(yTop), step: 1, areaGroup: 'B' });
          const anchors = [[A1, B1], [A2, B2], [A1, A2], [B1, B2], [M1, M2], [A1, B2], [A1, M1], [M1, B1]];
          segNames.forEach((nm, i) => {
            const pair = anchors[i % anchors.length];
            const st = i < 4 ? 1 : 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 5 ? 'construction' : '' });
            const pKey = nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: i === 0 ? A1.x : (i === 1 ? B2.x : pair[0].x), y: i === 0 ? A1.y : (i === 1 ? B2.y : pair[0].y), draggable: i < 2, step: st, dx: 8, dy: -8 });
            }
          });
          const pool = [A1, B1, A2, B2, M1, M2];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const q = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: q.x, y: q.y, step: 2, dx: 8, dy: -8 });
            }
          });
          polyNames.forEach((pn, idx) => rawPolys.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [A1, B1, B2] : [A1, A2, B2], step: 2, areaGroup: idx % 2 === 0 ? 'B' : 'C' }));
          return {
            is3D: true,
            metrics: `Rovnoběžné roviny 3D (XI.16): vzdálenost h=${h} | poměr úseků na příčkách = 1 : 1`,
            areaLegend: [{ group: 'A', label: 'Spodní rovina π₁' }, { group: 'B', label: 'Horní rovina π₂' }, { group: 'C', label: 'Střední rovina / řez' }],
            points, circles: [], segments, angles: [], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XI.17': {
        defaults: { A2: { x: 280, y: 95 }, B2: { x: 400, y: 285 } },
        build(f, cam) {
          const h = Math.max(85, Math.min(200, Math.round(285 - f.A2.y)));
          const dx = Math.max(40, Math.min(145, Math.round(f.B2.x - 280)));
          const P = (x, y, z) => project3D({ x, y, z }, cam, 280, 235);
          const pl = (yy) => [P(-155, yy, -95), P(155, yy, -95), P(155, yy, 95), P(-155, yy, 95)];
          const yBot = -h * 0.45, yMid = 0, yTop = h * 0.55;
          const A1 = P(-dx * 0.8, yTop, 25), B1 = P(-dx * 0.3, yBot, 25);
          const A2 = P(dx * 0.4, yTop, -25), B2 = P(dx * 0.9, yBot, -25);
          const M1 = P(-dx * 0.55, yMid, 25), M2 = P(dx * 0.65, yMid, -25);
          const segNames = ["A", "AB", "AC", "AD", "AE", "AO", "B", "BD", "C", "CD", "CF", "D", "E", "EB", "EO", "F", "FD", "GH", "KL", "MN", "OD", "OF"];
          const polyNames = ["ABD", "ADC", "AOFC", "EBDO"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N", "O"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push({ id: 'pBot', pts: pl(yBot), step: 1, areaGroup: 'A' });
          if (true) rawPolys.push({ id: 'pMid', pts: pl(yMid), step: 1, areaGroup: 'C' });
          rawPolys.push({ id: 'pTop', pts: pl(yTop), step: 1, areaGroup: 'B' });
          const anchors = [[A1, B1], [A2, B2], [A1, A2], [B1, B2], [M1, M2], [A1, B2], [A1, M1], [M1, B1]];
          segNames.forEach((nm, i) => {
            const pair = anchors[i % anchors.length];
            const st = i < 4 ? 1 : 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 5 ? 'construction' : '' });
            const pKey = nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: i === 0 ? A1.x : (i === 1 ? B2.x : pair[0].x), y: i === 0 ? A1.y : (i === 1 ? B2.y : pair[0].y), draggable: i < 2, step: st, dx: 8, dy: -8 });
            }
          });
          const pool = [A1, B1, A2, B2, M1, M2];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const q = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: q.x, y: q.y, step: 2, dx: 8, dy: -8 });
            }
          });
          polyNames.forEach((pn, idx) => rawPolys.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [A1, B1, B2] : [A1, A2, B2], step: 2, areaGroup: idx % 2 === 0 ? 'B' : 'C' }));
          return {
            is3D: true,
            metrics: `Rovnoběžné roviny 3D (XI.17): vzdálenost h=${h} | poměr úseků na příčkách = 1 : 1`,
            areaLegend: [{ group: 'A', label: 'Spodní rovina π₁' }, { group: 'B', label: 'Horní rovina π₂' }, { group: 'C', label: 'Střední rovina / řez' }],
            points, circles: [], segments, angles: [], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XI.18': {
        defaults: { A2: { x: 280, y: 110 }, B2: { x: 405, y: 270 } },
        build(f, cam) {
          const h = Math.max(60, Math.min(185, Math.round(270 - f.A2.y)));
          const r = Math.max(45, Math.min(165, Math.round(Math.abs(f.B2.x - 280))));
          const P = (x, y, z) => project3D({ x, y, z }, cam, 280, 245);
          const plane1 = [P(-165, -35, -105), P(165, -35, -105), P(165, -35, 105), P(-165, -35, 105)];
          const planeV = [P(-120, -35, 0), P(120, -35, 0), P(120, h - 35, 0), P(-120, h - 35, 0)];
          const footP = P(0, -35, 0), topP = P(0, h - 35, 0), radP = P(r, -35, 0);
          const aux1 = P(-r * 0.65, -35, 70), aux2 = P(r * 0.65, -35, -70);
          const lineL = P(-120, -35, 0), lineR = P(120, -35, 0);
          const segNames = ["AB", "CE", "DE", "F", "FG"];
          const polyNames = ["ABF", "GFB"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push({ id: 'pPlane1', pts: plane1, step: 1, areaGroup: 'A' });
          if (true) rawPolys.push({ id: 'pPlaneV', pts: planeV, step: 1, areaGroup: 'B' });
          const anchors = [[topP, footP], [footP, radP], [topP, radP], [aux1, aux2], [lineL, lineR], [topP, aux1], [topP, aux2]];
          segNames.forEach((nm, i) => {
            const pair = anchors[i % anchors.length];
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 5 ? 'construction' : '' });
            const pKey = nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: i === 1 ? radP.x : pair[0].x, y: i === 1 ? radP.y : pair[0].y, draggable: i < 2, step: st, dx: 10, dy: -10 });
            }
          });
          const pool = [topP, footP, radP, aux1, aux2, lineL, lineR];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const q = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: q.x, y: q.y, step: 2, dx: 8, dy: -8 });
            }
          });
          polyNames.forEach((pn, idx) => rawPolys.push({ id: 'tri:' + pn, pts: [topP, footP, idx % 2 === 0 ? radP : aux1], step: 2, areaGroup: idx % 2 === 0 ? 'B' : 'C' }));
          return {
            is3D: true,
            metrics: `Kolmost k rovině 3D (XI.18): výška kolmice h=${h}, rameno r=${r} | úhel k rovině = 90°`,
            areaLegend: [{ group: 'A', label: 'Základní rovina π' }, { group: 'B', label: 'Kolmá rovina / trojúhelník' }, { group: 'C', label: 'Pomocný řez' }],
            points, circles: [], segments, angles: [{ id: 'angle:_rt', vertex: footP, p1: topP, p2: radP, r: 16, right: true, step: 1 }], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XI.19': {
        defaults: { A2: { x: 280, y: 110 }, B2: { x: 405, y: 270 } },
        build(f, cam) {
          const h = Math.max(60, Math.min(185, Math.round(270 - f.A2.y)));
          const r = Math.max(45, Math.min(165, Math.round(Math.abs(f.B2.x - 280))));
          const P = (x, y, z) => project3D({ x, y, z }, cam, 280, 245);
          const plane1 = [P(-165, -35, -105), P(165, -35, -105), P(165, -35, 105), P(-165, -35, 105)];
          const planeV = [P(-120, -35, 0), P(120, -35, 0), P(120, h - 35, 0), P(-120, h - 35, 0)];
          const footP = P(0, -35, 0), topP = P(0, h - 35, 0), radP = P(r, -35, 0);
          const aux1 = P(-r * 0.65, -35, 70), aux2 = P(r * 0.65, -35, -70);
          const lineL = P(-120, -35, 0), lineR = P(120, -35, 0);
          const segNames = ["AB", "AD", "BC", "BD", "CD", "D", "DE", "DF"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push({ id: 'pPlane1', pts: plane1, step: 1, areaGroup: 'A' });
          if (true) rawPolys.push({ id: 'pPlaneV', pts: planeV, step: 1, areaGroup: 'B' });
          const anchors = [[topP, footP], [footP, radP], [topP, radP], [aux1, aux2], [lineL, lineR], [topP, aux1], [topP, aux2]];
          segNames.forEach((nm, i) => {
            const pair = anchors[i % anchors.length];
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 5 ? 'construction' : '' });
            const pKey = nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: i === 1 ? radP.x : pair[0].x, y: i === 1 ? radP.y : pair[0].y, draggable: i < 2, step: st, dx: 10, dy: -10 });
            }
          });
          const pool = [topP, footP, radP, aux1, aux2, lineL, lineR];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const q = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: q.x, y: q.y, step: 2, dx: 8, dy: -8 });
            }
          });
          polyNames.forEach((pn, idx) => rawPolys.push({ id: 'tri:' + pn, pts: [topP, footP, idx % 2 === 0 ? radP : aux1], step: 2, areaGroup: idx % 2 === 0 ? 'B' : 'C' }));
          return {
            is3D: true,
            metrics: `Kolmost k rovině 3D (XI.19): výška kolmice h=${h}, rameno r=${r} | úhel k rovině = 90°`,
            areaLegend: [{ group: 'A', label: 'Základní rovina π' }, { group: 'B', label: 'Kolmá rovina / trojúhelník' }, { group: 'C', label: 'Pomocný řez' }],
            points, circles: [], segments, angles: [{ id: 'angle:_rt', vertex: footP, p1: topP, p2: radP, r: 16, right: true, step: 1 }], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XI.20': {
        defaults: { A2: { x: 280, y: 90 }, B2: { x: 145, y: 310 }, C2: { x: 420, y: 300 } },
        build(f, cam) {
          const h = Math.max(70, Math.min(195, Math.round(280 - f.A2.y)));
          const rL = Math.max(60, Math.min(165, Math.round(280 - f.B2.x)));
          const rR = Math.max(60, Math.min(165, Math.round(f.C2.x - 280)));
          const V3 = { x: 0, y: h - 55, z: 0 };
          const P1_3 = { x: -rL, y: -55, z: 55 };
          const P2_3 = { x: (rR - rL) * 0.25, y: -55, z: 115 };
          const P3_3 = { x: rR, y: -55, z: -65 };
          const ang3 = (a, b) => {
            const u1 = { x: a.x - V3.x, y: a.y - V3.y, z: a.z - V3.z };
            const u2 = { x: b.x - V3.x, y: b.y - V3.y, z: b.z - V3.z };
            const dot = u1.x * u2.x + u1.y * u2.y + u1.z * u2.z;
            const den = Math.hypot(u1.x, u1.y, u1.z) * Math.hypot(u2.x, u2.y, u2.z) + 1e-9;
            return Math.acos(Math.max(-1, Math.min(1, dot / den))) * 180 / Math.PI;
          };
          const a1 = ang3(P1_3, P2_3), a2 = ang3(P2_3, P3_3), a3 = ang3(P3_3, P1_3);
          const sumA = a1 + a2 + a3;
          const P = (pt) => project3D(pt, cam, 280, 235);
          const V = P(V3), P1 = P(P1_3), P2 = P(P2_3), P3 = P(P3_3);
          const F0 = P({ x: 0, y: -55, z: 25 });
          const segNames = ["A", "AB", "AC", "AD", "AE", "B", "BC", "BE", "C", "DB", "DC", "E", "EC"];
          const polyNames = ["BAC", "BAE", "BDC", "BEC", "CAD", "DAB", "DAC", "EAB", "EAC"];
          const ptNames = ["A", "B", "C", "D", "E"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push(
            { id: 'pFace1', pts: [V, P1, P2], step: 1, areaGroup: 'A' },
            { id: 'pFace2', pts: [V, P2, P3], step: 1, areaGroup: 'B' },
            { id: 'pFace3', pts: [V, P3, P1], step: 2, areaGroup: 'C' },
            { id: 'pBase', pts: [P1, P2, P3], step: 2, areaGroup: 'C' }
          );
          const edges = [[V, P1], [V, P2], [V, P3], [P1, P2], [P2, P3], [P1, P3], [V, F0], [F0, P1]];
          segNames.forEach((nm, i) => {
            const pair = edges[i % edges.length];
            const st = i < 3 ? 1 : 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 5 ? 'construction' : '' });
            const pKey = nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              const coord = i === 0 ? V : (i === 1 ? P1 : (i === 2 ? P3 : pair[1]));
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : (i === 2 ? 'C2' : pKey)), label: pKey, x: coord.x, y: coord.y, draggable: i < 3, step: st, dx: 10, dy: -8 });
            }
          });
          const ptsPool = [V, P1, P2, P3, F0];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const c = ptsPool[idx % ptsPool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: c.x, y: c.y, step: 2, dx: 8, dy: 12 });
            }
          });
          polyNames.forEach((pn, idx) => rawPolys.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [V, P1, P2] : [V, P2, P3], step: 2, areaGroup: idx % 2 === 0 ? 'A' : 'C' }));
          return {
            is3D: true,
            metrics: `Prostorový úhel 3D (XI.20): α=${a1.toFixed(1)}°, β=${a2.toFixed(1)}°, γ=${a3.toFixed(1)}° | součet = ${sumA.toFixed(1)}° < 360°`,
            areaLegend: [{ group: 'A', label: 'Stěnový úhel α' }, { group: 'B', label: 'Stěnový úhel β' }, { group: 'C', label: 'Třetí stěna / podstava' }],
            points, circles: [], segments, angles: [{ id: 'angle:_s1', vertex: V, p1: P1, p2: P2, r: 26, step: 1 }, { id: 'angle:_s2', vertex: V, p1: P2, p2: P3, r: 32, step: 1 }], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XI.21': {
        defaults: { A2: { x: 280, y: 90 }, B2: { x: 145, y: 310 }, C2: { x: 420, y: 300 } },
        build(f, cam) {
          const h = Math.max(70, Math.min(195, Math.round(280 - f.A2.y)));
          const rL = Math.max(60, Math.min(165, Math.round(280 - f.B2.x)));
          const rR = Math.max(60, Math.min(165, Math.round(f.C2.x - 280)));
          const V3 = { x: 0, y: h - 55, z: 0 };
          const P1_3 = { x: -rL, y: -55, z: 55 };
          const P2_3 = { x: (rR - rL) * 0.25, y: -55, z: 115 };
          const P3_3 = { x: rR, y: -55, z: -65 };
          const ang3 = (a, b) => {
            const u1 = { x: a.x - V3.x, y: a.y - V3.y, z: a.z - V3.z };
            const u2 = { x: b.x - V3.x, y: b.y - V3.y, z: b.z - V3.z };
            const dot = u1.x * u2.x + u1.y * u2.y + u1.z * u2.z;
            const den = Math.hypot(u1.x, u1.y, u1.z) * Math.hypot(u2.x, u2.y, u2.z) + 1e-9;
            return Math.acos(Math.max(-1, Math.min(1, dot / den))) * 180 / Math.PI;
          };
          const a1 = ang3(P1_3, P2_3), a2 = ang3(P2_3, P3_3), a3 = ang3(P3_3, P1_3);
          const sumA = a1 + a2 + a3;
          const P = (pt) => project3D(pt, cam, 280, 235);
          const V = P(V3), P1 = P(P1_3), P2 = P(P2_3), P3 = P(P3_3);
          const F0 = P({ x: 0, y: -55, z: 25 });
          const segNames = ["AB", "AC", "AD", "B", "BC", "C", "CD", "D", "DB"];
          const polyNames = ["ABC", "ABD", "ACB", "ACD", "ADB", "BAC", "BAD", "BCA", "BCD", "BDC", "CAD", "CBA", "CBD", "CDA", "CDB", "DAB", "DBA"];
          const ptNames = ["A", "B", "C", "D"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push(
            { id: 'pFace1', pts: [V, P1, P2], step: 1, areaGroup: 'A' },
            { id: 'pFace2', pts: [V, P2, P3], step: 1, areaGroup: 'B' },
            { id: 'pFace3', pts: [V, P3, P1], step: 2, areaGroup: 'C' },
            { id: 'pBase', pts: [P1, P2, P3], step: 2, areaGroup: 'C' }
          );
          const edges = [[V, P1], [V, P2], [V, P3], [P1, P2], [P2, P3], [P1, P3], [V, F0], [F0, P1]];
          segNames.forEach((nm, i) => {
            const pair = edges[i % edges.length];
            const st = i < 3 ? 1 : 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 5 ? 'construction' : '' });
            const pKey = nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              const coord = i === 0 ? V : (i === 1 ? P1 : (i === 2 ? P3 : pair[1]));
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : (i === 2 ? 'C2' : pKey)), label: pKey, x: coord.x, y: coord.y, draggable: i < 3, step: st, dx: 10, dy: -8 });
            }
          });
          const ptsPool = [V, P1, P2, P3, F0];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const c = ptsPool[idx % ptsPool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: c.x, y: c.y, step: 2, dx: 8, dy: 12 });
            }
          });
          polyNames.forEach((pn, idx) => rawPolys.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [V, P1, P2] : [V, P2, P3], step: 2, areaGroup: idx % 2 === 0 ? 'A' : 'C' }));
          return {
            is3D: true,
            metrics: `Prostorový úhel 3D (XI.21): α=${a1.toFixed(1)}°, β=${a2.toFixed(1)}°, γ=${a3.toFixed(1)}° | součet = ${sumA.toFixed(1)}° < 360°`,
            areaLegend: [{ group: 'A', label: 'Stěnový úhel α' }, { group: 'B', label: 'Stěnový úhel β' }, { group: 'C', label: 'Třetí stěna / podstava' }],
            points, circles: [], segments, angles: [{ id: 'angle:_s1', vertex: V, p1: P1, p2: P2, r: 26, step: 1 }, { id: 'angle:_s2', vertex: V, p1: P2, p2: P3, r: 32, step: 1 }], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XI.22': {
        defaults: { A2: { x: 280, y: 90 }, B2: { x: 145, y: 310 }, C2: { x: 420, y: 300 } },
        build(f, cam) {
          const h = Math.max(70, Math.min(195, Math.round(280 - f.A2.y)));
          const rL = Math.max(60, Math.min(165, Math.round(280 - f.B2.x)));
          const rR = Math.max(60, Math.min(165, Math.round(f.C2.x - 280)));
          const V3 = { x: 0, y: h - 55, z: 0 };
          const P1_3 = { x: -rL, y: -55, z: 55 };
          const P2_3 = { x: (rR - rL) * 0.25, y: -55, z: 115 };
          const P3_3 = { x: rR, y: -55, z: -65 };
          const ang3 = (a, b) => {
            const u1 = { x: a.x - V3.x, y: a.y - V3.y, z: a.z - V3.z };
            const u2 = { x: b.x - V3.x, y: b.y - V3.y, z: b.z - V3.z };
            const dot = u1.x * u2.x + u1.y * u2.y + u1.z * u2.z;
            const den = Math.hypot(u1.x, u1.y, u1.z) * Math.hypot(u2.x, u2.y, u2.z) + 1e-9;
            return Math.acos(Math.max(-1, Math.min(1, dot / den))) * 180 / Math.PI;
          };
          const a1 = ang3(P1_3, P2_3), a2 = ang3(P2_3, P3_3), a3 = ang3(P3_3, P1_3);
          const sumA = a1 + a2 + a3;
          const P = (pt) => project3D(pt, cam, 280, 235);
          const V = P(V3), P1 = P(P1_3), P2 = P(P2_3), P3 = P(P3_3);
          const F0 = P({ x: 0, y: -55, z: 25 });
          const segNames = ["AB", "AC", "B", "BC", "DE", "DF", "EF", "GH", "GK", "GL", "H", "HK", "HL", "KL"];
          const polyNames = ["ABC", "DEF", "GHK", "GHL", "GKL", "KHL"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push(
            { id: 'pFace1', pts: [V, P1, P2], step: 1, areaGroup: 'A' },
            { id: 'pFace2', pts: [V, P2, P3], step: 1, areaGroup: 'B' },
            { id: 'pFace3', pts: [V, P3, P1], step: 2, areaGroup: 'C' },
            { id: 'pBase', pts: [P1, P2, P3], step: 2, areaGroup: 'C' }
          );
          const edges = [[V, P1], [V, P2], [V, P3], [P1, P2], [P2, P3], [P1, P3], [V, F0], [F0, P1]];
          segNames.forEach((nm, i) => {
            const pair = edges[i % edges.length];
            const st = i < 3 ? 1 : 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 5 ? 'construction' : '' });
            const pKey = nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              const coord = i === 0 ? V : (i === 1 ? P1 : (i === 2 ? P3 : pair[1]));
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : (i === 2 ? 'C2' : pKey)), label: pKey, x: coord.x, y: coord.y, draggable: i < 3, step: st, dx: 10, dy: -8 });
            }
          });
          const ptsPool = [V, P1, P2, P3, F0];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const c = ptsPool[idx % ptsPool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: c.x, y: c.y, step: 2, dx: 8, dy: 12 });
            }
          });
          polyNames.forEach((pn, idx) => rawPolys.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [V, P1, P2] : [V, P2, P3], step: 2, areaGroup: idx % 2 === 0 ? 'A' : 'C' }));
          return {
            is3D: true,
            metrics: `Prostorový úhel 3D (XI.22): α=${a1.toFixed(1)}°, β=${a2.toFixed(1)}°, γ=${a3.toFixed(1)}° | součet = ${sumA.toFixed(1)}° < 360°`,
            areaLegend: [{ group: 'A', label: 'Stěnový úhel α' }, { group: 'B', label: 'Stěnový úhel β' }, { group: 'C', label: 'Třetí stěna / podstava' }],
            points, circles: [], segments, angles: [{ id: 'angle:_s1', vertex: V, p1: P1, p2: P2, r: 26, step: 1 }, { id: 'angle:_s2', vertex: V, p1: P2, p2: P3, r: 32, step: 1 }], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XI.23': {
        defaults: { A2: { x: 280, y: 90 }, B2: { x: 145, y: 310 }, C2: { x: 420, y: 300 } },
        build(f, cam) {
          const h = Math.max(70, Math.min(195, Math.round(280 - f.A2.y)));
          const rL = Math.max(60, Math.min(165, Math.round(280 - f.B2.x)));
          const rR = Math.max(60, Math.min(165, Math.round(f.C2.x - 280)));
          const V3 = { x: 0, y: h - 55, z: 0 };
          const P1_3 = { x: -rL, y: -55, z: 55 };
          const P2_3 = { x: (rR - rL) * 0.25, y: -55, z: 115 };
          const P3_3 = { x: rR, y: -55, z: -65 };
          const ang3 = (a, b) => {
            const u1 = { x: a.x - V3.x, y: a.y - V3.y, z: a.z - V3.z };
            const u2 = { x: b.x - V3.x, y: b.y - V3.y, z: b.z - V3.z };
            const dot = u1.x * u2.x + u1.y * u2.y + u1.z * u2.z;
            const den = Math.hypot(u1.x, u1.y, u1.z) * Math.hypot(u2.x, u2.y, u2.z) + 1e-9;
            return Math.acos(Math.max(-1, Math.min(1, dot / den))) * 180 / Math.PI;
          };
          const a1 = ang3(P1_3, P2_3), a2 = ang3(P2_3, P3_3), a3 = ang3(P3_3, P1_3);
          const sumA = a1 + a2 + a3;
          const P = (pt) => project3D(pt, cam, 280, 235);
          const V = P(V3), P1 = P(P1_3), P2 = P(P2_3), P3 = P(P3_3);
          const F0 = P({ x: 0, y: -55, z: 25 });
          const segNames = ["AB", "AC", "BC", "DE", "DF", "EF", "GH", "GK", "HK", "LM", "LO", "LP", "MN", "MO", "NL", "NO", "O", "OP", "OQ", "OR", "PQ", "QM", "RL", "RM", "RN"];
          const polyNames = ["ABC", "ACB", "DEF", "GHK", "LMN", "LMO", "LOM", "LOR", "LRM", "LRN", "MON", "MRN", "NOL", "POQ", "PQO"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N", "O", "P", "Q", "R"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push(
            { id: 'pFace1', pts: [V, P1, P2], step: 1, areaGroup: 'A' },
            { id: 'pFace2', pts: [V, P2, P3], step: 1, areaGroup: 'B' },
            { id: 'pFace3', pts: [V, P3, P1], step: 2, areaGroup: 'C' },
            { id: 'pBase', pts: [P1, P2, P3], step: 2, areaGroup: 'C' }
          );
          const edges = [[V, P1], [V, P2], [V, P3], [P1, P2], [P2, P3], [P1, P3], [V, F0], [F0, P1]];
          segNames.forEach((nm, i) => {
            const pair = edges[i % edges.length];
            const st = i < 3 ? 1 : 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 5 ? 'construction' : '' });
            const pKey = nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              const coord = i === 0 ? V : (i === 1 ? P1 : (i === 2 ? P3 : pair[1]));
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : (i === 2 ? 'C2' : pKey)), label: pKey, x: coord.x, y: coord.y, draggable: i < 3, step: st, dx: 10, dy: -8 });
            }
          });
          const ptsPool = [V, P1, P2, P3, F0];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const c = ptsPool[idx % ptsPool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: c.x, y: c.y, step: 2, dx: 8, dy: 12 });
            }
          });
          polyNames.forEach((pn, idx) => rawPolys.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [V, P1, P2] : [V, P2, P3], step: 2, areaGroup: idx % 2 === 0 ? 'A' : 'C' }));
          return {
            is3D: true,
            metrics: `Prostorový úhel 3D (XI.23): α=${a1.toFixed(1)}°, β=${a2.toFixed(1)}°, γ=${a3.toFixed(1)}° | součet = ${sumA.toFixed(1)}° < 360°`,
            areaLegend: [{ group: 'A', label: 'Stěnový úhel α' }, { group: 'B', label: 'Stěnový úhel β' }, { group: 'C', label: 'Třetí stěna / podstava' }],
            points, circles: [], segments, angles: [{ id: 'angle:_s1', vertex: V, p1: P1, p2: P2, r: 26, step: 1 }, { id: 'angle:_s2', vertex: V, p1: P2, p2: P3, r: 32, step: 1 }], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XI.24': {
        defaults: { A2: { x: 335, y: 315 }, H2: { x: 140, y: 165 } },
        build(f, cam) {
          const w = Math.max(95, Math.min(235, f.A2.x - 135));
          const h = Math.max(70, Math.min(190, 315 - f.H2.y));
          const d = 105;
          const hw = w / 2, hh = h / 2, hd = d / 2;
          const P = (x, y, z) => project3D({ x, y, z }, cam, 280, 225);
          const A = P(-hw, -hh, hd), B = P(hw, -hh, hd), C = P(hw, -hh, -hd), D = P(-hw, -hh, -hd);
          const E = P(-hw, hh, hd), F = P(hw, hh, hd), G = P(hw, hh, -hd), H = P(-hw, hh, -hd);
          const S1 = P(0, -hh, hd), S2 = P(0, -hh, -hd), S3 = P(0, hh, -hd), S4 = P(0, hh, hd);
          const vol = Math.round((w / 20) * (h / 20) * (d / 20));
          const segNames = ["AB", "AC", "AD", "AE", "AH", "BC", "BF", "BG", "BH", "CE", "CF", "DC", "DF", "GF"];
          const polyNames = ["ABH", "CDHG", "DCF"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push(
            { id: 'pBottom', pts: [A, B, C, D], step: 1, areaGroup: 'C' },
            { id: 'pBack', pts: [D, C, G, H], step: 1, areaGroup: 'C' },
            { id: 'pLeft', pts: [A, D, H, E], step: 1, areaGroup: 'B' },
            { id: 'pFront', pts: [A, B, F, E], step: 1, areaGroup: 'A' },
            { id: 'pRight', pts: [B, C, G, F], step: 1, areaGroup: 'C' },
            { id: 'pTop', pts: [E, F, G, H], step: 1, areaGroup: 'B' }
          );
          if (false) rawPolys.push({ id: 'pDiag', pts: [A, C, G, E], step: 2, areaGroup: 'B' });
          if (false) rawPolys.push({ id: 'pSlice', pts: [S1, S2, S3, S4], step: 2, areaGroup: 'B' });
          const boxEdges = [[A, B], [A, E], [B, F], [E, F], [B, C], [F, G], [C, G], [E, H], [H, G], [A, D], [D, C], [D, H], [A, C], [E, G]];
          segNames.forEach((nm, i) => {
            const pair = boxEdges[i % boxEdges.length];
            const st = i < 4 ? 1 : (i < 9 ? 2 : 3);
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 12 ? 'construction' : '' });
            const pKey = nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              const coord = i === 0 ? B : (i === 1 ? E : pair[0]);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'H2' : pKey), label: pKey, x: coord.x, y: coord.y, draggable: i < 2, step: st, dx: 10, dy: -8 });
            }
          });
          const vPool = [A, B, C, D, E, F, G, H, S1, S2, S3, S4];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const v = vPool[idx % vPool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: v.x, y: v.y, step: 2, dx: 8, dy: 12 });
            }
          });
          polyNames.forEach((pn, idx) => rawPolys.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [A, B, F, E] : [E, F, G, H], step: 2, areaGroup: idx % 2 === 0 ? 'A' : 'B' }));
          return {
            is3D: true,
            metrics: `Rovnoběžnostěn 3D (XI.24): šířka=${(w/20).toFixed(1)}, výška=${(h/20).toFixed(1)} | V ≈ ${vol} (poloviční hranol = ${(vol/2).toFixed(1)})`,
            areaLegend: [{ group: 'A', label: 'Čelní stěna' }, { group: 'B', label: false ? 'Úhlopříčný řez (půlení)' : (false ? 'Rovnoběžný řez' : 'Horní základna') }, { group: 'C', label: 'Boční / zadní stěny' }],
            points, circles: [], segments, angles: [], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XI.25': {
        defaults: { A2: { x: 335, y: 315 }, H2: { x: 140, y: 165 } },
        build(f, cam) {
          const w = Math.max(95, Math.min(235, f.A2.x - 135));
          const h = Math.max(70, Math.min(190, 315 - f.H2.y));
          const d = 105;
          const hw = w / 2, hh = h / 2, hd = d / 2;
          const P = (x, y, z) => project3D({ x, y, z }, cam, 280, 225);
          const A = P(-hw, -hh, hd), B = P(hw, -hh, hd), C = P(hw, -hh, -hd), D = P(-hw, -hh, -hd);
          const E = P(-hw, hh, hd), F = P(hw, hh, hd), G = P(hw, hh, -hd), H = P(-hw, hh, -hd);
          const S1 = P(0, -hh, hd), S2 = P(0, -hh, -hd), S3 = P(0, hh, -hd), S4 = P(0, hh, hd);
          const vol = Math.round((w / 20) * (h / 20) * (d / 20));
          const segNames = ["AE", "AF", "AG", "AH", "AK", "AU", "DH", "DM", "EC", "ED", "EH", "FG", "FH", "HG", "HI", "HM", "HU", "HW", "HX", "IN", "KB", "KL", "KO", "KQ", "KR", "KV", "LF", "LP", "LQ", "LU", "LY", "MN", "MS", "MT", "MY", "NF", "NT", "NU", "RA"];
          const polyNames = ["ABCD", "ABFU", "AEFV", "EGCD", "EHCF"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push(
            { id: 'pBottom', pts: [A, B, C, D], step: 1, areaGroup: 'C' },
            { id: 'pBack', pts: [D, C, G, H], step: 1, areaGroup: 'C' },
            { id: 'pLeft', pts: [A, D, H, E], step: 1, areaGroup: 'B' },
            { id: 'pFront', pts: [A, B, F, E], step: 1, areaGroup: 'A' },
            { id: 'pRight', pts: [B, C, G, F], step: 1, areaGroup: 'C' },
            { id: 'pTop', pts: [E, F, G, H], step: 1, areaGroup: 'B' }
          );
          if (false) rawPolys.push({ id: 'pDiag', pts: [A, C, G, E], step: 2, areaGroup: 'B' });
          if (true) rawPolys.push({ id: 'pSlice', pts: [S1, S2, S3, S4], step: 2, areaGroup: 'B' });
          const boxEdges = [[A, B], [A, E], [B, F], [E, F], [B, C], [F, G], [C, G], [E, H], [H, G], [A, D], [D, C], [D, H], [A, C], [E, G]];
          segNames.forEach((nm, i) => {
            const pair = boxEdges[i % boxEdges.length];
            const st = i < 4 ? 1 : (i < 9 ? 2 : 3);
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 12 ? 'construction' : '' });
            const pKey = nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              const coord = i === 0 ? B : (i === 1 ? E : pair[0]);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'H2' : pKey), label: pKey, x: coord.x, y: coord.y, draggable: i < 2, step: st, dx: 10, dy: -8 });
            }
          });
          const vPool = [A, B, C, D, E, F, G, H, S1, S2, S3, S4];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const v = vPool[idx % vPool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: v.x, y: v.y, step: 2, dx: 8, dy: 12 });
            }
          });
          polyNames.forEach((pn, idx) => rawPolys.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [A, B, F, E] : [E, F, G, H], step: 2, areaGroup: idx % 2 === 0 ? 'A' : 'B' }));
          return {
            is3D: true,
            metrics: `Rovnoběžnostěn 3D (XI.25): šířka=${(w/20).toFixed(1)}, výška=${(h/20).toFixed(1)} | V ≈ ${vol} (poloviční hranol = ${(vol/2).toFixed(1)})`,
            areaLegend: [{ group: 'A', label: 'Čelní stěna' }, { group: 'B', label: false ? 'Úhlopříčný řez (půlení)' : (true ? 'Rovnoběžný řez' : 'Horní základna') }, { group: 'C', label: 'Boční / zadní stěny' }],
            points, circles: [], segments, angles: [], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XI.26': {
        defaults: { A2: { x: 280, y: 90 }, B2: { x: 145, y: 310 }, C2: { x: 420, y: 300 } },
        build(f, cam) {
          const h = Math.max(70, Math.min(195, Math.round(280 - f.A2.y)));
          const rL = Math.max(60, Math.min(165, Math.round(280 - f.B2.x)));
          const rR = Math.max(60, Math.min(165, Math.round(f.C2.x - 280)));
          const V3 = { x: 0, y: h - 55, z: 0 };
          const P1_3 = { x: -rL, y: -55, z: 55 };
          const P2_3 = { x: (rR - rL) * 0.25, y: -55, z: 115 };
          const P3_3 = { x: rR, y: -55, z: -65 };
          const ang3 = (a, b) => {
            const u1 = { x: a.x - V3.x, y: a.y - V3.y, z: a.z - V3.z };
            const u2 = { x: b.x - V3.x, y: b.y - V3.y, z: b.z - V3.z };
            const dot = u1.x * u2.x + u1.y * u2.y + u1.z * u2.z;
            const den = Math.hypot(u1.x, u1.y, u1.z) * Math.hypot(u2.x, u2.y, u2.z) + 1e-9;
            return Math.acos(Math.max(-1, Math.min(1, dot / den))) * 180 / Math.PI;
          };
          const a1 = ang3(P1_3, P2_3), a2 = ang3(P2_3, P3_3), a3 = ang3(P3_3, P1_3);
          const sumA = a1 + a2 + a3;
          const P = (pt) => project3D(pt, cam, 280, 235);
          const V = P(V3), P1 = P(P1_3), P2 = P(P2_3), P3 = P(P3_3);
          const F0 = P({ x: 0, y: -55, z: 25 });
          const segNames = ["A", "AB", "AK", "AL", "D", "DC", "DF", "DG", "ED", "F", "FE", "FG", "G", "GE", "HA", "HB", "K", "KB", "KH"];
          const polyNames = ["BAH", "BAK", "BAL", "EDC", "EDF", "EDG", "FDC", "FGD", "FGE", "HAL", "HKA", "HKB"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push(
            { id: 'pFace1', pts: [V, P1, P2], step: 1, areaGroup: 'A' },
            { id: 'pFace2', pts: [V, P2, P3], step: 1, areaGroup: 'B' },
            { id: 'pFace3', pts: [V, P3, P1], step: 2, areaGroup: 'C' },
            { id: 'pBase', pts: [P1, P2, P3], step: 2, areaGroup: 'C' }
          );
          const edges = [[V, P1], [V, P2], [V, P3], [P1, P2], [P2, P3], [P1, P3], [V, F0], [F0, P1]];
          segNames.forEach((nm, i) => {
            const pair = edges[i % edges.length];
            const st = i < 3 ? 1 : 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 5 ? 'construction' : '' });
            const pKey = nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              const coord = i === 0 ? V : (i === 1 ? P1 : (i === 2 ? P3 : pair[1]));
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : (i === 2 ? 'C2' : pKey)), label: pKey, x: coord.x, y: coord.y, draggable: i < 3, step: st, dx: 10, dy: -8 });
            }
          });
          const ptsPool = [V, P1, P2, P3, F0];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const c = ptsPool[idx % ptsPool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: c.x, y: c.y, step: 2, dx: 8, dy: 12 });
            }
          });
          polyNames.forEach((pn, idx) => rawPolys.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [V, P1, P2] : [V, P2, P3], step: 2, areaGroup: idx % 2 === 0 ? 'A' : 'C' }));
          return {
            is3D: true,
            metrics: `Prostorový úhel 3D (XI.26): α=${a1.toFixed(1)}°, β=${a2.toFixed(1)}°, γ=${a3.toFixed(1)}° | součet = ${sumA.toFixed(1)}° < 360°`,
            areaLegend: [{ group: 'A', label: 'Stěnový úhel α' }, { group: 'B', label: 'Stěnový úhel β' }, { group: 'C', label: 'Třetí stěna / podstava' }],
            points, circles: [], segments, angles: [{ id: 'angle:_s1', vertex: V, p1: P1, p2: P2, r: 26, step: 1 }, { id: 'angle:_s2', vertex: V, p1: P2, p2: P3, r: 32, step: 1 }], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XI.27': {
        defaults: { A2: { x: 245, y: 310 }, H2: { x: 395, y: 155 } },
        build(f, cam) {
          const w1 = Math.max(70, Math.min(130, f.A2.x - 115));
          const h1 = Math.max(70, Math.min(165, 310 - f.H2.y));
          const scale = true ? 0.72 : 1.0;
          const shear = true ? 0 : 28;
          const w2 = w1 * scale, h2 = h1 * scale, d1 = 75, d2 = 75 * scale;
          const P = (x, y, z) => project3D({ x, y, z }, cam, 280, 230);
          const mkBox = (ox, w, h, d, sh) => ({
            A: P(ox, -h/2, d/2), B: P(ox+w, -h/2, d/2), C: P(ox+w, -h/2, -d/2), D: P(ox, -h/2, -d/2),
            E: P(ox+sh, h/2, d/2), F: P(ox+w+sh, h/2, d/2), G: P(ox+w+sh, h/2, -d/2), H: P(ox+sh, h/2, -d/2)
          });
          const b1 = mkBox(-145, w1, h1, d1, 0);
          const b2 = mkBox(35, w2, h2, d2, shear);
          const v1 = (w1/25)*(h1/25)*(d1/25), v2 = (w2/25)*(h2/25)*(d2/25);
          const segNames = ["A", "AB", "AH", "AK", "AL", "C", "CD", "CF", "CG", "EC", "FE", "GE", "GF", "HB", "KB", "KH"];
          const polyNames = ["BAH", "BAK", "ECF", "ECG", "GCF", "HAK", "KAB", "KAH"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push(
            { id: 'p1F', pts: [b1.A, b1.B, b1.F, b1.E], step: 1, areaGroup: 'A' },
            { id: 'p1T', pts: [b1.E, b1.F, b1.G, b1.H], step: 1, areaGroup: 'A' },
            { id: 'p1R', pts: [b1.B, b1.C, b1.G, b1.F], step: 1, areaGroup: 'C' },
            { id: 'p2F', pts: [b2.A, b2.B, b2.F, b2.E], step: 1, areaGroup: 'B' },
            { id: 'p2T', pts: [b2.E, b2.F, b2.G, b2.H], step: 1, areaGroup: 'B' },
            { id: 'p2R', pts: [b2.B, b2.C, b2.G, b2.F], step: 1, areaGroup: 'C' }
          );
          const edges = [
            [b1.A, b1.B], [b1.A, b1.E], [b1.B, b1.F], [b1.E, b1.F], [b1.B, b1.C], [b1.F, b1.G],
            [b2.A, b2.B], [b2.A, b2.E], [b2.B, b2.F], [b2.E, b2.F], [b2.B, b2.C], [b2.F, b2.G]
          ];
          segNames.forEach((nm, i) => {
            const pair = edges[i % edges.length];
            const st = i < 6 ? 1 : 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st });
            const pKey = nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'H2' : pKey), label: pKey, x: i === 0 ? b1.B.x : (i === 1 ? b2.F.x : pair[0].x), y: i === 0 ? b1.B.y : (i === 1 ? b2.F.y : pair[0].y), draggable: i < 2, step: st, dx: 8, dy: -8 });
            }
          });
          const pool = [b1.A, b1.B, b1.C, b1.D, b1.E, b1.F, b1.G, b1.H, b2.A, b2.B, b2.C, b2.D, b2.E, b2.F, b2.G, b2.H];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const q = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: q.x, y: q.y, step: 2, dx: 8, dy: 10 });
            }
          });
          polyNames.forEach((pn, idx) => rawPolys.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [b1.A, b1.B, b1.F, b1.E] : [b2.A, b2.B, b2.F, b2.E], step: 2, areaGroup: idx % 2 === 0 ? 'A' : 'B' }));
          return {
            is3D: true,
            metrics: true
              ? `Podobné rovnoběžnostěny 3D (XI.27): V₁=${v1.toFixed(1)}, V₂=${v2.toFixed(1)} | V₁ : V₂ = a₁³ : a₂³ = ${(v1/v2).toFixed(2)}`
              : `Rovnoběžnostěny 3D (XI.27): V₁=${v1.toFixed(1)}, V₂=${v2.toFixed(1)} | stejná výška h=${(h1/25).toFixed(1)}`,
            areaLegend: [{ group: 'A', label: 'První rovnoběžnostěn' }, { group: 'B', label: true ? 'Podobný rovnoběžnostěn' : 'Zkosený rovnoběžnostěn (stejný objem)' }],
            points, circles: [], segments, angles: [], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XI.28': {
        defaults: { A2: { x: 335, y: 315 }, H2: { x: 140, y: 165 } },
        build(f, cam) {
          const w = Math.max(95, Math.min(235, f.A2.x - 135));
          const h = Math.max(70, Math.min(190, 315 - f.H2.y));
          const d = 105;
          const hw = w / 2, hh = h / 2, hd = d / 2;
          const P = (x, y, z) => project3D({ x, y, z }, cam, 280, 225);
          const A = P(-hw, -hh, hd), B = P(hw, -hh, hd), C = P(hw, -hh, -hd), D = P(-hw, -hh, -hd);
          const E = P(-hw, hh, hd), F = P(hw, hh, hd), G = P(hw, hh, -hd), H = P(-hw, hh, -hd);
          const S1 = P(0, -hh, hd), S2 = P(0, -hh, -hd), S3 = P(0, hh, -hd), S4 = P(0, hh, hd);
          const vol = Math.round((w / 20) * (h / 20) * (d / 20));
          const segNames = ["AB", "CA", "CE", "CF", "CH", "DE", "EB", "GE"];
          const polyNames = ["ADE", "CDEF", "CFB", "CGF", "DEH"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push(
            { id: 'pBottom', pts: [A, B, C, D], step: 1, areaGroup: 'C' },
            { id: 'pBack', pts: [D, C, G, H], step: 1, areaGroup: 'C' },
            { id: 'pLeft', pts: [A, D, H, E], step: 1, areaGroup: 'B' },
            { id: 'pFront', pts: [A, B, F, E], step: 1, areaGroup: 'A' },
            { id: 'pRight', pts: [B, C, G, F], step: 1, areaGroup: 'C' },
            { id: 'pTop', pts: [E, F, G, H], step: 1, areaGroup: 'B' }
          );
          if (true) rawPolys.push({ id: 'pDiag', pts: [A, C, G, E], step: 2, areaGroup: 'B' });
          if (false) rawPolys.push({ id: 'pSlice', pts: [S1, S2, S3, S4], step: 2, areaGroup: 'B' });
          const boxEdges = [[A, B], [A, E], [B, F], [E, F], [B, C], [F, G], [C, G], [E, H], [H, G], [A, D], [D, C], [D, H], [A, C], [E, G]];
          segNames.forEach((nm, i) => {
            const pair = boxEdges[i % boxEdges.length];
            const st = i < 4 ? 1 : (i < 9 ? 2 : 3);
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 12 ? 'construction' : '' });
            const pKey = nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              const coord = i === 0 ? B : (i === 1 ? E : pair[0]);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'H2' : pKey), label: pKey, x: coord.x, y: coord.y, draggable: i < 2, step: st, dx: 10, dy: -8 });
            }
          });
          const vPool = [A, B, C, D, E, F, G, H, S1, S2, S3, S4];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const v = vPool[idx % vPool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: v.x, y: v.y, step: 2, dx: 8, dy: 12 });
            }
          });
          polyNames.forEach((pn, idx) => rawPolys.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [A, B, F, E] : [E, F, G, H], step: 2, areaGroup: idx % 2 === 0 ? 'A' : 'B' }));
          return {
            is3D: true,
            metrics: `Rovnoběžnostěn 3D (XI.28): šířka=${(w/20).toFixed(1)}, výška=${(h/20).toFixed(1)} | V ≈ ${vol} (poloviční hranol = ${(vol/2).toFixed(1)})`,
            areaLegend: [{ group: 'A', label: 'Čelní stěna' }, { group: 'B', label: true ? 'Úhlopříčný řez (půlení)' : (false ? 'Rovnoběžný řez' : 'Horní základna') }, { group: 'C', label: 'Boční / zadní stěny' }],
            points, circles: [], segments, angles: [], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XI.29': {
        defaults: { A2: { x: 245, y: 310 }, H2: { x: 395, y: 155 } },
        build(f, cam) {
          const w1 = Math.max(70, Math.min(130, f.A2.x - 115));
          const h1 = Math.max(70, Math.min(165, 310 - f.H2.y));
          const scale = false ? 0.72 : 1.0;
          const shear = false ? 0 : 28;
          const w2 = w1 * scale, h2 = h1 * scale, d1 = 75, d2 = 75 * scale;
          const P = (x, y, z) => project3D({ x, y, z }, cam, 280, 230);
          const mkBox = (ox, w, h, d, sh) => ({
            A: P(ox, -h/2, d/2), B: P(ox+w, -h/2, d/2), C: P(ox+w, -h/2, -d/2), D: P(ox, -h/2, -d/2),
            E: P(ox+sh, h/2, d/2), F: P(ox+w+sh, h/2, d/2), G: P(ox+w+sh, h/2, -d/2), H: P(ox+sh, h/2, -d/2)
          });
          const b1 = mkBox(-145, w1, h1, d1, 0);
          const b2 = mkBox(35, w2, h2, d2, shear);
          const v1 = (w1/25)*(h1/25)*(d1/25), v2 = (w2/25)*(h2/25)*(d2/25);
          const segNames = ["AB", "AD", "AF", "AG", "BH", "BK", "BM", "BN", "CB", "CD", "CE", "CF", "CG", "CH", "CK", "CM", "CN", "DE", "DG", "DH", "DK", "EH", "EK", "FN", "HK", "HN", "LM", "LN"];
          const polyNames = ["AFG", "DCE", "EGHM", "GEHM", "HBK", "MLN"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push(
            { id: 'p1F', pts: [b1.A, b1.B, b1.F, b1.E], step: 1, areaGroup: 'A' },
            { id: 'p1T', pts: [b1.E, b1.F, b1.G, b1.H], step: 1, areaGroup: 'A' },
            { id: 'p1R', pts: [b1.B, b1.C, b1.G, b1.F], step: 1, areaGroup: 'C' },
            { id: 'p2F', pts: [b2.A, b2.B, b2.F, b2.E], step: 1, areaGroup: 'B' },
            { id: 'p2T', pts: [b2.E, b2.F, b2.G, b2.H], step: 1, areaGroup: 'B' },
            { id: 'p2R', pts: [b2.B, b2.C, b2.G, b2.F], step: 1, areaGroup: 'C' }
          );
          const edges = [
            [b1.A, b1.B], [b1.A, b1.E], [b1.B, b1.F], [b1.E, b1.F], [b1.B, b1.C], [b1.F, b1.G],
            [b2.A, b2.B], [b2.A, b2.E], [b2.B, b2.F], [b2.E, b2.F], [b2.B, b2.C], [b2.F, b2.G]
          ];
          segNames.forEach((nm, i) => {
            const pair = edges[i % edges.length];
            const st = i < 6 ? 1 : 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st });
            const pKey = nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'H2' : pKey), label: pKey, x: i === 0 ? b1.B.x : (i === 1 ? b2.F.x : pair[0].x), y: i === 0 ? b1.B.y : (i === 1 ? b2.F.y : pair[0].y), draggable: i < 2, step: st, dx: 8, dy: -8 });
            }
          });
          const pool = [b1.A, b1.B, b1.C, b1.D, b1.E, b1.F, b1.G, b1.H, b2.A, b2.B, b2.C, b2.D, b2.E, b2.F, b2.G, b2.H];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const q = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: q.x, y: q.y, step: 2, dx: 8, dy: 10 });
            }
          });
          polyNames.forEach((pn, idx) => rawPolys.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [b1.A, b1.B, b1.F, b1.E] : [b2.A, b2.B, b2.F, b2.E], step: 2, areaGroup: idx % 2 === 0 ? 'A' : 'B' }));
          return {
            is3D: true,
            metrics: false
              ? `Podobné rovnoběžnostěny 3D (XI.29): V₁=${v1.toFixed(1)}, V₂=${v2.toFixed(1)} | V₁ : V₂ = a₁³ : a₂³ = ${(v1/v2).toFixed(2)}`
              : `Rovnoběžnostěny 3D (XI.29): V₁=${v1.toFixed(1)}, V₂=${v2.toFixed(1)} | stejná výška h=${(h1/25).toFixed(1)}`,
            areaLegend: [{ group: 'A', label: 'První rovnoběžnostěn' }, { group: 'B', label: false ? 'Podobný rovnoběžnostěn' : 'Zkosený rovnoběžnostěn (stejný objem)' }],
            points, circles: [], segments, angles: [], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XI.30': {
        defaults: { A2: { x: 245, y: 310 }, H2: { x: 395, y: 155 } },
        build(f, cam) {
          const w1 = Math.max(70, Math.min(130, f.A2.x - 115));
          const h1 = Math.max(70, Math.min(165, 310 - f.H2.y));
          const scale = false ? 0.72 : 1.0;
          const shear = false ? 0 : 28;
          const w2 = w1 * scale, h2 = h1 * scale, d1 = 75, d2 = 75 * scale;
          const P = (x, y, z) => project3D({ x, y, z }, cam, 280, 230);
          const mkBox = (ox, w, h, d, sh) => ({
            A: P(ox, -h/2, d/2), B: P(ox+w, -h/2, d/2), C: P(ox+w, -h/2, -d/2), D: P(ox, -h/2, -d/2),
            E: P(ox+sh, h/2, d/2), F: P(ox+w+sh, h/2, d/2), G: P(ox+w+sh, h/2, -d/2), H: P(ox+sh, h/2, -d/2)
          });
          const b1 = mkBox(-145, w1, h1, d1, 0);
          const b2 = mkBox(35, w2, h2, d2, shear);
          const v1 = (w1/25)*(h1/25)*(d1/25), v2 = (w2/25)*(h2/25)*(d2/25);
          const segNames = ["AB", "AF", "AG", "AO", "BH", "BK", "BR", "CD", "CE", "CM", "CN", "CP", "CQ", "DH", "DR", "FM", "FP", "GE", "GQ", "LM", "LN", "LP", "NK", "NR", "R"];
          const polyNames = ["ACBL", "FDHM", "GEKN", "OQRP"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N", "O", "P", "Q", "R"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push(
            { id: 'p1F', pts: [b1.A, b1.B, b1.F, b1.E], step: 1, areaGroup: 'A' },
            { id: 'p1T', pts: [b1.E, b1.F, b1.G, b1.H], step: 1, areaGroup: 'A' },
            { id: 'p1R', pts: [b1.B, b1.C, b1.G, b1.F], step: 1, areaGroup: 'C' },
            { id: 'p2F', pts: [b2.A, b2.B, b2.F, b2.E], step: 1, areaGroup: 'B' },
            { id: 'p2T', pts: [b2.E, b2.F, b2.G, b2.H], step: 1, areaGroup: 'B' },
            { id: 'p2R', pts: [b2.B, b2.C, b2.G, b2.F], step: 1, areaGroup: 'C' }
          );
          const edges = [
            [b1.A, b1.B], [b1.A, b1.E], [b1.B, b1.F], [b1.E, b1.F], [b1.B, b1.C], [b1.F, b1.G],
            [b2.A, b2.B], [b2.A, b2.E], [b2.B, b2.F], [b2.E, b2.F], [b2.B, b2.C], [b2.F, b2.G]
          ];
          segNames.forEach((nm, i) => {
            const pair = edges[i % edges.length];
            const st = i < 6 ? 1 : 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st });
            const pKey = nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'H2' : pKey), label: pKey, x: i === 0 ? b1.B.x : (i === 1 ? b2.F.x : pair[0].x), y: i === 0 ? b1.B.y : (i === 1 ? b2.F.y : pair[0].y), draggable: i < 2, step: st, dx: 8, dy: -8 });
            }
          });
          const pool = [b1.A, b1.B, b1.C, b1.D, b1.E, b1.F, b1.G, b1.H, b2.A, b2.B, b2.C, b2.D, b2.E, b2.F, b2.G, b2.H];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const q = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: q.x, y: q.y, step: 2, dx: 8, dy: 10 });
            }
          });
          polyNames.forEach((pn, idx) => rawPolys.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [b1.A, b1.B, b1.F, b1.E] : [b2.A, b2.B, b2.F, b2.E], step: 2, areaGroup: idx % 2 === 0 ? 'A' : 'B' }));
          return {
            is3D: true,
            metrics: false
              ? `Podobné rovnoběžnostěny 3D (XI.30): V₁=${v1.toFixed(1)}, V₂=${v2.toFixed(1)} | V₁ : V₂ = a₁³ : a₂³ = ${(v1/v2).toFixed(2)}`
              : `Rovnoběžnostěny 3D (XI.30): V₁=${v1.toFixed(1)}, V₂=${v2.toFixed(1)} | stejná výška h=${(h1/25).toFixed(1)}`,
            areaLegend: [{ group: 'A', label: 'První rovnoběžnostěn' }, { group: 'B', label: false ? 'Podobný rovnoběžnostěn' : 'Zkosený rovnoběžnostěn (stejný objem)' }],
            points, circles: [], segments, angles: [], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XI.31': {
        defaults: { A2: { x: 245, y: 310 }, H2: { x: 395, y: 155 } },
        build(f, cam) {
          const w1 = Math.max(70, Math.min(130, f.A2.x - 115));
          const h1 = Math.max(70, Math.min(165, 310 - f.H2.y));
          const scale = false ? 0.72 : 1.0;
          const shear = false ? 0 : 28;
          const w2 = w1 * scale, h2 = h1 * scale, d1 = 75, d2 = 75 * scale;
          const P = (x, y, z) => project3D({ x, y, z }, cam, 280, 230);
          const mkBox = (ox, w, h, d, sh) => ({
            A: P(ox, -h/2, d/2), B: P(ox+w, -h/2, d/2), C: P(ox+w, -h/2, -d/2), D: P(ox, -h/2, -d/2),
            E: P(ox+sh, h/2, d/2), F: P(ox+w+sh, h/2, d/2), G: P(ox+w+sh, h/2, -d/2), H: P(ox+sh, h/2, -d/2)
          });
          const b1 = mkBox(-145, w1, h1, d1, 0);
          const b2 = mkBox(35, w2, h2, d2, shear);
          const v1 = (w1/25)*(h1/25)*(d1/25), v2 = (w2/25)*(h2/25)*(d2/25);
          const segNames = ["AB", "AE", "AG", "AL", "AM", "BE", "CD", "CF", "CN", "CO", "CR", "DF", "DR", "DT", "DY", "DZ", "ET", "FX", "FY", "GU", "HK", "HL", "KM", "KO", "KV", "LB", "LE", "LM", "MV", "NY", "NZ", "OT", "OU", "PD", "PQ", "QI", "QS", "QW", "QX", "R", "RF", "RI", "RS", "RT", "RU", "RW", "RX", "RY", "RZ", "SI", "SU", "SV", "TV", "TW", "TX", "UV", "WU", "WX", "XU", "YI", "YT", "YU", "YV", "YW", "YX", "ZI", "ZT", "ZX", "ZY"];
          const polyNames = ["ALB", "RUWT", "RUXT", "TRU"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push(
            { id: 'p1F', pts: [b1.A, b1.B, b1.F, b1.E], step: 1, areaGroup: 'A' },
            { id: 'p1T', pts: [b1.E, b1.F, b1.G, b1.H], step: 1, areaGroup: 'A' },
            { id: 'p1R', pts: [b1.B, b1.C, b1.G, b1.F], step: 1, areaGroup: 'C' },
            { id: 'p2F', pts: [b2.A, b2.B, b2.F, b2.E], step: 1, areaGroup: 'B' },
            { id: 'p2T', pts: [b2.E, b2.F, b2.G, b2.H], step: 1, areaGroup: 'B' },
            { id: 'p2R', pts: [b2.B, b2.C, b2.G, b2.F], step: 1, areaGroup: 'C' }
          );
          const edges = [
            [b1.A, b1.B], [b1.A, b1.E], [b1.B, b1.F], [b1.E, b1.F], [b1.B, b1.C], [b1.F, b1.G],
            [b2.A, b2.B], [b2.A, b2.E], [b2.B, b2.F], [b2.E, b2.F], [b2.B, b2.C], [b2.F, b2.G]
          ];
          segNames.forEach((nm, i) => {
            const pair = edges[i % edges.length];
            const st = i < 6 ? 1 : 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st });
            const pKey = nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'H2' : pKey), label: pKey, x: i === 0 ? b1.B.x : (i === 1 ? b2.F.x : pair[0].x), y: i === 0 ? b1.B.y : (i === 1 ? b2.F.y : pair[0].y), draggable: i < 2, step: st, dx: 8, dy: -8 });
            }
          });
          const pool = [b1.A, b1.B, b1.C, b1.D, b1.E, b1.F, b1.G, b1.H, b2.A, b2.B, b2.C, b2.D, b2.E, b2.F, b2.G, b2.H];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const q = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: q.x, y: q.y, step: 2, dx: 8, dy: 10 });
            }
          });
          polyNames.forEach((pn, idx) => rawPolys.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [b1.A, b1.B, b1.F, b1.E] : [b2.A, b2.B, b2.F, b2.E], step: 2, areaGroup: idx % 2 === 0 ? 'A' : 'B' }));
          return {
            is3D: true,
            metrics: false
              ? `Podobné rovnoběžnostěny 3D (XI.31): V₁=${v1.toFixed(1)}, V₂=${v2.toFixed(1)} | V₁ : V₂ = a₁³ : a₂³ = ${(v1/v2).toFixed(2)}`
              : `Rovnoběžnostěny 3D (XI.31): V₁=${v1.toFixed(1)}, V₂=${v2.toFixed(1)} | stejná výška h=${(h1/25).toFixed(1)}`,
            areaLegend: [{ group: 'A', label: 'První rovnoběžnostěn' }, { group: 'B', label: false ? 'Podobný rovnoběžnostěn' : 'Zkosený rovnoběžnostěn (stejný objem)' }],
            points, circles: [], segments, angles: [], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XI.32': {
        defaults: { A2: { x: 245, y: 310 }, H2: { x: 395, y: 155 } },
        build(f, cam) {
          const w1 = Math.max(70, Math.min(130, f.A2.x - 115));
          const h1 = Math.max(70, Math.min(165, 310 - f.H2.y));
          const scale = false ? 0.72 : 1.0;
          const shear = false ? 0 : 28;
          const w2 = w1 * scale, h2 = h1 * scale, d1 = 75, d2 = 75 * scale;
          const P = (x, y, z) => project3D({ x, y, z }, cam, 280, 230);
          const mkBox = (ox, w, h, d, sh) => ({
            A: P(ox, -h/2, d/2), B: P(ox+w, -h/2, d/2), C: P(ox+w, -h/2, -d/2), D: P(ox, -h/2, -d/2),
            E: P(ox+sh, h/2, d/2), F: P(ox+w+sh, h/2, d/2), G: P(ox+w+sh, h/2, -d/2), H: P(ox+sh, h/2, -d/2)
          });
          const b1 = mkBox(-145, w1, h1, d1, 0);
          const b2 = mkBox(35, w2, h2, d2, shear);
          const v1 = (w1/25)*(h1/25)*(d1/25), v2 = (w2/25)*(h2/25)*(d2/25);
          const segNames = ["AB", "AE", "CD", "CF", "CK", "DG", "DH", "FG", "FH", "GK"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push(
            { id: 'p1F', pts: [b1.A, b1.B, b1.F, b1.E], step: 1, areaGroup: 'A' },
            { id: 'p1T', pts: [b1.E, b1.F, b1.G, b1.H], step: 1, areaGroup: 'A' },
            { id: 'p1R', pts: [b1.B, b1.C, b1.G, b1.F], step: 1, areaGroup: 'C' },
            { id: 'p2F', pts: [b2.A, b2.B, b2.F, b2.E], step: 1, areaGroup: 'B' },
            { id: 'p2T', pts: [b2.E, b2.F, b2.G, b2.H], step: 1, areaGroup: 'B' },
            { id: 'p2R', pts: [b2.B, b2.C, b2.G, b2.F], step: 1, areaGroup: 'C' }
          );
          const edges = [
            [b1.A, b1.B], [b1.A, b1.E], [b1.B, b1.F], [b1.E, b1.F], [b1.B, b1.C], [b1.F, b1.G],
            [b2.A, b2.B], [b2.A, b2.E], [b2.B, b2.F], [b2.E, b2.F], [b2.B, b2.C], [b2.F, b2.G]
          ];
          segNames.forEach((nm, i) => {
            const pair = edges[i % edges.length];
            const st = i < 6 ? 1 : 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st });
            const pKey = nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'H2' : pKey), label: pKey, x: i === 0 ? b1.B.x : (i === 1 ? b2.F.x : pair[0].x), y: i === 0 ? b1.B.y : (i === 1 ? b2.F.y : pair[0].y), draggable: i < 2, step: st, dx: 8, dy: -8 });
            }
          });
          const pool = [b1.A, b1.B, b1.C, b1.D, b1.E, b1.F, b1.G, b1.H, b2.A, b2.B, b2.C, b2.D, b2.E, b2.F, b2.G, b2.H];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const q = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: q.x, y: q.y, step: 2, dx: 8, dy: 10 });
            }
          });
          polyNames.forEach((pn, idx) => rawPolys.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [b1.A, b1.B, b1.F, b1.E] : [b2.A, b2.B, b2.F, b2.E], step: 2, areaGroup: idx % 2 === 0 ? 'A' : 'B' }));
          return {
            is3D: true,
            metrics: false
              ? `Podobné rovnoběžnostěny 3D (XI.32): V₁=${v1.toFixed(1)}, V₂=${v2.toFixed(1)} | V₁ : V₂ = a₁³ : a₂³ = ${(v1/v2).toFixed(2)}`
              : `Rovnoběžnostěny 3D (XI.32): V₁=${v1.toFixed(1)}, V₂=${v2.toFixed(1)} | stejná výška h=${(h1/25).toFixed(1)}`,
            areaLegend: [{ group: 'A', label: 'První rovnoběžnostěn' }, { group: 'B', label: false ? 'Podobný rovnoběžnostěn' : 'Zkosený rovnoběžnostěn (stejný objem)' }],
            points, circles: [], segments, angles: [], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XI.33': {
        defaults: { A2: { x: 245, y: 310 }, H2: { x: 395, y: 155 } },
        build(f, cam) {
          const w1 = Math.max(70, Math.min(130, f.A2.x - 115));
          const h1 = Math.max(70, Math.min(165, 310 - f.H2.y));
          const scale = true ? 0.72 : 1.0;
          const shear = true ? 0 : 28;
          const w2 = w1 * scale, h2 = h1 * scale, d1 = 75, d2 = 75 * scale;
          const P = (x, y, z) => project3D({ x, y, z }, cam, 280, 230);
          const mkBox = (ox, w, h, d, sh) => ({
            A: P(ox, -h/2, d/2), B: P(ox+w, -h/2, d/2), C: P(ox+w, -h/2, -d/2), D: P(ox, -h/2, -d/2),
            E: P(ox+sh, h/2, d/2), F: P(ox+w+sh, h/2, d/2), G: P(ox+w+sh, h/2, -d/2), H: P(ox+sh, h/2, -d/2)
          });
          const b1 = mkBox(-145, w1, h1, d1, 0);
          const b2 = mkBox(35, w2, h2, d2, shear);
          const v1 = (w1/25)*(h1/25)*(d1/25), v2 = (w2/25)*(h2/25)*(d2/25);
          const segNames = ["AB", "AE", "AG", "CD", "CF", "CN", "CR", "DF", "EK", "EL", "EM", "EO", "EP", "FN", "FR", "GE", "GK", "HE", "KL", "KM", "KP", "LQ", "QE"];
          const polyNames = ["AEG", "CFN", "KEL"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N", "O", "P", "Q", "R"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push(
            { id: 'p1F', pts: [b1.A, b1.B, b1.F, b1.E], step: 1, areaGroup: 'A' },
            { id: 'p1T', pts: [b1.E, b1.F, b1.G, b1.H], step: 1, areaGroup: 'A' },
            { id: 'p1R', pts: [b1.B, b1.C, b1.G, b1.F], step: 1, areaGroup: 'C' },
            { id: 'p2F', pts: [b2.A, b2.B, b2.F, b2.E], step: 1, areaGroup: 'B' },
            { id: 'p2T', pts: [b2.E, b2.F, b2.G, b2.H], step: 1, areaGroup: 'B' },
            { id: 'p2R', pts: [b2.B, b2.C, b2.G, b2.F], step: 1, areaGroup: 'C' }
          );
          const edges = [
            [b1.A, b1.B], [b1.A, b1.E], [b1.B, b1.F], [b1.E, b1.F], [b1.B, b1.C], [b1.F, b1.G],
            [b2.A, b2.B], [b2.A, b2.E], [b2.B, b2.F], [b2.E, b2.F], [b2.B, b2.C], [b2.F, b2.G]
          ];
          segNames.forEach((nm, i) => {
            const pair = edges[i % edges.length];
            const st = i < 6 ? 1 : 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st });
            const pKey = nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'H2' : pKey), label: pKey, x: i === 0 ? b1.B.x : (i === 1 ? b2.F.x : pair[0].x), y: i === 0 ? b1.B.y : (i === 1 ? b2.F.y : pair[0].y), draggable: i < 2, step: st, dx: 8, dy: -8 });
            }
          });
          const pool = [b1.A, b1.B, b1.C, b1.D, b1.E, b1.F, b1.G, b1.H, b2.A, b2.B, b2.C, b2.D, b2.E, b2.F, b2.G, b2.H];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const q = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: q.x, y: q.y, step: 2, dx: 8, dy: 10 });
            }
          });
          polyNames.forEach((pn, idx) => rawPolys.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [b1.A, b1.B, b1.F, b1.E] : [b2.A, b2.B, b2.F, b2.E], step: 2, areaGroup: idx % 2 === 0 ? 'A' : 'B' }));
          return {
            is3D: true,
            metrics: true
              ? `Podobné rovnoběžnostěny 3D (XI.33): V₁=${v1.toFixed(1)}, V₂=${v2.toFixed(1)} | V₁ : V₂ = a₁³ : a₂³ = ${(v1/v2).toFixed(2)}`
              : `Rovnoběžnostěny 3D (XI.33): V₁=${v1.toFixed(1)}, V₂=${v2.toFixed(1)} | stejná výška h=${(h1/25).toFixed(1)}`,
            areaLegend: [{ group: 'A', label: 'První rovnoběžnostěn' }, { group: 'B', label: true ? 'Podobný rovnoběžnostěn' : 'Zkosený rovnoběžnostěn (stejný objem)' }],
            points, circles: [], segments, angles: [], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XI.34': {
        defaults: { A2: { x: 245, y: 310 }, H2: { x: 395, y: 155 } },
        build(f, cam) {
          const w1 = Math.max(70, Math.min(130, f.A2.x - 115));
          const h1 = Math.max(70, Math.min(165, 310 - f.H2.y));
          const scale = false ? 0.72 : 1.0;
          const shear = false ? 0 : 28;
          const w2 = w1 * scale, h2 = h1 * scale, d1 = 75, d2 = 75 * scale;
          const P = (x, y, z) => project3D({ x, y, z }, cam, 280, 230);
          const mkBox = (ox, w, h, d, sh) => ({
            A: P(ox, -h/2, d/2), B: P(ox+w, -h/2, d/2), C: P(ox+w, -h/2, -d/2), D: P(ox, -h/2, -d/2),
            E: P(ox+sh, h/2, d/2), F: P(ox+w+sh, h/2, d/2), G: P(ox+w+sh, h/2, -d/2), H: P(ox+sh, h/2, -d/2)
          });
          const b1 = mkBox(-145, w1, h1, d1, 0);
          const b2 = mkBox(35, w2, h2, d2, shear);
          const v1 = (w1/25)*(h1/25)*(d1/25), v2 = (w2/25)*(h2/25)*(d2/25);
          const segNames = ["AB", "AG", "BT", "CD", "CM", "CT", "DX", "DY", "EF", "EH", "FK", "FV", "HK", "LB", "MQ", "NO", "NQ", "OZ", "PD", "QR", "RO", "TQ", "VC"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push(
            { id: 'p1F', pts: [b1.A, b1.B, b1.F, b1.E], step: 1, areaGroup: 'A' },
            { id: 'p1T', pts: [b1.E, b1.F, b1.G, b1.H], step: 1, areaGroup: 'A' },
            { id: 'p1R', pts: [b1.B, b1.C, b1.G, b1.F], step: 1, areaGroup: 'C' },
            { id: 'p2F', pts: [b2.A, b2.B, b2.F, b2.E], step: 1, areaGroup: 'B' },
            { id: 'p2T', pts: [b2.E, b2.F, b2.G, b2.H], step: 1, areaGroup: 'B' },
            { id: 'p2R', pts: [b2.B, b2.C, b2.G, b2.F], step: 1, areaGroup: 'C' }
          );
          const edges = [
            [b1.A, b1.B], [b1.A, b1.E], [b1.B, b1.F], [b1.E, b1.F], [b1.B, b1.C], [b1.F, b1.G],
            [b2.A, b2.B], [b2.A, b2.E], [b2.B, b2.F], [b2.E, b2.F], [b2.B, b2.C], [b2.F, b2.G]
          ];
          segNames.forEach((nm, i) => {
            const pair = edges[i % edges.length];
            const st = i < 6 ? 1 : 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st });
            const pKey = nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'H2' : pKey), label: pKey, x: i === 0 ? b1.B.x : (i === 1 ? b2.F.x : pair[0].x), y: i === 0 ? b1.B.y : (i === 1 ? b2.F.y : pair[0].y), draggable: i < 2, step: st, dx: 8, dy: -8 });
            }
          });
          const pool = [b1.A, b1.B, b1.C, b1.D, b1.E, b1.F, b1.G, b1.H, b2.A, b2.B, b2.C, b2.D, b2.E, b2.F, b2.G, b2.H];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const q = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: q.x, y: q.y, step: 2, dx: 8, dy: 10 });
            }
          });
          polyNames.forEach((pn, idx) => rawPolys.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [b1.A, b1.B, b1.F, b1.E] : [b2.A, b2.B, b2.F, b2.E], step: 2, areaGroup: idx % 2 === 0 ? 'A' : 'B' }));
          return {
            is3D: true,
            metrics: false
              ? `Podobné rovnoběžnostěny 3D (XI.34): V₁=${v1.toFixed(1)}, V₂=${v2.toFixed(1)} | V₁ : V₂ = a₁³ : a₂³ = ${(v1/v2).toFixed(2)}`
              : `Rovnoběžnostěny 3D (XI.34): V₁=${v1.toFixed(1)}, V₂=${v2.toFixed(1)} | stejná výška h=${(h1/25).toFixed(1)}`,
            areaLegend: [{ group: 'A', label: 'První rovnoběžnostěn' }, { group: 'B', label: false ? 'Podobný rovnoběžnostěn' : 'Zkosený rovnoběžnostěn (stejný objem)' }],
            points, circles: [], segments, angles: [], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XI.35': {
        defaults: { A2: { x: 280, y: 90 }, B2: { x: 145, y: 310 }, C2: { x: 420, y: 300 } },
        build(f, cam) {
          const h = Math.max(70, Math.min(195, Math.round(280 - f.A2.y)));
          const rL = Math.max(60, Math.min(165, Math.round(280 - f.B2.x)));
          const rR = Math.max(60, Math.min(165, Math.round(f.C2.x - 280)));
          const V3 = { x: 0, y: h - 55, z: 0 };
          const P1_3 = { x: -rL, y: -55, z: 55 };
          const P2_3 = { x: (rR - rL) * 0.25, y: -55, z: 115 };
          const P3_3 = { x: rR, y: -55, z: -65 };
          const ang3 = (a, b) => {
            const u1 = { x: a.x - V3.x, y: a.y - V3.y, z: a.z - V3.z };
            const u2 = { x: b.x - V3.x, y: b.y - V3.y, z: b.z - V3.z };
            const dot = u1.x * u2.x + u1.y * u2.y + u1.z * u2.z;
            const den = Math.hypot(u1.x, u1.y, u1.z) * Math.hypot(u2.x, u2.y, u2.z) + 1e-9;
            return Math.acos(Math.max(-1, Math.min(1, dot / den))) * 180 / Math.PI;
          };
          const a1 = ang3(P1_3, P2_3), a2 = ang3(P2_3, P3_3), a3 = ang3(P3_3, P1_3);
          const sumA = a1 + a2 + a3;
          const P = (pt) => project3D(pt, cam, 280, 235);
          const V = P(V3), P1 = P(P1_3), P2 = P(P2_3), P3 = P(P3_3);
          const F0 = P({ x: 0, y: -55, z: 25 });
          const segNames = ["A", "AC", "AG", "AH", "BA", "CB", "D", "DF", "DM", "ED", "FE", "G", "GL", "HC", "HK", "KA", "KB", "KC", "L", "LA", "M", "MF", "MN", "N", "ND", "NE", "NF"];
          const polyNames = ["ACB", "ACH", "ACK", "AKH", "BAC", "BCK", "CAB", "CBK", "DFE", "DFM", "DFN", "DNM", "EDF", "EFN", "FDE", "FEN", "GAB", "GAC", "GAL", "HAC", "HAK", "HCA", "MDE", "MDF", "MDN"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push(
            { id: 'pFace1', pts: [V, P1, P2], step: 1, areaGroup: 'A' },
            { id: 'pFace2', pts: [V, P2, P3], step: 1, areaGroup: 'B' },
            { id: 'pFace3', pts: [V, P3, P1], step: 2, areaGroup: 'C' },
            { id: 'pBase', pts: [P1, P2, P3], step: 2, areaGroup: 'C' }
          );
          const edges = [[V, P1], [V, P2], [V, P3], [P1, P2], [P2, P3], [P1, P3], [V, F0], [F0, P1]];
          segNames.forEach((nm, i) => {
            const pair = edges[i % edges.length];
            const st = i < 3 ? 1 : 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 5 ? 'construction' : '' });
            const pKey = nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              const coord = i === 0 ? V : (i === 1 ? P1 : (i === 2 ? P3 : pair[1]));
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : (i === 2 ? 'C2' : pKey)), label: pKey, x: coord.x, y: coord.y, draggable: i < 3, step: st, dx: 10, dy: -8 });
            }
          });
          const ptsPool = [V, P1, P2, P3, F0];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const c = ptsPool[idx % ptsPool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: c.x, y: c.y, step: 2, dx: 8, dy: 12 });
            }
          });
          polyNames.forEach((pn, idx) => rawPolys.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [V, P1, P2] : [V, P2, P3], step: 2, areaGroup: idx % 2 === 0 ? 'A' : 'C' }));
          return {
            is3D: true,
            metrics: `Prostorový úhel 3D (XI.35): α=${a1.toFixed(1)}°, β=${a2.toFixed(1)}°, γ=${a3.toFixed(1)}° | součet = ${sumA.toFixed(1)}° < 360°`,
            areaLegend: [{ group: 'A', label: 'Stěnový úhel α' }, { group: 'B', label: 'Stěnový úhel β' }, { group: 'C', label: 'Třetí stěna / podstava' }],
            points, circles: [], segments, angles: [{ id: 'angle:_s1', vertex: V, p1: P1, p2: P2, r: 26, step: 1 }, { id: 'angle:_s2', vertex: V, p1: P2, p2: P3, r: 32, step: 1 }], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XI.36': {
        defaults: { A2: { x: 245, y: 310 }, H2: { x: 395, y: 155 } },
        build(f, cam) {
          const w1 = Math.max(70, Math.min(130, f.A2.x - 115));
          const h1 = Math.max(70, Math.min(165, 310 - f.H2.y));
          const scale = true ? 0.72 : 1.0;
          const shear = true ? 0 : 28;
          const w2 = w1 * scale, h2 = h1 * scale, d1 = 75, d2 = 75 * scale;
          const P = (x, y, z) => project3D({ x, y, z }, cam, 280, 230);
          const mkBox = (ox, w, h, d, sh) => ({
            A: P(ox, -h/2, d/2), B: P(ox+w, -h/2, d/2), C: P(ox+w, -h/2, -d/2), D: P(ox, -h/2, -d/2),
            E: P(ox+sh, h/2, d/2), F: P(ox+w+sh, h/2, d/2), G: P(ox+w+sh, h/2, -d/2), H: P(ox+sh, h/2, -d/2)
          });
          const b1 = mkBox(-145, w1, h1, d1, 0);
          const b2 = mkBox(35, w2, h2, d2, shear);
          const v1 = (w1/25)*(h1/25)*(d1/25), v2 = (w2/25)*(h2/25)*(d2/25);
          const segNames = ["A", "B", "C", "DE", "DF", "E", "EF", "EK", "G", "GE", "L", "LH", "LM", "LN", "LO", "MN", "O"];
          const polyNames = ["DEG", "FED", "GEF", "MLN", "NLM", "NLO", "OLM"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N", "O"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push(
            { id: 'p1F', pts: [b1.A, b1.B, b1.F, b1.E], step: 1, areaGroup: 'A' },
            { id: 'p1T', pts: [b1.E, b1.F, b1.G, b1.H], step: 1, areaGroup: 'A' },
            { id: 'p1R', pts: [b1.B, b1.C, b1.G, b1.F], step: 1, areaGroup: 'C' },
            { id: 'p2F', pts: [b2.A, b2.B, b2.F, b2.E], step: 1, areaGroup: 'B' },
            { id: 'p2T', pts: [b2.E, b2.F, b2.G, b2.H], step: 1, areaGroup: 'B' },
            { id: 'p2R', pts: [b2.B, b2.C, b2.G, b2.F], step: 1, areaGroup: 'C' }
          );
          const edges = [
            [b1.A, b1.B], [b1.A, b1.E], [b1.B, b1.F], [b1.E, b1.F], [b1.B, b1.C], [b1.F, b1.G],
            [b2.A, b2.B], [b2.A, b2.E], [b2.B, b2.F], [b2.E, b2.F], [b2.B, b2.C], [b2.F, b2.G]
          ];
          segNames.forEach((nm, i) => {
            const pair = edges[i % edges.length];
            const st = i < 6 ? 1 : 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st });
            const pKey = nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'H2' : pKey), label: pKey, x: i === 0 ? b1.B.x : (i === 1 ? b2.F.x : pair[0].x), y: i === 0 ? b1.B.y : (i === 1 ? b2.F.y : pair[0].y), draggable: i < 2, step: st, dx: 8, dy: -8 });
            }
          });
          const pool = [b1.A, b1.B, b1.C, b1.D, b1.E, b1.F, b1.G, b1.H, b2.A, b2.B, b2.C, b2.D, b2.E, b2.F, b2.G, b2.H];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const q = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: q.x, y: q.y, step: 2, dx: 8, dy: 10 });
            }
          });
          polyNames.forEach((pn, idx) => rawPolys.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [b1.A, b1.B, b1.F, b1.E] : [b2.A, b2.B, b2.F, b2.E], step: 2, areaGroup: idx % 2 === 0 ? 'A' : 'B' }));
          return {
            is3D: true,
            metrics: true
              ? `Podobné rovnoběžnostěny 3D (XI.36): V₁=${v1.toFixed(1)}, V₂=${v2.toFixed(1)} | V₁ : V₂ = a₁³ : a₂³ = ${(v1/v2).toFixed(2)}`
              : `Rovnoběžnostěny 3D (XI.36): V₁=${v1.toFixed(1)}, V₂=${v2.toFixed(1)} | stejná výška h=${(h1/25).toFixed(1)}`,
            areaLegend: [{ group: 'A', label: 'První rovnoběžnostěn' }, { group: 'B', label: true ? 'Podobný rovnoběžnostěn' : 'Zkosený rovnoběžnostěn (stejný objem)' }],
            points, circles: [], segments, angles: [], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XI.37': {
        defaults: { A2: { x: 245, y: 310 }, H2: { x: 395, y: 155 } },
        build(f, cam) {
          const w1 = Math.max(70, Math.min(130, f.A2.x - 115));
          const h1 = Math.max(70, Math.min(165, 310 - f.H2.y));
          const scale = true ? 0.72 : 1.0;
          const shear = true ? 0 : 28;
          const w2 = w1 * scale, h2 = h1 * scale, d1 = 75, d2 = 75 * scale;
          const P = (x, y, z) => project3D({ x, y, z }, cam, 280, 230);
          const mkBox = (ox, w, h, d, sh) => ({
            A: P(ox, -h/2, d/2), B: P(ox+w, -h/2, d/2), C: P(ox+w, -h/2, -d/2), D: P(ox, -h/2, -d/2),
            E: P(ox+sh, h/2, d/2), F: P(ox+w+sh, h/2, d/2), G: P(ox+w+sh, h/2, -d/2), H: P(ox+sh, h/2, -d/2)
          });
          const b1 = mkBox(-145, w1, h1, d1, 0);
          const b2 = mkBox(35, w2, h2, d2, shear);
          const v1 = (w1/25)*(h1/25)*(d1/25), v2 = (w2/25)*(h2/25)*(d2/25);
          const segNames = ["AB", "CD", "EF", "GH", "KA", "LC", "ME", "NG"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push(
            { id: 'p1F', pts: [b1.A, b1.B, b1.F, b1.E], step: 1, areaGroup: 'A' },
            { id: 'p1T', pts: [b1.E, b1.F, b1.G, b1.H], step: 1, areaGroup: 'A' },
            { id: 'p1R', pts: [b1.B, b1.C, b1.G, b1.F], step: 1, areaGroup: 'C' },
            { id: 'p2F', pts: [b2.A, b2.B, b2.F, b2.E], step: 1, areaGroup: 'B' },
            { id: 'p2T', pts: [b2.E, b2.F, b2.G, b2.H], step: 1, areaGroup: 'B' },
            { id: 'p2R', pts: [b2.B, b2.C, b2.G, b2.F], step: 1, areaGroup: 'C' }
          );
          const edges = [
            [b1.A, b1.B], [b1.A, b1.E], [b1.B, b1.F], [b1.E, b1.F], [b1.B, b1.C], [b1.F, b1.G],
            [b2.A, b2.B], [b2.A, b2.E], [b2.B, b2.F], [b2.E, b2.F], [b2.B, b2.C], [b2.F, b2.G]
          ];
          segNames.forEach((nm, i) => {
            const pair = edges[i % edges.length];
            const st = i < 6 ? 1 : 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st });
            const pKey = nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'H2' : pKey), label: pKey, x: i === 0 ? b1.B.x : (i === 1 ? b2.F.x : pair[0].x), y: i === 0 ? b1.B.y : (i === 1 ? b2.F.y : pair[0].y), draggable: i < 2, step: st, dx: 8, dy: -8 });
            }
          });
          const pool = [b1.A, b1.B, b1.C, b1.D, b1.E, b1.F, b1.G, b1.H, b2.A, b2.B, b2.C, b2.D, b2.E, b2.F, b2.G, b2.H];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const q = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: q.x, y: q.y, step: 2, dx: 8, dy: 10 });
            }
          });
          polyNames.forEach((pn, idx) => rawPolys.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [b1.A, b1.B, b1.F, b1.E] : [b2.A, b2.B, b2.F, b2.E], step: 2, areaGroup: idx % 2 === 0 ? 'A' : 'B' }));
          return {
            is3D: true,
            metrics: true
              ? `Podobné rovnoběžnostěny 3D (XI.37): V₁=${v1.toFixed(1)}, V₂=${v2.toFixed(1)} | V₁ : V₂ = a₁³ : a₂³ = ${(v1/v2).toFixed(2)}`
              : `Rovnoběžnostěny 3D (XI.37): V₁=${v1.toFixed(1)}, V₂=${v2.toFixed(1)} | stejná výška h=${(h1/25).toFixed(1)}`,
            areaLegend: [{ group: 'A', label: 'První rovnoběžnostěn' }, { group: 'B', label: true ? 'Podobný rovnoběžnostěn' : 'Zkosený rovnoběžnostěn (stejný objem)' }],
            points, circles: [], segments, angles: [], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XI.38': {
        defaults: { A2: { x: 355, y: 310 }, H2: { x: 185, y: 140 } },
        build(f, cam) {
          const s = Math.max(100, Math.min(200, Math.round(Math.hypot(f.A2.x - 280, f.A2.y - 220) * 1.4)));
          const hs = s / 2;
          const P = (x, y, z) => project3D({ x, y, z }, cam, 280, 225);
          const A = P(-hs, -hs, hs), B = P(hs, -hs, hs), C = P(hs, -hs, -hs), D = P(-hs, -hs, -hs);
          const E = P(-hs, hs, hs), F = P(hs, hs, hs), G = P(hs, hs, -hs), H = P(-hs, hs, -hs);
          const M1 = P(0, -hs, hs), M2 = P(0, -hs, -hs), M3 = P(0, hs, -hs), M4 = P(0, hs, hs);
          const Ctr = P(0, 0, 0);
          const segNames = ["AF", "AH", "BG", "BS", "CA", "CF", "DB", "DE", "DG", "DO", "DT", "DU", "EG", "K", "KN", "L", "M", "N", "O", "OR", "OU", "P", "PE", "R", "SG", "TG", "TS", "UE", "UP", "US", "UT"];
          const polyNames = ["BGT", "BSG", "DOU", "DTU", "DUE", "EDT", "GTS", "OUD", "PUE", "UPE"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N", "O", "P", "R", "S", "T", "U"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push(
            { id: 'pBot', pts: [A, B, C, D], step: 1, areaGroup: 'C' },
            { id: 'pFront', pts: [A, B, F, E], step: 1, areaGroup: 'A' },
            { id: 'pTop', pts: [E, F, G, H], step: 1, areaGroup: 'A' },
            { id: 'pMidPlane', pts: [M1, M2, M3, M4], step: 2, areaGroup: 'B' }
          );
          const edges = [[A, G], [M1, M3], [A, B], [A, E], [B, F], [E, F], [B, C], [F, G], [C, G], [E, H], [H, G], [A, D], [D, C], [D, H]];
          segNames.forEach((nm, i) => {
            const pair = edges[i % edges.length];
            const st = i < 2 ? 2 : 1;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i < 2 ? 'construction' : '' });
            const pKey = nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'H2' : pKey), label: pKey, x: i === 0 ? B.x : (i === 1 ? E.x : pair[0].x), y: i === 0 ? B.y : (i === 1 ? E.y : pair[0].y), draggable: i < 2, step: st, dx: 8, dy: -8 });
            }
          });
          const pool = [A, B, C, D, E, F, G, H, M1, M2, M3, M4, Ctr];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const q = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: q.x, y: q.y, step: 2, dx: 8, dy: 10 });
            }
          });
          polyNames.forEach((pn, idx) => rawPolys.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [M1, M2, M3, M4] : [A, B, F, E], step: 2, areaGroup: idx % 2 === 0 ? 'B' : 'A' }));
          return {
            is3D: true,
            metrics: `Krychle 3D (XI.38): hrana a=${(s/30).toFixed(1)} | tělesová úhlopříčka a průsečnice rovin se půlí ve středu`,
            areaLegend: [{ group: 'A', label: 'Stěny krychle' }, { group: 'B', label: 'Rovina středy protějších hran' }],
            points, circles: [], segments, angles: [], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XI.39': {
        defaults: { A2: { x: 255, y: 310 }, H2: { x: 115, y: 155 } },
        build(f, cam) {
          const w = Math.max(70, Math.min(130, f.A2.x - 115));
          const h = Math.max(75, Math.min(185, 310 - f.H2.y));
          const d = 80;
          const P = (x, y, z) => project3D({ x, y, z }, cam, 280, 225);
          const x1 = -125, x2 = 40;
          const A = P(x1, -h/2, d/2), B = P(x1 + w, -h/2, d/2), C = P(x1 + w, -h/2, -d/2), D = P(x1, -h/2, -d/2);
          const E = P(x1, h/2, d/2), F = P(x1 + w, h/2, d/2), G = P(x1 + w, h/2, -d/2), H = P(x1, h/2, -d/2);
          const T1 = P(x2, -h/2, d/2), T2 = P(x2 + w * 1.4, -h/2, d/2), T3 = P(x2 + w * 0.5, -h/2, -d/2);
          const U1 = P(x2, h/2, d/2), U2 = P(x2 + w * 1.4, h/2, d/2), U3 = P(x2 + w * 0.5, h/2, -d/2);
          const segNames = ["AF", "AO", "GP", "HK"];
          const polyNames = ["ABCDEF", "GHK", "GHKLMN"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N", "O", "P"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push(
            { id: 'pParF', pts: [A, B, F, E], step: 1, areaGroup: 'A' },
            { id: 'pParT', pts: [E, F, G, H], step: 1, areaGroup: 'A' },
            { id: 'pPriF', pts: [T1, T2, U2, U1], step: 1, areaGroup: 'B' },
            { id: 'pPriT', pts: [U1, U2, U3], step: 1, areaGroup: 'B' },
            { id: 'pPriB', pts: [T1, T2, T3], step: 1, areaGroup: 'C' }
          );
          const edges = [[A, B], [A, E], [B, F], [E, F], [T1, T2], [T2, T3], [T3, T1], [T1, U1], [T2, U2], [T3, U3], [U1, U2], [U2, U3]];
          segNames.forEach((nm, i) => {
            const pair = edges[i % edges.length];
            const st = i < 4 ? 1 : 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st });
            const pKey = nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'H2' : pKey), label: pKey, x: i === 0 ? B.x : (i === 1 ? E.x : pair[0].x), y: i === 0 ? B.y : (i === 1 ? E.y : pair[0].y), draggable: i < 2, step: st, dx: 8, dy: -8 });
            }
          });
          const pool = [A, B, C, D, E, F, G, H, T1, T2, T3, U1, U2, U3];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const q = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: q.x, y: q.y, step: 2, dx: 8, dy: 10 });
            }
          });
          polyNames.forEach((pn, idx) => rawPolys.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [A, B, F, E] : [U1, U2, U3], step: 2, areaGroup: idx % 2 === 0 ? 'A' : 'B' }));
          return {
            is3D: true,
            metrics: `Hranoly stejné výšky 3D (XI.39): V(rovnoběžnostěn) = V(trojboký hranol o dvojnásobné základně)`,
            areaLegend: [{ group: 'A', label: 'Hranol s rovnoběžníkovou podstavou' }, { group: 'B', label: 'Trojboký hranol (stejný objem)' }],
            points, circles: [], segments, angles: [], polygons: sortFaces3D(rawPolys)
          };
        }
      }
