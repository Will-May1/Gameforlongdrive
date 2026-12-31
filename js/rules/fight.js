import { rand, pick } from './rng.js';
import { mods, maxHp, reasons } from './mods.js';
import { look, build, describeBuilt, shortBuilt, changeText } from './skills.js';
import { BASICS } from '../data/skills.js';
import { CONDITIONS } from '../data/schools.js';
import { PEOPLE, abilityOf, strength } from '../data/people.js';
import { WOUNDS } from '../data/items.js';
import { CREATURES, MAJORS, TRAITS, PLACES } from '../data/creatures.js';

const HALF_AGAIN = 1.5;
// The overall difficulty. Tuned with tools/simulate.js.
export const TUNE = { hp: 2.8, dmg: 2.2, majorHp: 3.6, majorDmg: 2.7, hpUp: 0.28, dmgUp: 0.1, first: 0.85, farHp: 0.13, farDmg: 0.09, late: 0.2 };

export const PATIENCE = { ordinary: 8, major: 12 };

export const companion = (state) => (state.with && state.party[state.with].alive ? state.party[state.with] : null);
const def = (e) => MAJORS[e.id] || CREATURES[e.id];
const trait = (e) => (e.trait ? TRAITS[e.trait] : {});

const HOLDS = 3;
export function enemyName(e) {
  return def(e).name;
}

// spec: {id, trait?, level, place, major?}
export function startFight(state, spec) {
  const d = MAJORS[spec.id] || CREATURES[spec.id];
  const t = spec.trait ? TRAITS[spec.trait] : {};
  // From level 10 on you grow more slowly, and so do they.
  const level = Math.min(spec.level, 10) + Math.max(0, spec.level - 10) * TUNE.late;
  const up = MAJORS[spec.id] ? 0 : level - 1;
  const major = !!MAJORS[spec.id];
  // Past level 6 you have more going on in a turn, so they do too.
  const far = major ? 0 : Math.max(0, level - 6);
  const hp = Math.round(d.hp * (major ? TUNE.majorHp : TUNE.hp) * (1 + TUNE.hpUp * up) * (1 + TUNE.farHp * far) * (1 + (t.hpPct || 0) / 100));
  state.fight = {
    spec, place: spec.place || 'road', turn: 1, over: null, log: [], record: [], now: -1,
    enemy: {
      id: spec.id, trait: spec.trait || null, hp, maxHp: hp, block: t.startBlock || d.carry || 0, press: 0, hold: 0, bags: 0, again: d.notyet ? d.notyet.times : 0, plan: null, called: null,
      power: (major ? TUNE.majorDmg : TUNE.dmg) * (1 + TUNE.dmgUp * up) * (1 + TUNE.farDmg * far) * (spec.level === 1 ? TUNE.first : 1) * (1 + (t.dmgPct || 0) / 100), grow: 0,
      prone: 0, bleed: 0, burn: 0, exposed: 0, rot: 0, sap: 0, dread: 0, dreadMax: 3 + (t.dreadUp || 0),
      stunned: false, halved: false, last: null, forced: null, move: null, target: 'you', ward: 0,
    },
    you: { block: 0, stamina: 3, edge: 0, barb: 0, breath: 0, bleed: 0, exposed: 0, shaken: 0, held: false, shrugged: false, face: t.face ? 2 : 0, plates: 0, fever: 0 },
    deaths: [], used: [], waits: {}, freed: [], practice: {}, stance: null, things: [], answers: [], stung: false, abilityWait: 0, hold: false, companionBlock: 0, flensed: false, acts: 0,
    before: [], told: null, gone: [], miles: 0, dealt: 0,
  };
  // It fights with what you brought.
  if (d.yours) state.fight.enemy.plan = state.equipped.length ? state.equipped.map((id) => ({ name: look(state, id).name, school: look(state, id).schools[0] })) : [{ name: 'Strike', school: 'butcher' }];
  const f = state.fight;
  const m = mods(state);
  if (m.startDread || m.startBleed || m.startExposed || m.startBlock) begin(f, 'you', 'Before it starts');
  if (m.startDread) addDread(f, m.startDread, reasons(state, 'startDread'));
  if (m.startBleed) context(state, true).put('bleed', m.startBleed);
  if (m.startExposed) context(state, true).put('exposed', m.startExposed);
  if (m.startBlock) context(state, true).guard(m.startBlock);
  if (m.earlyEdge) f.you.edge += m.earlyEdge;
  f.you.stamina = staminaFor(state);
  chooseMove(state);
  if (d.tells) f.told = prescribe(state);
  beginTurn(state);
  return f;
}

function staminaFor(state) {
  const f = state.fight;
  const m = mods(state);
  let n = 3 + f.you.breath - f.you.shaken - (f.you.face > 0 ? 1 : 0) - Math.floor((f.you.plates || 0) / 2);
  if (f.turn === 1) n += m.firstStamina;
  if (f.turn <= 2) n += m.earlyStamina;
  if (f.turn >= 5) n += m.lateStamina;
  return Math.max(1, n);
}

function chooseMove(state) {
  const f = state.fight;
  const e = f.enemy;
  const moves = def(e).moves;
  let id = e.forced;
  const roll = rand(state);
  const choice = pick(state, Object.keys(moves).filter((k) => !moves[k].only && k !== e.last));
  if (!id) id = choice;
  // Some take turns.
  if (def(e).order) { e.turns = (e.turns || 0) + 1; id = def(e).order[(e.turns - 1) % def(e).order.length]; }
  // Or take a leaf out of your book.
  if (e.plan) { e.turns = (e.turns || 0) + 1; const p = e.plan[(e.turns - 1) % e.plan.length]; id = p.school; e.called = p.name; }
  const mv = moves[id];
  e.move = id;
  e.last = id;
  e.forced = null;
  e.ward = mv.ward ? Math.round(mv.ward * (MAJORS[e.id] ? 1 : 1 + 0.15 * (f.spec.level - 1))) : 0;
  e.target = mv.to || 'you';
  if (!mv.to && mv.d && !PLACES[f.place].narrow && roll < def(e).prey) e.target = 'with';
  if (!companion(state)) e.target = 'you';
}

// The skill you're told not to use this turn.
function prescribe(state) {
  const f = state.fight;
  const can = state.equipped.filter((id) => !look(state, id).passive && id !== f.told);
  return can.length ? pick(state, can) : f.told || 'strike';
}
const moveName = (e) => e.called || def(e).moves[e.move].name;
// Two turns out, two turns in.
export const tideIn = (state) => !!def(state.fight.enemy).tide && Math.floor((state.fight.turn - 1) / 2) % 2 === 1;
const faster = (f) => (f.miles ? 1 + f.miles * (def(f.enemy).miles || 0) : 1);

export function men(e) {
  const n = def(e).men;
  return n ? Math.max(1, Math.ceil((e.hp / e.maxHp) * n)) : 0;
}

// What it is about to do, as shown to the player and as carried out.
export function intent(state) {
  const f = state.fight;
  const e = f.enemy;
  const mv = def(e).moves[e.move];
  if (e.stunned) return { name: "It can't move", stunned: true, dmg: 0, hits: 0, target: null, put: {} };
  const hits = mv.x === 'men' ? men(e) : mv.x || 1;
  let dmg = 0;
  if (mv.d) {
    dmg = mv.d * e.power + e.grow;
    if (def(e).men && men(e) === 1) dmg += 9;
    if (e.press) dmg += e.press / hits;
    dmg += (e.hold || 0) + (e.bags || 0) * (def(e).burden || 0);
    dmg *= faster(f);
    if (e.prone) dmg /= 2;
    dmg = Math.max(0, Math.round(dmg) - e.sap);
  }
  const onYou = Math.floor(dmg * (f.you.exposed ? HALF_AGAIN : 1));
  return {
    name: moveName(e), wait: mv.wait || null, dmg, onYou, hits: mv.d ? hits : 0, target: mv.d || mv.put ? e.target : null,
    put: mv.put || {}, block: mv.block || 0, heal: mv.heal || 0, grow: mv.grow || 0, ward: e.ward, swallow: !!mv.swallow,
  };
}

// f.log is the few words shown during the fight, about the last turn. f.record is everything:
// a list of {n: turn, w: 'you' | 'it' | 'with' | 'end', t: what was done, d: [what came of it]}.
function say(f, text) { f.log.push(text); }
function begin(f, who, title) {
  if (f.record) f.now = f.record.push({ n: f.turn, w: who, t: title, d: [] }) - 1;
}
// Text, or a function that makes it, so that nothing is worked out when nobody is keeping a record.
function note(f, text) {
  if (f.record && f.record[f.now]) f.record[f.now].d.push(typeof text === 'string' ? text : text());
}
const tell = (f, text) => { say(f, text); note(f, text); };
// "12 damage (5, +3 Edge, +4 Butcher's hook)"
const sum = (n, what, parts) => `${n} ${what}${parts.length > 1 ? ` (${parts.join(', ')})` : ''}`;
const and = (a) => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a.at(-1)}`);
const either = (list) => list.map((k) => CONDITIONS[k].name).join(' or ');

function hurtEnemy(state, n, parts = []) {
  const f = state.fight;
  const e = f.enemy;
  if (f.over || n <= 0) return 0;
  const blocked = Math.min(e.block, n);
  e.block -= blocked;
  const through = Math.min(n - blocked, e.hp);
  const broke = blocked && !e.block && def(e).carry;
  note(f, () => `${sum(n, 'damage', parts)}.${blocked ? ` Its block stops ${blocked}, and has ${e.block} left.` : ''} It has ${e.hp - through} left.`);
  loseEnemy(state, through);
  if (broke && !f.over && !e.stunned) { e.stunned = true; e.forced = null; tell(f, 'They drop the box.'); note(f, 'They lose their next move picking it up.'); }
  return through;
}

function loseEnemy(state, n) {
  const f = state.fight;
  const e = f.enemy;
  if (f.over || n <= 0) return;
  const before = men(e);
  e.hp -= Math.min(n, e.hp);
  f.dealt = (f.dealt || 0) + n;
  if (f.gone && f.gone.length && f.dealt >= def(e).coughs && e.hp > 0) { f.gone = []; tell(f, 'It coughs up everything it took from you.'); }
  if (e.ward > 0) {
    e.ward = Math.max(0, e.ward - n);
    if (!e.ward && e.hp > 0) { e.stunned = true; e.forced = null; tell(f, 'You stopped it in time.'); note(f, () => `It won't ${moveName(e).toLowerCase()} this turn.`); }
    else if (e.ward) note(f, () => `${e.ward} more this turn would stop its move.`);
  }
  if (e.hp <= 0) enemyDies(state);
  else if (before > men(e)) tell(f, men(e) === 1 ? 'Another man falls out of it. One left, and he is furious.' : 'A man falls out of it and lies still.');
}

function enemyDies(state) {
  const f = state.fight;
  const e = f.enemy;
  const t = trait(e);
  if (t.second && !e.halved) {
    e.halved = true;
    const shed = ['rot', 'bleed', 'burn'].filter((k) => e[k]).map((k) => `${CONDITIONS[k].name} ${e[k]}`);
    e.hp = Math.max(1, Math.round(e.maxHp * t.second));
    e.rot = 0; e.bleed = 0; e.burn = 0;
    tell(f, `It splits instead of dying.${shed.length ? ` Your ${and(shed)} went with the half that died.` : ' The other half gets up.'}`);
    note(f, () => `It has ${e.hp} now. It can't split again.`);
    return;
  }
  if (e.again) {
    const n = def(e).notyet;
    e.again -= 1;
    e.hp = n.hp;
    e.rot = 0;
    tell(f, "It ought to be over. It won't let it be.");
    note(f, () => `It gets up with ${n.hp} Health and no Rotting. It can do that ${e.again ? `${e.again} more ${e.again === 1 ? 'time' : 'times'}` : 'no more'}.`);
    context(state, true).heal(n.heal);
    return;
  }
  e.hp = 0;
  f.over = 'won';
  note(f, 'It dies.');
}

function addDread(f, n, why = []) {
  const e = f.enemy;
  e.dread += n;
  note(f, () => `${sum(`Dread ${n}`, 'added', ['', ...why]).replace('(, ', '(')}. It's at ${e.dread} of ${e.dreadMax}.`);
  if (e.dread >= e.dreadMax) {
    e.dread -= e.dreadMax;
    e.dreadMax += 1;
    e.stunned = true;
    note(f, () => `That fills it, so it loses its next move. It will take ${e.dreadMax} next time.`);
  }
}

function hurtYou(state, n, { blockable = true, lethal = true, blow = false, from = '' } = {}) {
  const f = state.fight;
  const y = f.you;
  let left = n;
  if (blockable) {
    const b = Math.min(y.block, left);
    y.block -= b;
    left -= b;
    if (b) note(f, () => `${from}Your block stops ${b} of ${n}, and has ${y.block} left.`);
  }
  if (left > 0 && blow && !y.shrugged && mods(state).shrug) {
    y.shrugged = true;
    tell(f, 'The borrowed skin takes it instead of you.');
    return 0;
  }
  const floor = y.held || !lethal ? 1 : 0;
  const meant = left;
  left = Math.min(left, Math.max(0, state.hp - floor));
  state.hp -= left;
  if (meant) note(f, () => `${blockable && n > meant ? '' : from}You lose ${left}. You have ${state.hp} left.${y.held && left < meant ? " You can't fall this turn." : ''}`);
  if (left > 0) sting(state);
  return left;
}

function hurtCompanion(state, n) {
  const f = state.fight;
  const c = companion(state);
  if (!c) return 0;
  const who = PEOPLE[state.with].short;
  const b = Math.min(f.companionBlock, n);
  f.companionBlock -= b;
  const left = Math.min(n - b, c.hp);
  c.hp -= left;
  note(f, () => `${b ? `Block stops ${b} of ${n}. ` : ''}${who} loses ${left}, and has ${c.hp} left.`);
  if (c.hp <= 0) {
    c.alive = false;
    c.how = f.spec.id;
    f.deaths.push(state.with);
    tell(f, `${PEOPLE[state.with].name} is dead.`);
    state.with = null;
  }
  return left;
}

// The helpers a skill acts through. With act = false they only work out the numbers.
function context(state, act) {
  const f = state.fight;
  const e = f ? f.enemy : null;
  const m = mods(state);
  const c = { f, landed: false };
  c.has = (k) => (e ? e[k] : 0);
  c.any = (list) => list.some((k) => c.has(k));
  c.low = () => state.hp * 2 < maxHp(state);
  c.missing = () => Math.floor((maxHp(state) - state.hp) / 2);
  const why = (k) => (act && f.record ? reasons(state, k) : []);
  const deal = (n, parts) => {
    const d = e ? def(e) : {};
    const tide = d.tide ? (tideIn(state) ? 0.5 : HALF_AGAIN) : 1;
    let total = Math.floor(n * (e && e.exposed ? HALF_AGAIN : 1) * tide * (f ? faster(f) : 1));
    const over = d.crowd && total > d.crowd;
    if (over) total = d.crowd;
    if (!act) return total;
    c.landed = true;
    const did = hurtEnemy(state, total, [...parts, ...(e.exposed ? ['×1.5 for Exposed'] : []), ...(tide !== 1 ? [`×${tide} for the tide`] : []), ...(f.miles ? [`×${faster(f).toFixed(1)} for the speed`] : []), ...(over ? [`no more than ${d.crowd} gets through`] : [])]);
    if (e.bags && total >= d.drops) dropBags(f);
    return did;
  };
  c.hit = (n, { times = 1, x = 1, strike = false, marrow = false } = {}) => {
    let v = n + (f ? f.you.edge : 0) + (strike ? m.strike : 0) + (marrow ? m.marrow : 0) + (e && e.prone ? m.proneHit : 0);
    const hide = (e && e.trait && TRAITS[e.trait].thick) || 0;
    v = Math.max(1, v - hide) * times;
    const parts = [`${n}`];
    if (act && f.record) {
      if (f.you.edge) parts.push(`+${f.you.edge} Edge`);
      if (strike) parts.push(...why('strike'));
      if (marrow) parts.push(...why('marrow'));
      if (e.prone) parts.push(...why('proneHit'));
      if (hide) parts.push(`-${hide} for its hide`);
      if (times > 1) parts.push(`×${times}`);
    }
    if (m.flense && e && (e.prone || e.bleed) && !f.flensed && x === 1) {
      v += m.flense;
      if (act) { f.flensed = true; parts.push(...why('flense')); }
    }
    return deal(v, parts);
  };
  c.raw = (n, { marrow = false, from = `${n}` } = {}) => (n > 0 ? deal(n + (marrow ? m.marrow : 0), marrow ? [from, ...why('marrow')] : [from]) : 0);
  c.put = (k, n) => {
    let v = n + (['bleed', 'burn', 'rot', 'exposed', 'dread'].includes(k) ? m[k] : 0);
    if (k === 'burn' && e && trait(e).burnHalf) v = Math.ceil(v / 2);
    if (k === 'bleed' && e && trait(e).bleedHalf) v = Math.ceil(v / 2);
    if (k === 'rot' && e && trait(e).rotHalf) v = Math.ceil(v / 2);
    if (!act || f.over) return v;
    if (k === 'prone') { knockDown(f); return v; }
    if (k === 'dread') { addDread(f, v, why('dread')); return v; }
    const had = e[k];
    e[k] = k === 'exposed' ? Math.max(had, v) : had + v;
    if (!f.record) return v;
    const parts = [`${n}`, ...why(k), ...(k === 'burn' && trait(e).burnHalf ? ['halved, wet through'] : []), ...(k === 'bleed' && trait(e).bleedHalf ? ['halved, hollow'] : []), ...(k === 'rot' && trait(e).rotHalf ? ['halved, salted'] : [])];
    const added = parts.length > 1 ? ` (${parts.join(', ')})` : '';
    if (k === 'exposed') note(f, had >= v ? `It was already Exposed for ${had === 1 ? 'a turn' : `${had} turns`}, so this adds nothing.` : `Exposed for ${v === 1 ? 'a turn' : `${v} turns`}${added}.`);
    else note(f, `${CONDITIONS[k].name} ${v}${added}.${had ? ` That makes ${e[k]}.` : ''}${k === 'rot' ? ` It takes ${e.hp} to kill it.` : ''}`);
    return v;
  };
  c.guard = (n, { brace = false } = {}) => {
    const v = Math.max(0, n + (brace ? m.brace : 0));
    if (act) { f.you.block += v; note(f, () => `${sum(`Block ${v}`, '', [`${n}`, ...(brace ? why('brace') : [])]).trim()}.${f.you.block > v ? ` That makes ${f.you.block}.` : ''}`.replace('  ', ' ')); }
    return v;
  };
  c.heal = (n) => {
    const v = Math.floor((n * (100 + m.healPct)) / 100);
    if (act && v > 0) {
      const had = state.hp;
      state.hp = Math.min(maxHp(state), state.hp + v);
      const cold = m.healPct ? ` (${n}, ${m.healPct}% for ${WOUNDS.cold.name.toLowerCase()})` : '';
      note(f, () => `You recover ${state.hp - had}${state.hp - had < v ? ` of ${v}, because you're full` : ''}${cold}. You have ${state.hp} now.`);
    }
    return v;
  };
  c.lose = (n) => {
    const v = Math.max(1, n + m.spend);
    if (act) {
      const had = state.hp;
      state.hp = Math.max(1, state.hp - v);
      note(f, () => `It costs you ${had - state.hp}${m.spend ? ` (${[n, ...why('spend')].join(', ')})` : ''}. You have ${state.hp} left.`);
      if (m.spendBlock) { f.you.block += v * m.spendBlock; note(f, () => `Block ${v * m.spendBlock} from being a Bonesetter.`); }
      sting(state);
    }
    return v;
  };
  return c;
}

function dropBags(f) {
  const e = f.enemy;
  if (!e.bags || f.over) return;
  e.bags = 0;
  tell(f, 'He drops the lot.');
  note(f, "His blows are back to what they were.");
}

function knockDown(f) {
  if (trait(f.enemy).noProne) { note(f, "It can't be knocked Prone. It has too many legs."); return; }
  f.enemy.prone = 1;
  note(f, "It's Prone. Its next blow does half damage.");
  dropBags(f);
}

// Carries out a skill's effects. `from` is the skill they belong to.
function carryOut(state, c, fx, from) {
  const f = state.fight;
  const e = f.enemy;
  for (const x of fx) {
    switch (x.k) {
      case 'hit':
        for (let i = 0; i < (x.x || 1); i++) {
          const on = x.if && c.any(x.if);
          if (x.if && !f.over) note(f, () => (on ? `It's ${either(x.if.filter((k) => e[k]))}, so this does ${x.by} times as much.` : `It isn't ${either(x.if)}, so there's nothing extra.`));
          const n = c.hit(x.n, { ...x, times: on ? x.by : 1 });
          if (x.feed) c.heal(Math.floor(n * x.feed));
        }
        break;
      case 'per': {
        const n = c.has(x.c);
        const name = CONDITIONS[x.c].name;
        if (!f.over) note(f, n ? `It has ${name} ${n}, so this does ${x.by} × ${n}${x.n ? ` + ${x.n}` : ''}.` : `It isn't ${name}, so ${x.n ? `this only does ${x.n}` : 'this does nothing'}.`);
        if (x.clear) { e[x.c] = 0; if (n) note(f, `That puts it out.`); }
        c.raw(x.by * n + x.n);
        break;
      }
      case 'missing': c.raw(c.missing() + x.n, { marrow: true, from: `${c.missing()} for the Health you've lost + ${x.n}` }); break;
      case 'block': c.guard(x.n, x); break;
      case 'both': { const n = c.any(x.if || []) ? Math.round(x.n * x.by) : x.n; c.guard(n); if (companion(state)) { f.companionBlock += n; note(f, () => `Block ${n} for ${PEOPLE[state.with].short} as well.`); } break; }
      case 'heal': c.heal(x.low && c.low() ? x.low : x.n); break;
      case 'lose': c.lose(x.n); break;
      case 'edge':
        // Edge that comes too late to use this turn is there for the next.
        if (f.ending) { f.you.keen = (f.you.keen || 0) + x.n; note(f, `Edge ${x.n}, for your next turn.`); break; }
        f.you.edge += x.n; note(f, `Edge ${x.n}. Your hits do ${f.you.edge} more this turn.`); break;
      case 'barb': f.you.barb += x.n; note(f, `Barbed ${x.n}. Each blow that lands on you costs it ${f.you.barb}.`); break;
      case 'breath': f.you.breath += x.n; note(f, `${x.n} more Stamina next turn.`); break;
      case 'stamina': f.you.stamina += x.n; note(f, `You gain ${x.n} Stamina. You have ${f.you.stamina}.`); break;
      case 'back': if (c.any(x.if)) f.you.stamina += x.n; note(f, () => (c.any(x.if) ? `It's ${either(x.if.filter((k) => e[k]))}, so you get ${x.n} Stamina back.` : `It isn't ${either(x.if)}, so you get no Stamina back.`)); break;
      case 'put': c.put(x.c, x.n); break;
      case 'double': if (!f.over) { e[x.c] *= 2; note(f, () => (e[x.c] ? `Its ${CONDITIONS[x.c].name} doubles, from ${e[x.c] / 2} to ${e[x.c]}.` : `It isn't ${CONDITIONS[x.c].name}, so there's nothing to double.`)); } break;
      case 'stun':
        // Once in three turns, whatever it's part of, or it would never move again.
        if (f.over || e.stunned) break;
        if (e.wary) { note(f, `It's wary. It won't lose another move to you for ${e.wary === 1 ? 'a turn' : `${e.wary} turns`}.`); break; }
        e.stunned = true; e.wary = 3; note(f, 'It loses the move it was about to make.'); break;
      case 'held':
        // Not for ever: three times in one fight, whatever it's part of.
        f.holds = (f.holds || 0) + 1;
        f.you.held = f.holds <= HOLDS || f.you.held;
        note(f, f.you.held ? `You can't fall below 1 Health this turn.${f.holds >= HOLDS ? " That won't work again in this fight." : ''}` : "You've done that three times in this fight, so you can fall this turn.");
        break;
      case 'stance': note(f, f.stance && f.stance.id !== from.id ? `You leave ${f.stance.name} to stand like this.` : 'You stand like this from now on.'); f.stance = { id: from.id, name: from.name, fx: x.fx }; carryOut(state, c, x.fx, from); break;
      case 'answer': f.answers.push({ name: from.name, fx: x.fx }); note(f, 'It waits to be attacked.'); break;
      case 'each': f.things.push({ name: from.name, left: x.left, fx: x.fx }); note(f, `It will act as each of your next ${x.left} turns ends.`); break;
      case 'later': f.things.push({ name: from.name, wait: x.left, left: 1, fx: x.fx }); note(f, x.left === 1 ? 'It arrives next turn.' : `It arrives in ${x.left} turns.`); break;
      case 'ifdead': if (f.over === 'won') carryOut(state, c, x.fx, from); break;
      default: break;                      // 'start' and 'hurt' are always on: see beginTurn and sting
    }
  }
}

function always(state, when) {
  const f = state.fight;
  for (const id of state.equipped) {
    if (f.gone && f.gone.includes(id)) continue;
    const s = look(state, id);
    for (const x of s.fx) {
      if (x.k !== when || f.over) continue;
      // This can happen in the middle of something else, which carries on afterwards.
      const was = f.now;
      begin(f, 'you', s.name);
      note(f, when === 'hurt' ? 'You lost Health for the first time this turn.' : 'Always on.');
      carryOut(state, context(state, true), x.fx, { id, name: s.name });
      f.now = was;
    }
  }
}

// The first time you lose Health in a turn.
function sting(state) {
  const f = state.fight;
  if (f.stung) return;
  f.stung = true;
  always(state, 'hurt');
}

function beginTurn(state) {
  const f = state.fight;
  f.stung = false;
  for (const id of state.equipped) if (look(state, id).passive && f.turn % 2) f.practice[id] = (f.practice[id] || 0) + 1;
  always(state, 'start');
  if (f.stance && !f.over) begin(f, 'you', f.stance.name);
  if (f.stance && !f.over) carryOut(state, context(state, true), f.stance.fx, f.stance);
}

export const describe = (state, id) => describeBuilt(look(state, id), context(state, false));
export const describeShort = (state, id) => shortBuilt(look(state, id), context(state, false));
export const describeKnown = (state, k) => describeBuilt(build(k), context(state, false));
export const describeChange = (state, spec) => changeText(spec, context(state, false));

function healthCost(state, s) {
  const c = context(state, false);
  return s.fx.reduce((t, x) => t + (x.k === 'lose' ? c.lose(x.n) : 0), 0);
}
export function staminaCost(state, id) {
  const s = look(state, id);
  const f = state.fight;
  if (f && f.turn === 1 && f.acts < mods(state).firstFree) return 0;
  if (s.first && f && !f.freed.includes(id)) return 0;
  return s.cost + (f && def(f.enemy).corrects && f.before.includes(id) ? 1 : 0);
}

// Why a skill can't be used now, or null when it can.
export function blockedBy(state, id) {
  const f = state.fight;
  const s = look(state, id);
  if (!f || f.over) return 'The fight is over';
  if (f.gone && f.gone.includes(id)) return 'Swallowed';
  if (s.passive) return 'Always on';
  if (!BASICS[id]) {
    if (f.waits[id]) return f.waits[id] === 1 ? 'Ready next turn' : `Ready in ${f.waits[id]} turns`;
    if (f.used.filter((x) => x === id).length >= (s.twice ? 2 : 1)) return 'Used this turn';
    if (f.stance && f.stance.id === id && s.fx.every((x) => ['stance', 'start', 'hurt'].includes(x.k))) return 'You already stand like this';
  }
  if (f.you.stamina < staminaCost(state, id)) return 'Not enough Stamina';
  if (healthCost(state, s) >= state.hp) return 'Not enough Health';
  return null;
}

export function useSkill(state, id) {
  const why = blockedBy(state, id);
  if (why) throw new Error(`${id}: ${why}`);
  const f = state.fight;
  const s = look(state, id);
  const gloved = f.turn === 1 && f.acts < mods(state).firstFree;
  f.you.stamina -= staminaCost(state, id);
  const freed = f.freed.length;
  if (s.first && !f.freed.includes(id)) f.freed.push(id);
  if (!f.used.includes(id)) f.practice[id] = (f.practice[id] || 0) + 1;
  f.used.push(id);
  if (s.wait) f.waits[id] = s.wait;
  f.acts += 1;
  for (const k of s.schools) state.schoolUse[k] += 1;
  const m = mods(state);
  const c = context(state, true);
  begin(f, 'you', s.name);
  if (s.first && f.freed.length > freed) note(f, 'Free the first time.');
  if (gloved && s.cost) note(f, 'Free, for the white gloves.');
  carryOut(state, c, s.fx, { id, name: s.name });
  if (id === 'strike' && m.strikeBurn) c.put('burn', m.strikeBurn);
  if (id === 'strike' && m.strikeSap) c.put('sap', m.strikeSap);
  if (id === 'strike' && f.you.plates) { f.you.plates -= 1; note(f, `One plate goes back. You have ${f.you.plates || 'none'} left in front of you.`); }
  if (id === 'brace' && f.you.fever) { const had = f.you.fever; f.you.fever = Math.max(0, had - def(f.enemy).cools); note(f, `You keep still. Your fever comes down from ${had} to ${f.you.fever}.`); }
  if (f.told === id && !f.over) hurtYou(state, def(f.enemy).tells, { blockable: false, lethal: false, from: 'You were told not to do that. ' });
  const t = trait(f.enemy);
  if (t.thorn && c.landed) hurtYou(state, t.thorn, { blockable: false, lethal: false, from: "It's full of nails. " });
  const toll = def(f.enemy).toll;
  if (toll && f.acts >= 3 && !f.over) hurtYou(state, toll, { blockable: false, lethal: false, from: `He charges for this. It's action ${f.acts} this turn. ` });
}

export function abilityBlockedBy(state) {
  const f = state.fight;
  if (!companion(state)) return 'You are alone';
  if (f.over) return 'The fight is over';
  if (f.abilityWait) return f.abilityWait === 1 ? 'Ready next turn' : `Ready in ${f.abilityWait} turns`;
  return null;
}

export function useAbility(state) {
  const why = abilityBlockedBy(state);
  if (why) throw new Error(why);
  const f = state.fight;
  const e = f.enemy;
  const up = strength(state);
  const { better } = abilityOf(state, state.with);
  begin(f, 'with', `${PEOPLE[state.with].short}: ${PEOPLE[state.with].ability.name}`);
  if (state.with === 'crane') {
    if (f.you.bleed) note(f, `Your Bleeding ${f.you.bleed} stops.`);
    const n = (f.you.bleed ? 12 : 8) + up;
    f.you.bleed = 0;
    context(state, true).heal(n);
    if (better) context(state, true).guard(12);
  } else if (state.with === 'bram') { f.hold = true; note(f, `He will take the next blow meant for you, at ${better ? 'a quarter' : 'half'} damage.`); }
  else if (state.with === 'agnes') { addDread(f, 2); if (better) context(state, true).put('exposed', 2); }
  else if (state.with === 'nettle') { knockDown(f); const n = (4 + up) * (better ? 2 : 1); e.rot += n; note(f, `Rotting ${n}. That makes ${e.rot}. It takes ${e.hp} to kill it.`); }
  else if (state.with === 'tamsin') { context(state, true).put('burn', 6 + Math.floor(up / 2)); context(state, true).put('exposed', 2); if (better) context(state, true).put('sap', 12); }
  if (mods(state).compStamina) { f.you.stamina += mods(state).compStamina; note(f, `You get ${mods(state).compStamina} Stamina back, for the locket.`); }
  f.abilityWait = Math.max(1, PEOPLE[state.with].ability.wait + mods(state).compWait);
}

export function canStepIn(state) {
  const f = state.fight;
  return !f.over && f.enemy.target === 'with' && !f.enemy.stunned && !!companion(state) && f.you.stamina >= 1;
}
export function stepIn(state) {
  if (!canStepIn(state)) throw new Error("You can't step in now");
  state.fight.you.stamina -= 1;
  state.fight.enemy.target = 'you';
  begin(state.fight, 'you', 'Step in front');
  note(state.fight, `The blow meant for ${PEOPLE[state.with].short} will come to you.`);
}

function enemyMoves(state) {
  const f = state.fight;
  const e = f.enemy;
  const it = intent(state);
  const mv = def(e).moves[e.move];
  if (it.stunned) { missesMove(f); return; }
  const carries = def(e).carry;
  if (e.block && !carries) { begin(f, 'it', 'Drops its guard'); note(f, `The ${e.block} it had left to block with is gone.`); }
  if (!carries) e.block = 0;
  if (e.bleed) {
    say(f, `It bleeds for ${Math.min(e.bleed, e.hp)}.`);
    const n = e.bleed;
    e.bleed -= 1;
    begin(f, 'it', 'Bleeds as it moves');
    note(f, `It loses ${Math.min(n, e.hp)}. It has ${Math.max(0, e.hp - n)} left. Bleeding falls to ${e.bleed}.`);
    loseEnemy(state, n);
    if (f.over) return;
    if (e.stunned) { missesMove(f); return; }
  }
  begin(f, 'it', it.name);
  if (it.hits) note(f, () => blowSum(state, mv, it));
  const wasExposed = f.you.exposed > 0;
  let taken = 0;
  let blocked = 0;
  let struck = false;
  if (it.hits) {
    for (let i = 0; i < it.hits && !f.over; i++) {
      if (it.target === 'you' || it.target === 'both') {
        if (f.hold && companion(state)) {
          const share = Math.ceil(it.onYou / (abilityOf(state, 'bram').better ? 4 : 2));
          note(f, () => `${PEOPLE[state.with].short} takes it for you, at ${share * 3 < it.onYou ? 'a quarter' : 'half'}: ${share}.`);
          hurtCompanion(state, share);
        } else {
          const b = Math.min(f.you.block, it.onYou);
          blocked += b;
          taken += hurtYou(state, it.onYou, { blow: true });
          if (f.you.barb) { note(f, () => `You're Barbed, so it loses ${Math.min(f.you.barb, e.hp)}. It has ${Math.max(0, e.hp - f.you.barb)} left.`); loseEnemy(state, f.you.barb); }
          struck = true;
        }
      }
      if (it.target === 'with' || it.target === 'both') {
        if (companion(state)) hurtCompanion(state, it.dmg);
      }
    }
    const who = f.hold ? `${PEOPLE.bram.short} takes the blow` : it.target === 'with' ? 'It goes for your companion' : taken ? `You lose ${taken}` : 'You lose nothing';
    say(f, `${it.name}. ${who}${blocked && !f.hold ? `, and block ${blocked}` : ''}.`);
    if (trait(e).leech && taken && !f.over) { e.hp = Math.min(e.maxHp, e.hp + Math.floor(taken * trait(e).leech)); note(f, () => `It's hungry, so it recovers half of what it took. It has ${e.hp} now.`); }
    if (it.target !== 'with') f.hold = false;
    if (struck) {
      for (const a of f.answers) if (!f.over) { say(f, `${a.name} answers.`); const was = f.now; begin(f, 'you', `${a.name} answers`); carryOut(state, context(state, true), a.fx, a); f.now = was; }
    }
    if (f.over) return;
  } else say(f, `${it.name}.`);
  if (it.block) {
    e.block = (carries ? e.block : 0) + it.block;
    note(f, carries ? `They take up ${it.block} more block. That makes ${e.block}, and it stays until you break it.` : `It will block ${it.block}, until it next moves.`);
  }
  if (trait(e).regen) { const had = e.hp; e.hp = Math.min(e.maxHp, e.hp + trait(e).regen); note(f, `It's looked after, so it recovers ${e.hp - had}. It has ${e.hp} now.`); }
  if (it.heal) { const had = e.hp; e.hp = Math.min(e.maxHp, e.hp + it.heal); note(f, `It recovers ${e.hp - had}. It has ${e.hp} now.`); }
  if (it.grow) { e.grow += it.grow; note(f, `All its damage goes up by ${it.grow} from now on.`); }
  if (mv.next) e.forced = mv.next;
  if (it.swallow) swallow(state);
  const d = def(e);
  if (d.courses) { f.you.plates += 1; note(f, `Another plate is put in front of you. That's ${f.you.plates}.`); }
  if (d.burden) { e.bags += 1; note(f, `He picks up another bag. That's ${e.bags}, so every blow does ${e.bags * d.burden} more.`); }
  if (d.fever) { f.you.fever += d.fever; note(f, `Your fever goes up to ${f.you.fever}.`); }
  if (d.clings && it.hits && it.target !== 'with') {
    if (taken) { e.hold += d.clings; note(f, `She has a better hold on you. Every blow does ${e.hold} more.`); }
    else if (e.hold) { e.hold = 0; tell(f, 'She loses her hold on you.'); }
  }
  if (trait(e).heats) { e.grow += trait(e).heats; note(f, `It's feverish. All its damage goes up by ${trait(e).heats}.`); }
  e.press = 0;
  if (wasExposed) f.you.exposed -= 1;
  if (it.target !== 'with') {
    for (const k in it.put) {
      if (k === 'bleed') f.you.bleed += it.put.bleed;
      else f.you[k] = Math.max(f.you[k], it.put[k]);
      note(f, k === 'shaken' ? "You're Shaken. 1 less Stamina next turn." : `You're ${CONDITIONS[k].name} ${f.you[k]}.`);
    }
  }
}

// One of the things you know how to do is gone, until you make it cough.
function swallow(state) {
  const f = state.fight;
  const left = state.equipped.filter((id) => !f.gone.includes(id));
  if (!left.length) { note(f, "There's nothing left of yours for it to swallow."); return; }
  const id = pick(state, left);
  f.gone = [...f.gone, id];
  tell(f, `It swallows ${look(state, id).name}.`);
  note(f, `You can't use that again until you do ${def(f.enemy).coughs} damage to it in one turn.`);
}

function missesMove(f) {
  say(f, 'It loses its move.');
  begin(f, 'it', "It can't move");
  note(f, `It was going to: ${moveName(f.enemy)}.`);
}
// How a blow came to be as hard as it is.
function blowSum(state, mv, it) {
  const f = state.fight;
  const e = f.enemy;
  const last = def(e).men && men(e) === 1;
  const parts = [`${Math.round(mv.d * e.power + e.grow + (last ? 9 : 0))}`];
  if (e.hold) parts.push(`+${e.hold} from her hold on you`);
  if (e.bags) parts.push(`+${e.bags * def(e).burden} for what he's carrying`);
  if (f.miles) parts.push(`×${faster(f).toFixed(1)} for the speed`);
  if (e.prone) parts.push('halved for Prone');
  if (e.sap) parts.push(`-${e.sap} Sapped`);
  if (e.press) parts.splice(1, 0, `+${Math.round(e.press / it.hits)} from your own block`);
  const you = it.target !== 'with' && f.you.exposed;
  if (you) parts.push("×1.5 because you're Exposed");
  return `${it.hits > 1 ? `${it.hits} blows of ` : ''}${sum(you ? it.onYou : it.dmg, 'damage', parts)}${it.target === 'with' ? `, aimed at ${PEOPLE[state.with].short}` : it.target === 'both' && companion(state) ? `, to you and ${PEOPLE[state.with].short}` : ''}.`;
}

export function endTurn(state) {
  const f = state.fight;
  const e = f.enemy;
  if (f.over) throw new Error('The fight is over');
  f.log = [];
  f.ending = true;
  if (companion(state)) {
    const n = PEOPLE[state.with].dmg + Math.floor(state.level / 3);
    say(f, `${PEOPLE[state.with].short} hits it for ${n}.`);
    begin(f, 'with', `${PEOPLE[state.with].short} attacks`);
    hurtEnemy(state, n);
  }
  for (const t of [...f.things]) {
    if (f.over) break;
    if (t.wait && (t.wait -= 1)) continue;
    say(f, `${t.name}.`);
    begin(f, 'you', t.name);
    carryOut(state, context(state, true), t.fx, t);
    t.left -= 1;
  }
  f.things = f.things.filter((t) => t.left > 0);
  if (!f.over && e.burn) {
    say(f, `It burns for ${Math.min(e.burn, e.hp)}.`);
    const n = e.burn;
    e.burn = Math.floor(e.burn / 2);
    begin(f, 'it', 'Burns');
    note(f, `It loses ${Math.min(n, e.hp)}. It has ${Math.max(0, e.hp - n)} left. Burning falls to ${e.burn}.`);
    loseEnemy(state, n);
  }
  if (!f.over && f.you.bleed) {
    say(f, `You bleed for ${f.you.bleed}.`);
    begin(f, 'you', 'You bleed');
    hurtYou(state, f.you.bleed, { blockable: false });
    f.you.bleed -= 1;
    note(f, `Bleeding falls to ${f.you.bleed}.`);
  }
  if (!f.over && f.you.fever && state.hp > 0) {
    say(f, `The fever takes ${f.you.fever}.`);
    begin(f, 'you', 'Your fever');
    hurtYou(state, f.you.fever, { blockable: false });
  }
  if (!f.over && state.hp > 0) enemyMoves(state);
  if (!f.over && e.rot) {
    begin(f, 'it', 'Rots');
    if (e.rot >= e.hp) {
      say(f, 'The rot reaches the last of it.');
      note(f, `Rotting ${e.rot} has reached its ${e.hp} Health.`);
      enemyDies(state);
    } else note(f, `Rotting ${e.rot}, and it still has ${e.hp} Health. Not yet.`);
  }
  if (f.over) return;
  // What you didn't use goes on the scales.
  if (def(e).weighs) {
    e.press = Math.floor(f.you.block * def(e).weighs);
    if (e.press) { begin(f, 'it', 'Weighs what you have left'); tell(f, `He puts your spare block on the scales. ${e.press} more on his next blow.`); }
  }
  turnEnds(state);
  e.stunned = false;
  if (e.wary) e.wary -= 1;
  e.prone = 0;
  e.sap = 0;
  if (e.exposed) e.exposed -= 1;
  chooseMove(state);
  if (state.hp <= 0) { youFall(state); return; }
  f.turn += 1;
  f.before = [...new Set(f.used)];
  f.dealt = 0;
  const d = def(e);
  if (d.miles) { f.miles += 1; note(f, `Another mile. Everything you both do does ${Math.round(f.miles * d.miles * 100)}% more damage.`); }
  if (d.tide && f.turn % 2) tell(f, tideIn(state) ? 'The tide comes in.' : 'The tide goes out.');
  if (d.tells) { f.told = prescribe(state); note(f, `He writes down: not ${look(state, f.told).name}.`); }
  // Nothing may go on for ever: from the eighth turn it hits harder every time.
  if (f.turn >= PATIENCE[f.spec.major ? 'major' : 'ordinary']) { e.grow += 2; note(f, 'It loses patience. All its damage goes up by 2.'); }
  if (f.you.face) f.you.face -= 1;
  f.you.stamina = staminaFor(state);
  if (f.you.stamina !== 3) {
    note(f, () => `You have ${f.you.stamina} Stamina next (${['3', f.you.breath && `+${f.you.breath} Breath`, f.you.shaken && `-${f.you.shaken} Shaken`, f.you.face > 0 && '-1 for the face it wears', f.you.plates > 1 && `-${Math.floor(f.you.plates / 2)} for what's on your plate`, ...(f.turn <= 2 ? reasons(state, 'earlyStamina') : []), ...(f.turn >= 5 ? reasons(state, 'lateStamina') : [])].filter(Boolean).join(', ')}).`);
  }
  const keep = Math.floor((f.you.block * mods(state).keepBlock) / 100);
  f.you.shaken = 0;
  f.you.breath = 0;
  f.you.edge = (f.you.keen || 0) + (f.turn <= 2 ? mods(state).earlyEdge : 0);
  f.you.keen = 0;
  f.ending = false;
  f.you.barb = 0;
  f.you.block = keep;
  f.answers = [];
  f.companionBlock = 0;
  f.you.held = false;
  f.used = [];
  f.acts = 0;
  f.flensed = false;
  if (f.abilityWait) f.abilityWait -= 1;
  for (const k in f.waits) { f.waits[k] -= 1; if (!f.waits[k]) delete f.waits[k]; }
  beginTurn(state);
}

// What wears off.
function turnEnds(state) {
  const f = state.fight;
  const e = f.enemy;
  begin(f, 'end', 'The turn ends');
  if (e.prone) note(f, 'It gets up.');
  if (e.sap) note(f, `Its Sapped ${e.sap} wears off.`);
  if (e.exposed) note(f, e.exposed > 1 ? `Exposed has ${e.exposed - 1} left.` : 'It is no longer Exposed.');
  if (state.hp <= 0) return;
  if (f.you.stamina) note(f, `You had ${f.you.stamina} Stamina left over.`);
  if (f.you.block) {
    const stays = Math.floor((f.you.block * mods(state).keepBlock) / 100);
    note(f, stays ? `You keep ${stays} of the ${f.you.block} you had left to block with.` : `The ${f.you.block} you had left to block with is gone.`);
  }
}

// You are down. Whoever is with you gets you away, and lives only if they can
// withstand what it does next.
function youFall(state) {
  const f = state.fight;
  f.over = 'lost';
  const c = companion(state);
  begin(f, 'you', 'You fall');
  if (!c) { f.cover = null; return; }
  const it = intent(state);
  const total = it.dmg * it.hits;
  const lives = c.hp > total;
  note(f, () => `${PEOPLE[state.with].short} gets you away. ${it.hits ? `${it.name} does ${total}, and ${PEOPLE[state.with].short} had ${c.hp}` : 'It does nothing to stop that'}. ${PEOPLE[state.with].short} ${lives ? 'lives' : 'dies'}.`);
  f.cover = { id: state.with, lives, dmg: total, move: it.name, hp: c.hp };
  if (lives) c.hp -= total;
  else {
    c.alive = false;
    c.hp = 0;
    c.how = f.spec.id;
    c.covering = true;
    state.with = null;
  }
}

// Plays the end of this turn on a copy, so the app can warn before anybody dies.
export function forecast(state) {
  const copy = structuredClone({ ...state, fight: { ...state.fight, record: null } });
  const before = copy.with;
  endTurn(copy);
  const f = copy.fight;
  const died = before && !copy.party[before].alive;
  return {
    youFall: f.over === 'lost', compDies: died ? before : null, covering: !!(f.cover && !f.cover.lives),
    wins: f.over === 'won', youLose: state.hp - copy.hp, compLoses: before ? state.party[before].hp - copy.party[before].hp : 0,
  };
}

// What the bigger enemies keep count of, as words and numbers for the screen: [whose, name, number].
export function counts(state) {
  const f = state.fight;
  const e = f.enemy;
  const d = def(e);
  const out = [];
  if (e.wary && !e.stunned) out.push(['it', 'Wary', e.wary]);
  if (d.tide) out.push(['it', tideIn(state) ? 'The tide is in' : 'The tide is out', null]);
  if (d.clings && e.hold) out.push(['it', 'Her hold', e.hold]);
  if (d.burden && e.bags) out.push(['it', 'Bags', e.bags]);
  if (d.notyet) out.push(['it', 'Not yet', e.again]);
  if (d.miles && f.miles) out.push(['it', 'Miles', f.miles]);
  if (d.courses && f.you.plates) out.push(['you', 'Plates', f.you.plates]);
  if (d.fever && f.you.fever) out.push(['you', 'Fever', f.you.fever]);
  if (d.tells && f.told) out.push(['you', `Told not to: ${look(state, f.told).name}`, null]);
  if (f.gone && f.gone.length) out.push(['you', 'Swallowed', f.gone.length]);
  return out;
}
