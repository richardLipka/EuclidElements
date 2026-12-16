/**
 * Regression test for:
 * 1. Two-phase multilingual shape-context entity linker (CS, CS-MOD, EN, GRC)
 *    for 4-6 letter circles, pentagons, hexagons, and homonyms (III.35, IV.14, IV.15).
 * 2. Universal draggable center + radius handles on EVERY given circle (Books III & IV, incl. IV.6 & IV.1).
 */
import fs from 'fs';
import assert from 'assert';

const geom = fs.readFileSync('packages/euclid-geom/src/geom_engine.js', 'utf8');
const builders = fs.readFileSync('web/builders_bundle.js', 'utf8');
const bundle = fs.readFileSync('web/books_bundle.js', 'utf8');
const appSrc = fs.readFileSync('web/app.js', 'utf8');

const fnBody = appSrc
  .replace(/else if \(!initHash \|\| !jumpToPropById\(initHash\)\) \{[^}]*\}/, 'window.__TEST = { state, annotateText, applyGivenCircleTransform, getFreePoints };');

const fakeEl = () => ({
  style: {},
  classList: { add() {}, remove() {}, toggle() {}, contains() { return false; } },
  addEventListener() {}, setAttribute() {}, appendChild() {},
  querySelectorAll: () => [], querySelector: () => null,
  getBoundingClientRect: () => ({ left: 0, top: 0, width: 560, height: 440 }),
  innerHTML: '', textContent: '', value: '', dataset: {}, options: []
});
const win = { location: { hash: '' }, addEventListener() {}, history: { replaceState() {} }, EuclidGeom: {} };
const doc = {
  getElementById: () => fakeEl(),
  querySelectorAll: () => [],
  querySelector: () => fakeEl(),
  createElement: () => fakeEl(),
  createElementNS: () => fakeEl(),
  addEventListener() {},
  documentElement: fakeEl()
};

new Function('window', 'document', geom + '\n' + builders + '\n' + bundle + '\n' + fnBody)(win, doc);
const { state, annotateText, applyGivenCircleTransform } = win.__TEST;
const B = win.EUCLID_BUILDERS;
const books = win.EUCLID_BUNDLE.books;

const findProp = (id) => {
  for (const bk of Object.values(books)) {
    const p = bk.propositions.find(x => x.id === id);
    if (p) return p;
  }
  return null;
};

// 1. III.35: 4-letter circle ABCD in CS, CS_MOD, EN, GRC
const p35 = findProp('III.35');
state.currentScene = B['III.35'].build(B['III.35'].defaults);
assert(annotateText('v kruhu ABCD', 'cs', p35).includes('data-geom="circle:F,A|ABCD"'), 'III.35 cs kruh ABCD');
assert(annotateText('v kružnici ABCD', 'cs_mod', p35).includes('data-geom="circle:F,A|ABCD"'), 'III.35 cs_mod kružnice ABCD');
assert(annotateText('in the circle ABCD', 'en', p35).includes('data-geom="circle:F,A|ABCD"'), 'III.35 en circle ABCD');
assert(annotateText('ἐν κύκλῳ τῷ ΑΒΓΔ', 'grc', p35).includes('data-geom="circle:F,A|ABCD"'), 'III.35 grc κύκλῳ ΑΒΓΔ');

// 2. IV.14: homonymy pentagon ABCDE vs circle ABCDE in CS, EN, GRC
const p14 = findProp('IV.14');
state.currentScene = B['IV.14'].build(B['IV.14'].defaults);
assert(annotateText('pětiúhelník ABCDE', 'cs_mod', p14).includes('data-geom="tri:ABCDE"'), 'IV.14 cs_mod pentagon ABCDE');
assert(annotateText('kružnice ABCDE', 'cs_mod', p14).includes('data-geom="circle:F,A|ABCDE"'), 'IV.14 cs_mod circle ABCDE');
assert(annotateText('pentagon ABCDE', 'en', p14).includes('data-geom="tri:ABCDE"'), 'IV.14 en pentagon ABCDE');
assert(annotateText('circle ABCDE', 'en', p14).includes('data-geom="circle:F,A|ABCDE"'), 'IV.14 en circle ABCDE');
assert(annotateText('πεντάγωνον τὸ ΑΒΓΔΕ', 'grc', p14).includes('data-geom="tri:ABCDE"'), 'IV.14 grc pentagon ABCDE');
assert(annotateText('κύκλος ὁ ΑΒΓΔΕ', 'grc', p14).includes('data-geom="circle:F,A|ABCDE"'), 'IV.14 grc circle ABCDE');

// 3. IV.15: homonymy circle ABCDEF vs hexagon ABCDEF in CS, EN, GRC
const p15 = findProp('IV.15');
state.currentScene = B['IV.15'].build(B['IV.15'].defaults);
assert(annotateText('kruh ABCDEF', 'cs', p15).includes('data-geom="circle:G,A|ABCDEF"'), 'IV.15 cs kruh ABCDEF');
assert(annotateText('šestiúhelník ABCDEF', 'cs_mod', p15).includes('data-geom="tri:ABCDEF"'), 'IV.15 cs_mod hexagon ABCDEF');
assert(annotateText('circle ABCDEF', 'en', p15).includes('data-geom="circle:G,A|ABCDEF"'), 'IV.15 en circle ABCDEF');
assert(annotateText('hexagon ABCDEF', 'en', p15).includes('data-geom="tri:ABCDEF"'), 'IV.15 en hexagon ABCDEF');
assert(annotateText('κύκλον τὸν ΑΒΓΔΕΖ', 'grc', p15).includes('data-geom="circle:G,A|ABCDEF"'), 'IV.15 grc circle ABCDEF');
assert(annotateText('ἑξάγωνον τὸ ΑΒΓΔΕΖ', 'grc', p15).includes('data-geom="tri:ABCDEF"'), 'IV.15 grc hexagon ABCDEF');

// 4. Draggable center + radius on EVERY given circle (Books III & IV, incl. IV.6 & IV.1)
let givenCircleCount = 0;
for (const bkNum of ['3', '4']) {
  for (const p of books[bkNum].propositions) {
    const spec = B[p.id];
    const sc = spec.build(spec.defaults || {});
    const hasGiven = (sc.circles || []).some(c => (c.step || 1) <= 1 && c.cls !== 'construction' && c.r > 5);
    if (!hasGiven) continue;
    givenCircleCount++;
    applyGivenCircleTransform(p.id, sc);
    const hasCenterDrag = (sc.points || []).some(pt => pt.draggable && (pt.dragMode === 'circle-center' || pt.key === 'O'));
    const hasRadiusDrag = (sc.points || []).some(pt => pt.draggable && (pt.dragMode === 'circle-radius' || pt.key === 'R'));
    assert(hasCenterDrag, `${p.id} missing draggable center`);
    assert(hasRadiusDrag, `${p.id} missing draggable radius`);
  }
}

console.log(`ALL ENTITY-LINKING & GIVEN-CIRCLE TESTS PASSED! (${givenCircleCount} given-circle propositions verified, incl. III.35, IV.1, IV.6, IV.14, IV.15)`);
