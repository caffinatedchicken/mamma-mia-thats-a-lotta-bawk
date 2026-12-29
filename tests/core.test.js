const test = require('node:test'), assert = require('node:assert');
const A = '../app/src/main/assets/';
const { SECTIONS, UNITS, ING, SWAP, CHEESE, RECIPES } = require(A + 'data.js');
const C = require(A + 'core.js');
test('data is complete', () => {
  assert.equal(new Set(RECIPES.map(r => r.id)).size, RECIPES.length);
  for (const [i, x] of Object.entries(ING)) { assert(SECTIONS.some(s => s[0] === x[0]), i); assert(x[1] in UNITS, i); assert(x[2] && x[3], i); }
  const used = new Set();
  for (const r of RECIPES) {
    for (const i in r.ing) { assert(ING[i], `${r.id}: ${i}`); used.add(i); }
    for (const p of [r.name, r.note, ...r.steps]) assert(p.length === 2 && p[0] && p[1], r.id);
    assert(r.act <= r.tot && 'kn'.includes(r.era));
    if (r.veg) assert(!Object.keys(r.ing).some(i => ING[i][0] === 'koed'), r.id);
  }
  assert.deepEqual(Object.keys(ING).filter(i => !used.has(i)), []);
});
test('no alcohol in any dish', () => assert(!/(?<!\p{L})(\p{L}*vin|wine|vodka|marsala|amaretto|rom|rum|grappa|likør|liqueur|øl|beer)(?!\p{L})/iu.test(JSON.stringify([ING, SWAP, RECIPES.map(r => [r.steps, r.name])]))));
test('amounts add up', () => {
  assert.equal(C.needs({ aglio: 1, cacio: 2 }).spaghetti, 330);
  assert.equal(C.fmt('flaaede', 1.25, 'da', true), '2 dåse'); assert.equal(C.fmt('loeg', 1.5, 'en'), '1½');
  assert.equal(C.fmt('salt', 0, 'da'), ''); assert.equal(C.fmt('spaghetti', 330, 'da', true), '330 g');
});
test('a tick only covers what was bought', () => { assert(C.isTicked({ a: 100 }, 'a', 100)); assert(!C.isTicked({ a: 100 }, 'a', 200)); });
test("dish count matches the README", () => assert.deepEqual([RECIPES.length, RECIPES.filter(r => r.era === "k").length], [28, 22]));
test('every filter finds something', () => { for (const f in C.FILTERS) assert(C.filterRecipes([f]).length, f); assert(C.filterRecipes(['back', 'rain']).length); });
test('every item has a clean search word', () => { for (const i in ING) { const w = C.searchWord(i); assert(['salt', 'peber'].includes(i) ? !w : /^[a-zæøåé ]+$/.test(w), i + ': ' + w); } });
test('stores can be switched off', () => { assert.equal(C.storeIds([]).split(',').length, 4); assert.equal(C.storeIds(['Netto', 'REMA 1000', '365discount']), 'c1edq'); assert.equal(C.storeIds(C.STORES.map(s => s[0])), ''); });
test('every swap belongs to an item', () => { for (const i in SWAP) assert(ING[i] && SWAP[i][0] && SWAP[i][1], i); });
test('cheese frames', () => { for (const r of RECIPES) for (const j of C.cheeseJobs(r)) assert(CHEESE[j], r.id); assert.deepEqual(C.cheeseJobs(C.byId('gricia')), ['sauce']); assert.deepEqual(C.cheeseJobs(C.byId('caprese')), ['fresh']); assert.deepEqual(C.cheeseJobs(C.byId('patate')), ['melt', 'hard']); assert.deepEqual(C.cheeseJobs(C.byId('aglio')), []); });
test('the Don plans a cheap week and keeps what is there', () => {
  for (let i = 0; i < 200; i++) { const w = C.weekPlan({ tagliata: 1 }); assert.equal(w.tagliata, 1); assert.equal(Object.values(w).reduce((a, b) => a + b), 7);
    for (const id in w) assert(id === 'tagliata' || C.byId(id).cheap, id); }
  assert.deepEqual(C.weekPlan({ ragu: 8 }), { ragu: 8 });
});
test('spotted offers expire after a week', () => { const d = 1e12; assert(C.pinFresh({ d }, d + 6 * 864e5)); assert(!C.pinFresh({ d }, d + 8 * 864e5)); assert(!C.pinFresh(undefined, d)); });
