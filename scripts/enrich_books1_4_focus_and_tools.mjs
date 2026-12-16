/**
 * Reconstructs missing step focus highlights and explicit Euclidean tool chains (`seg.tools`)
 * across all 115 propositions of Books I–IV (no OCR needed):
 *   - Fills all 49 empty `focus` arrays on Book I construction/proof steps using exact builder IDs.
 *   - Attaches explicit `tools` arrays (ruler, compass, composite tools I.1..IV.11, deductive tools)
 *     to every construction and proof step across Books I–IV.
 */
import fs from 'fs';

const geom = fs.readFileSync('packages/euclid-geom/src/geom_engine.js', 'utf8');
const builders = fs.readFileSync('web/builders_bundle.js', 'utf8');
const win = {};
const doc = { createElementNS: () => ({ setAttribute() {}, appendChild() {}, classList: { add() {} }, addEventListener() {}, style: {}, textContent: '' }) };
new Function('window', 'document', geom + '\nwindow.EuclidGeom = globalThis.EuclidGeom || window.EuclidGeom;\n' + builders).call(win, win, doc);

const B = win.EUCLID_BUILDERS;
const G = win.EuclidGeom;

const BOOK_FILES = [
  'data/book1_all48_aligned.json',
  'data/book2_aligned.json',
  'data/book3_aligned.json',
  'data/book4_aligned.json',
];

let totalFocusAdded = 0;
let totalToolsEnriched = 0;

for (const file of BOOK_FILES) {
  const data = JSON.parse(fs.readFileSync(file, 'utf8'));
  let fAdded = 0, tAdded = 0;

  for (const prop of data.propositions) {
    const spec = B[prop.id];
    if (!spec) continue;
    const sc = spec.build(spec.defaults || {});

    // Collect all SVG elements grouped by step
    const allEls = [
      ...(sc.polygons || []),
      ...(sc.circles || []),
      ...(sc.angles || []),
      ...(sc.segments || []),
      ...(sc.points || []),
    ].filter(el => el && el.id && !el.id.includes(':_'));

    for (const seg of prop.segments) {
      if (seg.part !== 'construction' && seg.part !== 'proof') continue;

      // 1. Fill missing focus highlights from exact SVG builder elements at this step (or matching text)
      if (!seg.focus || seg.focus.length === 0) {
        const atStep = allEls.filter(el => el.step === seg.step).map(el => el.id);
        let picked = [...new Set(atStep)].slice(0, 8);
        if (picked.length === 0) {
          // Fallback: match elements visible up to this step whose label appears in cs_mod / en
          const txt = `${seg.cs_mod || ''} ${seg.en || ''}`;
          const vis = allEls.filter(el => (el.step || 1) <= seg.step);
          picked = vis.filter(el => {
            const raw = el.id.split(':').pop().split('|').pop();
            return raw.length >= 2 && new RegExp(`\\b${raw}\\b`).test(txt);
          }).map(el => el.id).slice(0, 6);
          if (picked.length === 0) {
            picked = vis.filter(el => !el.id.startsWith('pt:')).slice(-4).map(el => el.id);
          }
        }
        if (picked.length > 0) {
          seg.focus = [...new Set(picked)];
          fAdded++;
        }
      }

      // 2. Reconstruct explicit Euclidean tool chain for every construction/proof step
      const inferred = G.inferStepTools(prop, sc, seg.step).map(t => t.id);
      const txt = `${seg.op_label || ''} ${seg.claim || ''} ${seg.cs_mod || ''} ${seg.en || ''}`.toLowerCase();
      // Additional geometric-algebra / congruence / proof cues for Book I–IV reasoning steps
      if (inferred.length === 0) {
        if (/\b(?:shodn|congruen|stejné strany|equal sides|i\.4|i\.8|i\.26)\b/.test(txt)) inferred.push('congrSAS');
        else if (/\b(?:rovnoběž|parallel|střídav|souhlasn|alternate|corresponding)\b/.test(txt)) inferred.push('parallelAngles');
        else if (/\b(?:pythagor|čtverec nad přepon|square on)\b/.test(txt)) inferred.push('pythagoras');
        else if (/\b(?:doplňk|complement|gnómon|soudélník|gnomon)\b/.test(txt)) inferred.push('complements');
        else if (/\b(?:součet úhl|dvěma prav|two right angles|180°|2r)\b/.test(txt)) inferred.push('angleSum');
        else if (/\b(?:kružnic|kruh|poloměr|circle|radius|radii)\b/.test(txt)) inferred.push('compass');
        else inferred.push('ruler');
      }
      seg.tools = [...new Set(inferred)];
      tAdded++;
    }
  }

  fs.writeFileSync(file, JSON.stringify(data, null, 2), 'utf8');
  totalFocusAdded += fAdded;
  totalToolsEnriched += tAdded;
  console.log(`${file}: filled ${fAdded} missing focus arrays, reconstructed tools on ${tAdded} steps.`);
}

console.log(`\nDONE: filled ${totalFocusAdded} missing focus steps, reconstructed Euclidean tools on ${totalToolsEnriched} steps across Books I–IV.`);
