"""
Builds prototype/book2_showcase.html — Complete interactive Book II (Propositions II.1–II.14 + Defs 1–2)
parchment showcase featuring:
  - All 14 propositions + 2 Book II definitions in 5 language layers (GRC, GRC-LAT, EN, CS-1907, Gold CS-MOD),
  - 15 curated footnotes (algebraic identities + Servít's 'soudélník' = gnomon),
  - ALL 14/14 interactive draggable SVG geometric-algebra constructions & visual proofs,
  - Equal-area proof coloring (areaGroup A/B/C/D + interactive legend pills),
  - Extended A–U & Greek Α–Υ bidirectional Text <-> Geometry highlighting (including 2-letter squares/rectangles,
    4-letter polygons, and L-shaped gnomons NOP, KLM, STU).
"""
import json
import os
import re

os.makedirs("prototype", exist_ok=True)

with open("data/book2_aligned.json", "r", encoding="utf-8") as f:
    dataset = json.load(f)

web_data = {
    "meta": dataset["meta"],
    "definitions": dataset.get("definitions", []),
    "propositions": [],
}
for p in dataset["propositions"]:
    wp = {k: v for k, v in p.items() if k != "raw_servit_refined"}
    web_data["propositions"].append(wp)

with open("scripts/build_prototype.py", "r", encoding="utf-8") as f:
    proto_src = f.read()
with open("scripts/geom_builders_book2.js", "r", encoding="utf-8") as f:
    b_book2 = f.read()

m = re.search(r'HTML_TEMPLATE = r"""([\s\S]+?)"""\n\nhtml =', proto_src)
assert m, "Could not locate HTML_TEMPLATE in scripts/build_prototype.py"
tpl = m.group(1)

# 1. Titles & Book I <-> Book II navigation link
tpl = tpl.replace(
    "<title>Eukleidovy Základy — Kniha I (I–X) | GRC · LAT · EN · CS · CS-MOD</title>",
    "<title>Eukleidovy Základy — Kniha II (I–XIV) | Geometrická algebra</title>",
)
tpl = tpl.replace(
    '<span class="greek-sub">Στοιχεῖα αʹ (I–X)</span>',
    '<span class="greek-sub">Στοιχεῖα βʹ (II.1–II.14) · Geometrická algebra</span><a class="book-link" href="book1_showcase.html">← Kniha I (I–XLVIII)</a>',
)

# 2. Extra CSS (equal-area coloring, section tabs, live metrics, Book II definitions box)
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
    .g-poly.area-D { fill: rgba(158, 68, 42, 0.16); stroke: rgba(158, 68, 42, 0.55); stroke-width: 1.2; stroke-dasharray: 4 3; }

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
    .area-swatch { width: 12px; height: 12px; border-radius: 2px; flex-shrink: 0; }
    .swatch-A { background: rgba(27, 79, 140, 0.32); border: 1.5px solid #1B4F8C; }
    .swatch-B { background: rgba(30, 118, 128, 0.32); border: 1.5px solid #1E7680; }
    .swatch-C { background: rgba(176, 125, 43, 0.32); border: 1.5px solid #9A6B1E; }
    .swatch-D { background: rgba(158, 68, 42, 0.28); border: 1.5px dashed #9E442A; }

    details.defs-box {
      margin-bottom: 14px;
      border: 1px solid var(--parchment-border);
      border-left: 3px solid var(--blue);
      border-radius: 5px;
      background: var(--parchment-card);
      padding: 8px 13px;
    }
    details.defs-box summary {
      font-family: var(--font-ui);
      font-size: 0.78rem;
      font-weight: 600;
      color: var(--blue);
      cursor: pointer;
      user-select: none;
    }
    .def-item { margin-top: 8px; padding-top: 6px; border-top: 1px dashed var(--parchment-border); }
"""
tpl = tpl.replace("    nav.prop-nav {", EXTRA_CSS + "\n    nav.prop-nav {")
tpl = tpl.replace(
    '    <nav class="prop-nav" id="prop-nav"></nav>',
    '    <div class="section-tabs" id="section-tabs"></div>\n    <nav class="prop-nav" id="prop-nav"></nav>',
)
tpl = tpl.replace(
    '        <div class="inspector-bar" id="inspector-bar">',
    '        <div class="area-legend" id="area-legend"></div>\n        <div class="live-metrics" id="live-metrics"></div>\n        <div class="inspector-bar" id="inspector-bar">',
)
tpl = tpl.replace(
    '<button class="btn" id="btn-reset">Reset bodů</button>',
    '<button class="btn active" id="btn-areas" title="Obarvit plochy se stejným obsahem">Barvy ploch</button>\n            <button class="btn" id="btn-reset">Reset bodů</button>',
)
tpl = tpl.replace('<button id="toggle-cs_mod" class="active">CS-MOD</button>', '<button id="toggle-cs_mod" class="active">CS-MOD (Gold)</button>')

# 3. Extend GRC_TO_LAT_DEFAULT and annotateText() regexes to A-U (for II.5-II.8: N,O,P,Q,R,S,T,U + gnomons!)
OLD_GRC_MAP = """    const GRC_TO_LAT_DEFAULT = {
      'Α': 'A', 'Β': 'B', 'Γ': 'C', 'Δ': 'D', 'Ε': 'E',
      'Ζ': 'F', 'Η': 'G', 'Θ': 'H', 'Κ': 'K', 'Λ': 'L', 'Μ': 'M'
    };"""
NEW_GRC_MAP = """    const GRC_TO_LAT_DEFAULT = {
      'Α': 'A', 'Β': 'B', 'Γ': 'C', 'Δ': 'D', 'Ε': 'E',
      'Ζ': 'F', 'Η': 'G', 'Θ': 'H', 'Κ': 'K', 'Λ': 'L', 'Μ': 'M',
      'Ν': 'N', 'Ξ': 'O', 'Ο': 'P', 'Π': 'Q', 'Ρ': 'R', 'Σ': 'S', 'Τ': 'T', 'Υ': 'U'
    };"""
assert OLD_GRC_MAP in tpl
tpl = tpl.replace(OLD_GRC_MAP, NEW_GRC_MAP)

# Add gnomon / soudélník keywords to detectContext & extend letter regexes to A-U
tpl = tpl.replace(
    "obdélník[^\\s,.;:]*|parallelograms?",
    "obdélník[^\\s,.;:]*|pravoúhelník[^\\s,.;:]*|gnóm[^\\s,.;:]*|gnomons?|soudélník[^\\s,.;:]*|γνώμ[^\\s,.;:]*|γνωμ[^\\s,.;:]*|gnōm[^\\s,.;:]*|parallelograms?",
)
tpl = tpl.replace("[ΑΒΓΔΕΖΗΘΚΛΜ]{1,4}", "[ΑΒΓΔΕΖΗΘΚΛΜΝΞΟΠΡΣΤΥ]{1,4}")
tpl = tpl.replace("(?:TH|[ABGDEZĒKLM]){1,4}", "(?:TH|[ABGDEZĒKLMNXOPRSTU]){1,4}")
tpl = tpl.replace("(\\b[A-M]{1,4}\\b)", "(\\b[A-U]{1,4}\\b)")
tpl = tpl.replace("([a-mα-ω]{1,4}|th[a-m]?)", "([a-uα-ω]{1,4}|th[a-u]?)")

# Also update describeGeomId to label gnomons (NOP, KLM, STU) nicely!
tpl = tpl.replace(
    "else if (kind === 'tri') label = raw.length === 3 ? 'Trojúhelník' : 'Čtverec / čtyřúhelník (plocha)';",
    "else if (kind === 'tri') label = ['NOP','KLM','STU'].includes(raw) ? 'Gnómon / soudélník (plocha)' : (raw.length === 3 ? 'Trojúhelník' : 'Čtverec / obdélník (plocha)');",
)

# 4. Replace GEOM_BUILDERS with Book II builders
m_gb = re.search(r"    const GEOM_BUILDERS = \{[\s\S]*?\n    \};", tpl)
assert m_gb, "Could not locate GEOM_BUILDERS in template"
tpl = tpl[:m_gb.start()] + "    const GEOM_BUILDERS = {\n" + b_book2.strip() + "\n    };" + tpl[m_gb.end():]

# 5. State + Book II section tabs + renderNav
OLD_STATE = "      currentScene: null\n    };"
NEW_STATE = """      currentScene: null,
      hoveredAreaGroup: null,
      showAreaColors: true,
      activeSection: 'all'
    };

    const SECTIONS = [
      { id: 'all', label: 'Všechny (II.1–14)', min: 1, max: 14 },
      { id: 'alg', label: 'Geometrická algebra (II.1–8)', min: 1, max: 8 },
      { id: 'pyth', label: 'Pythagorovské identity (II.9–10)', min: 9, max: 10 },
      { id: 'gold', label: 'Zlatý řez & Kosinové věty (II.11–13)', min: 11, max: 13 },
      { id: 'quad', label: 'Kvadratura (II.14)', min: 14, max: 14 }
    ];"""
assert OLD_STATE in tpl
tpl = tpl.replace(OLD_STATE, NEW_STATE)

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

NEW_RENDER_NAV = """    function renderNav() {
      const tabs = document.getElementById('section-tabs');
      tabs.innerHTML = '';
      const activeSec = SECTIONS.find(s => s.id === state.activeSection) || SECTIONS[0];
      SECTIONS.forEach(sec => {
        const tb = document.createElement('button');
        tb.textContent = sec.label;
        if (sec.id === state.activeSection) tb.classList.add('active');
        tb.onclick = () => {
          state.activeSection = sec.id;
          const firstIdx = EUCLID_DATA.propositions.findIndex(p => p.number >= sec.min && p.number <= sec.max);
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

# 6. Inject collapsible Book II Definitions (Def. 1 & Def. 2) at top of renderText()
OLD_PROP_HEADER = """      let html = `
        <div class="prop-header">"""
NEW_PROP_HEADER = """      let defsHtml = '';
      if (EUCLID_DATA.definitions && EUCLID_DATA.definitions.length) {
        defsHtml = `<details class="defs-box"><summary>Definice Knihy II (${EUCLID_DATA.definitions.length}: obdélník &amp; gnómon / soudélník)</summary>`;
        EUCLID_DATA.definitions.forEach(def => {
          defsHtml += `<div class="def-item"><div class="segment-meta"><span>Definice II.${def.number}</span></div>`;
          if (state.langs.grc && def.grc) defsHtml += `<div class="lang-line"><span class="lang-tag">GRC</span><div class="lang-grc">${def.grc}</div></div>`;
          if (state.langs.grc_lat && def.grc_lat) defsHtml += `<div class="lang-line"><span class="lang-tag">GRC-LAT</span><div class="lang-grc-lat">${def.grc_lat}</div></div>`;
          if (state.langs.en && def.en) defsHtml += `<div class="lang-line"><span class="lang-tag">EN</span><div class="lang-en">${def.en}</div></div>`;
          if (state.langs.cs && def.cs) defsHtml += `<div class="lang-line"><span class="lang-tag">CS-1907</span><div class="lang-cs">${def.cs}</div></div>`;
          if (state.langs.cs_mod && def.cs_mod) defsHtml += `<div class="lang-line"><span class="lang-tag">CS-MOD</span><div class="lang-cs-mod">${def.cs_mod}</div></div>`;
          defsHtml += `</div>`;
        });
        defsHtml += `</details>`;
      }
      let html = defsHtml + `
        <div class="prop-header">"""
assert OLD_PROP_HEADER in tpl
tpl = tpl.replace(OLD_PROP_HEADER, NEW_PROP_HEADER)

# 7. Equal-area polygon coloring, legend pills, live metrics, and area-group hover highlighting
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

tpl = tpl.replace(
    "document.getElementById('btn-reset').onclick = () => { delete state.freePoints[getCurrentProp().id]; renderGeometry(); };",
    "document.getElementById('btn-reset').onclick = () => { delete state.freePoints[getCurrentProp().id]; renderGeometry(); };\n    document.getElementById('btn-areas').onclick = (e) => { state.showAreaColors = !state.showAreaColors; e.target.classList.toggle('active', state.showAreaColors); renderGeometry(); };",
)

# Also handle point.label override (used in II.1 where draggable point G uses key 'A2' with label 'G')
tpl = tpl.replace(
    "lbl.textContent = pt.key;",
    "lbl.textContent = pt.label || pt.key;",
)

previews_json = "{}"
if os.path.exists("data/svg_previews.json"):
    with open("data/svg_previews.json", "r", encoding="utf-8") as pf:
        previews_json = pf.read()

data_json = json.dumps(web_data, ensure_ascii=False)
html = tpl.replace("__EUCLID_DATA_JSON__", data_json).replace("__PROP_PREVIEWS_JSON__", previews_json)

out_path = "prototype/book2_showcase.html"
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
print(f"Generated {out_path} ({len(html)} bytes, {len(web_data['propositions'])} propositions, {len(web_data['definitions'])} definitions).")
print(f"Long proofs (>700ch EN): {len(atomic_long)}/{len(long_props)} decomposed into atomic steps (remaining: {[x for x in long_props if x not in atomic_long]})")
