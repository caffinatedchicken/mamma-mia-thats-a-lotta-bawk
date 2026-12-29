// Pure logic, no screen: easy to test in node.
if (typeof module !== 'undefined') Object.assign(globalThis, require('./data.js'));
const byId = id => RECIPES.find(r => r.id === id);
const LOW_ACT = 15; // "back day": at most this many minutes on your feet
const FILTERS = {
  k: r => r.era === 'k', n: r => r.era === 'n',
  back: r => r.act <= LOW_ACT, rain: r => !!r.rain, cheap: r => !!r.cheap, rare: r => !!r.rare, fast: r => r.tot <= 30, veg: r => !!r.veg,
};
const filterRecipes = keys => RECIPES.filter(r => keys.every(k => FILTERS[k](r)));

// plan: {recipeId: portions} -> {ingredientId: amount}
function needs(plan) {
  const out = {};
  for (const [id, n] of Object.entries(plan)) {
    const r = byId(id); if (!r) continue;
    for (const [i, a] of Object.entries(r.ing)) out[i] = (out[i] || 0) + a * n;
  }
  return out;
}
// Ticked stays ticked only while the ticked amount still covers the need.
const isTicked = (ticks, id, amount) => id in ticks && ticks[id] + 1e-6 >= amount;

function fmt(id, amount, lang, shop) {
  if (!amount) return '';
  const u = ING[id][1], l = lang === 'da' ? 0 : 1;
  let v;
  if (u === 'g' || u === 'ml') v = amount < 20 ? Math.round(amount) : Math.ceil(amount / 5 - 1e-6) * 5;
  else if (shop && ['stk', 'ds', 'bdt', 'fed'].includes(u)) v = Math.ceil(amount - 1e-6);
  else v = Math.max(.25, Math.round(amount * 4) / 4);
  const whole = Math.floor(v), frac = { .25: '¼', .5: '½', .75: '¾' }[v - whole] || '';
  return `${whole || !frac ? whole : ''}${frac} ${UNITS[u][l]}`.trim();
}
// Danish search word for the offers page. Most names work once the small print is cut off.
const SEARCH = { feta: 'feta', ansjos: 'ansjosfileter', selleri: 'bladselleri', svampe: 'champignon', pancetta: 'bacon', laar: 'kyllingelår', peberfrugt: 'peberfrugt', persille: 'persille', smaapasta: 'pasta', orzo: 'orzo', pastaeg: 'pasteuriserede æg', boenner: 'hvide bønner', soltomat: 'soltørrede tomater', broed: 'ciabatta', kaffe: 'kaffe', oregano: 'oregano' };
const searchWord = i => ['salt', 'peber'].includes(i) ? '' : SEARCH[i] || ING[i][2].split(/,| eller | \(/)[0].toLowerCase();
// Chain ids as they appear in eTilbudsavis' own filter links.
const STORES = [['Netto', '9ba51'], ['REMA 1000', '11deC'], ['365discount', 'DWZE1w'], ['Kvickly', 'c1edq']];
const storeIds = off => STORES.filter(s => !off.includes(s[0])).map(s => s[1]).join(','); // empty = every store
const CHEESE_JOB = { pecorino: 'hard', parmesan: 'hard', mozzarella: 'melt', burrata: 'fresh', mascarpone: 'cream', feta: 'crumble' };
function cheeseJobs(r) {
  return Object.keys(r.ing).filter(i => i in CHEESE_JOB).map(i =>
    i === 'pecorino' && ['cacio', 'carbonara', 'gricia'].includes(r.id) ? 'sauce' : i === 'mozzarella' && r.id === 'caprese' ? 'fresh' : CHEESE_JOB[i]);
}
// Dishes that reuse the most fresh things already in the plan, so half a pack does not go to waste.
function matches(plan) {
  const have = needs(plan), fresh = i => ['groent', 'koed', 'koel'].includes(ING[i][0]) && !['hvidloeg', 'loeg', 'parmesan', 'smoer'].includes(i);
  return RECIPES.filter(r => !(r.id in plan))
    .map(r => ({ r, shared: Object.keys(r.ing).filter(i => i in have && fresh(i)) }))
    .filter(x => x.shared.length).sort((a, b) => b.shared.length - a.shared.length).slice(0, 3);
}
// "The Don plans the week": cheap dishes that share fresh ingredients, until there is food for about seven days.
function weekPlan(plan, rnd = Math.random) {
  const out = { ...plan }, total = () => Object.values(out).reduce((a, b) => a + b, 0);
  const fresh = i => ['groent', 'koed', 'koel'].includes(ING[i][0]);
  while (total() < 7) {
    const have = needs(out), pool = RECIPES.filter(r => r.cheap && !(r.id in out));
    if (!pool.length) break;
    const score = r => Object.keys(r.ing).filter(i => fresh(i) && i in have).length + rnd() * 2;
    const best = pool.map(r => [score(r), r]).sort((a, b) => b[0] - a[0])[0][1];
    out[best.id] = Math.min(best.def, 7 - total());
  }
  return out;
}
// An offer you spotted is worth remembering for a week, no longer.
const pinFresh = (pin, now) => !!pin && now - pin.d < 7 * 864e5;
if (typeof module !== 'undefined') module.exports = { weekPlan, pinFresh, byId, filterRecipes, needs, isTicked, fmt, matches, searchWord, STORES, storeIds, cheeseJobs, FILTERS };
