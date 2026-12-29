// Grog, kitchen bodybuilder. His twin Throg and Evil Grog (vegetarian, never trains legs) drop by.
// House rule: Grog may comment on a step but never change it. Real times, temperatures and amounts are always read out as written.
const GROG = {
  pomodoro: ['Tomat sprække på pande. Grog kende det. Det ske også med trøje.', 'Tomato burst in pan. Grog know this. Also happen with shirt.'],
  purgatorio: ['Æg brænde i ild for sine synder. Hvad æg GØRE?', 'Egg burn in fire for its sins. What did egg DO?'],
  puttanesca: ['Grog spørge, hvad navn betyde. Alle kigge ned i gulv.', 'Grog ask what name mean. Everybody look at floor.'],
  gricia: ['Bacon, ost, pasta. Ingen grønt. Onde Grog have forladt chatten.', 'Bacon, cheese, pasta. No green. Evil Grog has left the chat.'],
  mollica: ['Brød OVEN PÅ pasta. Hvem være denne professor?', 'Bread ON TOP of pasta. Who is this professor?'],
  ceci: ['Kikært lille rund muskel. Grog give den navn. Den hedde Ceci.', 'Chickpea is small round muscle. Grog give it name. Its name is Ceci.'],
  patate: ['Pasta OG kartoffel. Grog ringe til mor og sige tak.', 'Pasta AND potato. Grog call mother and say thank you.'],
  pappa: ['Suppe man kan tygge. Grog og Throg endelig enige om noget.', 'Soup you can chew. Grog and Throg finally agree on something.'],
  norma: ['Grog vente på Norma hele aften. Norma være aubergine. Det gå fint alligevel.', 'Grog wait for Norma all evening. Norma is aubergine. It go fine anyway.'],
  frittata: ['Æg fladt som plade. Grog løfte den. For let. Grog spise den.', 'Egg flat like plate. Grog lift it. Too light. Grog eat it.'],
  tagliata: ['BØF. Endelig. Grog have ventet hele app. Hvem lægge salat under?', 'STEAK. Finally. Grog wait whole app. Who put salad under it?'],
  aglio: ['Grog læse navn tre gange. Grog stadig ikke vide, hvem Aglio er. Men Olio lyde stærk.', 'Grog read name three times. Grog still not know who Aglio is. But Olio sound strong.'],
  cacio: ['Kun tre ting i mad. Grog kan tælle til tre! Bedste ret i verden.', 'Only three things in food. Grog can count to three! Best dish in world.'],
  carbonara: ['Bacon OG æg. Italien opfinde morgenmad til aften. Grog græde lidt.', 'Bacon AND egg. Italy invent breakfast for evening. Grog cry a little.'],
  amatriciana: ['Grog kan ikke sige navn. Grog kalde den Patricia. Patricia har bacon.', 'Grog cannot say name. Grog call her Patricia. Patricia has bacon.'],
  ragu: ['Sovs tage to timer. Det være også så lang tid, Grog bruge på at finde ærme i trøje.', 'Sauce take two hours. Is also how long Grog take to find sleeve in sweater.'],
  fagioli: ['Bønne være lille muskel uden arme. Grog respektere bønne.', 'Bean is small muscle with no arms. Grog respect bean.'],
  risotto: ['Røre, røre, røre. Det være armdag! Husk skifte arm, ellers blive du skæv som Throg.', 'Stir, stir, stir. Is arm day! Remember switch arm, or you go crooked like Throg.'],
  cacciatora: ['Jæger-kylling. Grog lede hele dag. Kylling være i køledisk hele tiden.', 'Hunter chicken. Grog search all day. Chicken was in chilled aisle whole time.'],
  parmigiana: ['Lilla grøntsag ligne boksehandske. Grog vinde i anden runde.', 'Purple vegetable look like boxing glove. Grog win in second round.'],
  margherita: ['Grog spørge, hvem Margherita være. Ingen svare. Grog spise hende alligevel.', 'Grog ask who Margherita is. Nobody answer. Grog eat her anyway.'],
  caprese: ['Mad ligne flag. Grog rejse sig op og synge. Grog kende ikke sang.', 'Food look like flag. Grog stand up and sing. Grog not know song.'],
  assassina: ['Mad skal brænde på? Grog være professionel kok i mange år uden at vide det!', 'Food must burn? Grog is professional chef for many years without knowing!'],
  gnocchi: ['Grog sige "gnok-ki". Folk grine. Grog spise hele plade. Nu ingen grine.', 'Grog say "guh-notch-ee". People laugh. Grog eat whole tray. Now nobody laugh.'],
  orzo: ['Pasta lade som om den er ris. Grog også engang lade som om han er regnskabschef.', 'Pasta pretend to be rice. Grog once also pretend to be accountant.'],
  burrata: ['Ost have hemmelig ost indeni. Grog føle samme måde. Bare med mere ost.', 'Cheese has secret cheese inside. Grog feel same way. Just with more cheese.'],
  tuscan: ['Kylling vil giftes? Grog kun lige møde kylling. Det gå meget hurtigt.', 'Chicken want marriage? Grog only just meet chicken. This go very fast.'],
  tiramisu: ['Kage med kaffe. Kage man være VÅGEN til. Grog løfte sofa klokken tre om natten.', 'Cake with coffee. Cake you is AWAKE for. Grog lift sofa at three in night.'],
};
// Matched against the Danish step text; the first unused hit wins.
const REACT = [
  [/sprækker/, ['Pop! Tomat give op. Grog sige: godt kæmpet.', 'Pop! Tomato give up. Grog say: good fight.']],
  [/bøffen hvile/, ['Bøf hvile efter træning. Bøf klogere end Throg.', 'Steak rest after workout. Steak smarter than Throg.']],
  [/ansjos/, ['Lille fisk smelte væk. Grog ikke stille flere spørgsmål.', 'Little fish melt away. Grog not ask more questions.']],
  [/brød til grove|gammelt brød/, ['Brød hårdt som håndvægt. Grog have brugt det forkert.', 'Bread hard like dumbbell. Grog been using it wrong.']],
  [/tomatpuré/, ['Throg komme med ketchup. Grog tage flaske. Ikke i dag, Throg.', 'Throg bring ketchup. Grog take bottle. Not today, Throg.']],
  [/kartofler/, ['Kartoffel være jordens biceps.', 'Potato is biceps of the earth.']],
  [/[Mm]os /, ['MOSE! Endelig noget, Grog have uddannelse i.', 'SMASH! Finally something Grog has education in.']],
  [/Vask hænder/, ['Grog vaske også albuer. Man aldrig vide.', 'Grog also wash elbows. You never know.']],
  [/75 grader/, ['Stort tal, men VIGTIGT tal. Kylling skal være helt færdig. Grog ikke lave sjov her.', 'Big number, but IMPORTANT number. Chicken must be all done. Grog not joke here.']],
  [/glohedt|lava/, ['Grog røre ved den. Grog fortryde. Ikke gør som Grog.', 'Grog touch it. Grog regret. Not do like Grog.']],
  [/stå i halvanden time|Gå væk/, ['Dej hvile. Dej lave ingenting og blive STØRRE. Grog have træne forkert hele liv.', 'Dough rest. Dough do nothing and get BIGGER. Grog train wrong whole life.']],
  [/simre/, ['Simre er når gryde hviske. Grog hviske tilbage.', 'Simmer is when pot whisper. Grog whisper back.']],
  [/hvidløg/i, ['Fed hvidløg? Hvidløg se da ellers fint ud.', 'Clove? Grog think clove was for horse foot.']],
  [/[Pp]isk/, ['Piske er cardio for håndled. Grog svede allerede.', 'Whisk is cardio for wrist. Grog sweat already.']],
  [/[Rr]iv|fintrevet/, ['Grog rive ost. Ost rive Grog. Uafgjort.', 'Grog grate cheese. Cheese grate Grog. Is draw.']],
  [/ovnen/, ['Ovn arbejde nu. Grog heppe på ovn. KOM SÅ, OVN!', 'Oven work now. Grog cheer for oven. COME ON, OVEN!']],
  [/pastavand/, ['Man GEMME vandet? Throg drikke det altid. Det forklare meget.', 'You SAVE the water? Throg always drink it. This explain much.']],
  [/Dyp/, ['Kiks gå i bad i ét sekund. Ligesom Throg.', 'Biscuit take bath for one second. Like Throg.']],
  [/pancetta/i, ['Bacon med italiensk pas. Grog stemple det.', 'Bacon with Italian passport. Grog stamp it.']],
  [/[Ss]pinat/, ['Onde Grog råbe "MERE SPINAT" fra gang. Vi ikke lukke ham ind.', 'Evil Grog shout "MORE SPINACH" from hallway. We not let him in.']],
  [/bønner/, ['En bønne, to bønner, mange bønner. Grog færdig med at tælle.', 'One bean, two beans, many beans. Grog done counting.']],
  [/ost|parmesan/i, ['Der stå "ost". Grog høre "mere ost".', 'It say "cheese". Grog hear "more cheese".']],
  [/(?<!hvid)løg/i, ['Grog ikke græde. Løg græde på Grog.', 'Grog not cry. Onion cry on Grog.']],
  [/[Kk]og/, ['Vand lave bobler. Det betyde vand være glad.', 'Water make bubble. This mean water is happy.']],
];
const FALLBACK = [
  ['Grog forstå næsten alle ord her. Godt trin.', 'Grog understand almost all words here. Good step.'],
  ['Onde Grog springe dette trin over. Det kræve ben.', 'Evil Grog skip this step. It need legs.'],
  ['Throg sige, det er forkert. Så er det rigtigt.', 'Throg say this is wrong. So it is right.'],
  ['Grog imponeret. Du se stærk ud med den ske.', 'Grog impressed. You look strong with that spoon.'],
];
const BIG = ['Vent. Der være tal over femten. Grog bare læse, hvad der stå.', 'Wait. There is number over fifteen. Grog just read what it say.'];
const OFFERS = ['Tryk på 🏷️, så browser vise tilbud på vare. Grog kun lede i dine butikker. Du vælge dem nederst. Finde ikke ost? Tage anden ost. Ost være ost.', 'Tap 🏷️ and browser show offers on item. Grog only look in your stores. You choose them at bottom. Not find cheese? Take other cheese. Cheese is cheese.'];
const STORE_TALK = ['Grog kende REMA. Grog bare ikke kende tal bagefter.', 'Grog know REMA. Grog just not know number after.'];
const FINISH = ['FÆRDIG! Grog og mad være klar. BAWK!', 'DONE! Grog and food is ready. BAWK!'];

// One comment per step, never the same one twice within a dish.
function grogisms(r) {
  const used = new Set(); let f = Object.keys(GROG).indexOf(r.id); // each dish starts somewhere new
  return r.steps.map(([da]) => {
    const hit = REACT.find(x => !used.has(x) && x[0].test(da));
    if (hit) { used.add(hit); return hit[1]; }
    return FALLBACK[f++ % FALLBACK.length];
  });
}
// What is said out loud: the step word for word, wrapped in Grog.
function grogSpeech(r, i, l) {
  const step = r.steps[i][l], big = (step.match(/\d+/g) || []).some(n => +n > 15);
  return [i === 0 ? GROG[r.id][l] : '', big ? BIG[l] : '', step, grogisms(r)[i][l], i === r.steps.length - 1 ? FINISH[l] : ''].filter(Boolean).join(' ');
}
if (typeof module !== 'undefined') module.exports = { GROG, REACT, FALLBACK, grogisms, grogSpeech };
