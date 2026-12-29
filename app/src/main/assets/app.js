// Screens. Window.Bawk is the Android bridge; in a browser we fall back to localStorage.
const B = window.Bawk;
const load = () => { try { return JSON.parse((B ? B.load() : localStorage.getItem('lottabawk')) || '{}') || {}; } catch (e) { return {}; } };
const S = Object.assign({ lang: (navigator.language || '').startsWith('da') ? 'da' : 'en', plan: {}, ticks: {}, extra: [], offStores: [], pins: {}, remind: -1, grog: true, voice: false, oko: false }, load());
const save = () => { remindMe(); const s = JSON.stringify(S); try { B ? B.save(s) : localStorage.setItem('lottabawk', s); } catch (e) {} };

const T = {
  tonight: ['Spis i dag', 'Eat today'], make: ['👩‍🍳 Lav den', '👩‍🍳 Cook it'], eaten: ['✓ Spist', '✓ Eaten'], undo: ['↩ Fortryd', '↩ Undo'],
  remember: ['Husk at købe', 'Remember to buy'], thought: ['Kom i tanke om noget?', 'Thought of something?'], nothing: ['Intet at huske. Nyd det.', 'Nothing to remember. Enjoy it.'],
  where: ['Hvor skal jeg hen?', 'Where do I go?'], loose: ['varer uden et tilbud, du har set', 'items without an offer you have spotted'],
  queue: ['Bagefter i køen', 'Next in the queue'], swapIn: ['Spis den i dag', 'Eat it today'], week: ['🤌 Lad Donen planlægge ugen', '🤌 Let the Don plan the week'],
  nag: ['Mind mig om det', 'Remind me'], nagInfo: ['Hver dag på samme tid, indtil det er købt eller spist.', 'Every day at the same time, until it is bought or eaten.'], nagOn: ['Slå påmindelse til', 'Turn on reminder'], off: ['Slå fra', 'Turn off'],
  blocked: ['Android blokerer notifikationer fra appen. Slå dem til i telefonens indstillinger.', 'Android is blocking notifications from the app. Allow them in the phone settings.'],
  nTitle: ['Husk at købe', 'Remember to buy'], nEat: ['I dag spiser du', 'Today you are eating'], spotted: ['Set på tilbud i', 'Spotted on offer in'], tidy: ['Fjern de købte', 'Remove bought ones'],
  dishes: ['Retter', 'Dishes'], plan: ['I dag', 'Today'], shop: ['Indkøb', 'Shopping'],
  k: ['Klassisk', 'Classic'], n: ['Nyere', 'Newer'], back: ['🪑 Rygdag', '🪑 Back day'], rain: ['🌧️ Møgvejr', '🌧️ Foul weather'], fast: ['⚡ Højst 30 min', '⚡ 30 min or less'], veg: ['🥬 Uden kød', '🥬 No meat'],
  cheap: ['💰 Billig', '💰 Cheap'], rare: ['🗝️ Mindre kendt', '🗝️ Lesser known'], oko: ['🌱 Søg efter øko', '🌱 Search for organic'],
  pick: ['🤌 Spørg Donen', '🤌 Ask the Don'], none: ['Hønen fandt ingen retter. Fjern et filter.', 'The hen found nothing. Remove a filter.'],
  stand: ['på benene', 'on your feet'], total: ['i alt', 'in total'], freeze: ['❄️ Kan fryses', '❄️ Freezes well'],
  portion: ['portion', 'portion'], portions: ['portioner', 'portions'], add: ['Læg i planen', 'Add to plan'], inplan: ['✓ I planen. Fjern', '✓ In the plan. Remove'],
  need: ['Du skal bruge', 'You need'], how: ['Sådan gør du', 'Method'], cook: ['👩‍🍳 Lav den nu, ét trin ad gangen', '👩‍🍳 Cook it, one step at a time'],
  hear: ['🔊 Læs op', '🔊 Read aloud'], hush: ['🔇 Stop oplæsning', '🔇 Stop reading'], again: ['🔁 Igen', '🔁 Again'], grogOff: ['Send Grog ud af køkkenet', 'Send Grog out of the kitchen'], grogOn: ['💪 Luk Grog ind i køkkenet', '💪 Let Grog into the kitchen'],
  taste: ['efter smag', 'to taste'], back2: ['Tilbage', 'Back'], next: ['Næste', 'Next'], done: ['Færdig. BAWK!', 'Done. BAWK!'], step: ['Trin', 'Step'],
  emptyPlan: ['Planen er tom. Vælg en ret, så regner hønen indkøbslisten ud.', 'The plan is empty. Pick a dish and the hen works out the shopping list.'],
  emptyShop: ['Ingen varer endnu. Læg en ret i planen, eller skriv en vare herunder.', 'Nothing here yet. Add a dish to the plan, or type an item below.'],
  find: ['Find en ret', 'Find a dish'], made: ['Fjern fra planen', 'Remove from plan'], goShop: ['Se indkøbslisten', 'See the shopping list'],
  reuse: ['Bruger noget af det samme', 'Uses some of the same things'], shares: ['Deler', 'Shares'],
  own: ['Husk også', 'Also remember'], type: ['Tilføj en vare', 'Add an item'], left: ['varer tilbage', 'items left'], left1: ['vare tilbage', 'item left'], all: ['Alt er i kurven. BAWK!', 'All in the basket. BAWK!'],
  cheese: ['🧀 Osten', '🧀 The cheese'], frame: ['Forslag, ikke en lov.', 'A suggestion, not a law.'],
  fresh: ['Frisk og mild, helst i lage. Ikke skæreost, den skal bruges i caprese', 'Fresh and mild, ideally in brine. Not a slicing cheese, it is for the caprese'],
  or: ['Ellers:', 'Or:'],
  offer: ['🏷️ Se tilbud på', '🏷️ See offers on'], help: ['Hjælp til', 'Help with'], more: ['Flere…', 'More…'], fewer: ['Færre', 'Fewer'],
  stores: ['🏷️ Se tilbud i', '🏷️ See offers in'], anyStore: ['Ingen valgt: så viser vi alle butikker.', 'None chosen: all stores are shown.'],
  share: ['Send listen', 'Send the list'], wipe: ['Ryd listen og planen', 'Clear the list and plan'], sure: ['Sikker? Tryk igen for at rydde alt', 'Sure? Tap again to clear everything'],
};
const L = () => S.lang === 'da' ? 0 : 1;
const t = k => T[k][L()];
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const pcs = n => `${n} ${t(n === 1 ? 'portion' : 'portions')}`;
const mins = m => m < 60 ? `${m} min` : `${Math.floor(m / 60)} ${L() ? 'h' : 't'}${m % 60 ? ` ${m % 60} min` : ''}`;
const $ = id => document.getElementById(id);

let tab = 'dishes', open = null, cookAt = -1, filters = [], more = false, helpFor = '', undo = null, portions = {}, wipe = false;
const count = id => S.plan[id] || portions[id] || byId(id).def;

const pinOf = id => pinFresh(S.pins[id], Date.now()) ? S.pins[id].s : '';
// Everything still to buy, except what is probably in the cupboard already. Your own items come first: they are the ones that get forgotten.
function toBuy() {
  const need = needs(S.plan);
  return S.extra.filter(x => !x.done).map(x => ({ name: x.t, store: pinOf('own:' + x.t) }))
    .concat(SECTIONS.flatMap(([k]) => Object.keys(need).filter(i => ING[i][0] === k && k !== 'skab' && !isTicked(S.ticks, i, need[i]))).map(i => ({ name: ING[i][2 + L()].split(',')[0], store: pinOf(i) })));
}
function remindMe() {
  if (!B) return;
  const buy = toBuy(), eat = Object.keys(S.plan).find(byId), line = [];
  if (buy.length) line.push(buy.slice(0, 6).map(x => x.name).join(', ') + (buy.length > 6 ? ` + ${buy.length - 6}` : ''));
  if (eat) line.push(`${t('nEat')}: ${byId(eat).name[L()]}`);
  B.remind(S.remind, buy.length ? t('nTitle') : t('nEat'), buy.length ? line.join('\n') : eat ? byId(eat).name[L()] : '');
}
const card = (r, sub) => `<button class="dish" data-do="open" data-v="${r.id}"><i>${r.icon}</i><span><b>${r.name[L()]}</b>
  <span class="dim small">${sub || `${mins(r.act)} ${t('stand')} · ${mins(r.tot)} ${t('total')}`}</span></span></button>`;
const stepper = id => `<div class="step"><button data-do="less" data-v="${id}" aria-label="−1">−</button><span>${pcs(count(id))}</span><button data-do="more" data-v="${id}" aria-label="+1">+</button></div>`;

const grog = s => S.grog ? `<div class="grog"><i>💪</i><span><b>Grog:</b> ${s}</span></div>` : '';
// Caprese needs the real fresh kind; everywhere else mozzarella is only there to melt.
const rawMozzarella = i => i === 'mozzarella' && (open ? open === 'caprese' : 'caprese' in S.plan);
const swap = i => rawMozzarella(i) ? `<small class="swap">${t('fresh')}</small>` : SWAP[i] ? `<small class="swap">${SWAP[i][L()][0] === '!' ? SWAP[i][L()].slice(1) : `${t('or')} ${SWAP[i][L()]}`}</small>` : '';
// One quiet button per item; everything you only need now and then lives behind it.
const help = (id, w) => w ? `<button class="tag" data-do="help" data-v="${esc(id)}" aria-expanded="${helpFor === id}" aria-label="${t('help')} ${esc(w)}">?</button>` : '';
const panel = (id, w, hint, key = id) => helpFor === id ? `<div class="panel">${hint}<button class="big" data-do="offer" data-v="${esc(w)}">${t('offer')} ${esc(w)}</button>
  <p class="small">${t('spotted')}</p><div class="chips">${STORES.map(([n]) => `<button data-do="pin" data-v="${n}" data-k="${esc(key)}" aria-pressed="${pinOf(key) === n}">${n}</button>`).join('')}</div></div>` : '';
const badge = key => pinOf(key) ? `<small class="swap">📍 ${pinOf(key)}</small>` : '';
const V = {
  dishes() {
    const list = filterRecipes(filters);
    return `${filters.length ? '' : '<img class="hero" src="kok.webp" alt="">'}<div class="chips">${['cheap', 'back', 'rain', 'veg'].concat(['fast', 'k', 'rare', 'n'].filter(f => more || filters.includes(f))).map(f => `<button data-do="filter" data-v="${f}" aria-pressed="${filters.includes(f)}">${t(f)}</button>`).join('')}<button class="plain" data-do="filters" aria-expanded="${more}">${t(more ? 'fewer' : 'more')}</button></div>
      ${list.length ? `<button class="big alt" data-do="pick">${t('pick')}</button>` + list.map(r => card(r)).join('') : `<p>${t('none')}</p>`}`;
  },
  recipe() {
    const r = byId(open), n = count(open);
    return `<p>${r.note[L()]}</p>${grog(GROG[r.id][L()])}<p class="dim small">${mins(r.act)} ${t('stand')} · ${mins(r.tot)} ${t('total')}${r.freeze ? ' · ' + t('freeze') : ''}</p>
      ${stepper(open)}<button class="big ${open in S.plan ? 'alt' : ''}" data-do="toggle" data-v="${open}">${t(open in S.plan ? 'inplan' : 'add')}</button>
      <h2>${t('need')}</h2><ul class="ing">${Object.entries(r.ing).map(([i, a]) => `<li><span>${ING[i][2 + L()]}${i in CHEESE_JOB ? '' : swap(i)}</span><span>${fmt(i, a * n, S.lang) || t('taste')}</span></li>`).join('')}</ul>${cheeseJobs(r).length ? `<h2>${t('cheese')}</h2>${cheeseJobs(r).map(c => `<p>${CHEESE[c][L()]}</p>`).join('')}<p class="dim small">${t('frame')}</p>` : ''}
      <h2>${t('how')}</h2><button class="big" data-do="cook">${t('cook')}</button><ol>${r.steps.map(s => `<li>${s[L()]}</li>`).join('')}</ol>
      <button class="quiet" style="padding:0" data-do="grog">${t(S.grog ? 'grogOff' : 'grogOn')}</button>`;
  },
  cook() {
    const r = byId(open), last = cookAt === r.steps.length - 1;
    return `<div class="cook"><span class="dim">${t('step')} ${cookAt + 1} / ${r.steps.length}</span><p>${r.steps[cookAt][L()]}</p>${grog(grogisms(r)[cookAt][L()])}
      <div><button class="big alt" data-do="voice">${t(S.voice ? 'hush' : 'hear')}</button>${S.voice ? `<button class="big alt" data-do="again">${t('again')}</button>` : ''}</div>
      <div><button class="big alt" data-do="back">${t('back2')}</button><button class="big" data-do="next">${t(last ? 'done' : 'next')}</button></div></div>`;
  },
  plan() {
    const ids = Object.keys(S.plan).filter(byId), now = ids[0], buy = toBuy();
    const names = l => esc(l.slice(0, 5).map(x => x.name).join(', ')) + (l.length > 5 ? ` + ${l.length - 5}` : '');
    const trips = STORES.map(([n]) => [n, buy.filter(x => x.store === n)]).filter(x => x[1].length).sort((a, b) => b[1].length - a[1].length);
    const loose = buy.filter(x => !x.store).length;
    const h = m => `${String(Math.floor(m / 60)).padStart(2, '0')}.${String(m % 60).padStart(2, '0')}`;
    return `${undo ? `<button class="big alt" data-do="undo">${t('undo')}</button>` : ''}
      <h2 class="first">🍽️ ${t('tonight')}</h2>${now ? card(byId(now), pcs(S.plan[now])) + `<div class="duo"><button class="big" data-do="cooknow" data-v="${now}">${t('make')}</button><button class="big alt" data-do="eaten" data-v="${now}">${t('eaten')}</button></div>`
        : `<p>${t('emptyPlan')}</p><button class="big" data-do="tab" data-v="dishes">${t('find')}</button>`}
      <h2>🛒 ${t('remember')}</h2>
      <form class="add"><input id="newitem" maxlength="80" autocomplete="off" aria-label="${t('type')}" placeholder="${t('thought')}"><button aria-label="${t('type')}">+</button></form>
      ${buy.length ? `<p>${names(buy)}</p>
        ${trips.length ? `<h2>📍 ${t('where')}</h2>${trips.map(([n, l]) => `<p><b>${n}:</b> ${names(l)}</p>`).join('')}${loose ? `<p class="dim small">+ ${loose} ${t('loose')}</p>` : ''}` : ''}
        <button class="big" data-do="tab" data-v="shop">${t('goShop')} (${buy.length})</button>` : `<p class="dim">${t('nothing')}</p>`}
      ${ids.length > 1 ? `<h2>📋 ${t('queue')}</h2>` : ''}${ids.slice(1).map(id => `<div class="row"><button class="link" data-do="open" data-v="${id}">${byId(id).icon} ${byId(id).name[L()]}</button>
      <div>${stepper(id)}<button class="quiet" data-do="toggle" data-v="${id}" aria-label="${t('made')}">✕</button></div><button class="quiet" style="color:inherit;padding:0" data-do="first" data-v="${id}">${t('swapIn')}</button></div>`).join('')}
      <button class="big alt" data-do="week">${t('week')}</button>
      <h2>🔔 ${t('nag')}</h2><p class="dim small">${t('nagInfo')}</p>
      ${S.remind >= 0 ? `<div class="step"><button data-do="nag" data-v="-30" aria-label="−30 min">−</button><span>${h(S.remind)}</span><button data-do="nag" data-v="30" aria-label="+30 min">+</button><button class="quiet" style="width:auto;font-size:17px;background:none" data-do="nagoff">${t('off')}</button></div>
        ${B && !B.canNotify() ? `<p class="small" style="color:var(--tom)">${t('blocked')}</p>` : ''}` : `<button class="big alt" data-do="nagon">${t('nagOn')}</button>`}`;
  },
  shop() {
    const need = needs(S.plan), ids = Object.keys(need);
    const item = i => { const a = fmt(i, need[i], S.lang, true); return `<div class="line"><button class="tick" role="checkbox" aria-checked="${isTicked(S.ticks, i, need[i])}" data-do="tick" data-v="${i}"><span>${ING[i][2 + L()]}${badge(i)}</span>${a ? `<em>${a}</em>` : ''}</button>${help(i, searchWord(i))}</div>${panel(i, searchWord(i), swap(i))}`; };
    const own = S.extra.length ? `<h2>🐔 ${t('own')}</h2><div class="group">${S.extra.map((x, i) => `<div class="line"><button class="tick" role="checkbox" aria-checked="${!!x.done}" data-do="own" data-v="${i}"><span>${esc(x.t)}${badge('own:' + x.t)}</span></button>${help('own' + i, x.t)}</div>${panel('own' + i, x.t, '', 'own:' + x.t)}`).join('')}</div>${S.extra.some(x => x.done) ? `<button class="quiet" data-do="tidy">${t('tidy')}</button>` : ''}` : '';
    const left = ids.filter(i => ING[i][0] !== 'skab' && !isTicked(S.ticks, i, need[i])).length + S.extra.filter(x => !x.done).length;
    const any = ids.length + S.extra.length;
    const secs = SECTIONS.map(([k, e, ...n]) => { const l = ids.filter(i => ING[i][0] === k); return l.length ? `<h2>${e} ${n[L()]}</h2><div class="group">${l.map(item).join('')}</div>` : ''; });
    return `<p>${any ? `<b>${left ? `${left} ${t(left === 1 ? 'left1' : 'left')}` : t('all')}</b>` : t('emptyShop')}</p>
      ${own}
      <form class="add" id="addform"><input id="newitem" maxlength="80" autocomplete="off" aria-label="${t('type')}" placeholder="${t('type')}"><button aria-label="${t('type')}">+</button></form>
      ${secs.join('')}
      ${any ? `<h2>${t('stores')}</h2><div class="chips">${STORES.map(([n]) => `<button data-do="store" data-v="${n}" aria-pressed="${!S.offStores.includes(n)}">${n}</button>`).join('')}<button data-do="oko" aria-pressed="${S.oko}">${t('oko')}</button></div>${storeIds(S.offStores) ? '' : `<p class="dim small">${t('anyStore')}</p>`}${grog(STORE_TALK[L()])}` : ''}
      ${any ? `<button class="big alt" data-do="share">${t('share')}</button><button class="big alt" style="color:var(--tom)" data-do="wipe">${t(wipe ? 'sure' : 'wipe')}</button>` : ''}`;
  },
};

// Reads the step when it changes, and stops as soon as you leave the stove.
let said = '';
function talk(cooking) {
  const line = cooking && S.voice ? byId(open).steps[cookAt][L()] : '';
  if (line === said) return;
  said = line;
  if (B) line ? B.say(line, S.lang) : B.hush();
  else if (window.speechSynthesis) { speechSynthesis.cancel(); if (line) { const u = new SpeechSynthesisUtterance(line); u.lang = S.lang; u.rate = .95; speechSynthesis.speak(u); } }
}
function render(top) {
  const view = cookAt >= 0 ? 'cook' : open ? 'recipe' : tab, y = $('main').scrollTop;
  document.documentElement.lang = S.lang;
  $('top').innerHTML = `<h1>${open ? byId(open).name[L()] : view === 'dishes' ? 'Mamma mia, that’s a lotta bawk!' : t(tab)}</h1>`
    + (open ? `<button data-do="back">${t('back2')}</button>` : `<button data-do="lang">${L() ? 'Dansk' : 'English'}</button>`);
  $('main').innerHTML = V[view]();
  $('nav').innerHTML = [['plan', '📅'], ['dishes', '🍝'], ['shop', '🛒']].map(([k, e]) => `<button data-do="tab" data-v="${k}" ${tab === k ? 'aria-current="page"' : ''}><b>${e}</b>${t(k)}</button>`).join('');
  $('nav').style.display = view === 'cook' ? 'none' : '';
  $('main').scrollTop = top ? 0 : y;
  talk(view === 'cook');
  if (B) B.keepOn(view === 'cook' || view === 'shop');
}
function goBack() { // true if handled inside the app; also called by Android's back button
  if (cookAt > 0) cookAt--; else if (cookAt === 0) cookAt = -1; else if (open) open = null; else if (tab !== 'plan') tab = 'plan'; else return false;
  render(true); return true;
}
function setTab(v) { helpFor = ''; tab = v; open = null; cookAt = -1; render(true); }
function bump(id, d) { const n = Math.min(12, Math.max(1, count(id) + d)); portions[id] = n; if (id in S.plan) S.plan[id] = n; }
function listText() {
  const need = needs(S.plan), out = [];
  for (const [k, e, ...n] of SECTIONS) {
    const l = Object.keys(need).filter(i => ING[i][0] === k && !isTicked(S.ticks, i, need[i]));
    if (l.length) out.push(`${e} ${n[L()]}`, ...l.map(i => `- ${ING[i][2 + L()]} ${fmt(i, need[i], S.lang, true)}`.trim()), '');
  }
  const own = S.extra.filter(x => !x.done); if (own.length) out.push(`🐔 ${t('own')}`, ...own.map(x => `- ${x.t}`));
  return out.join('\n').trim();
}
const DO = {
  tab: setTab, back: goBack, lang() { S.lang = L() ? 'da' : 'en'; },
  filter(v) { if (filters.includes(v)) filters = filters.filter(f => f !== v); else filters = filters.filter(f => !(v === 'k' && f === 'n') && !(v === 'n' && f === 'k')).concat(v); },
  filters() { more = !more; }, help(v) { helpFor = helpFor === v ? '' : v; },
  cooknow(v) { open = v; cookAt = 0; return 1; },
  eaten(v) { undo = JSON.stringify(S.plan); if (--S.plan[v] < 1) delete S.plan[v]; portions = {}; },
  undo() { S.plan = JSON.parse(undo); undo = null; },
  first(v) { S.plan = { [v]: S.plan[v], ...S.plan }; return 1; },
  week() { undo = JSON.stringify(S.plan); S.plan = weekPlan(S.plan); return 1; },
  pin(v, k) { if (pinOf(k) === v) delete S.pins[k]; else S.pins[k] = { s: v, d: Date.now() }; },
  tidy() { S.extra = S.extra.filter(x => !x.done); helpFor = ''; },
  nagon() { S.remind = 960; if (B) B.askNotify(); }, nagoff() { S.remind = -1; }, nag(v) { S.remind = (S.remind + +v + 1440) % 1440; },
  pick() { const l = filterRecipes(filters); open = l[Math.floor(Math.random() * l.length)].id; return 1; },
  open(v) { open = v; return 1; },
  toggle(v) { if (v in S.plan) delete S.plan[v]; else S.plan[v] = count(v); },
  less(v) { bump(v, -1); }, more(v) { bump(v, 1); },
  cook() { cookAt = 0; return 1; },
  next() { if (cookAt < byId(open).steps.length - 1) cookAt++; else cookAt = -1; return 1; },
  tick(v) { const a = needs(S.plan)[v]; if (isTicked(S.ticks, v, a)) delete S.ticks[v]; else S.ticks[v] = a; },
  own(v) { S.extra[v].done = !S.extra[v].done; },
  grog() { S.grog = !S.grog; }, voice() { S.voice = !S.voice; }, again() { said = ''; },
  share() { const s = listText(); if (B) B.share(s); else if (navigator.share) navigator.share({ text: s }).catch(() => {}); },
  store(v) { S.offStores = S.offStores.includes(v) ? S.offStores.filter(n => n !== v) : S.offStores.concat(v); },
  oko() { S.oko = !S.oko; },
  offer(v) {
    if (S.oko && !/øko/i.test(v)) v = 'øko ' + v;
    const ids = storeIds(S.offStores);
    if (B) B.offers(v, ids);
    else window.open('https://etilbudsavis.dk/soeg/' + encodeURIComponent(v) + (ids ? '?businessIds=' + encodeURIComponent(JSON.stringify(ids.split(','))) : ''), '_blank', 'noopener');
  },
  wipe() { if (wipe === true) { S.plan = {}; S.ticks = {}; S.extra = []; S.pins = {}; wipe = false; return 1; } wipe = true; },
};
document.addEventListener('click', e => {
  const b = e.target.closest('[data-do]'); if (!b) return;
  const a = b.dataset.do; if (a !== 'wipe') wipe = false; if (a !== 'undo') undo = null;
  const top = DO[a](b.dataset.v, b.dataset.k); save();
  if (a !== 'tab' && a !== 'back') render(top === 1);
});
document.addEventListener('submit', e => {
  e.preventDefault(); const v = $('newitem').value.trim(); if (!v) return;
  S.extra.push({ t: v, done: false }); save(); render(); $('newitem').focus();
});
// Straight to the list if a shopping trip is under way (something ticked, something left) or via the icon shortcut.
const n0 = needs(S.plan), k0 = Object.keys(n0).filter(i => ING[i][0] !== 'skab');
if (location.hash === '#shop' || (k0.some(i => isTicked(S.ticks, i, n0[i])) && k0.some(i => !isTicked(S.ticks, i, n0[i])))) tab = 'shop';
else if (location.hash === '#add' || Object.keys(S.plan).length || S.extra.length) tab = 'plan';
render(true); remindMe();
if (location.hash === '#add') $('newitem').focus();
