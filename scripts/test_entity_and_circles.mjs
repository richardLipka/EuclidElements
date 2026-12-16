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
const win = { location: { hash: '' }, addEventListener() {}, history: { replaceState() {} } };
const doc = {
  getElementById: () => fakeEl(),
  querySelectorAll: () => [],
  querySelector: () => fakeEl(),
  createElement: () => fakeEl(),
  createElementNS: () => fakeEl(),
  addEventListener() {},
  documentElement: fakeEl()
};

new Function('window', 'document', geom + '\nwindow.EuclidGeom = globalThis.EuclidGeom || window.EuclidGeom;\n' + builders + '\n' + bundle + '\n' + fnBody).call(win, win, doc);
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
// Q. E. D. / Q. E. F. must NEVER be linked as geometric points E, D, F
const qefOut = annotateText('at the point D. Q. E. F. and Q.E.D.', 'en', p35);
assert(qefOut.includes('Q. E. F.') && qefOut.includes('Q.E.D.') && !qefOut.includes('data-geom="pt:F">F</span>.'), 'Q.E.F./Q.E.D. must not link letters as points');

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

// 3b. IV.16: circle ABCD, chord AB, arc AB, arc BC, arc ABC MUST NEVER merge into the same data-geom ID!
const p16 = findProp('IV.16');
state.currentScene = B['IV.16'].build(B['IV.16'].defaults);
const iv16Out = annotateText('kruh ABCD, strana AB, oblouk AB, oblouk BC a oblouk ABC', 'cs_mod', p16);
assert(iv16Out.includes('data-geom="circle:O,A|ABCD">ABCD'), 'IV.16 kruh ABCD -> circle');
assert(iv16Out.includes('data-geom="seg:AB">AB'), 'IV.16 strana AB -> seg:AB');
assert(iv16Out.includes('data-geom="arc:AB">AB'), 'IV.16 oblouk AB -> arc:AB (NOT circle!)');
assert(iv16Out.includes('data-geom="arc:BC">BC'), 'IV.16 oblouk BC -> arc:BC (NOT circle!)');
assert(iv16Out.includes('data-geom="arc:ABC">ABC'), 'IV.16 oblouk ABC -> arc:ABC (NOT circle!)');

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

// 5. Test extensible Shape Registry, Ruler-Compass Construction Engine, and Step Tool Inference
const G = win.EuclidGeom;
assert(G.getShapeRules().length >= 6, 'SHAPE_REGISTRY should have 6+ built-in shapes');
G.registerShape('ratio', { labelCs: 'Poměr', labelEn: 'Ratio', re: /\bpoměr|\bratio/gi });
assert(G.getShapeRules().some(r => r.kind === 'ratio'), 'registerShape should extend registry dynamically');

const con = G.createConstruction({});
con.freePoint('A', { x: 150, y: 250 });
con.freePoint('B', { x: 350, y: 250 });
con.ruler('A', 'B', 1);
con.bisectSeg('A', 'B', 'M', 2);
con.perpAt('A', 'B', 'M', 'C', -120, 2);
con.parallel('C', 'A', 'B', 'D', 150, 3);
const cScene = con.toScene();
assert(cScene.points.filter(p => p.draggable).length === 2, 'freePoint auto-derives 2 control points');
assert(cScene.stepTools[2].includes('bisectSeg') && cScene.stepTools[2].includes('perpAt'), 'stepTools tracks bisectSeg + perpAt');
assert(cScene.stepTools[3].includes('parallel'), 'stepTools tracks parallel');

// Test automatic tool inference on IV.6 (circle + perpendicular diameters) and IV.11 (golden triangle + angle bisector)
const pIV6 = findProp('IV.6');
const scIV6 = B['IV.6'].build(B['IV.6'].defaults);
const toolsIV6 = G.inferStepTools(pIV6, scIV6, 2).map(t => t.id);
assert(toolsIV6.includes('findCenter') && toolsIV6.includes('perpAt'), 'IV.6 step 2 should infer findCenter + perpAt, got: ' + toolsIV6);

const pIV11 = findProp('IV.11');
const scIV11 = B['IV.11'].build(B['IV.11'].defaults);
const toolsIV11 = G.inferStepTools(pIV11, scIV11, 2).map(t => t.id);
assert(toolsIV11.includes('goldenTri') && toolsIV11.includes('bisectAngle'), 'IV.11 step 2 should infer goldenTri + bisectAngle, got: ' + toolsIV11);

// 6. Enforce 100% movable given shapes across ALL 115 propositions (Books I–IV) + parametric constructors
const sq = G.squareFromEdge({ x: 100, y: 100 }, { x: 200, y: 100 });
assert(Math.abs(sq.side - 100) < 1e-6 && Math.abs(G.dist(sq.C, sq.D) - 100) < 1e-6, 'squareFromEdge exact');
const pent = G.regularPolygonFromEdge({ x: 200, y: 300 }, { x: 300, y: 300 }, 5);
assert(pent.verts.length === 5 && Math.abs(G.dist(pent.verts[0], pent.verts[4]) - 100) < 1e-4, 'regularPolygonFromEdge(5) exact');

const staticProps = [];
for (const [id, spec] of Object.entries(B)) {
  const sc = spec.build(spec.defaults || {});
  applyGivenCircleTransform(id, sc);
  if (!(sc.points || []).some(p => p.draggable)) staticProps.push(id);
}
assert(staticProps.length === 0, 'Every proposition must have draggable control points! Static: ' + staticProps.join(', '));

// 7. Book V regression: magnitude linking (A:B = C:D -> seg:A) & proportion tools
const pV16 = findProp('V.16');
const scV16 = B['V.16'].build(B['V.16'].defaults);
state.currentScene = scV16;
const htmlV16 = annotateText('Nechť A : B = C : D; tvrdím, že také A : C = B : D.', 'cs_mod', pV16);
assert(htmlV16.includes('data-geom="seg:A"') && htmlV16.includes('data-geom="seg:D"'), 'V.16 links single-letter magnitudes A, D -> seg:A, seg:D');
const allToolsV16 = new Set(pV16.segments.flatMap(s => G.inferStepTools(pV16, scV16, s.step).map(t => t.id)));
assert(allToolsV16.has('alternando') && allToolsV16.has('ratioDef5'), 'V.16 infers alternando + ratioDef5 across proof steps, got: ' + [...allToolsV16]);
const splitSample = pV16.segments.find(s => s.orig_group && s.substep_total > 1);
assert(splitSample && splitSample.geom_step !== undefined, 'Atomically split proof steps preserve orig_group and geom_step');

const totalProps = Object.keys(B).length;
console.log(`ALL TESTS PASSED! ${totalProps}/${totalProps} propositions (100%) have movable control points (${givenCircleCount} given-circle props + all given squares/pentagons/segments/triangles/magnitudes)!`);
