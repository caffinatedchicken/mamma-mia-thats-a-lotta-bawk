const test = require('node:test'), assert = require('node:assert');
const A = '../app/src/main/assets/';
const { RECIPES } = require(A + 'data.js'), G = require(A + 'grog.js');
test('Grog has an opinion on every dish', () => assert.deepEqual(Object.keys(G.GROG).sort(), RECIPES.map(r => r.id).sort()));
test('Grog has one new remark per step', () => {
  for (const r of RECIPES) { const g = G.grogisms(r); assert.equal(new Set(g).size, g.length, r.id);
    assert.equal(g.length, r.steps.length); }
});
test('Grog brings no numbers of his own', () => assert(!/\d/.test(JSON.stringify([G.GROG, G.REACT.map(x => x[1]), G.FALLBACK]))));
