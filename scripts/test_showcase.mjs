import fs from 'fs';

const html = fs.readFileSync('prototype/book1_showcase.html', 'utf8').replace(/\r\n/g, '\n');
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

// 1. Verify all 48 geometry builders
let ok = 0;
for (let i = 1; i <= 48; i++) {
  const s = GEOM_BUILDERS['I.' + i].build(GEOM_BUILDERS['I.' + i].defaults);
  if ((s.points || []).every(p => Number.isFinite(p.x) && Number.isFinite(p.y))) ok++;
}
console.log(`Geometry builders passed: ${ok}/48`);

// 2. Verify I.47 Pythagoras highlighting across GRC, EN, CS-1907, CS-MOD
const p47 = data.propositions[46];
state.currentScene = GEOM_BUILDERS['I.47'].build(GEOM_BUILDERS['I.47'].defaults);
console.log(`I.47 Servit CS proof length: ${p47.segments[2].cs.length} chars`);
for (const lang of ['grc', 'grc_lat', 'en', 'cs', 'cs_mod']) {
  const ann = annotateText(p47.segments[2][lang], lang, p47);
  const tokens = [...ann.matchAll(/data-geom="([^"]+)"/g)].map(x => x[1]);
  const polys = [...new Set(tokens.filter(t => t.startsWith('tri:')))];
  const angles = [...new Set(tokens.filter(t => t.startsWith('angle:')))];
  const segs = [...new Set(tokens.filter(t => t.startsWith('seg:')))];
  console.log(`I.47 [${lang.padEnd(7)}] tokens=${tokens.length} | polys=[${polys.join(', ')}] | angles=[${angles.join(', ')}] | segs=${segs.length}`);
}

// 3. Verify 4-letter & 2-letter polygons in I.35, I.43, I.45, I.46
for (const id of ['I.35', 'I.43', 'I.45', 'I.46']) {
  const p = data.propositions.find(x => x.id === id);
  state.currentScene = GEOM_BUILDERS[id].build(GEOM_BUILDERS[id].defaults);
  const ann = annotateText(p.segments[2].cs_mod, 'cs_mod', p);
  const polys = [...new Set([...ann.matchAll(/data-geom="(tri:[^"]+)"/g)].map(x => x[1]))];
  console.log(`${id} [cs_mod] highlighted polygons: [${polys.join(', ')}]`);
}
