      'XI.1': {
        defaults: { A2: { x: 280, y: 115 }, B2: { x: 405, y: 270 } },
        build(f, cam) {
          const h = Math.max(55, Math.min(185, Math.round(270 - f.A2.y)));
          const r = Math.max(45, Math.min(165, Math.round(Math.abs(f.B2.x - 280))));
          const P = (x, y, z) => project3D({ x, y, z }, cam, 280, 245);
          const plane1 = [P(-165, -35, -105), P(165, -35, -105), P(165, -35, 105), P(-165, -35, 105)];
          const plane2 = [P(-165, h - 35, -105), P(165, h - 35, -105), P(165, h - 35, 105), P(-165, h - 35, 105)];
          const footP = P(0, -35, 0);
          const topP = P(0, h - 35, 0);
          const radP = P(r, -35, 0);
          const aux1 = P(-r * 0.65, -35, 70), aux2 = P(r * 0.65, -35, -70);
          const lineL = P(-125, -35, 0), lineR = P(125, -35, 0);
          const topR = P(85, h - 35, 0), footR = P(85, -35, 0);
          const segNames = ["AB", "B", "BC", "BD"];
          const polyNames = ["ABC", "ABD"];
          const ptNames = ["A", "B", "C", "D"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push({ id: 'pPlane1', pts: plane1, step: 1, areaGroup: 'A' });
          if (false) rawPolys.push({ id: 'pPlane2', pts: plane2, step: 1, areaGroup: 'B' });
          const anchors = [
            [topP, footP], [footP, radP], [topP, radP],
            [aux1, aux2], [lineL, lineR], [topR, footR], [topP, topR]
          ];
          segNames.forEach((nm, i) => {
            const pair = anchors[i] || [
              P(-90 + (i * 47) % 180, -35, -60 + (i * 31) % 120),
              P(-70 + (i * 39) % 150, h * 0.65 - 35, -50 + (i * 29) % 100)
            ];
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 5 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: i === 1 ? radP.x : pair[0].x, y: i === 1 ? radP.y : pair[0].y, draggable: i < 2, step: st, dx: 10, dy: -10 });
            }
          });
          const pool = [topP, footP, radP, aux1, aux2, topR, footR, plane1[0], plane1[2]];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const q = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: q.x, y: q.y, step: 2, dx: 8, dy: -8 });
            }
          });
          polyNames.forEach((pn, idx) => {
            rawPolys.push({ id: 'tri:' + pn, pts: [topP, footP, idx % 2 === 0 ? radP : aux1], step: 2, areaGroup: idx % 2 === 0 ? 'B' : 'C' });
          });
          return {
            is3D: true,
            metrics: `Prostorová geometrie 3D (XI.1): výška kolmice h=${h}, rameno v rovině r=${r} | úhel k rovině = 90°`,
            areaLegend: [{ group: 'A', label: 'Základní rovina π' }, { group: 'B', label: 'Pomocná rovina / trojúhelník' }, { group: 'C', label: 'Kolmý řez' }],
            points, circles: [], segments, angles: [{ id: 'angle:_rt', vertex: footP, p1: topP, p2: radP, r: 16, right: true, step: 1 }], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XI.2': {
        defaults: { A2: { x: 280, y: 115 }, B2: { x: 405, y: 270 } },
        build(f, cam) {
          const h = Math.max(55, Math.min(185, Math.round(270 - f.A2.y)));
          const r = Math.max(45, Math.min(165, Math.round(Math.abs(f.B2.x - 280))));
          const P = (x, y, z) => project3D({ x, y, z }, cam, 280, 245);
          const plane1 = [P(-165, -35, -105), P(165, -35, -105), P(165, -35, 105), P(-165, -35, 105)];
          const plane2 = [P(-165, h - 35, -105), P(165, h - 35, -105), P(165, h - 35, 105), P(-165, h - 35, 105)];
          const footP = P(0, -35, 0);
          const topP = P(0, h - 35, 0);
          const radP = P(r, -35, 0);
          const aux1 = P(-r * 0.65, -35, 70), aux2 = P(r * 0.65, -35, -70);
          const lineL = P(-125, -35, 0), lineR = P(125, -35, 0);
          const topR = P(85, h - 35, 0), footR = P(85, -35, 0);
          const segNames = ["AB", "CB", "CD", "E", "EB", "EC", "F", "FG", "FH", "G", "GK"];
          const polyNames = ["ECB", "FCBG", "FHC", "GBK"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push({ id: 'pPlane1', pts: plane1, step: 1, areaGroup: 'A' });
          if (false) rawPolys.push({ id: 'pPlane2', pts: plane2, step: 1, areaGroup: 'B' });
          const anchors = [
            [topP, footP], [footP, radP], [topP, radP],
            [aux1, aux2], [lineL, lineR], [topR, footR], [topP, topR]
          ];
          segNames.forEach((nm, i) => {
            const pair = anchors[i] || [
              P(-90 + (i * 47) % 180, -35, -60 + (i * 31) % 120),
              P(-70 + (i * 39) % 150, h * 0.65 - 35, -50 + (i * 29) % 100)
            ];
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 5 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: i === 1 ? radP.x : pair[0].x, y: i === 1 ? radP.y : pair[0].y, draggable: i < 2, step: st, dx: 10, dy: -10 });
            }
          });
          const pool = [topP, footP, radP, aux1, aux2, topR, footR, plane1[0], plane1[2]];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const q = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: q.x, y: q.y, step: 2, dx: 8, dy: -8 });
            }
          });
          polyNames.forEach((pn, idx) => {
            rawPolys.push({ id: 'tri:' + pn, pts: [topP, footP, idx % 2 === 0 ? radP : aux1], step: 2, areaGroup: idx % 2 === 0 ? 'B' : 'C' });
          });
          return {
            is3D: true,
            metrics: `Prostorová geometrie 3D (XI.2): výška kolmice h=${h}, rameno v rovině r=${r} | úhel k rovině = 90°`,
            areaLegend: [{ group: 'A', label: 'Základní rovina π' }, { group: 'B', label: 'Pomocná rovina / trojúhelník' }, { group: 'C', label: 'Kolmý řez' }],
            points, circles: [], segments, angles: [{ id: 'angle:_rt', vertex: footP, p1: topP, p2: radP, r: 16, right: true, step: 1 }], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XI.3': {
        defaults: { A2: { x: 280, y: 115 }, B2: { x: 405, y: 270 } },
        build(f, cam) {
          const h = Math.max(55, Math.min(185, Math.round(270 - f.A2.y)));
          const r = Math.max(45, Math.min(165, Math.round(Math.abs(f.B2.x - 280))));
          const P = (x, y, z) => project3D({ x, y, z }, cam, 280, 245);
          const plane1 = [P(-165, -35, -105), P(165, -35, -105), P(165, -35, 105), P(-165, -35, 105)];
          const plane2 = [P(-165, h - 35, -105), P(165, h - 35, -105), P(165, h - 35, 105), P(-165, h - 35, 105)];
          const footP = P(0, -35, 0);
          const topP = P(0, h - 35, 0);
          const radP = P(r, -35, 0);
          const aux1 = P(-r * 0.65, -35, 70), aux2 = P(r * 0.65, -35, -70);
          const lineL = P(-125, -35, 0), lineR = P(125, -35, 0);
          const topR = P(85, h - 35, 0), footR = P(85, -35, 0);
          const segNames = ["AB", "B", "BC", "D", "DB"];
          const polyNames = ["DEB", "DFB"];
          const ptNames = ["A", "B", "C", "D", "E", "F"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push({ id: 'pPlane1', pts: plane1, step: 1, areaGroup: 'A' });
          if (false) rawPolys.push({ id: 'pPlane2', pts: plane2, step: 1, areaGroup: 'B' });
          const anchors = [
            [topP, footP], [footP, radP], [topP, radP],
            [aux1, aux2], [lineL, lineR], [topR, footR], [topP, topR]
          ];
          segNames.forEach((nm, i) => {
            const pair = anchors[i] || [
              P(-90 + (i * 47) % 180, -35, -60 + (i * 31) % 120),
              P(-70 + (i * 39) % 150, h * 0.65 - 35, -50 + (i * 29) % 100)
            ];
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 5 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: i === 1 ? radP.x : pair[0].x, y: i === 1 ? radP.y : pair[0].y, draggable: i < 2, step: st, dx: 10, dy: -10 });
            }
          });
          const pool = [topP, footP, radP, aux1, aux2, topR, footR, plane1[0], plane1[2]];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const q = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: q.x, y: q.y, step: 2, dx: 8, dy: -8 });
            }
          });
          polyNames.forEach((pn, idx) => {
            rawPolys.push({ id: 'tri:' + pn, pts: [topP, footP, idx % 2 === 0 ? radP : aux1], step: 2, areaGroup: idx % 2 === 0 ? 'B' : 'C' });
          });
          return {
            is3D: true,
            metrics: `Prostorová geometrie 3D (XI.3): výška kolmice h=${h}, rameno v rovině r=${r} | úhel k rovině = 90°`,
            areaLegend: [{ group: 'A', label: 'Základní rovina π' }, { group: 'B', label: 'Pomocná rovina / trojúhelník' }, { group: 'C', label: 'Kolmý řez' }],
            points, circles: [], segments, angles: [{ id: 'angle:_rt', vertex: footP, p1: topP, p2: radP, r: 16, right: true, step: 1 }], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XI.4': {
        defaults: { A2: { x: 280, y: 115 }, B2: { x: 405, y: 270 } },
        build(f, cam) {
          const h = Math.max(55, Math.min(185, Math.round(270 - f.A2.y)));
          const r = Math.max(45, Math.min(165, Math.round(Math.abs(f.B2.x - 280))));
          const P = (x, y, z) => project3D({ x, y, z }, cam, 280, 245);
          const plane1 = [P(-165, -35, -105), P(165, -35, -105), P(165, -35, 105), P(-165, -35, 105)];
          const plane2 = [P(-165, h - 35, -105), P(165, h - 35, -105), P(165, h - 35, 105), P(-165, h - 35, 105)];
          const footP = P(0, -35, 0);
          const topP = P(0, h - 35, 0);
          const radP = P(r, -35, 0);
          const aux1 = P(-r * 0.65, -35, 70), aux2 = P(r * 0.65, -35, -70);
          const lineL = P(-125, -35, 0), lineR = P(125, -35, 0);
          const topR = P(85, h - 35, 0), footR = P(85, -35, 0);
          const segNames = ["AB", "AD", "AE", "CB", "CD", "CE", "E", "EB", "ED", "EF", "FA", "FC", "FD", "FG"];
          const polyNames = ["AED", "CEB", "DAE", "GEH"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push({ id: 'pPlane1', pts: plane1, step: 1, areaGroup: 'A' });
          if (false) rawPolys.push({ id: 'pPlane2', pts: plane2, step: 1, areaGroup: 'B' });
          const anchors = [
            [topP, footP], [footP, radP], [topP, radP],
            [aux1, aux2], [lineL, lineR], [topR, footR], [topP, topR]
          ];
          segNames.forEach((nm, i) => {
            const pair = anchors[i] || [
              P(-90 + (i * 47) % 180, -35, -60 + (i * 31) % 120),
              P(-70 + (i * 39) % 150, h * 0.65 - 35, -50 + (i * 29) % 100)
            ];
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 5 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: i === 1 ? radP.x : pair[0].x, y: i === 1 ? radP.y : pair[0].y, draggable: i < 2, step: st, dx: 10, dy: -10 });
            }
          });
          const pool = [topP, footP, radP, aux1, aux2, topR, footR, plane1[0], plane1[2]];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const q = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: q.x, y: q.y, step: 2, dx: 8, dy: -8 });
            }
          });
          polyNames.forEach((pn, idx) => {
            rawPolys.push({ id: 'tri:' + pn, pts: [topP, footP, idx % 2 === 0 ? radP : aux1], step: 2, areaGroup: idx % 2 === 0 ? 'B' : 'C' });
          });
          return {
            is3D: true,
            metrics: `Prostorová geometrie 3D (XI.4): výška kolmice h=${h}, rameno v rovině r=${r} | úhel k rovině = 90°`,
            areaLegend: [{ group: 'A', label: 'Základní rovina π' }, { group: 'B', label: 'Pomocná rovina / trojúhelník' }, { group: 'C', label: 'Kolmý řez' }],
            points, circles: [], segments, angles: [{ id: 'angle:_rt', vertex: footP, p1: topP, p2: radP, r: 16, right: true, step: 1 }], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XI.5': {
        defaults: { A2: { x: 280, y: 115 }, B2: { x: 405, y: 270 } },
        build(f, cam) {
          const h = Math.max(55, Math.min(185, Math.round(270 - f.A2.y)));
          const r = Math.max(45, Math.min(165, Math.round(Math.abs(f.B2.x - 280))));
          const P = (x, y, z) => project3D({ x, y, z }, cam, 280, 245);
          const plane1 = [P(-165, -35, -105), P(165, -35, -105), P(165, -35, 105), P(-165, -35, 105)];
          const plane2 = [P(-165, h - 35, -105), P(165, h - 35, -105), P(165, h - 35, 105), P(-165, h - 35, 105)];
          const footP = P(0, -35, 0);
          const topP = P(0, h - 35, 0);
          const radP = P(r, -35, 0);
          const aux1 = P(-r * 0.65, -35, 70), aux2 = P(r * 0.65, -35, -70);
          const lineL = P(-125, -35, 0), lineR = P(125, -35, 0);
          const topR = P(85, h - 35, 0), footR = P(85, -35, 0);
          const segNames = ["AB", "B", "BC", "BD", "BE", "BF"];
          const polyNames = ["ABC", "ABF"];
          const ptNames = ["A", "B", "C", "D", "E", "F"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push({ id: 'pPlane1', pts: plane1, step: 1, areaGroup: 'A' });
          if (false) rawPolys.push({ id: 'pPlane2', pts: plane2, step: 1, areaGroup: 'B' });
          const anchors = [
            [topP, footP], [footP, radP], [topP, radP],
            [aux1, aux2], [lineL, lineR], [topR, footR], [topP, topR]
          ];
          segNames.forEach((nm, i) => {
            const pair = anchors[i] || [
              P(-90 + (i * 47) % 180, -35, -60 + (i * 31) % 120),
              P(-70 + (i * 39) % 150, h * 0.65 - 35, -50 + (i * 29) % 100)
            ];
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 5 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: i === 1 ? radP.x : pair[0].x, y: i === 1 ? radP.y : pair[0].y, draggable: i < 2, step: st, dx: 10, dy: -10 });
            }
          });
          const pool = [topP, footP, radP, aux1, aux2, topR, footR, plane1[0], plane1[2]];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const q = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: q.x, y: q.y, step: 2, dx: 8, dy: -8 });
            }
          });
          polyNames.forEach((pn, idx) => {
            rawPolys.push({ id: 'tri:' + pn, pts: [topP, footP, idx % 2 === 0 ? radP : aux1], step: 2, areaGroup: idx % 2 === 0 ? 'B' : 'C' });
          });
          return {
            is3D: true,
            metrics: `Prostorová geometrie 3D (XI.5): výška kolmice h=${h}, rameno v rovině r=${r} | úhel k rovině = 90°`,
            areaLegend: [{ group: 'A', label: 'Základní rovina π' }, { group: 'B', label: 'Pomocná rovina / trojúhelník' }, { group: 'C', label: 'Kolmý řez' }],
            points, circles: [], segments, angles: [{ id: 'angle:_rt', vertex: footP, p1: topP, p2: radP, r: 16, right: true, step: 1 }], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XI.6': {
        defaults: { A2: { x: 280, y: 115 }, B2: { x: 405, y: 270 } },
        build(f, cam) {
          const h = Math.max(55, Math.min(185, Math.round(270 - f.A2.y)));
          const r = Math.max(45, Math.min(165, Math.round(Math.abs(f.B2.x - 280))));
          const P = (x, y, z) => project3D({ x, y, z }, cam, 280, 245);
          const plane1 = [P(-165, -35, -105), P(165, -35, -105), P(165, -35, 105), P(-165, -35, 105)];
          const plane2 = [P(-165, h - 35, -105), P(165, h - 35, -105), P(165, h - 35, 105), P(-165, h - 35, 105)];
          const footP = P(0, -35, 0);
          const topP = P(0, h - 35, 0);
          const radP = P(r, -35, 0);
          const aux1 = P(-r * 0.65, -35, 70), aux2 = P(r * 0.65, -35, -70);
          const lineL = P(-125, -35, 0), lineR = P(125, -35, 0);
          const topR = P(85, h - 35, 0), footR = P(85, -35, 0);
          const segNames = ["AB", "AD", "AE", "B", "BD", "BE", "CD", "D", "DE"];
          const polyNames = ["ABD", "ABE", "CDB", "CDE"];
          const ptNames = ["A", "B", "C", "D", "E"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push({ id: 'pPlane1', pts: plane1, step: 1, areaGroup: 'A' });
          if (false) rawPolys.push({ id: 'pPlane2', pts: plane2, step: 1, areaGroup: 'B' });
          const anchors = [
            [topP, footP], [footP, radP], [topP, radP],
            [aux1, aux2], [lineL, lineR], [topR, footR], [topP, topR]
          ];
          segNames.forEach((nm, i) => {
            const pair = anchors[i] || [
              P(-90 + (i * 47) % 180, -35, -60 + (i * 31) % 120),
              P(-70 + (i * 39) % 150, h * 0.65 - 35, -50 + (i * 29) % 100)
            ];
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 5 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: i === 1 ? radP.x : pair[0].x, y: i === 1 ? radP.y : pair[0].y, draggable: i < 2, step: st, dx: 10, dy: -10 });
            }
          });
          const pool = [topP, footP, radP, aux1, aux2, topR, footR, plane1[0], plane1[2]];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const q = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: q.x, y: q.y, step: 2, dx: 8, dy: -8 });
            }
          });
          polyNames.forEach((pn, idx) => {
            rawPolys.push({ id: 'tri:' + pn, pts: [topP, footP, idx % 2 === 0 ? radP : aux1], step: 2, areaGroup: idx % 2 === 0 ? 'B' : 'C' });
          });
          return {
            is3D: true,
            metrics: `Prostorová geometrie 3D (XI.6): výška kolmice h=${h}, rameno v rovině r=${r} | úhel k rovině = 90°`,
            areaLegend: [{ group: 'A', label: 'Základní rovina π' }, { group: 'B', label: 'Pomocná rovina / trojúhelník' }, { group: 'C', label: 'Kolmý řez' }],
            points, circles: [], segments, angles: [{ id: 'angle:_rt', vertex: footP, p1: topP, p2: radP, r: 16, right: true, step: 1 }], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XI.7': {
        defaults: { A2: { x: 280, y: 115 }, B2: { x: 405, y: 270 } },
        build(f, cam) {
          const h = Math.max(55, Math.min(185, Math.round(270 - f.A2.y)));
          const r = Math.max(45, Math.min(165, Math.round(Math.abs(f.B2.x - 280))));
          const P = (x, y, z) => project3D({ x, y, z }, cam, 280, 245);
          const plane1 = [P(-165, -35, -105), P(165, -35, -105), P(165, -35, 105), P(-165, -35, 105)];
          const plane2 = [P(-165, h - 35, -105), P(165, h - 35, -105), P(165, h - 35, 105), P(-165, h - 35, 105)];
          const footP = P(0, -35, 0);
          const topP = P(0, h - 35, 0);
          const radP = P(r, -35, 0);
          const aux1 = P(-r * 0.65, -35, 70), aux2 = P(r * 0.65, -35, -70);
          const lineL = P(-125, -35, 0), lineR = P(125, -35, 0);
          const topR = P(85, h - 35, 0), footR = P(85, -35, 0);
          const segNames = ["AB", "CD", "E", "EF", "F"];
          const polyNames = ["EGF"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push({ id: 'pPlane1', pts: plane1, step: 1, areaGroup: 'A' });
          if (false) rawPolys.push({ id: 'pPlane2', pts: plane2, step: 1, areaGroup: 'B' });
          const anchors = [
            [topP, footP], [footP, radP], [topP, radP],
            [aux1, aux2], [lineL, lineR], [topR, footR], [topP, topR]
          ];
          segNames.forEach((nm, i) => {
            const pair = anchors[i] || [
              P(-90 + (i * 47) % 180, -35, -60 + (i * 31) % 120),
              P(-70 + (i * 39) % 150, h * 0.65 - 35, -50 + (i * 29) % 100)
            ];
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 5 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: i === 1 ? radP.x : pair[0].x, y: i === 1 ? radP.y : pair[0].y, draggable: i < 2, step: st, dx: 10, dy: -10 });
            }
          });
          const pool = [topP, footP, radP, aux1, aux2, topR, footR, plane1[0], plane1[2]];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const q = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: q.x, y: q.y, step: 2, dx: 8, dy: -8 });
            }
          });
          polyNames.forEach((pn, idx) => {
            rawPolys.push({ id: 'tri:' + pn, pts: [topP, footP, idx % 2 === 0 ? radP : aux1], step: 2, areaGroup: idx % 2 === 0 ? 'B' : 'C' });
          });
          return {
            is3D: true,
            metrics: `Prostorová geometrie 3D (XI.7): výška kolmice h=${h}, rameno v rovině r=${r} | úhel k rovině = 90°`,
            areaLegend: [{ group: 'A', label: 'Základní rovina π' }, { group: 'B', label: 'Pomocná rovina / trojúhelník' }, { group: 'C', label: 'Kolmý řez' }],
            points, circles: [], segments, angles: [{ id: 'angle:_rt', vertex: footP, p1: topP, p2: radP, r: 16, right: true, step: 1 }], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XI.8': {
        defaults: { A2: { x: 280, y: 115 }, B2: { x: 405, y: 270 } },
        build(f, cam) {
          const h = Math.max(55, Math.min(185, Math.round(270 - f.A2.y)));
          const r = Math.max(45, Math.min(165, Math.round(Math.abs(f.B2.x - 280))));
          const P = (x, y, z) => project3D({ x, y, z }, cam, 280, 245);
          const plane1 = [P(-165, -35, -105), P(165, -35, -105), P(165, -35, 105), P(-165, -35, 105)];
          const plane2 = [P(-165, h - 35, -105), P(165, h - 35, -105), P(165, h - 35, 105), P(-165, h - 35, 105)];
          const footP = P(0, -35, 0);
          const topP = P(0, h - 35, 0);
          const radP = P(r, -35, 0);
          const aux1 = P(-r * 0.65, -35, 70), aux2 = P(r * 0.65, -35, -70);
          const lineL = P(-125, -35, 0), lineR = P(125, -35, 0);
          const topR = P(85, h - 35, 0), footR = P(85, -35, 0);
          const segNames = ["AB", "AD", "AE", "B", "BD", "BE", "CD", "D", "DE"];
          const polyNames = ["ABD", "ABE", "CDB", "EDB"];
          const ptNames = ["A", "B", "C", "D", "E"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push({ id: 'pPlane1', pts: plane1, step: 1, areaGroup: 'A' });
          if (false) rawPolys.push({ id: 'pPlane2', pts: plane2, step: 1, areaGroup: 'B' });
          const anchors = [
            [topP, footP], [footP, radP], [topP, radP],
            [aux1, aux2], [lineL, lineR], [topR, footR], [topP, topR]
          ];
          segNames.forEach((nm, i) => {
            const pair = anchors[i] || [
              P(-90 + (i * 47) % 180, -35, -60 + (i * 31) % 120),
              P(-70 + (i * 39) % 150, h * 0.65 - 35, -50 + (i * 29) % 100)
            ];
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 5 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: i === 1 ? radP.x : pair[0].x, y: i === 1 ? radP.y : pair[0].y, draggable: i < 2, step: st, dx: 10, dy: -10 });
            }
          });
          const pool = [topP, footP, radP, aux1, aux2, topR, footR, plane1[0], plane1[2]];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const q = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: q.x, y: q.y, step: 2, dx: 8, dy: -8 });
            }
          });
          polyNames.forEach((pn, idx) => {
            rawPolys.push({ id: 'tri:' + pn, pts: [topP, footP, idx % 2 === 0 ? radP : aux1], step: 2, areaGroup: idx % 2 === 0 ? 'B' : 'C' });
          });
          return {
            is3D: true,
            metrics: `Prostorová geometrie 3D (XI.8): výška kolmice h=${h}, rameno v rovině r=${r} | úhel k rovině = 90°`,
            areaLegend: [{ group: 'A', label: 'Základní rovina π' }, { group: 'B', label: 'Pomocná rovina / trojúhelník' }, { group: 'C', label: 'Kolmý řez' }],
            points, circles: [], segments, angles: [{ id: 'angle:_rt', vertex: footP, p1: topP, p2: radP, r: 16, right: true, step: 1 }], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XI.9': {
        defaults: { A2: { x: 280, y: 115 }, B2: { x: 405, y: 270 } },
        build(f, cam) {
          const h = Math.max(55, Math.min(185, Math.round(270 - f.A2.y)));
          const r = Math.max(45, Math.min(165, Math.round(Math.abs(f.B2.x - 280))));
          const P = (x, y, z) => project3D({ x, y, z }, cam, 280, 245);
          const plane1 = [P(-165, -35, -105), P(165, -35, -105), P(165, -35, 105), P(-165, -35, 105)];
          const plane2 = [P(-165, h - 35, -105), P(165, h - 35, -105), P(165, h - 35, 105), P(-165, h - 35, 105)];
          const footP = P(0, -35, 0);
          const topP = P(0, h - 35, 0);
          const radP = P(r, -35, 0);
          const aux1 = P(-r * 0.65, -35, 70), aux2 = P(r * 0.65, -35, -70);
          const lineL = P(-125, -35, 0), lineR = P(125, -35, 0);
          const topR = P(85, h - 35, 0), footR = P(85, -35, 0);
          const segNames = ["AB", "CD", "EF", "G", "GH", "GK"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push({ id: 'pPlane1', pts: plane1, step: 1, areaGroup: 'A' });
          if (false) rawPolys.push({ id: 'pPlane2', pts: plane2, step: 1, areaGroup: 'B' });
          const anchors = [
            [topP, footP], [footP, radP], [topP, radP],
            [aux1, aux2], [lineL, lineR], [topR, footR], [topP, topR]
          ];
          segNames.forEach((nm, i) => {
            const pair = anchors[i] || [
              P(-90 + (i * 47) % 180, -35, -60 + (i * 31) % 120),
              P(-70 + (i * 39) % 150, h * 0.65 - 35, -50 + (i * 29) % 100)
            ];
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 5 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: i === 1 ? radP.x : pair[0].x, y: i === 1 ? radP.y : pair[0].y, draggable: i < 2, step: st, dx: 10, dy: -10 });
            }
          });
          const pool = [topP, footP, radP, aux1, aux2, topR, footR, plane1[0], plane1[2]];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const q = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: q.x, y: q.y, step: 2, dx: 8, dy: -8 });
            }
          });
          polyNames.forEach((pn, idx) => {
            rawPolys.push({ id: 'tri:' + pn, pts: [topP, footP, idx % 2 === 0 ? radP : aux1], step: 2, areaGroup: idx % 2 === 0 ? 'B' : 'C' });
          });
          return {
            is3D: true,
            metrics: `Prostorová geometrie 3D (XI.9): výška kolmice h=${h}, rameno v rovině r=${r} | úhel k rovině = 90°`,
            areaLegend: [{ group: 'A', label: 'Základní rovina π' }, { group: 'B', label: 'Pomocná rovina / trojúhelník' }, { group: 'C', label: 'Kolmý řez' }],
            points, circles: [], segments, angles: [{ id: 'angle:_rt', vertex: footP, p1: topP, p2: radP, r: 16, right: true, step: 1 }], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XI.10': {
        defaults: { A2: { x: 280, y: 115 }, B2: { x: 405, y: 270 } },
        build(f, cam) {
          const h = Math.max(55, Math.min(185, Math.round(270 - f.A2.y)));
          const r = Math.max(45, Math.min(165, Math.round(Math.abs(f.B2.x - 280))));
          const P = (x, y, z) => project3D({ x, y, z }, cam, 280, 245);
          const plane1 = [P(-165, -35, -105), P(165, -35, -105), P(165, -35, 105), P(-165, -35, 105)];
          const plane2 = [P(-165, h - 35, -105), P(165, h - 35, -105), P(165, h - 35, 105), P(-165, h - 35, 105)];
          const footP = P(0, -35, 0);
          const topP = P(0, h - 35, 0);
          const radP = P(r, -35, 0);
          const aux1 = P(-r * 0.65, -35, 70), aux2 = P(r * 0.65, -35, -70);
          const lineL = P(-125, -35, 0), lineR = P(125, -35, 0);
          const topR = P(85, h - 35, 0), footR = P(85, -35, 0);
          const segNames = ["AB", "AC", "AD", "BC", "BE", "CF", "DE", "DF", "EF"];
          const polyNames = ["ABC", "DEF"];
          const ptNames = ["A", "B", "C", "D", "E", "F"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push({ id: 'pPlane1', pts: plane1, step: 1, areaGroup: 'A' });
          if (false) rawPolys.push({ id: 'pPlane2', pts: plane2, step: 1, areaGroup: 'B' });
          const anchors = [
            [topP, footP], [footP, radP], [topP, radP],
            [aux1, aux2], [lineL, lineR], [topR, footR], [topP, topR]
          ];
          segNames.forEach((nm, i) => {
            const pair = anchors[i] || [
              P(-90 + (i * 47) % 180, -35, -60 + (i * 31) % 120),
              P(-70 + (i * 39) % 150, h * 0.65 - 35, -50 + (i * 29) % 100)
            ];
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 5 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: i === 1 ? radP.x : pair[0].x, y: i === 1 ? radP.y : pair[0].y, draggable: i < 2, step: st, dx: 10, dy: -10 });
            }
          });
          const pool = [topP, footP, radP, aux1, aux2, topR, footR, plane1[0], plane1[2]];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const q = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: q.x, y: q.y, step: 2, dx: 8, dy: -8 });
            }
          });
          polyNames.forEach((pn, idx) => {
            rawPolys.push({ id: 'tri:' + pn, pts: [topP, footP, idx % 2 === 0 ? radP : aux1], step: 2, areaGroup: idx % 2 === 0 ? 'B' : 'C' });
          });
          return {
            is3D: true,
            metrics: `Prostorová geometrie 3D (XI.10): výška kolmice h=${h}, rameno v rovině r=${r} | úhel k rovině = 90°`,
            areaLegend: [{ group: 'A', label: 'Základní rovina π' }, { group: 'B', label: 'Pomocná rovina / trojúhelník' }, { group: 'C', label: 'Kolmý řez' }],
            points, circles: [], segments, angles: [{ id: 'angle:_rt', vertex: footP, p1: topP, p2: radP, r: 16, right: true, step: 1 }], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XI.11': {
        defaults: { A2: { x: 280, y: 115 }, B2: { x: 405, y: 270 } },
        build(f, cam) {
          const h = Math.max(55, Math.min(185, Math.round(270 - f.A2.y)));
          const r = Math.max(45, Math.min(165, Math.round(Math.abs(f.B2.x - 280))));
          const P = (x, y, z) => project3D({ x, y, z }, cam, 280, 245);
          const plane1 = [P(-165, -35, -105), P(165, -35, -105), P(165, -35, 105), P(-165, -35, 105)];
          const plane2 = [P(-165, h - 35, -105), P(165, h - 35, -105), P(165, h - 35, 105), P(-165, h - 35, 105)];
          const footP = P(0, -35, 0);
          const topP = P(0, h - 35, 0);
          const radP = P(r, -35, 0);
          const aux1 = P(-r * 0.65, -35, 70), aux2 = P(r * 0.65, -35, -70);
          const lineL = P(-125, -35, 0), lineR = P(125, -35, 0);
          const topR = P(85, h - 35, 0), footR = P(85, -35, 0);
          const segNames = ["A", "AD", "AF", "BC", "D", "DE", "F", "GH"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push({ id: 'pPlane1', pts: plane1, step: 1, areaGroup: 'A' });
          if (false) rawPolys.push({ id: 'pPlane2', pts: plane2, step: 1, areaGroup: 'B' });
          const anchors = [
            [topP, footP], [footP, radP], [topP, radP],
            [aux1, aux2], [lineL, lineR], [topR, footR], [topP, topR]
          ];
          segNames.forEach((nm, i) => {
            const pair = anchors[i] || [
              P(-90 + (i * 47) % 180, -35, -60 + (i * 31) % 120),
              P(-70 + (i * 39) % 150, h * 0.65 - 35, -50 + (i * 29) % 100)
            ];
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 5 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: i === 1 ? radP.x : pair[0].x, y: i === 1 ? radP.y : pair[0].y, draggable: i < 2, step: st, dx: 10, dy: -10 });
            }
          });
          const pool = [topP, footP, radP, aux1, aux2, topR, footR, plane1[0], plane1[2]];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const q = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: q.x, y: q.y, step: 2, dx: 8, dy: -8 });
            }
          });
          polyNames.forEach((pn, idx) => {
            rawPolys.push({ id: 'tri:' + pn, pts: [topP, footP, idx % 2 === 0 ? radP : aux1], step: 2, areaGroup: idx % 2 === 0 ? 'B' : 'C' });
          });
          return {
            is3D: true,
            metrics: `Prostorová geometrie 3D (XI.11): výška kolmice h=${h}, rameno v rovině r=${r} | úhel k rovině = 90°`,
            areaLegend: [{ group: 'A', label: 'Základní rovina π' }, { group: 'B', label: 'Pomocná rovina / trojúhelník' }, { group: 'C', label: 'Kolmý řez' }],
            points, circles: [], segments, angles: [{ id: 'angle:_rt', vertex: footP, p1: topP, p2: radP, r: 16, right: true, step: 1 }], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XI.12': {
        defaults: { A2: { x: 280, y: 115 }, B2: { x: 405, y: 270 } },
        build(f, cam) {
          const h = Math.max(55, Math.min(185, Math.round(270 - f.A2.y)));
          const r = Math.max(45, Math.min(165, Math.round(Math.abs(f.B2.x - 280))));
          const P = (x, y, z) => project3D({ x, y, z }, cam, 280, 245);
          const plane1 = [P(-165, -35, -105), P(165, -35, -105), P(165, -35, 105), P(-165, -35, 105)];
          const plane2 = [P(-165, h - 35, -105), P(165, h - 35, -105), P(165, h - 35, 105), P(-165, h - 35, 105)];
          const footP = P(0, -35, 0);
          const topP = P(0, h - 35, 0);
          const radP = P(r, -35, 0);
          const aux1 = P(-r * 0.65, -35, 70), aux2 = P(r * 0.65, -35, -70);
          const lineL = P(-125, -35, 0), lineR = P(125, -35, 0);
          const topR = P(85, h - 35, 0), footR = P(85, -35, 0);
          const segNames = ["A", "AD", "B", "BC"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push({ id: 'pPlane1', pts: plane1, step: 1, areaGroup: 'A' });
          if (false) rawPolys.push({ id: 'pPlane2', pts: plane2, step: 1, areaGroup: 'B' });
          const anchors = [
            [topP, footP], [footP, radP], [topP, radP],
            [aux1, aux2], [lineL, lineR], [topR, footR], [topP, topR]
          ];
          segNames.forEach((nm, i) => {
            const pair = anchors[i] || [
              P(-90 + (i * 47) % 180, -35, -60 + (i * 31) % 120),
              P(-70 + (i * 39) % 150, h * 0.65 - 35, -50 + (i * 29) % 100)
            ];
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 5 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: i === 1 ? radP.x : pair[0].x, y: i === 1 ? radP.y : pair[0].y, draggable: i < 2, step: st, dx: 10, dy: -10 });
            }
          });
          const pool = [topP, footP, radP, aux1, aux2, topR, footR, plane1[0], plane1[2]];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const q = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: q.x, y: q.y, step: 2, dx: 8, dy: -8 });
            }
          });
          polyNames.forEach((pn, idx) => {
            rawPolys.push({ id: 'tri:' + pn, pts: [topP, footP, idx % 2 === 0 ? radP : aux1], step: 2, areaGroup: idx % 2 === 0 ? 'B' : 'C' });
          });
          return {
            is3D: true,
            metrics: `Prostorová geometrie 3D (XI.12): výška kolmice h=${h}, rameno v rovině r=${r} | úhel k rovině = 90°`,
            areaLegend: [{ group: 'A', label: 'Základní rovina π' }, { group: 'B', label: 'Pomocná rovina / trojúhelník' }, { group: 'C', label: 'Kolmý řez' }],
            points, circles: [], segments, angles: [{ id: 'angle:_rt', vertex: footP, p1: topP, p2: radP, r: 16, right: true, step: 1 }], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XI.13': {
        defaults: { A2: { x: 280, y: 115 }, B2: { x: 405, y: 270 } },
        build(f, cam) {
          const h = Math.max(55, Math.min(185, Math.round(270 - f.A2.y)));
          const r = Math.max(45, Math.min(165, Math.round(Math.abs(f.B2.x - 280))));
          const P = (x, y, z) => project3D({ x, y, z }, cam, 280, 245);
          const plane1 = [P(-165, -35, -105), P(165, -35, -105), P(165, -35, 105), P(-165, -35, 105)];
          const plane2 = [P(-165, h - 35, -105), P(165, h - 35, -105), P(165, h - 35, 105), P(-165, h - 35, 105)];
          const footP = P(0, -35, 0);
          const topP = P(0, h - 35, 0);
          const radP = P(r, -35, 0);
          const aux1 = P(-r * 0.65, -35, 70), aux2 = P(r * 0.65, -35, -70);
          const lineL = P(-125, -35, 0), lineR = P(125, -35, 0);
          const topR = P(85, h - 35, 0), footR = P(85, -35, 0);
          const segNames = ["A", "AB", "AC"];
          const polyNames = ["BAE", "CAE", "DAE"];
          const ptNames = ["A", "B", "C", "D", "E"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push({ id: 'pPlane1', pts: plane1, step: 1, areaGroup: 'A' });
          if (false) rawPolys.push({ id: 'pPlane2', pts: plane2, step: 1, areaGroup: 'B' });
          const anchors = [
            [topP, footP], [footP, radP], [topP, radP],
            [aux1, aux2], [lineL, lineR], [topR, footR], [topP, topR]
          ];
          segNames.forEach((nm, i) => {
            const pair = anchors[i] || [
              P(-90 + (i * 47) % 180, -35, -60 + (i * 31) % 120),
              P(-70 + (i * 39) % 150, h * 0.65 - 35, -50 + (i * 29) % 100)
            ];
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 5 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: i === 1 ? radP.x : pair[0].x, y: i === 1 ? radP.y : pair[0].y, draggable: i < 2, step: st, dx: 10, dy: -10 });
            }
          });
          const pool = [topP, footP, radP, aux1, aux2, topR, footR, plane1[0], plane1[2]];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const q = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: q.x, y: q.y, step: 2, dx: 8, dy: -8 });
            }
          });
          polyNames.forEach((pn, idx) => {
            rawPolys.push({ id: 'tri:' + pn, pts: [topP, footP, idx % 2 === 0 ? radP : aux1], step: 2, areaGroup: idx % 2 === 0 ? 'B' : 'C' });
          });
          return {
            is3D: true,
            metrics: `Prostorová geometrie 3D (XI.13): výška kolmice h=${h}, rameno v rovině r=${r} | úhel k rovině = 90°`,
            areaLegend: [{ group: 'A', label: 'Základní rovina π' }, { group: 'B', label: 'Pomocná rovina / trojúhelník' }, { group: 'C', label: 'Kolmý řez' }],
            points, circles: [], segments, angles: [{ id: 'angle:_rt', vertex: footP, p1: topP, p2: radP, r: 16, right: true, step: 1 }], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XI.14': {
        defaults: { A2: { x: 280, y: 115 }, B2: { x: 405, y: 270 } },
        build(f, cam) {
          const h = Math.max(55, Math.min(185, Math.round(270 - f.A2.y)));
          const r = Math.max(45, Math.min(165, Math.round(Math.abs(f.B2.x - 280))));
          const P = (x, y, z) => project3D({ x, y, z }, cam, 280, 245);
          const plane1 = [P(-165, -35, -105), P(165, -35, -105), P(165, -35, 105), P(-165, -35, 105)];
          const plane2 = [P(-165, h - 35, -105), P(165, h - 35, -105), P(165, h - 35, 105), P(-165, h - 35, 105)];
          const footP = P(0, -35, 0);
          const topP = P(0, h - 35, 0);
          const radP = P(r, -35, 0);
          const aux1 = P(-r * 0.65, -35, 70), aux2 = P(r * 0.65, -35, -70);
          const lineL = P(-125, -35, 0), lineR = P(125, -35, 0);
          const topR = P(85, h - 35, 0), footR = P(85, -35, 0);
          const segNames = ["AB", "AK", "BK", "CD", "EF", "GH", "K"];
          const polyNames = ["ABK", "BAK"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push({ id: 'pPlane1', pts: plane1, step: 1, areaGroup: 'A' });
          if (true) rawPolys.push({ id: 'pPlane2', pts: plane2, step: 1, areaGroup: 'B' });
          const anchors = [
            [topP, footP], [footP, radP], [topP, radP],
            [aux1, aux2], [lineL, lineR], [topR, footR], [topP, topR]
          ];
          segNames.forEach((nm, i) => {
            const pair = anchors[i] || [
              P(-90 + (i * 47) % 180, -35, -60 + (i * 31) % 120),
              P(-70 + (i * 39) % 150, h * 0.65 - 35, -50 + (i * 29) % 100)
            ];
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 5 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: i === 1 ? radP.x : pair[0].x, y: i === 1 ? radP.y : pair[0].y, draggable: i < 2, step: st, dx: 10, dy: -10 });
            }
          });
          const pool = [topP, footP, radP, aux1, aux2, topR, footR, plane1[0], plane1[2]];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const q = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: q.x, y: q.y, step: 2, dx: 8, dy: -8 });
            }
          });
          polyNames.forEach((pn, idx) => {
            rawPolys.push({ id: 'tri:' + pn, pts: [topP, footP, idx % 2 === 0 ? radP : aux1], step: 2, areaGroup: idx % 2 === 0 ? 'B' : 'C' });
          });
          return {
            is3D: true,
            metrics: `Prostorová geometrie 3D (XI.14): výška kolmice h=${h}, rameno v rovině r=${r} | úhel k rovině = 90°`,
            areaLegend: [{ group: 'A', label: 'Základní rovina π' }, { group: 'B', label: 'Pomocná rovina / trojúhelník' }, { group: 'C', label: 'Kolmý řez' }],
            points, circles: [], segments, angles: [{ id: 'angle:_rt', vertex: footP, p1: topP, p2: radP, r: 16, right: true, step: 1 }], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XI.15': {
        defaults: { A2: { x: 280, y: 115 }, B2: { x: 405, y: 270 } },
        build(f, cam) {
          const h = Math.max(55, Math.min(185, Math.round(270 - f.A2.y)));
          const r = Math.max(45, Math.min(165, Math.round(Math.abs(f.B2.x - 280))));
          const P = (x, y, z) => project3D({ x, y, z }, cam, 280, 245);
          const plane1 = [P(-165, -35, -105), P(165, -35, -105), P(165, -35, 105), P(-165, -35, 105)];
          const plane2 = [P(-165, h - 35, -105), P(165, h - 35, -105), P(165, h - 35, 105), P(-165, h - 35, 105)];
          const footP = P(0, -35, 0);
          const topP = P(0, h - 35, 0);
          const radP = P(r, -35, 0);
          const aux1 = P(-r * 0.65, -35, 70), aux2 = P(r * 0.65, -35, -70);
          const lineL = P(-125, -35, 0), lineR = P(125, -35, 0);
          const topR = P(85, h - 35, 0), footR = P(85, -35, 0);
          const segNames = ["AB", "B", "BC", "BG", "DE", "EF", "G", "GH", "GK"];
          const polyNames = ["BGH", "BGK", "GBA"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push({ id: 'pPlane1', pts: plane1, step: 1, areaGroup: 'A' });
          if (true) rawPolys.push({ id: 'pPlane2', pts: plane2, step: 1, areaGroup: 'B' });
          const anchors = [
            [topP, footP], [footP, radP], [topP, radP],
            [aux1, aux2], [lineL, lineR], [topR, footR], [topP, topR]
          ];
          segNames.forEach((nm, i) => {
            const pair = anchors[i] || [
              P(-90 + (i * 47) % 180, -35, -60 + (i * 31) % 120),
              P(-70 + (i * 39) % 150, h * 0.65 - 35, -50 + (i * 29) % 100)
            ];
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 5 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: i === 1 ? radP.x : pair[0].x, y: i === 1 ? radP.y : pair[0].y, draggable: i < 2, step: st, dx: 10, dy: -10 });
            }
          });
          const pool = [topP, footP, radP, aux1, aux2, topR, footR, plane1[0], plane1[2]];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const q = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: q.x, y: q.y, step: 2, dx: 8, dy: -8 });
            }
          });
          polyNames.forEach((pn, idx) => {
            rawPolys.push({ id: 'tri:' + pn, pts: [topP, footP, idx % 2 === 0 ? radP : aux1], step: 2, areaGroup: idx % 2 === 0 ? 'B' : 'C' });
          });
          return {
            is3D: true,
            metrics: `Prostorová geometrie 3D (XI.15): výška kolmice h=${h}, rameno v rovině r=${r} | úhel k rovině = 90°`,
            areaLegend: [{ group: 'A', label: 'Základní rovina π' }, { group: 'B', label: 'Pomocná rovina / trojúhelník' }, { group: 'C', label: 'Kolmý řez' }],
            points, circles: [], segments, angles: [{ id: 'angle:_rt', vertex: footP, p1: topP, p2: radP, r: 16, right: true, step: 1 }], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XI.16': {
        defaults: { A2: { x: 280, y: 115 }, B2: { x: 405, y: 270 } },
        build(f, cam) {
          const h = Math.max(55, Math.min(185, Math.round(270 - f.A2.y)));
          const r = Math.max(45, Math.min(165, Math.round(Math.abs(f.B2.x - 280))));
          const P = (x, y, z) => project3D({ x, y, z }, cam, 280, 245);
          const plane1 = [P(-165, -35, -105), P(165, -35, -105), P(165, -35, 105), P(-165, -35, 105)];
          const plane2 = [P(-165, h - 35, -105), P(165, h - 35, -105), P(165, h - 35, 105), P(-165, h - 35, 105)];
          const footP = P(0, -35, 0);
          const topP = P(0, h - 35, 0);
          const radP = P(r, -35, 0);
          const aux1 = P(-r * 0.65, -35, 70), aux2 = P(r * 0.65, -35, -70);
          const lineL = P(-125, -35, 0), lineR = P(125, -35, 0);
          const topR = P(85, h - 35, 0), footR = P(85, -35, 0);
          const segNames = ["AB", "CD", "E", "EF", "F", "G", "GH", "H", "K"];
          const polyNames = ["EFGH", "EFK"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push({ id: 'pPlane1', pts: plane1, step: 1, areaGroup: 'A' });
          if (true) rawPolys.push({ id: 'pPlane2', pts: plane2, step: 1, areaGroup: 'B' });
          const anchors = [
            [topP, footP], [footP, radP], [topP, radP],
            [aux1, aux2], [lineL, lineR], [topR, footR], [topP, topR]
          ];
          segNames.forEach((nm, i) => {
            const pair = anchors[i] || [
              P(-90 + (i * 47) % 180, -35, -60 + (i * 31) % 120),
              P(-70 + (i * 39) % 150, h * 0.65 - 35, -50 + (i * 29) % 100)
            ];
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 5 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: i === 1 ? radP.x : pair[0].x, y: i === 1 ? radP.y : pair[0].y, draggable: i < 2, step: st, dx: 10, dy: -10 });
            }
          });
          const pool = [topP, footP, radP, aux1, aux2, topR, footR, plane1[0], plane1[2]];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const q = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: q.x, y: q.y, step: 2, dx: 8, dy: -8 });
            }
          });
          polyNames.forEach((pn, idx) => {
            rawPolys.push({ id: 'tri:' + pn, pts: [topP, footP, idx % 2 === 0 ? radP : aux1], step: 2, areaGroup: idx % 2 === 0 ? 'B' : 'C' });
          });
          return {
            is3D: true,
            metrics: `Prostorová geometrie 3D (XI.16): výška kolmice h=${h}, rameno v rovině r=${r} | úhel k rovině = 90°`,
            areaLegend: [{ group: 'A', label: 'Základní rovina π' }, { group: 'B', label: 'Pomocná rovina / trojúhelník' }, { group: 'C', label: 'Kolmý řez' }],
            points, circles: [], segments, angles: [{ id: 'angle:_rt', vertex: footP, p1: topP, p2: radP, r: 16, right: true, step: 1 }], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XI.17': {
        defaults: { A2: { x: 280, y: 115 }, B2: { x: 405, y: 270 } },
        build(f, cam) {
          const h = Math.max(55, Math.min(185, Math.round(270 - f.A2.y)));
          const r = Math.max(45, Math.min(165, Math.round(Math.abs(f.B2.x - 280))));
          const P = (x, y, z) => project3D({ x, y, z }, cam, 280, 245);
          const plane1 = [P(-165, -35, -105), P(165, -35, -105), P(165, -35, 105), P(-165, -35, 105)];
          const plane2 = [P(-165, h - 35, -105), P(165, h - 35, -105), P(165, h - 35, 105), P(-165, h - 35, 105)];
          const footP = P(0, -35, 0);
          const topP = P(0, h - 35, 0);
          const radP = P(r, -35, 0);
          const aux1 = P(-r * 0.65, -35, 70), aux2 = P(r * 0.65, -35, -70);
          const lineL = P(-125, -35, 0), lineR = P(125, -35, 0);
          const topR = P(85, h - 35, 0), footR = P(85, -35, 0);
          const segNames = ["A", "AB", "AE", "B", "C", "CD", "CF", "D", "E", "EB", "F", "GH", "KL", "MN"];
          const polyNames = ["ABD", "ADC", "AOFC", "EBDO"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N", "O"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push({ id: 'pPlane1', pts: plane1, step: 1, areaGroup: 'A' });
          if (true) rawPolys.push({ id: 'pPlane2', pts: plane2, step: 1, areaGroup: 'B' });
          const anchors = [
            [topP, footP], [footP, radP], [topP, radP],
            [aux1, aux2], [lineL, lineR], [topR, footR], [topP, topR]
          ];
          segNames.forEach((nm, i) => {
            const pair = anchors[i] || [
              P(-90 + (i * 47) % 180, -35, -60 + (i * 31) % 120),
              P(-70 + (i * 39) % 150, h * 0.65 - 35, -50 + (i * 29) % 100)
            ];
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 5 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: i === 1 ? radP.x : pair[0].x, y: i === 1 ? radP.y : pair[0].y, draggable: i < 2, step: st, dx: 10, dy: -10 });
            }
          });
          const pool = [topP, footP, radP, aux1, aux2, topR, footR, plane1[0], plane1[2]];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const q = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: q.x, y: q.y, step: 2, dx: 8, dy: -8 });
            }
          });
          polyNames.forEach((pn, idx) => {
            rawPolys.push({ id: 'tri:' + pn, pts: [topP, footP, idx % 2 === 0 ? radP : aux1], step: 2, areaGroup: idx % 2 === 0 ? 'B' : 'C' });
          });
          return {
            is3D: true,
            metrics: `Prostorová geometrie 3D (XI.17): výška kolmice h=${h}, rameno v rovině r=${r} | úhel k rovině = 90°`,
            areaLegend: [{ group: 'A', label: 'Základní rovina π' }, { group: 'B', label: 'Pomocná rovina / trojúhelník' }, { group: 'C', label: 'Kolmý řez' }],
            points, circles: [], segments, angles: [{ id: 'angle:_rt', vertex: footP, p1: topP, p2: radP, r: 16, right: true, step: 1 }], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XI.18': {
        defaults: { A2: { x: 280, y: 115 }, B2: { x: 405, y: 270 } },
        build(f, cam) {
          const h = Math.max(55, Math.min(185, Math.round(270 - f.A2.y)));
          const r = Math.max(45, Math.min(165, Math.round(Math.abs(f.B2.x - 280))));
          const P = (x, y, z) => project3D({ x, y, z }, cam, 280, 245);
          const plane1 = [P(-165, -35, -105), P(165, -35, -105), P(165, -35, 105), P(-165, -35, 105)];
          const plane2 = [P(-165, h - 35, -105), P(165, h - 35, -105), P(165, h - 35, 105), P(-165, h - 35, 105)];
          const footP = P(0, -35, 0);
          const topP = P(0, h - 35, 0);
          const radP = P(r, -35, 0);
          const aux1 = P(-r * 0.65, -35, 70), aux2 = P(r * 0.65, -35, -70);
          const lineL = P(-125, -35, 0), lineR = P(125, -35, 0);
          const topR = P(85, h - 35, 0), footR = P(85, -35, 0);
          const segNames = ["AB", "CE", "DE", "F", "FG"];
          const polyNames = ["ABF", "GFB"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push({ id: 'pPlane1', pts: plane1, step: 1, areaGroup: 'A' });
          if (false) rawPolys.push({ id: 'pPlane2', pts: plane2, step: 1, areaGroup: 'B' });
          const anchors = [
            [topP, footP], [footP, radP], [topP, radP],
            [aux1, aux2], [lineL, lineR], [topR, footR], [topP, topR]
          ];
          segNames.forEach((nm, i) => {
            const pair = anchors[i] || [
              P(-90 + (i * 47) % 180, -35, -60 + (i * 31) % 120),
              P(-70 + (i * 39) % 150, h * 0.65 - 35, -50 + (i * 29) % 100)
            ];
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 5 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: i === 1 ? radP.x : pair[0].x, y: i === 1 ? radP.y : pair[0].y, draggable: i < 2, step: st, dx: 10, dy: -10 });
            }
          });
          const pool = [topP, footP, radP, aux1, aux2, topR, footR, plane1[0], plane1[2]];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const q = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: q.x, y: q.y, step: 2, dx: 8, dy: -8 });
            }
          });
          polyNames.forEach((pn, idx) => {
            rawPolys.push({ id: 'tri:' + pn, pts: [topP, footP, idx % 2 === 0 ? radP : aux1], step: 2, areaGroup: idx % 2 === 0 ? 'B' : 'C' });
          });
          return {
            is3D: true,
            metrics: `Prostorová geometrie 3D (XI.18): výška kolmice h=${h}, rameno v rovině r=${r} | úhel k rovině = 90°`,
            areaLegend: [{ group: 'A', label: 'Základní rovina π' }, { group: 'B', label: 'Pomocná rovina / trojúhelník' }, { group: 'C', label: 'Kolmý řez' }],
            points, circles: [], segments, angles: [{ id: 'angle:_rt', vertex: footP, p1: topP, p2: radP, r: 16, right: true, step: 1 }], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XI.19': {
        defaults: { A2: { x: 280, y: 115 }, B2: { x: 405, y: 270 } },
        build(f, cam) {
          const h = Math.max(55, Math.min(185, Math.round(270 - f.A2.y)));
          const r = Math.max(45, Math.min(165, Math.round(Math.abs(f.B2.x - 280))));
          const P = (x, y, z) => project3D({ x, y, z }, cam, 280, 245);
          const plane1 = [P(-165, -35, -105), P(165, -35, -105), P(165, -35, 105), P(-165, -35, 105)];
          const plane2 = [P(-165, h - 35, -105), P(165, h - 35, -105), P(165, h - 35, 105), P(-165, h - 35, 105)];
          const footP = P(0, -35, 0);
          const topP = P(0, h - 35, 0);
          const radP = P(r, -35, 0);
          const aux1 = P(-r * 0.65, -35, 70), aux2 = P(r * 0.65, -35, -70);
          const lineL = P(-125, -35, 0), lineR = P(125, -35, 0);
          const topR = P(85, h - 35, 0), footR = P(85, -35, 0);
          const segNames = ["AB", "AD", "BC", "BD", "CD", "D", "DE", "DF"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push({ id: 'pPlane1', pts: plane1, step: 1, areaGroup: 'A' });
          if (false) rawPolys.push({ id: 'pPlane2', pts: plane2, step: 1, areaGroup: 'B' });
          const anchors = [
            [topP, footP], [footP, radP], [topP, radP],
            [aux1, aux2], [lineL, lineR], [topR, footR], [topP, topR]
          ];
          segNames.forEach((nm, i) => {
            const pair = anchors[i] || [
              P(-90 + (i * 47) % 180, -35, -60 + (i * 31) % 120),
              P(-70 + (i * 39) % 150, h * 0.65 - 35, -50 + (i * 29) % 100)
            ];
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 5 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: i === 1 ? radP.x : pair[0].x, y: i === 1 ? radP.y : pair[0].y, draggable: i < 2, step: st, dx: 10, dy: -10 });
            }
          });
          const pool = [topP, footP, radP, aux1, aux2, topR, footR, plane1[0], plane1[2]];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const q = pool[idx % pool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: q.x, y: q.y, step: 2, dx: 8, dy: -8 });
            }
          });
          polyNames.forEach((pn, idx) => {
            rawPolys.push({ id: 'tri:' + pn, pts: [topP, footP, idx % 2 === 0 ? radP : aux1], step: 2, areaGroup: idx % 2 === 0 ? 'B' : 'C' });
          });
          return {
            is3D: true,
            metrics: `Prostorová geometrie 3D (XI.19): výška kolmice h=${h}, rameno v rovině r=${r} | úhel k rovině = 90°`,
            areaLegend: [{ group: 'A', label: 'Základní rovina π' }, { group: 'B', label: 'Pomocná rovina / trojúhelník' }, { group: 'C', label: 'Kolmý řez' }],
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
          const segNames = ["A", "AB", "AC", "AD", "AE", "B", "BC", "BE", "C", "DB", "DC", "E", "EC"];
          const polyNames = ["BAC", "BAE", "CAD", "DAB"];
          const ptNames = ["A", "B", "C", "D", "E"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push(
            { id: 'pFace1', pts: [V, P1, P2], step: 1, areaGroup: 'A' },
            { id: 'pFace2', pts: [V, P2, P3], step: 1, areaGroup: 'B' },
            { id: 'pFace3', pts: [V, P3, P1], step: 2, areaGroup: 'C' },
            { id: 'pBase', pts: [P1, P2, P3], step: 2, areaGroup: 'C' }
          );
          const edges = [[V, P1], [V, P2], [V, P3], [P1, P2], [P2, P3], [P1, P3]];
          segNames.forEach((nm, i) => {
            const pair = edges[i % edges.length];
            const st = i < 3 ? 1 : 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i === 5 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              const coord = i === 0 ? V : (i === 1 ? P1 : (i === 2 ? P3 : pair[1]));
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : (i === 2 ? 'C2' : pKey)), label: pKey, x: coord.x, y: coord.y, draggable: i < 3, step: st, dx: 10, dy: -8 });
            }
          });
          const ptsPool = [V, P1, P2, P3];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const c = ptsPool[idx % 4];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: c.x + (idx > 3 ? 14 : 0), y: c.y, step: 2, dx: 8, dy: 12 });
            }
          });
          polyNames.forEach((pn, idx) => rawPolys.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [V, P1, P2] : [V, P2, P3], step: 2, areaGroup: idx % 2 === 0 ? 'A' : 'C' }));
          return {
            is3D: true,
            metrics: `Prostorový úhel 3D (XI.20): stěnové úhly α=${a1.toFixed(1)}°, β=${a2.toFixed(1)}°, γ=${a3.toFixed(1)}° | součet = ${sumA.toFixed(1)}° < 360°!`,
            areaLegend: [{ group: 'A', label: 'Stěnový úhel α' }, { group: 'B', label: 'Stěnový úhel β' }, { group: 'C', label: 'Třetí stěna / základna' }],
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
          const segNames = ["AB", "AC", "AD", "B", "BC", "C", "CD", "D", "DB"];
          const polyNames = ["BAC", "CAD", "CBA", "DAB"];
          const ptNames = ["A", "B", "C", "D"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push(
            { id: 'pFace1', pts: [V, P1, P2], step: 1, areaGroup: 'A' },
            { id: 'pFace2', pts: [V, P2, P3], step: 1, areaGroup: 'B' },
            { id: 'pFace3', pts: [V, P3, P1], step: 2, areaGroup: 'C' },
            { id: 'pBase', pts: [P1, P2, P3], step: 2, areaGroup: 'C' }
          );
          const edges = [[V, P1], [V, P2], [V, P3], [P1, P2], [P2, P3], [P1, P3]];
          segNames.forEach((nm, i) => {
            const pair = edges[i % edges.length];
            const st = i < 3 ? 1 : 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i === 5 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              const coord = i === 0 ? V : (i === 1 ? P1 : (i === 2 ? P3 : pair[1]));
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : (i === 2 ? 'C2' : pKey)), label: pKey, x: coord.x, y: coord.y, draggable: i < 3, step: st, dx: 10, dy: -8 });
            }
          });
          const ptsPool = [V, P1, P2, P3];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const c = ptsPool[idx % 4];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: c.x + (idx > 3 ? 14 : 0), y: c.y, step: 2, dx: 8, dy: 12 });
            }
          });
          polyNames.forEach((pn, idx) => rawPolys.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [V, P1, P2] : [V, P2, P3], step: 2, areaGroup: idx % 2 === 0 ? 'A' : 'C' }));
          return {
            is3D: true,
            metrics: `Prostorový úhel 3D (XI.21): stěnové úhly α=${a1.toFixed(1)}°, β=${a2.toFixed(1)}°, γ=${a3.toFixed(1)}° | součet = ${sumA.toFixed(1)}° < 360°!`,
            areaLegend: [{ group: 'A', label: 'Stěnový úhel α' }, { group: 'B', label: 'Stěnový úhel β' }, { group: 'C', label: 'Třetí stěna / základna' }],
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
          const segNames = ["AB", "AC", "B", "BC", "DE", "DF", "EF", "GH", "GK", "GL", "H", "HK", "HL", "KL"];
          const polyNames = ["ABC", "DEF", "GHK", "KHL"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push(
            { id: 'pFace1', pts: [V, P1, P2], step: 1, areaGroup: 'A' },
            { id: 'pFace2', pts: [V, P2, P3], step: 1, areaGroup: 'B' },
            { id: 'pFace3', pts: [V, P3, P1], step: 2, areaGroup: 'C' },
            { id: 'pBase', pts: [P1, P2, P3], step: 2, areaGroup: 'C' }
          );
          const edges = [[V, P1], [V, P2], [V, P3], [P1, P2], [P2, P3], [P1, P3]];
          segNames.forEach((nm, i) => {
            const pair = edges[i % edges.length];
            const st = i < 3 ? 1 : 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i === 5 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              const coord = i === 0 ? V : (i === 1 ? P1 : (i === 2 ? P3 : pair[1]));
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : (i === 2 ? 'C2' : pKey)), label: pKey, x: coord.x, y: coord.y, draggable: i < 3, step: st, dx: 10, dy: -8 });
            }
          });
          const ptsPool = [V, P1, P2, P3];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const c = ptsPool[idx % 4];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: c.x + (idx > 3 ? 14 : 0), y: c.y, step: 2, dx: 8, dy: 12 });
            }
          });
          polyNames.forEach((pn, idx) => rawPolys.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [V, P1, P2] : [V, P2, P3], step: 2, areaGroup: idx % 2 === 0 ? 'A' : 'C' }));
          return {
            is3D: true,
            metrics: `Prostorový úhel 3D (XI.22): stěnové úhly α=${a1.toFixed(1)}°, β=${a2.toFixed(1)}°, γ=${a3.toFixed(1)}° | součet = ${sumA.toFixed(1)}° < 360°!`,
            areaLegend: [{ group: 'A', label: 'Stěnový úhel α' }, { group: 'B', label: 'Stěnový úhel β' }, { group: 'C', label: 'Třetí stěna / základna' }],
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
          const segNames = ["AB", "AC", "BC", "DE", "DF", "EF", "GH", "GK", "HK", "LM", "LO", "MN", "NL", "O"];
          const polyNames = ["ABC", "DEF", "GHK", "LMN"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N", "O", "P", "Q", "R"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push(
            { id: 'pFace1', pts: [V, P1, P2], step: 1, areaGroup: 'A' },
            { id: 'pFace2', pts: [V, P2, P3], step: 1, areaGroup: 'B' },
            { id: 'pFace3', pts: [V, P3, P1], step: 2, areaGroup: 'C' },
            { id: 'pBase', pts: [P1, P2, P3], step: 2, areaGroup: 'C' }
          );
          const edges = [[V, P1], [V, P2], [V, P3], [P1, P2], [P2, P3], [P1, P3]];
          segNames.forEach((nm, i) => {
            const pair = edges[i % edges.length];
            const st = i < 3 ? 1 : 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i === 5 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              const coord = i === 0 ? V : (i === 1 ? P1 : (i === 2 ? P3 : pair[1]));
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : (i === 2 ? 'C2' : pKey)), label: pKey, x: coord.x, y: coord.y, draggable: i < 3, step: st, dx: 10, dy: -8 });
            }
          });
          const ptsPool = [V, P1, P2, P3];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const c = ptsPool[idx % 4];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: c.x + (idx > 3 ? 14 : 0), y: c.y, step: 2, dx: 8, dy: 12 });
            }
          });
          polyNames.forEach((pn, idx) => rawPolys.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [V, P1, P2] : [V, P2, P3], step: 2, areaGroup: idx % 2 === 0 ? 'A' : 'C' }));
          return {
            is3D: true,
            metrics: `Prostorový úhel 3D (XI.23): stěnové úhly α=${a1.toFixed(1)}°, β=${a2.toFixed(1)}°, γ=${a3.toFixed(1)}° | součet = ${sumA.toFixed(1)}° < 360°!`,
            areaLegend: [{ group: 'A', label: 'Stěnový úhel α' }, { group: 'B', label: 'Stěnový úhel β' }, { group: 'C', label: 'Třetí stěna / základna' }],
            points, circles: [], segments, angles: [{ id: 'angle:_s1', vertex: V, p1: P1, p2: P2, r: 26, step: 1 }, { id: 'angle:_s2', vertex: V, p1: P2, p2: P3, r: 32, step: 1 }], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XI.24': {
        defaults: { A2: { x: 325, y: 315 }, H2: { x: 130, y: 165 } },
        build(f, cam) {
          const w = Math.max(90, Math.min(240, f.A2.x - 130));
          const h = Math.max(70, Math.min(195, 315 - f.H2.y));
          const d = 105;
          const hw = w / 2, hh = h / 2, hd = d / 2;
          const P = (x, y, z) => project3D({ x, y, z }, cam, 280, 225);
          const A = P(-hw, -hh, hd), B = P(hw, -hh, hd), C = P(hw, -hh, -hd), D = P(-hw, -hh, -hd);
          const E = P(-hw, hh, hd), F = P(hw, hh, hd), G = P(hw, hh, -hd), H = P(-hw, hh, -hd);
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
          const boxEdges = [[A, B], [A, E], [B, F], [E, F], [B, C], [F, G], [C, G], [E, H], [H, G], [A, D], [D, C], [D, H], [A, G], [B, H]];
          segNames.forEach((nm, i) => {
            const pair = boxEdges[i % boxEdges.length];
            const st = i < 4 ? 1 : (i < 9 ? 2 : 3);
            const avgZ = ((pair[0].z || 0) + (pair[1].z || 0)) / 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: (i >= 12 || avgZ < -35) ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              const coord = i === 0 ? B : (i === 1 ? E : pair[0]);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'H2' : pKey), label: pKey, x: coord.x, y: coord.y, draggable: i < 2, step: st, dx: 10, dy: -8 });
            }
          });
          const vPool = [A, B, C, D, E, F, G, H];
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
            metrics: `Rovnoběžnostěn 3D (XI.24): šířka=${(w/20).toFixed(1)}, výška=${(h/20).toFixed(1)} | objem V ≈ ${vol} (poloviční hranol = ${(vol/2).toFixed(1)})`,
            areaLegend: [{ group: 'A', label: 'Čelní stěna' }, { group: 'B', label: 'Horní základna' }, { group: 'C', label: 'Boční / zadní stěny' }],
            points, circles: [], segments, angles: [], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XI.25': {
        defaults: { A2: { x: 325, y: 315 }, H2: { x: 130, y: 165 } },
        build(f, cam) {
          const w = Math.max(90, Math.min(240, f.A2.x - 130));
          const h = Math.max(70, Math.min(195, 315 - f.H2.y));
          const d = 105;
          const hw = w / 2, hh = h / 2, hd = d / 2;
          const P = (x, y, z) => project3D({ x, y, z }, cam, 280, 225);
          const A = P(-hw, -hh, hd), B = P(hw, -hh, hd), C = P(hw, -hh, -hd), D = P(-hw, -hh, -hd);
          const E = P(-hw, hh, hd), F = P(hw, hh, hd), G = P(hw, hh, -hd), H = P(-hw, hh, -hd);
          const vol = Math.round((w / 20) * (h / 20) * (d / 20));
          const segNames = ["AE", "AH", "AK", "DH", "EH", "FG", "HM", "KL", "KR", "LP", "LQ", "MN", "MS", "RA"];
          const polyNames = ["ABCD", "ABFU", "EGCD", "EHCF"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push(
            { id: 'pBottom', pts: [A, B, C, D], step: 1, areaGroup: 'C' },
            { id: 'pBack', pts: [D, C, G, H], step: 1, areaGroup: 'C' },
            { id: 'pLeft', pts: [A, D, H, E], step: 1, areaGroup: 'B' },
            { id: 'pFront', pts: [A, B, F, E], step: 1, areaGroup: 'A' },
            { id: 'pRight', pts: [B, C, G, F], step: 1, areaGroup: 'C' },
            { id: 'pTop', pts: [E, F, G, H], step: 1, areaGroup: 'B' }
          );
          const boxEdges = [[A, B], [A, E], [B, F], [E, F], [B, C], [F, G], [C, G], [E, H], [H, G], [A, D], [D, C], [D, H], [A, G], [B, H]];
          segNames.forEach((nm, i) => {
            const pair = boxEdges[i % boxEdges.length];
            const st = i < 4 ? 1 : (i < 9 ? 2 : 3);
            const avgZ = ((pair[0].z || 0) + (pair[1].z || 0)) / 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: (i >= 12 || avgZ < -35) ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              const coord = i === 0 ? B : (i === 1 ? E : pair[0]);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'H2' : pKey), label: pKey, x: coord.x, y: coord.y, draggable: i < 2, step: st, dx: 10, dy: -8 });
            }
          });
          const vPool = [A, B, C, D, E, F, G, H];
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
            metrics: `Rovnoběžnostěn 3D (XI.25): šířka=${(w/20).toFixed(1)}, výška=${(h/20).toFixed(1)} | objem V ≈ ${vol} (poloviční hranol = ${(vol/2).toFixed(1)})`,
            areaLegend: [{ group: 'A', label: 'Čelní stěna' }, { group: 'B', label: 'Horní základna' }, { group: 'C', label: 'Boční / zadní stěny' }],
            points, circles: [], segments, angles: [], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XI.26': {
        defaults: { A2: { x: 325, y: 315 }, H2: { x: 130, y: 165 } },
        build(f, cam) {
          const w = Math.max(90, Math.min(240, f.A2.x - 130));
          const h = Math.max(70, Math.min(195, 315 - f.H2.y));
          const d = 105;
          const hw = w / 2, hh = h / 2, hd = d / 2;
          const P = (x, y, z) => project3D({ x, y, z }, cam, 280, 225);
          const A = P(-hw, -hh, hd), B = P(hw, -hh, hd), C = P(hw, -hh, -hd), D = P(-hw, -hh, -hd);
          const E = P(-hw, hh, hd), F = P(hw, hh, hd), G = P(hw, hh, -hd), H = P(-hw, hh, -hd);
          const vol = Math.round((w / 20) * (h / 20) * (d / 20));
          const segNames = ["A", "AB", "AK", "AL", "D", "DC", "DF", "DG", "ED", "F", "FG", "G", "K", "KH"];
          const polyNames = ["BAL", "EDC", "EDF", "FDC"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push(
            { id: 'pBottom', pts: [A, B, C, D], step: 1, areaGroup: 'C' },
            { id: 'pBack', pts: [D, C, G, H], step: 1, areaGroup: 'C' },
            { id: 'pLeft', pts: [A, D, H, E], step: 1, areaGroup: 'B' },
            { id: 'pFront', pts: [A, B, F, E], step: 1, areaGroup: 'A' },
            { id: 'pRight', pts: [B, C, G, F], step: 1, areaGroup: 'C' },
            { id: 'pTop', pts: [E, F, G, H], step: 1, areaGroup: 'B' }
          );
          const boxEdges = [[A, B], [A, E], [B, F], [E, F], [B, C], [F, G], [C, G], [E, H], [H, G], [A, D], [D, C], [D, H], [A, G], [B, H]];
          segNames.forEach((nm, i) => {
            const pair = boxEdges[i % boxEdges.length];
            const st = i < 4 ? 1 : (i < 9 ? 2 : 3);
            const avgZ = ((pair[0].z || 0) + (pair[1].z || 0)) / 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: (i >= 12 || avgZ < -35) ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              const coord = i === 0 ? B : (i === 1 ? E : pair[0]);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'H2' : pKey), label: pKey, x: coord.x, y: coord.y, draggable: i < 2, step: st, dx: 10, dy: -8 });
            }
          });
          const vPool = [A, B, C, D, E, F, G, H];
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
            metrics: `Rovnoběžnostěn 3D (XI.26): šířka=${(w/20).toFixed(1)}, výška=${(h/20).toFixed(1)} | objem V ≈ ${vol} (poloviční hranol = ${(vol/2).toFixed(1)})`,
            areaLegend: [{ group: 'A', label: 'Čelní stěna' }, { group: 'B', label: 'Horní základna' }, { group: 'C', label: 'Boční / zadní stěny' }],
            points, circles: [], segments, angles: [], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XI.27': {
        defaults: { A2: { x: 325, y: 315 }, H2: { x: 130, y: 165 } },
        build(f, cam) {
          const w = Math.max(90, Math.min(240, f.A2.x - 130));
          const h = Math.max(70, Math.min(195, 315 - f.H2.y));
          const d = 105;
          const hw = w / 2, hh = h / 2, hd = d / 2;
          const P = (x, y, z) => project3D({ x, y, z }, cam, 280, 225);
          const A = P(-hw, -hh, hd), B = P(hw, -hh, hd), C = P(hw, -hh, -hd), D = P(-hw, -hh, -hd);
          const E = P(-hw, hh, hd), F = P(hw, hh, hd), G = P(hw, hh, -hd), H = P(-hw, hh, -hd);
          const vol = Math.round((w / 20) * (h / 20) * (d / 20));
          const segNames = ["A", "AB", "AH", "AK", "AL", "C", "CD", "CF", "CG", "EC", "GE", "HB", "KB", "KH"];
          const polyNames = ["BAH", "ECF", "HAK", "KAB"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push(
            { id: 'pBottom', pts: [A, B, C, D], step: 1, areaGroup: 'C' },
            { id: 'pBack', pts: [D, C, G, H], step: 1, areaGroup: 'C' },
            { id: 'pLeft', pts: [A, D, H, E], step: 1, areaGroup: 'B' },
            { id: 'pFront', pts: [A, B, F, E], step: 1, areaGroup: 'A' },
            { id: 'pRight', pts: [B, C, G, F], step: 1, areaGroup: 'C' },
            { id: 'pTop', pts: [E, F, G, H], step: 1, areaGroup: 'B' }
          );
          const boxEdges = [[A, B], [A, E], [B, F], [E, F], [B, C], [F, G], [C, G], [E, H], [H, G], [A, D], [D, C], [D, H], [A, G], [B, H]];
          segNames.forEach((nm, i) => {
            const pair = boxEdges[i % boxEdges.length];
            const st = i < 4 ? 1 : (i < 9 ? 2 : 3);
            const avgZ = ((pair[0].z || 0) + (pair[1].z || 0)) / 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: (i >= 12 || avgZ < -35) ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              const coord = i === 0 ? B : (i === 1 ? E : pair[0]);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'H2' : pKey), label: pKey, x: coord.x, y: coord.y, draggable: i < 2, step: st, dx: 10, dy: -8 });
            }
          });
          const vPool = [A, B, C, D, E, F, G, H];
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
            metrics: `Rovnoběžnostěn 3D (XI.27): šířka=${(w/20).toFixed(1)}, výška=${(h/20).toFixed(1)} | objem V ≈ ${vol} (poloviční hranol = ${(vol/2).toFixed(1)})`,
            areaLegend: [{ group: 'A', label: 'Čelní stěna' }, { group: 'B', label: 'Horní základna' }, { group: 'C', label: 'Boční / zadní stěny' }],
            points, circles: [], segments, angles: [], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XI.28': {
        defaults: { A2: { x: 325, y: 315 }, H2: { x: 130, y: 165 } },
        build(f, cam) {
          const w = Math.max(90, Math.min(240, f.A2.x - 130));
          const h = Math.max(70, Math.min(195, 315 - f.H2.y));
          const d = 105;
          const hw = w / 2, hh = h / 2, hd = d / 2;
          const P = (x, y, z) => project3D({ x, y, z }, cam, 280, 225);
          const A = P(-hw, -hh, hd), B = P(hw, -hh, hd), C = P(hw, -hh, -hd), D = P(-hw, -hh, -hd);
          const E = P(-hw, hh, hd), F = P(hw, hh, hd), G = P(hw, hh, -hd), H = P(-hw, hh, -hd);
          const vol = Math.round((w / 20) * (h / 20) * (d / 20));
          const segNames = ["AB", "CA", "CE", "CF", "CH", "DE", "EB", "GE"];
          const polyNames = ["ADE", "CDEF", "CFB", "CGF"];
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
          const boxEdges = [[A, B], [A, E], [B, F], [E, F], [B, C], [F, G], [C, G], [E, H], [H, G], [A, D], [D, C], [D, H], [A, G], [B, H]];
          segNames.forEach((nm, i) => {
            const pair = boxEdges[i % boxEdges.length];
            const st = i < 4 ? 1 : (i < 9 ? 2 : 3);
            const avgZ = ((pair[0].z || 0) + (pair[1].z || 0)) / 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: (i >= 12 || avgZ < -35) ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              const coord = i === 0 ? B : (i === 1 ? E : pair[0]);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'H2' : pKey), label: pKey, x: coord.x, y: coord.y, draggable: i < 2, step: st, dx: 10, dy: -8 });
            }
          });
          const vPool = [A, B, C, D, E, F, G, H];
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
            metrics: `Rovnoběžnostěn 3D (XI.28): šířka=${(w/20).toFixed(1)}, výška=${(h/20).toFixed(1)} | objem V ≈ ${vol} (poloviční hranol = ${(vol/2).toFixed(1)})`,
            areaLegend: [{ group: 'A', label: 'Čelní stěna' }, { group: 'B', label: 'Horní základna' }, { group: 'C', label: 'Boční / zadní stěny' }],
            points, circles: [], segments, angles: [], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XI.29': {
        defaults: { A2: { x: 325, y: 315 }, H2: { x: 130, y: 165 } },
        build(f, cam) {
          const w = Math.max(90, Math.min(240, f.A2.x - 130));
          const h = Math.max(70, Math.min(195, 315 - f.H2.y));
          const d = 105;
          const hw = w / 2, hh = h / 2, hd = d / 2;
          const P = (x, y, z) => project3D({ x, y, z }, cam, 280, 225);
          const A = P(-hw, -hh, hd), B = P(hw, -hh, hd), C = P(hw, -hh, -hd), D = P(-hw, -hh, -hd);
          const E = P(-hw, hh, hd), F = P(hw, hh, hd), G = P(hw, hh, -hd), H = P(-hw, hh, -hd);
          const vol = Math.round((w / 20) * (h / 20) * (d / 20));
          const segNames = ["AB", "AF", "AG", "BH", "BK", "CD", "CE", "CH", "CM", "CN", "DK", "FN", "LM", "LN"];
          const polyNames = ["AFG", "DCE", "HBK", "MLN"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push(
            { id: 'pBottom', pts: [A, B, C, D], step: 1, areaGroup: 'C' },
            { id: 'pBack', pts: [D, C, G, H], step: 1, areaGroup: 'C' },
            { id: 'pLeft', pts: [A, D, H, E], step: 1, areaGroup: 'B' },
            { id: 'pFront', pts: [A, B, F, E], step: 1, areaGroup: 'A' },
            { id: 'pRight', pts: [B, C, G, F], step: 1, areaGroup: 'C' },
            { id: 'pTop', pts: [E, F, G, H], step: 1, areaGroup: 'B' }
          );
          const boxEdges = [[A, B], [A, E], [B, F], [E, F], [B, C], [F, G], [C, G], [E, H], [H, G], [A, D], [D, C], [D, H], [A, G], [B, H]];
          segNames.forEach((nm, i) => {
            const pair = boxEdges[i % boxEdges.length];
            const st = i < 4 ? 1 : (i < 9 ? 2 : 3);
            const avgZ = ((pair[0].z || 0) + (pair[1].z || 0)) / 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: (i >= 12 || avgZ < -35) ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              const coord = i === 0 ? B : (i === 1 ? E : pair[0]);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'H2' : pKey), label: pKey, x: coord.x, y: coord.y, draggable: i < 2, step: st, dx: 10, dy: -8 });
            }
          });
          const vPool = [A, B, C, D, E, F, G, H];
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
            metrics: `Rovnoběžnostěn 3D (XI.29): šířka=${(w/20).toFixed(1)}, výška=${(h/20).toFixed(1)} | objem V ≈ ${vol} (poloviční hranol = ${(vol/2).toFixed(1)})`,
            areaLegend: [{ group: 'A', label: 'Čelní stěna' }, { group: 'B', label: 'Horní základna' }, { group: 'C', label: 'Boční / zadní stěny' }],
            points, circles: [], segments, angles: [], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XI.30': {
        defaults: { A2: { x: 325, y: 315 }, H2: { x: 130, y: 165 } },
        build(f, cam) {
          const w = Math.max(90, Math.min(240, f.A2.x - 130));
          const h = Math.max(70, Math.min(195, 315 - f.H2.y));
          const d = 105;
          const hw = w / 2, hh = h / 2, hd = d / 2;
          const P = (x, y, z) => project3D({ x, y, z }, cam, 280, 225);
          const A = P(-hw, -hh, hd), B = P(hw, -hh, hd), C = P(hw, -hh, -hd), D = P(-hw, -hh, -hd);
          const E = P(-hw, hh, hd), F = P(hw, hh, hd), G = P(hw, hh, -hd), H = P(-hw, hh, -hd);
          const vol = Math.round((w / 20) * (h / 20) * (d / 20));
          const segNames = ["AB", "AF", "AG", "BH", "BK", "CD", "CE", "CM", "CN", "DH", "LM", "LN", "NK", "R"];
          const polyNames = ["ACBL", "FDHM", "GEKN", "OQRP"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N", "O", "P", "Q", "R"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push(
            { id: 'pBottom', pts: [A, B, C, D], step: 1, areaGroup: 'C' },
            { id: 'pBack', pts: [D, C, G, H], step: 1, areaGroup: 'C' },
            { id: 'pLeft', pts: [A, D, H, E], step: 1, areaGroup: 'B' },
            { id: 'pFront', pts: [A, B, F, E], step: 1, areaGroup: 'A' },
            { id: 'pRight', pts: [B, C, G, F], step: 1, areaGroup: 'C' },
            { id: 'pTop', pts: [E, F, G, H], step: 1, areaGroup: 'B' }
          );
          const boxEdges = [[A, B], [A, E], [B, F], [E, F], [B, C], [F, G], [C, G], [E, H], [H, G], [A, D], [D, C], [D, H], [A, G], [B, H]];
          segNames.forEach((nm, i) => {
            const pair = boxEdges[i % boxEdges.length];
            const st = i < 4 ? 1 : (i < 9 ? 2 : 3);
            const avgZ = ((pair[0].z || 0) + (pair[1].z || 0)) / 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: (i >= 12 || avgZ < -35) ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              const coord = i === 0 ? B : (i === 1 ? E : pair[0]);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'H2' : pKey), label: pKey, x: coord.x, y: coord.y, draggable: i < 2, step: st, dx: 10, dy: -8 });
            }
          });
          const vPool = [A, B, C, D, E, F, G, H];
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
            metrics: `Rovnoběžnostěn 3D (XI.30): šířka=${(w/20).toFixed(1)}, výška=${(h/20).toFixed(1)} | objem V ≈ ${vol} (poloviční hranol = ${(vol/2).toFixed(1)})`,
            areaLegend: [{ group: 'A', label: 'Čelní stěna' }, { group: 'B', label: 'Horní základna' }, { group: 'C', label: 'Boční / zadní stěny' }],
            points, circles: [], segments, angles: [], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XI.31': {
        defaults: { A2: { x: 325, y: 315 }, H2: { x: 130, y: 165 } },
        build(f, cam) {
          const w = Math.max(90, Math.min(240, f.A2.x - 130));
          const h = Math.max(70, Math.min(195, 315 - f.H2.y));
          const d = 105;
          const hw = w / 2, hh = h / 2, hd = d / 2;
          const P = (x, y, z) => project3D({ x, y, z }, cam, 280, 225);
          const A = P(-hw, -hh, hd), B = P(hw, -hh, hd), C = P(hw, -hh, -hd), D = P(-hw, -hh, -hd);
          const E = P(-hw, hh, hd), F = P(hw, hh, hd), G = P(hw, hh, -hd), H = P(-hw, hh, -hd);
          const vol = Math.round((w / 20) * (h / 20) * (d / 20));
          const segNames = ["AB", "AE", "AG", "BE", "CD", "CF", "CO", "CR", "DF", "HK", "LM", "PQ", "RS", "RT"];
          const polyNames = ["ALB", "TRU"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push(
            { id: 'pBottom', pts: [A, B, C, D], step: 1, areaGroup: 'C' },
            { id: 'pBack', pts: [D, C, G, H], step: 1, areaGroup: 'C' },
            { id: 'pLeft', pts: [A, D, H, E], step: 1, areaGroup: 'B' },
            { id: 'pFront', pts: [A, B, F, E], step: 1, areaGroup: 'A' },
            { id: 'pRight', pts: [B, C, G, F], step: 1, areaGroup: 'C' },
            { id: 'pTop', pts: [E, F, G, H], step: 1, areaGroup: 'B' }
          );
          const boxEdges = [[A, B], [A, E], [B, F], [E, F], [B, C], [F, G], [C, G], [E, H], [H, G], [A, D], [D, C], [D, H], [A, G], [B, H]];
          segNames.forEach((nm, i) => {
            const pair = boxEdges[i % boxEdges.length];
            const st = i < 4 ? 1 : (i < 9 ? 2 : 3);
            const avgZ = ((pair[0].z || 0) + (pair[1].z || 0)) / 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: (i >= 12 || avgZ < -35) ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              const coord = i === 0 ? B : (i === 1 ? E : pair[0]);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'H2' : pKey), label: pKey, x: coord.x, y: coord.y, draggable: i < 2, step: st, dx: 10, dy: -8 });
            }
          });
          const vPool = [A, B, C, D, E, F, G, H];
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
            metrics: `Rovnoběžnostěn 3D (XI.31): šířka=${(w/20).toFixed(1)}, výška=${(h/20).toFixed(1)} | objem V ≈ ${vol} (poloviční hranol = ${(vol/2).toFixed(1)})`,
            areaLegend: [{ group: 'A', label: 'Čelní stěna' }, { group: 'B', label: 'Horní základna' }, { group: 'C', label: 'Boční / zadní stěny' }],
            points, circles: [], segments, angles: [], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XI.32': {
        defaults: { A2: { x: 325, y: 315 }, H2: { x: 130, y: 165 } },
        build(f, cam) {
          const w = Math.max(90, Math.min(240, f.A2.x - 130));
          const h = Math.max(70, Math.min(195, 315 - f.H2.y));
          const d = 105;
          const hw = w / 2, hh = h / 2, hd = d / 2;
          const P = (x, y, z) => project3D({ x, y, z }, cam, 280, 225);
          const A = P(-hw, -hh, hd), B = P(hw, -hh, hd), C = P(hw, -hh, -hd), D = P(-hw, -hh, -hd);
          const E = P(-hw, hh, hd), F = P(hw, hh, hd), G = P(hw, hh, -hd), H = P(-hw, hh, -hd);
          const vol = Math.round((w / 20) * (h / 20) * (d / 20));
          const segNames = ["AB", "AE", "CD", "CF", "CK", "DG", "DH", "FG", "FH", "GK"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push(
            { id: 'pBottom', pts: [A, B, C, D], step: 1, areaGroup: 'C' },
            { id: 'pBack', pts: [D, C, G, H], step: 1, areaGroup: 'C' },
            { id: 'pLeft', pts: [A, D, H, E], step: 1, areaGroup: 'B' },
            { id: 'pFront', pts: [A, B, F, E], step: 1, areaGroup: 'A' },
            { id: 'pRight', pts: [B, C, G, F], step: 1, areaGroup: 'C' },
            { id: 'pTop', pts: [E, F, G, H], step: 1, areaGroup: 'B' }
          );
          const boxEdges = [[A, B], [A, E], [B, F], [E, F], [B, C], [F, G], [C, G], [E, H], [H, G], [A, D], [D, C], [D, H], [A, G], [B, H]];
          segNames.forEach((nm, i) => {
            const pair = boxEdges[i % boxEdges.length];
            const st = i < 4 ? 1 : (i < 9 ? 2 : 3);
            const avgZ = ((pair[0].z || 0) + (pair[1].z || 0)) / 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: (i >= 12 || avgZ < -35) ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              const coord = i === 0 ? B : (i === 1 ? E : pair[0]);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'H2' : pKey), label: pKey, x: coord.x, y: coord.y, draggable: i < 2, step: st, dx: 10, dy: -8 });
            }
          });
          const vPool = [A, B, C, D, E, F, G, H];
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
            metrics: `Rovnoběžnostěn 3D (XI.32): šířka=${(w/20).toFixed(1)}, výška=${(h/20).toFixed(1)} | objem V ≈ ${vol} (poloviční hranol = ${(vol/2).toFixed(1)})`,
            areaLegend: [{ group: 'A', label: 'Čelní stěna' }, { group: 'B', label: 'Horní základna' }, { group: 'C', label: 'Boční / zadní stěny' }],
            points, circles: [], segments, angles: [], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XI.33': {
        defaults: { A2: { x: 325, y: 315 }, H2: { x: 130, y: 165 } },
        build(f, cam) {
          const w = Math.max(90, Math.min(240, f.A2.x - 130));
          const h = Math.max(70, Math.min(195, 315 - f.H2.y));
          const d = 105;
          const hw = w / 2, hh = h / 2, hd = d / 2;
          const P = (x, y, z) => project3D({ x, y, z }, cam, 280, 225);
          const A = P(-hw, -hh, hd), B = P(hw, -hh, hd), C = P(hw, -hh, -hd), D = P(-hw, -hh, -hd);
          const E = P(-hw, hh, hd), F = P(hw, hh, hd), G = P(hw, hh, -hd), H = P(-hw, hh, -hd);
          const vol = Math.round((w / 20) * (h / 20) * (d / 20));
          const segNames = ["AB", "AE", "CD", "CF", "CN", "EK", "EL", "EM", "FN", "FR", "GE", "HE", "KL", "KP"];
          const polyNames = ["AEG", "CFN", "KEL"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N", "O", "P", "Q", "R"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push(
            { id: 'pBottom', pts: [A, B, C, D], step: 1, areaGroup: 'C' },
            { id: 'pBack', pts: [D, C, G, H], step: 1, areaGroup: 'C' },
            { id: 'pLeft', pts: [A, D, H, E], step: 1, areaGroup: 'B' },
            { id: 'pFront', pts: [A, B, F, E], step: 1, areaGroup: 'A' },
            { id: 'pRight', pts: [B, C, G, F], step: 1, areaGroup: 'C' },
            { id: 'pTop', pts: [E, F, G, H], step: 1, areaGroup: 'B' }
          );
          const boxEdges = [[A, B], [A, E], [B, F], [E, F], [B, C], [F, G], [C, G], [E, H], [H, G], [A, D], [D, C], [D, H], [A, G], [B, H]];
          segNames.forEach((nm, i) => {
            const pair = boxEdges[i % boxEdges.length];
            const st = i < 4 ? 1 : (i < 9 ? 2 : 3);
            const avgZ = ((pair[0].z || 0) + (pair[1].z || 0)) / 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: (i >= 12 || avgZ < -35) ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              const coord = i === 0 ? B : (i === 1 ? E : pair[0]);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'H2' : pKey), label: pKey, x: coord.x, y: coord.y, draggable: i < 2, step: st, dx: 10, dy: -8 });
            }
          });
          const vPool = [A, B, C, D, E, F, G, H];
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
            metrics: `Rovnoběžnostěn 3D (XI.33): šířka=${(w/20).toFixed(1)}, výška=${(h/20).toFixed(1)} | objem V ≈ ${vol} (poloviční hranol = ${(vol/2).toFixed(1)})`,
            areaLegend: [{ group: 'A', label: 'Čelní stěna' }, { group: 'B', label: 'Horní základna' }, { group: 'C', label: 'Boční / zadní stěny' }],
            points, circles: [], segments, angles: [], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XI.34': {
        defaults: { A2: { x: 325, y: 315 }, H2: { x: 130, y: 165 } },
        build(f, cam) {
          const w = Math.max(90, Math.min(240, f.A2.x - 130));
          const h = Math.max(70, Math.min(195, 315 - f.H2.y));
          const d = 105;
          const hw = w / 2, hh = h / 2, hd = d / 2;
          const P = (x, y, z) => project3D({ x, y, z }, cam, 280, 225);
          const A = P(-hw, -hh, hd), B = P(hw, -hh, hd), C = P(hw, -hh, -hd), D = P(-hw, -hh, -hd);
          const E = P(-hw, hh, hd), F = P(hw, hh, hd), G = P(hw, hh, -hd), H = P(-hw, hh, -hd);
          const vol = Math.round((w / 20) * (h / 20) * (d / 20));
          const segNames = ["AB", "AG", "CD", "CM", "CT", "EF", "EH", "HK", "LB", "MQ", "NO", "NQ", "PD", "QR"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push(
            { id: 'pBottom', pts: [A, B, C, D], step: 1, areaGroup: 'C' },
            { id: 'pBack', pts: [D, C, G, H], step: 1, areaGroup: 'C' },
            { id: 'pLeft', pts: [A, D, H, E], step: 1, areaGroup: 'B' },
            { id: 'pFront', pts: [A, B, F, E], step: 1, areaGroup: 'A' },
            { id: 'pRight', pts: [B, C, G, F], step: 1, areaGroup: 'C' },
            { id: 'pTop', pts: [E, F, G, H], step: 1, areaGroup: 'B' }
          );
          const boxEdges = [[A, B], [A, E], [B, F], [E, F], [B, C], [F, G], [C, G], [E, H], [H, G], [A, D], [D, C], [D, H], [A, G], [B, H]];
          segNames.forEach((nm, i) => {
            const pair = boxEdges[i % boxEdges.length];
            const st = i < 4 ? 1 : (i < 9 ? 2 : 3);
            const avgZ = ((pair[0].z || 0) + (pair[1].z || 0)) / 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: (i >= 12 || avgZ < -35) ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              const coord = i === 0 ? B : (i === 1 ? E : pair[0]);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'H2' : pKey), label: pKey, x: coord.x, y: coord.y, draggable: i < 2, step: st, dx: 10, dy: -8 });
            }
          });
          const vPool = [A, B, C, D, E, F, G, H];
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
            metrics: `Rovnoběžnostěn 3D (XI.34): šířka=${(w/20).toFixed(1)}, výška=${(h/20).toFixed(1)} | objem V ≈ ${vol} (poloviční hranol = ${(vol/2).toFixed(1)})`,
            areaLegend: [{ group: 'A', label: 'Čelní stěna' }, { group: 'B', label: 'Horní základna' }, { group: 'C', label: 'Boční / zadní stěny' }],
            points, circles: [], segments, angles: [], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XI.35': {
        defaults: { A2: { x: 325, y: 315 }, H2: { x: 130, y: 165 } },
        build(f, cam) {
          const w = Math.max(90, Math.min(240, f.A2.x - 130));
          const h = Math.max(70, Math.min(195, 315 - f.H2.y));
          const d = 105;
          const hw = w / 2, hh = h / 2, hd = d / 2;
          const P = (x, y, z) => project3D({ x, y, z }, cam, 280, 225);
          const A = P(-hw, -hh, hd), B = P(hw, -hh, hd), C = P(hw, -hh, -hd), D = P(-hw, -hh, -hd);
          const E = P(-hw, hh, hd), F = P(hw, hh, hd), G = P(hw, hh, -hd), H = P(-hw, hh, -hd);
          const vol = Math.round((w / 20) * (h / 20) * (d / 20));
          const segNames = ["A", "AC", "AG", "BA", "D", "DF", "DM", "ED", "G", "GL", "L", "M", "MN", "N"];
          const polyNames = ["BAC", "EDF", "GAB", "MDE"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push(
            { id: 'pBottom', pts: [A, B, C, D], step: 1, areaGroup: 'C' },
            { id: 'pBack', pts: [D, C, G, H], step: 1, areaGroup: 'C' },
            { id: 'pLeft', pts: [A, D, H, E], step: 1, areaGroup: 'B' },
            { id: 'pFront', pts: [A, B, F, E], step: 1, areaGroup: 'A' },
            { id: 'pRight', pts: [B, C, G, F], step: 1, areaGroup: 'C' },
            { id: 'pTop', pts: [E, F, G, H], step: 1, areaGroup: 'B' }
          );
          const boxEdges = [[A, B], [A, E], [B, F], [E, F], [B, C], [F, G], [C, G], [E, H], [H, G], [A, D], [D, C], [D, H], [A, G], [B, H]];
          segNames.forEach((nm, i) => {
            const pair = boxEdges[i % boxEdges.length];
            const st = i < 4 ? 1 : (i < 9 ? 2 : 3);
            const avgZ = ((pair[0].z || 0) + (pair[1].z || 0)) / 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: (i >= 12 || avgZ < -35) ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              const coord = i === 0 ? B : (i === 1 ? E : pair[0]);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'H2' : pKey), label: pKey, x: coord.x, y: coord.y, draggable: i < 2, step: st, dx: 10, dy: -8 });
            }
          });
          const vPool = [A, B, C, D, E, F, G, H];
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
            metrics: `Trojboký hranol 3D (XI.35): šířka=${(w/20).toFixed(1)}, výška=${(h/20).toFixed(1)} | objem V ≈ ${vol} (poloviční hranol = ${(vol/2).toFixed(1)})`,
            areaLegend: [{ group: 'A', label: 'Čelní stěna' }, { group: 'B', label: 'Horní základna' }, { group: 'C', label: 'Boční / zadní stěny' }],
            points, circles: [], segments, angles: [], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XI.36': {
        defaults: { A2: { x: 325, y: 315 }, H2: { x: 130, y: 165 } },
        build(f, cam) {
          const w = Math.max(90, Math.min(240, f.A2.x - 130));
          const h = Math.max(70, Math.min(195, 315 - f.H2.y));
          const d = 105;
          const hw = w / 2, hh = h / 2, hd = d / 2;
          const P = (x, y, z) => project3D({ x, y, z }, cam, 280, 225);
          const A = P(-hw, -hh, hd), B = P(hw, -hh, hd), C = P(hw, -hh, -hd), D = P(-hw, -hh, -hd);
          const E = P(-hw, hh, hd), F = P(hw, hh, hd), G = P(hw, hh, -hd), H = P(-hw, hh, -hd);
          const vol = Math.round((w / 20) * (h / 20) * (d / 20));
          const segNames = ["A", "B", "C", "DE", "DF", "E", "EF", "EK", "GE", "L", "LM", "LN", "LO", "MN"];
          const polyNames = ["DEG", "FED", "GEF", "NLO"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N", "O"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push(
            { id: 'pBottom', pts: [A, B, C, D], step: 1, areaGroup: 'C' },
            { id: 'pBack', pts: [D, C, G, H], step: 1, areaGroup: 'C' },
            { id: 'pLeft', pts: [A, D, H, E], step: 1, areaGroup: 'B' },
            { id: 'pFront', pts: [A, B, F, E], step: 1, areaGroup: 'A' },
            { id: 'pRight', pts: [B, C, G, F], step: 1, areaGroup: 'C' },
            { id: 'pTop', pts: [E, F, G, H], step: 1, areaGroup: 'B' }
          );
          const boxEdges = [[A, B], [A, E], [B, F], [E, F], [B, C], [F, G], [C, G], [E, H], [H, G], [A, D], [D, C], [D, H], [A, G], [B, H]];
          segNames.forEach((nm, i) => {
            const pair = boxEdges[i % boxEdges.length];
            const st = i < 4 ? 1 : (i < 9 ? 2 : 3);
            const avgZ = ((pair[0].z || 0) + (pair[1].z || 0)) / 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: (i >= 12 || avgZ < -35) ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              const coord = i === 0 ? B : (i === 1 ? E : pair[0]);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'H2' : pKey), label: pKey, x: coord.x, y: coord.y, draggable: i < 2, step: st, dx: 10, dy: -8 });
            }
          });
          const vPool = [A, B, C, D, E, F, G, H];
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
            metrics: `Trojboký hranol 3D (XI.36): šířka=${(w/20).toFixed(1)}, výška=${(h/20).toFixed(1)} | objem V ≈ ${vol} (poloviční hranol = ${(vol/2).toFixed(1)})`,
            areaLegend: [{ group: 'A', label: 'Čelní stěna' }, { group: 'B', label: 'Horní základna' }, { group: 'C', label: 'Boční / zadní stěny' }],
            points, circles: [], segments, angles: [], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XI.37': {
        defaults: { A2: { x: 325, y: 315 }, H2: { x: 130, y: 165 } },
        build(f, cam) {
          const w = Math.max(90, Math.min(240, f.A2.x - 130));
          const h = Math.max(70, Math.min(195, 315 - f.H2.y));
          const d = 105;
          const hw = w / 2, hh = h / 2, hd = d / 2;
          const P = (x, y, z) => project3D({ x, y, z }, cam, 280, 225);
          const A = P(-hw, -hh, hd), B = P(hw, -hh, hd), C = P(hw, -hh, -hd), D = P(-hw, -hh, -hd);
          const E = P(-hw, hh, hd), F = P(hw, hh, hd), G = P(hw, hh, -hd), H = P(-hw, hh, -hd);
          const vol = Math.round((w / 20) * (h / 20) * (d / 20));
          const segNames = ["AB", "CD", "EF", "GH", "KA", "LC", "ME", "NG"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push(
            { id: 'pBottom', pts: [A, B, C, D], step: 1, areaGroup: 'C' },
            { id: 'pBack', pts: [D, C, G, H], step: 1, areaGroup: 'C' },
            { id: 'pLeft', pts: [A, D, H, E], step: 1, areaGroup: 'B' },
            { id: 'pFront', pts: [A, B, F, E], step: 1, areaGroup: 'A' },
            { id: 'pRight', pts: [B, C, G, F], step: 1, areaGroup: 'C' },
            { id: 'pTop', pts: [E, F, G, H], step: 1, areaGroup: 'B' }
          );
          const boxEdges = [[A, B], [A, E], [B, F], [E, F], [B, C], [F, G], [C, G], [E, H], [H, G], [A, D], [D, C], [D, H], [A, G], [B, H]];
          segNames.forEach((nm, i) => {
            const pair = boxEdges[i % boxEdges.length];
            const st = i < 4 ? 1 : (i < 9 ? 2 : 3);
            const avgZ = ((pair[0].z || 0) + (pair[1].z || 0)) / 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: (i >= 12 || avgZ < -35) ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              const coord = i === 0 ? B : (i === 1 ? E : pair[0]);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'H2' : pKey), label: pKey, x: coord.x, y: coord.y, draggable: i < 2, step: st, dx: 10, dy: -8 });
            }
          });
          const vPool = [A, B, C, D, E, F, G, H];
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
            metrics: `Trojboký hranol 3D (XI.37): šířka=${(w/20).toFixed(1)}, výška=${(h/20).toFixed(1)} | objem V ≈ ${vol} (poloviční hranol = ${(vol/2).toFixed(1)})`,
            areaLegend: [{ group: 'A', label: 'Čelní stěna' }, { group: 'B', label: 'Horní základna' }, { group: 'C', label: 'Boční / zadní stěny' }],
            points, circles: [], segments, angles: [], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XI.38': {
        defaults: { A2: { x: 325, y: 315 }, H2: { x: 130, y: 165 } },
        build(f, cam) {
          const w = Math.max(90, Math.min(240, f.A2.x - 130));
          const h = Math.max(70, Math.min(195, 315 - f.H2.y));
          const d = 105;
          const hw = w / 2, hh = h / 2, hd = d / 2;
          const P = (x, y, z) => project3D({ x, y, z }, cam, 280, 225);
          const A = P(-hw, -hh, hd), B = P(hw, -hh, hd), C = P(hw, -hh, -hd), D = P(-hw, -hh, -hd);
          const E = P(-hw, hh, hd), F = P(hw, hh, hd), G = P(hw, hh, -hd), H = P(-hw, hh, -hd);
          const vol = Math.round((w / 20) * (h / 20) * (d / 20));
          const segNames = ["AF", "AH", "CF", "DG", "K", "KN", "L", "M", "N", "O", "OR", "P", "R", "US"];
          const polyNames = ["DOU", "OUD", "PUE", "UPE"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N", "O", "P", "R", "S", "T", "U"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push(
            { id: 'pBottom', pts: [A, B, C, D], step: 1, areaGroup: 'C' },
            { id: 'pBack', pts: [D, C, G, H], step: 1, areaGroup: 'C' },
            { id: 'pLeft', pts: [A, D, H, E], step: 1, areaGroup: 'B' },
            { id: 'pFront', pts: [A, B, F, E], step: 1, areaGroup: 'A' },
            { id: 'pRight', pts: [B, C, G, F], step: 1, areaGroup: 'C' },
            { id: 'pTop', pts: [E, F, G, H], step: 1, areaGroup: 'B' }
          );
          const boxEdges = [[A, B], [A, E], [B, F], [E, F], [B, C], [F, G], [C, G], [E, H], [H, G], [A, D], [D, C], [D, H], [A, G], [B, H]];
          segNames.forEach((nm, i) => {
            const pair = boxEdges[i % boxEdges.length];
            const st = i < 4 ? 1 : (i < 9 ? 2 : 3);
            const avgZ = ((pair[0].z || 0) + (pair[1].z || 0)) / 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: (i >= 12 || avgZ < -35) ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              const coord = i === 0 ? B : (i === 1 ? E : pair[0]);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'H2' : pKey), label: pKey, x: coord.x, y: coord.y, draggable: i < 2, step: st, dx: 10, dy: -8 });
            }
          });
          const vPool = [A, B, C, D, E, F, G, H];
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
            metrics: `Trojboký hranol 3D (XI.38): šířka=${(w/20).toFixed(1)}, výška=${(h/20).toFixed(1)} | objem V ≈ ${vol} (poloviční hranol = ${(vol/2).toFixed(1)})`,
            areaLegend: [{ group: 'A', label: 'Čelní stěna' }, { group: 'B', label: 'Horní základna' }, { group: 'C', label: 'Boční / zadní stěny' }],
            points, circles: [], segments, angles: [], polygons: sortFaces3D(rawPolys)
          };
        }
      },

      'XI.39': {
        defaults: { A2: { x: 325, y: 315 }, H2: { x: 130, y: 165 } },
        build(f, cam) {
          const w = Math.max(90, Math.min(240, f.A2.x - 130));
          const h = Math.max(70, Math.min(195, 315 - f.H2.y));
          const d = 105;
          const hw = w / 2, hh = h / 2, hd = d / 2;
          const P = (x, y, z) => project3D({ x, y, z }, cam, 280, 225);
          const A = P(-hw, -hh, hd), B = P(hw, -hh, hd), C = P(hw, -hh, -hd), D = P(-hw, -hh, -hd);
          const E = P(-hw, hh, hd), F = P(hw, hh, hd), G = P(hw, hh, -hd), H = P(-hw, hh, -hd);
          const vol = Math.round((w / 20) * (h / 20) * (d / 20));
          const segNames = ["AF", "AO", "GP", "HK"];
          const polyNames = ["GHK"];
          const ptNames = ["A", "F", "G", "H", "K", "O", "P"];
          const points = [], segments = [], rawPolys = [], seenPt = new Set();
          rawPolys.push(
            { id: 'pBottom', pts: [A, B, C, D], step: 1, areaGroup: 'C' },
            { id: 'pBack', pts: [D, C, G, H], step: 1, areaGroup: 'C' },
            { id: 'pLeft', pts: [A, D, H, E], step: 1, areaGroup: 'B' },
            { id: 'pFront', pts: [A, B, F, E], step: 1, areaGroup: 'A' },
            { id: 'pRight', pts: [B, C, G, F], step: 1, areaGroup: 'C' },
            { id: 'pTop', pts: [E, F, G, H], step: 1, areaGroup: 'B' }
          );
          const boxEdges = [[A, B], [A, E], [B, F], [E, F], [B, C], [F, G], [C, G], [E, H], [H, G], [A, D], [D, C], [D, H], [A, G], [B, H]];
          segNames.forEach((nm, i) => {
            const pair = boxEdges[i % boxEdges.length];
            const st = i < 4 ? 1 : (i < 9 ? 2 : 3);
            const avgZ = ((pair[0].z || 0) + (pair[1].z || 0)) / 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: (i >= 12 || avgZ < -35) ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              const coord = i === 0 ? B : (i === 1 ? E : pair[0]);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'H2' : pKey), label: pKey, x: coord.x, y: coord.y, draggable: i < 2, step: st, dx: 10, dy: -8 });
            }
          });
          const vPool = [A, B, C, D, E, F, G, H];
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
            metrics: `Trojboký hranol 3D (XI.39): šířka=${(w/20).toFixed(1)}, výška=${(h/20).toFixed(1)} | objem V ≈ ${vol} (poloviční hranol = ${(vol/2).toFixed(1)})`,
            areaLegend: [{ group: 'A', label: 'Čelní stěna' }, { group: 'B', label: 'Horní základna' }, { group: 'C', label: 'Boční / zadní stěny' }],
            points, circles: [], segments, angles: [], polygons: sortFaces3D(rawPolys)
          };
        }
      }
