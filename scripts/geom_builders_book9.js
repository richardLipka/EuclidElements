      'IX.1': {
        defaults: { A2: { x: 185, y: 90 }, B2: { x: 245, y: 150 } },
        build(f) {
          const x0 = 65;
          const k = Math.max(1, Math.min(3, Math.round((f.A2.x - x0) / 55)));
          const m = Math.max(2, Math.min(4, Math.round((f.B2.x - x0) / 55)));
          const p = 2, q = 3;
          const a = (p * k) * (q * k), b = (p * m) * (q * m);
          const c = a * b, d = a * a, e = a * b;
          const rt = Math.round(Math.sqrt(c));
          const sc = Math.min(4.2, 410 / Math.max(1, c, d));
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `Podobná rovinná A=${a} (${p * k}×${q * k}), B=${b} (${p * m}×${q * m}) ⇒ C = A·B = ${c} = ${rt}² (čtverec!)`,
            areaLegend: [{ group: 'A', label: `Podobná A=${a}, B=${b}` }, { group: 'B', label: `Součin C = A·B = ${c} = ${rt}²` }, { group: 'C', label: `Čtverec D = A² = ${d}` }],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + Math.max(30, a * sc * 3), y: 90, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B2', label: 'B', x: x0 + Math.max(45, b * sc * 2), y: 150, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C', x: x0 + c * sc, y: 220, step: 2, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D', x: x0 + d * sc, y: 285, step: 2, dx: 12, dy: 4 },
              { id: 'pt:E', key: 'E', x: x0 + e * sc, y: 345, step: 2, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 90 }, b: { x: x0 + Math.max(30, a * sc * 3), y: 90 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 150 }, b: { x: x0 + Math.max(45, b * sc * 2), y: 150 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 220 }, b: { x: x0 + c * sc, y: 220 }, step: 2 },
              { id: 'seg:D', a: { x: x0, y: 285 }, b: { x: x0 + d * sc, y: 285 }, step: 2 },
              { id: 'seg:E', a: { x: x0, y: 345 }, b: { x: x0 + e * sc, y: 345 }, step: 2, cls: 'construction' }
            ],
            angles: [],
            polygons: [
              bar(x0, 90, Math.max(30, a * sc * 3), 8, 'pA', 1, 'A'), bar(x0, 150, Math.max(45, b * sc * 2), 8, 'pB', 1, 'A'),
              bar(x0, 220, c * sc, 10, 'pC', 2, 'B'), bar(x0, 285, d * sc, 9, 'pD', 2, 'C')
            ]
          };
        }
      },

      'IX.2': {
        defaults: { A2: { x: 165, y: 100 }, B2: { x: 255, y: 165 } },
        build(f) {
          const x0 = 65;
          const k = Math.max(1, Math.min(3, Math.round((f.A2.x - x0) / 50)));
          const m = Math.max(2, Math.min(4, Math.round((f.B2.x - x0) / 55)));
          const a = 6 * k * k, b = 6 * m * m, c = a * b, d = a * a;
          const rt = Math.round(Math.sqrt(c));
          const sc = Math.min(3.5, 405 / Math.max(1, c, d));
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `C = A·B = ${a}·${b} = ${c} = ${rt}² (čtverec) ⇒ A=${a}, B=${b} jsou podobná rovinná čísla (poměr ${k}²:${m}²)`,
            areaLegend: [{ group: 'A', label: `Čtverec C = ${c} = ${rt}²` }, { group: 'B', label: `Podobná A=${a}, B=${b}` }],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + Math.max(35, a * sc * 3), y: 100, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B2', label: 'B', x: x0 + Math.max(50, b * sc * 2), y: 165, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C', x: x0 + c * sc, y: 245, step: 2, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D', x: x0 + d * sc, y: 315, step: 2, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 100 }, b: { x: x0 + Math.max(35, a * sc * 3), y: 100 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 165 }, b: { x: x0 + Math.max(50, b * sc * 2), y: 165 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 245 }, b: { x: x0 + c * sc, y: 245 }, step: 2 },
              { id: 'seg:D', a: { x: x0, y: 315 }, b: { x: x0 + d * sc, y: 315 }, step: 2 }
            ],
            angles: [],
            polygons: [
              bar(x0, 100, Math.max(35, a * sc * 3), 9, 'pA', 1, 'B'), bar(x0, 165, Math.max(50, b * sc * 2), 9, 'pB', 1, 'B'),
              bar(x0, 245, c * sc, 11, 'pC', 2, 'A'), bar(x0, 315, d * sc, 8, 'pD', 2, 'C')
            ]
          };
        }
      },

      'IX.3': {
        defaults: { A2: { x: 185, y: 95 } },
        build(f) {
          const x0 = 65;
          const k = Math.max(2, Math.min(4, Math.round((f.A2.x - x0) / 55)));
          const a = k * k * k, b = a * a, c = k, d = k * k, e = k * k * k;
          const sc = Math.min(5, 405 / Math.max(1, b));
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `Krychle A = ${k}³ = ${a} ⇒ B = A² = ${b} = (${k}²)³ = ${d}³ (opět krychle!)`,
            areaLegend: [{ group: 'A', label: `Krychle A = ${k}³ = ${a}` }, { group: 'B', label: `B = A² = (${k}²)³ = ${b}` }],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + Math.max(35, a * sc * 4), y: 95, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B', x: x0 + b * sc, y: 175, step: 2, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C', x: x0 + c * 35, y: 245, step: 2, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D', x: x0 + d * 22, y: 300, step: 2, dx: 12, dy: 4 },
              { id: 'pt:E', key: 'E', x: x0 + Math.min(390, e * 12), y: 355, step: 2, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 95 }, b: { x: x0 + Math.max(35, a * sc * 4), y: 95 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 175 }, b: { x: x0 + b * sc, y: 175 }, step: 2 },
              { id: 'seg:C', a: { x: x0, y: 245 }, b: { x: x0 + c * 35, y: 245 }, step: 2 },
              { id: 'seg:D', a: { x: x0, y: 300 }, b: { x: x0 + d * 22, y: 300 }, step: 2 },
              { id: 'seg:E', a: { x: x0, y: 355 }, b: { x: x0 + Math.min(390, e * 12), y: 355 }, step: 2 }
            ],
            angles: [],
            polygons: [
              bar(x0, 95, Math.max(35, a * sc * 4), 10, 'pA', 1, 'A'), bar(x0, 175, b * sc, 11, 'pB', 2, 'B'),
              bar(x0, 245, c * 35, 7, 'pC', 2, 'C'), bar(x0, 300, d * 22, 7, 'pD', 2, 'C')
            ]
          };
        }
      },

      'IX.4': {
        defaults: { A2: { x: 165, y: 95 }, B2: { x: 245, y: 160 } },
        build(f) {
          const x0 = 65;
          const p = Math.max(2, Math.min(3, Math.round((f.A2.x - x0) / 50)));
          const q = Math.max(2, Math.min(4, Math.round((f.B2.x - x0) / 55)));
          const a = p * p * p, b = q * q * q, c = a * b, d = a * a;
          const sc = Math.min(3.2, 405 / Math.max(1, c, d));
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `Krychle A=${p}³=${a}, B=${q}³=${b} ⇒ C = A·B = ${c} = (${p * q})³ (krychle!)`,
            areaLegend: [{ group: 'A', label: `Krychle A=${a}, B=${b}` }, { group: 'B', label: `Součin C = (${p * q})³ = ${c}` }],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + Math.max(40, a * sc * 3), y: 95, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B2', label: 'B', x: x0 + Math.max(55, b * sc * 2), y: 160, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C', x: x0 + c * sc, y: 240, step: 2, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D', x: x0 + d * sc, y: 315, step: 2, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 95 }, b: { x: x0 + Math.max(40, a * sc * 3), y: 95 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 160 }, b: { x: x0 + Math.max(55, b * sc * 2), y: 160 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 240 }, b: { x: x0 + c * sc, y: 240 }, step: 2 },
              { id: 'seg:D', a: { x: x0, y: 315 }, b: { x: x0 + d * sc, y: 315 }, step: 2 }
            ],
            angles: [],
            polygons: [
              bar(x0, 95, Math.max(40, a * sc * 3), 9, 'pA', 1, 'A'), bar(x0, 160, Math.max(55, b * sc * 2), 9, 'pB', 1, 'A'),
              bar(x0, 240, c * sc, 11, 'pC', 2, 'B'), bar(x0, 315, d * sc, 8, 'pD', 2, 'C')
            ]
          };
        }
      },

      'IX.5': {
        defaults: { A2: { x: 165, y: 95 }, B2: { x: 245, y: 160 } },
        build(f) {
          const x0 = 65;
          const p = Math.max(2, Math.min(3, Math.round((f.A2.x - x0) / 50)));
          const q = Math.max(2, Math.min(4, Math.round((f.B2.x - x0) / 55)));
          const a = p * p * p, b = q * q * q, c = a * b, d = a * a;
          const sc = Math.min(3.2, 405 / Math.max(1, c, d));
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `A=${p}³=${a} (krychle) a C = A·B = ${c} = (${p * q})³ (krychle) ⇒ B = ${b} = ${q}³ je krychle!`,
            areaLegend: [{ group: 'A', label: `Krychle A=${a}, C=${c}` }, { group: 'B', label: `Vynucená krychle B=${b}=${q}³` }],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + Math.max(40, a * sc * 3), y: 95, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B2', label: 'B', x: x0 + Math.max(55, b * sc * 2), y: 160, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C', x: x0 + c * sc, y: 240, step: 2, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D', x: x0 + d * sc, y: 315, step: 2, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 95 }, b: { x: x0 + Math.max(40, a * sc * 3), y: 95 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 160 }, b: { x: x0 + Math.max(55, b * sc * 2), y: 160 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 240 }, b: { x: x0 + c * sc, y: 240 }, step: 2 },
              { id: 'seg:D', a: { x: x0, y: 315 }, b: { x: x0 + d * sc, y: 315 }, step: 2 }
            ],
            angles: [],
            polygons: [
              bar(x0, 95, Math.max(40, a * sc * 3), 9, 'pA', 1, 'A'), bar(x0, 160, Math.max(55, b * sc * 2), 9, 'pB', 1, 'B'),
              bar(x0, 240, c * sc, 11, 'pC', 2, 'A'), bar(x0, 315, d * sc, 8, 'pD', 2, 'C')
            ]
          };
        }
      },

      'IX.6': {
        defaults: { A2: { x: 185, y: 110 } },
        build(f) {
          const x0 = 65;
          const k = Math.max(2, Math.min(4, Math.round((f.A2.x - x0) / 55)));
          const a = k * k * k, b = a * a, c = a * b;
          const sc = Math.min(2.5, 405 / Math.max(1, b));
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `B = A² = ${b} = (${k * k})³ je krychle ⇒ A = ${a} = ${k}³ je také krychle! (C = A·B = A³ = ${c})`,
            areaLegend: [{ group: 'A', label: `B = A² = ${b} (krychle)` }, { group: 'B', label: `A = ${a} = ${k}³ (krychle)` }],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + Math.max(45, a * sc * 5), y: 110, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B', x: x0 + b * sc, y: 210, step: 2, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C', x: x0 + Math.min(405, b * sc * 1.15), y: 310, step: 2, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 110 }, b: { x: x0 + Math.max(45, a * sc * 5), y: 110 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 210 }, b: { x: x0 + b * sc, y: 210 }, step: 2 },
              { id: 'seg:C', a: { x: x0, y: 310 }, b: { x: x0 + Math.min(405, b * sc * 1.15), y: 310 }, step: 2 }
            ],
            angles: [],
            polygons: [
              bar(x0, 110, Math.max(45, a * sc * 5), 11, 'pA', 1, 'B'),
              bar(x0, 210, b * sc, 11, 'pB', 2, 'A'),
              bar(x0, 310, Math.min(405, b * sc * 1.15), 9, 'pC', 2, 'C')
            ]
          };
        }
      },

      'IX.7': {
        defaults: { A2: { x: 185, y: 90 }, B2: { x: 235, y: 150 } },
        build(f) {
          const x0 = 65;
          const d = Math.max(2, Math.min(4, Math.round((f.A2.x - x0) / 50)));
          const e = 3;
          const a = d * e;
          const b = Math.max(2, Math.min(6, Math.round((f.B2.x - x0) / 40)));
          const c = a * b;
          const sc = Math.min(6, 405 / Math.max(1, c));
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `Složené A = D·E = ${d}·${e} = ${a}, B = ${b} ⇒ C = A·B = ${d}·${e}·${b} = ${c} (tělesové číslo!)`,
            areaLegend: [{ group: 'A', label: `Složené A = ${d}·${e} = ${a}` }, { group: 'B', label: `Tělesové C = ${d}·${e}·${b} = ${c}` }],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + a * sc * 2, y: 90, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B2', label: 'B', x: x0 + b * 35, y: 150, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C', x: x0 + c * sc, y: 220, step: 2, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D', x: x0 + d * 35, y: 285, step: 2, dx: 12, dy: 4 },
              { id: 'pt:E', key: 'E', x: x0 + e * 35, y: 345, step: 2, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 90 }, b: { x: x0 + a * sc * 2, y: 90 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 150 }, b: { x: x0 + b * 35, y: 150 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 220 }, b: { x: x0 + c * sc, y: 220 }, step: 2 },
              { id: 'seg:D', a: { x: x0, y: 285 }, b: { x: x0 + d * 35, y: 285 }, step: 2 },
              { id: 'seg:E', a: { x: x0, y: 345 }, b: { x: x0 + e * 35, y: 345 }, step: 2 }
            ],
            angles: [],
            polygons: [
              bar(x0, 90, a * sc * 2, 9, 'pA', 1, 'A'), bar(x0, 150, b * 35, 8, 'pB', 1, 'C'),
              bar(x0, 220, c * sc, 11, 'pC', 2, 'B')
            ]
          };
        }
      },

      'IX.8': {
        defaults: { A2: { x: 145, y: 75 } },
        build(f) {
          const x0 = 65;
          const q = Math.max(2, Math.min(3, Math.round((f.A2.x - x0) / 40)));
          const vals = [q, q ** 2, q ** 3, q ** 4, q ** 5, q ** 6];
          const names = ['A', 'B', 'C', 'D', 'E', 'F'];
          const ys = [75, 130, 185, 240, 295, 350];
          const sc = 400 / vals[5];
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `1, ${vals.join(', ')} | Čtverce: B=${vals[1]}, D=${vals[3]}, F=${vals[5]} | Krychle: C=${vals[2]}, F=${vals[5]} (F je obojí!)`,
            areaLegend: [
              { group: 'A', label: `Čtverce (2.,4.,6.): B=${vals[1]}, D=${vals[3]}` },
              { group: 'B', label: `Krychle (3.): C=${vals[2]}` },
              { group: 'C', label: `Čtverec i krychle (6.): F=${vals[5]}` }
            ],
            points: names.map((nm, i) => ({
              id: `pt:${nm}`, key: i === 0 ? 'A2' : nm, label: nm,
              x: x0 + Math.max(22, vals[i] * sc), y: ys[i], draggable: i === 0, step: i < 2 ? 1 : 2, dx: 12, dy: 4
            })),
            circles: [],
            segments: names.map((nm, i) => ({
              id: `seg:${nm}`, a: { x: x0, y: ys[i] }, b: { x: x0 + Math.max(22, vals[i] * sc), y: ys[i] }, step: i < 2 ? 1 : 2
            })),
            angles: [],
            polygons: [
              bar(x0, ys[1], Math.max(22, vals[1] * sc), 9, 'pB', 2, 'A'),
              bar(x0, ys[2], Math.max(22, vals[2] * sc), 9, 'pC', 2, 'B'),
              bar(x0, ys[3], Math.max(22, vals[3] * sc), 9, 'pD', 2, 'A'),
              bar(x0, ys[5], Math.max(22, vals[5] * sc), 10, 'pF', 2, 'C')
            ]
          };
        }
      },

      'IX.9': {
        defaults: { A2: { x: 165, y: 75 } },
        build(f) {
          const x0 = 65;
          const k = Math.max(2, Math.min(3, Math.round((f.A2.x - x0) / 50)));
          const a = k * k;
          const vals = [a, a ** 2, a ** 3, a ** 4, a ** 5, a ** 6];
          const names = ['A', 'B', 'C', 'D', 'E', 'F'];
          const ys = [75, 130, 185, 240, 295, 350];
          const logMax = Math.log(vals[5]);
          const wOf = v => Math.max(28, (Math.log(v) / logMax) * 400);
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `A = ${k}² = ${a} (čtverec) ⇒ VŠECHNY členy ${vals.slice(0, 4).join(', ')}, … jsou čtverce (${k}², ${k}⁴, ${k}⁶, ${k}⁸, …)!`,
            areaLegend: [{ group: 'A', label: `Základní čtverec A = ${a}` }, { group: 'B', label: `Všechny další mocniny jsou čtverce` }],
            points: names.map((nm, i) => ({
              id: `pt:${nm}`, key: i === 0 ? 'A2' : nm, label: nm,
              x: x0 + wOf(vals[i]), y: ys[i], draggable: i === 0, step: i === 0 ? 1 : 2, dx: 12, dy: 4
            })),
            circles: [],
            segments: names.map((nm, i) => ({
              id: `seg:${nm}`, a: { x: x0, y: ys[i] }, b: { x: x0 + wOf(vals[i]), y: ys[i] }, step: i === 0 ? 1 : 2
            })),
            angles: [],
            polygons: names.map((nm, i) => bar(x0, ys[i], wOf(vals[i]), 8, 'p' + nm, i === 0 ? 1 : 2, i === 0 ? 'A' : 'B'))
          };
        }
      },

      'IX.10': {
        defaults: { A2: { x: 145, y: 75 } },
        build(f) {
          const x0 = 65;
          const q = [2, 3, 5][Math.max(0, Math.min(2, Math.round((f.A2.x - x0) / 50) - 1))];
          const vals = [q, q ** 2, q ** 3, q ** 4, q ** 5, q ** 6];
          const names = ['A', 'B', 'C', 'D', 'E', 'F'];
          const ys = [75, 130, 185, 240, 295, 350];
          const logMax = Math.log(vals[5]);
          const wOf = v => Math.max(28, (Math.log(v) / logMax) * 400);
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `A = ${q} (není čtverec ani krychle) ⇒ čtverce JEN B=${vals[1]}, D=${vals[3]}, F=${vals[5]}; krychle JEN C=${vals[2]}, F=${vals[5]}`,
            areaLegend: [{ group: 'A', label: `Pouze sudé mocniny čtverce (B, D, F)` }, { group: 'D', label: `Nečtverce (A, C, E)` }],
            points: names.map((nm, i) => ({
              id: `pt:${nm}`, key: i === 0 ? 'A2' : nm, label: nm,
              x: x0 + wOf(vals[i]), y: ys[i], draggable: i === 0, step: i === 0 ? 1 : 2, dx: 12, dy: 4
            })),
            circles: [],
            segments: names.map((nm, i) => ({
              id: `seg:${nm}`, a: { x: x0, y: ys[i] }, b: { x: x0 + wOf(vals[i]), y: ys[i] }, step: i === 0 ? 1 : 2
            })),
            angles: [],
            polygons: names.map((nm, i) => bar(x0, ys[i], wOf(vals[i]), 8, 'p' + nm, i === 0 ? 1 : 2, i % 2 === 1 ? 'A' : 'D'))
          };
        }
      },

      'IX.11': {
        defaults: { A2: { x: 145, y: 120 } },
        build(f) {
          const x0 = 65;
          const q = Math.max(2, Math.min(3, Math.round((f.A2.x - x0) / 40)));
          const e = 1, a = q, b = q ** 2, c = q ** 3, d = q ** 4;
          const sc = 390 / d;
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `1, A=${a}, B=${b}, C=${c}, D=${d} ⇒ B·B = ${b}·${b} = ${d} = D a A·C = ${a}·${c} = ${d} = D (aᵐ·aⁿ = aᵐ⁺ⁿ)`,
            areaLegend: [{ group: 'A', label: `Dělící člen B = ${b}` }, { group: 'B', label: `Dělený člen D = B·B = ${d}` }],
            points: [
              { id: 'pt:E', key: 'E', x: x0 + Math.max(14, e * sc), y: 70, step: 2, dx: 12, dy: 4 },
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + Math.max(26, a * sc), y: 125, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B', x: x0 + Math.max(45, b * sc), y: 190, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C', x: x0 + Math.max(95, c * sc), y: 260, step: 1, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D', x: x0 + d * sc, y: 335, step: 1, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:E', a: { x: x0, y: 70 }, b: { x: x0 + Math.max(14, e * sc), y: 70 }, step: 2 },
              { id: 'seg:A', a: { x: x0, y: 125 }, b: { x: x0 + Math.max(26, a * sc), y: 125 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 190 }, b: { x: x0 + Math.max(45, b * sc), y: 190 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 260 }, b: { x: x0 + Math.max(95, c * sc), y: 260 }, step: 1 },
              { id: 'seg:D', a: { x: x0, y: 335 }, b: { x: x0 + d * sc, y: 335 }, step: 1 }
            ],
            angles: [],
            polygons: [
              bar(x0, 190, Math.max(45, b * sc), 9, 'pB', 1, 'A'),
              bar(x0, 335, d * sc, 11, 'pD', 1, 'B')
            ]
          };
        }
      },

      'IX.12': {
        defaults: { A2: { x: 165, y: 80 } },
        build(f) {
          const x0 = 65;
          const base = [6, 10, 12][Math.max(0, Math.min(2, Math.round((f.A2.x - x0) / 50) - 1))];
          const e = 2; // prime dividing base
          const a = base, b = base * base, c = base ** 3, d = base ** 4;
          const fv = d / e, gv = c / e, h = b / e;
          const logM = Math.log(d);
          const wOf = v => Math.max(22, (Math.log(Math.max(2, v)) / logM) * 390);
          const bar = (x, y, w, h0, id, step, grp) => ({ id, pts: [{ x, y: y - h0 }, { x: x + w, y: y - h0 }, { x: x + w, y: y + h0 }, { x, y: y + h0 }], step, areaGroup: grp });
          return {
            metrics: `Prvočíslo E=${e} dělí D=${base}⁴=${d} ⇒ sestup: E|C=${c}, E|B=${b}, tedy E=${e} dělí A=${a}!`,
            areaLegend: [{ group: 'A', label: `Prvočíslo E = ${e}` }, { group: 'B', label: `Posloupnost A=${a}, B=${b}, C=${c}, D=${d}` }],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + wOf(a), y: 75, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B', x: x0 + wOf(b), y: 120, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C', x: x0 + wOf(c), y: 165, step: 1, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D', x: x0 + wOf(d), y: 210, step: 1, dx: 12, dy: 4 },
              { id: 'pt:E', key: 'E', x: x0 + wOf(e), y: 265, step: 1, dx: 12, dy: 4 },
              { id: 'pt:F', key: 'F', x: x0 + wOf(fv), y: 310, step: 2, dx: 12, dy: 4 },
              { id: 'pt:G', key: 'G', x: x0 + wOf(gv), y: 350, step: 2, dx: 12, dy: 4 },
              { id: 'pt:H', key: 'H', x: x0 + wOf(h), y: 385, step: 2, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 75 }, b: { x: x0 + wOf(a), y: 75 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 120 }, b: { x: x0 + wOf(b), y: 120 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 165 }, b: { x: x0 + wOf(c), y: 165 }, step: 1 },
              { id: 'seg:D', a: { x: x0, y: 210 }, b: { x: x0 + wOf(d), y: 210 }, step: 1 },
              { id: 'seg:E', a: { x: x0, y: 265 }, b: { x: x0 + wOf(e), y: 265 }, step: 1 },
              { id: 'seg:F', a: { x: x0, y: 310 }, b: { x: x0 + wOf(fv), y: 310 }, step: 2, cls: 'construction' },
              { id: 'seg:G', a: { x: x0, y: 350 }, b: { x: x0 + wOf(gv), y: 350 }, step: 2, cls: 'construction' },
              { id: 'seg:H', a: { x: x0, y: 385 }, b: { x: x0 + wOf(h), y: 385 }, step: 2, cls: 'construction' }
            ],
            angles: [],
            polygons: [
              bar(x0, 75, wOf(a), 7, 'pA', 1, 'B'), bar(x0, 210, wOf(d), 8, 'pD', 1, 'B'), bar(x0, 265, wOf(e), 8, 'pE', 1, 'A')
            ]
          };
        }
      },

      'IX.13': {
        defaults: { A2: { x: 145, y: 75 } },
        build(f) {
          const x0 = 65;
          const p = [2, 3, 5][Math.max(0, Math.min(2, Math.round((f.A2.x - x0) / 50) - 1))];
          const a = p, b = p * p, c = p ** 3, d = p ** 4;
          const logM = Math.log(d);
          const wOf = v => Math.max(24, (Math.log(Math.max(2, v)) / logM) * 390);
          const bar = (x, y, w, h0, id, step, grp) => ({ id, pts: [{ x, y: y - h0 }, { x: x + w, y: y - h0 }, { x: x + w, y: y + h0 }, { x, y: y + h0 }], step, areaGroup: grp });
          return {
            metrics: `Prvočíslo A=${p} ⇒ jediní vlastní dělitelé D=${p}⁴=${d} jsou A=${a}, B=${b}, C=${c} (žádné jiné E neexistuje!)`,
            areaLegend: [{ group: 'A', label: `Mocniny prvočísla ${p}: ${a}, ${b}, ${c}, ${d}` }, { group: 'D', label: `Hypotetický dělitel E (spor)` }],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + wOf(a), y: 75, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B', x: x0 + wOf(b), y: 120, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C', x: x0 + wOf(c), y: 165, step: 1, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D', x: x0 + wOf(d), y: 210, step: 1, dx: 12, dy: 4 },
              { id: 'pt:E', key: 'E', x: x0 + wOf(b) * 0.85, y: 265, step: 2, dx: 12, dy: 4 },
              { id: 'pt:F', key: 'F', x: x0 + wOf(c) * 0.75, y: 305, step: 2, dx: 12, dy: 4 },
              { id: 'pt:G', key: 'G', x: x0 + wOf(b) * 0.65, y: 345, step: 2, dx: 12, dy: 4 },
              { id: 'pt:H', key: 'H', x: x0 + wOf(a) * 0.9, y: 385, step: 2, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 75 }, b: { x: x0 + wOf(a), y: 75 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 120 }, b: { x: x0 + wOf(b), y: 120 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 165 }, b: { x: x0 + wOf(c), y: 165 }, step: 1 },
              { id: 'seg:D', a: { x: x0, y: 210 }, b: { x: x0 + wOf(d), y: 210 }, step: 1 },
              { id: 'seg:E', a: { x: x0, y: 265 }, b: { x: x0 + wOf(b) * 0.85, y: 265 }, step: 2, cls: 'hypothetical' },
              { id: 'seg:F', a: { x: x0, y: 305 }, b: { x: x0 + wOf(c) * 0.75, y: 305 }, step: 2, cls: 'hypothetical' },
              { id: 'seg:G', a: { x: x0, y: 345 }, b: { x: x0 + wOf(b) * 0.65, y: 345 }, step: 2, cls: 'hypothetical' },
              { id: 'seg:H', a: { x: x0, y: 385 }, b: { x: x0 + wOf(a) * 0.9, y: 385 }, step: 2, cls: 'hypothetical' }
            ],
            angles: [],
            polygons: [
              bar(x0, 75, wOf(a), 7, 'pA', 1, 'A'), bar(x0, 120, wOf(b), 7, 'pB', 1, 'A'),
              bar(x0, 165, wOf(c), 7, 'pC', 1, 'A'), bar(x0, 210, wOf(d), 8, 'pD', 1, 'A'),
              bar(x0, 265, wOf(b) * 0.85, 7, 'pE', 2, 'D')
            ]
          };
        }
      },

      'IX.14': {
        defaults: { B2: { x: 135, y: 135 }, C2: { x: 165, y: 185 }, D2: { x: 205, y: 235 } },
        build(f) {
          const x0 = 65;
          const primes = [2, 3, 5, 7, 11];
          const pick = (x, defIdx) => primes[Math.max(0, Math.min(4, Math.round((x - x0) / 35) - 1))] ?? primes[defIdx];
          const b = pick(f.B2.x, 0), c = pick(f.C2.x, 1), d = pick(f.D2.x, 2);
          const gcd = (x, y) => (y ? gcd(y, x % y) : x);
          const lcm = (x, y) => (x * y) / gcd(x, y);
          const a = lcm(lcm(b, c), d);
          const e = primes.find(p => p !== b && p !== c && p !== d) || 13;
          const sc = Math.min(11, 400 / Math.max(1, a));
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `Prvočísla B=${b}, C=${c}, D=${d} ⇒ A = nsn(${b},${c},${d}) = ${a} | Jiné prvočíslo E=${e} nedělí A (${a} mod ${e} = ${a % e})!`,
            areaLegend: [
              { group: 'A', label: `Nejmenší násobek A = ${a}` },
              { group: 'B', label: `Prvočíselní dělitelé B=${b}, C=${c}, D=${d}` },
              { group: 'D', label: `Cizí prvočíslo E=${e} (spor: F < A)` }
            ],
            points: [
              { id: 'pt:A', key: 'A', x: x0 + a * sc, y: 80, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B2', label: 'B', x: x0 + Math.max(24, b * 24), y: 135, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C2', label: 'C', x: x0 + Math.max(24, c * 24), y: 185, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D2', label: 'D', x: x0 + Math.max(24, d * 24), y: 235, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:E', key: 'E', x: x0 + Math.max(24, e * 20), y: 295, step: 2, dx: 12, dy: 4 },
              { id: 'pt:F', key: 'F', x: x0 + Math.max(40, (a * sc) * 0.55), y: 350, step: 2, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 80 }, b: { x: x0 + a * sc, y: 80 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 135 }, b: { x: x0 + Math.max(24, b * 24), y: 135 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 185 }, b: { x: x0 + Math.max(24, c * 24), y: 185 }, step: 1 },
              { id: 'seg:D', a: { x: x0, y: 235 }, b: { x: x0 + Math.max(24, d * 24), y: 235 }, step: 1 },
              { id: 'seg:E', a: { x: x0, y: 295 }, b: { x: x0 + Math.max(24, e * 20), y: 295 }, step: 2, cls: 'hypothetical' },
              { id: 'seg:F', a: { x: x0, y: 350 }, b: { x: x0 + Math.max(40, (a * sc) * 0.55), y: 350 }, step: 2, cls: 'hypothetical' }
            ],
            angles: [],
            polygons: [
              bar(x0, 80, a * sc, 10, 'pA', 1, 'A'),
              bar(x0, 135, Math.max(24, b * 24), 7, 'pB', 1, 'B'),
              bar(x0, 185, Math.max(24, c * 24), 7, 'pC', 1, 'B'),
              bar(x0, 235, Math.max(24, d * 24), 7, 'pD', 1, 'B'),
              bar(x0, 295, Math.max(24, e * 20), 7, 'pE', 2, 'D')
            ]
          };
        }
      },

      'IX.15': {
        defaults: { E: { x: 165, y: 295 }, F: { x: 255, y: 295 } },
        build(f) {
          const x0 = 65;
          const gcd = (a, b) => (b ? gcd(b, a % b) : a);
          let p = Math.max(2, Math.min(5, Math.round((f.E.x - x0) / 40)));
          let q = Math.max(2, Math.min(5, Math.round((f.F.x - f.E.x) / 35)));
          const g = gcd(p, q); p /= g; q /= g;
          const a = p * p, b = p * q, c = q * q;
          const sc = Math.min(13, 395 / Math.max(1, a, b, c));
          const u = 38;
          const D = { x: x0, y: 295 }, E = { x: x0 + p * u, y: 295 }, F = { x: x0 + (p + q) * u, y: 295 };
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `DE=${p}, EF=${q} ⇒ A=${a}, B=${b}, C=${c} | nsd(A+B,C)=${gcd(a + b, c)}, nsd(B+C,A)=${gcd(b + c, a)}, nsd(A+C,B)=${gcd(a + c, b)}`,
            areaLegend: [{ group: 'A', label: `Nejmenší trojice A=${a}, B=${b}, C=${c}` }, { group: 'B', label: `Součet DF = DE+EF = ${p + q}` }],
            points: [
              { id: 'pt:A', key: 'A', x: x0 + a * sc, y: 90, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B', x: x0 + b * sc, y: 150, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C', x: x0 + c * sc, y: 210, step: 1, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D', ...D, step: 1, dx: -10, dy: 16 },
              { id: 'pt:E', key: 'E', ...E, draggable: true, step: 1, dx: 0, dy: -12 },
              { id: 'pt:F', key: 'F', ...F, draggable: true, step: 1, dx: 10, dy: 16 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 90 }, b: { x: x0 + a * sc, y: 90 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 150 }, b: { x: x0 + b * sc, y: 150 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 210 }, b: { x: x0 + c * sc, y: 210 }, step: 1 },
              { id: 'seg:DE', a: D, b: E, step: 1 },
              { id: 'seg:EF', a: E, b: F, step: 1 },
              { id: 'seg:DF', a: D, b: F, step: 2, cls: 'construction' }
            ],
            angles: [],
            polygons: [
              bar(x0, 90, a * sc, 8, 'pA', 1, 'A'), bar(x0, 150, b * sc, 8, 'pB', 1, 'A'),
              bar(x0, 210, c * sc, 8, 'pC', 1, 'A'), bar(x0, 295, (p + q) * u, 9, 'pDF', 2, 'B')
            ]
          };
        }
      },

      'IX.16': {
        defaults: { A2: { x: 185, y: 110 }, B2: { x: 265, y: 195 } },
        build(f) {
          const x0 = 65, u = 35;
          const gcd = (a, b) => (b ? gcd(b, a % b) : a);
          const a = Math.max(2, Math.min(8, Math.round((f.A2.x - x0) / u)));
          const b = Math.max(2, Math.min(9, Math.round((f.B2.x - x0) / u)));
          const g = gcd(a, b);
          const cVal = (b * b) / a;
          const ok = Number.isInteger(cVal);
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `A=${a}, B=${b} (nsd=${g}) ⇒ B²/A = ${b * b}/${a} = ${ok ? cVal + ' ∈ ℕ' : cVal.toFixed(2) + ' ∉ ℕ (neexistuje v ℕ!)'}`,
            areaLegend: [{ group: 'A', label: `Nesoudělná A=${a}, B=${b}` }, { group: 'D', label: `Hypotetické C = B²/A (${ok ? 'celé' : 'necelé!'})` }],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + a * u, y: 110, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B2', label: 'B', x: x0 + b * u, y: 195, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C', x: x0 + Math.min(400, cVal * u * 0.7), y: 290, step: 2, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 110 }, b: { x: x0 + a * u, y: 110 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 195 }, b: { x: x0 + b * u, y: 195 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 290 }, b: { x: x0 + Math.min(400, cVal * u * 0.7), y: 290 }, step: 2, cls: ok ? '' : 'hypothetical' }
            ],
            angles: [],
            polygons: [
              bar(x0, 110, a * u, 10, 'pA', 1, 'A'), bar(x0, 195, b * u, 10, 'pB', 1, 'A'),
              bar(x0, 290, Math.min(400, cVal * u * 0.7), 9, 'pC', 2, ok ? 'B' : 'D')
            ]
          };
        }
      },

      'IX.17': {
        defaults: { A2: { x: 145, y: 80 }, D2: { x: 205, y: 260 } },
        build(f) {
          const x0 = 65;
          const gcd = (a, b) => (b ? gcd(b, a % b) : a);
          let p = Math.max(2, Math.min(3, Math.round((f.A2.x - x0) / 40)));
          let q = Math.max(3, Math.min(5, Math.round((f.D2.x - x0) / 40)));
          const g = gcd(p, q); p /= g; q /= g;
          if (p === 1) p = 2;
          const a = p ** 3, b = p * p * q, c = p * q * q, d = q ** 3, eVal = (q ** 4) / p;
          const sc = Math.min(6, 395 / Math.max(1, eVal, d));
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `A=${a}, B=${b}, C=${c}, D=${d} (nsd(A,D)=${gcd(a, d)}) ⇒ další člen E = D·q/p = ${eVal.toFixed(2)} ∉ ℕ!`,
            areaLegend: [{ group: 'A', label: `Řada A=${a}, B=${b}, C=${c}, D=${d}` }, { group: 'D', label: `Hypotetický E = ${eVal.toFixed(2)} ∉ ℕ` }],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + Math.max(25, a * sc), y: 80, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B', x: x0 + Math.max(35, b * sc), y: 140, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C', x: x0 + Math.max(55, c * sc), y: 200, step: 1, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D2', label: 'D', x: x0 + Math.max(80, d * sc), y: 260, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:E', key: 'E', x: x0 + eVal * sc, y: 330, step: 2, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 80 }, b: { x: x0 + Math.max(25, a * sc), y: 80 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 140 }, b: { x: x0 + Math.max(35, b * sc), y: 140 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 200 }, b: { x: x0 + Math.max(55, c * sc), y: 200 }, step: 1 },
              { id: 'seg:D', a: { x: x0, y: 260 }, b: { x: x0 + Math.max(80, d * sc), y: 260 }, step: 1 },
              { id: 'seg:E', a: { x: x0, y: 330 }, b: { x: x0 + eVal * sc, y: 330 }, step: 2, cls: 'hypothetical' }
            ],
            angles: [],
            polygons: [
              bar(x0, 80, Math.max(25, a * sc), 8, 'pA', 1, 'A'), bar(x0, 260, Math.max(80, d * sc), 8, 'pD', 1, 'A'),
              bar(x0, 330, eVal * sc, 9, 'pE', 2, 'D')
            ]
          };
        }
      },

      'IX.18': {
        defaults: { A2: { x: 185, y: 95 }, B2: { x: 245, y: 165 } },
        build(f) {
          const x0 = 65, u = 30;
          const a = Math.max(2, Math.min(9, Math.round((f.A2.x - x0) / u)));
          const b = Math.max(2, Math.min(9, Math.round((f.B2.x - x0) / u)));
          const c = b * b;
          const ok = c % a === 0;
          const d = ok ? c / a : c / a;
          const sc = Math.min(10, 395 / Math.max(1, c, d));
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `A=${a}, B=${b} ⇒ C = B² = ${c} | ${ok ? `A dělí C ⇒ třetí úměrná D = ${d} (${a}:${b}=${b}:${d})` : `A nedělí B² (${c} mod ${a} = ${c % a}) ⇒ neexistuje v ℕ!`}`,
            areaLegend: [{ group: 'A', label: `Daná A=${a}, B=${b}` }, { group: ok ? 'B' : 'D', label: ok ? `Třetí úměrná D = ${d}` : `Neexistuje (${c}/${a} ∉ ℕ)` }],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + a * u, y: 95, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B2', label: 'B', x: x0 + b * u, y: 165, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C', x: x0 + c * sc, y: 240, step: 2, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D', x: x0 + Math.min(395, d * sc * 2), y: 315, step: 2, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 95 }, b: { x: x0 + a * u, y: 95 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 165 }, b: { x: x0 + b * u, y: 165 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 240 }, b: { x: x0 + c * sc, y: 240 }, step: 2 },
              { id: 'seg:D', a: { x: x0, y: 315 }, b: { x: x0 + Math.min(395, d * sc * 2), y: 315 }, step: 2, cls: ok ? '' : 'hypothetical' }
            ],
            angles: [],
            polygons: [
              bar(x0, 95, a * u, 9, 'pA', 1, 'A'), bar(x0, 165, b * u, 9, 'pB', 1, 'A'),
              bar(x0, 240, c * sc, 8, 'pC', 2, 'C'), bar(x0, 315, Math.min(395, d * sc * 2), 10, 'pD', 2, ok ? 'B' : 'D')
            ]
          };
        }
      },

      'IX.19': {
        defaults: { A2: { x: 155, y: 80 }, B2: { x: 245, y: 140 }, C2: { x: 215, y: 200 } },
        build(f) {
          const x0 = 65, u = 30;
          const a = Math.max(2, Math.min(8, Math.round((f.A2.x - x0) / u)));
          const b = Math.max(2, Math.min(9, Math.round((f.B2.x - x0) / u)));
          const c = Math.max(2, Math.min(9, Math.round((f.C2.x - x0) / u)));
          const e = b * c;
          const ok = e % a === 0;
          const d = e / a;
          const sc = Math.min(9, 395 / Math.max(1, e, d));
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `A=${a}, B=${b}, C=${c} ⇒ E = B·C = ${e} | ${ok ? `A|E ⇒ čtvrtá úměrná D = ${d} (${a}:${b}=${c}:${d})` : `A ∤ B·C (${e} mod ${a} = ${e % a}) ⇒ neexistuje!`}`,
            areaLegend: [{ group: 'A', label: `Daná A=${a}, B=${b}, C=${c}` }, { group: ok ? 'B' : 'D', label: ok ? `Čtvrtá úměrná D = ${d}` : `Neexistuje (${e}/${a} ∉ ℕ)` }],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + a * u, y: 80, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B2', label: 'B', x: x0 + b * u, y: 140, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C2', label: 'C', x: x0 + c * u, y: 200, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:E', key: 'E', x: x0 + e * sc, y: 270, step: 2, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D', x: x0 + Math.min(395, d * sc * 2), y: 340, step: 2, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 80 }, b: { x: x0 + a * u, y: 80 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 140 }, b: { x: x0 + b * u, y: 140 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 200 }, b: { x: x0 + c * u, y: 200 }, step: 1 },
              { id: 'seg:E', a: { x: x0, y: 270 }, b: { x: x0 + e * sc, y: 270 }, step: 2 },
              { id: 'seg:D', a: { x: x0, y: 340 }, b: { x: x0 + Math.min(395, d * sc * 2), y: 340 }, step: 2, cls: ok ? '' : 'hypothetical' }
            ],
            angles: [],
            polygons: [
              bar(x0, 80, a * u, 8, 'pA', 1, 'A'), bar(x0, 140, b * u, 8, 'pB', 1, 'A'), bar(x0, 200, c * u, 8, 'pC', 1, 'A'),
              bar(x0, 270, e * sc, 8, 'pE', 2, 'C'), bar(x0, 340, Math.min(395, d * sc * 2), 10, 'pD', 2, ok ? 'B' : 'D')
            ]
          };
        }
      },

      'IX.20': {
        defaults: { A2: { x: 115, y: 75 }, B2: { x: 145, y: 120 }, C2: { x: 185, y: 165 } },
        build(f) {
          const x0 = 65;
          const primes = [2, 3, 5, 7, 11, 13];
          const pick = (x, idx) => primes[Math.max(0, Math.min(5, Math.round((x - x0) / 32) - 1))] ?? primes[idx];
          const a = pick(f.A2.x, 0), b = pick(f.B2.x, 1), c = pick(f.C2.x, 2);
          const gcd = (x, y) => (y ? gcd(y, x % y) : x);
          const lcm = (x, y) => (x * y) / gcd(x, y);
          const de = lcm(lcm(a, b), c);
          const ef = de + 1;
          const smallestFactor = (n) => {
            for (let k = 2; k * k <= n; k++) if (n % k === 0) return k;
            return n;
          };
          const g = smallestFactor(ef);
          const isPrimeEF = (g === ef);
          const sc = Math.min(8, 360 / Math.max(1, ef));
          const D = { x: x0, y: 235 }, E = { x: x0 + de * sc, y: 235 }, F = { x: x0 + ef * sc + 14, y: 235 };
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `Prvočísla A=${a}, B=${b}, C=${c} ⇒ DE = nsn = ${de}, EF = DE + 1 = ${ef} | ${isPrimeEF ? `EF=${ef} JE nové prvočíslo!` : `EF=${ef} je složené ⇒ nový prvočíselný dělitel G = ${g}!`}`,
            areaLegend: [
              { group: 'A', label: `Daná prvočísla A=${a}, B=${b}, C=${c}` },
              { group: 'B', label: `DE = ${de}, jednotka DF = 1 ⇒ EF = ${ef}` },
              { group: 'C', label: `Nové prvočíslo ${isPrimeEF ? 'EF = ' + ef : 'G = ' + g}` }
            ],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + Math.max(24, a * 20), y: 75, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B2', label: 'B', x: x0 + Math.max(24, b * 20), y: 120, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C2', label: 'C', x: x0 + Math.max(24, c * 20), y: 165, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D', ...D, step: 2, dx: -10, dy: 16 },
              { id: 'pt:E', key: 'E', ...E, step: 2, dx: 0, dy: -12 },
              { id: 'pt:F', key: 'F', ...F, step: 2, dx: 10, dy: 16 },
              { id: 'pt:G', key: 'G', x: x0 + Math.max(30, Math.min(360, g * 18)), y: 320, step: 4, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 75 }, b: { x: x0 + Math.max(24, a * 20), y: 75 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 120 }, b: { x: x0 + Math.max(24, b * 20), y: 120 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 165 }, b: { x: x0 + Math.max(24, c * 20), y: 165 }, step: 1 },
              { id: 'seg:DE', a: D, b: E, step: 2 },
              { id: 'seg:DF', a: E, b: F, step: 2, cls: 'construction' },
              { id: 'seg:EF', a: D, b: F, step: 2 },
              { id: 'seg:G', a: { x: x0, y: 320 }, b: { x: x0 + Math.max(30, Math.min(360, g * 18)), y: 320 }, step: 4 }
            ],
            angles: [],
            polygons: [
              bar(x0, 75, Math.max(24, a * 20), 7, 'pA', 1, 'A'),
              bar(x0, 120, Math.max(24, b * 20), 7, 'pB', 1, 'A'),
              bar(x0, 165, Math.max(24, c * 20), 7, 'pC', 1, 'A'),
              bar(x0, 235, de * sc, 9, 'pDE', 2, 'B'),
              bar(E.x, 235, F.x - E.x, 9, 'pDF', 2, 'C'),
              bar(x0, 320, Math.max(30, Math.min(360, g * 18)), 10, 'pG', 4, 'C')
            ]
          };
        }
      },

      'IX.21': {
        defaults: { B: { x: 145, y: 200 }, C: { x: 245, y: 200 }, D: { x: 325, y: 200 }, E: { x: 425, y: 200 } },
        build(f) {
          const x0 = 55, y = 200, u = 18;
          const evenSnap = (v, lo) => Math.max(lo, 2 * Math.round(v / 2));
          const ab = evenSnap(Math.round((f.B.x - x0) / u), 2);
          const bc = evenSnap(Math.round((f.C.x - f.B.x) / u), 2);
          const cd = evenSnap(Math.round((f.D.x - f.C.x) / u), 2);
          const de = evenSnap(Math.round((f.E.x - f.D.x) / u), 2);
          const tot = ab + bc + cd + de;
          const sc = Math.min(20, 420 / Math.max(1, tot));
          const A = { x: x0, y }, B = { x: x0 + ab * sc, y }, C = { x: B.x + bc * sc, y }, D = { x: C.x + cd * sc, y }, E = { x: D.x + de * sc, y };
          const bar = (p1, p2, id, grp) => ({ id, pts: [{ x: p1.x, y: y - 12 }, { x: p2.x, y: y - 12 }, { x: p2.x, y: y + 12 }, { x: p1.x, y: y + 12 }], step: 1, areaGroup: grp });
          return {
            metrics: `Sudá: AB=${ab}, BC=${bc}, CD=${cd}, DE=${de} ⇒ celek AE = ${tot} = 2 · ${tot / 2} (SUDÉ!)`,
            areaLegend: [{ group: 'A', label: `Sudé sčítance AB=${ab}, CD=${cd}` }, { group: 'B', label: `Sudé sčítance BC=${bc}, DE=${de}` }],
            points: [
              { id: 'pt:A', key: 'A', ...A, step: 1, dx: 0, dy: 24 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: 0, dy: -20 },
              { id: 'pt:C', key: 'C', ...C, draggable: true, step: 1, dx: 0, dy: 24 },
              { id: 'pt:D', key: 'D', ...D, draggable: true, step: 1, dx: 0, dy: -20 },
              { id: 'pt:E', key: 'E', ...E, draggable: true, step: 1, dx: 0, dy: 24 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:BC', a: B, b: C, step: 1 },
              { id: 'seg:CD', a: C, b: D, step: 1 },
              { id: 'seg:DE', a: D, b: E, step: 1 },
              { id: 'seg:AE', a: { x: A.x, y: y + 48 }, b: { x: E.x, y: y + 48 }, step: 2 }
            ],
            angles: [],
            polygons: [bar(A, B, 'pAB', 'A'), bar(B, C, 'pBC', 'B'), bar(C, D, 'pCD', 'A'), bar(D, E, 'pDE', 'B')]
          };
        }
      },

      'IX.22': {
        defaults: { B: { x: 145, y: 200 }, C: { x: 245, y: 200 }, D: { x: 335, y: 200 }, E: { x: 425, y: 200 } },
        build(f) {
          const x0 = 55, y = 200, u = 18;
          const oddSnap = (v) => Math.max(3, 2 * Math.floor(Math.max(1, v) / 2) + 1);
          const ab = oddSnap(Math.round((f.B.x - x0) / u));
          const bc = oddSnap(Math.round((f.C.x - f.B.x) / u));
          const cd = oddSnap(Math.round((f.D.x - f.C.x) / u));
          const de = oddSnap(Math.round((f.E.x - f.D.x) / u));
          const tot = ab + bc + cd + de;
          const sc = Math.min(20, 420 / Math.max(1, tot));
          const A = { x: x0, y }, B = { x: x0 + ab * sc, y }, C = { x: B.x + bc * sc, y }, D = { x: C.x + cd * sc, y }, E = { x: D.x + de * sc, y };
          const bar = (p1, p2, id, grp) => ({ id, pts: [{ x: p1.x, y: y - 12 }, { x: p2.x, y: y - 12 }, { x: p2.x, y: y + 12 }, { x: p1.x, y: y + 12 }], step: 1, areaGroup: grp });
          return {
            metrics: `4 lichá: AB=${ab}, BC=${bc}, CD=${cd}, DE=${de} ⇒ (${ab - 1}+${bc - 1}+${cd - 1}+${de - 1}) + 4·1 = ${tot} = 2·${tot / 2} (SUDÉ!)`,
            areaLegend: [{ group: 'A', label: `Sudý počet (4) lichých sčítanců` }, { group: 'B', label: `Celkový součet AE = ${tot} (sudý)` }],
            points: [
              { id: 'pt:A', key: 'A', ...A, step: 1, dx: 0, dy: 24 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: 0, dy: -20 },
              { id: 'pt:C', key: 'C', ...C, draggable: true, step: 1, dx: 0, dy: 24 },
              { id: 'pt:D', key: 'D', ...D, draggable: true, step: 1, dx: 0, dy: -20 },
              { id: 'pt:E', key: 'E', ...E, draggable: true, step: 1, dx: 0, dy: 24 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:BC', a: B, b: C, step: 1 },
              { id: 'seg:CD', a: C, b: D, step: 1 },
              { id: 'seg:DE', a: D, b: E, step: 1 },
              { id: 'seg:AE', a: { x: A.x, y: y + 48 }, b: { x: E.x, y: y + 48 }, step: 2 }
            ],
            angles: [],
            polygons: [bar(A, B, 'pAB', 'A'), bar(B, C, 'pBC', 'B'), bar(C, D, 'pCD', 'A'), bar(D, E, 'pDE', 'B')]
          };
        }
      },

      'IX.23': {
        defaults: { B: { x: 165, y: 195 }, C: { x: 285, y: 195 }, D: { x: 425, y: 195 } },
        build(f) {
          const x0 = 55, y = 195, u = 22;
          const oddSnap = (v) => Math.max(3, 2 * Math.floor(Math.max(1, v) / 2) + 1);
          const ab = oddSnap(Math.round((f.B.x - x0) / u));
          const bc = oddSnap(Math.round((f.C.x - f.B.x) / u));
          const cd = oddSnap(Math.round((f.D.x - f.C.x) / u));
          const tot = ab + bc + cd;
          const sc = Math.min(22, 420 / Math.max(1, tot));
          const A = { x: x0, y }, B = { x: x0 + ab * sc, y }, C = { x: B.x + bc * sc, y }, E = { x: C.x + (cd - 1) * sc, y }, D = { x: E.x + sc, y };
          const bar = (p1, p2, id, step, grp) => ({ id, pts: [{ x: p1.x, y: y - 12 }, { x: p2.x, y: y - 12 }, { x: p2.x, y: y + 12 }, { x: p1.x, y: y + 12 }], step, areaGroup: grp });
          return {
            metrics: `3 lichá: AB=${ab}, BC=${bc}, CD=${cd} ⇒ CA=${ab + bc} (sudé), CE=${cd - 1} (sudé), DE=1 ⇒ AD=${tot} (LICHÉ!)`,
            areaLegend: [{ group: 'A', label: `Sudé CA=${ab + bc} + CE=${cd - 1}` }, { group: 'C', label: `Jednotka DE = 1 ⇒ AD = ${tot} liché` }],
            points: [
              { id: 'pt:A', key: 'A', ...A, step: 1, dx: 0, dy: 24 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: 0, dy: -20 },
              { id: 'pt:C', key: 'C', ...C, draggable: true, step: 1, dx: 0, dy: 24 },
              { id: 'pt:E', key: 'E', ...E, step: 2, dx: 0, dy: -20 },
              { id: 'pt:D', key: 'D', ...D, draggable: true, step: 1, dx: 0, dy: 24 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:BC', a: B, b: C, step: 1 },
              { id: 'seg:CD', a: C, b: D, step: 1 },
              { id: 'seg:CA', a: { x: A.x, y: y - 42 }, b: { x: C.x, y: y - 42 }, step: 2, cls: 'construction' },
              { id: 'seg:CE', a: C, b: E, step: 2 },
              { id: 'seg:DE', a: E, b: D, step: 2 },
              { id: 'seg:AE', a: { x: A.x, y: y + 42 }, b: { x: E.x, y: y + 42 }, step: 2, cls: 'construction' },
              { id: 'seg:AD', a: { x: A.x, y: y + 72 }, b: { x: D.x, y: y + 72 }, step: 1 }
            ],
            angles: [],
            polygons: [bar(A, C, 'pCA', 2, 'A'), bar(C, E, 'pCE', 2, 'B'), bar(E, D, 'pDE', 2, 'C')]
          };
        }
      },

      'IX.24': {
        defaults: { C: { x: 235, y: 200 }, B: { x: 415, y: 200 } },
        build(f) {
          const x0 = 65, y = 200, u = 22;
          const ab = Math.max(6, 2 * Math.round((f.B.x - x0) / (2 * u)));
          const ac = Math.max(2, Math.min(ab - 2, 2 * Math.round((f.C.x - x0) / (2 * u))));
          const bc = ab - ac;
          const sc = Math.min(24, 410 / ab);
          const A = { x: x0, y }, C = { x: x0 + ac * sc, y }, B = { x: x0 + ab * sc, y };
          const bar = (p1, p2, id, grp) => ({ id, pts: [{ x: p1.x, y: y - 12 }, { x: p2.x, y: y - 12 }, { x: p2.x, y: y + 12 }, { x: p1.x, y: y + 12 }], step: 1, areaGroup: grp });
          return {
            metrics: `Sudé AB=${ab} − sudé BC=${bc} ⇒ zbytek AC = ${ac} = 2 · ${ac / 2} (SUDÉ!)`,
            areaLegend: [{ group: 'A', label: `Zbytek AC = ${ac} (sudý)` }, { group: 'B', label: `Odečtené BC = ${bc} (sudé)` }],
            points: [
              { id: 'pt:A', key: 'A', ...A, step: 1, dx: 0, dy: 24 },
              { id: 'pt:C', key: 'C', ...C, draggable: true, step: 1, dx: 0, dy: -20 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: 0, dy: 24 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: { x: A.x, y: y + 46 }, b: { x: B.x, y: y + 46 }, step: 1 },
              { id: 'seg:AC', a: A, b: C, step: 1 },
              { id: 'seg:BC', a: C, b: B, step: 1 }
            ],
            angles: [],
            polygons: [bar(A, C, 'pAC', 'A'), bar(C, B, 'pBC', 'B')]
          };
        }
      },

      'IX.25': {
        defaults: { C: { x: 225, y: 200 }, B: { x: 425, y: 200 } },
        build(f) {
          const x0 = 65, y = 200, u = 22;
          const ab = Math.max(6, 2 * Math.round((f.B.x - x0) / (2 * u)));
          const ca = Math.max(1, Math.min(ab - 3, 2 * Math.floor((f.C.x - x0) / (2 * u)) + 1));
          const bc = ab - ca;
          const sc = Math.min(24, 410 / ab);
          const A = { x: x0, y }, C = { x: x0 + ca * sc, y }, D = { x: C.x + sc, y }, B = { x: x0 + ab * sc, y };
          const bar = (p1, p2, id, step, grp) => ({ id, pts: [{ x: p1.x, y: y - 12 }, { x: p2.x, y: y - 12 }, { x: p2.x, y: y + 12 }, { x: p1.x, y: y + 12 }], step, areaGroup: grp });
          return {
            metrics: `Sudé AB=${ab} − liché BC=${bc} (CD=1, DB=${bc - 1} sudé) ⇒ AD=${ca + 1} (sudé) ⇒ CA = ${ca} (LICHÉ!)`,
            areaLegend: [{ group: 'A', label: `Zbytek CA = ${ca} (lichý)` }, { group: 'C', label: `Jednotka CD = 1` }, { group: 'B', label: `Sudé DB = ${bc - 1}` }],
            points: [
              { id: 'pt:A', key: 'A', ...A, step: 1, dx: 0, dy: 24 },
              { id: 'pt:C', key: 'C', ...C, draggable: true, step: 1, dx: 0, dy: -20 },
              { id: 'pt:D', key: 'D', ...D, step: 2, dx: 0, dy: 24 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: 0, dy: 24 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: { x: A.x, y: y + 52 }, b: { x: B.x, y: y + 52 }, step: 1 },
              { id: 'seg:CA', a: A, b: C, step: 1 },
              { id: 'seg:CD', a: C, b: D, step: 2 },
              { id: 'seg:DB', a: D, b: B, step: 2 },
              { id: 'seg:BC', a: { x: C.x, y: y - 42 }, b: { x: B.x, y: y - 42 }, step: 1, cls: 'construction' },
              { id: 'seg:AD', a: { x: A.x, y: y - 68 }, b: { x: D.x, y: y - 68 }, step: 2, cls: 'construction' }
            ],
            angles: [],
            polygons: [bar(A, C, 'pCA', 1, 'A'), bar(C, D, 'pCD', 2, 'C'), bar(D, B, 'pDB', 2, 'B')]
          };
        }
      },

      'IX.26': {
        defaults: { C: { x: 225, y: 200 }, B: { x: 425, y: 200 } },
        build(f) {
          const x0 = 65, y = 200, u = 22;
          const ab = Math.max(7, 2 * Math.floor((f.B.x - x0) / (2 * u)) + 1);
          const ca = Math.max(2, Math.min(ab - 3, 2 * Math.round((f.C.x - x0) / (2 * u))));
          const bc = ab - ca;
          const sc = Math.min(24, 410 / ab);
          const A = { x: x0, y }, C = { x: x0 + ca * sc, y }, D = { x: x0 + (ab - 1) * sc, y }, B = { x: x0 + ab * sc, y };
          const bar = (p1, p2, id, step, grp) => ({ id, pts: [{ x: p1.x, y: y - 12 }, { x: p2.x, y: y - 12 }, { x: p2.x, y: y + 12 }, { x: p1.x, y: y + 12 }], step, areaGroup: grp });
          return {
            metrics: `Liché AB=${ab} − liché BC=${bc} (BD=1 ⇒ AD=${ab - 1}, CD=${bc - 1} sudá) ⇒ CA = ${ca} (SUDÉ!)`,
            areaLegend: [{ group: 'A', label: `Zbytek CA = ${ca} (sudý)` }, { group: 'B', label: `Sudé CD = ${bc - 1}` }, { group: 'C', label: `Jednotka BD = 1` }],
            points: [
              { id: 'pt:A', key: 'A', ...A, step: 1, dx: 0, dy: 24 },
              { id: 'pt:C', key: 'C', ...C, draggable: true, step: 1, dx: 0, dy: -20 },
              { id: 'pt:D', key: 'D', ...D, step: 2, dx: 0, dy: -20 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: 0, dy: 24 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: { x: A.x, y: y + 52 }, b: { x: B.x, y: y + 52 }, step: 1 },
              { id: 'seg:CA', a: A, b: C, step: 1 },
              { id: 'seg:CD', a: C, b: D, step: 2 },
              { id: 'seg:BD', a: D, b: B, step: 2 },
              { id: 'seg:BC', a: { x: C.x, y: y - 42 }, b: { x: B.x, y: y - 42 }, step: 1, cls: 'construction' },
              { id: 'seg:AD', a: { x: A.x, y: y - 68 }, b: { x: D.x, y: y - 68 }, step: 2, cls: 'construction' }
            ],
            angles: [],
            polygons: [bar(A, C, 'pCA', 1, 'A'), bar(C, D, 'pCD', 2, 'B'), bar(D, B, 'pBD', 2, 'C')]
          };
        }
      },

      'IX.27': {
        defaults: { C: { x: 235, y: 200 }, B: { x: 425, y: 200 } },
        build(f) {
          const x0 = 65, y = 200, u = 22;
          const ab = Math.max(7, 2 * Math.floor((f.B.x - x0) / (2 * u)) + 1);
          const ca = Math.max(3, Math.min(ab - 2, 2 * Math.floor((f.C.x - x0) / (2 * u)) + 1));
          const bc = ab - ca;
          const sc = Math.min(24, 410 / ab);
          const A = { x: x0, y }, D = { x: x0 + sc, y }, C = { x: x0 + ca * sc, y }, B = { x: x0 + ab * sc, y };
          const bar = (p1, p2, id, step, grp) => ({ id, pts: [{ x: p1.x, y: y - 12 }, { x: p2.x, y: y - 12 }, { x: p2.x, y: y + 12 }, { x: p1.x, y: y + 12 }], step, areaGroup: grp });
          return {
            metrics: `Liché AB=${ab} − sudé BC=${bc} (AD=1 ⇒ DB=${ab - 1}, CD=${ca - 1} sudá) ⇒ CA = 1 + ${ca - 1} = ${ca} (LICHÉ!)`,
            areaLegend: [{ group: 'C', label: `Jednotka AD = 1` }, { group: 'A', label: `Sudé CD = ${ca - 1} ⇒ CA = ${ca} liché` }, { group: 'B', label: `Sudé BC = ${bc}` }],
            points: [
              { id: 'pt:A', key: 'A', ...A, step: 1, dx: 0, dy: 24 },
              { id: 'pt:D', key: 'D', ...D, step: 2, dx: 0, dy: -20 },
              { id: 'pt:C', key: 'C', ...C, draggable: true, step: 1, dx: 0, dy: -20 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: 0, dy: 24 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: { x: A.x, y: y + 52 }, b: { x: B.x, y: y + 52 }, step: 1 },
              { id: 'seg:AD', a: A, b: D, step: 2 },
              { id: 'seg:CD', a: D, b: C, step: 2 },
              { id: 'seg:BC', a: C, b: B, step: 1 },
              { id: 'seg:CA', a: { x: A.x, y: y - 42 }, b: { x: C.x, y: y - 42 }, step: 1, cls: 'construction' },
              { id: 'seg:DB', a: { x: D.x, y: y - 68 }, b: { x: B.x, y: y - 68 }, step: 2, cls: 'construction' }
            ],
            angles: [],
            polygons: [bar(A, D, 'pAD', 2, 'C'), bar(D, C, 'pCD', 2, 'A'), bar(C, B, 'pBC', 1, 'B')]
          };
        }
      },

      'IX.28': {
        defaults: { A2: { x: 165, y: 100 }, B2: { x: 225, y: 175 } },
        build(f) {
          const x0 = 65, u = 26;
          const a = Math.max(3, Math.min(7, 2 * Math.floor((f.A2.x - x0) / (2 * u)) + 1));
          const b = Math.max(2, Math.min(8, 2 * Math.round((f.B2.x - x0) / (2 * u))));
          const c = a * b;
          const sc = Math.min(12, 400 / Math.max(1, c));
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `Liché A=${a} × sudé B=${b} ⇒ C = ${a} kopií sudého ${b} = ${c} = 2 · ${c / 2} (SUDÉ!)`,
            areaLegend: [{ group: 'A', label: `Liché A=${a}, sudé B=${b}` }, { group: 'B', label: `Součin C = A·B = ${c} (sudý)` }],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + a * u, y: 100, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B2', label: 'B', x: x0 + b * u, y: 175, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C', x: x0 + c * sc, y: 270, step: 2, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 100 }, b: { x: x0 + a * u, y: 100 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 175 }, b: { x: x0 + b * u, y: 175 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 270 }, b: { x: x0 + c * sc, y: 270 }, step: 2 }
            ],
            angles: [],
            polygons: [bar(x0, 100, a * u, 9, 'pA', 1, 'A'), bar(x0, 175, b * u, 9, 'pB', 1, 'A'), bar(x0, 270, c * sc, 11, 'pC', 2, 'B')]
          };
        }
      },

      'IX.29': {
        defaults: { A2: { x: 165, y: 100 }, B2: { x: 215, y: 175 } },
        build(f) {
          const x0 = 65, u = 26;
          const a = Math.max(3, Math.min(7, 2 * Math.floor((f.A2.x - x0) / (2 * u)) + 1));
          const b = Math.max(3, Math.min(9, 2 * Math.floor((f.B2.x - x0) / (2 * u)) + 1));
          const c = a * b;
          const sc = Math.min(11, 400 / Math.max(1, c));
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `Liché A=${a} × liché B=${b} ⇒ C = ${a} (lichý počet) lichých ${b} = ${c} (LICHÉ!)`,
            areaLegend: [{ group: 'A', label: `Lichá A=${a}, B=${b}` }, { group: 'C', label: `Součin C = A·B = ${c} (lichý)` }],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + a * u, y: 100, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B2', label: 'B', x: x0 + b * u, y: 175, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C', x: x0 + c * sc, y: 270, step: 2, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 100 }, b: { x: x0 + a * u, y: 100 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 175 }, b: { x: x0 + b * u, y: 175 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 270 }, b: { x: x0 + c * sc, y: 270 }, step: 2 }
            ],
            angles: [],
            polygons: [bar(x0, 100, a * u, 9, 'pA', 1, 'A'), bar(x0, 175, b * u, 9, 'pB', 1, 'A'), bar(x0, 270, c * sc, 11, 'pC', 2, 'C')]
          };
        }
      },

      'IX.30': {
        defaults: { A2: { x: 155, y: 100 }, C2: { x: 225, y: 275 } },
        build(f) {
          const x0 = 65, u = 28;
          const a = Math.max(3, Math.min(7, 2 * Math.floor((f.A2.x - x0) / (2 * u)) + 1));
          const c = Math.max(2, Math.min(8, 2 * Math.round((f.C2.x - x0) / (2 * u))));
          const b = a * c;
          const sc = Math.min(11, 400 / Math.max(1, b));
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `Liché A=${a} dělí sudé B=${b} (podíl C=${c} musí být SUDÝ!) ⇒ B/2 = ${b / 2} = ${a} · ${c / 2} (A dělí B/2!)`,
            areaLegend: [{ group: 'A', label: `Liché A = ${a}, sudý podíl C = ${c}` }, { group: 'B', label: `Polovina B/2 = ${b / 2} dělitelná A` }],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + a * u, y: 100, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B', x: x0 + b * sc, y: 185, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C2', label: 'C', x: x0 + c * u, y: 275, draggable: true, step: 2, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 100 }, b: { x: x0 + a * u, y: 100 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 185 }, b: { x: x0 + b * sc, y: 185 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 275 }, b: { x: x0 + c * u, y: 275 }, step: 2 }
            ],
            angles: [],
            polygons: [
              bar(x0, 100, a * u, 9, 'pA', 1, 'A'),
              bar(x0, 185, (b / 2) * sc, 10, 'pB1', 1, 'B'),
              bar(x0 + (b / 2) * sc, 185, (b / 2) * sc, 10, 'pB2', 1, 'C'),
              bar(x0, 275, c * u, 9, 'pC', 2, 'A')
            ]
          };
        }
      },

      'IX.31': {
        defaults: { A2: { x: 165, y: 90 }, B2: { x: 225, y: 160 } },
        build(f) {
          const x0 = 65, u = 26;
          const gcd = (x, y) => (y ? gcd(y, x % y) : x);
          const a = Math.max(3, Math.min(9, 2 * Math.floor((f.A2.x - x0) / (2 * u)) + 1));
          const b = Math.max(2, Math.min(8, Math.round((f.B2.x - x0) / u)));
          const c = 2 * b;
          const g1 = gcd(a, b), g2 = gcd(a, c);
          const sc = Math.min(20, 400 / Math.max(1, c, a));
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `Liché A=${a}, B=${b}, C=2B=${c} | nsd(A, B) = ${g1} ⇒ nsd(A, 2B) = ${g2} ${g1 === 1 ? '(nesoudělná!)' : '(společný lichý dělitel D=' + g1 + ')'}`,
            areaLegend: [{ group: 'A', label: `Liché A=${a}, B=${b}` }, { group: 'B', label: `Dvojnásobek C = 2B = ${c}` }],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + a * sc, y: 90, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B2', label: 'B', x: x0 + b * sc, y: 160, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C', x: x0 + c * sc, y: 235, step: 1, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D', x: x0 + Math.max(28, g2 * sc), y: 315, step: 2, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 90 }, b: { x: x0 + a * sc, y: 90 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 160 }, b: { x: x0 + b * sc, y: 160 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 235 }, b: { x: x0 + c * sc, y: 235 }, step: 1 },
              { id: 'seg:D', a: { x: x0, y: 315 }, b: { x: x0 + Math.max(28, g2 * sc), y: 315 }, step: 2, cls: g1 === 1 ? 'hypothetical' : '' }
            ],
            angles: [],
            polygons: [
              bar(x0, 90, a * sc, 9, 'pA', 1, 'A'), bar(x0, 160, b * sc, 9, 'pB', 1, 'A'),
              bar(x0, 235, c * sc, 10, 'pC', 1, 'B'), bar(x0, 315, Math.max(28, g2 * sc), 8, 'pD', 2, 'D')
            ]
          };
        }
      },

      'IX.32': {
        defaults: { D2: { x: 425, y: 305 } },
        build(f) {
          const x0 = 65;
          const k = Math.max(3, Math.min(5, Math.round((f.D2.x - x0) / 85)));
          const a = 2, b = 4, c = 8, d = 2 ** k;
          const sc = 395 / d;
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `Mocniny dvojky: A=2, B=4, C=8, D=2^${k}=${d} ⇒ jediní dělitelé jsou sudí (IX.13) ⇒ JEN sudosudá!`,
            areaLegend: [{ group: 'A', label: `Mocniny dvojky 2, 4, 8, …, ${d}` }],
            points: [
              { id: 'pt:A', key: 'A', x: x0 + Math.max(22, a * sc), y: 90, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B', x: x0 + Math.max(44, b * sc), y: 160, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C', x: x0 + Math.max(88, c * sc), y: 230, step: 1, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D2', label: 'D', x: x0 + d * sc, y: 305, draggable: true, step: 1, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 90 }, b: { x: x0 + Math.max(22, a * sc), y: 90 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 160 }, b: { x: x0 + Math.max(44, b * sc), y: 160 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 230 }, b: { x: x0 + Math.max(88, c * sc), y: 230 }, step: 1 },
              { id: 'seg:D', a: { x: x0, y: 305 }, b: { x: x0 + d * sc, y: 305 }, step: 1 }
            ],
            angles: [],
            polygons: [
              bar(x0, 90, Math.max(22, a * sc), 9, 'pA', 1, 'A'), bar(x0, 160, Math.max(44, b * sc), 9, 'pB', 1, 'A'),
              bar(x0, 230, Math.max(88, c * sc), 9, 'pC', 1, 'A'), bar(x0, 305, d * sc, 10, 'pD', 1, 'B')
            ]
          };
        }
      },

      'IX.33': {
        defaults: { A2: { x: 305, y: 200 } },
        build(f) {
          const x0 = 65, y = 200;
          const half = Math.max(3, Math.min(11, 2 * Math.floor((f.A2.x - x0) / 38) + 1));
          const a = 2 * half;
          const sc = Math.min(20, 410 / a);
          const mid = x0 + half * sc, end = x0 + a * sc;
          const bar = (x1, x2, id, grp) => ({ id, pts: [{ x: x1, y: y - 14 }, { x: x2, y: y - 14 }, { x: x2, y: y + 14 }, { x: x1, y: y + 14 }], step: 1, areaGroup: grp });
          return {
            metrics: `A = ${a} = 2 · ${half} (polovina ${half} je LICHÁ!) ⇒ 4 nedělí A ⇒ A je JEN sudoliché!`,
            areaLegend: [{ group: 'A', label: `Lichá polovina A/2 = ${half}` }, { group: 'B', label: `Druhá lichá polovina A/2 = ${half}` }],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: end, y, draggable: true, step: 1, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y }, b: { x: end, y }, step: 1 }
            ],
            angles: [],
            polygons: [bar(x0, mid, 'pH1', 'A'), bar(mid, end, 'pH2', 'B')]
          };
        }
      },

      'IX.34': {
        defaults: { A2: { x: 325, y: 200 } },
        build(f) {
          const x0 = 65, y = 200;
          const choices = [12, 20, 24, 28, 36, 40];
          const a = choices[Math.max(0, Math.min(choices.length - 1, Math.round((f.A2.x - x0) / 65) - 1))];
          let k = 0, odd = a;
          while (odd % 2 === 0) { odd /= 2; k++; }
          const p2 = 2 ** k;
          const sc = Math.min(12, 410 / a);
          const bar = (x1, x2, id, grp) => ({ id, pts: [{ x: x1, y: y - 14 }, { x: x2, y: y - 14 }, { x: x2, y: y + 14 }, { x: x1, y: y + 14 }], step: 1, areaGroup: grp });
          const polys = [];
          for (let i = 0; i < p2; i++) {
            polys.push(bar(x0 + i * odd * sc, x0 + (i + 1) * odd * sc, 'p' + i, i % 2 === 0 ? 'A' : 'B'));
          }
          return {
            metrics: `A = ${a} = ${p2} · ${odd} = 2 · ${a / 2} ⇒ A/2=${a / 2} sudé (SUDOSUDÉ) a lichý dělitel ${odd} (SUDOLICHÉ)!`,
            areaLegend: [{ group: 'A', label: `Rozklad A = ${p2} × ${odd} (sudosudé i sudoliché)` }],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + a * sc, y, draggable: true, step: 1, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y }, b: { x: x0 + a * sc, y }, step: 1 }
            ],
            angles: [],
            polygons: polys
          };
        }
      },

      'IX.35': {
        defaults: { A2: { x: 115, y: 75 }, C2: { x: 165, y: 140 } },
        build(f) {
          const x0 = 60;
          const a = Math.max(1, Math.min(3, Math.round((f.A2.x - x0) / 35)));
          const q = Math.max(2, Math.min(3, Math.round((f.C2.x - x0) / 55)));
          const bc = a * q, d = a * q * q, ef = a * q * q * q;
          const sc = Math.min(14, 415 / ef);
          const yA = 75, yBC = 140, yD = 205, yEF = 285;
          const B = { x: x0, y: yBC }, G = { x: x0 + a * sc, y: yBC }, C = { x: x0 + bc * sc, y: yBC };
          const F = { x: x0, y: yEF }, H = { x: x0 + a * sc, y: yEF }, K = { x: x0 + bc * sc, y: yEF }, L = { x: x0 + d * sc, y: yEF }, E = { x: x0 + ef * sc, y: yEF };
          const bar = (x1, x2, y, h, id, step, grp) => ({ id, pts: [{ x: x1, y: y - h }, { x: x2, y: y - h }, { x: x2, y: y + h }, { x: x1, y: y + h }], step, areaGroup: grp });
          const sumPrev = a + bc + d;
          return {
            metrics: `q=${q}: A=${a}, BC=${bc}, D=${d}, EF=${ef} | CG:A = ${bc - a}:${a} = ${q - 1}:1 = EH:(A+BC+D) = ${ef - a}:${sumPrev}!`,
            areaLegend: [
              { group: 'A', label: `Odečtené A = BG = FH = ${a}` },
              { group: 'B', label: `Rozdíl CG = HK = ${bc - a}` },
              { group: 'C', label: `Zbytek EH = ${ef - a} (součet ${sumPrev})` }
            ],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + a * sc, y: yA, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B', ...B, step: 1, dx: -10, dy: 18 },
              { id: 'pt:G', key: 'G', ...G, step: 1, dx: 0, dy: -16 },
              { id: 'pt:C', key: 'C2', label: 'C', ...C, draggable: true, step: 1, dx: 10, dy: 18 },
              { id: 'pt:D', key: 'D', x: x0 + d * sc, y: yD, step: 1, dx: 12, dy: 4 },
              { id: 'pt:F', key: 'F', ...F, step: 1, dx: -10, dy: 20 },
              { id: 'pt:H', key: 'H', ...H, step: 1, dx: 0, dy: -16 },
              { id: 'pt:K', key: 'K', ...K, step: 2, dx: 0, dy: 20 },
              { id: 'pt:L', key: 'L', ...L, step: 2, dx: 0, dy: -16 },
              { id: 'pt:E', key: 'E', ...E, step: 1, dx: 10, dy: 20 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: yA }, b: { x: x0 + a * sc, y: yA }, step: 1 },
              { id: 'seg:BG', a: B, b: G, step: 1 },
              { id: 'seg:CG', a: G, b: C, step: 1 },
              { id: 'seg:BC', a: { x: B.x, y: yBC + 24 }, b: { x: C.x, y: yBC + 24 }, step: 1, cls: 'construction' },
              { id: 'seg:D', a: { x: x0, y: yD }, b: { x: x0 + d * sc, y: yD }, step: 1 },
              { id: 'seg:FH', a: F, b: H, step: 1 },
              { id: 'seg:HK', a: H, b: K, step: 2 },
              { id: 'seg:LK', a: K, b: L, step: 2 },
              { id: 'seg:EL', a: L, b: E, step: 2 },
              { id: 'seg:FK', a: { x: F.x, y: yEF + 26 }, b: { x: K.x, y: yEF + 26 }, step: 2, cls: 'construction' },
              { id: 'seg:FL', a: { x: F.x, y: yEF + 46 }, b: { x: L.x, y: yEF + 46 }, step: 2, cls: 'construction' },
              { id: 'seg:EH', a: { x: H.x, y: yEF - 28 }, b: { x: E.x, y: yEF - 28 }, step: 1, cls: 'construction' },
              { id: 'seg:EF', a: { x: F.x, y: yEF + 66 }, b: { x: E.x, y: yEF + 66 }, step: 1 }
            ],
            angles: [],
            polygons: [
              bar(x0, x0 + a * sc, yA, 7, 'pA', 1, 'A'),
              bar(B.x, G.x, yBC, 8, 'pBG', 1, 'A'), bar(G.x, C.x, yBC, 8, 'pCG', 1, 'B'),
              bar(F.x, H.x, yEF, 9, 'pFH', 1, 'A'), bar(H.x, K.x, yEF, 9, 'pHK', 2, 'B'), bar(K.x, E.x, yEF, 9, 'pKE', 2, 'C')
            ]
          };
        }
      },

      'IX.36': {
        defaults: { D2: { x: 245, y: 125 } },
        build(f) {
          const x0 = 60;
          const n = Math.max(2, Math.min(5, Math.round((f.D2.x - x0) / 60)));
          const a = 2, b = 4, c = 8, d = 2 ** (n - 1);
          const e = (2 ** n) - 1;
          const isPrime = (num) => {
            if (num < 2) return false;
            for (let k = 2; k * k <= num; k++) if (num % k === 0) return false;
            return true;
          };
          const ePrime = isPrime(e);
          const fg = d * e;
          const hk = 2 * e, l = 4 * e, m = Math.max(e, fg / 2);
          const logM = Math.log(Math.max(10, fg));
          const wOf = v => Math.max(20, (Math.log(Math.max(1.5, v)) / logM) * 390);
          const yA = 55, yB = 82, yC = 109, yD = 136, yE = 175, yHK = 212, yL = 248, yM = 282, yFG = 326, yPQ = 372;
          const H = { x: x0, y: yHK }, N = { x: x0 + wOf(e), y: yHK }, K = { x: x0 + wOf(hk), y: yHK };
          const F = { x: x0, y: yFG }, O = { x: x0 + wOf(e), y: yFG }, G = { x: x0 + wOf(fg), y: yFG };
          const bar = (x1, x2, y, h, id, step, grp) => ({ id, pts: [{ x: x1, y: y - h }, { x: x2, y: y - h }, { x: x2, y: y + h }, { x: x1, y: y + h }], step, areaGroup: grp });
          return {
            broken: !ePrime,
            warnings: ePrime ? [] : [`Pozor! Pro n=${n} je E = 2^${n}−1 = ${e} SLOŽENÉ (${e} = 3·5) ⇒ FG = ${d}·${e} = ${fg} NENÍ dokonalé!`],
            metrics: `n=${n}: D=2^${n - 1}=${d}, E=2^${n}−1=${e} (${ePrime ? 'Mersennovo prvočíslo!' : 'SLOŽENÉ!'}) ⇒ FG = D·E = ${fg} ${ePrime ? '(DOKONALÉ ČÍSLO!)' : '(není dokonalé)'}`,
            areaLegend: [
              { group: 'A', label: `Mocniny dvojky A..D (max D=${d})` },
              { group: ePrime ? 'B' : 'D', label: `Mersennův součet E = ${e} (${ePrime ? 'prvočíslo' : 'složené!'})` },
              { group: ePrime ? 'C' : 'D', label: `FG = D·E = ${fg}` }
            ],
            points: [
              { id: 'pt:A', key: 'A', x: x0 + wOf(a), y: yA, step: 1, dx: 10, dy: 4 },
              { id: 'pt:B', key: 'B', x: x0 + wOf(b), y: yB, step: 1, dx: 10, dy: 4 },
              { id: 'pt:C', key: 'C', x: x0 + wOf(c), y: yC, step: 1, dx: 10, dy: 4 },
              { id: 'pt:D', key: 'D2', label: 'D', x: x0 + wOf(d), y: yD, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:E', key: 'E', x: x0 + wOf(e), y: yE, step: 1, dx: 12, dy: 4 },
              { id: 'pt:H', key: 'H', ...H, step: 2, dx: -10, dy: 14 },
              { id: 'pt:N', key: 'N', ...N, step: 3, dx: 0, dy: -12 },
              { id: 'pt:K', key: 'K', ...K, step: 2, dx: 10, dy: 14 },
              { id: 'pt:L', key: 'L', x: x0 + wOf(l), y: yL, step: 2, dx: 12, dy: 4 },
              { id: 'pt:M', key: 'M', x: x0 + wOf(m), y: yM, step: 2, dx: 12, dy: 4 },
              { id: 'pt:F', key: 'F', ...F, step: 1, dx: -10, dy: 16 },
              { id: 'pt:O', key: 'O', ...O, step: 3, dx: 0, dy: -12 },
              { id: 'pt:G', key: 'G', ...G, step: 1, dx: 10, dy: 16 },
              { id: 'pt:P', key: 'P', x: x0 + 140, y: yPQ, step: 4, dx: 10, dy: 4 },
              { id: 'pt:Q', key: 'Q', x: x0 + 270, y: yPQ, step: 4, dx: 10, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: yA }, b: { x: x0 + wOf(a), y: yA }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: yB }, b: { x: x0 + wOf(b), y: yB }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: yC }, b: { x: x0 + wOf(c), y: yC }, step: 1 },
              { id: 'seg:D', a: { x: x0, y: yD }, b: { x: x0 + wOf(d), y: yD }, step: 1 },
              { id: 'seg:E', a: { x: x0, y: yE }, b: { x: x0 + wOf(e), y: yE }, step: 1 },
              { id: 'seg:HN', a: H, b: N, step: 3 },
              { id: 'seg:NK', a: N, b: K, step: 3 },
              { id: 'seg:HK', a: { x: H.x, y: yHK + 14 }, b: { x: K.x, y: yHK + 14 }, step: 2, cls: 'construction' },
              { id: 'seg:L', a: { x: x0, y: yL }, b: { x: x0 + wOf(l), y: yL }, step: 2 },
              { id: 'seg:M', a: { x: x0, y: yM }, b: { x: x0 + wOf(m), y: yM }, step: 2 },
              { id: 'seg:FO', a: F, b: O, step: 3 },
              { id: 'seg:OG', a: O, b: G, step: 3 },
              { id: 'seg:FG', a: { x: F.x, y: yFG + 16 }, b: { x: G.x, y: yFG + 16 }, step: 1 },
              { id: 'seg:P', a: { x: x0, y: yPQ }, b: { x: x0 + 140, y: yPQ }, step: 4, cls: 'hypothetical' },
              { id: 'seg:Q', a: { x: x0 + 180, y: yPQ }, b: { x: x0 + 270, y: yPQ }, step: 4, cls: 'hypothetical' }
            ],
            angles: [],
            polygons: [
              bar(x0, x0 + wOf(d), yD, 6, 'pD', 1, 'A'),
              bar(x0, x0 + wOf(e), yE, 8, 'pE', 1, ePrime ? 'B' : 'D'),
              bar(F.x, O.x, yFG, 9, 'pFO', 3, ePrime ? 'B' : 'D'),
              bar(O.x, G.x, yFG, 9, 'pOG', 3, ePrime ? 'C' : 'D')
            ]
          };
        }
      }
