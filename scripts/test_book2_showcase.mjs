import fs from 'fs';

const html = fs.readFileSync('prototype/book2_showcase.html', 'utf8').replace(/\r\n/g, '\n');
const mData = html.match(/const EUCLID_DATA = (\{[\s\S]*?\});\n/);
if (!mData) throw new Error('EUCLID_DATA not found');
const data = JSON.parse(mData[1]);

const mGeom = html.match(/const GRC_TO_LAT_DEFAULT = [\s\S]*?const GEOM_BUILDERS = \{[\s\S]*?\n    \};/);
const mAnnot = html.match(/function circlePerms[\s\S]*?function describeGeomId/);
if (!mGeom || !mAnnot) throw new Error('Could not extract GEOM_BUILDERS or annotateText');

const runner = new Function(
  'const state = { currentScene: null };\n' +
  mGeom[0] + '\n' +
  mAnnot[0].replace(/function describeGeomId$/, '') + '\n' +
  'return { GEOM_BUILDERS, annotateText, state };'
);
const { GEOM_BUILDERS, annotateText, state } = runner();

// 1. Verify all 14 Book II geometry builders
let ok = 0;
for (let i = 1; i <= 14; i++) {
  const id = 'II.' + i;
  const s = GEOM_BUILDERS[id].build(GEOM_BUILDERS[id].defaults);
  const ptsOk = (s.points || []).every(p => Number.isFinite(p.x) && Number.isFinite(p.y));
  const polysOk = (s.polygons || []).every(poly => poly.pts.every(pt => Number.isFinite(pt.x) && Number.isFinite(pt.y)));
  if (ptsOk && polysOk && s.metrics) ok++;
  else console.error(`FAILED builder ${id}`);
}
console.log(`Book II geometry builders passed: ${ok}/14 | definitions: ${data.definitions.length}`);

// 2. Verify highlighting on key Book II propositions (squares, rectangles, gnomons, angles)
for (const id of ['II.4', 'II.5', 'II.8', 'II.11', 'II.14']) {
  const p = data.propositions.find(x => x.id === id);
  state.currentScene = GEOM_BUILDERS[id].build(GEOM_BUILDERS[id].defaults);
  for (const lang of ['grc', 'en', 'cs', 'cs_mod']) {
    const ann = annotateText(p.segments[2][lang], lang, p);
    const tokens = [...ann.matchAll(/data-geom="([^"]+)"/g)].map(x => x[1]);
    const polys = [...new Set(tokens.filter(t => t.startsWith('tri:')))];
    const angles = [...new Set(tokens.filter(t => t.startsWith('angle:')))];
    const segs = [...new Set(tokens.filter(t => t.startsWith('seg:')))];
    console.log(`${id.padEnd(5)} [${lang.padEnd(6)}] tokens=${String(tokens.length).padStart(2)} | polys=[${polys.join(', ')}] | angs=${angles.length} | segs=${segs.length}`);
  }
}
