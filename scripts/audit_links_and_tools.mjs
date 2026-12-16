/**
 * Full diagnostic audit across all 115 propositions (Books I–IV):
 * 1. Measures entity-link coverage in cs_mod, en, cs, grc (finds every unlinked token whose letters exist in the scene).
 * 2. Measures focus highlight coverage on construction/proof steps.
 * 3. Measures Euclidean tool coverage per step via EuclidGeom.inferStepTools.
 */
import fs from 'fs';

const geom = fs.readFileSync('packages/euclid-geom/src/geom_engine.js', 'utf8');
const builders = fs.readFileSync('web/builders_bundle.js', 'utf8');
const bundle = fs.readFileSync('web/books_bundle.js', 'utf8');
const appSrc = fs.readFileSync('web/app.js', 'utf8');
const fnBody = appSrc.replace(
  /else if \(!initHash \|\| !jumpToPropById\(initHash\)\) \{[^}]*\}/,
  'window.__TEST = { state, annotateText, applyGivenCircleTransform };'
);
const fakeEl = () => ({
  style: {}, classList: { add() {}, remove() {}, toggle() {}, contains() { return false; } },
  addEventListener() {}, setAttribute() {}, appendChild() {}, querySelectorAll: () => [],
  querySelector: () => null, getBoundingClientRect: () => ({ left: 0, top: 0, width: 560, height: 440 }),
  innerHTML: '', textContent: '', value: '', dataset: {}, options: []
});
const win = { location: { hash: '' }, addEventListener() {}, history: { replaceState() {} } };
const doc = {
  getElementById: () => fakeEl(), querySelectorAll: () => [], querySelector: () => fakeEl(),
  createElement: () => fakeEl(), createElementNS: () => fakeEl(), addEventListener() {}, documentElement: fakeEl()
};
new Function('window', 'document', geom + '\nwindow.EuclidGeom = globalThis.EuclidGeom || window.EuclidGeom;\n' + builders + '\n' + bundle + '\n' + fnBody).call(win, win, doc);

const { state, annotateText } = win.__TEST;
const B = win.EUCLID_BUILDERS;
const G = win.EuclidGeom;
const ROMAN = /^(?:I|II|III|IV|V|VI|VII|VIII|IX|X|XI|XII|XIII|XIV|XV|XVI|XVII|XVIII|XIX|XX|XXI|XXII|XXIII|XXIV|XXV|XXVI|XXVII|XXVIII|XXIX|XXX|XXXI|XXXII|XXXIII|XXXIV|XXXV|XXXVI|XXXVII)$/;

let grandLinked = 0, grandTotal = 0, grandTools = 0, grandSteps = 0, grandEmptyFocus = 0;

for (const bkNum of Object.keys(win.EUCLID_BUNDLE.books).sort((a, b) => Number(a) - Number(b))) {
  const bk = win.EUCLID_BUNDLE.books[bkNum];
  let totalToks = 0, linkedToks = 0, unlinkedExamples = new Map();
  let stepsWithTools = 0, constrProofSteps = 0, emptyFocusSteps = 0;
  for (const p of bk.propositions) {
    const sc = B[p.id].build(B[p.id].defaults || {});
    state.currentScene = sc;
    const ptSet = new Set((sc.points || []).map(x => x.label || x.key).filter(x => x && x.length === 1));
    for (const s of p.segments) {
      if (s.part === 'construction' || s.part === 'proof') {
        constrProofSteps++;
        const tools = G.inferStepTools(p, sc, s.step);
        if (tools.length > 0) stepsWithTools++;
        if (!s.focus || s.focus.length === 0) emptyFocusSteps++;
      }
      for (const lang of ['cs_mod', 'en']) {
        const raw = s[lang] || '';
        const ann = annotateText(raw, lang, p);
        const stripped = ann
          .replace(/<span class="geom-token"[^>]*>.*?<\/span>/g, ' ')
          .replace(/<a [^>]*>.*?<\/a>/g, ' ');
        const linked = (ann.match(/class="geom-token"/g) || []).length;
        linkedToks += linked;
        let missed = 0;
        for (const m of stripped.matchAll(/([∠△]?)\b([A-U]{2,6})\b/g)) {
          const sym = m[1], tok = m[2];
          if (ROMAN.test(tok)) continue;
          if ([...tok].every(ch => ptSet.has(ch))) {
            missed++;
            const key = `${p.id}:${sym}${tok}`;
            unlinkedExamples.set(key, (unlinkedExamples.get(key) || 0) + 1);
          }
        }
        totalToks += linked + missed;
      }
    }
  }
  grandLinked += linkedToks; grandTotal += totalToks;
  grandTools += stepsWithTools; grandSteps += constrProofSteps; grandEmptyFocus += emptyFocusSteps;
  const pct = totalToks ? (100 * linkedToks / totalToks).toFixed(1) : '100.0';
  const topUn = [...unlinkedExamples.entries()].sort((a, b) => b[1] - a[1]).slice(0, 12).map(([k, v]) => `${k}(${v})`).join(', ');
  console.log(`Book ${bkNum}: linked=${linkedToks}/${totalToks} (${pct}%) | stepsWithTools=${stepsWithTools}/${constrProofSteps} | emptyFocusSteps=${emptyFocusSteps}`);
  console.log(`  Top unlinked: ${topUn}`);
}
console.log(`\nTOTAL (Books I-IV): linked=${grandLinked}/${grandTotal} (${(100 * grandLinked / grandTotal).toFixed(1)}%) | stepsWithTools=${grandTools}/${grandSteps} (${(100 * grandTools / grandSteps).toFixed(1)}%) | emptyFocusSteps=${grandEmptyFocus}`);
