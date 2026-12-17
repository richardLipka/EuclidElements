/**
 * Exports compact, self-contained final-state SVG previews (the diagram at the end of each
 * proposition's proof, respecting `untilStep` and equal-area coloring) for ALL 62 propositions
 * across Book I (I.1–I.48) and Book II (II.1–II.14) -> data/svg_previews.json.
 *
 * Used by hover preview popups on proposition reference links (both in-book and cross-book!).
 */
import fs from 'fs';
import vm from 'vm';
import { buildAllFoundationPreviews } from './foundation_diagrams.mjs';

const AREA_STYLES = {
  A: 'fill="rgba(27,79,140,0.22)" stroke="rgba(27,79,140,0.65)" stroke-width="1.4"',
  B: 'fill="rgba(30,118,128,0.22)" stroke="rgba(30,118,128,0.65)" stroke-width="1.4"',
  C: 'fill="rgba(176,125,43,0.22)" stroke="rgba(154,107,30,0.65)" stroke-width="1.4"',
  D: 'fill="rgba(158,68,42,0.18)" stroke="rgba(158,68,42,0.65)" stroke-width="1.4" stroke-dasharray="5 3"',
};

const r1 = (n) => Math.round(n * 10) / 10;

function renderFinalSvg(scene, maxStep, geomApi) {
  const inFinal = (el) => el.step <= maxStep && (el.untilStep === undefined || maxStep <= el.untilStep);
  const parts = ['<svg viewBox="0 0 560 440" xmlns="http://www.w3.org/2000/svg">', '<rect width="560" height="440" fill="#FDFBF4"/>'];

  // 1. Polygons
  for (const poly of (scene.polygons || []).filter(inFinal)) {
    const pts = poly.pts.map(p => `${r1(p.x)},${r1(p.y)}`).join(' ');
    const style = (poly.areaGroup && (poly.areaStep === undefined || maxStep >= poly.areaStep))
      ? AREA_STYLES[poly.areaGroup] || 'fill="rgba(27,79,140,0.08)" stroke="none"'
      : 'fill="rgba(27,26,23,0.03)" stroke="none"';
    parts.push(`<polygon points="${pts}" ${style}/>`);
  }

  // 2. Circles
  for (const c of (scene.circles || []).filter(inFinal)) {
    parts.push(`<circle cx="${r1(c.cx)}" cy="${r1(c.cy)}" r="${r1(c.r)}" fill="none" stroke="#9B8E7A" stroke-width="1.6" stroke-dasharray="5 4"/>`);
  }

  // 3. Angles (simple crisp arc/sector)
  for (const a of (scene.angles || []).filter(inFinal)) {
    const a1 = Math.atan2(a.p1.y - a.vertex.y, a.p1.x - a.vertex.x);
    const a2 = Math.atan2(a.p2.y - a.vertex.y, a.p2.x - a.vertex.x);
    let diff = a2 - a1;
    while (diff > Math.PI) diff -= 2 * Math.PI;
    while (diff < -Math.PI) diff += 2 * Math.PI;
    const sweep = diff >= 0 ? 1 : 0;
    const r = a.r || 22;
    const x1 = r1(a.vertex.x + r * Math.cos(a1)), y1 = r1(a.vertex.y + r * Math.sin(a1));
    const x2 = r1(a.vertex.x + r * Math.cos(a2)), y2 = r1(a.vertex.y + r * Math.sin(a2));
    parts.push(`<path d="M${r1(a.vertex.x)},${r1(a.vertex.y)} L${x1},${y1} A${r},${r} 0 0,${sweep} ${x2},${y2} Z" fill="rgba(27,79,140,0.14)" stroke="#1B4F8C" stroke-width="1.4"/>`);
  }

  // 4. Segments
  for (const s of (scene.segments || []).filter(inFinal)) {
    const isC = s.cls === 'construction';
    const isH = s.cls === 'hypothetical';
    const stroke = isH ? '#1B4F8C' : (isC ? '#8E826E' : '#1B1A17');
    const sw = isC ? '1.5' : '2.4';
    const dash = isH ? ' stroke-dasharray="6 4"' : '';
    parts.push(`<line x1="${r1(s.a.x)}" y1="${r1(s.a.y)}" x2="${r1(s.b.x)}" y2="${r1(s.b.y)}" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round"${dash}/>`);
  }

  // 4b. Number-line jump arcs & dots (Books VII–IX); collect ALL text labels for unified collision-free layout
  const labelQueue = [];
  for (const arc of (scene.arcs || []).filter(inFinal)) {
    const xm = (arc.x1 + arc.x2) / 2;
    const sign = arc.dir === 'down' ? 1 : -1;
    const h = arc.h || 28;
    const cy = arc.y + sign * h * 1.45;
    const col = arc.color || '#1B4F8C';
    const dash = arc.dash ? ` stroke-dasharray="${arc.dash}"` : '';
    parts.push(`<path d="M${r1(arc.x1)},${r1(arc.y)} Q${r1(xm)},${r1(cy)} ${r1(arc.x2)},${r1(arc.y)}" fill="none" stroke="${col}" stroke-width="${arc.width || 1.8}" stroke-linecap="round"${dash}/>`);
    if (arc.label) {
      const ly = arc.y + sign * (h * 0.85 + 8);
      labelQueue.push({
        kind: 'arc', x: xm, y: ly, ax: xm, ay: arc.y, dir: arc.dir || 'up',
        text: arc.label, size: 11, anchor: 'middle', weight: 700, color: col
      });
    }
  }
  for (const dt of (scene.dots || []).filter(inFinal)) {
    parts.push(`<circle cx="${r1(dt.x)}" cy="${r1(dt.y)}" r="${r1(dt.r || 3.4)}" fill="${dt.color || '#1B4F8C'}" opacity="${dt.opacity || 0.85}"/>`);
  }
  for (const lb of (scene.labels || []).filter(inFinal)) {
    const isTick = /^\d+$/.test(String(lb.text || '').trim()) && (lb.size || 11) <= 11;
    labelQueue.push({
      kind: isTick ? 'tick' : 'label',
      x: lb.x, y: lb.y, ax: lb.x, ay: lb.y,
      text: lb.text, size: lb.size || 11, anchor: lb.anchor || 'middle',
      weight: lb.weight || 500, color: lb.color || '#5A5041'
    });
  }

  // 5. Points (dots first, labels queued into collision solver)
  for (const p of (scene.points || []).filter(inFinal)) {
    if (!p.labelOnly) {
      const fill = p.draggable ? '#1B4F8C' : '#1B1A17';
      parts.push(`<circle cx="${r1(p.x)}" cy="${r1(p.y)}" r="4.5" fill="${fill}" stroke="#FDFBF4" stroke-width="1.5"/>`);
    }
    const lbl = p.label || p.key;
    if (lbl) {
      labelQueue.push({
        kind: 'point',
        x: p.x + (p.dx || 0), y: p.y + (p.dy || 0),
        ax: p.x, ay: p.y,
        text: lbl, size: 15, anchor: 'middle', weight: 700, color: '#1B1A17'
      });
    }
  }

  // 6. Resolve text collisions & emit clean non-overlapping labels
  const resolved = (geomApi && geomApi.layoutLabels) ? geomApi.layoutLabels(labelQueue, { pad: 2.2 }) : labelQueue;
  for (const lb of resolved) {
    if (lb.hidden) continue;
    if (lb.kind === 'point' && Math.hypot(lb.x - lb.ax, lb.y - lb.ay) > 28) {
      parts.push(`<line x1="${r1(lb.ax)}" y1="${r1(lb.ay)}" x2="${r1(lb.x)}" y2="${r1(lb.y - 4)}" stroke="#B8AA93" stroke-width="0.9" stroke-dasharray="2 2"/>`);
    }
    parts.push(`<text x="${r1(lb.x)}" y="${r1(lb.y)}" text-anchor="${lb.anchor || 'middle'}" font-family="Georgia,serif" font-size="${lb.size || 14}" font-weight="${lb.weight || 500}" fill="${lb.color || '#1B1A17'}">${lb.text}</text>`);
  }

  parts.push('</svg>');
  return parts.join('');
}

function collectAllBooks(outMap) {
  const sandbox = { window: {}, console, Math, JSON, Object, Array, Set, Map, Number, String };
  sandbox.window = sandbox;
  vm.createContext(sandbox);
  vm.runInContext(fs.readFileSync('packages/euclid-geom/src/geom_engine.js', 'utf8'), sandbox);
  vm.runInContext(fs.readFileSync('web/builders_bundle.js', 'utf8'), sandbox);
  const builders = sandbox.EUCLID_BUILDERS || {};
  const dsl = sandbox.EuclidGeom;

  const bookPaths = [];
  if (fs.existsSync('data/book1_all48_aligned.json')) bookPaths.push('data/book1_all48_aligned.json');
  for (let n = 2; n <= 13; n++) {
    const bp = `data/book${n}_aligned.json`;
    if (fs.existsSync(bp)) bookPaths.push(bp);
  }

  for (const bp of bookPaths) {
    const data = JSON.parse(fs.readFileSync(bp, 'utf8'));
    for (const p of (data.propositions || [])) {
      const b = builders[p.id];
      if (!b) continue;
      const maxStep = Math.max(...p.segments.map(s => s.step || 0), 0);
      const scene = b.dsl ? dsl.buildSceneFromDSL(b.dsl, b.defaults || {}) : b.build(b.defaults);
      outMap[p.id] = {
        id: p.id,
        title_cs: p.title_cs,
        svg: renderFinalSvg(scene, maxStep, dsl),
      };
    }
  }
}

const wrapSvg = (inner) =>
  `<svg viewBox="0 0 560 440" xmlns="http://www.w3.org/2000/svg"><rect width="560" height="440" fill="#FDFBF4"/>${inner}</svg>`;

function addFoundationPreviews(outMap) {
  const foundations = {
    'I.Post.1': {
      title_cs: 'Postulát 1 · Spojení dvou bodů přímkou',
      svg: wrapSvg(
        `<line x1="120" y1="260" x2="440" y2="180" stroke="#1B4F8C" stroke-width="3.2" stroke-linecap="round"/>` +
        `<circle cx="120" cy="260" r="6" fill="#1B4F8C" stroke="#FDFBF4" stroke-width="2"/>` +
        `<circle cx="440" cy="180" r="6" fill="#1B4F8C" stroke="#FDFBF4" stroke-width="2"/>` +
        `<text x="108" y="290" font-family="Georgia,serif" font-size="22" font-weight="700" fill="#1B1A17">A</text>` +
        `<text x="444" y="168" font-family="Georgia,serif" font-size="22" font-weight="700" fill="#1B1A17">B</text>`
      ),
    },
    'I.Post.2': {
      title_cs: 'Postulát 2 · Prodloužení úsečky v přímém směru',
      svg: wrapSvg(
        `<line x1="65" y1="220" x2="495" y2="220" stroke="#8E826E" stroke-width="2.2" stroke-dasharray="8 6"/>` +
        `<line x1="175" y1="220" x2="385" y2="220" stroke="#1B1A17" stroke-width="3.6" stroke-linecap="round"/>` +
        `<polygon points="55,220 75,212 75,228" fill="#1B4F8C"/>` +
        `<polygon points="505,220 485,212 485,228" fill="#1B4F8C"/>` +
        `<circle cx="175" cy="220" r="6" fill="#1B4F8C" stroke="#FDFBF4" stroke-width="2"/>` +
        `<circle cx="385" cy="220" r="6" fill="#1B4F8C" stroke="#FDFBF4" stroke-width="2"/>` +
        `<text x="175" y="254" text-anchor="middle" font-family="Georgia,serif" font-size="22" font-weight="700" fill="#1B1A17">A</text>` +
        `<text x="385" y="254" text-anchor="middle" font-family="Georgia,serif" font-size="22" font-weight="700" fill="#1B1A17">B</text>`
      ),
    },
    'I.Post.3': {
      title_cs: 'Postulát 3 · Kružnice ze středu a poloměru',
      svg: wrapSvg(
        `<circle cx="280" cy="220" r="130" fill="rgba(27,79,140,0.06)" stroke="#1B4F8C" stroke-width="2.6" stroke-dasharray="7 4"/>` +
        `<line x1="280" y1="220" x2="410" y2="220" stroke="#1B1A17" stroke-width="2.8"/>` +
        `<circle cx="280" cy="220" r="6" fill="#1B4F8C" stroke="#FDFBF4" stroke-width="2"/>` +
        `<circle cx="410" cy="220" r="5.5" fill="#1B1A17" stroke="#FDFBF4" stroke-width="2"/>` +
        `<text x="272" y="250" font-family="Georgia,serif" font-size="22" font-weight="700" fill="#1B1A17">A</text>` +
        `<text x="424" y="226" font-family="Georgia,serif" font-size="22" font-weight="700" fill="#1B1A17">B</text>` +
        `<text x="345" y="206" text-anchor="middle" font-family="Georgia,serif" font-size="18" font-style="italic" fill="#1B4F8C">r = AB</text>`
      ),
    },
    'I.Post.4': {
      title_cs: 'Postulát 4 · Všechny pravé úhly jsou si rovny',
      svg: wrapSvg(
        `<path d="M120,300 L120,255 L165,255 L165,300 Z" fill="rgba(27,79,140,0.20)" stroke="#1B4F8C" stroke-width="2"/>` +
        `<line x1="120" y1="300" x2="120" y2="145" stroke="#1B1A17" stroke-width="3"/>` +
        `<line x1="120" y1="300" x2="255" y2="300" stroke="#1B1A17" stroke-width="3"/>` +
        `<text x="280" y="232" text-anchor="middle" font-family="Georgia,serif" font-size="34" font-weight="700" fill="#1B4F8C">=</text>` +
        `<g transform="translate(390,260) rotate(-25)">` +
        `<path d="M0,0 L0,-45 L45,-45 L45,0 Z" fill="rgba(27,79,140,0.20)" stroke="#1B4F8C" stroke-width="2"/>` +
        `<line x1="0" y1="0" x2="0" y2="-145" stroke="#1B1A17" stroke-width="3"/>` +
        `<line x1="0" y1="0" x2="135" y2="0" stroke="#1B1A17" stroke-width="3"/>` +
        `</g>` +
        `<text x="175" y="340" text-anchor="middle" font-family="Georgia,serif" font-size="18" fill="#1B4F8C">90°</text>` +
        `<text x="415" y="340" text-anchor="middle" font-family="Georgia,serif" font-size="18" fill="#1B4F8C">90°</text>`
      ),
    },
    'I.Post.5': {
      title_cs: 'Postulát 5 · Postulát o rovnoběžkách (α + β < 2R)',
      svg: wrapSvg(
        `<line x1="80" y1="130" x2="465" y2="230" stroke="#1B1A17" stroke-width="2.8"/>` +
        `<line x1="80" y1="320" x2="465" y2="230" stroke="#1B1A17" stroke-width="2.8"/>` +
        `<line x1="185" y1="75" x2="185" y2="375" stroke="#1B4F8C" stroke-width="2.6"/>` +
        `<path d="M185,157 L225,167 A42,42 0 0,1 185,199 Z" fill="rgba(176,106,18,0.25)" stroke="#B06A12" stroke-width="1.8"/>` +
        `<path d="M185,295 L185,253 A42,42 0 0,1 226,285 Z" fill="rgba(176,106,18,0.25)" stroke="#B06A12" stroke-width="1.8"/>` +
        `<circle cx="465" cy="230" r="7" fill="#B06A12" stroke="#FDFBF4" stroke-width="2"/>` +
        `<text x="242" y="196" font-family="Georgia,serif" font-size="19" font-weight="700" fill="#B06A12">α</text>` +
        `<text x="242" y="278" font-family="Georgia,serif" font-size="19" font-weight="700" fill="#B06A12">β</text>` +
        `<text x="330" y="365" text-anchor="middle" font-family="Georgia,serif" font-size="19" font-weight="700" fill="#1B4F8C">α + β &lt; 180° ⇒ průsečík</text>`
      ),
    },
    'I.C.N.1': {
      title_cs: 'Obecný pojem 1 · Tranzitivita rovnosti (A = C, B = C ⇒ A = B)',
      svg: wrapSvg(
        `<rect x="75" y="175" width="110" height="70" rx="5" fill="rgba(27,79,140,0.18)" stroke="#1B4F8C" stroke-width="2.2"/>` +
        `<rect x="225" y="175" width="110" height="70" rx="5" fill="rgba(176,125,43,0.22)" stroke="#9A6B1E" stroke-width="2.2"/>` +
        `<rect x="375" y="175" width="110" height="70" rx="5" fill="rgba(27,79,140,0.18)" stroke="#1B4F8C" stroke-width="2.2"/>` +
        `<text x="130" y="218" text-anchor="middle" font-family="Georgia,serif" font-size="24" font-weight="700" fill="#1B1A17">A</text>` +
        `<text x="280" y="218" text-anchor="middle" font-family="Georgia,serif" font-size="24" font-weight="700" fill="#1B1A17">C</text>` +
        `<text x="430" y="218" text-anchor="middle" font-family="Georgia,serif" font-size="24" font-weight="700" fill="#1B1A17">B</text>` +
        `<text x="205" y="218" text-anchor="middle" font-family="Georgia,serif" font-size="24" font-weight="700" fill="#1B4F8C">=</text>` +
        `<text x="355" y="218" text-anchor="middle" font-family="Georgia,serif" font-size="24" font-weight="700" fill="#1B4F8C">=</text>` +
        `<text x="280" y="305" text-anchor="middle" font-family="Georgia,serif" font-size="22" font-weight="700" fill="#1B4F8C">⇒  A = B</text>`
      ),
    },
    'I.C.N.2': {
      title_cs: 'Obecný pojem 2 · Přičtení rovných veličin (A + C = B + C)',
      svg: wrapSvg(
        `<rect x="70" y="185" width="110" height="65" fill="rgba(27,79,140,0.22)" stroke="#1B4F8C" stroke-width="2"/>` +
        `<rect x="180" y="185" width="60" height="65" fill="rgba(176,125,43,0.28)" stroke="#9A6B1E" stroke-width="2"/>` +
        `<text x="280" y="226" text-anchor="middle" font-family="Georgia,serif" font-size="28" font-weight="700" fill="#1B4F8C">=</text>` +
        `<rect x="320" y="185" width="110" height="65" fill="rgba(27,79,140,0.22)" stroke="#1B4F8C" stroke-width="2"/>` +
        `<rect x="430" y="185" width="60" height="65" fill="rgba(176,125,43,0.28)" stroke="#9A6B1E" stroke-width="2"/>` +
        `<text x="125" y="225" text-anchor="middle" font-family="Georgia,serif" font-size="22" font-weight="700">A</text>` +
        `<text x="210" y="225" text-anchor="middle" font-family="Georgia,serif" font-size="20" font-weight="700">+C</text>` +
        `<text x="375" y="225" text-anchor="middle" font-family="Georgia,serif" font-size="22" font-weight="700">B</text>` +
        `<text x="460" y="225" text-anchor="middle" font-family="Georgia,serif" font-size="20" font-weight="700">+C</text>`
      ),
    },
    'I.C.N.3': {
      title_cs: 'Obecný pojem 3 · Odečtení rovných veličin (A − C = B − C)',
      svg: wrapSvg(
        `<rect x="70" y="185" width="110" height="65" fill="rgba(27,79,140,0.22)" stroke="#1B4F8C" stroke-width="2"/>` +
        `<rect x="180" y="185" width="60" height="65" fill="rgba(158,68,42,0.14)" stroke="#9E442A" stroke-width="2" stroke-dasharray="5 4"/>` +
        `<text x="280" y="226" text-anchor="middle" font-family="Georgia,serif" font-size="28" font-weight="700" fill="#1B4F8C">=</text>` +
        `<rect x="320" y="185" width="110" height="65" fill="rgba(27,79,140,0.22)" stroke="#1B4F8C" stroke-width="2"/>` +
        `<rect x="430" y="185" width="60" height="65" fill="rgba(158,68,42,0.14)" stroke="#9E442A" stroke-width="2" stroke-dasharray="5 4"/>` +
        `<text x="125" y="225" text-anchor="middle" font-family="Georgia,serif" font-size="22" font-weight="700">A−C</text>` +
        `<text x="375" y="225" text-anchor="middle" font-family="Georgia,serif" font-size="22" font-weight="700">B−C</text>`
      ),
    },
    'I.C.N.7': {
      title_cs: 'Obecný pojem 7 (4) · Kryjící se útvary jsou shodné',
      svg: wrapSvg(
        `<polygon points="150,310 340,310 245,130" fill="rgba(27,79,140,0.20)" stroke="#1B4F8C" stroke-width="2.6"/>` +
        `<polygon points="168,298 358,298 263,118" fill="rgba(30,118,128,0.18)" stroke="#1E7680" stroke-width="2.4" stroke-dasharray="7 4"/>` +
        `<text x="280" y="365" text-anchor="middle" font-family="Georgia,serif" font-size="20" font-weight="700" fill="#1B4F8C">△₁ ≅ △₂</text>`
      ),
    },
    'I.C.N.8': {
      title_cs: 'Obecný pojem 8 (5) · Celek je větší než část',
      svg: wrapSvg(
        `<rect x="115" y="150" width="330" height="140" fill="rgba(27,79,140,0.12)" stroke="#1B1A17" stroke-width="2.6"/>` +
        `<rect x="115" y="150" width="140" height="140" fill="rgba(176,125,43,0.28)" stroke="#9A6B1E" stroke-width="2.4"/>` +
        `<text x="185" y="228" text-anchor="middle" font-family="Georgia,serif" font-size="20" font-weight="700" fill="#6B4910">Část</text>` +
        `<text x="345" y="228" text-anchor="middle" font-family="Georgia,serif" font-size="20" font-weight="700" fill="#1B4F8C">Celek &gt; Část</text>`
      ),
    },
    'I.Def.10': {
      title_cs: 'Definice I.10 · Pravý úhel a kolmice',
      svg: wrapSvg(
        `<line x1="90" y1="300" x2="470" y2="300" stroke="#1B1A17" stroke-width="3"/>` +
        `<line x1="280" y1="300" x2="280" y2="115" stroke="#1B4F8C" stroke-width="3"/>` +
        `<rect x="238" y="258" width="42" height="42" fill="rgba(27,79,140,0.18)" stroke="#1B4F8C" stroke-width="1.8"/>` +
        `<rect x="280" y="258" width="42" height="42" fill="rgba(30,118,128,0.18)" stroke="#1E7680" stroke-width="1.8"/>` +
        `<text x="259" y="286" text-anchor="middle" font-family="Georgia,serif" font-size="16" font-weight="700">90°</text>` +
        `<text x="301" y="286" text-anchor="middle" font-family="Georgia,serif" font-size="16" font-weight="700">90°</text>`
      ),
    },
    'I.Def.15': {
      title_cs: 'Definice I.15 · Kruh (kružnice) a střed',
      svg: wrapSvg(
        `<circle cx="280" cy="220" r="135" fill="rgba(27,79,140,0.08)" stroke="#1B1A17" stroke-width="2.6"/>` +
        `<line x1="280" y1="220" x2="415" y2="220" stroke="#1B4F8C" stroke-width="2.4"/>` +
        `<line x1="280" y1="220" x2="185" y2="124" stroke="#1B4F8C" stroke-width="2.4"/>` +
        `<line x1="280" y1="220" x2="210" y2="335" stroke="#1B4F8C" stroke-width="2.4"/>` +
        `<circle cx="280" cy="220" r="6" fill="#1B4F8C" stroke="#FDFBF4" stroke-width="2"/>` +
        `<text x="292" y="210" font-family="Georgia,serif" font-size="19" font-weight="700" fill="#1B4F8C">r₁ = r₂ = r₃</text>`
      ),
    },
    'I.Def.23': {
      title_cs: 'Definice I.23 · Rovnoběžky',
      svg: wrapSvg(
        `<line x1="80" y1="165" x2="480" y2="165" stroke="#1B4F8C" stroke-width="3"/>` +
        `<line x1="80" y1="275" x2="480" y2="275" stroke="#1B4F8C" stroke-width="3"/>` +
        `<text x="280" y="228" text-anchor="middle" font-family="Georgia,serif" font-size="24" font-weight="700" fill="#1B1A17">p ∥ q</text>`
      ),
    },
    'II.Def.1': {
      title_cs: 'Definice II.1 · Obdélník sevřený dvěma stranami',
      svg: wrapSvg(
        `<rect x="135" y="135" width="290" height="175" fill="rgba(27,79,140,0.16)" stroke="#1B4F8C" stroke-width="2.6"/>` +
        `<text x="280" y="122" text-anchor="middle" font-family="Georgia,serif" font-size="20" font-weight="700">a</text>` +
        `<text x="115" y="230" text-anchor="middle" font-family="Georgia,serif" font-size="20" font-weight="700">b</text>` +
        `<text x="280" y="230" text-anchor="middle" font-family="Georgia,serif" font-size="22" font-weight="700" fill="#1B4F8C">a · b</text>`
      ),
    },
    'II.Def.2': {
      title_cs: 'Definice II.2 · Gnómon (soudélník)',
      svg: wrapSvg(
        `<polygon points="145,95 415,95 415,345 310,345 310,195 145,195" fill="rgba(158,68,42,0.22)" stroke="#9E442A" stroke-width="2.6"/>` +
        `<rect x="145" y="195" width="165" height="150" fill="rgba(176,125,43,0.16)" stroke="#9A6B1E" stroke-width="1.8" stroke-dasharray="5 4"/>` +
        `<line x1="415" y1="95" x2="145" y2="345" stroke="#8E826E" stroke-width="1.8" stroke-dasharray="5 4"/>` +
        `<text x="362" y="155" text-anchor="middle" font-family="Georgia,serif" font-size="18" font-weight="700" fill="#9E442A">Gnómon</text>`
      ),
    },
  };
  for (const [id, obj] of Object.entries(foundations)) {
    outMap[id] = { id, ...obj };
  }
  // Merge all 53 bespoke foundation illustrations (Book I–IV Defs, Posts, CNs)
  for (const [id, obj] of Object.entries(buildAllFoundationPreviews())) {
    outMap[id] = { id, ...obj };
  }
}

const previews = {};
collectAllBooks(previews);
addFoundationPreviews(previews);

fs.writeFileSync('data/svg_previews.json', JSON.stringify(previews), 'utf8');
const sz = fs.statSync('data/svg_previews.json').size;
console.log(`Exported ${Object.keys(previews).length} final-state SVG previews (115 props + 53 foundations) -> data/svg_previews.json (${(sz / 1024).toFixed(1)} KB)`);
