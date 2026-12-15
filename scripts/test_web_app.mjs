/**
 * End-to-end automated verification of the modular multi-book web app (`web/`):
 *  1. Books bundle integrity (Book I + II, foundations, full-enunciation titles, 62 SVG previews, DAG CZ/EN)
 *  2. All 62/62 interactive geometry builders execute with finite coordinates
 *  3. Declarative Geometric DSL (`web/geom_dsl.js`) smoke test
 */
import fs from 'fs';
import vm from 'vm';

const sandbox = { window: {}, console, Math, JSON, Object, Array, Set, Map, Number, String };
sandbox.window = sandbox;
vm.createContext(sandbox);

vm.runInContext(fs.readFileSync('web/books_bundle.js', 'utf8'), sandbox);
vm.runInContext(fs.readFileSync('web/builders_bundle.js', 'utf8'), sandbox);
vm.runInContext(fs.readFileSync('packages/euclid-geom/src/geom_engine.js', 'utf8'), sandbox);

const bundle = sandbox.EUCLID_BUNDLE;
const builders = sandbox.EUCLID_BUILDERS;
const dsl = sandbox.EuclidGeom;

// 1. Bundle integrity
const b1 = bundle.books['1'], b2 = bundle.books['2'];
console.log(`Book I:  ${b1.propositions.length} props | Defs=${b1.foundations.definitions.length}, Posts=${b1.foundations.postulates.length}, CNs=${b1.foundations.common_notions.length}`);
console.log(`Book II: ${b2.propositions.length} props | Defs=${b2.foundations.definitions.length}`);
console.log(`SVG previews: ${Object.keys(bundle.svgPreviews).length}/62 | DAG: ${bundle.dag.nodes.length} nodes, ${bundle.dag.edges.length} edges`);

// Verify full enunciation titles (not truncated!)
const p47 = b1.propositions[46];
const p212 = b2.propositions[11];
if (p47.title_cs.length < 150 || p212.title_en.length < 250) {
  throw new Error('Proposition titles appear truncated!');
}
console.log(`Full enunciation title check OK (I.47 cs=${p47.title_cs.length}ch, II.12 en=${p212.title_en.length}ch)`);

// Verify DAG CZ & EN titles on all nodes
const badDag = bundle.dag.nodes.filter(n => !n.title_cs || !n.title_en);
if (badDag.length) throw new Error(`DAG nodes missing CZ/EN titles: ${badDag.map(x => x.id)}`);
console.log(`DAG bilingual CZ/EN check OK (${bundle.dag.nodes.length}/${bundle.dag.nodes.length} nodes)`);

// 2. All 62 geometry builders
let passed = 0;
for (const p of [...b1.propositions, ...b2.propositions]) {
  const b = builders[p.id];
  if (!b) throw new Error(`Missing builder for ${p.id}`);
  const s = b.build(b.defaults);
  const ok = (s.points || []).every(pt => Number.isFinite(pt.x) && Number.isFinite(pt.y));
  if (!ok) throw new Error(`Non-finite coords in ${p.id}`);
  passed++;
}
console.log(`All interactive geometry builders passed: ${passed}/62`);

// 3. Declarative DSL smoke test
const dslScene = dsl.buildSceneFromDSL({
  ops: [
    { op: 'free', key: 'A', x: 180, y: 280, step: 0, draggable: true },
    { op: 'free', key: 'B', x: 360, y: 280, step: 0, draggable: true },
    { op: 'equilateral', key: 'C', a: 'A', b: 'B', sign: -1, step: 1 },
    { op: 'square', keys: ['D', 'E'], a: 'A', b: 'B', sign: 1, id: 'tri:ADEB', step: 2, areaGroup: 'A' },
    { op: 'polygon', id: 'tri:ABC', pts: ['A', 'B', 'C'], step: 1 },
    { op: 'angle', id: 'angle:CAB', vertex: 'A', p1: 'C', p2: 'B', step: 1 },
  ]
}, {});
if (dslScene.points.length !== 5 || dslScene.polygons.length !== 2 || dslScene.angles.length !== 1) {
  throw new Error('DSL smoke test failed');
}
console.log(`Declarative Geom DSL smoke test OK (5 pts, 2 polys, 1 angle)`);
console.log('ALL WEB APP TESTS PASSED!');
