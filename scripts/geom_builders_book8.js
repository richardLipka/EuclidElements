      'VIII.1': {
        defaults: { A2: { x: 145, y: 95 }, D2: { x: 205, y: 155 } },
        build(f) {
          const x0 = 65, u = 26;
          const gcd = (a, b) => (b ? gcd(b, a % b) : a);
          const p = Math.max(2, Math.min(4, Math.round((f.A2.x - x0) / u)));
          const q = Math.max(2, Math.min(5, Math.round((f.D2.x - x0) / u)));
          const g = gcd(p, q);
          const a = p * p * p, b = p * p * q, c = p * q * q, d = q * q * q;
          const sc = Math.min(12, 410 / Math.max(1, a, d));
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `Poměr ${p}:${q} (NSD=${g}) ⇒ A=${a}, B=${b}, C=${c}, D=${d} | NSD(A, D) = ${gcd(a, d)} ${g === 1 ? '⇒ nejmenší posloupnost!' : '(lze zkrátit)'}`,
            areaLegend: [{ group: 'A', label: `Krajní členy A=${a}, D=${d}` }, { group: 'B', label: `Prostřední členy B=${b}, C=${c}` }],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + a * sc, y: 95, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D2', label: 'D', x: x0 + d * sc, y: 275, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B', x: x0 + b * sc, y: 155, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C', x: x0 + c * sc, y: 215, step: 1, dx: 12, dy: 4 },
              { id: 'pt:E', key: 'E', x: x0 + Math.max(10, a * sc * 0.6), y: 345, step: 2, dx: 12, dy: 4 },
              { id: 'pt:H', key: 'H', x: x0 + Math.max(10, d * sc * 0.6), y: 385, step: 2, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 95 }, b: { x: x0 + a * sc, y: 95 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 155 }, b: { x: x0 + b * sc, y: 155 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 215 }, b: { x: x0 + c * sc, y: 215 }, step: 1 },
              { id: 'seg:D', a: { x: x0, y: 275 }, b: { x: x0 + d * sc, y: 275 }, step: 1 },
              { id: 'seg:E', a: { x: x0, y: 345 }, b: { x: x0 + Math.max(10, a * sc * 0.6), y: 345 }, step: 2, cls: 'hypothetical' },
              { id: 'seg:H', a: { x: x0, y: 385 }, b: { x: x0 + Math.max(10, d * sc * 0.6), y: 385 }, step: 2, cls: 'hypothetical' }
            ],
            angles: [],
            polygons: [
              bar(x0, 95, a * sc, 9, 'pA', 1, 'A'), bar(x0, 155, b * sc, 9, 'pB', 1, 'B'),
              bar(x0, 215, c * sc, 9, 'pC', 1, 'B'), bar(x0, 275, d * sc, 9, 'pD', 1, 'A')
            ]
          };
        }
      },

      'VIII.2': {
        defaults: { A2: { x: 125, y: 75 }, B2: { x: 155, y: 115 } },
        build(f) {
          const x0 = 65, u = 30;
          const gcd = (a, b) => (b ? gcd(b, a % b) : a);
          let a = Math.max(2, Math.min(4, Math.round((f.A2.x - x0) / u)));
          let b = Math.max(2, Math.min(5, Math.round((f.B2.x - x0) / u)));
          const g = gcd(a, b); a = Math.max(1, a / g); b = Math.max(1, b / g);
          const c = a * a, d = a * b, e = b * b;
          const fv = a * c, gv = a * d, h = a * e, k = b * e;
          const sc = Math.min(10, 410 / Math.max(1, fv, k));
          const bar = (x, y, w, h0, id, step, grp) => ({ id, pts: [{ x, y: y - h0 }, { x: x + w, y: y - h0 }, { x: x + w, y: y + h0 }, { x, y: y + h0 }], step, areaGroup: grp });
          return {
            metrics: `Poměr A:B = ${a}:${b} ⇒ čtverce C=${c}, D=${d}, E=${e} ⇒ krychle F=${fv}, G=${gv}, H=${h}, K=${k}`,
            areaLegend: [
              { group: 'A', label: `Základ A=${a}, B=${b}` },
              { group: 'B', label: `3 členy: ${c}, ${d}, ${e} (krajní čtverce)` },
              { group: 'C', label: `4 členy: ${fv}, ${gv}, ${h}, ${k} (krajní krychle)` }
            ],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + a * u, y: 75, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B2', label: 'B', x: x0 + b * u, y: 115, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C', x: x0 + c * sc, y: 165, step: 2, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D', x: x0 + d * sc, y: 200, step: 2, dx: 12, dy: 4 },
              { id: 'pt:E', key: 'E', x: x0 + e * sc, y: 235, step: 2, dx: 12, dy: 4 },
              { id: 'pt:F', key: 'F', x: x0 + fv * sc, y: 280, step: 2, dx: 12, dy: 4 },
              { id: 'pt:G', key: 'G', x: x0 + gv * sc, y: 315, step: 2, dx: 12, dy: 4 },
              { id: 'pt:H', key: 'H', x: x0 + h * sc, y: 350, step: 2, dx: 12, dy: 4 },
              { id: 'pt:K', key: 'K', x: x0 + k * sc, y: 385, step: 2, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 75 }, b: { x: x0 + a * u, y: 75 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 115 }, b: { x: x0 + b * u, y: 115 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 165 }, b: { x: x0 + c * sc, y: 165 }, step: 2 },
              { id: 'seg:D', a: { x: x0, y: 200 }, b: { x: x0 + d * sc, y: 200 }, step: 2 },
              { id: 'seg:E', a: { x: x0, y: 235 }, b: { x: x0 + e * sc, y: 235 }, step: 2 },
              { id: 'seg:F', a: { x: x0, y: 280 }, b: { x: x0 + fv * sc, y: 280 }, step: 2 },
              { id: 'seg:G', a: { x: x0, y: 315 }, b: { x: x0 + gv * sc, y: 315 }, step: 2 },
              { id: 'seg:H', a: { x: x0, y: 350 }, b: { x: x0 + h * sc, y: 350 }, step: 2 },
              { id: 'seg:K', a: { x: x0, y: 385 }, b: { x: x0 + k * sc, y: 385 }, step: 2 }
            ],
            angles: [],
            polygons: [
              bar(x0, 75, a * u, 6, 'pA', 1, 'A'), bar(x0, 115, b * u, 6, 'pB', 1, 'A'),
              bar(x0, 165, c * sc, 6, 'pC', 2, 'B'), bar(x0, 200, d * sc, 6, 'pD', 2, 'B'), bar(x0, 235, e * sc, 6, 'pE', 2, 'B'),
              bar(x0, 280, fv * sc, 7, 'pF', 2, 'C'), bar(x0, 315, gv * sc, 7, 'pG', 2, 'C'), bar(x0, 350, h * sc, 7, 'pH', 2, 'C'), bar(x0, 385, k * sc, 7, 'pK', 2, 'C')
            ]
          };
        }
      },

      'VIII.3': {
        defaults: { E2: { x: 125, y: 85 }, F2: { x: 155, y: 125 } },
        build(f) {
          const x0 = 65, u = 30;
          const gcd = (a, b) => (b ? gcd(b, a % b) : a);
          let e = Math.max(2, Math.min(4, Math.round((f.E2.x - x0) / u)));
          let fv = Math.max(2, Math.min(5, Math.round((f.F2.x - x0) / u)));
          const g = gcd(e, fv); e = Math.max(1, e / g); fv = Math.max(1, fv / g);
          const a = e * e * e, b = e * e * fv, c = e * fv * fv, d = fv * fv * fv;
          const sc = Math.min(11, 410 / Math.max(1, a, d));
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `Nejmenší řada A=${a}, B=${b}, C=${c}, D=${d} (= E³..F³ pro E=${e}, F=${fv}) ⇒ NSD(A, D) = ${gcd(a, d)} = 1!`,
            areaLegend: [{ group: 'A', label: `Krajní členy A=L=${a}, D=O=${d}` }, { group: 'B', label: `Nejmenší poměr E=${e}, F=${fv}` }],
            points: [
              { id: 'pt:E', key: 'E2', label: 'E', x: x0 + e * u, y: 85, draggable: true, step: 2, dx: 12, dy: 4 },
              { id: 'pt:F', key: 'F2', label: 'F', x: x0 + fv * u, y: 125, draggable: true, step: 2, dx: 12, dy: 4 },
              { id: 'pt:A', key: 'A', x: x0 + a * sc, y: 185, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B', x: x0 + b * sc, y: 235, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C', x: x0 + c * sc, y: 285, step: 1, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D', x: x0 + d * sc, y: 335, step: 1, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:E', a: { x: x0, y: 85 }, b: { x: x0 + e * u, y: 85 }, step: 2 },
              { id: 'seg:F', a: { x: x0, y: 125 }, b: { x: x0 + fv * u, y: 125 }, step: 2 },
              { id: 'seg:A', a: { x: x0, y: 185 }, b: { x: x0 + a * sc, y: 185 }, step: 1 },
              { id: 'seg:L', a: { x: x0, y: 185 }, b: { x: x0 + a * sc, y: 185 }, step: 2 },
              { id: 'seg:B', a: { x: x0, y: 235 }, b: { x: x0 + b * sc, y: 235 }, step: 1 },
              { id: 'seg:M', a: { x: x0, y: 235 }, b: { x: x0 + b * sc, y: 235 }, step: 2 },
              { id: 'seg:C', a: { x: x0, y: 285 }, b: { x: x0 + c * sc, y: 285 }, step: 1 },
              { id: 'seg:N', a: { x: x0, y: 285 }, b: { x: x0 + c * sc, y: 285 }, step: 2 },
              { id: 'seg:D', a: { x: x0, y: 335 }, b: { x: x0 + d * sc, y: 335 }, step: 1 },
              { id: 'seg:O', a: { x: x0, y: 335 }, b: { x: x0 + d * sc, y: 335 }, step: 2 }
            ],
            angles: [],
            polygons: [
              bar(x0, 85, e * u, 7, 'pE', 2, 'B'), bar(x0, 125, fv * u, 7, 'pF', 2, 'B'),
              bar(x0, 185, a * sc, 9, 'pA', 1, 'A'), bar(x0, 235, b * sc, 8, 'pB', 1, 'B'),
              bar(x0, 285, c * sc, 8, 'pC', 1, 'B'), bar(x0, 335, d * sc, 9, 'pD', 1, 'A')
            ]
          };
        }
      },

      'VIII.4': {
        defaults: { B2: { x: 145, y: 80 }, C2: { x: 165, y: 120 }, E2: { x: 185, y: 160 } },
        build(f) {
          const x0 = 65, u = 26;
          const gcd = (a, b) => (b ? gcd(b, a % b) : a);
          const lcm2 = (a, b) => (a * b) / gcd(a, b);
          const a = 2, b = Math.max(2, Math.min(5, Math.round((f.B2.x - x0) / u)));
          const c = Math.max(2, Math.min(5, Math.round((f.C2.x - x0) / u))), d = 3;
          const e = Math.max(2, Math.min(5, Math.round((f.E2.x - x0) / u))), fv = 4;
          const g = lcm2(b, c), h = a * (g / b), k = d * (g / c);
          const p = lcm2(k, e), mult = p / k;
          const n = h * mult, o = g * mult, q = fv * (p / e);
          const sc = Math.min(12, 410 / Math.max(1, n, o, p, q));
          const bar = (x, y, w, h0, id, step, grp) => ({ id, pts: [{ x, y: y - h0 }, { x: x + w, y: y - h0 }, { x: x + w, y: y + h0 }, { x, y: y + h0 }], step, areaGroup: grp });
          return {
            metrics: `Poměry ${a}:${b}, ${c}:${d}, ${e}:${fv} ⇒ nejmenší řada N=${n}, O=${o}, P=${p}, Q=${q}`,
            areaLegend: [{ group: 'A', label: 'Dané poměry A:B, C:D, E:F' }, { group: 'C', label: `Nejmenší řada N=${n}, O=${o}, P=${p}, Q=${q}` }],
            points: [
              { id: 'pt:B', key: 'B2', label: 'B', x: x0 + b * u, y: 80, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C2', label: 'C', x: x0 + c * u, y: 120, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:E', key: 'E2', label: 'E', x: x0 + e * u, y: 160, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:N', key: 'N', x: x0 + n * sc, y: 235, step: 2, dx: 12, dy: 4 },
              { id: 'pt:O', key: 'O', x: x0 + o * sc, y: 280, step: 2, dx: 12, dy: 4 },
              { id: 'pt:P', key: 'P', x: x0 + p * sc, y: 325, step: 2, dx: 12, dy: 4 },
              { id: 'pt:Q', key: 'Q', x: x0 + q * sc, y: 370, step: 2, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 65 }, b: { x: x0 + a * u, y: 65 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 80 }, b: { x: x0 + b * u, y: 80 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 120 }, b: { x: x0 + c * u, y: 120 }, step: 1 },
              { id: 'seg:D', a: { x: x0, y: 135 }, b: { x: x0 + d * u, y: 135 }, step: 1 },
              { id: 'seg:E', a: { x: x0, y: 160 }, b: { x: x0 + e * u, y: 160 }, step: 1 },
              { id: 'seg:F', a: { x: x0, y: 175 }, b: { x: x0 + fv * u, y: 175 }, step: 1 },
              { id: 'seg:G', a: { x: x0, y: 280 }, b: { x: x0 + g * sc, y: 280 }, step: 2 },
              { id: 'seg:H', a: { x: x0, y: 235 }, b: { x: x0 + h * sc, y: 235 }, step: 2 },
              { id: 'seg:K', a: { x: x0, y: 325 }, b: { x: x0 + k * sc, y: 325 }, step: 2 },
              { id: 'seg:N', a: { x: x0, y: 235 }, b: { x: x0 + n * sc, y: 235 }, step: 2 },
              { id: 'seg:O', a: { x: x0, y: 280 }, b: { x: x0 + o * sc, y: 280 }, step: 2 },
              { id: 'seg:P', a: { x: x0, y: 325 }, b: { x: x0 + p * sc, y: 325 }, step: 2 },
              { id: 'seg:Q', a: { x: x0, y: 370 }, b: { x: x0 + q * sc, y: 370 }, step: 2 }
            ],
            angles: [],
            polygons: [
              bar(x0, 235, n * sc, 8, 'pN', 2, 'C'), bar(x0, 280, o * sc, 8, 'pO', 2, 'C'),
              bar(x0, 325, p * sc, 8, 'pP', 2, 'C'), bar(x0, 370, q * sc, 8, 'pQ', 2, 'C')
            ]
          };
        }
      },

      'VIII.5': {
        defaults: { C2: { x: 145, y: 80 }, D2: { x: 185, y: 120 }, E2: { x: 165, y: 165 }, F2: { x: 205, y: 205 } },
        build(f) {
          const x0 = 65, u = 24;
          const c = Math.max(2, Math.min(6, Math.round((f.C2.x - x0) / u)));
          const d = Math.max(2, Math.min(6, Math.round((f.D2.x - x0) / u)));
          const e = Math.max(2, Math.min(6, Math.round((f.E2.x - x0) / u)));
          const fv = Math.max(2, Math.min(6, Math.round((f.F2.x - x0) / u)));
          const a = c * d, b = e * fv, g = d * e;
          const sc = Math.min(11, 410 / Math.max(1, a, b, g));
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `A = ${c}·${d} = ${a}, B = ${e}·${fv} = ${b}, prostředník G = ${d}·${e} = ${g} | A:B = (${c}:${e})·(${d}:${fv}) = ${(a/b).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: `Rovinné A = C·D = ${a}` }, { group: 'C', label: `Prostředník G = D·E = ${g}` }, { group: 'B', label: `Rovinné B = E·F = ${b}` }],
            points: [
              { id: 'pt:C', key: 'C2', label: 'C', x: x0 + c * u, y: 80, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D2', label: 'D', x: x0 + d * u, y: 120, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:E', key: 'E2', label: 'E', x: x0 + e * u, y: 165, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:F', key: 'F2', label: 'F', x: x0 + fv * u, y: 205, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:A', key: 'A', x: x0 + a * sc, y: 270, step: 1, dx: 12, dy: 4 },
              { id: 'pt:G', key: 'G', x: x0 + g * sc, y: 318, step: 2, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B', x: x0 + b * sc, y: 366, step: 1, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:C', a: { x: x0, y: 80 }, b: { x: x0 + c * u, y: 80 }, step: 1 },
              { id: 'seg:D', a: { x: x0, y: 120 }, b: { x: x0 + d * u, y: 120 }, step: 1 },
              { id: 'seg:E', a: { x: x0, y: 165 }, b: { x: x0 + e * u, y: 165 }, step: 1 },
              { id: 'seg:F', a: { x: x0, y: 205 }, b: { x: x0 + fv * u, y: 205 }, step: 1 },
              { id: 'seg:A', a: { x: x0, y: 270 }, b: { x: x0 + a * sc, y: 270 }, step: 1 },
              { id: 'seg:K', a: { x: x0, y: 270 }, b: { x: x0 + a * sc, y: 270 }, step: 2 },
              { id: 'seg:G', a: { x: x0, y: 318 }, b: { x: x0 + g * sc, y: 318 }, step: 2 },
              { id: 'seg:L', a: { x: x0, y: 318 }, b: { x: x0 + g * sc, y: 318 }, step: 2 },
              { id: 'seg:B', a: { x: x0, y: 366 }, b: { x: x0 + b * sc, y: 366 }, step: 1 },
              { id: 'seg:M', a: { x: x0, y: 366 }, b: { x: x0 + b * sc, y: 366 }, step: 2 }
            ],
            angles: [],
            polygons: [
              bar(x0, 270, a * sc, 9, 'pA', 1, 'A'), bar(x0, 318, g * sc, 9, 'pG', 2, 'C'), bar(x0, 366, b * sc, 9, 'pB', 1, 'B')
            ]
          };
        }
      },

      'VIII.6': {
        defaults: { A2: { x: 155, y: 90 }, B2: { x: 185, y: 145 } },
        build(f) {
          const x0 = 65, u = 26;
          const p = Math.max(2, Math.min(3, Math.round((f.A2.x - x0) / u)));
          const q = p === 2 ? 3 : 4;
          const a = p ** 4, b = p ** 3 * q, c = p ** 2 * q ** 2, d = p * q ** 3, e = q ** 4;
          const sc = Math.min(6, 410 / e);
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `Poměr ${p}:${q} (${p} ∤ ${q}) ⇒ A=${a}, B=${b}, C=${c}, D=${d}, E=${e} — žádný člen nedělí žádný jiný!`,
            areaLegend: [{ group: 'A', label: `Posloupnost A..E (poměr ${p}:${q})` }, { group: 'C', label: `Zkrácená trojice F=${p*p}, G=${p*q}, H=${q*q}` }],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + a * sc, y: 90, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B2', label: 'B', x: x0 + b * sc, y: 145, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C', x: x0 + c * sc, y: 200, step: 1, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D', x: x0 + d * sc, y: 255, step: 1, dx: 12, dy: 4 },
              { id: 'pt:E', key: 'E', x: x0 + e * sc, y: 310, step: 1, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 90 }, b: { x: x0 + a * sc, y: 90 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 145 }, b: { x: x0 + b * sc, y: 145 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 200 }, b: { x: x0 + c * sc, y: 200 }, step: 1 },
              { id: 'seg:D', a: { x: x0, y: 255 }, b: { x: x0 + d * sc, y: 255 }, step: 1 },
              { id: 'seg:E', a: { x: x0, y: 310 }, b: { x: x0 + e * sc, y: 310 }, step: 1 },
              { id: 'seg:F', a: { x: x0, y: 365 }, b: { x: x0 + p * p * 12, y: 365 }, step: 2 },
              { id: 'seg:G', a: { x: x0 + 140, y: 365 }, b: { x: x0 + 140 + p * q * 12, y: 365 }, step: 2 },
              { id: 'seg:H', a: { x: x0 + 300, y: 365 }, b: { x: x0 + 300 + q * q * 12, y: 365 }, step: 2 }
            ],
            angles: [],
            polygons: [
              bar(x0, 90, a * sc, 8, 'pA', 1, 'A'), bar(x0, 145, b * sc, 8, 'pB', 1, 'A'),
              bar(x0, 200, c * sc, 8, 'pC', 1, 'A'), bar(x0, 255, d * sc, 8, 'pD', 1, 'A'), bar(x0, 310, e * sc, 8, 'pE', 1, 'A')
            ]
          };
        }
      },

      'VIII.7': {
        defaults: { A2: { x: 125, y: 100 }, B2: { x: 185, y: 170 } },
        build(f) {
          const x0 = 65, u = 22;
          const a = Math.max(2, Math.min(4, Math.round((f.A2.x - x0) / u)));
          const q = Math.max(2, Math.min(3, Math.round((f.B2.x - x0) / (a * u))));
          const b = a * q, c = b * q, d = c * q;
          const sc = Math.min(10, 410 / d);
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `A=${a}, B=${b}, C=${c}, D=${d} (kvocient q=${q}) | A ∣ D (${d}=${q**3}·${a}) ⇒ nutně A ∣ B (${b}=${q}·${a})!`,
            areaLegend: [{ group: 'A', label: `A=${a} dělí D=${d}` }, { group: 'C', label: `Tedy A=${a} dělí B=${b}` }],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + a * sc, y: 100, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B2', label: 'B', x: x0 + b * sc, y: 170, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C', x: x0 + c * sc, y: 240, step: 1, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D', x: x0 + d * sc, y: 310, step: 1, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 100 }, b: { x: x0 + a * sc, y: 100 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 170 }, b: { x: x0 + b * sc, y: 170 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 240 }, b: { x: x0 + c * sc, y: 240 }, step: 1 },
              { id: 'seg:D', a: { x: x0, y: 310 }, b: { x: x0 + d * sc, y: 310 }, step: 1 }
            ],
            angles: [],
            polygons: [
              bar(x0, 100, a * sc, 9, 'pA', 1, 'A'), bar(x0, 170, b * sc, 9, 'pB', 1, 'C'),
              bar(x0, 240, c * sc, 9, 'pC', 1, 'B'), bar(x0, 310, d * sc, 9, 'pD', 1, 'A')
            ]
          };
        }
      },

      'VIII.8': {
        defaults: { E2: { x: 225, y: 265 } },
        build(f) {
          const x0 = 65;
          const g = 8, h = 12, k = 18, l = 27;
          const mult = Math.max(2, Math.min(4, Math.round((f.E2.x - x0) / 55)));
          const a = g, c = h, d = k, b = l;
          const e = mult * g, m = mult * h, n = mult * k, fv = mult * l;
          const sc = Math.min(8, 410 / fv);
          const bar = (x, y, w, h0, id, step, grp) => ({ id, pts: [{ x, y: y - h0 }, { x: x + w, y: y - h0 }, { x: x + w, y: y + h0 }, { x, y: y + h0 }], step, areaGroup: grp });
          return {
            metrics: `A=${a}, C=${c}, D=${d}, B=${b} (poměr 2:3) ⇒ pro násobek ${mult}×: E=${e}, M=${m}, N=${n}, F=${fv}`,
            areaLegend: [{ group: 'A', label: `Původní řada A, C, D, B (2:3)` }, { group: 'B', label: `Přenesená řada E, M, N, F (${mult}×)` }],
            points: [
              { id: 'pt:E', key: 'E2', label: 'E', x: x0 + e * sc, y: 245, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:A', key: 'A', x: x0 + a * sc, y: 80, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C', x: x0 + c * sc, y: 118, step: 1, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D', x: x0 + d * sc, y: 156, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B', x: x0 + b * sc, y: 194, step: 1, dx: 12, dy: 4 },
              { id: 'pt:M', key: 'M', x: x0 + m * sc, y: 285, step: 3, dx: 12, dy: 4 },
              { id: 'pt:N', key: 'N', x: x0 + n * sc, y: 325, step: 3, dx: 12, dy: 4 },
              { id: 'pt:F', key: 'F', x: x0 + fv * sc, y: 365, step: 1, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 80 }, b: { x: x0 + a * sc, y: 80 }, step: 1 },
              { id: 'seg:G', a: { x: x0, y: 80 }, b: { x: x0 + g * sc, y: 80 }, step: 2 },
              { id: 'seg:C', a: { x: x0, y: 118 }, b: { x: x0 + c * sc, y: 118 }, step: 1 },
              { id: 'seg:H', a: { x: x0, y: 118 }, b: { x: x0 + h * sc, y: 118 }, step: 2 },
              { id: 'seg:D', a: { x: x0, y: 156 }, b: { x: x0 + d * sc, y: 156 }, step: 1 },
              { id: 'seg:K', a: { x: x0, y: 156 }, b: { x: x0 + k * sc, y: 156 }, step: 2 },
              { id: 'seg:B', a: { x: x0, y: 194 }, b: { x: x0 + b * sc, y: 194 }, step: 1 },
              { id: 'seg:L', a: { x: x0, y: 194 }, b: { x: x0 + l * sc, y: 194 }, step: 2 },
              { id: 'seg:E', a: { x: x0, y: 245 }, b: { x: x0 + e * sc, y: 245 }, step: 1 },
              { id: 'seg:M', a: { x: x0, y: 285 }, b: { x: x0 + m * sc, y: 285 }, step: 3 },
              { id: 'seg:N', a: { x: x0, y: 325 }, b: { x: x0 + n * sc, y: 325 }, step: 3 },
              { id: 'seg:F', a: { x: x0, y: 365 }, b: { x: x0 + fv * sc, y: 365 }, step: 1 }
            ],
            angles: [],
            polygons: [
              bar(x0, 80, a * sc, 7, 'pA', 1, 'A'), bar(x0, 118, c * sc, 7, 'pC', 1, 'A'), bar(x0, 156, d * sc, 7, 'pD', 1, 'A'), bar(x0, 194, b * sc, 7, 'pB', 1, 'A'),
              bar(x0, 245, e * sc, 7, 'pE', 1, 'B'), bar(x0, 285, m * sc, 7, 'pM', 3, 'B'), bar(x0, 325, n * sc, 7, 'pN', 3, 'B'), bar(x0, 365, fv * sc, 7, 'pF', 1, 'B')
            ]
          };
        }
      },

      'VIII.9': {
        defaults: { E2: { x: 125, y: 235 }, F2: { x: 155, y: 315 } },
        build(f) {
          const x0 = 65, u = 28;
          const gcd = (a, b) => (b ? gcd(b, a % b) : a);
          let e = Math.max(2, Math.min(4, Math.round((f.E2.x - x0) / u)));
          let fv = Math.max(2, Math.min(5, Math.round((f.F2.x - x0) / u)));
          const gg = gcd(e, fv); e = Math.max(1, e / gg); fv = Math.max(1, fv / gg);
          const a = e ** 3, c = e * e * fv, d = e * fv * fv, b = fv ** 3;
          const g = e * e, k = fv * fv;
          const sc = Math.min(10, 410 / Math.max(1, a, b));
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `Nesoudělné A=${a}, B=${b} (s C=${c}, D=${d}) ⇒ 1, E=${e}, G=${g}, A=${a} a 1, F=${fv}, K=${k}, B=${b}`,
            areaLegend: [{ group: 'A', label: `Řada 1, ${e}, ${g}, A=${a}` }, { group: 'B', label: `Řada 1, ${fv}, ${k}, B=${b}` }],
            points: [
              { id: 'pt:E', key: 'E2', label: 'E', x: x0 + e * u, y: 235, draggable: true, step: 2, dx: 12, dy: 4 },
              { id: 'pt:F', key: 'F2', label: 'F', x: x0 + fv * u, y: 315, draggable: true, step: 2, dx: 12, dy: 4 },
              { id: 'pt:A', key: 'A', x: x0 + a * sc, y: 80, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C', x: x0 + c * sc, y: 118, step: 1, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D', x: x0 + d * sc, y: 156, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B', x: x0 + b * sc, y: 194, step: 1, dx: 12, dy: 4 },
              { id: 'pt:G', key: 'G', x: x0 + g * sc, y: 275, step: 2, dx: 12, dy: 4 },
              { id: 'pt:K', key: 'K', x: x0 + k * sc, y: 355, step: 2, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 80 }, b: { x: x0 + a * sc, y: 80 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 118 }, b: { x: x0 + c * sc, y: 118 }, step: 1 },
              { id: 'seg:D', a: { x: x0, y: 156 }, b: { x: x0 + d * sc, y: 156 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 194 }, b: { x: x0 + b * sc, y: 194 }, step: 1 },
              { id: 'seg:E', a: { x: x0, y: 235 }, b: { x: x0 + e * u, y: 235 }, step: 2 },
              { id: 'seg:G', a: { x: x0, y: 275 }, b: { x: x0 + g * sc, y: 275 }, step: 2 },
              { id: 'seg:F', a: { x: x0, y: 315 }, b: { x: x0 + fv * u, y: 315 }, step: 2 },
              { id: 'seg:K', a: { x: x0, y: 355 }, b: { x: x0 + k * sc, y: 355 }, step: 2 }
            ],
            angles: [],
            polygons: [
              bar(x0, 80, a * sc, 7, 'pA', 1, 'A'), bar(x0, 194, b * sc, 7, 'pB', 1, 'B'),
              bar(x0, 235, e * u, 7, 'pE', 2, 'A'), bar(x0, 275, g * sc, 7, 'pG', 2, 'A'),
              bar(x0, 315, fv * u, 7, 'pF', 2, 'B'), bar(x0, 355, k * sc, 7, 'pK', 2, 'B')
            ]
          };
        }
      },

      'VIII.10': {
        defaults: { D2: { x: 125, y: 80 }, F2: { x: 155, y: 165 } },
        build(f) {
          const x0 = 65, u = 28;
          const d = Math.max(2, Math.min(4, Math.round((f.D2.x - x0) / u)));
          const fv = Math.max(2, Math.min(5, Math.round((f.F2.x - x0) / u)));
          const e = d * d, a = d ** 3, g = fv * fv, b = fv ** 3;
          const h = d * fv, k = d * h, l = fv * h;
          const sc = Math.min(10, 410 / Math.max(1, a, b));
          const bar = (x, y, w, h0, id, step, grp) => ({ id, pts: [{ x, y: y - h0 }, { x: x + w, y: y - h0 }, { x: x + w, y: y + h0 }, { x, y: y + h0 }], step, areaGroup: grp });
          return {
            metrics: `1,${d},${e},A=${a} a 1,${fv},${g},B=${b} ⇒ mezi A, B padnou K=${k} (=D²F) a L=${l} (=DF²)!`,
            areaLegend: [{ group: 'A', label: `1, D=${d}, E=${e}, A=${a}` }, { group: 'B', label: `1, F=${fv}, G=${g}, B=${b}` }, { group: 'C', label: `Vložené K=${k}, L=${l}` }],
            points: [
              { id: 'pt:D', key: 'D2', label: 'D', x: x0 + d * u, y: 80, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:F', key: 'F2', label: 'F', x: x0 + fv * u, y: 165, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:E', key: 'E', x: x0 + e * sc, y: 118, step: 1, dx: 12, dy: 4 },
              { id: 'pt:G', key: 'G', x: x0 + g * sc, y: 203, step: 1, dx: 12, dy: 4 },
              { id: 'pt:A', key: 'A', x: x0 + a * sc, y: 255, step: 1, dx: 12, dy: 4 },
              { id: 'pt:K', key: 'K', x: x0 + k * sc, y: 295, step: 2, dx: 12, dy: 4 },
              { id: 'pt:L', key: 'L', x: x0 + l * sc, y: 335, step: 2, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B', x: x0 + b * sc, y: 375, step: 1, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:D', a: { x: x0, y: 80 }, b: { x: x0 + d * u, y: 80 }, step: 1 },
              { id: 'seg:E', a: { x: x0, y: 118 }, b: { x: x0 + e * sc, y: 118 }, step: 1 },
              { id: 'seg:F', a: { x: x0, y: 165 }, b: { x: x0 + fv * u, y: 165 }, step: 1 },
              { id: 'seg:G', a: { x: x0, y: 203 }, b: { x: x0 + g * sc, y: 203 }, step: 1 },
              { id: 'seg:H', a: { x: x0, y: 230 }, b: { x: x0 + h * sc, y: 230 }, step: 2, cls: 'construction' },
              { id: 'seg:A', a: { x: x0, y: 255 }, b: { x: x0 + a * sc, y: 255 }, step: 1 },
              { id: 'seg:K', a: { x: x0, y: 295 }, b: { x: x0 + k * sc, y: 295 }, step: 2 },
              { id: 'seg:L', a: { x: x0, y: 335 }, b: { x: x0 + l * sc, y: 335 }, step: 2 },
              { id: 'seg:B', a: { x: x0, y: 375 }, b: { x: x0 + b * sc, y: 375 }, step: 1 }
            ],
            angles: [],
            polygons: [
              bar(x0, 255, a * sc, 7, 'pA', 1, 'A'), bar(x0, 295, k * sc, 8, 'pK', 2, 'C'),
              bar(x0, 335, l * sc, 8, 'pL', 2, 'C'), bar(x0, 375, b * sc, 7, 'pB', 1, 'B')
            ]
          };
        }
      },

      'VIII.11': {
        defaults: { C2: { x: 145, y: 90 }, D2: { x: 195, y: 145 } },
        build(f) {
          const x0 = 65, u = 26;
          const c = Math.max(2, Math.min(7, Math.round((f.C2.x - x0) / u)));
          const d = Math.max(2, Math.min(7, Math.round((f.D2.x - x0) / u)));
          const a = c * c, e = c * d, b = d * d;
          const sc = Math.min(10, 410 / Math.max(1, a, b));
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `Strany C=${c}, D=${d} ⇒ čtverce A=${a}, B=${b} | střední úměrná E = C·D = ${e} | A:B = (${c}:${d})² = ${(a/b).toFixed(2)}`,
            areaLegend: [{ group: 'A', label: `Čtverec A = C² = ${a}` }, { group: 'C', label: `Střední úměrná E = C·D = ${e}` }, { group: 'B', label: `Čtverec B = D² = ${b}` }],
            points: [
              { id: 'pt:C', key: 'C2', label: 'C', x: x0 + c * u, y: 90, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D2', label: 'D', x: x0 + d * u, y: 145, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:A', key: 'A', x: x0 + a * sc, y: 225, step: 1, dx: 12, dy: 4 },
              { id: 'pt:E', key: 'E', x: x0 + e * sc, y: 290, step: 2, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B', x: x0 + b * sc, y: 355, step: 1, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:C', a: { x: x0, y: 90 }, b: { x: x0 + c * u, y: 90 }, step: 1 },
              { id: 'seg:D', a: { x: x0, y: 145 }, b: { x: x0 + d * u, y: 145 }, step: 1 },
              { id: 'seg:A', a: { x: x0, y: 225 }, b: { x: x0 + a * sc, y: 225 }, step: 1 },
              { id: 'seg:E', a: { x: x0, y: 290 }, b: { x: x0 + e * sc, y: 290 }, step: 2 },
              { id: 'seg:B', a: { x: x0, y: 355 }, b: { x: x0 + b * sc, y: 355 }, step: 1 }
            ],
            angles: [],
            polygons: [bar(x0, 225, a * sc, 10, 'pA', 1, 'A'), bar(x0, 290, e * sc, 10, 'pE', 2, 'C'), bar(x0, 355, b * sc, 10, 'pB', 1, 'B')]
          };
        }
      },

      'VIII.12': {
        defaults: { C2: { x: 125, y: 75 }, D2: { x: 155, y: 120 } },
        build(f) {
          const x0 = 65, u = 28;
          const c = Math.max(2, Math.min(4, Math.round((f.C2.x - x0) / u)));
          const d = Math.max(2, Math.min(5, Math.round((f.D2.x - x0) / u)));
          const a = c ** 3, h = c * c * d, k = c * d * d, b = d ** 3;
          const sc = Math.min(10, 410 / Math.max(1, a, b));
          const bar = (x, y, w, h0, id, step, grp) => ({ id, pts: [{ x, y: y - h0 }, { x: x + w, y: y - h0 }, { x: x + w, y: y + h0 }, { x, y: y + h0 }], step, areaGroup: grp });
          return {
            metrics: `Hrany C=${c}, D=${d} ⇒ krychle A=${a}, B=${b} | 2 střední úměrná H=${h} (=C²D), K=${k} (=CD²) | A:B=(${c}:${d})³`,
            areaLegend: [{ group: 'A', label: `Krychle A=C³=${a}` }, { group: 'C', label: `Střední úměrná H=${h}, K=${k}` }, { group: 'B', label: `Krychle B=D³=${b}` }],
            points: [
              { id: 'pt:C', key: 'C2', label: 'C', x: x0 + c * u, y: 75, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D2', label: 'D', x: x0 + d * u, y: 120, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:A', key: 'A', x: x0 + a * sc, y: 195, step: 1, dx: 12, dy: 4 },
              { id: 'pt:H', key: 'H', x: x0 + h * sc, y: 255, step: 2, dx: 12, dy: 4 },
              { id: 'pt:K', key: 'K', x: x0 + k * sc, y: 315, step: 2, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B', x: x0 + b * sc, y: 375, step: 1, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:C', a: { x: x0, y: 75 }, b: { x: x0 + c * u, y: 75 }, step: 1 },
              { id: 'seg:D', a: { x: x0, y: 120 }, b: { x: x0 + d * u, y: 120 }, step: 1 },
              { id: 'seg:E', a: { x: x0, y: 155 }, b: { x: x0 + c * c * sc, y: 155 }, step: 2, cls: 'construction' },
              { id: 'seg:F', a: { x: x0 + 140, y: 155 }, b: { x: x0 + 140 + c * d * sc, y: 155 }, step: 2, cls: 'construction' },
              { id: 'seg:G', a: { x: x0 + 280, y: 155 }, b: { x: x0 + 280 + d * d * sc, y: 155 }, step: 2, cls: 'construction' },
              { id: 'seg:A', a: { x: x0, y: 195 }, b: { x: x0 + a * sc, y: 195 }, step: 1 },
              { id: 'seg:H', a: { x: x0, y: 255 }, b: { x: x0 + h * sc, y: 255 }, step: 2 },
              { id: 'seg:K', a: { x: x0, y: 315 }, b: { x: x0 + k * sc, y: 315 }, step: 2 },
              { id: 'seg:B', a: { x: x0, y: 375 }, b: { x: x0 + b * sc, y: 375 }, step: 1 }
            ],
            angles: [],
            polygons: [
              bar(x0, 195, a * sc, 9, 'pA', 1, 'A'), bar(x0, 255, h * sc, 9, 'pH', 2, 'C'),
              bar(x0, 315, k * sc, 9, 'pK', 2, 'C'), bar(x0, 375, b * sc, 9, 'pB', 1, 'B')
            ]
          };
        }
      },

      'VIII.13': {
        defaults: { A2: { x: 115, y: 80 }, B2: { x: 145, y: 120 } },
        build(f) {
          const x0 = 65, u = 24;
          const a = Math.max(2, Math.min(3, Math.round((f.A2.x - x0) / u)));
          const q = 2;
          const b = a * q, c = b * q;
          const d = a * a, e = b * b, fv = c * c;
          const g = a ** 3, h = b ** 3, k = c ** 3;
          const sc2 = 400 / fv, sc3 = 400 / k;
          const bar = (x, y, w, h0, id, step, grp) => ({ id, pts: [{ x, y: y - h0 }, { x: x + w, y: y - h0 }, { x: x + w, y: y + h0 }, { x, y: y + h0 }], step, areaGroup: grp });
          return {
            metrics: `A=${a}, B=${b}, C=${c} (q=${q}) ⇒ čtverce D=${d}, E=${e}, F=${fv} (q²=${q*q}) ⇒ krychle G=${g}, H=${h}, K=${k} (q³=${q**3})`,
            areaLegend: [{ group: 'A', label: `Řada A, B, C` }, { group: 'B', label: `Čtverce D, E, F` }, { group: 'C', label: `Krychle G, H, K` }],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + a * u, y: 80, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B2', label: 'B', x: x0 + b * u, y: 115, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C', x: x0 + c * u, y: 150, step: 1, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D', x: x0 + d * sc2, y: 205, step: 1, dx: 12, dy: 4 },
              { id: 'pt:E', key: 'E', x: x0 + e * sc2, y: 240, step: 1, dx: 12, dy: 4 },
              { id: 'pt:F', key: 'F', x: x0 + fv * sc2, y: 275, step: 1, dx: 12, dy: 4 },
              { id: 'pt:G', key: 'G', x: x0 + g * sc3, y: 325, step: 1, dx: 12, dy: 4 },
              { id: 'pt:H', key: 'H', x: x0 + h * sc3, y: 355, step: 1, dx: 12, dy: 4 },
              { id: 'pt:K', key: 'K', x: x0 + k * sc3, y: 385, step: 1, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 80 }, b: { x: x0 + a * u, y: 80 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 115 }, b: { x: x0 + b * u, y: 115 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 150 }, b: { x: x0 + c * u, y: 150 }, step: 1 },
              { id: 'seg:D', a: { x: x0, y: 205 }, b: { x: x0 + d * sc2, y: 205 }, step: 1 },
              { id: 'seg:L', a: { x: x0, y: 222 }, b: { x: x0 + a * b * sc2, y: 222 }, step: 2, cls: 'construction' },
              { id: 'seg:E', a: { x: x0, y: 240 }, b: { x: x0 + e * sc2, y: 240 }, step: 1 },
              { id: 'seg:M', a: { x: x0, y: 257 }, b: { x: x0 + b * c * sc2, y: 257 }, step: 2, cls: 'construction' },
              { id: 'seg:F', a: { x: x0, y: 275 }, b: { x: x0 + fv * sc2, y: 275 }, step: 1 },
              { id: 'seg:G', a: { x: x0, y: 325 }, b: { x: x0 + g * sc3, y: 325 }, step: 1 },
              { id: 'seg:H', a: { x: x0, y: 355 }, b: { x: x0 + h * sc3, y: 355 }, step: 1 },
              { id: 'seg:K', a: { x: x0, y: 385 }, b: { x: x0 + k * sc3, y: 385 }, step: 1 }
            ],
            angles: [],
            polygons: [
              bar(x0, 80, a * u, 6, 'pA', 1, 'A'), bar(x0, 115, b * u, 6, 'pB', 1, 'A'), bar(x0, 150, c * u, 6, 'pC', 1, 'A'),
              bar(x0, 205, d * sc2, 6, 'pD', 1, 'B'), bar(x0, 240, e * sc2, 6, 'pE', 1, 'B'), bar(x0, 275, fv * sc2, 6, 'pF', 1, 'B'),
              bar(x0, 325, g * sc3, 6, 'pG', 1, 'C'), bar(x0, 355, h * sc3, 6, 'pH', 1, 'C'), bar(x0, 385, k * sc3, 6, 'pK', 1, 'C')
            ]
          };
        }
      },

      'VIII.14': {
        defaults: { C2: { x: 125, y: 90 }, D2: { x: 245, y: 145 } },
        build(f) {
          const x0 = 65, u = 26;
          const c = Math.max(2, Math.min(4, Math.round((f.C2.x - x0) / u)));
          const mult = Math.max(2, Math.min(3, Math.round((f.D2.x - x0) / (c * u))));
          const d = c * mult;
          const a = c * c, e = c * d, b = d * d;
          const sc = Math.min(9, 410 / b);
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `C=${c} ∣ D=${d} (${mult}×) ⇔ A=C²=${a} ∣ B=D²=${b} (${mult*mult}×) přes E=C·D=${e}`,
            areaLegend: [{ group: 'A', label: `C=${c}, A=C²=${a}` }, { group: 'C', label: `Střední úměrná E=${e}` }, { group: 'B', label: `D=${d}, B=D²=${b}` }],
            points: [
              { id: 'pt:C', key: 'C2', label: 'C', x: x0 + c * u, y: 90, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D2', label: 'D', x: x0 + d * u, y: 145, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:A', key: 'A', x: x0 + a * sc, y: 225, step: 1, dx: 12, dy: 4 },
              { id: 'pt:E', key: 'E', x: x0 + e * sc, y: 290, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B', x: x0 + b * sc, y: 355, step: 1, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:C', a: { x: x0, y: 90 }, b: { x: x0 + c * u, y: 90 }, step: 1 },
              { id: 'seg:D', a: { x: x0, y: 145 }, b: { x: x0 + d * u, y: 145 }, step: 1 },
              { id: 'seg:A', a: { x: x0, y: 225 }, b: { x: x0 + a * sc, y: 225 }, step: 1 },
              { id: 'seg:E', a: { x: x0, y: 290 }, b: { x: x0 + e * sc, y: 290 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 355 }, b: { x: x0 + b * sc, y: 355 }, step: 1 }
            ],
            angles: [],
            polygons: [bar(x0, 225, a * sc, 9, 'pA', 1, 'A'), bar(x0, 290, e * sc, 9, 'pE', 1, 'C'), bar(x0, 355, b * sc, 9, 'pB', 1, 'B')]
          };
        }
      },

      'VIII.15': {
        defaults: { C2: { x: 125, y: 80 }, D2: { x: 205, y: 125 } },
        build(f) {
          const x0 = 65, u = 28;
          const c = Math.max(2, Math.min(3, Math.round((f.C2.x - x0) / u)));
          const mult = Math.max(2, Math.min(3, Math.round((f.D2.x - x0) / (c * u))));
          const d = c * mult;
          const a = c ** 3, h = c * c * d, k = c * d * d, b = d ** 3;
          const sc = 410 / b;
          const bar = (x, y, w, h0, id, step, grp) => ({ id, pts: [{ x, y: y - h0 }, { x: x + w, y: y - h0 }, { x: x + w, y: y + h0 }, { x, y: y + h0 }], step, areaGroup: grp });
          return {
            metrics: `C=${c} ∣ D=${d} (${mult}×) ⇔ A=C³=${a} ∣ B=D³=${b} (${mult**3}×) přes H=${h}, K=${k}`,
            areaLegend: [{ group: 'A', label: `C=${c}, A=C³=${a}` }, { group: 'C', label: `H=${h}, K=${k}` }, { group: 'B', label: `D=${d}, B=D³=${b}` }],
            points: [
              { id: 'pt:C', key: 'C2', label: 'C', x: x0 + c * u, y: 80, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D2', label: 'D', x: x0 + d * u, y: 125, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:A', key: 'A', x: x0 + a * sc, y: 195, step: 1, dx: 12, dy: 4 },
              { id: 'pt:H', key: 'H', x: x0 + h * sc, y: 255, step: 1, dx: 12, dy: 4 },
              { id: 'pt:K', key: 'K', x: x0 + k * sc, y: 315, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B', x: x0 + b * sc, y: 375, step: 1, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:C', a: { x: x0, y: 80 }, b: { x: x0 + c * u, y: 80 }, step: 1 },
              { id: 'seg:D', a: { x: x0, y: 125 }, b: { x: x0 + d * u, y: 125 }, step: 1 },
              { id: 'seg:A', a: { x: x0, y: 195 }, b: { x: x0 + a * sc, y: 195 }, step: 1 },
              { id: 'seg:H', a: { x: x0, y: 255 }, b: { x: x0 + h * sc, y: 255 }, step: 1 },
              { id: 'seg:K', a: { x: x0, y: 315 }, b: { x: x0 + k * sc, y: 315 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 375 }, b: { x: x0 + b * sc, y: 375 }, step: 1 }
            ],
            angles: [],
            polygons: [
              bar(x0, 195, a * sc, 9, 'pA', 1, 'A'), bar(x0, 255, h * sc, 9, 'pH', 1, 'C'),
              bar(x0, 315, k * sc, 9, 'pK', 1, 'C'), bar(x0, 375, b * sc, 9, 'pB', 1, 'B')
            ]
          };
        }
      },

      'VIII.16': {
        defaults: { C2: { x: 145, y: 95 }, D2: { x: 205, y: 155 } },
        build(f) {
          const x0 = 65, u = 26;
          const c = Math.max(2, Math.min(6, Math.round((f.C2.x - x0) / u)));
          const d = Math.max(2, Math.min(7, Math.round((f.D2.x - x0) / u)));
          const a = c * c, b = d * d;
          const div = (b % c === 0);
          const sc = Math.min(10, 410 / Math.max(1, a, b));
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `C=${c}, D=${d}, A=C²=${a}, B=D²=${b} | ${d % c === 0 ? `C ∣ D ⇒ A ∣ B` : `C ∤ D ⇔ A ∤ B (kontrapozice VIII.14)`}`,
            areaLegend: [{ group: 'A', label: `C=${c}, A=C²=${a}` }, { group: 'B', label: `D=${d}, B=D²=${b}` }],
            points: [
              { id: 'pt:C', key: 'C2', label: 'C', x: x0 + c * u, y: 95, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D2', label: 'D', x: x0 + d * u, y: 155, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:A', key: 'A', x: x0 + a * sc, y: 245, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B', x: x0 + b * sc, y: 325, step: 1, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:C', a: { x: x0, y: 95 }, b: { x: x0 + c * u, y: 95 }, step: 1 },
              { id: 'seg:D', a: { x: x0, y: 155 }, b: { x: x0 + d * u, y: 155 }, step: 1 },
              { id: 'seg:A', a: { x: x0, y: 245 }, b: { x: x0 + a * sc, y: 245 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 325 }, b: { x: x0 + b * sc, y: 325 }, step: 1 }
            ],
            angles: [],
            polygons: [bar(x0, 245, a * sc, 10, 'pA', 1, 'A'), bar(x0, 325, b * sc, 10, 'pB', 1, 'B')]
          };
        }
      },

      'VIII.17': {
        defaults: { C2: { x: 145, y: 95 }, D2: { x: 185, y: 155 } },
        build(f) {
          const x0 = 65, u = 28;
          const c = Math.max(2, Math.min(4, Math.round((f.C2.x - x0) / u)));
          const d = Math.max(2, Math.min(5, Math.round((f.D2.x - x0) / u)));
          const a = c ** 3, b = d ** 3;
          const sc = Math.min(10, 410 / Math.max(1, a, b));
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `C=${c}, D=${d}, A=C³=${a}, B=D³=${b} | ${d % c === 0 ? `C ∣ D ⇒ A ∣ B` : `C ∤ D ⇔ A ∤ B (kontrapozice VIII.15)`}`,
            areaLegend: [{ group: 'A', label: `C=${c}, A=C³=${a}` }, { group: 'B', label: `D=${d}, B=D³=${b}` }],
            points: [
              { id: 'pt:C', key: 'C2', label: 'C', x: x0 + c * u, y: 95, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D2', label: 'D', x: x0 + d * u, y: 155, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:A', key: 'A', x: x0 + a * sc, y: 245, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B', x: x0 + b * sc, y: 325, step: 1, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:C', a: { x: x0, y: 95 }, b: { x: x0 + c * u, y: 95 }, step: 1 },
              { id: 'seg:D', a: { x: x0, y: 155 }, b: { x: x0 + d * u, y: 155 }, step: 1 },
              { id: 'seg:A', a: { x: x0, y: 245 }, b: { x: x0 + a * sc, y: 245 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 325 }, b: { x: x0 + b * sc, y: 325 }, step: 1 }
            ],
            angles: [],
            polygons: [bar(x0, 245, a * sc, 10, 'pA', 1, 'A'), bar(x0, 325, b * sc, 10, 'pB', 1, 'B')]
          };
        }
      },

      'VIII.18': {
        defaults: { C2: { x: 145, y: 80 }, E2: { x: 185, y: 130 } },
        build(f) {
          const x0 = 65, u = 26;
          const k1 = Math.max(1, Math.min(3, Math.round((f.C2.x - x0) / (2 * u))));
          const k2 = Math.max(1, Math.min(4, Math.round((f.E2.x - x0) / (2 * u))));
          const c = 2 * k1, d = 3 * k1, e = 2 * k2, fv = 3 * k2;
          const a = c * d, g = d * e, b = e * fv;
          const sc = Math.min(10, 410 / Math.max(1, a, b));
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `Podobná rovinná A=${c}·${d}=${a}, B=${e}·${fv}=${b} ⇒ střední úměrná G = D·E = ${g} | A:B = (${k1}:${k2})²`,
            areaLegend: [{ group: 'A', label: `A = C·D = ${a}` }, { group: 'C', label: `Střední úměrná G = D·E = ${g}` }, { group: 'B', label: `B = E·F = ${b}` }],
            points: [
              { id: 'pt:C', key: 'C2', label: 'C', x: x0 + c * u, y: 80, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:E', key: 'E2', label: 'E', x: x0 + e * u, y: 130, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D', x: x0 + d * u, y: 105, step: 1, dx: 12, dy: 4 },
              { id: 'pt:F', key: 'F', x: x0 + fv * u, y: 155, step: 1, dx: 12, dy: 4 },
              { id: 'pt:A', key: 'A', x: x0 + a * sc, y: 225, step: 1, dx: 12, dy: 4 },
              { id: 'pt:G', key: 'G', x: x0 + g * sc, y: 290, step: 2, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B', x: x0 + b * sc, y: 355, step: 1, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:C', a: { x: x0, y: 80 }, b: { x: x0 + c * u, y: 80 }, step: 1 },
              { id: 'seg:D', a: { x: x0, y: 105 }, b: { x: x0 + d * u, y: 105 }, step: 1 },
              { id: 'seg:E', a: { x: x0, y: 130 }, b: { x: x0 + e * u, y: 130 }, step: 1 },
              { id: 'seg:F', a: { x: x0, y: 155 }, b: { x: x0 + fv * u, y: 155 }, step: 1 },
              { id: 'seg:A', a: { x: x0, y: 225 }, b: { x: x0 + a * sc, y: 225 }, step: 1 },
              { id: 'seg:G', a: { x: x0, y: 290 }, b: { x: x0 + g * sc, y: 290 }, step: 2 },
              { id: 'seg:B', a: { x: x0, y: 355 }, b: { x: x0 + b * sc, y: 355 }, step: 1 }
            ],
            angles: [],
            polygons: [bar(x0, 225, a * sc, 9, 'pA', 1, 'A'), bar(x0, 290, g * sc, 9, 'pG', 2, 'C'), bar(x0, 355, b * sc, 9, 'pB', 1, 'B')]
          };
        }
      },

      'VIII.19': {
        defaults: { C2: { x: 115, y: 75 }, F2: { x: 165, y: 115 } },
        build(f) {
          const x0 = 65, u = 26;
          const k1 = Math.max(1, Math.min(2, Math.round((f.C2.x - x0) / u)));
          const k2 = Math.max(1, Math.min(3, Math.round((f.F2.x - x0) / u)));
          const c = 1 * k1, d = 2 * k1, e = 3 * k1;
          const fv = 1 * k2, g = 2 * k2, h = 3 * k2;
          const a = c * d * e, b = fv * g * h;
          const m = fv * d * e, n = fv * g * e;
          const sc = Math.min(8, 410 / Math.max(1, a, b));
          const bar = (x, y, w, h0, id, step, grp) => ({ id, pts: [{ x, y: y - h0 }, { x: x + w, y: y - h0 }, { x: x + w, y: y + h0 }, { x, y: y + h0 }], step, areaGroup: grp });
          return {
            metrics: `Podobná tělesová A=${c}·${d}·${e}=${a}, B=${fv}·${g}·${h}=${b} ⇒ 2 střední úměrná M=${m}, N=${n} | A:B=(${k1}:${k2})³`,
            areaLegend: [{ group: 'A', label: `A = CDE = ${a}` }, { group: 'C', label: `Střední úměrná M=${m}, N=${n}` }, { group: 'B', label: `B = FGH = ${b}` }],
            points: [
              { id: 'pt:C', key: 'C2', label: 'C', x: x0 + c * u, y: 75, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:F', key: 'F2', label: 'F', x: x0 + fv * u, y: 115, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:A', key: 'A', x: x0 + a * sc, y: 190, step: 1, dx: 12, dy: 4 },
              { id: 'pt:M', key: 'M', x: x0 + m * sc, y: 250, step: 2, dx: 12, dy: 4 },
              { id: 'pt:N', key: 'N', x: x0 + n * sc, y: 310, step: 2, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B', x: x0 + b * sc, y: 370, step: 1, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:C', a: { x: x0, y: 75 }, b: { x: x0 + c * u, y: 75 }, step: 1 },
              { id: 'seg:D', a: { x: x0 + 130, y: 75 }, b: { x: x0 + 130 + d * u, y: 75 }, step: 1 },
              { id: 'seg:E', a: { x: x0 + 270, y: 75 }, b: { x: x0 + 270 + e * u, y: 75 }, step: 1 },
              { id: 'seg:F', a: { x: x0, y: 115 }, b: { x: x0 + fv * u, y: 115 }, step: 1 },
              { id: 'seg:G', a: { x: x0 + 130, y: 115 }, b: { x: x0 + 130 + g * u, y: 115 }, step: 1 },
              { id: 'seg:H', a: { x: x0 + 270, y: 115 }, b: { x: x0 + 270 + h * u, y: 115 }, step: 1 },
              { id: 'seg:K', a: { x: x0, y: 150 }, b: { x: x0 + d * e * sc, y: 150 }, step: 2, cls: 'construction' },
              { id: 'seg:L', a: { x: x0 + 220, y: 150 }, b: { x: x0 + 220 + fv * g * sc, y: 150 }, step: 2, cls: 'construction' },
              { id: 'seg:A', a: { x: x0, y: 190 }, b: { x: x0 + a * sc, y: 190 }, step: 1 },
              { id: 'seg:M', a: { x: x0, y: 250 }, b: { x: x0 + m * sc, y: 250 }, step: 2 },
              { id: 'seg:N', a: { x: x0, y: 310 }, b: { x: x0 + n * sc, y: 310 }, step: 2 },
              { id: 'seg:B', a: { x: x0, y: 370 }, b: { x: x0 + b * sc, y: 370 }, step: 1 }
            ],
            angles: [],
            polygons: [
              bar(x0, 190, a * sc, 9, 'pA', 1, 'A'), bar(x0, 250, m * sc, 9, 'pM', 2, 'C'),
              bar(x0, 310, n * sc, 9, 'pN', 2, 'C'), bar(x0, 370, b * sc, 9, 'pB', 1, 'B')
            ]
          };
        }
      },

      'VIII.20': {
        defaults: { D2: { x: 125, y: 80 }, E2: { x: 155, y: 120 } },
        build(f) {
          const x0 = 65, u = 28;
          const gcd = (a, b) => (b ? gcd(b, a % b) : a);
          let d = Math.max(2, Math.min(4, Math.round((f.D2.x - x0) / u)));
          let e = Math.max(2, Math.min(5, Math.round((f.E2.x - x0) / u)));
          const g0 = gcd(d, e); d = Math.max(1, d / g0); e = Math.max(1, e / g0);
          const mult = 2;
          const fv = mult * d, gv = mult * e;
          const a = d * fv, c = d * gv, b = e * gv;
          const sc = Math.min(10, 410 / Math.max(1, a, b));
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `A=${a}, C=${c}, B=${b} (A:C=C:B=${d}:${e}) ⇒ A = ${d}·${fv} a B = ${e}·${gv} (podobná rovinná čísla!)`,
            areaLegend: [{ group: 'A', label: `A = D·F = ${d}×${fv} = ${a}` }, { group: 'C', label: `Střední úměrná C = ${c}` }, { group: 'B', label: `B = E·G = ${e}×${gv} = ${b}` }],
            points: [
              { id: 'pt:D', key: 'D2', label: 'D', x: x0 + d * u, y: 80, draggable: true, step: 2, dx: 12, dy: 4 },
              { id: 'pt:E', key: 'E2', label: 'E', x: x0 + e * u, y: 120, draggable: true, step: 2, dx: 12, dy: 4 },
              { id: 'pt:F', key: 'F', x: x0 + fv * u, y: 160, step: 2, dx: 12, dy: 4 },
              { id: 'pt:G', key: 'G', x: x0 + gv * u, y: 200, step: 2, dx: 12, dy: 4 },
              { id: 'pt:A', key: 'A', x: x0 + a * sc, y: 260, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C', x: x0 + c * sc, y: 315, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B', x: x0 + b * sc, y: 370, step: 1, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:D', a: { x: x0, y: 80 }, b: { x: x0 + d * u, y: 80 }, step: 2 },
              { id: 'seg:E', a: { x: x0, y: 120 }, b: { x: x0 + e * u, y: 120 }, step: 2 },
              { id: 'seg:F', a: { x: x0, y: 160 }, b: { x: x0 + fv * u, y: 160 }, step: 2 },
              { id: 'seg:G', a: { x: x0, y: 200 }, b: { x: x0 + gv * u, y: 200 }, step: 2 },
              { id: 'seg:A', a: { x: x0, y: 260 }, b: { x: x0 + a * sc, y: 260 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 315 }, b: { x: x0 + c * sc, y: 315 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 370 }, b: { x: x0 + b * sc, y: 370 }, step: 1 }
            ],
            angles: [],
            polygons: [bar(x0, 260, a * sc, 9, 'pA', 1, 'A'), bar(x0, 315, c * sc, 9, 'pC', 1, 'C'), bar(x0, 370, b * sc, 9, 'pB', 1, 'B')]
          };
        }
      },

      'VIII.21': {
        defaults: { K2: { x: 125, y: 80 }, L2: { x: 155, y: 120 } },
        build(f) {
          const x0 = 65, u = 28;
          const gcd = (a, b) => (b ? gcd(b, a % b) : a);
          let k = Math.max(2, Math.min(3, Math.round((f.K2.x - x0) / u)));
          let l = Math.max(2, Math.min(4, Math.round((f.L2.x - x0) / u)));
          const g0 = gcd(k, l); k = Math.max(1, k / g0); l = Math.max(1, l / g0);
          const m = 2;
          const e = k ** 3, fv = k * k * l, g = k * l * l, h = l ** 3;
          const a = m * e, c = m * fv, d = m * g, b = m * h;
          const sc = Math.min(8, 410 / Math.max(1, a, b));
          const bar = (x, y, w, h0, id, step, grp) => ({ id, pts: [{ x, y: y - h0 }, { x: x + w, y: y - h0 }, { x: x + w, y: y + h0 }, { x, y: y + h0 }], step, areaGroup: grp });
          return {
            metrics: `A=${a}, C=${c}, D=${d}, B=${b} ⇒ A=${k}·${k}·${m*k} a B=${l}·${l}·${m*l} (podobná prostorová čísla!)`,
            areaLegend: [{ group: 'A', label: `A = M·K³ = ${a}` }, { group: 'C', label: `Střední úměrná C=${c}, D=${d}` }, { group: 'B', label: `B = M·L³ = ${b}` }],
            points: [
              { id: 'pt:K', key: 'K2', label: 'K', x: x0 + k * u, y: 80, draggable: true, step: 2, dx: 12, dy: 4 },
              { id: 'pt:L', key: 'L2', label: 'L', x: x0 + l * u, y: 120, draggable: true, step: 2, dx: 12, dy: 4 },
              { id: 'pt:M', key: 'M', x: x0 + m * u, y: 155, step: 2, dx: 12, dy: 4 },
              { id: 'pt:A', key: 'A', x: x0 + a * sc, y: 215, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C', x: x0 + c * sc, y: 268, step: 1, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D', x: x0 + d * sc, y: 321, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B', x: x0 + b * sc, y: 374, step: 1, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:K', a: { x: x0, y: 80 }, b: { x: x0 + k * u, y: 80 }, step: 2 },
              { id: 'seg:L', a: { x: x0, y: 120 }, b: { x: x0 + l * u, y: 120 }, step: 2 },
              { id: 'seg:M', a: { x: x0, y: 155 }, b: { x: x0 + m * u, y: 155 }, step: 2 },
              { id: 'seg:E', a: { x: x0, y: 215 }, b: { x: x0 + e * sc, y: 215 }, step: 2 },
              { id: 'seg:F', a: { x: x0, y: 268 }, b: { x: x0 + fv * sc, y: 268 }, step: 2 },
              { id: 'seg:G', a: { x: x0, y: 321 }, b: { x: x0 + g * sc, y: 321 }, step: 2 },
              { id: 'seg:H', a: { x: x0, y: 374 }, b: { x: x0 + h * sc, y: 374 }, step: 2 },
              { id: 'seg:A', a: { x: x0, y: 215 }, b: { x: x0 + a * sc, y: 215 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 268 }, b: { x: x0 + c * sc, y: 268 }, step: 1 },
              { id: 'seg:D', a: { x: x0, y: 321 }, b: { x: x0 + d * sc, y: 321 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 374 }, b: { x: x0 + b * sc, y: 374 }, step: 1 }
            ],
            angles: [],
            polygons: [
              bar(x0, 215, a * sc, 9, 'pA', 1, 'A'), bar(x0, 268, c * sc, 9, 'pC', 1, 'C'),
              bar(x0, 321, d * sc, 9, 'pD', 1, 'C'), bar(x0, 374, b * sc, 9, 'pB', 1, 'B')
            ]
          };
        }
      },

      'VIII.22': {
        defaults: { A2: { x: 145, y: 120 }, C2: { x: 345, y: 280 } },
        build(f) {
          const x0 = 65;
          const s1 = Math.max(2, Math.min(5, Math.round((f.A2.x - x0) / 30)));
          const s2 = Math.max(2, Math.min(6, Math.round((f.C2.x - x0) / 55)));
          const a = s1 * s1, b = s1 * s2, c = s2 * s2;
          const sc = Math.min(11, 410 / Math.max(1, a, c));
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `A = ${s1}² = ${a} (čtverec), B = ${b}, C = ${s2}² = ${c} (A:B = B:C ⇒ C je také čtverec!)`,
            areaLegend: [{ group: 'A', label: `Čtverec A = ${s1}² = ${a}` }, { group: 'C', label: `Střední úměrná B = ${b}` }, { group: 'B', label: `Čtverec C = ${s2}² = ${c}` }],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + a * sc, y: 120, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C2', label: 'C', x: x0 + c * sc, y: 280, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B', x: x0 + b * sc, y: 200, step: 1, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 120 }, b: { x: x0 + a * sc, y: 120 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 200 }, b: { x: x0 + b * sc, y: 200 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 280 }, b: { x: x0 + c * sc, y: 280 }, step: 1 }
            ],
            angles: [],
            polygons: [bar(x0, 120, a * sc, 11, 'pA', 1, 'A'), bar(x0, 200, b * sc, 11, 'pB', 1, 'C'), bar(x0, 280, c * sc, 11, 'pC', 1, 'B')]
          };
        }
      },

      'VIII.23': {
        defaults: { A2: { x: 145, y: 100 }, D2: { x: 345, y: 310 } },
        build(f) {
          const x0 = 65;
          const s1 = Math.max(2, Math.min(3, Math.round((f.A2.x - x0) / 35)));
          const s2 = Math.max(2, Math.min(4, Math.round((f.D2.x - x0) / 80)));
          const a = s1 ** 3, b = s1 * s1 * s2, c = s1 * s2 * s2, d = s2 ** 3;
          const sc = Math.min(10, 410 / Math.max(1, a, d));
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `A = ${s1}³ = ${a} (krychle), B=${b}, C=${c}, D = ${s2}³ = ${d} (A:B=B:C=C:D ⇒ D je také krychle!)`,
            areaLegend: [{ group: 'A', label: `Krychle A = ${s1}³ = ${a}` }, { group: 'C', label: `B=${b}, C=${c}` }, { group: 'B', label: `Krychle D = ${s2}³ = ${d}` }],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + a * sc, y: 100, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D2', label: 'D', x: x0 + d * sc, y: 310, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B', x: x0 + b * sc, y: 170, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C', x: x0 + c * sc, y: 240, step: 1, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 100 }, b: { x: x0 + a * sc, y: 100 }, step: 1 },
              { id: 'seg:B', a: { x: x0, y: 170 }, b: { x: x0 + b * sc, y: 170 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 240 }, b: { x: x0 + c * sc, y: 240 }, step: 1 },
              { id: 'seg:D', a: { x: x0, y: 310 }, b: { x: x0 + d * sc, y: 310 }, step: 1 }
            ],
            angles: [],
            polygons: [
              bar(x0, 100, a * sc, 10, 'pA', 1, 'A'), bar(x0, 170, b * sc, 9, 'pB', 1, 'C'),
              bar(x0, 240, c * sc, 9, 'pC', 1, 'C'), bar(x0, 310, d * sc, 10, 'pD', 1, 'B')
            ]
          };
        }
      },

      'VIII.24': {
        defaults: { C2: { x: 145, y: 90 }, D2: { x: 245, y: 145 } },
        build(f) {
          const x0 = 65;
          const s1 = Math.max(2, Math.min(4, Math.round((f.C2.x - x0) / 35)));
          const s2 = Math.max(2, Math.min(5, Math.round((f.D2.x - x0) / 50)));
          const c = s1 * s1, d = s2 * s2;
          const mult = 2; // multiplier on sides -> 4 on squares
          const a = (mult * s1) ** 2, e = (mult * s1) * (mult * s2), b = (mult * s2) ** 2;
          const sc = Math.min(9, 410 / Math.max(1, a, b));
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `A:B = C:D = ${c}:${d} (čtverce ${s1}²:${s2}²), A=${a} (${mult*s1}²) ⇒ ∃ E=${e} ⇒ B=${b} (${mult*s2}²) je čtverec!`,
            areaLegend: [{ group: 'A', label: `Poměr čtverců C=${c}, D=${d}` }, { group: 'B', label: `A=${a}, střední E=${e}, B=${b}` }],
            points: [
              { id: 'pt:C', key: 'C2', label: 'C', x: x0 + c * sc, y: 90, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D2', label: 'D', x: x0 + d * sc, y: 145, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:A', key: 'A', x: x0 + a * sc, y: 225, step: 1, dx: 12, dy: 4 },
              { id: 'pt:E', key: 'E', x: x0 + e * sc, y: 290, step: 2, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B', x: x0 + b * sc, y: 355, step: 1, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:C', a: { x: x0, y: 90 }, b: { x: x0 + c * sc, y: 90 }, step: 1 },
              { id: 'seg:D', a: { x: x0, y: 145 }, b: { x: x0 + d * sc, y: 145 }, step: 1 },
              { id: 'seg:A', a: { x: x0, y: 225 }, b: { x: x0 + a * sc, y: 225 }, step: 1 },
              { id: 'seg:E', a: { x: x0, y: 290 }, b: { x: x0 + e * sc, y: 290 }, step: 2 },
              { id: 'seg:B', a: { x: x0, y: 355 }, b: { x: x0 + b * sc, y: 355 }, step: 1 }
            ],
            angles: [],
            polygons: [
              bar(x0, 90, c * sc, 8, 'pC', 1, 'A'), bar(x0, 145, d * sc, 8, 'pD', 1, 'A'),
              bar(x0, 225, a * sc, 9, 'pA', 1, 'B'), bar(x0, 290, e * sc, 9, 'pE', 2, 'C'), bar(x0, 355, b * sc, 9, 'pB', 1, 'B')
            ]
          };
        }
      },

      'VIII.25': {
        defaults: { C2: { x: 135, y: 80 }, D2: { x: 215, y: 125 } },
        build(f) {
          const x0 = 65;
          const s1 = Math.max(2, Math.min(3, Math.round((f.C2.x - x0) / 35)));
          const s2 = Math.max(2, Math.min(4, Math.round((f.D2.x - x0) / 50)));
          const c = s1 ** 3, d = s2 ** 3;
          const mult = 2;
          const a = (mult * s1) ** 3, e = (mult * s1) ** 2 * (mult * s2), fv = (mult * s1) * (mult * s2) ** 2, b = (mult * s2) ** 3;
          const sc = 410 / Math.max(1, a, b);
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `A:B = C:D = ${c}:${d} (krychle ${s1}³:${s2}³), A=${a} ⇒ ∃ E=${e}, F=${fv} ⇒ B=${b} (${mult*s2}³) je krychle!`,
            areaLegend: [{ group: 'A', label: `Krychle C=${c}, D=${d}` }, { group: 'B', label: `A=${a}, E=${e}, F=${fv}, B=${b}` }],
            points: [
              { id: 'pt:C', key: 'C2', label: 'C', x: x0 + c * sc, y: 80, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D2', label: 'D', x: x0 + d * sc, y: 125, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:A', key: 'A', x: x0 + a * sc, y: 195, step: 1, dx: 12, dy: 4 },
              { id: 'pt:E', key: 'E', x: x0 + e * sc, y: 255, step: 2, dx: 12, dy: 4 },
              { id: 'pt:F', key: 'F', x: x0 + fv * sc, y: 315, step: 2, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B', x: x0 + b * sc, y: 375, step: 1, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:C', a: { x: x0, y: 80 }, b: { x: x0 + c * sc, y: 80 }, step: 1 },
              { id: 'seg:D', a: { x: x0, y: 125 }, b: { x: x0 + d * sc, y: 125 }, step: 1 },
              { id: 'seg:A', a: { x: x0, y: 195 }, b: { x: x0 + a * sc, y: 195 }, step: 1 },
              { id: 'seg:E', a: { x: x0, y: 255 }, b: { x: x0 + e * sc, y: 255 }, step: 2 },
              { id: 'seg:F', a: { x: x0, y: 315 }, b: { x: x0 + fv * sc, y: 315 }, step: 2 },
              { id: 'seg:B', a: { x: x0, y: 375 }, b: { x: x0 + b * sc, y: 375 }, step: 1 }
            ],
            angles: [],
            polygons: [
              bar(x0, 80, c * sc, 7, 'pC', 1, 'A'), bar(x0, 125, d * sc, 7, 'pD', 1, 'A'),
              bar(x0, 195, a * sc, 9, 'pA', 1, 'B'), bar(x0, 255, e * sc, 8, 'pE', 2, 'C'),
              bar(x0, 315, fv * sc, 8, 'pF', 2, 'C'), bar(x0, 375, b * sc, 9, 'pB', 1, 'B')
            ]
          };
        }
      },

      'VIII.26': {
        defaults: { A2: { x: 185, y: 95 }, B2: { x: 345, y: 195 } },
        build(f) {
          const x0 = 65;
          const gcd = (a, b) => (b ? gcd(b, a % b) : a);
          let s1 = Math.max(1, Math.min(3, Math.round((f.A2.x - x0) / 55)));
          let s2 = Math.max(1, Math.min(4, Math.round((f.B2.x - x0) / 80)));
          const g = gcd(s1, s2); s1 = Math.max(1, s1 / g); s2 = Math.max(1, s2 / g);
          const base = 6; // similar plane numbers 6*s1^2 and 6*s2^2
          const a = base * s1 * s1, c = base * s1 * s2, b = base * s2 * s2;
          const d = s1 * s1, e = s1 * s2, fv = s2 * s2;
          const sc = Math.min(9, 410 / Math.max(1, a, b));
          const bar = (x, y, w, h, id, step, grp) => ({ id, pts: [{ x, y: y - h }, { x: x + w, y: y - h }, { x: x + w, y: y + h }, { x, y: y + h }], step, areaGroup: grp });
          return {
            metrics: `Podobná rovinná A=${a}, B=${b} (střední C=${c}) ⇒ zkráceně čtverce D=${d}, F=${fv} | A:B = ${d}:${fv} (${s1}²:${s2}²)!`,
            areaLegend: [{ group: 'A', label: `Podobná rovinná A=${a}, C=${c}, B=${b}` }, { group: 'C', label: `Nejmenší čtverce D=${d}, E=${e}, F=${fv}` }],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + a * sc, y: 95, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B2', label: 'B', x: x0 + b * sc, y: 195, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C', x: x0 + c * sc, y: 145, step: 2, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D', x: x0 + d * sc * 2, y: 270, step: 2, dx: 12, dy: 4 },
              { id: 'pt:E', key: 'E', x: x0 + e * sc * 2, y: 315, step: 2, dx: 12, dy: 4 },
              { id: 'pt:F', key: 'F', x: x0 + fv * sc * 2, y: 360, step: 2, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 95 }, b: { x: x0 + a * sc, y: 95 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 145 }, b: { x: x0 + c * sc, y: 145 }, step: 2 },
              { id: 'seg:B', a: { x: x0, y: 195 }, b: { x: x0 + b * sc, y: 195 }, step: 1 },
              { id: 'seg:D', a: { x: x0, y: 270 }, b: { x: x0 + d * sc * 2, y: 270 }, step: 2 },
              { id: 'seg:E', a: { x: x0, y: 315 }, b: { x: x0 + e * sc * 2, y: 315 }, step: 2 },
              { id: 'seg:F', a: { x: x0, y: 360 }, b: { x: x0 + fv * sc * 2, y: 360 }, step: 2 }
            ],
            angles: [],
            polygons: [
              bar(x0, 95, a * sc, 9, 'pA', 1, 'A'), bar(x0, 145, c * sc, 8, 'pC', 2, 'A'), bar(x0, 195, b * sc, 9, 'pB', 1, 'A'),
              bar(x0, 270, d * sc * 2, 8, 'pD', 2, 'C'), bar(x0, 315, e * sc * 2, 8, 'pE', 2, 'C'), bar(x0, 360, fv * sc * 2, 8, 'pF', 2, 'C')
            ]
          };
        }
      },

      'VIII.27': {
        defaults: { A2: { x: 145, y: 80 }, B2: { x: 345, y: 190 } },
        build(f) {
          const x0 = 65;
          const gcd = (a, b) => (b ? gcd(b, a % b) : a);
          let s1 = Math.max(1, Math.min(2, Math.round((f.A2.x - x0) / 55)));
          let s2 = Math.max(2, Math.min(3, Math.round((f.B2.x - x0) / 100)));
          const g = gcd(s1, s2); s1 = Math.max(1, s1 / g); s2 = Math.max(1, s2 / g);
          const base = 6;
          const a = base * s1 ** 3, c = base * s1 * s1 * s2, d = base * s1 * s2 * s2, b = base * s2 ** 3;
          const e = s1 ** 3, fv = s1 * s1 * s2, gv = s1 * s2 * s2, h = s2 ** 3;
          const sc = 410 / Math.max(1, a, b);
          const bar = (x, y, w, h0, id, step, grp) => ({ id, pts: [{ x, y: y - h0 }, { x: x + w, y: y - h0 }, { x: x + w, y: y + h0 }, { x, y: y + h0 }], step, areaGroup: grp });
          return {
            metrics: `Podobná prostorová A=${a}, B=${b} (C=${c}, D=${d}) ⇒ zkráceně krychle E=${e}, H=${h} | A:B = ${e}:${h} (${s1}³:${s2}³)!`,
            areaLegend: [{ group: 'A', label: `Podobná tělesová A=${a}, C=${c}, D=${d}, B=${b}` }, { group: 'C', label: `Nejmenší krychle E=${e}, F=${fv}, G=${gv}, H=${h}` }],
            points: [
              { id: 'pt:A', key: 'A2', label: 'A', x: x0 + a * sc, y: 80, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:B', key: 'B2', label: 'B', x: x0 + b * sc, y: 190, draggable: true, step: 1, dx: 12, dy: 4 },
              { id: 'pt:C', key: 'C', x: x0 + c * sc, y: 117, step: 2, dx: 12, dy: 4 },
              { id: 'pt:D', key: 'D', x: x0 + d * sc, y: 154, step: 2, dx: 12, dy: 4 },
              { id: 'pt:E', key: 'E', x: x0 + e * sc * 3, y: 255, step: 2, dx: 12, dy: 4 },
              { id: 'pt:F', key: 'F', x: x0 + fv * sc * 3, y: 295, step: 2, dx: 12, dy: 4 },
              { id: 'pt:G', key: 'G', x: x0 + gv * sc * 3, y: 335, step: 2, dx: 12, dy: 4 },
              { id: 'pt:H', key: 'H', x: x0 + h * sc * 3, y: 375, step: 2, dx: 12, dy: 4 }
            ],
            circles: [],
            segments: [
              { id: 'seg:A', a: { x: x0, y: 80 }, b: { x: x0 + a * sc, y: 80 }, step: 1 },
              { id: 'seg:C', a: { x: x0, y: 117 }, b: { x: x0 + c * sc, y: 117 }, step: 2 },
              { id: 'seg:D', a: { x: x0, y: 154 }, b: { x: x0 + d * sc, y: 154 }, step: 2 },
              { id: 'seg:B', a: { x: x0, y: 190 }, b: { x: x0 + b * sc, y: 190 }, step: 1 },
              { id: 'seg:E', a: { x: x0, y: 255 }, b: { x: x0 + e * sc * 3, y: 255 }, step: 2 },
              { id: 'seg:F', a: { x: x0, y: 295 }, b: { x: x0 + fv * sc * 3, y: 295 }, step: 2 },
              { id: 'seg:G', a: { x: x0, y: 335 }, b: { x: x0 + gv * sc * 3, y: 335 }, step: 2 },
              { id: 'seg:H', a: { x: x0, y: 375 }, b: { x: x0 + h * sc * 3, y: 375 }, step: 2 }
            ],
            angles: [],
            polygons: [
              bar(x0, 80, a * sc, 7, 'pA', 1, 'A'), bar(x0, 117, c * sc, 7, 'pC', 2, 'A'), bar(x0, 154, d * sc, 7, 'pD', 2, 'A'), bar(x0, 190, b * sc, 7, 'pB', 1, 'A'),
              bar(x0, 255, e * sc * 3, 7, 'pE', 2, 'C'), bar(x0, 295, fv * sc * 3, 7, 'pF', 2, 'C'), bar(x0, 335, gv * sc * 3, 7, 'pG', 2, 'C'), bar(x0, 375, h * sc * 3, 7, 'pH', 2, 'C')
            ]
          };
        }
      }
