"""
Builds prototype/book1_showcase.html — Complete interactive Book I (ALL 48 / 48 propositions!)
parchment showcase featuring:
  - All 48 propositions with 5 layers (GRC, GRC-LAT, EN, CS-1907, Gold CS-MOD),
  - 68 curated footnotes explaining every modernization change,
  - ALL 48/48 interactive draggable SVG constructions & proofs,
  - Equal-area visual proof coloring (`areaGroup` A/B/C/D) + interactive legend
    (Pythagoras I.47, complements I.43, parallelogram/triangle area proofs I.34-I.48),
  - Bidirectional Text <-> Geometry highlighting (angles highlight both forming rays!).
"""
import json
import os
import re

os.makedirs("prototype", exist_ok=True)

with open("data/book1_all48_aligned.json", "r", encoding="utf-8") as f:
    dataset = json.load(f)

web_data = {"meta": dataset["meta"], "propositions": []}
for p in dataset["propositions"]:
    wp = {k: v for k, v in p.items() if k != "raw_servit_refined"}
    wp["segments"] = [
        {k: v for k, v in s.items() if k not in ("cs_mod_gemma", "cs_mod_note_gemma")}
        for s in p["segments"]
    ]
    web_data["propositions"].append(wp)

with open("scripts/build_prototype.py", "r", encoding="utf-8") as f:
    proto_src = f.read()
with open("scripts/geom_builders_11_26.js", "r", encoding="utf-8") as f:
    b_11_26 = f.read()
with open("scripts/geom_builders_27_34.js", "r", encoding="utf-8") as f:
    b_27_34 = f.read()
with open("scripts/geom_builders_35_48.js", "r", encoding="utf-8") as f:
    b_35_48 = f.read()

m = re.search(r'HTML_TEMPLATE = r"""([\s\S]+?)"""\n\nhtml =', proto_src)
assert m, "Could not locate HTML_TEMPLATE in scripts/build_prototype.py"
tpl = m.group(1)

# 1. Titles
tpl = tpl.replace(
    "<title>Eukleidovy Základy — Kniha I (I–X) | GRC · LAT · EN · CS · CS-MOD</title>",
    "<title>Eukleidovy Základy — Celá Kniha I (I–XLVIII) | 48 interaktivních konstrukcí</title>"
)
tpl = tpl.replace(
    '<span class="greek-sub">Στοιχεῖα αʹ (I–X)</span>',
    '<span class="greek-sub">Στοιχεῖα αʹ (I–XLVIII) · 48/48 interaktivních důkazů</span><a class="book-link" href="book2_showcase.html">Kniha II (I–XIV) →</a>'
)

# 2. CSS for section tabs, live metrics, and equal-area visual proof coloring (parchment-harmonious!)
EXTRA_CSS = """
    .section-tabs {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-bottom: 10px;
      font-family: var(--font-ui);
    }
    .section-tabs button {
      font-family: var(--font-ui);
      font-size: 0.76rem;
      font-weight: 600;
      padding: 5px 11px;
      border-radius: 4px;
      border: 1px solid var(--parchment-border);
      background: var(--parchment-card);
      color: var(--ink-muted);
      cursor: pointer;
    }
    .section-tabs button:hover { border-color: var(--blue); color: var(--blue); }
    .section-tabs button.active { background: var(--ink); border-color: var(--ink); color: #FDFBF4; }
    .live-metrics {
      margin-top: 8px;
      padding: 7px 11px;
      background: #F4F7FC;
      border: 1px solid var(--blue-ring);
      border-radius: 4px;
      font-family: var(--font-ui);
      font-size: 0.77rem;
      color: var(--blue);
      display: none;
    }
    .live-metrics.visible { display: block; }

    /* Equal-area proof coloring (parchment-faithful palette) */
    .g-poly.area-A { fill: rgba(27, 79, 140, 0.20); stroke: rgba(27, 79, 140, 0.55); stroke-width: 1.1; }
    .g-poly.area-B { fill: rgba(30, 118, 128, 0.20); stroke: rgba(30, 118, 128, 0.55); stroke-width: 1.1; }
    .g-poly.area-C { fill: rgba(176, 125, 43, 0.20); stroke: rgba(154, 107, 30, 0.55); stroke-width: 1.1; }
    .g-poly.area-D { fill: rgba(158, 68, 42, 0.17); stroke: rgba(158, 68, 42, 0.55); stroke-width: 1.1; stroke-dasharray: 4 3; }

    .g-poly.area-A.is-highlighted { fill: rgba(27, 79, 140, 0.38); stroke: #1B4F8C; stroke-width: 2.2; }
    .g-poly.area-B.is-highlighted { fill: rgba(30, 118, 128, 0.38); stroke: #1E7680; stroke-width: 2.2; }
    .g-poly.area-C.is-highlighted { fill: rgba(176, 125, 43, 0.38); stroke: #9A6B1E; stroke-width: 2.2; }
    .g-poly.area-D.is-highlighted { fill: rgba(158, 68, 42, 0.34); stroke: #9E442A; stroke-width: 2.2; }

    .area-legend {
      display: none;
      flex-wrap: wrap;
      gap: 6px;
      margin-top: 9px;
      font-family: var(--font-ui);
      font-size: 0.74rem;
    }
    .area-legend.visible { display: flex; }
    .area-chip {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 4px 9px;
      border-radius: 4px;
      background: var(--parchment-card);
      border: 1px solid var(--parchment-border);
      color: var(--ink);
      cursor: pointer;
      transition: all 0.14s;
    }
    .area-chip:hover, .area-chip.active {
      border-color: var(--blue);
      background: #F4F7FC;
      color: var(--blue);
    }
    .area-swatch {
      width: 12px;
      height: 12px;
      border-radius: 2px;
      flex-shrink: 0;
    }
    .swatch-A { background: rgba(27, 79, 140, 0.32); border: 1.5px solid #1B4F8C; }
    .swatch-B { background: rgba(30, 118, 128, 0.32); border: 1.5px solid #1E7680; }
    .swatch-C { background: rgba(176, 125, 43, 0.32); border: 1.5px solid #9A6B1E; }
    .swatch-D { background: rgba(158, 68, 42, 0.28); border: 1.5px dashed #9E442A; }
"""
tpl = tpl.replace("    nav.prop-nav {", EXTRA_CSS + "\n    nav.prop-nav {")
tpl = tpl.replace(
    '    <nav class="prop-nav" id="prop-nav"></nav>',
    '    <div class="section-tabs" id="section-tabs"></div>\n    <nav class="prop-nav" id="prop-nav"></nav>'
)
tpl = tpl.replace(
    '        <div class="inspector-bar" id="inspector-bar">',
    '        <div class="area-legend" id="area-legend"></div>\n        <div class="live-metrics" id="live-metrics"></div>\n        <div class="inspector-bar" id="inspector-bar">'
)
tpl = tpl.replace(
    '<button class="btn" id="btn-reset">Reset bodů</button>',
    '<button class="btn active" id="btn-areas" title="Obarvit plochy se stejným obsahem">Barvy ploch</button>\n            <button class="btn" id="btn-reset">Reset bodů</button>'
)
tpl = tpl.replace('<button id="toggle-cs_mod" class="active">CS-MOD</button>', '<button id="toggle-cs_mod" class="active">CS-MOD (Gold)</button>')

# 3. Also include I.11, I.15, I.29, I.32 inline alongside the 3 modular files so ALL 48 builders are in GEOM_BUILDERS
CORE_LANDMARKS = r""",
      'I.11': {
        defaults: { A: { x: 85, y: 315 }, B: { x: 475, y: 315 }, C: { x: 280, y: 315 } },
        build(f) {
          const A = f.A, B = { x: f.B.x, y: A.y };
          const dir = norm(sub(B, A));
          const tC = Math.max(75, Math.min(dist(A, B) - 75, (f.C.x - A.x) * dir.x));
          const C = add(A, scale(dir, tC));
          const d = 68;
          const D = add(C, scale(dir, -d)), E = add(C, scale(dir, d));
          const F = equilateralThird(D, E, -1);
          return {
            broken: false, warnings: [],
            points: [
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: -14, dy: 18 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: 12, dy: 18 },
              { id: 'pt:C', key: 'C', ...C, draggable: true, step: 1, dx: 0, dy: 22 },
              { id: 'pt:D', key: 'D', ...D, step: 2, dx: -10, dy: 20 },
              { id: 'pt:E', key: 'E', ...E, step: 2, dx: 10, dy: 20 },
              { id: 'pt:F', key: 'F', ...F, step: 2, dx: 0, dy: -14 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:DF', a: D, b: F, step: 2, cls: 'construction' },
              { id: 'seg:EF', a: E, b: F, step: 2, cls: 'construction' },
              { id: 'seg:CF', a: C, b: F, step: 2 }
            ],
            angles: [
              { id: 'angle:DCF', vertex: C, p1: F, p2: D, r: 28, arcs: 1, step: 2, rays: ['seg:CF', 'seg:AB'] },
              { id: 'angle:ECF', vertex: C, p1: E, p2: F, r: 28, arcs: 1, step: 2, rays: ['seg:AB', 'seg:CF'] }
            ],
            polygons: [{ id: 'tri:FDE', pts: [F, D, E], edges: ['seg:DF', 'seg:EF'], step: 2 }]
          };
        }
      },
      'I.15': {
        defaults: { A: { x: 110, y: 125 }, B: { x: 450, y: 315 }, C: { x: 125, y: 325 }, D: { x: 435, y: 115 } },
        build(f) {
          const A = f.A, B = f.B, C = f.C, D = f.D;
          const denom = (A.x - B.x) * (C.y - D.y) - (A.y - B.y) * (C.x - D.x);
          const broken = Math.abs(denom) < 1e-2;
          const E = broken ? { x: 280, y: 220 } : {
            x: ((A.x*B.y - A.y*B.x)*(C.x - D.x) - (A.x - B.x)*(C.x*D.y - C.y*D.x)) / denom,
            y: ((A.x*B.y - A.y*B.x)*(C.y - D.y) - (A.y - B.y)*(C.x*D.y - C.y*D.x)) / denom
          };
          return {
            broken, warnings: broken ? ['Přímky AB a CD jsou rovnoběžné — neprotínají se!'] : [],
            points: [
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: -14, dy: -8 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: 14, dy: 14 },
              { id: 'pt:C', key: 'C', ...C, draggable: true, step: 1, dx: -14, dy: 14 },
              { id: 'pt:D', key: 'D', ...D, draggable: true, step: 1, dx: 14, dy: -8 },
              { id: 'pt:E', key: 'E', ...E, step: 1, dx: 0, dy: -16 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:CD', a: C, b: D, step: 1 }
            ],
            angles: [
              { id: 'angle:AEC', vertex: E, p1: A, p2: C, r: 34, arcs: 1, step: 2, aliases: ['angle:CEA'], rays: ['seg:AB', 'seg:CD'] },
              { id: 'angle:DEB', vertex: E, p1: B, p2: D, r: 34, arcs: 1, step: 2, aliases: ['angle:BED'], rays: ['seg:AB', 'seg:CD'] },
              { id: 'angle:AED', vertex: E, p1: D, p2: A, r: 26, arcs: 2, step: 2, aliases: ['angle:DEA'], rays: ['seg:CD', 'seg:AB'] },
              { id: 'angle:CEB', vertex: E, p1: C, p2: B, r: 26, arcs: 2, step: 2, rays: ['seg:CD', 'seg:AB'] }
            ],
            polygons: []
          };
        }
      },
      'I.29': {
        defaults: { E: { x: 350, y: 65 }, F: { x: 210, y: 375 } },
        build(f) {
          const A = { x: 75, y: 155 }, B = { x: 485, y: 155 };
          const C = { x: 75, y: 295 }, D = { x: 485, y: 295 };
          const E = f.E, F = f.F;
          const tG = (155 - E.y) / ((F.y - E.y) || 1);
          const tH = (295 - E.y) / ((F.y - E.y) || 1);
          const G = { x: E.x + tG * (F.x - E.x), y: 155 };
          const H = { x: E.x + tH * (F.x - E.x), y: 295 };
          return {
            broken: false, warnings: [],
            points: [
              { id: 'pt:A', key: 'A', ...A, step: 1, dx: -14, dy: 4 },
              { id: 'pt:B', key: 'B', ...B, step: 1, dx: 14, dy: 4 },
              { id: 'pt:C', key: 'C', ...C, step: 1, dx: -14, dy: 4 },
              { id: 'pt:D', key: 'D', ...D, step: 1, dx: 14, dy: 4 },
              { id: 'pt:E', key: 'E', ...E, draggable: true, step: 1, dx: 14, dy: -6 },
              { id: 'pt:F', key: 'F', ...F, draggable: true, step: 1, dx: -14, dy: 14 },
              { id: 'pt:G', key: 'G', ...G, step: 1, dx: -16, dy: -12 },
              { id: 'pt:H', key: 'H', ...H, step: 1, dx: 16, dy: 16 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:CD', a: C, b: D, step: 1 },
              { id: 'seg:EF', a: E, b: F, step: 1 }
            ],
            angles: [
              { id: 'angle:AGH', vertex: G, p1: A, p2: H, r: 30, arcs: 1, step: 2, rays: ['seg:AB', 'seg:EF'] },
              { id: 'angle:GHD', vertex: H, p1: D, p2: G, r: 30, arcs: 1, step: 2, rays: ['seg:CD', 'seg:EF'] },
              { id: 'angle:EGB', vertex: G, p1: B, p2: E, r: 30, arcs: 1, step: 2, rays: ['seg:AB', 'seg:EF'] },
              { id: 'angle:BGH', vertex: G, p1: H, p2: B, r: 24, arcs: 2, step: 2, rays: ['seg:EF', 'seg:AB'] }
            ],
            polygons: []
          };
        }
      },
      'I.32': {
        defaults: { A: { x: 210, y: 105 }, B: { x: 105, y: 315 }, C: { x: 350, y: 315 } },
        build(f) {
          const A = f.A, B = f.B, C = f.C;
          const D = add(C, scale(norm(sub(C, B)), 130));
          const E = add(C, scale(norm(sub(A, B)), 165));
          return {
            broken: triArea(A, B, C) < 1200,
            warnings: triArea(A, B, C) < 1200 ? ['Trojúhelník ABC degeneruje v přímku.'] : [],
            points: [
              { id: 'pt:A', key: 'A', ...A, draggable: true, step: 1, dx: 0, dy: -14 },
              { id: 'pt:B', key: 'B', ...B, draggable: true, step: 1, dx: -16, dy: 18 },
              { id: 'pt:C', key: 'C', ...C, draggable: true, step: 1, dx: 0, dy: 22 },
              { id: 'pt:D', key: 'D', ...D, step: 1, dx: 12, dy: 18 },
              { id: 'pt:E', key: 'E', ...E, step: 2, dx: 12, dy: -10 }
            ],
            circles: [],
            segments: [
              { id: 'seg:AB', a: A, b: B, step: 1 },
              { id: 'seg:AC', a: A, b: C, step: 1 },
              { id: 'seg:BC', a: B, b: C, step: 1 },
              { id: 'seg:CD', a: C, b: D, step: 1, cls: 'construction' },
              { id: 'seg:CE', a: C, b: E, step: 2, cls: 'construction' }
            ],
            angles: [
              { id: 'angle:BAC', vertex: A, p1: B, p2: C, r: 30, arcs: 1, step: 2, aliases: ['angle:CAB'], rays: ['seg:AB', 'seg:AC'] },
              { id: 'angle:ACE', vertex: C, p1: E, p2: A, r: 32, arcs: 1, step: 2, rays: ['seg:CE', 'seg:AC'] },
              { id: 'angle:ABC', vertex: B, p1: C, p2: A, r: 28, arcs: 2, step: 2, rays: ['seg:BC', 'seg:AB'] },
              { id: 'angle:ECD', vertex: C, p1: D, p2: E, r: 28, arcs: 2, step: 2, rays: ['seg:CD', 'seg:CE'] },
              { id: 'angle:ACB', vertex: C, p1: A, p2: B, r: 24, arcs: 3, step: 2, aliases: ['angle:BCA'], rays: ['seg:AC', 'seg:BC'] },
              { id: 'angle:ACD', vertex: C, p1: D, p2: A, r: 46, arcs: 1, step: 2, rays: ['seg:CD', 'seg:AC'] }
            ],
            polygons: [{ id: 'tri:ABC', pts: [A, B, C], edges: ['seg:AB', 'seg:AC', 'seg:BC'], step: 1 }]
          };
        }
      }"""

target_end = "            polygons: [\n              { id: 'tri:ABC', pts: [A, B, C], edges: ['seg:AB', 'seg:AC', 'seg:BC'], step: 2 },\n              { id: 'tri:ACD', pts: [A, C, D], edges: ['seg:AC', 'seg:CD', 'seg:AD'], step: 3 },\n              { id: 'tri:BCD', pts: [B, C, D], edges: ['seg:BC', 'seg:CD', 'seg:BD'], step: 3 }\n            ]\n          };\n        }\n      }\n    };"
assert target_end in tpl, "Could not locate end of I.10 in GEOM_BUILDERS"
all_extra = CORE_LANDMARKS + ",\n" + b_11_26.strip() + ",\n" + b_27_34.strip() + ",\n" + b_35_48.strip()
tpl = tpl.replace(target_end, target_end[:-6] + all_extra + "\n    };")

# 4. State flag for equal-area coloring + hoveredAreaGroup
tpl = tpl.replace(
    "      currentScene: null\n    };",
    "      currentScene: null,\n      showAreaColors: true,\n      hoveredAreaGroup: null\n    };"
)

# 5. Section tabs + nav
OLD_RENDER_NAV = """    function renderNav() {
      const nav = document.getElementById('prop-nav');
      nav.innerHTML = '';
      EUCLID_DATA.propositions.forEach((p, idx) => {
        const b = document.createElement('button');
        b.textContent = p.id;
        b.title = p.title_cs;
        if (idx === state.propIdx) b.classList.add('active');
        b.onclick = () => {
          state.propIdx = idx;
          state.step = maxStep(p);
          state.hoveredGeom = null;
          state.lockedGeom = null;
          renderAll();
        };
        nav.appendChild(b);
      });
    }"""

NEW_RENDER_NAV = """    const SECTIONS = [
      { id: 0, label: 'I–X · Trojúhelníky & konstrukce', min: 1, max: 10 },
      { id: 1, label: 'XI–XXVI · Kolmice, nerovnosti, usu/uus', min: 11, max: 26 },
      { id: 2, label: 'XXVII–XXXIV · Rovnoběžky & rovnoběžníky', min: 27, max: 34 },
      { id: 3, label: 'XXXV–XLVIII · Obsahy & Pythagorova věta', min: 35, max: 48 }
    ];

    function renderNav() {
      const curNum = getCurrentProp().number;
      const activeSec = SECTIONS.find(s => curNum >= s.min && curNum <= s.max) || SECTIONS[0];

      const tabs = document.getElementById('section-tabs');
      tabs.innerHTML = '';
      SECTIONS.forEach(sec => {
        const tb = document.createElement('button');
        tb.textContent = sec.label;
        if (sec.id === activeSec.id) tb.classList.add('active');
        tb.onclick = () => {
          const firstIdx = EUCLID_DATA.propositions.findIndex(p => p.number === sec.min);
          if (firstIdx >= 0) {
            state.propIdx = firstIdx;
            state.step = maxStep(EUCLID_DATA.propositions[firstIdx]);
            state.hoveredGeom = null;
            state.lockedGeom = null;
            state.hoveredAreaGroup = null;
            renderAll();
          }
        };
        tabs.appendChild(tb);
      });

      const nav = document.getElementById('prop-nav');
      nav.innerHTML = '';
      EUCLID_DATA.propositions.forEach((p, idx) => {
        if (p.number < activeSec.min || p.number > activeSec.max) return;
        const b = document.createElement('button');
        b.textContent = p.id;
        b.title = p.title_cs;
        if (idx === state.propIdx) b.classList.add('active');
        b.onclick = () => {
          state.propIdx = idx;
          state.step = maxStep(p);
          state.hoveredGeom = null;
          state.lockedGeom = null;
          state.hoveredAreaGroup = null;
          renderAll();
        };
        nav.appendChild(b);
      });
    }"""
assert OLD_RENDER_NAV in tpl
tpl = tpl.replace(OLD_RENDER_NAV, NEW_RENDER_NAV)

# 6. Wire equal-area polygon classes, legend pills, and live metrics in renderGeometry()
OLD_POLY_LOOP = """      // 1. Polygons
      scene.polygons.filter(p => p.step <= curStep).forEach(poly => {
        const el = svgEl('polygon', {
          class: 'g-poly',
          points: poly.pts.map(pt => `${pt.x},${pt.y}`).join(' ')
        });
        attachInteract(el, poly.id);
        lPolys.appendChild(el);
      });"""

NEW_POLY_LOOP = """      // Live metrics & equal-area legend
      const metricsEl = document.getElementById('live-metrics');
      if (scene.metrics) {
        metricsEl.textContent = scene.metrics;
        metricsEl.classList.add('visible');
      } else {
        metricsEl.classList.remove('visible');
      }

      const legendEl = document.getElementById('area-legend');
      if (scene.areaLegend && scene.areaLegend.length && state.showAreaColors) {
        legendEl.innerHTML = '';
        scene.areaLegend.forEach(item => {
          const chip = document.createElement('span');
          chip.className = 'area-chip';
          chip.dataset.areaGroup = item.group;
          chip.innerHTML = `<span class="area-swatch swatch-${item.group}"></span><span>${item.label}</span>`;
          chip.addEventListener('mouseenter', () => { state.hoveredAreaGroup = item.group; applyHighlights(); });
          chip.addEventListener('mouseleave', () => { state.hoveredAreaGroup = null; applyHighlights(); });
          legendEl.appendChild(chip);
        });
        legendEl.classList.add('visible');
      } else {
        legendEl.innerHTML = '';
        legendEl.classList.remove('visible');
      }

      // 1. Polygons (with equal-area group coloring, untilStep, areaStep & newly-added highlight!)
      scene.polygons.filter(inStep).forEach(poly => {
        const showArea = state.showAreaColors && poly.areaGroup && (poly.areaStep === undefined || curStep >= poly.areaStep);
        const areaCls = showArea ? ` area-${poly.areaGroup}` : '';
        const newCls = (isNew(poly) || (poly.areaStep !== undefined && poly.areaStep === curStep)) ? ' is-newly-added' : '';
        const el = svgEl('polygon', {
          class: 'g-poly' + areaCls + newCls,
          points: poly.pts.map(pt => `${pt.x},${pt.y}`).join(' ')
        });
        if (showArea) el.dataset.areaGroup = poly.areaGroup;
        attachInteract(el, poly.id);
        if (showArea) {
          el.addEventListener('mouseenter', () => { state.hoveredAreaGroup = poly.areaGroup; applyHighlights(); });
          el.addEventListener('mouseleave', () => { state.hoveredAreaGroup = null; applyHighlights(); });
        }
        lPolys.appendChild(el);
      });"""
assert OLD_POLY_LOOP in tpl
tpl = tpl.replace(OLD_POLY_LOOP, NEW_POLY_LOOP)

# 7. Highlight all equal-area polygons belonging to the same `areaGroup` when hovering a polygon or legend chip!
OLD_POLY_HL = """          // Expand triangle edges when hovering a triangle
          scene.polygons.forEach(poly => {
            if (poly.id === active) {
              (poly.edges || []).forEach(e => svgSet.add(e));
            }
          });"""

NEW_POLY_HL = """          // Expand polygon edges & equal-area partner polygons!
          scene.polygons.forEach(poly => {
            if (poly.id === active) {
              (poly.edges || []).forEach(e => svgSet.add(e));
            }
          });
          if (state.hoveredAreaGroup && state.showAreaColors) {
            scene.polygons.forEach(poly => {
              if (poly.areaGroup === state.hoveredAreaGroup) {
                svgSet.add(poly.id);
                textSet.add(poly.id);
              }
            });
          }"""
assert OLD_POLY_HL in tpl
tpl = tpl.replace(OLD_POLY_HL, NEW_POLY_HL)

# Also update applyHighlights to handle hoveredAreaGroup even when active is null (e.g. hovering legend chip!)
OLD_IF_ACTIVE = "      if (active) {\n        textSet.add(active);\n        svgSet.add(active);"
NEW_IF_ACTIVE = """      if (state.hoveredAreaGroup && state.showAreaColors && scene) {
        scene.polygons.forEach(poly => {
          if (poly.areaGroup === state.hoveredAreaGroup) {
            svgSet.add(poly.id);
            textSet.add(poly.id);
          }
        });
      }
      document.querySelectorAll('.area-chip').forEach(ch => {
        ch.classList.toggle('active', ch.dataset.areaGroup === state.hoveredAreaGroup);
      });

      if (active) {
        textSet.add(active);
        svgSet.add(active);"""
assert OLD_IF_ACTIVE in tpl
tpl = tpl.replace(OLD_IF_ACTIVE, NEW_IF_ACTIVE)

# Wire the "Barvy ploch" toggle button
tpl = tpl.replace(
    "document.getElementById('btn-reset').onclick = () => { delete state.freePoints[getCurrentProp().id]; renderGeometry(); };",
    "document.getElementById('btn-reset').onclick = () => { delete state.freePoints[getCurrentProp().id]; renderGeometry(); };\n    document.getElementById('btn-areas').onclick = (e) => { state.showAreaColors = !state.showAreaColors; e.target.classList.toggle('active', state.showAreaColors); renderGeometry(); };"
)

previews_json = "{}"
if os.path.exists("data/svg_previews.json"):
    with open("data/svg_previews.json", "r", encoding="utf-8") as pf:
        previews_json = pf.read()

data_json = json.dumps(web_data, ensure_ascii=False)
html = tpl.replace("__EUCLID_DATA_JSON__", data_json).replace("__PROP_PREVIEWS_JSON__", previews_json)

out_path = "prototype/book1_showcase.html"
with open(out_path, "w", encoding="utf-8") as f:
    f.write(html)

# Report long-proof atomic decomposition coverage at build time
long_props = []
atomic_long = []
for p in web_data["propositions"]:
    psteps = [s for s in p["segments"] if s.get("part") in ("construction", "proof")]
    elen = sum(len(s.get("en", "")) for s in psteps)
    if elen > 700:
        long_props.append(p["id"])
        if len(psteps) >= 2:
            atomic_long.append(p["id"])
print(f"Generated {out_path} ({len(html)} bytes, {len(web_data['propositions'])} propositions).")
print(f"Long proofs (>700ch EN): {len(atomic_long)}/{len(long_props)} decomposed into atomic steps (remaining: {[x for x in long_props if x not in atomic_long]})")
