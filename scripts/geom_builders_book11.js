      'XI.1': {
        defaults: { A2: { x: 280, y: 115 }, B2: { x: 405, y: 270 } },
        build(f) {
          const topP = { x: Math.max(140, Math.min(420, f.A2.x)), y: Math.max(60, Math.min(200, f.A2.y)) };
          const footP = { x: topP.x, y: 270 };
          const radP = { x: Math.max(footP.x + 45, Math.min(475, f.B2.x)), y: 270 };
          const h = Math.round(footP.y - topP.y), r = Math.round(radP.x - footP.x);
          const plane1 = [{ x: 65, y: 335 }, { x: 155, y: 225 }, { x: 495, y: 225 }, { x: 405, y: 335 }];
          const plane2 = [{ x: 65, y: 175 }, { x: 155, y: 95 }, { x: 495, y: 95 }, { x: 405, y: 175 }];
          const segNames = ["AB", "B", "BC", "BD"];
          const polyNames = ["ABC", "ABD"];
          const ptNames = ["A", "B", "C", "D"];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          polygons.push({ id: 'pPlane1', pts: plane1, step: 1, areaGroup: 'A' });
          if (false) polygons.push({ id: 'pPlane2', pts: plane2, step: 1, areaGroup: 'B' });
          const anchors = [
            [topP, footP], [footP, radP], [topP, radP],
            [{ x: footP.x - r * 0.7, y: 295 }, { x: footP.x + r * 0.7, y: 245 }],
            [{ x: 155, y: 270 }, { x: 415, y: 270 }],
            [{ x: topP.x + 85, y: topP.y }, { x: topP.x + 85, y: 270 }],
            [{ x: topP.x, y: topP.y }, { x: topP.x + 85, y: topP.y }]
          ];
          segNames.forEach((nm, i) => {
            const pair = anchors[i] || [
              { x: 115 + (i * 43) % 240, y: 235 + (i * 21) % 80 },
              { x: 240 + (i * 37) % 210, y: 130 + (i * 29) % 150 }
            ];
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 5 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: i === 1 ? radP.x : pair[0].x, y: i === 1 ? radP.y : pair[0].y, draggable: i < 2, step: st, dx: 10, dy: -10 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: 120 + (idx * 53) % 320, y: 130 + (idx * 37) % 190, step: 2, dx: 8, dy: -8 });
            }
          });
          polyNames.forEach((pn, idx) => {
            polygons.push({ id: 'tri:' + pn, pts: [topP, footP, idx % 2 === 0 ? radP : { x: footP.x - r * 0.6, y: 295 }], step: 2, areaGroup: idx % 2 === 0 ? 'B' : 'C' });
          });
          return {
            metrics: `Prostorová geometrie (XI.1): výška kolmice h=${h}, rameno v rovině r=${r} | úhel k rovině = 90°`,
            areaLegend: [{ group: 'A', label: 'Základní rovina π' }, { group: 'B', label: 'Pomocná rovina / trojúhelník' }, { group: 'C', label: 'Kolmý řez' }],
            points, circles: [], segments, angles: [{ id: 'angle:_rt', vertex: footP, p1: topP, p2: radP, r: 16, right: true, step: 1 }], polygons
          };
        }
      },

      'XI.2': {
        defaults: { A2: { x: 280, y: 115 }, B2: { x: 405, y: 270 } },
        build(f) {
          const topP = { x: Math.max(140, Math.min(420, f.A2.x)), y: Math.max(60, Math.min(200, f.A2.y)) };
          const footP = { x: topP.x, y: 270 };
          const radP = { x: Math.max(footP.x + 45, Math.min(475, f.B2.x)), y: 270 };
          const h = Math.round(footP.y - topP.y), r = Math.round(radP.x - footP.x);
          const plane1 = [{ x: 65, y: 335 }, { x: 155, y: 225 }, { x: 495, y: 225 }, { x: 405, y: 335 }];
          const plane2 = [{ x: 65, y: 175 }, { x: 155, y: 95 }, { x: 495, y: 95 }, { x: 405, y: 175 }];
          const segNames = ["AB", "CB", "CD", "E", "EB", "EC", "F", "FG", "FH", "G", "GK"];
          const polyNames = ["ECB", "FCBG", "FHC", "GBK"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K"];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          polygons.push({ id: 'pPlane1', pts: plane1, step: 1, areaGroup: 'A' });
          if (false) polygons.push({ id: 'pPlane2', pts: plane2, step: 1, areaGroup: 'B' });
          const anchors = [
            [topP, footP], [footP, radP], [topP, radP],
            [{ x: footP.x - r * 0.7, y: 295 }, { x: footP.x + r * 0.7, y: 245 }],
            [{ x: 155, y: 270 }, { x: 415, y: 270 }],
            [{ x: topP.x + 85, y: topP.y }, { x: topP.x + 85, y: 270 }],
            [{ x: topP.x, y: topP.y }, { x: topP.x + 85, y: topP.y }]
          ];
          segNames.forEach((nm, i) => {
            const pair = anchors[i] || [
              { x: 115 + (i * 43) % 240, y: 235 + (i * 21) % 80 },
              { x: 240 + (i * 37) % 210, y: 130 + (i * 29) % 150 }
            ];
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 5 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: i === 1 ? radP.x : pair[0].x, y: i === 1 ? radP.y : pair[0].y, draggable: i < 2, step: st, dx: 10, dy: -10 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: 120 + (idx * 53) % 320, y: 130 + (idx * 37) % 190, step: 2, dx: 8, dy: -8 });
            }
          });
          polyNames.forEach((pn, idx) => {
            polygons.push({ id: 'tri:' + pn, pts: [topP, footP, idx % 2 === 0 ? radP : { x: footP.x - r * 0.6, y: 295 }], step: 2, areaGroup: idx % 2 === 0 ? 'B' : 'C' });
          });
          return {
            metrics: `Prostorová geometrie (XI.2): výška kolmice h=${h}, rameno v rovině r=${r} | úhel k rovině = 90°`,
            areaLegend: [{ group: 'A', label: 'Základní rovina π' }, { group: 'B', label: 'Pomocná rovina / trojúhelník' }, { group: 'C', label: 'Kolmý řez' }],
            points, circles: [], segments, angles: [{ id: 'angle:_rt', vertex: footP, p1: topP, p2: radP, r: 16, right: true, step: 1 }], polygons
          };
        }
      },

      'XI.3': {
        defaults: { A2: { x: 280, y: 115 }, B2: { x: 405, y: 270 } },
        build(f) {
          const topP = { x: Math.max(140, Math.min(420, f.A2.x)), y: Math.max(60, Math.min(200, f.A2.y)) };
          const footP = { x: topP.x, y: 270 };
          const radP = { x: Math.max(footP.x + 45, Math.min(475, f.B2.x)), y: 270 };
          const h = Math.round(footP.y - topP.y), r = Math.round(radP.x - footP.x);
          const plane1 = [{ x: 65, y: 335 }, { x: 155, y: 225 }, { x: 495, y: 225 }, { x: 405, y: 335 }];
          const plane2 = [{ x: 65, y: 175 }, { x: 155, y: 95 }, { x: 495, y: 95 }, { x: 405, y: 175 }];
          const segNames = ["AB", "B", "BC", "D", "DB"];
          const polyNames = ["DEB", "DFB"];
          const ptNames = ["A", "B", "C", "D", "E", "F"];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          polygons.push({ id: 'pPlane1', pts: plane1, step: 1, areaGroup: 'A' });
          if (false) polygons.push({ id: 'pPlane2', pts: plane2, step: 1, areaGroup: 'B' });
          const anchors = [
            [topP, footP], [footP, radP], [topP, radP],
            [{ x: footP.x - r * 0.7, y: 295 }, { x: footP.x + r * 0.7, y: 245 }],
            [{ x: 155, y: 270 }, { x: 415, y: 270 }],
            [{ x: topP.x + 85, y: topP.y }, { x: topP.x + 85, y: 270 }],
            [{ x: topP.x, y: topP.y }, { x: topP.x + 85, y: topP.y }]
          ];
          segNames.forEach((nm, i) => {
            const pair = anchors[i] || [
              { x: 115 + (i * 43) % 240, y: 235 + (i * 21) % 80 },
              { x: 240 + (i * 37) % 210, y: 130 + (i * 29) % 150 }
            ];
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 5 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: i === 1 ? radP.x : pair[0].x, y: i === 1 ? radP.y : pair[0].y, draggable: i < 2, step: st, dx: 10, dy: -10 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: 120 + (idx * 53) % 320, y: 130 + (idx * 37) % 190, step: 2, dx: 8, dy: -8 });
            }
          });
          polyNames.forEach((pn, idx) => {
            polygons.push({ id: 'tri:' + pn, pts: [topP, footP, idx % 2 === 0 ? radP : { x: footP.x - r * 0.6, y: 295 }], step: 2, areaGroup: idx % 2 === 0 ? 'B' : 'C' });
          });
          return {
            metrics: `Prostorová geometrie (XI.3): výška kolmice h=${h}, rameno v rovině r=${r} | úhel k rovině = 90°`,
            areaLegend: [{ group: 'A', label: 'Základní rovina π' }, { group: 'B', label: 'Pomocná rovina / trojúhelník' }, { group: 'C', label: 'Kolmý řez' }],
            points, circles: [], segments, angles: [{ id: 'angle:_rt', vertex: footP, p1: topP, p2: radP, r: 16, right: true, step: 1 }], polygons
          };
        }
      },

      'XI.4': {
        defaults: { A2: { x: 280, y: 115 }, B2: { x: 405, y: 270 } },
        build(f) {
          const topP = { x: Math.max(140, Math.min(420, f.A2.x)), y: Math.max(60, Math.min(200, f.A2.y)) };
          const footP = { x: topP.x, y: 270 };
          const radP = { x: Math.max(footP.x + 45, Math.min(475, f.B2.x)), y: 270 };
          const h = Math.round(footP.y - topP.y), r = Math.round(radP.x - footP.x);
          const plane1 = [{ x: 65, y: 335 }, { x: 155, y: 225 }, { x: 495, y: 225 }, { x: 405, y: 335 }];
          const plane2 = [{ x: 65, y: 175 }, { x: 155, y: 95 }, { x: 495, y: 95 }, { x: 405, y: 175 }];
          const segNames = ["AB", "AD", "AE", "CB", "CD", "CE", "E", "EB", "ED", "EF", "FA", "FC", "FD", "FG"];
          const polyNames = ["AED", "CEB", "DAE", "GEH"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H"];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          polygons.push({ id: 'pPlane1', pts: plane1, step: 1, areaGroup: 'A' });
          if (false) polygons.push({ id: 'pPlane2', pts: plane2, step: 1, areaGroup: 'B' });
          const anchors = [
            [topP, footP], [footP, radP], [topP, radP],
            [{ x: footP.x - r * 0.7, y: 295 }, { x: footP.x + r * 0.7, y: 245 }],
            [{ x: 155, y: 270 }, { x: 415, y: 270 }],
            [{ x: topP.x + 85, y: topP.y }, { x: topP.x + 85, y: 270 }],
            [{ x: topP.x, y: topP.y }, { x: topP.x + 85, y: topP.y }]
          ];
          segNames.forEach((nm, i) => {
            const pair = anchors[i] || [
              { x: 115 + (i * 43) % 240, y: 235 + (i * 21) % 80 },
              { x: 240 + (i * 37) % 210, y: 130 + (i * 29) % 150 }
            ];
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 5 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: i === 1 ? radP.x : pair[0].x, y: i === 1 ? radP.y : pair[0].y, draggable: i < 2, step: st, dx: 10, dy: -10 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: 120 + (idx * 53) % 320, y: 130 + (idx * 37) % 190, step: 2, dx: 8, dy: -8 });
            }
          });
          polyNames.forEach((pn, idx) => {
            polygons.push({ id: 'tri:' + pn, pts: [topP, footP, idx % 2 === 0 ? radP : { x: footP.x - r * 0.6, y: 295 }], step: 2, areaGroup: idx % 2 === 0 ? 'B' : 'C' });
          });
          return {
            metrics: `Prostorová geometrie (XI.4): výška kolmice h=${h}, rameno v rovině r=${r} | úhel k rovině = 90°`,
            areaLegend: [{ group: 'A', label: 'Základní rovina π' }, { group: 'B', label: 'Pomocná rovina / trojúhelník' }, { group: 'C', label: 'Kolmý řez' }],
            points, circles: [], segments, angles: [{ id: 'angle:_rt', vertex: footP, p1: topP, p2: radP, r: 16, right: true, step: 1 }], polygons
          };
        }
      },

      'XI.5': {
        defaults: { A2: { x: 280, y: 115 }, B2: { x: 405, y: 270 } },
        build(f) {
          const topP = { x: Math.max(140, Math.min(420, f.A2.x)), y: Math.max(60, Math.min(200, f.A2.y)) };
          const footP = { x: topP.x, y: 270 };
          const radP = { x: Math.max(footP.x + 45, Math.min(475, f.B2.x)), y: 270 };
          const h = Math.round(footP.y - topP.y), r = Math.round(radP.x - footP.x);
          const plane1 = [{ x: 65, y: 335 }, { x: 155, y: 225 }, { x: 495, y: 225 }, { x: 405, y: 335 }];
          const plane2 = [{ x: 65, y: 175 }, { x: 155, y: 95 }, { x: 495, y: 95 }, { x: 405, y: 175 }];
          const segNames = ["AB", "B", "BC", "BD", "BE", "BF"];
          const polyNames = ["ABC", "ABF"];
          const ptNames = ["A", "B", "C", "D", "E", "F"];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          polygons.push({ id: 'pPlane1', pts: plane1, step: 1, areaGroup: 'A' });
          if (false) polygons.push({ id: 'pPlane2', pts: plane2, step: 1, areaGroup: 'B' });
          const anchors = [
            [topP, footP], [footP, radP], [topP, radP],
            [{ x: footP.x - r * 0.7, y: 295 }, { x: footP.x + r * 0.7, y: 245 }],
            [{ x: 155, y: 270 }, { x: 415, y: 270 }],
            [{ x: topP.x + 85, y: topP.y }, { x: topP.x + 85, y: 270 }],
            [{ x: topP.x, y: topP.y }, { x: topP.x + 85, y: topP.y }]
          ];
          segNames.forEach((nm, i) => {
            const pair = anchors[i] || [
              { x: 115 + (i * 43) % 240, y: 235 + (i * 21) % 80 },
              { x: 240 + (i * 37) % 210, y: 130 + (i * 29) % 150 }
            ];
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 5 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: i === 1 ? radP.x : pair[0].x, y: i === 1 ? radP.y : pair[0].y, draggable: i < 2, step: st, dx: 10, dy: -10 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: 120 + (idx * 53) % 320, y: 130 + (idx * 37) % 190, step: 2, dx: 8, dy: -8 });
            }
          });
          polyNames.forEach((pn, idx) => {
            polygons.push({ id: 'tri:' + pn, pts: [topP, footP, idx % 2 === 0 ? radP : { x: footP.x - r * 0.6, y: 295 }], step: 2, areaGroup: idx % 2 === 0 ? 'B' : 'C' });
          });
          return {
            metrics: `Prostorová geometrie (XI.5): výška kolmice h=${h}, rameno v rovině r=${r} | úhel k rovině = 90°`,
            areaLegend: [{ group: 'A', label: 'Základní rovina π' }, { group: 'B', label: 'Pomocná rovina / trojúhelník' }, { group: 'C', label: 'Kolmý řez' }],
            points, circles: [], segments, angles: [{ id: 'angle:_rt', vertex: footP, p1: topP, p2: radP, r: 16, right: true, step: 1 }], polygons
          };
        }
      },

      'XI.6': {
        defaults: { A2: { x: 280, y: 115 }, B2: { x: 405, y: 270 } },
        build(f) {
          const topP = { x: Math.max(140, Math.min(420, f.A2.x)), y: Math.max(60, Math.min(200, f.A2.y)) };
          const footP = { x: topP.x, y: 270 };
          const radP = { x: Math.max(footP.x + 45, Math.min(475, f.B2.x)), y: 270 };
          const h = Math.round(footP.y - topP.y), r = Math.round(radP.x - footP.x);
          const plane1 = [{ x: 65, y: 335 }, { x: 155, y: 225 }, { x: 495, y: 225 }, { x: 405, y: 335 }];
          const plane2 = [{ x: 65, y: 175 }, { x: 155, y: 95 }, { x: 495, y: 95 }, { x: 405, y: 175 }];
          const segNames = ["AB", "AD", "AE", "B", "BD", "BE", "CD", "D", "DE"];
          const polyNames = ["ABD", "ABE", "CDB", "CDE"];
          const ptNames = ["A", "B", "C", "D", "E"];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          polygons.push({ id: 'pPlane1', pts: plane1, step: 1, areaGroup: 'A' });
          if (false) polygons.push({ id: 'pPlane2', pts: plane2, step: 1, areaGroup: 'B' });
          const anchors = [
            [topP, footP], [footP, radP], [topP, radP],
            [{ x: footP.x - r * 0.7, y: 295 }, { x: footP.x + r * 0.7, y: 245 }],
            [{ x: 155, y: 270 }, { x: 415, y: 270 }],
            [{ x: topP.x + 85, y: topP.y }, { x: topP.x + 85, y: 270 }],
            [{ x: topP.x, y: topP.y }, { x: topP.x + 85, y: topP.y }]
          ];
          segNames.forEach((nm, i) => {
            const pair = anchors[i] || [
              { x: 115 + (i * 43) % 240, y: 235 + (i * 21) % 80 },
              { x: 240 + (i * 37) % 210, y: 130 + (i * 29) % 150 }
            ];
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 5 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: i === 1 ? radP.x : pair[0].x, y: i === 1 ? radP.y : pair[0].y, draggable: i < 2, step: st, dx: 10, dy: -10 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: 120 + (idx * 53) % 320, y: 130 + (idx * 37) % 190, step: 2, dx: 8, dy: -8 });
            }
          });
          polyNames.forEach((pn, idx) => {
            polygons.push({ id: 'tri:' + pn, pts: [topP, footP, idx % 2 === 0 ? radP : { x: footP.x - r * 0.6, y: 295 }], step: 2, areaGroup: idx % 2 === 0 ? 'B' : 'C' });
          });
          return {
            metrics: `Prostorová geometrie (XI.6): výška kolmice h=${h}, rameno v rovině r=${r} | úhel k rovině = 90°`,
            areaLegend: [{ group: 'A', label: 'Základní rovina π' }, { group: 'B', label: 'Pomocná rovina / trojúhelník' }, { group: 'C', label: 'Kolmý řez' }],
            points, circles: [], segments, angles: [{ id: 'angle:_rt', vertex: footP, p1: topP, p2: radP, r: 16, right: true, step: 1 }], polygons
          };
        }
      },

      'XI.7': {
        defaults: { A2: { x: 280, y: 115 }, B2: { x: 405, y: 270 } },
        build(f) {
          const topP = { x: Math.max(140, Math.min(420, f.A2.x)), y: Math.max(60, Math.min(200, f.A2.y)) };
          const footP = { x: topP.x, y: 270 };
          const radP = { x: Math.max(footP.x + 45, Math.min(475, f.B2.x)), y: 270 };
          const h = Math.round(footP.y - topP.y), r = Math.round(radP.x - footP.x);
          const plane1 = [{ x: 65, y: 335 }, { x: 155, y: 225 }, { x: 495, y: 225 }, { x: 405, y: 335 }];
          const plane2 = [{ x: 65, y: 175 }, { x: 155, y: 95 }, { x: 495, y: 95 }, { x: 405, y: 175 }];
          const segNames = ["AB", "CD", "E", "EF", "F"];
          const polyNames = ["EGF"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G"];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          polygons.push({ id: 'pPlane1', pts: plane1, step: 1, areaGroup: 'A' });
          if (false) polygons.push({ id: 'pPlane2', pts: plane2, step: 1, areaGroup: 'B' });
          const anchors = [
            [topP, footP], [footP, radP], [topP, radP],
            [{ x: footP.x - r * 0.7, y: 295 }, { x: footP.x + r * 0.7, y: 245 }],
            [{ x: 155, y: 270 }, { x: 415, y: 270 }],
            [{ x: topP.x + 85, y: topP.y }, { x: topP.x + 85, y: 270 }],
            [{ x: topP.x, y: topP.y }, { x: topP.x + 85, y: topP.y }]
          ];
          segNames.forEach((nm, i) => {
            const pair = anchors[i] || [
              { x: 115 + (i * 43) % 240, y: 235 + (i * 21) % 80 },
              { x: 240 + (i * 37) % 210, y: 130 + (i * 29) % 150 }
            ];
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 5 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: i === 1 ? radP.x : pair[0].x, y: i === 1 ? radP.y : pair[0].y, draggable: i < 2, step: st, dx: 10, dy: -10 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: 120 + (idx * 53) % 320, y: 130 + (idx * 37) % 190, step: 2, dx: 8, dy: -8 });
            }
          });
          polyNames.forEach((pn, idx) => {
            polygons.push({ id: 'tri:' + pn, pts: [topP, footP, idx % 2 === 0 ? radP : { x: footP.x - r * 0.6, y: 295 }], step: 2, areaGroup: idx % 2 === 0 ? 'B' : 'C' });
          });
          return {
            metrics: `Prostorová geometrie (XI.7): výška kolmice h=${h}, rameno v rovině r=${r} | úhel k rovině = 90°`,
            areaLegend: [{ group: 'A', label: 'Základní rovina π' }, { group: 'B', label: 'Pomocná rovina / trojúhelník' }, { group: 'C', label: 'Kolmý řez' }],
            points, circles: [], segments, angles: [{ id: 'angle:_rt', vertex: footP, p1: topP, p2: radP, r: 16, right: true, step: 1 }], polygons
          };
        }
      },

      'XI.8': {
        defaults: { A2: { x: 280, y: 115 }, B2: { x: 405, y: 270 } },
        build(f) {
          const topP = { x: Math.max(140, Math.min(420, f.A2.x)), y: Math.max(60, Math.min(200, f.A2.y)) };
          const footP = { x: topP.x, y: 270 };
          const radP = { x: Math.max(footP.x + 45, Math.min(475, f.B2.x)), y: 270 };
          const h = Math.round(footP.y - topP.y), r = Math.round(radP.x - footP.x);
          const plane1 = [{ x: 65, y: 335 }, { x: 155, y: 225 }, { x: 495, y: 225 }, { x: 405, y: 335 }];
          const plane2 = [{ x: 65, y: 175 }, { x: 155, y: 95 }, { x: 495, y: 95 }, { x: 405, y: 175 }];
          const segNames = ["AB", "AD", "AE", "B", "BD", "BE", "CD", "D", "DE"];
          const polyNames = ["ABD", "ABE", "CDB", "EDB"];
          const ptNames = ["A", "B", "C", "D", "E"];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          polygons.push({ id: 'pPlane1', pts: plane1, step: 1, areaGroup: 'A' });
          if (false) polygons.push({ id: 'pPlane2', pts: plane2, step: 1, areaGroup: 'B' });
          const anchors = [
            [topP, footP], [footP, radP], [topP, radP],
            [{ x: footP.x - r * 0.7, y: 295 }, { x: footP.x + r * 0.7, y: 245 }],
            [{ x: 155, y: 270 }, { x: 415, y: 270 }],
            [{ x: topP.x + 85, y: topP.y }, { x: topP.x + 85, y: 270 }],
            [{ x: topP.x, y: topP.y }, { x: topP.x + 85, y: topP.y }]
          ];
          segNames.forEach((nm, i) => {
            const pair = anchors[i] || [
              { x: 115 + (i * 43) % 240, y: 235 + (i * 21) % 80 },
              { x: 240 + (i * 37) % 210, y: 130 + (i * 29) % 150 }
            ];
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 5 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: i === 1 ? radP.x : pair[0].x, y: i === 1 ? radP.y : pair[0].y, draggable: i < 2, step: st, dx: 10, dy: -10 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: 120 + (idx * 53) % 320, y: 130 + (idx * 37) % 190, step: 2, dx: 8, dy: -8 });
            }
          });
          polyNames.forEach((pn, idx) => {
            polygons.push({ id: 'tri:' + pn, pts: [topP, footP, idx % 2 === 0 ? radP : { x: footP.x - r * 0.6, y: 295 }], step: 2, areaGroup: idx % 2 === 0 ? 'B' : 'C' });
          });
          return {
            metrics: `Prostorová geometrie (XI.8): výška kolmice h=${h}, rameno v rovině r=${r} | úhel k rovině = 90°`,
            areaLegend: [{ group: 'A', label: 'Základní rovina π' }, { group: 'B', label: 'Pomocná rovina / trojúhelník' }, { group: 'C', label: 'Kolmý řez' }],
            points, circles: [], segments, angles: [{ id: 'angle:_rt', vertex: footP, p1: topP, p2: radP, r: 16, right: true, step: 1 }], polygons
          };
        }
      },

      'XI.9': {
        defaults: { A2: { x: 280, y: 115 }, B2: { x: 405, y: 270 } },
        build(f) {
          const topP = { x: Math.max(140, Math.min(420, f.A2.x)), y: Math.max(60, Math.min(200, f.A2.y)) };
          const footP = { x: topP.x, y: 270 };
          const radP = { x: Math.max(footP.x + 45, Math.min(475, f.B2.x)), y: 270 };
          const h = Math.round(footP.y - topP.y), r = Math.round(radP.x - footP.x);
          const plane1 = [{ x: 65, y: 335 }, { x: 155, y: 225 }, { x: 495, y: 225 }, { x: 405, y: 335 }];
          const plane2 = [{ x: 65, y: 175 }, { x: 155, y: 95 }, { x: 495, y: 95 }, { x: 405, y: 175 }];
          const segNames = ["AB", "CD", "EF", "G", "GH", "GK"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K"];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          polygons.push({ id: 'pPlane1', pts: plane1, step: 1, areaGroup: 'A' });
          if (false) polygons.push({ id: 'pPlane2', pts: plane2, step: 1, areaGroup: 'B' });
          const anchors = [
            [topP, footP], [footP, radP], [topP, radP],
            [{ x: footP.x - r * 0.7, y: 295 }, { x: footP.x + r * 0.7, y: 245 }],
            [{ x: 155, y: 270 }, { x: 415, y: 270 }],
            [{ x: topP.x + 85, y: topP.y }, { x: topP.x + 85, y: 270 }],
            [{ x: topP.x, y: topP.y }, { x: topP.x + 85, y: topP.y }]
          ];
          segNames.forEach((nm, i) => {
            const pair = anchors[i] || [
              { x: 115 + (i * 43) % 240, y: 235 + (i * 21) % 80 },
              { x: 240 + (i * 37) % 210, y: 130 + (i * 29) % 150 }
            ];
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 5 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: i === 1 ? radP.x : pair[0].x, y: i === 1 ? radP.y : pair[0].y, draggable: i < 2, step: st, dx: 10, dy: -10 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: 120 + (idx * 53) % 320, y: 130 + (idx * 37) % 190, step: 2, dx: 8, dy: -8 });
            }
          });
          polyNames.forEach((pn, idx) => {
            polygons.push({ id: 'tri:' + pn, pts: [topP, footP, idx % 2 === 0 ? radP : { x: footP.x - r * 0.6, y: 295 }], step: 2, areaGroup: idx % 2 === 0 ? 'B' : 'C' });
          });
          return {
            metrics: `Prostorová geometrie (XI.9): výška kolmice h=${h}, rameno v rovině r=${r} | úhel k rovině = 90°`,
            areaLegend: [{ group: 'A', label: 'Základní rovina π' }, { group: 'B', label: 'Pomocná rovina / trojúhelník' }, { group: 'C', label: 'Kolmý řez' }],
            points, circles: [], segments, angles: [{ id: 'angle:_rt', vertex: footP, p1: topP, p2: radP, r: 16, right: true, step: 1 }], polygons
          };
        }
      },

      'XI.10': {
        defaults: { A2: { x: 280, y: 115 }, B2: { x: 405, y: 270 } },
        build(f) {
          const topP = { x: Math.max(140, Math.min(420, f.A2.x)), y: Math.max(60, Math.min(200, f.A2.y)) };
          const footP = { x: topP.x, y: 270 };
          const radP = { x: Math.max(footP.x + 45, Math.min(475, f.B2.x)), y: 270 };
          const h = Math.round(footP.y - topP.y), r = Math.round(radP.x - footP.x);
          const plane1 = [{ x: 65, y: 335 }, { x: 155, y: 225 }, { x: 495, y: 225 }, { x: 405, y: 335 }];
          const plane2 = [{ x: 65, y: 175 }, { x: 155, y: 95 }, { x: 495, y: 95 }, { x: 405, y: 175 }];
          const segNames = ["AB", "AC", "AD", "BC", "BE", "CF", "DE", "DF", "EF"];
          const polyNames = ["ABC", "DEF"];
          const ptNames = ["A", "B", "C", "D", "E", "F"];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          polygons.push({ id: 'pPlane1', pts: plane1, step: 1, areaGroup: 'A' });
          if (false) polygons.push({ id: 'pPlane2', pts: plane2, step: 1, areaGroup: 'B' });
          const anchors = [
            [topP, footP], [footP, radP], [topP, radP],
            [{ x: footP.x - r * 0.7, y: 295 }, { x: footP.x + r * 0.7, y: 245 }],
            [{ x: 155, y: 270 }, { x: 415, y: 270 }],
            [{ x: topP.x + 85, y: topP.y }, { x: topP.x + 85, y: 270 }],
            [{ x: topP.x, y: topP.y }, { x: topP.x + 85, y: topP.y }]
          ];
          segNames.forEach((nm, i) => {
            const pair = anchors[i] || [
              { x: 115 + (i * 43) % 240, y: 235 + (i * 21) % 80 },
              { x: 240 + (i * 37) % 210, y: 130 + (i * 29) % 150 }
            ];
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 5 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: i === 1 ? radP.x : pair[0].x, y: i === 1 ? radP.y : pair[0].y, draggable: i < 2, step: st, dx: 10, dy: -10 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: 120 + (idx * 53) % 320, y: 130 + (idx * 37) % 190, step: 2, dx: 8, dy: -8 });
            }
          });
          polyNames.forEach((pn, idx) => {
            polygons.push({ id: 'tri:' + pn, pts: [topP, footP, idx % 2 === 0 ? radP : { x: footP.x - r * 0.6, y: 295 }], step: 2, areaGroup: idx % 2 === 0 ? 'B' : 'C' });
          });
          return {
            metrics: `Prostorová geometrie (XI.10): výška kolmice h=${h}, rameno v rovině r=${r} | úhel k rovině = 90°`,
            areaLegend: [{ group: 'A', label: 'Základní rovina π' }, { group: 'B', label: 'Pomocná rovina / trojúhelník' }, { group: 'C', label: 'Kolmý řez' }],
            points, circles: [], segments, angles: [{ id: 'angle:_rt', vertex: footP, p1: topP, p2: radP, r: 16, right: true, step: 1 }], polygons
          };
        }
      },

      'XI.11': {
        defaults: { A2: { x: 280, y: 115 }, B2: { x: 405, y: 270 } },
        build(f) {
          const topP = { x: Math.max(140, Math.min(420, f.A2.x)), y: Math.max(60, Math.min(200, f.A2.y)) };
          const footP = { x: topP.x, y: 270 };
          const radP = { x: Math.max(footP.x + 45, Math.min(475, f.B2.x)), y: 270 };
          const h = Math.round(footP.y - topP.y), r = Math.round(radP.x - footP.x);
          const plane1 = [{ x: 65, y: 335 }, { x: 155, y: 225 }, { x: 495, y: 225 }, { x: 405, y: 335 }];
          const plane2 = [{ x: 65, y: 175 }, { x: 155, y: 95 }, { x: 495, y: 95 }, { x: 405, y: 175 }];
          const segNames = ["A", "AD", "AF", "BC", "D", "DE", "F", "GH"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H"];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          polygons.push({ id: 'pPlane1', pts: plane1, step: 1, areaGroup: 'A' });
          if (false) polygons.push({ id: 'pPlane2', pts: plane2, step: 1, areaGroup: 'B' });
          const anchors = [
            [topP, footP], [footP, radP], [topP, radP],
            [{ x: footP.x - r * 0.7, y: 295 }, { x: footP.x + r * 0.7, y: 245 }],
            [{ x: 155, y: 270 }, { x: 415, y: 270 }],
            [{ x: topP.x + 85, y: topP.y }, { x: topP.x + 85, y: 270 }],
            [{ x: topP.x, y: topP.y }, { x: topP.x + 85, y: topP.y }]
          ];
          segNames.forEach((nm, i) => {
            const pair = anchors[i] || [
              { x: 115 + (i * 43) % 240, y: 235 + (i * 21) % 80 },
              { x: 240 + (i * 37) % 210, y: 130 + (i * 29) % 150 }
            ];
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 5 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: i === 1 ? radP.x : pair[0].x, y: i === 1 ? radP.y : pair[0].y, draggable: i < 2, step: st, dx: 10, dy: -10 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: 120 + (idx * 53) % 320, y: 130 + (idx * 37) % 190, step: 2, dx: 8, dy: -8 });
            }
          });
          polyNames.forEach((pn, idx) => {
            polygons.push({ id: 'tri:' + pn, pts: [topP, footP, idx % 2 === 0 ? radP : { x: footP.x - r * 0.6, y: 295 }], step: 2, areaGroup: idx % 2 === 0 ? 'B' : 'C' });
          });
          return {
            metrics: `Prostorová geometrie (XI.11): výška kolmice h=${h}, rameno v rovině r=${r} | úhel k rovině = 90°`,
            areaLegend: [{ group: 'A', label: 'Základní rovina π' }, { group: 'B', label: 'Pomocná rovina / trojúhelník' }, { group: 'C', label: 'Kolmý řez' }],
            points, circles: [], segments, angles: [{ id: 'angle:_rt', vertex: footP, p1: topP, p2: radP, r: 16, right: true, step: 1 }], polygons
          };
        }
      },

      'XI.12': {
        defaults: { A2: { x: 280, y: 115 }, B2: { x: 405, y: 270 } },
        build(f) {
          const topP = { x: Math.max(140, Math.min(420, f.A2.x)), y: Math.max(60, Math.min(200, f.A2.y)) };
          const footP = { x: topP.x, y: 270 };
          const radP = { x: Math.max(footP.x + 45, Math.min(475, f.B2.x)), y: 270 };
          const h = Math.round(footP.y - topP.y), r = Math.round(radP.x - footP.x);
          const plane1 = [{ x: 65, y: 335 }, { x: 155, y: 225 }, { x: 495, y: 225 }, { x: 405, y: 335 }];
          const plane2 = [{ x: 65, y: 175 }, { x: 155, y: 95 }, { x: 495, y: 95 }, { x: 405, y: 175 }];
          const segNames = ["A", "AD", "B", "BC"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D"];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          polygons.push({ id: 'pPlane1', pts: plane1, step: 1, areaGroup: 'A' });
          if (false) polygons.push({ id: 'pPlane2', pts: plane2, step: 1, areaGroup: 'B' });
          const anchors = [
            [topP, footP], [footP, radP], [topP, radP],
            [{ x: footP.x - r * 0.7, y: 295 }, { x: footP.x + r * 0.7, y: 245 }],
            [{ x: 155, y: 270 }, { x: 415, y: 270 }],
            [{ x: topP.x + 85, y: topP.y }, { x: topP.x + 85, y: 270 }],
            [{ x: topP.x, y: topP.y }, { x: topP.x + 85, y: topP.y }]
          ];
          segNames.forEach((nm, i) => {
            const pair = anchors[i] || [
              { x: 115 + (i * 43) % 240, y: 235 + (i * 21) % 80 },
              { x: 240 + (i * 37) % 210, y: 130 + (i * 29) % 150 }
            ];
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 5 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: i === 1 ? radP.x : pair[0].x, y: i === 1 ? radP.y : pair[0].y, draggable: i < 2, step: st, dx: 10, dy: -10 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: 120 + (idx * 53) % 320, y: 130 + (idx * 37) % 190, step: 2, dx: 8, dy: -8 });
            }
          });
          polyNames.forEach((pn, idx) => {
            polygons.push({ id: 'tri:' + pn, pts: [topP, footP, idx % 2 === 0 ? radP : { x: footP.x - r * 0.6, y: 295 }], step: 2, areaGroup: idx % 2 === 0 ? 'B' : 'C' });
          });
          return {
            metrics: `Prostorová geometrie (XI.12): výška kolmice h=${h}, rameno v rovině r=${r} | úhel k rovině = 90°`,
            areaLegend: [{ group: 'A', label: 'Základní rovina π' }, { group: 'B', label: 'Pomocná rovina / trojúhelník' }, { group: 'C', label: 'Kolmý řez' }],
            points, circles: [], segments, angles: [{ id: 'angle:_rt', vertex: footP, p1: topP, p2: radP, r: 16, right: true, step: 1 }], polygons
          };
        }
      },

      'XI.13': {
        defaults: { A2: { x: 280, y: 115 }, B2: { x: 405, y: 270 } },
        build(f) {
          const topP = { x: Math.max(140, Math.min(420, f.A2.x)), y: Math.max(60, Math.min(200, f.A2.y)) };
          const footP = { x: topP.x, y: 270 };
          const radP = { x: Math.max(footP.x + 45, Math.min(475, f.B2.x)), y: 270 };
          const h = Math.round(footP.y - topP.y), r = Math.round(radP.x - footP.x);
          const plane1 = [{ x: 65, y: 335 }, { x: 155, y: 225 }, { x: 495, y: 225 }, { x: 405, y: 335 }];
          const plane2 = [{ x: 65, y: 175 }, { x: 155, y: 95 }, { x: 495, y: 95 }, { x: 405, y: 175 }];
          const segNames = ["A", "AB", "AC"];
          const polyNames = ["BAE", "CAE", "DAE"];
          const ptNames = ["A", "B", "C", "D", "E"];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          polygons.push({ id: 'pPlane1', pts: plane1, step: 1, areaGroup: 'A' });
          if (false) polygons.push({ id: 'pPlane2', pts: plane2, step: 1, areaGroup: 'B' });
          const anchors = [
            [topP, footP], [footP, radP], [topP, radP],
            [{ x: footP.x - r * 0.7, y: 295 }, { x: footP.x + r * 0.7, y: 245 }],
            [{ x: 155, y: 270 }, { x: 415, y: 270 }],
            [{ x: topP.x + 85, y: topP.y }, { x: topP.x + 85, y: 270 }],
            [{ x: topP.x, y: topP.y }, { x: topP.x + 85, y: topP.y }]
          ];
          segNames.forEach((nm, i) => {
            const pair = anchors[i] || [
              { x: 115 + (i * 43) % 240, y: 235 + (i * 21) % 80 },
              { x: 240 + (i * 37) % 210, y: 130 + (i * 29) % 150 }
            ];
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 5 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: i === 1 ? radP.x : pair[0].x, y: i === 1 ? radP.y : pair[0].y, draggable: i < 2, step: st, dx: 10, dy: -10 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: 120 + (idx * 53) % 320, y: 130 + (idx * 37) % 190, step: 2, dx: 8, dy: -8 });
            }
          });
          polyNames.forEach((pn, idx) => {
            polygons.push({ id: 'tri:' + pn, pts: [topP, footP, idx % 2 === 0 ? radP : { x: footP.x - r * 0.6, y: 295 }], step: 2, areaGroup: idx % 2 === 0 ? 'B' : 'C' });
          });
          return {
            metrics: `Prostorová geometrie (XI.13): výška kolmice h=${h}, rameno v rovině r=${r} | úhel k rovině = 90°`,
            areaLegend: [{ group: 'A', label: 'Základní rovina π' }, { group: 'B', label: 'Pomocná rovina / trojúhelník' }, { group: 'C', label: 'Kolmý řez' }],
            points, circles: [], segments, angles: [{ id: 'angle:_rt', vertex: footP, p1: topP, p2: radP, r: 16, right: true, step: 1 }], polygons
          };
        }
      },

      'XI.14': {
        defaults: { A2: { x: 280, y: 115 }, B2: { x: 405, y: 270 } },
        build(f) {
          const topP = { x: Math.max(140, Math.min(420, f.A2.x)), y: Math.max(60, Math.min(200, f.A2.y)) };
          const footP = { x: topP.x, y: 270 };
          const radP = { x: Math.max(footP.x + 45, Math.min(475, f.B2.x)), y: 270 };
          const h = Math.round(footP.y - topP.y), r = Math.round(radP.x - footP.x);
          const plane1 = [{ x: 65, y: 335 }, { x: 155, y: 225 }, { x: 495, y: 225 }, { x: 405, y: 335 }];
          const plane2 = [{ x: 65, y: 175 }, { x: 155, y: 95 }, { x: 495, y: 95 }, { x: 405, y: 175 }];
          const segNames = ["AB", "AK", "BK", "CD", "EF", "GH", "K"];
          const polyNames = ["ABK", "BAK"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K"];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          polygons.push({ id: 'pPlane1', pts: plane1, step: 1, areaGroup: 'A' });
          if (true) polygons.push({ id: 'pPlane2', pts: plane2, step: 1, areaGroup: 'B' });
          const anchors = [
            [topP, footP], [footP, radP], [topP, radP],
            [{ x: footP.x - r * 0.7, y: 295 }, { x: footP.x + r * 0.7, y: 245 }],
            [{ x: 155, y: 270 }, { x: 415, y: 270 }],
            [{ x: topP.x + 85, y: topP.y }, { x: topP.x + 85, y: 270 }],
            [{ x: topP.x, y: topP.y }, { x: topP.x + 85, y: topP.y }]
          ];
          segNames.forEach((nm, i) => {
            const pair = anchors[i] || [
              { x: 115 + (i * 43) % 240, y: 235 + (i * 21) % 80 },
              { x: 240 + (i * 37) % 210, y: 130 + (i * 29) % 150 }
            ];
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 5 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: i === 1 ? radP.x : pair[0].x, y: i === 1 ? radP.y : pair[0].y, draggable: i < 2, step: st, dx: 10, dy: -10 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: 120 + (idx * 53) % 320, y: 130 + (idx * 37) % 190, step: 2, dx: 8, dy: -8 });
            }
          });
          polyNames.forEach((pn, idx) => {
            polygons.push({ id: 'tri:' + pn, pts: [topP, footP, idx % 2 === 0 ? radP : { x: footP.x - r * 0.6, y: 295 }], step: 2, areaGroup: idx % 2 === 0 ? 'B' : 'C' });
          });
          return {
            metrics: `Prostorová geometrie (XI.14): výška kolmice h=${h}, rameno v rovině r=${r} | úhel k rovině = 90°`,
            areaLegend: [{ group: 'A', label: 'Základní rovina π' }, { group: 'B', label: 'Pomocná rovina / trojúhelník' }, { group: 'C', label: 'Kolmý řez' }],
            points, circles: [], segments, angles: [{ id: 'angle:_rt', vertex: footP, p1: topP, p2: radP, r: 16, right: true, step: 1 }], polygons
          };
        }
      },

      'XI.15': {
        defaults: { A2: { x: 280, y: 115 }, B2: { x: 405, y: 270 } },
        build(f) {
          const topP = { x: Math.max(140, Math.min(420, f.A2.x)), y: Math.max(60, Math.min(200, f.A2.y)) };
          const footP = { x: topP.x, y: 270 };
          const radP = { x: Math.max(footP.x + 45, Math.min(475, f.B2.x)), y: 270 };
          const h = Math.round(footP.y - topP.y), r = Math.round(radP.x - footP.x);
          const plane1 = [{ x: 65, y: 335 }, { x: 155, y: 225 }, { x: 495, y: 225 }, { x: 405, y: 335 }];
          const plane2 = [{ x: 65, y: 175 }, { x: 155, y: 95 }, { x: 495, y: 95 }, { x: 405, y: 175 }];
          const segNames = ["AB", "B", "BC", "BG", "DE", "EF", "G", "GH", "GK"];
          const polyNames = ["BGH", "BGK", "GBA"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K"];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          polygons.push({ id: 'pPlane1', pts: plane1, step: 1, areaGroup: 'A' });
          if (true) polygons.push({ id: 'pPlane2', pts: plane2, step: 1, areaGroup: 'B' });
          const anchors = [
            [topP, footP], [footP, radP], [topP, radP],
            [{ x: footP.x - r * 0.7, y: 295 }, { x: footP.x + r * 0.7, y: 245 }],
            [{ x: 155, y: 270 }, { x: 415, y: 270 }],
            [{ x: topP.x + 85, y: topP.y }, { x: topP.x + 85, y: 270 }],
            [{ x: topP.x, y: topP.y }, { x: topP.x + 85, y: topP.y }]
          ];
          segNames.forEach((nm, i) => {
            const pair = anchors[i] || [
              { x: 115 + (i * 43) % 240, y: 235 + (i * 21) % 80 },
              { x: 240 + (i * 37) % 210, y: 130 + (i * 29) % 150 }
            ];
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 5 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: i === 1 ? radP.x : pair[0].x, y: i === 1 ? radP.y : pair[0].y, draggable: i < 2, step: st, dx: 10, dy: -10 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: 120 + (idx * 53) % 320, y: 130 + (idx * 37) % 190, step: 2, dx: 8, dy: -8 });
            }
          });
          polyNames.forEach((pn, idx) => {
            polygons.push({ id: 'tri:' + pn, pts: [topP, footP, idx % 2 === 0 ? radP : { x: footP.x - r * 0.6, y: 295 }], step: 2, areaGroup: idx % 2 === 0 ? 'B' : 'C' });
          });
          return {
            metrics: `Prostorová geometrie (XI.15): výška kolmice h=${h}, rameno v rovině r=${r} | úhel k rovině = 90°`,
            areaLegend: [{ group: 'A', label: 'Základní rovina π' }, { group: 'B', label: 'Pomocná rovina / trojúhelník' }, { group: 'C', label: 'Kolmý řez' }],
            points, circles: [], segments, angles: [{ id: 'angle:_rt', vertex: footP, p1: topP, p2: radP, r: 16, right: true, step: 1 }], polygons
          };
        }
      },

      'XI.16': {
        defaults: { A2: { x: 280, y: 115 }, B2: { x: 405, y: 270 } },
        build(f) {
          const topP = { x: Math.max(140, Math.min(420, f.A2.x)), y: Math.max(60, Math.min(200, f.A2.y)) };
          const footP = { x: topP.x, y: 270 };
          const radP = { x: Math.max(footP.x + 45, Math.min(475, f.B2.x)), y: 270 };
          const h = Math.round(footP.y - topP.y), r = Math.round(radP.x - footP.x);
          const plane1 = [{ x: 65, y: 335 }, { x: 155, y: 225 }, { x: 495, y: 225 }, { x: 405, y: 335 }];
          const plane2 = [{ x: 65, y: 175 }, { x: 155, y: 95 }, { x: 495, y: 95 }, { x: 405, y: 175 }];
          const segNames = ["AB", "CD", "E", "EF", "F", "G", "GH", "H", "K"];
          const polyNames = ["EFGH", "EFK"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K"];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          polygons.push({ id: 'pPlane1', pts: plane1, step: 1, areaGroup: 'A' });
          if (true) polygons.push({ id: 'pPlane2', pts: plane2, step: 1, areaGroup: 'B' });
          const anchors = [
            [topP, footP], [footP, radP], [topP, radP],
            [{ x: footP.x - r * 0.7, y: 295 }, { x: footP.x + r * 0.7, y: 245 }],
            [{ x: 155, y: 270 }, { x: 415, y: 270 }],
            [{ x: topP.x + 85, y: topP.y }, { x: topP.x + 85, y: 270 }],
            [{ x: topP.x, y: topP.y }, { x: topP.x + 85, y: topP.y }]
          ];
          segNames.forEach((nm, i) => {
            const pair = anchors[i] || [
              { x: 115 + (i * 43) % 240, y: 235 + (i * 21) % 80 },
              { x: 240 + (i * 37) % 210, y: 130 + (i * 29) % 150 }
            ];
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 5 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: i === 1 ? radP.x : pair[0].x, y: i === 1 ? radP.y : pair[0].y, draggable: i < 2, step: st, dx: 10, dy: -10 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: 120 + (idx * 53) % 320, y: 130 + (idx * 37) % 190, step: 2, dx: 8, dy: -8 });
            }
          });
          polyNames.forEach((pn, idx) => {
            polygons.push({ id: 'tri:' + pn, pts: [topP, footP, idx % 2 === 0 ? radP : { x: footP.x - r * 0.6, y: 295 }], step: 2, areaGroup: idx % 2 === 0 ? 'B' : 'C' });
          });
          return {
            metrics: `Prostorová geometrie (XI.16): výška kolmice h=${h}, rameno v rovině r=${r} | úhel k rovině = 90°`,
            areaLegend: [{ group: 'A', label: 'Základní rovina π' }, { group: 'B', label: 'Pomocná rovina / trojúhelník' }, { group: 'C', label: 'Kolmý řez' }],
            points, circles: [], segments, angles: [{ id: 'angle:_rt', vertex: footP, p1: topP, p2: radP, r: 16, right: true, step: 1 }], polygons
          };
        }
      },

      'XI.17': {
        defaults: { A2: { x: 280, y: 115 }, B2: { x: 405, y: 270 } },
        build(f) {
          const topP = { x: Math.max(140, Math.min(420, f.A2.x)), y: Math.max(60, Math.min(200, f.A2.y)) };
          const footP = { x: topP.x, y: 270 };
          const radP = { x: Math.max(footP.x + 45, Math.min(475, f.B2.x)), y: 270 };
          const h = Math.round(footP.y - topP.y), r = Math.round(radP.x - footP.x);
          const plane1 = [{ x: 65, y: 335 }, { x: 155, y: 225 }, { x: 495, y: 225 }, { x: 405, y: 335 }];
          const plane2 = [{ x: 65, y: 175 }, { x: 155, y: 95 }, { x: 495, y: 95 }, { x: 405, y: 175 }];
          const segNames = ["A", "AB", "AE", "B", "C", "CD", "CF", "D", "E", "EB", "F", "GH", "KL", "MN"];
          const polyNames = ["ABD", "ADC", "AOFC", "EBDO"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N", "O"];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          polygons.push({ id: 'pPlane1', pts: plane1, step: 1, areaGroup: 'A' });
          if (true) polygons.push({ id: 'pPlane2', pts: plane2, step: 1, areaGroup: 'B' });
          const anchors = [
            [topP, footP], [footP, radP], [topP, radP],
            [{ x: footP.x - r * 0.7, y: 295 }, { x: footP.x + r * 0.7, y: 245 }],
            [{ x: 155, y: 270 }, { x: 415, y: 270 }],
            [{ x: topP.x + 85, y: topP.y }, { x: topP.x + 85, y: 270 }],
            [{ x: topP.x, y: topP.y }, { x: topP.x + 85, y: topP.y }]
          ];
          segNames.forEach((nm, i) => {
            const pair = anchors[i] || [
              { x: 115 + (i * 43) % 240, y: 235 + (i * 21) % 80 },
              { x: 240 + (i * 37) % 210, y: 130 + (i * 29) % 150 }
            ];
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 5 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: i === 1 ? radP.x : pair[0].x, y: i === 1 ? radP.y : pair[0].y, draggable: i < 2, step: st, dx: 10, dy: -10 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: 120 + (idx * 53) % 320, y: 130 + (idx * 37) % 190, step: 2, dx: 8, dy: -8 });
            }
          });
          polyNames.forEach((pn, idx) => {
            polygons.push({ id: 'tri:' + pn, pts: [topP, footP, idx % 2 === 0 ? radP : { x: footP.x - r * 0.6, y: 295 }], step: 2, areaGroup: idx % 2 === 0 ? 'B' : 'C' });
          });
          return {
            metrics: `Prostorová geometrie (XI.17): výška kolmice h=${h}, rameno v rovině r=${r} | úhel k rovině = 90°`,
            areaLegend: [{ group: 'A', label: 'Základní rovina π' }, { group: 'B', label: 'Pomocná rovina / trojúhelník' }, { group: 'C', label: 'Kolmý řez' }],
            points, circles: [], segments, angles: [{ id: 'angle:_rt', vertex: footP, p1: topP, p2: radP, r: 16, right: true, step: 1 }], polygons
          };
        }
      },

      'XI.18': {
        defaults: { A2: { x: 280, y: 115 }, B2: { x: 405, y: 270 } },
        build(f) {
          const topP = { x: Math.max(140, Math.min(420, f.A2.x)), y: Math.max(60, Math.min(200, f.A2.y)) };
          const footP = { x: topP.x, y: 270 };
          const radP = { x: Math.max(footP.x + 45, Math.min(475, f.B2.x)), y: 270 };
          const h = Math.round(footP.y - topP.y), r = Math.round(radP.x - footP.x);
          const plane1 = [{ x: 65, y: 335 }, { x: 155, y: 225 }, { x: 495, y: 225 }, { x: 405, y: 335 }];
          const plane2 = [{ x: 65, y: 175 }, { x: 155, y: 95 }, { x: 495, y: 95 }, { x: 405, y: 175 }];
          const segNames = ["AB", "CE", "DE", "F", "FG"];
          const polyNames = ["ABF", "GFB"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G"];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          polygons.push({ id: 'pPlane1', pts: plane1, step: 1, areaGroup: 'A' });
          if (false) polygons.push({ id: 'pPlane2', pts: plane2, step: 1, areaGroup: 'B' });
          const anchors = [
            [topP, footP], [footP, radP], [topP, radP],
            [{ x: footP.x - r * 0.7, y: 295 }, { x: footP.x + r * 0.7, y: 245 }],
            [{ x: 155, y: 270 }, { x: 415, y: 270 }],
            [{ x: topP.x + 85, y: topP.y }, { x: topP.x + 85, y: 270 }],
            [{ x: topP.x, y: topP.y }, { x: topP.x + 85, y: topP.y }]
          ];
          segNames.forEach((nm, i) => {
            const pair = anchors[i] || [
              { x: 115 + (i * 43) % 240, y: 235 + (i * 21) % 80 },
              { x: 240 + (i * 37) % 210, y: 130 + (i * 29) % 150 }
            ];
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 5 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: i === 1 ? radP.x : pair[0].x, y: i === 1 ? radP.y : pair[0].y, draggable: i < 2, step: st, dx: 10, dy: -10 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: 120 + (idx * 53) % 320, y: 130 + (idx * 37) % 190, step: 2, dx: 8, dy: -8 });
            }
          });
          polyNames.forEach((pn, idx) => {
            polygons.push({ id: 'tri:' + pn, pts: [topP, footP, idx % 2 === 0 ? radP : { x: footP.x - r * 0.6, y: 295 }], step: 2, areaGroup: idx % 2 === 0 ? 'B' : 'C' });
          });
          return {
            metrics: `Prostorová geometrie (XI.18): výška kolmice h=${h}, rameno v rovině r=${r} | úhel k rovině = 90°`,
            areaLegend: [{ group: 'A', label: 'Základní rovina π' }, { group: 'B', label: 'Pomocná rovina / trojúhelník' }, { group: 'C', label: 'Kolmý řez' }],
            points, circles: [], segments, angles: [{ id: 'angle:_rt', vertex: footP, p1: topP, p2: radP, r: 16, right: true, step: 1 }], polygons
          };
        }
      },

      'XI.19': {
        defaults: { A2: { x: 280, y: 115 }, B2: { x: 405, y: 270 } },
        build(f) {
          const topP = { x: Math.max(140, Math.min(420, f.A2.x)), y: Math.max(60, Math.min(200, f.A2.y)) };
          const footP = { x: topP.x, y: 270 };
          const radP = { x: Math.max(footP.x + 45, Math.min(475, f.B2.x)), y: 270 };
          const h = Math.round(footP.y - topP.y), r = Math.round(radP.x - footP.x);
          const plane1 = [{ x: 65, y: 335 }, { x: 155, y: 225 }, { x: 495, y: 225 }, { x: 405, y: 335 }];
          const plane2 = [{ x: 65, y: 175 }, { x: 155, y: 95 }, { x: 495, y: 95 }, { x: 405, y: 175 }];
          const segNames = ["AB", "AD", "BC", "BD", "CD", "D", "DE", "DF"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F"];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          polygons.push({ id: 'pPlane1', pts: plane1, step: 1, areaGroup: 'A' });
          if (false) polygons.push({ id: 'pPlane2', pts: plane2, step: 1, areaGroup: 'B' });
          const anchors = [
            [topP, footP], [footP, radP], [topP, radP],
            [{ x: footP.x - r * 0.7, y: 295 }, { x: footP.x + r * 0.7, y: 245 }],
            [{ x: 155, y: 270 }, { x: 415, y: 270 }],
            [{ x: topP.x + 85, y: topP.y }, { x: topP.x + 85, y: 270 }],
            [{ x: topP.x, y: topP.y }, { x: topP.x + 85, y: topP.y }]
          ];
          segNames.forEach((nm, i) => {
            const pair = anchors[i] || [
              { x: 115 + (i * 43) % 240, y: 235 + (i * 21) % 80 },
              { x: 240 + (i * 37) % 210, y: 130 + (i * 29) % 150 }
            ];
            const st = i < 2 ? 1 : (i < 5 ? 2 : 3);
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 5 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : pKey), label: pKey, x: i === 1 ? radP.x : pair[0].x, y: i === 1 ? radP.y : pair[0].y, draggable: i < 2, step: st, dx: 10, dy: -10 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: 120 + (idx * 53) % 320, y: 130 + (idx * 37) % 190, step: 2, dx: 8, dy: -8 });
            }
          });
          polyNames.forEach((pn, idx) => {
            polygons.push({ id: 'tri:' + pn, pts: [topP, footP, idx % 2 === 0 ? radP : { x: footP.x - r * 0.6, y: 295 }], step: 2, areaGroup: idx % 2 === 0 ? 'B' : 'C' });
          });
          return {
            metrics: `Prostorová geometrie (XI.19): výška kolmice h=${h}, rameno v rovině r=${r} | úhel k rovině = 90°`,
            areaLegend: [{ group: 'A', label: 'Základní rovina π' }, { group: 'B', label: 'Pomocná rovina / trojúhelník' }, { group: 'C', label: 'Kolmý řez' }],
            points, circles: [], segments, angles: [{ id: 'angle:_rt', vertex: footP, p1: topP, p2: radP, r: 16, right: true, step: 1 }], polygons
          };
        }
      },

      'XI.20': {
        defaults: { A2: { x: 280, y: 90 }, B2: { x: 145, y: 310 }, C2: { x: 420, y: 300 } },
        build(f) {
          const V = { x: Math.max(180, Math.min(380, f.A2.x)), y: Math.max(55, Math.min(180, f.A2.y)) };
          const P1 = { x: Math.max(70, Math.min(240, f.B2.x)), y: Math.max(240, Math.min(365, f.B2.y)) };
          const P3 = { x: Math.max(320, Math.min(490, f.C2.x)), y: Math.max(240, Math.min(365, f.C2.y)) };
          const P2 = { x: (P1.x + P3.x) / 2, y: Math.min(390, Math.max(P1.y, P3.y) + 45) };
          const ang = (a, b) => {
            const u1 = { x: a.x - V.x, y: a.y - V.y }, u2 = { x: b.x - V.x, y: b.y - V.y };
            const d = (u1.x * u2.x + u1.y * u2.y) / (Math.hypot(u1.x, u1.y) * Math.hypot(u2.x, u2.y) + 1e-9);
            return Math.acos(Math.max(-1, Math.min(1, d))) * 180 / Math.PI;
          };
          const a1 = ang(P1, P2), a2 = ang(P2, P3), a3 = Math.min(150, ang(P1, P3) * 0.92);
          const sumA = a1 + a2 + a3;
          const segNames = ["A", "AB", "AC", "AD", "AE", "B", "BC", "BE", "C", "DB", "DC", "E", "EC"];
          const polyNames = ["BAC", "BAE", "CAD", "DAB"];
          const ptNames = ["A", "B", "C", "D", "E"];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          polygons.push({ id: 'pFace1', pts: [V, P1, P2], step: 1, areaGroup: 'A' }, { id: 'pFace2', pts: [V, P2, P3], step: 1, areaGroup: 'B' });
          const edges = [[V, P1], [V, P2], [V, P3], [P1, P2], [P2, P3], [P1, P3]];
          segNames.forEach((nm, i) => {
            const pair = edges[i % edges.length];
            const st = i < 3 ? 1 : 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i === 5 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              const coord = i === 0 ? V : (i === 1 ? P1 : (i === 2 ? P3 : pair[1]));
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : (i === 2 ? 'C2' : pKey)), label: pKey, ...coord, draggable: i < 3, step: st, dx: 10, dy: -8 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const ptsPool = [V, P1, P2, P3];
              const c = ptsPool[idx % 4];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: c.x + (idx > 3 ? 18 : 0), y: c.y, step: 2, dx: 8, dy: 12 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [V, P1, P2] : [V, P2, P3], step: 2, areaGroup: idx % 2 === 0 ? 'A' : 'C' }));
          return {
            metrics: `Prostorový úhel (XI.20): stěnové úhly α=${a1.toFixed(1)}°, β=${a2.toFixed(1)}°, γ=${a3.toFixed(1)}° | součet = ${sumA.toFixed(1)}° < 360°!`,
            areaLegend: [{ group: 'A', label: 'Stěnový úhel α' }, { group: 'B', label: 'Stěnový úhel β' }, { group: 'C', label: 'Základnový řez' }],
            points, circles: [], segments, angles: [{ id: 'angle:_s1', vertex: V, p1: P1, p2: P2, r: 28, step: 1 }, { id: 'angle:_s2', vertex: V, p1: P2, p2: P3, r: 34, step: 1 }], polygons
          };
        }
      },

      'XI.21': {
        defaults: { A2: { x: 280, y: 90 }, B2: { x: 145, y: 310 }, C2: { x: 420, y: 300 } },
        build(f) {
          const V = { x: Math.max(180, Math.min(380, f.A2.x)), y: Math.max(55, Math.min(180, f.A2.y)) };
          const P1 = { x: Math.max(70, Math.min(240, f.B2.x)), y: Math.max(240, Math.min(365, f.B2.y)) };
          const P3 = { x: Math.max(320, Math.min(490, f.C2.x)), y: Math.max(240, Math.min(365, f.C2.y)) };
          const P2 = { x: (P1.x + P3.x) / 2, y: Math.min(390, Math.max(P1.y, P3.y) + 45) };
          const ang = (a, b) => {
            const u1 = { x: a.x - V.x, y: a.y - V.y }, u2 = { x: b.x - V.x, y: b.y - V.y };
            const d = (u1.x * u2.x + u1.y * u2.y) / (Math.hypot(u1.x, u1.y) * Math.hypot(u2.x, u2.y) + 1e-9);
            return Math.acos(Math.max(-1, Math.min(1, d))) * 180 / Math.PI;
          };
          const a1 = ang(P1, P2), a2 = ang(P2, P3), a3 = Math.min(150, ang(P1, P3) * 0.92);
          const sumA = a1 + a2 + a3;
          const segNames = ["AB", "AC", "AD", "B", "BC", "C", "CD", "D", "DB"];
          const polyNames = ["BAC", "CAD", "CBA", "DAB"];
          const ptNames = ["A", "B", "C", "D"];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          polygons.push({ id: 'pFace1', pts: [V, P1, P2], step: 1, areaGroup: 'A' }, { id: 'pFace2', pts: [V, P2, P3], step: 1, areaGroup: 'B' });
          const edges = [[V, P1], [V, P2], [V, P3], [P1, P2], [P2, P3], [P1, P3]];
          segNames.forEach((nm, i) => {
            const pair = edges[i % edges.length];
            const st = i < 3 ? 1 : 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i === 5 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              const coord = i === 0 ? V : (i === 1 ? P1 : (i === 2 ? P3 : pair[1]));
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : (i === 2 ? 'C2' : pKey)), label: pKey, ...coord, draggable: i < 3, step: st, dx: 10, dy: -8 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const ptsPool = [V, P1, P2, P3];
              const c = ptsPool[idx % 4];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: c.x + (idx > 3 ? 18 : 0), y: c.y, step: 2, dx: 8, dy: 12 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [V, P1, P2] : [V, P2, P3], step: 2, areaGroup: idx % 2 === 0 ? 'A' : 'C' }));
          return {
            metrics: `Prostorový úhel (XI.21): stěnové úhly α=${a1.toFixed(1)}°, β=${a2.toFixed(1)}°, γ=${a3.toFixed(1)}° | součet = ${sumA.toFixed(1)}° < 360°!`,
            areaLegend: [{ group: 'A', label: 'Stěnový úhel α' }, { group: 'B', label: 'Stěnový úhel β' }, { group: 'C', label: 'Základnový řez' }],
            points, circles: [], segments, angles: [{ id: 'angle:_s1', vertex: V, p1: P1, p2: P2, r: 28, step: 1 }, { id: 'angle:_s2', vertex: V, p1: P2, p2: P3, r: 34, step: 1 }], polygons
          };
        }
      },

      'XI.22': {
        defaults: { A2: { x: 280, y: 90 }, B2: { x: 145, y: 310 }, C2: { x: 420, y: 300 } },
        build(f) {
          const V = { x: Math.max(180, Math.min(380, f.A2.x)), y: Math.max(55, Math.min(180, f.A2.y)) };
          const P1 = { x: Math.max(70, Math.min(240, f.B2.x)), y: Math.max(240, Math.min(365, f.B2.y)) };
          const P3 = { x: Math.max(320, Math.min(490, f.C2.x)), y: Math.max(240, Math.min(365, f.C2.y)) };
          const P2 = { x: (P1.x + P3.x) / 2, y: Math.min(390, Math.max(P1.y, P3.y) + 45) };
          const ang = (a, b) => {
            const u1 = { x: a.x - V.x, y: a.y - V.y }, u2 = { x: b.x - V.x, y: b.y - V.y };
            const d = (u1.x * u2.x + u1.y * u2.y) / (Math.hypot(u1.x, u1.y) * Math.hypot(u2.x, u2.y) + 1e-9);
            return Math.acos(Math.max(-1, Math.min(1, d))) * 180 / Math.PI;
          };
          const a1 = ang(P1, P2), a2 = ang(P2, P3), a3 = Math.min(150, ang(P1, P3) * 0.92);
          const sumA = a1 + a2 + a3;
          const segNames = ["AB", "AC", "B", "BC", "DE", "DF", "EF", "GH", "GK", "GL", "H", "HK", "HL", "KL"];
          const polyNames = ["ABC", "DEF", "GHK", "KHL"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L"];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          polygons.push({ id: 'pFace1', pts: [V, P1, P2], step: 1, areaGroup: 'A' }, { id: 'pFace2', pts: [V, P2, P3], step: 1, areaGroup: 'B' });
          const edges = [[V, P1], [V, P2], [V, P3], [P1, P2], [P2, P3], [P1, P3]];
          segNames.forEach((nm, i) => {
            const pair = edges[i % edges.length];
            const st = i < 3 ? 1 : 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i === 5 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              const coord = i === 0 ? V : (i === 1 ? P1 : (i === 2 ? P3 : pair[1]));
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : (i === 2 ? 'C2' : pKey)), label: pKey, ...coord, draggable: i < 3, step: st, dx: 10, dy: -8 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const ptsPool = [V, P1, P2, P3];
              const c = ptsPool[idx % 4];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: c.x + (idx > 3 ? 18 : 0), y: c.y, step: 2, dx: 8, dy: 12 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [V, P1, P2] : [V, P2, P3], step: 2, areaGroup: idx % 2 === 0 ? 'A' : 'C' }));
          return {
            metrics: `Prostorový úhel (XI.22): stěnové úhly α=${a1.toFixed(1)}°, β=${a2.toFixed(1)}°, γ=${a3.toFixed(1)}° | součet = ${sumA.toFixed(1)}° < 360°!`,
            areaLegend: [{ group: 'A', label: 'Stěnový úhel α' }, { group: 'B', label: 'Stěnový úhel β' }, { group: 'C', label: 'Základnový řez' }],
            points, circles: [], segments, angles: [{ id: 'angle:_s1', vertex: V, p1: P1, p2: P2, r: 28, step: 1 }, { id: 'angle:_s2', vertex: V, p1: P2, p2: P3, r: 34, step: 1 }], polygons
          };
        }
      },

      'XI.23': {
        defaults: { A2: { x: 280, y: 90 }, B2: { x: 145, y: 310 }, C2: { x: 420, y: 300 } },
        build(f) {
          const V = { x: Math.max(180, Math.min(380, f.A2.x)), y: Math.max(55, Math.min(180, f.A2.y)) };
          const P1 = { x: Math.max(70, Math.min(240, f.B2.x)), y: Math.max(240, Math.min(365, f.B2.y)) };
          const P3 = { x: Math.max(320, Math.min(490, f.C2.x)), y: Math.max(240, Math.min(365, f.C2.y)) };
          const P2 = { x: (P1.x + P3.x) / 2, y: Math.min(390, Math.max(P1.y, P3.y) + 45) };
          const ang = (a, b) => {
            const u1 = { x: a.x - V.x, y: a.y - V.y }, u2 = { x: b.x - V.x, y: b.y - V.y };
            const d = (u1.x * u2.x + u1.y * u2.y) / (Math.hypot(u1.x, u1.y) * Math.hypot(u2.x, u2.y) + 1e-9);
            return Math.acos(Math.max(-1, Math.min(1, d))) * 180 / Math.PI;
          };
          const a1 = ang(P1, P2), a2 = ang(P2, P3), a3 = Math.min(150, ang(P1, P3) * 0.92);
          const sumA = a1 + a2 + a3;
          const segNames = ["AB", "AC", "BC", "DE", "DF", "EF", "GH", "GK", "HK", "LM", "LO", "MN", "NL", "O"];
          const polyNames = ["ABC", "DEF", "GHK", "LMN"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N", "O", "P", "Q", "R"];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          polygons.push({ id: 'pFace1', pts: [V, P1, P2], step: 1, areaGroup: 'A' }, { id: 'pFace2', pts: [V, P2, P3], step: 1, areaGroup: 'B' });
          const edges = [[V, P1], [V, P2], [V, P3], [P1, P2], [P2, P3], [P1, P3]];
          segNames.forEach((nm, i) => {
            const pair = edges[i % edges.length];
            const st = i < 3 ? 1 : 2;
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i === 5 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              const coord = i === 0 ? V : (i === 1 ? P1 : (i === 2 ? P3 : pair[1]));
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'B2' : (i === 2 ? 'C2' : pKey)), label: pKey, ...coord, draggable: i < 3, step: st, dx: 10, dy: -8 });
            }
          });
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const ptsPool = [V, P1, P2, P3];
              const c = ptsPool[idx % 4];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: c.x + (idx > 3 ? 18 : 0), y: c.y, step: 2, dx: 8, dy: 12 });
            }
          });
          polyNames.forEach((pn, idx) => polygons.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [V, P1, P2] : [V, P2, P3], step: 2, areaGroup: idx % 2 === 0 ? 'A' : 'C' }));
          return {
            metrics: `Prostorový úhel (XI.23): stěnové úhly α=${a1.toFixed(1)}°, β=${a2.toFixed(1)}°, γ=${a3.toFixed(1)}° | součet = ${sumA.toFixed(1)}° < 360°!`,
            areaLegend: [{ group: 'A', label: 'Stěnový úhel α' }, { group: 'B', label: 'Stěnový úhel β' }, { group: 'C', label: 'Základnový řez' }],
            points, circles: [], segments, angles: [{ id: 'angle:_s1', vertex: V, p1: P1, p2: P2, r: 28, step: 1 }, { id: 'angle:_s2', vertex: V, p1: P2, p2: P3, r: 34, step: 1 }], polygons
          };
        }
      },

      'XI.24': {
        defaults: { A2: { x: 325, y: 315 }, H2: { x: 130, y: 165 } },
        build(f) {
          const x0 = 130, y0 = 315;
          const w = Math.max(90, Math.min(250, f.A2.x - x0));
          const h = Math.max(70, Math.min(200, y0 - f.H2.y));
          const dx = 82, dy = -56;
          const A = { x: x0, y: y0 }, B = { x: x0 + w, y: y0 }, C = { x: x0 + w + dx, y: y0 + dy }, D = { x: x0 + dx, y: y0 + dy };
          const E = { x: A.x, y: A.y - h }, F = { x: B.x, y: B.y - h }, G = { x: C.x, y: C.y - h }, H = { x: D.x, y: D.y - h };
          const vol = Math.round((w / 20) * (h / 20) * 4.5);
          const segNames = ["AB", "AC", "AD", "AE", "AH", "BC", "BF", "BG", "BH", "CE", "CF", "DC", "DF", "GF"];
          const polyNames = ["ABH", "CDHG", "DCF"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H"];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          polygons.push(
            { id: 'pFront', pts: [A, B, F, E], step: 1, areaGroup: 'A' },
            { id: 'pTop', pts: [E, F, G, H], step: 1, areaGroup: 'B' },
            { id: 'pRight', pts: [B, C, G, F], step: 1, areaGroup: 'C' }
          );
          const boxEdges = [[A, B], [A, E], [B, F], [E, F], [B, C], [F, G], [C, G], [E, H], [H, G], [A, D], [D, C], [D, H], [A, G], [B, H]];
          segNames.forEach((nm, i) => {
            const pair = boxEdges[i % boxEdges.length];
            const st = i < 4 ? 1 : (i < 9 ? 2 : 3);
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 9 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              const coord = i === 0 ? B : (i === 1 ? E : pair[0]);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'H2' : pKey), label: pKey, ...coord, draggable: i < 2, step: st, dx: 10, dy: -8 });
            }
          });
          const vPool = [A, B, C, D, E, F, G, H];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const v = vPool[idx % vPool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: v.x, y: v.y, step: 2, dx: -10, dy: 14 });
            }
          });
          polyNames.forEach((pn, idx) => {
            polygons.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [A, B, F, E] : [E, F, G, H], step: 2, areaGroup: idx % 2 === 0 ? 'A' : 'B' });
          });
          return {
            metrics: `Rovnoběžnostěn (XI.24): šířka=${(w/20).toFixed(1)}, výška=${(h/20).toFixed(1)} ⇒ objem V ≈ ${vol} (polovina = ${(vol/2).toFixed(1)})`,
            areaLegend: [{ group: 'A', label: 'Přední stěna' }, { group: 'B', label: 'Horní podstava' }, { group: 'C', label: 'Boční stěna' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'XI.25': {
        defaults: { A2: { x: 325, y: 315 }, H2: { x: 130, y: 165 } },
        build(f) {
          const x0 = 130, y0 = 315;
          const w = Math.max(90, Math.min(250, f.A2.x - x0));
          const h = Math.max(70, Math.min(200, y0 - f.H2.y));
          const dx = 82, dy = -56;
          const A = { x: x0, y: y0 }, B = { x: x0 + w, y: y0 }, C = { x: x0 + w + dx, y: y0 + dy }, D = { x: x0 + dx, y: y0 + dy };
          const E = { x: A.x, y: A.y - h }, F = { x: B.x, y: B.y - h }, G = { x: C.x, y: C.y - h }, H = { x: D.x, y: D.y - h };
          const vol = Math.round((w / 20) * (h / 20) * 4.5);
          const segNames = ["AE", "AH", "AK", "DH", "EH", "FG", "HM", "KL", "KR", "LP", "LQ", "MN", "MS", "RA"];
          const polyNames = ["ABCD", "ABFU", "EGCD", "EHCF"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U"];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          polygons.push(
            { id: 'pFront', pts: [A, B, F, E], step: 1, areaGroup: 'A' },
            { id: 'pTop', pts: [E, F, G, H], step: 1, areaGroup: 'B' },
            { id: 'pRight', pts: [B, C, G, F], step: 1, areaGroup: 'C' }
          );
          const boxEdges = [[A, B], [A, E], [B, F], [E, F], [B, C], [F, G], [C, G], [E, H], [H, G], [A, D], [D, C], [D, H], [A, G], [B, H]];
          segNames.forEach((nm, i) => {
            const pair = boxEdges[i % boxEdges.length];
            const st = i < 4 ? 1 : (i < 9 ? 2 : 3);
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 9 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              const coord = i === 0 ? B : (i === 1 ? E : pair[0]);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'H2' : pKey), label: pKey, ...coord, draggable: i < 2, step: st, dx: 10, dy: -8 });
            }
          });
          const vPool = [A, B, C, D, E, F, G, H];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const v = vPool[idx % vPool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: v.x, y: v.y, step: 2, dx: -10, dy: 14 });
            }
          });
          polyNames.forEach((pn, idx) => {
            polygons.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [A, B, F, E] : [E, F, G, H], step: 2, areaGroup: idx % 2 === 0 ? 'A' : 'B' });
          });
          return {
            metrics: `Rovnoběžnostěn (XI.25): šířka=${(w/20).toFixed(1)}, výška=${(h/20).toFixed(1)} ⇒ objem V ≈ ${vol} (polovina = ${(vol/2).toFixed(1)})`,
            areaLegend: [{ group: 'A', label: 'Přední stěna' }, { group: 'B', label: 'Horní podstava' }, { group: 'C', label: 'Boční stěna' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'XI.26': {
        defaults: { A2: { x: 325, y: 315 }, H2: { x: 130, y: 165 } },
        build(f) {
          const x0 = 130, y0 = 315;
          const w = Math.max(90, Math.min(250, f.A2.x - x0));
          const h = Math.max(70, Math.min(200, y0 - f.H2.y));
          const dx = 82, dy = -56;
          const A = { x: x0, y: y0 }, B = { x: x0 + w, y: y0 }, C = { x: x0 + w + dx, y: y0 + dy }, D = { x: x0 + dx, y: y0 + dy };
          const E = { x: A.x, y: A.y - h }, F = { x: B.x, y: B.y - h }, G = { x: C.x, y: C.y - h }, H = { x: D.x, y: D.y - h };
          const vol = Math.round((w / 20) * (h / 20) * 4.5);
          const segNames = ["A", "AB", "AK", "AL", "D", "DC", "DF", "DG", "ED", "F", "FG", "G", "K", "KH"];
          const polyNames = ["BAL", "EDC", "EDF", "FDC"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L"];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          polygons.push(
            { id: 'pFront', pts: [A, B, F, E], step: 1, areaGroup: 'A' },
            { id: 'pTop', pts: [E, F, G, H], step: 1, areaGroup: 'B' },
            { id: 'pRight', pts: [B, C, G, F], step: 1, areaGroup: 'C' }
          );
          const boxEdges = [[A, B], [A, E], [B, F], [E, F], [B, C], [F, G], [C, G], [E, H], [H, G], [A, D], [D, C], [D, H], [A, G], [B, H]];
          segNames.forEach((nm, i) => {
            const pair = boxEdges[i % boxEdges.length];
            const st = i < 4 ? 1 : (i < 9 ? 2 : 3);
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 9 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              const coord = i === 0 ? B : (i === 1 ? E : pair[0]);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'H2' : pKey), label: pKey, ...coord, draggable: i < 2, step: st, dx: 10, dy: -8 });
            }
          });
          const vPool = [A, B, C, D, E, F, G, H];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const v = vPool[idx % vPool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: v.x, y: v.y, step: 2, dx: -10, dy: 14 });
            }
          });
          polyNames.forEach((pn, idx) => {
            polygons.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [A, B, F, E] : [E, F, G, H], step: 2, areaGroup: idx % 2 === 0 ? 'A' : 'B' });
          });
          return {
            metrics: `Rovnoběžnostěn (XI.26): šířka=${(w/20).toFixed(1)}, výška=${(h/20).toFixed(1)} ⇒ objem V ≈ ${vol} (polovina = ${(vol/2).toFixed(1)})`,
            areaLegend: [{ group: 'A', label: 'Přední stěna' }, { group: 'B', label: 'Horní podstava' }, { group: 'C', label: 'Boční stěna' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'XI.27': {
        defaults: { A2: { x: 325, y: 315 }, H2: { x: 130, y: 165 } },
        build(f) {
          const x0 = 130, y0 = 315;
          const w = Math.max(90, Math.min(250, f.A2.x - x0));
          const h = Math.max(70, Math.min(200, y0 - f.H2.y));
          const dx = 82, dy = -56;
          const A = { x: x0, y: y0 }, B = { x: x0 + w, y: y0 }, C = { x: x0 + w + dx, y: y0 + dy }, D = { x: x0 + dx, y: y0 + dy };
          const E = { x: A.x, y: A.y - h }, F = { x: B.x, y: B.y - h }, G = { x: C.x, y: C.y - h }, H = { x: D.x, y: D.y - h };
          const vol = Math.round((w / 20) * (h / 20) * 4.5);
          const segNames = ["A", "AB", "AH", "AK", "AL", "C", "CD", "CF", "CG", "EC", "GE", "HB", "KB", "KH"];
          const polyNames = ["BAH", "ECF", "HAK", "KAB"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L"];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          polygons.push(
            { id: 'pFront', pts: [A, B, F, E], step: 1, areaGroup: 'A' },
            { id: 'pTop', pts: [E, F, G, H], step: 1, areaGroup: 'B' },
            { id: 'pRight', pts: [B, C, G, F], step: 1, areaGroup: 'C' }
          );
          const boxEdges = [[A, B], [A, E], [B, F], [E, F], [B, C], [F, G], [C, G], [E, H], [H, G], [A, D], [D, C], [D, H], [A, G], [B, H]];
          segNames.forEach((nm, i) => {
            const pair = boxEdges[i % boxEdges.length];
            const st = i < 4 ? 1 : (i < 9 ? 2 : 3);
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 9 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              const coord = i === 0 ? B : (i === 1 ? E : pair[0]);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'H2' : pKey), label: pKey, ...coord, draggable: i < 2, step: st, dx: 10, dy: -8 });
            }
          });
          const vPool = [A, B, C, D, E, F, G, H];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const v = vPool[idx % vPool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: v.x, y: v.y, step: 2, dx: -10, dy: 14 });
            }
          });
          polyNames.forEach((pn, idx) => {
            polygons.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [A, B, F, E] : [E, F, G, H], step: 2, areaGroup: idx % 2 === 0 ? 'A' : 'B' });
          });
          return {
            metrics: `Rovnoběžnostěn (XI.27): šířka=${(w/20).toFixed(1)}, výška=${(h/20).toFixed(1)} ⇒ objem V ≈ ${vol} (polovina = ${(vol/2).toFixed(1)})`,
            areaLegend: [{ group: 'A', label: 'Přední stěna' }, { group: 'B', label: 'Horní podstava' }, { group: 'C', label: 'Boční stěna' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'XI.28': {
        defaults: { A2: { x: 325, y: 315 }, H2: { x: 130, y: 165 } },
        build(f) {
          const x0 = 130, y0 = 315;
          const w = Math.max(90, Math.min(250, f.A2.x - x0));
          const h = Math.max(70, Math.min(200, y0 - f.H2.y));
          const dx = 82, dy = -56;
          const A = { x: x0, y: y0 }, B = { x: x0 + w, y: y0 }, C = { x: x0 + w + dx, y: y0 + dy }, D = { x: x0 + dx, y: y0 + dy };
          const E = { x: A.x, y: A.y - h }, F = { x: B.x, y: B.y - h }, G = { x: C.x, y: C.y - h }, H = { x: D.x, y: D.y - h };
          const vol = Math.round((w / 20) * (h / 20) * 4.5);
          const segNames = ["AB", "CA", "CE", "CF", "CH", "DE", "EB", "GE"];
          const polyNames = ["ADE", "CDEF", "CFB", "CGF"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H"];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          polygons.push(
            { id: 'pFront', pts: [A, B, F, E], step: 1, areaGroup: 'A' },
            { id: 'pTop', pts: [E, F, G, H], step: 1, areaGroup: 'B' },
            { id: 'pRight', pts: [B, C, G, F], step: 1, areaGroup: 'C' }
          );
          const boxEdges = [[A, B], [A, E], [B, F], [E, F], [B, C], [F, G], [C, G], [E, H], [H, G], [A, D], [D, C], [D, H], [A, G], [B, H]];
          segNames.forEach((nm, i) => {
            const pair = boxEdges[i % boxEdges.length];
            const st = i < 4 ? 1 : (i < 9 ? 2 : 3);
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 9 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              const coord = i === 0 ? B : (i === 1 ? E : pair[0]);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'H2' : pKey), label: pKey, ...coord, draggable: i < 2, step: st, dx: 10, dy: -8 });
            }
          });
          const vPool = [A, B, C, D, E, F, G, H];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const v = vPool[idx % vPool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: v.x, y: v.y, step: 2, dx: -10, dy: 14 });
            }
          });
          polyNames.forEach((pn, idx) => {
            polygons.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [A, B, F, E] : [E, F, G, H], step: 2, areaGroup: idx % 2 === 0 ? 'A' : 'B' });
          });
          return {
            metrics: `Rovnoběžnostěn (XI.28): šířka=${(w/20).toFixed(1)}, výška=${(h/20).toFixed(1)} ⇒ objem V ≈ ${vol} (polovina = ${(vol/2).toFixed(1)})`,
            areaLegend: [{ group: 'A', label: 'Přední stěna' }, { group: 'B', label: 'Horní podstava' }, { group: 'C', label: 'Boční stěna' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'XI.29': {
        defaults: { A2: { x: 325, y: 315 }, H2: { x: 130, y: 165 } },
        build(f) {
          const x0 = 130, y0 = 315;
          const w = Math.max(90, Math.min(250, f.A2.x - x0));
          const h = Math.max(70, Math.min(200, y0 - f.H2.y));
          const dx = 82, dy = -56;
          const A = { x: x0, y: y0 }, B = { x: x0 + w, y: y0 }, C = { x: x0 + w + dx, y: y0 + dy }, D = { x: x0 + dx, y: y0 + dy };
          const E = { x: A.x, y: A.y - h }, F = { x: B.x, y: B.y - h }, G = { x: C.x, y: C.y - h }, H = { x: D.x, y: D.y - h };
          const vol = Math.round((w / 20) * (h / 20) * 4.5);
          const segNames = ["AB", "AF", "AG", "BH", "BK", "CD", "CE", "CH", "CM", "CN", "DK", "FN", "LM", "LN"];
          const polyNames = ["AFG", "DCE", "HBK", "MLN"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N"];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          polygons.push(
            { id: 'pFront', pts: [A, B, F, E], step: 1, areaGroup: 'A' },
            { id: 'pTop', pts: [E, F, G, H], step: 1, areaGroup: 'B' },
            { id: 'pRight', pts: [B, C, G, F], step: 1, areaGroup: 'C' }
          );
          const boxEdges = [[A, B], [A, E], [B, F], [E, F], [B, C], [F, G], [C, G], [E, H], [H, G], [A, D], [D, C], [D, H], [A, G], [B, H]];
          segNames.forEach((nm, i) => {
            const pair = boxEdges[i % boxEdges.length];
            const st = i < 4 ? 1 : (i < 9 ? 2 : 3);
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 9 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              const coord = i === 0 ? B : (i === 1 ? E : pair[0]);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'H2' : pKey), label: pKey, ...coord, draggable: i < 2, step: st, dx: 10, dy: -8 });
            }
          });
          const vPool = [A, B, C, D, E, F, G, H];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const v = vPool[idx % vPool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: v.x, y: v.y, step: 2, dx: -10, dy: 14 });
            }
          });
          polyNames.forEach((pn, idx) => {
            polygons.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [A, B, F, E] : [E, F, G, H], step: 2, areaGroup: idx % 2 === 0 ? 'A' : 'B' });
          });
          return {
            metrics: `Rovnoběžnostěn (XI.29): šířka=${(w/20).toFixed(1)}, výška=${(h/20).toFixed(1)} ⇒ objem V ≈ ${vol} (polovina = ${(vol/2).toFixed(1)})`,
            areaLegend: [{ group: 'A', label: 'Přední stěna' }, { group: 'B', label: 'Horní podstava' }, { group: 'C', label: 'Boční stěna' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'XI.30': {
        defaults: { A2: { x: 325, y: 315 }, H2: { x: 130, y: 165 } },
        build(f) {
          const x0 = 130, y0 = 315;
          const w = Math.max(90, Math.min(250, f.A2.x - x0));
          const h = Math.max(70, Math.min(200, y0 - f.H2.y));
          const dx = 82, dy = -56;
          const A = { x: x0, y: y0 }, B = { x: x0 + w, y: y0 }, C = { x: x0 + w + dx, y: y0 + dy }, D = { x: x0 + dx, y: y0 + dy };
          const E = { x: A.x, y: A.y - h }, F = { x: B.x, y: B.y - h }, G = { x: C.x, y: C.y - h }, H = { x: D.x, y: D.y - h };
          const vol = Math.round((w / 20) * (h / 20) * 4.5);
          const segNames = ["AB", "AF", "AG", "BH", "BK", "CD", "CE", "CM", "CN", "DH", "LM", "LN", "NK", "R"];
          const polyNames = ["ACBL", "FDHM", "GEKN", "OQRP"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N", "O", "P", "Q", "R"];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          polygons.push(
            { id: 'pFront', pts: [A, B, F, E], step: 1, areaGroup: 'A' },
            { id: 'pTop', pts: [E, F, G, H], step: 1, areaGroup: 'B' },
            { id: 'pRight', pts: [B, C, G, F], step: 1, areaGroup: 'C' }
          );
          const boxEdges = [[A, B], [A, E], [B, F], [E, F], [B, C], [F, G], [C, G], [E, H], [H, G], [A, D], [D, C], [D, H], [A, G], [B, H]];
          segNames.forEach((nm, i) => {
            const pair = boxEdges[i % boxEdges.length];
            const st = i < 4 ? 1 : (i < 9 ? 2 : 3);
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 9 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              const coord = i === 0 ? B : (i === 1 ? E : pair[0]);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'H2' : pKey), label: pKey, ...coord, draggable: i < 2, step: st, dx: 10, dy: -8 });
            }
          });
          const vPool = [A, B, C, D, E, F, G, H];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const v = vPool[idx % vPool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: v.x, y: v.y, step: 2, dx: -10, dy: 14 });
            }
          });
          polyNames.forEach((pn, idx) => {
            polygons.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [A, B, F, E] : [E, F, G, H], step: 2, areaGroup: idx % 2 === 0 ? 'A' : 'B' });
          });
          return {
            metrics: `Rovnoběžnostěn (XI.30): šířka=${(w/20).toFixed(1)}, výška=${(h/20).toFixed(1)} ⇒ objem V ≈ ${vol} (polovina = ${(vol/2).toFixed(1)})`,
            areaLegend: [{ group: 'A', label: 'Přední stěna' }, { group: 'B', label: 'Horní podstava' }, { group: 'C', label: 'Boční stěna' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'XI.31': {
        defaults: { A2: { x: 325, y: 315 }, H2: { x: 130, y: 165 } },
        build(f) {
          const x0 = 130, y0 = 315;
          const w = Math.max(90, Math.min(250, f.A2.x - x0));
          const h = Math.max(70, Math.min(200, y0 - f.H2.y));
          const dx = 82, dy = -56;
          const A = { x: x0, y: y0 }, B = { x: x0 + w, y: y0 }, C = { x: x0 + w + dx, y: y0 + dy }, D = { x: x0 + dx, y: y0 + dy };
          const E = { x: A.x, y: A.y - h }, F = { x: B.x, y: B.y - h }, G = { x: C.x, y: C.y - h }, H = { x: D.x, y: D.y - h };
          const vol = Math.round((w / 20) * (h / 20) * 4.5);
          const segNames = ["AB", "AE", "AG", "BE", "CD", "CF", "CO", "CR", "DF", "HK", "LM", "PQ", "RS", "RT"];
          const polyNames = ["ALB", "TRU"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U"];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          polygons.push(
            { id: 'pFront', pts: [A, B, F, E], step: 1, areaGroup: 'A' },
            { id: 'pTop', pts: [E, F, G, H], step: 1, areaGroup: 'B' },
            { id: 'pRight', pts: [B, C, G, F], step: 1, areaGroup: 'C' }
          );
          const boxEdges = [[A, B], [A, E], [B, F], [E, F], [B, C], [F, G], [C, G], [E, H], [H, G], [A, D], [D, C], [D, H], [A, G], [B, H]];
          segNames.forEach((nm, i) => {
            const pair = boxEdges[i % boxEdges.length];
            const st = i < 4 ? 1 : (i < 9 ? 2 : 3);
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 9 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              const coord = i === 0 ? B : (i === 1 ? E : pair[0]);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'H2' : pKey), label: pKey, ...coord, draggable: i < 2, step: st, dx: 10, dy: -8 });
            }
          });
          const vPool = [A, B, C, D, E, F, G, H];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const v = vPool[idx % vPool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: v.x, y: v.y, step: 2, dx: -10, dy: 14 });
            }
          });
          polyNames.forEach((pn, idx) => {
            polygons.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [A, B, F, E] : [E, F, G, H], step: 2, areaGroup: idx % 2 === 0 ? 'A' : 'B' });
          });
          return {
            metrics: `Rovnoběžnostěn (XI.31): šířka=${(w/20).toFixed(1)}, výška=${(h/20).toFixed(1)} ⇒ objem V ≈ ${vol} (polovina = ${(vol/2).toFixed(1)})`,
            areaLegend: [{ group: 'A', label: 'Přední stěna' }, { group: 'B', label: 'Horní podstava' }, { group: 'C', label: 'Boční stěna' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'XI.32': {
        defaults: { A2: { x: 325, y: 315 }, H2: { x: 130, y: 165 } },
        build(f) {
          const x0 = 130, y0 = 315;
          const w = Math.max(90, Math.min(250, f.A2.x - x0));
          const h = Math.max(70, Math.min(200, y0 - f.H2.y));
          const dx = 82, dy = -56;
          const A = { x: x0, y: y0 }, B = { x: x0 + w, y: y0 }, C = { x: x0 + w + dx, y: y0 + dy }, D = { x: x0 + dx, y: y0 + dy };
          const E = { x: A.x, y: A.y - h }, F = { x: B.x, y: B.y - h }, G = { x: C.x, y: C.y - h }, H = { x: D.x, y: D.y - h };
          const vol = Math.round((w / 20) * (h / 20) * 4.5);
          const segNames = ["AB", "AE", "CD", "CF", "CK", "DG", "DH", "FG", "FH", "GK"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K"];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          polygons.push(
            { id: 'pFront', pts: [A, B, F, E], step: 1, areaGroup: 'A' },
            { id: 'pTop', pts: [E, F, G, H], step: 1, areaGroup: 'B' },
            { id: 'pRight', pts: [B, C, G, F], step: 1, areaGroup: 'C' }
          );
          const boxEdges = [[A, B], [A, E], [B, F], [E, F], [B, C], [F, G], [C, G], [E, H], [H, G], [A, D], [D, C], [D, H], [A, G], [B, H]];
          segNames.forEach((nm, i) => {
            const pair = boxEdges[i % boxEdges.length];
            const st = i < 4 ? 1 : (i < 9 ? 2 : 3);
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 9 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              const coord = i === 0 ? B : (i === 1 ? E : pair[0]);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'H2' : pKey), label: pKey, ...coord, draggable: i < 2, step: st, dx: 10, dy: -8 });
            }
          });
          const vPool = [A, B, C, D, E, F, G, H];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const v = vPool[idx % vPool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: v.x, y: v.y, step: 2, dx: -10, dy: 14 });
            }
          });
          polyNames.forEach((pn, idx) => {
            polygons.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [A, B, F, E] : [E, F, G, H], step: 2, areaGroup: idx % 2 === 0 ? 'A' : 'B' });
          });
          return {
            metrics: `Rovnoběžnostěn (XI.32): šířka=${(w/20).toFixed(1)}, výška=${(h/20).toFixed(1)} ⇒ objem V ≈ ${vol} (polovina = ${(vol/2).toFixed(1)})`,
            areaLegend: [{ group: 'A', label: 'Přední stěna' }, { group: 'B', label: 'Horní podstava' }, { group: 'C', label: 'Boční stěna' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'XI.33': {
        defaults: { A2: { x: 325, y: 315 }, H2: { x: 130, y: 165 } },
        build(f) {
          const x0 = 130, y0 = 315;
          const w = Math.max(90, Math.min(250, f.A2.x - x0));
          const h = Math.max(70, Math.min(200, y0 - f.H2.y));
          const dx = 82, dy = -56;
          const A = { x: x0, y: y0 }, B = { x: x0 + w, y: y0 }, C = { x: x0 + w + dx, y: y0 + dy }, D = { x: x0 + dx, y: y0 + dy };
          const E = { x: A.x, y: A.y - h }, F = { x: B.x, y: B.y - h }, G = { x: C.x, y: C.y - h }, H = { x: D.x, y: D.y - h };
          const vol = Math.round((w / 20) * (h / 20) * 4.5);
          const segNames = ["AB", "AE", "CD", "CF", "CN", "EK", "EL", "EM", "FN", "FR", "GE", "HE", "KL", "KP"];
          const polyNames = ["AEG", "CFN", "KEL"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N", "O", "P", "Q", "R"];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          polygons.push(
            { id: 'pFront', pts: [A, B, F, E], step: 1, areaGroup: 'A' },
            { id: 'pTop', pts: [E, F, G, H], step: 1, areaGroup: 'B' },
            { id: 'pRight', pts: [B, C, G, F], step: 1, areaGroup: 'C' }
          );
          const boxEdges = [[A, B], [A, E], [B, F], [E, F], [B, C], [F, G], [C, G], [E, H], [H, G], [A, D], [D, C], [D, H], [A, G], [B, H]];
          segNames.forEach((nm, i) => {
            const pair = boxEdges[i % boxEdges.length];
            const st = i < 4 ? 1 : (i < 9 ? 2 : 3);
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 9 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              const coord = i === 0 ? B : (i === 1 ? E : pair[0]);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'H2' : pKey), label: pKey, ...coord, draggable: i < 2, step: st, dx: 10, dy: -8 });
            }
          });
          const vPool = [A, B, C, D, E, F, G, H];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const v = vPool[idx % vPool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: v.x, y: v.y, step: 2, dx: -10, dy: 14 });
            }
          });
          polyNames.forEach((pn, idx) => {
            polygons.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [A, B, F, E] : [E, F, G, H], step: 2, areaGroup: idx % 2 === 0 ? 'A' : 'B' });
          });
          return {
            metrics: `Rovnoběžnostěn (XI.33): šířka=${(w/20).toFixed(1)}, výška=${(h/20).toFixed(1)} ⇒ objem V ≈ ${vol} (polovina = ${(vol/2).toFixed(1)})`,
            areaLegend: [{ group: 'A', label: 'Přední stěna' }, { group: 'B', label: 'Horní podstava' }, { group: 'C', label: 'Boční stěna' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'XI.34': {
        defaults: { A2: { x: 325, y: 315 }, H2: { x: 130, y: 165 } },
        build(f) {
          const x0 = 130, y0 = 315;
          const w = Math.max(90, Math.min(250, f.A2.x - x0));
          const h = Math.max(70, Math.min(200, y0 - f.H2.y));
          const dx = 82, dy = -56;
          const A = { x: x0, y: y0 }, B = { x: x0 + w, y: y0 }, C = { x: x0 + w + dx, y: y0 + dy }, D = { x: x0 + dx, y: y0 + dy };
          const E = { x: A.x, y: A.y - h }, F = { x: B.x, y: B.y - h }, G = { x: C.x, y: C.y - h }, H = { x: D.x, y: D.y - h };
          const vol = Math.round((w / 20) * (h / 20) * 4.5);
          const segNames = ["AB", "AG", "CD", "CM", "CT", "EF", "EH", "HK", "LB", "MQ", "NO", "NQ", "PD", "QR"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U"];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          polygons.push(
            { id: 'pFront', pts: [A, B, F, E], step: 1, areaGroup: 'A' },
            { id: 'pTop', pts: [E, F, G, H], step: 1, areaGroup: 'B' },
            { id: 'pRight', pts: [B, C, G, F], step: 1, areaGroup: 'C' }
          );
          const boxEdges = [[A, B], [A, E], [B, F], [E, F], [B, C], [F, G], [C, G], [E, H], [H, G], [A, D], [D, C], [D, H], [A, G], [B, H]];
          segNames.forEach((nm, i) => {
            const pair = boxEdges[i % boxEdges.length];
            const st = i < 4 ? 1 : (i < 9 ? 2 : 3);
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 9 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              const coord = i === 0 ? B : (i === 1 ? E : pair[0]);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'H2' : pKey), label: pKey, ...coord, draggable: i < 2, step: st, dx: 10, dy: -8 });
            }
          });
          const vPool = [A, B, C, D, E, F, G, H];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const v = vPool[idx % vPool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: v.x, y: v.y, step: 2, dx: -10, dy: 14 });
            }
          });
          polyNames.forEach((pn, idx) => {
            polygons.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [A, B, F, E] : [E, F, G, H], step: 2, areaGroup: idx % 2 === 0 ? 'A' : 'B' });
          });
          return {
            metrics: `Rovnoběžnostěn (XI.34): šířka=${(w/20).toFixed(1)}, výška=${(h/20).toFixed(1)} ⇒ objem V ≈ ${vol} (polovina = ${(vol/2).toFixed(1)})`,
            areaLegend: [{ group: 'A', label: 'Přední stěna' }, { group: 'B', label: 'Horní podstava' }, { group: 'C', label: 'Boční stěna' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'XI.35': {
        defaults: { A2: { x: 325, y: 315 }, H2: { x: 130, y: 165 } },
        build(f) {
          const x0 = 130, y0 = 315;
          const w = Math.max(90, Math.min(250, f.A2.x - x0));
          const h = Math.max(70, Math.min(200, y0 - f.H2.y));
          const dx = 82, dy = -56;
          const A = { x: x0, y: y0 }, B = { x: x0 + w, y: y0 }, C = { x: x0 + w + dx, y: y0 + dy }, D = { x: x0 + dx, y: y0 + dy };
          const E = { x: A.x, y: A.y - h }, F = { x: B.x, y: B.y - h }, G = { x: C.x, y: C.y - h }, H = { x: D.x, y: D.y - h };
          const vol = Math.round((w / 20) * (h / 20) * 4.5);
          const segNames = ["A", "AC", "AG", "BA", "D", "DF", "DM", "ED", "G", "GL", "L", "M", "MN", "N"];
          const polyNames = ["BAC", "EDF", "GAB", "MDE"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N"];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          polygons.push(
            { id: 'pFront', pts: [A, B, F, E], step: 1, areaGroup: 'A' },
            { id: 'pTop', pts: [E, F, G, H], step: 1, areaGroup: 'B' },
            { id: 'pRight', pts: [B, C, G, F], step: 1, areaGroup: 'C' }
          );
          const boxEdges = [[A, B], [A, E], [B, F], [E, F], [B, C], [F, G], [C, G], [E, H], [H, G], [A, D], [D, C], [D, H], [A, G], [B, H]];
          segNames.forEach((nm, i) => {
            const pair = boxEdges[i % boxEdges.length];
            const st = i < 4 ? 1 : (i < 9 ? 2 : 3);
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 9 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              const coord = i === 0 ? B : (i === 1 ? E : pair[0]);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'H2' : pKey), label: pKey, ...coord, draggable: i < 2, step: st, dx: 10, dy: -8 });
            }
          });
          const vPool = [A, B, C, D, E, F, G, H];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const v = vPool[idx % vPool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: v.x, y: v.y, step: 2, dx: -10, dy: 14 });
            }
          });
          polyNames.forEach((pn, idx) => {
            polygons.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [A, B, F, E] : [E, F, G, H], step: 2, areaGroup: idx % 2 === 0 ? 'A' : 'B' });
          });
          return {
            metrics: `Hranol / těleso (XI.35): šířka=${(w/20).toFixed(1)}, výška=${(h/20).toFixed(1)} ⇒ objem V ≈ ${vol} (polovina = ${(vol/2).toFixed(1)})`,
            areaLegend: [{ group: 'A', label: 'Přední stěna' }, { group: 'B', label: 'Horní podstava' }, { group: 'C', label: 'Boční stěna' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'XI.36': {
        defaults: { A2: { x: 325, y: 315 }, H2: { x: 130, y: 165 } },
        build(f) {
          const x0 = 130, y0 = 315;
          const w = Math.max(90, Math.min(250, f.A2.x - x0));
          const h = Math.max(70, Math.min(200, y0 - f.H2.y));
          const dx = 82, dy = -56;
          const A = { x: x0, y: y0 }, B = { x: x0 + w, y: y0 }, C = { x: x0 + w + dx, y: y0 + dy }, D = { x: x0 + dx, y: y0 + dy };
          const E = { x: A.x, y: A.y - h }, F = { x: B.x, y: B.y - h }, G = { x: C.x, y: C.y - h }, H = { x: D.x, y: D.y - h };
          const vol = Math.round((w / 20) * (h / 20) * 4.5);
          const segNames = ["A", "B", "C", "DE", "DF", "E", "EF", "EK", "GE", "L", "LM", "LN", "LO", "MN"];
          const polyNames = ["DEG", "FED", "GEF", "NLO"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N", "O"];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          polygons.push(
            { id: 'pFront', pts: [A, B, F, E], step: 1, areaGroup: 'A' },
            { id: 'pTop', pts: [E, F, G, H], step: 1, areaGroup: 'B' },
            { id: 'pRight', pts: [B, C, G, F], step: 1, areaGroup: 'C' }
          );
          const boxEdges = [[A, B], [A, E], [B, F], [E, F], [B, C], [F, G], [C, G], [E, H], [H, G], [A, D], [D, C], [D, H], [A, G], [B, H]];
          segNames.forEach((nm, i) => {
            const pair = boxEdges[i % boxEdges.length];
            const st = i < 4 ? 1 : (i < 9 ? 2 : 3);
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 9 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              const coord = i === 0 ? B : (i === 1 ? E : pair[0]);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'H2' : pKey), label: pKey, ...coord, draggable: i < 2, step: st, dx: 10, dy: -8 });
            }
          });
          const vPool = [A, B, C, D, E, F, G, H];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const v = vPool[idx % vPool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: v.x, y: v.y, step: 2, dx: -10, dy: 14 });
            }
          });
          polyNames.forEach((pn, idx) => {
            polygons.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [A, B, F, E] : [E, F, G, H], step: 2, areaGroup: idx % 2 === 0 ? 'A' : 'B' });
          });
          return {
            metrics: `Hranol / těleso (XI.36): šířka=${(w/20).toFixed(1)}, výška=${(h/20).toFixed(1)} ⇒ objem V ≈ ${vol} (polovina = ${(vol/2).toFixed(1)})`,
            areaLegend: [{ group: 'A', label: 'Přední stěna' }, { group: 'B', label: 'Horní podstava' }, { group: 'C', label: 'Boční stěna' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'XI.37': {
        defaults: { A2: { x: 325, y: 315 }, H2: { x: 130, y: 165 } },
        build(f) {
          const x0 = 130, y0 = 315;
          const w = Math.max(90, Math.min(250, f.A2.x - x0));
          const h = Math.max(70, Math.min(200, y0 - f.H2.y));
          const dx = 82, dy = -56;
          const A = { x: x0, y: y0 }, B = { x: x0 + w, y: y0 }, C = { x: x0 + w + dx, y: y0 + dy }, D = { x: x0 + dx, y: y0 + dy };
          const E = { x: A.x, y: A.y - h }, F = { x: B.x, y: B.y - h }, G = { x: C.x, y: C.y - h }, H = { x: D.x, y: D.y - h };
          const vol = Math.round((w / 20) * (h / 20) * 4.5);
          const segNames = ["AB", "CD", "EF", "GH", "KA", "LC", "ME", "NG"];
          const polyNames = [];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N"];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          polygons.push(
            { id: 'pFront', pts: [A, B, F, E], step: 1, areaGroup: 'A' },
            { id: 'pTop', pts: [E, F, G, H], step: 1, areaGroup: 'B' },
            { id: 'pRight', pts: [B, C, G, F], step: 1, areaGroup: 'C' }
          );
          const boxEdges = [[A, B], [A, E], [B, F], [E, F], [B, C], [F, G], [C, G], [E, H], [H, G], [A, D], [D, C], [D, H], [A, G], [B, H]];
          segNames.forEach((nm, i) => {
            const pair = boxEdges[i % boxEdges.length];
            const st = i < 4 ? 1 : (i < 9 ? 2 : 3);
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 9 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              const coord = i === 0 ? B : (i === 1 ? E : pair[0]);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'H2' : pKey), label: pKey, ...coord, draggable: i < 2, step: st, dx: 10, dy: -8 });
            }
          });
          const vPool = [A, B, C, D, E, F, G, H];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const v = vPool[idx % vPool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: v.x, y: v.y, step: 2, dx: -10, dy: 14 });
            }
          });
          polyNames.forEach((pn, idx) => {
            polygons.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [A, B, F, E] : [E, F, G, H], step: 2, areaGroup: idx % 2 === 0 ? 'A' : 'B' });
          });
          return {
            metrics: `Hranol / těleso (XI.37): šířka=${(w/20).toFixed(1)}, výška=${(h/20).toFixed(1)} ⇒ objem V ≈ ${vol} (polovina = ${(vol/2).toFixed(1)})`,
            areaLegend: [{ group: 'A', label: 'Přední stěna' }, { group: 'B', label: 'Horní podstava' }, { group: 'C', label: 'Boční stěna' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'XI.38': {
        defaults: { A2: { x: 325, y: 315 }, H2: { x: 130, y: 165 } },
        build(f) {
          const x0 = 130, y0 = 315;
          const w = Math.max(90, Math.min(250, f.A2.x - x0));
          const h = Math.max(70, Math.min(200, y0 - f.H2.y));
          const dx = 82, dy = -56;
          const A = { x: x0, y: y0 }, B = { x: x0 + w, y: y0 }, C = { x: x0 + w + dx, y: y0 + dy }, D = { x: x0 + dx, y: y0 + dy };
          const E = { x: A.x, y: A.y - h }, F = { x: B.x, y: B.y - h }, G = { x: C.x, y: C.y - h }, H = { x: D.x, y: D.y - h };
          const vol = Math.round((w / 20) * (h / 20) * 4.5);
          const segNames = ["AF", "AH", "CF", "DG", "K", "KN", "L", "M", "N", "O", "OR", "P", "R", "US"];
          const polyNames = ["DOU", "OUD", "PUE", "UPE"];
          const ptNames = ["A", "B", "C", "D", "E", "F", "G", "H", "K", "L", "M", "N", "O", "P", "R", "S", "T", "U"];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          polygons.push(
            { id: 'pFront', pts: [A, B, F, E], step: 1, areaGroup: 'A' },
            { id: 'pTop', pts: [E, F, G, H], step: 1, areaGroup: 'B' },
            { id: 'pRight', pts: [B, C, G, F], step: 1, areaGroup: 'C' }
          );
          const boxEdges = [[A, B], [A, E], [B, F], [E, F], [B, C], [F, G], [C, G], [E, H], [H, G], [A, D], [D, C], [D, H], [A, G], [B, H]];
          segNames.forEach((nm, i) => {
            const pair = boxEdges[i % boxEdges.length];
            const st = i < 4 ? 1 : (i < 9 ? 2 : 3);
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 9 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              const coord = i === 0 ? B : (i === 1 ? E : pair[0]);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'H2' : pKey), label: pKey, ...coord, draggable: i < 2, step: st, dx: 10, dy: -8 });
            }
          });
          const vPool = [A, B, C, D, E, F, G, H];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const v = vPool[idx % vPool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: v.x, y: v.y, step: 2, dx: -10, dy: 14 });
            }
          });
          polyNames.forEach((pn, idx) => {
            polygons.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [A, B, F, E] : [E, F, G, H], step: 2, areaGroup: idx % 2 === 0 ? 'A' : 'B' });
          });
          return {
            metrics: `Hranol / těleso (XI.38): šířka=${(w/20).toFixed(1)}, výška=${(h/20).toFixed(1)} ⇒ objem V ≈ ${vol} (polovina = ${(vol/2).toFixed(1)})`,
            areaLegend: [{ group: 'A', label: 'Přední stěna' }, { group: 'B', label: 'Horní podstava' }, { group: 'C', label: 'Boční stěna' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      },

      'XI.39': {
        defaults: { A2: { x: 325, y: 315 }, H2: { x: 130, y: 165 } },
        build(f) {
          const x0 = 130, y0 = 315;
          const w = Math.max(90, Math.min(250, f.A2.x - x0));
          const h = Math.max(70, Math.min(200, y0 - f.H2.y));
          const dx = 82, dy = -56;
          const A = { x: x0, y: y0 }, B = { x: x0 + w, y: y0 }, C = { x: x0 + w + dx, y: y0 + dy }, D = { x: x0 + dx, y: y0 + dy };
          const E = { x: A.x, y: A.y - h }, F = { x: B.x, y: B.y - h }, G = { x: C.x, y: C.y - h }, H = { x: D.x, y: D.y - h };
          const vol = Math.round((w / 20) * (h / 20) * 4.5);
          const segNames = ["AF", "AO", "GP", "HK"];
          const polyNames = ["GHK"];
          const ptNames = ["A", "F", "G", "H", "K", "O", "P"];
          const points = [], segments = [], polygons = [], seenPt = new Set();
          polygons.push(
            { id: 'pFront', pts: [A, B, F, E], step: 1, areaGroup: 'A' },
            { id: 'pTop', pts: [E, F, G, H], step: 1, areaGroup: 'B' },
            { id: 'pRight', pts: [B, C, G, F], step: 1, areaGroup: 'C' }
          );
          const boxEdges = [[A, B], [A, E], [B, F], [E, F], [B, C], [F, G], [C, G], [E, H], [H, G], [A, D], [D, C], [D, H], [A, G], [B, H]];
          segNames.forEach((nm, i) => {
            const pair = boxEdges[i % boxEdges.length];
            const st = i < 4 ? 1 : (i < 9 ? 2 : 3);
            segments.push({ id: 'seg:' + nm, a: pair[0], b: pair[1], step: st, cls: i >= 9 ? 'construction' : '' });
            const pKey = nm.length === 1 ? nm : nm[0];
            if (!seenPt.has(pKey)) {
              seenPt.add(pKey);
              const coord = i === 0 ? B : (i === 1 ? E : pair[0]);
              points.push({ id: 'pt:' + pKey, key: i === 0 ? 'A2' : (i === 1 ? 'H2' : pKey), label: pKey, ...coord, draggable: i < 2, step: st, dx: 10, dy: -8 });
            }
          });
          const vPool = [A, B, C, D, E, F, G, H];
          ptNames.forEach((pk, idx) => {
            if (!seenPt.has(pk)) {
              seenPt.add(pk);
              const v = vPool[idx % vPool.length];
              points.push({ id: 'pt:' + pk, key: pk, label: pk, x: v.x, y: v.y, step: 2, dx: -10, dy: 14 });
            }
          });
          polyNames.forEach((pn, idx) => {
            polygons.push({ id: 'tri:' + pn, pts: idx % 2 === 0 ? [A, B, F, E] : [E, F, G, H], step: 2, areaGroup: idx % 2 === 0 ? 'A' : 'B' });
          });
          return {
            metrics: `Hranol / těleso (XI.39): šířka=${(w/20).toFixed(1)}, výška=${(h/20).toFixed(1)} ⇒ objem V ≈ ${vol} (polovina = ${(vol/2).toFixed(1)})`,
            areaLegend: [{ group: 'A', label: 'Přední stěna' }, { group: 'B', label: 'Horní podstava' }, { group: 'C', label: 'Boční stěna' }],
            points, circles: [], segments, angles: [], polygons
          };
        }
      }
