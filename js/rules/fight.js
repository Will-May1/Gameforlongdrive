import { rand, pick } from './rng.js';
import { mods, might, maxHp } from './mods.js';
import { skill, BASICS } from '../data/skills.js';
import { PEOPLE } from '../data/people.js';
import { CREATURES, MAJORS, TRAITS, PLACES } from '../data/creatures.js';

const HALF_AGAIN = 1.5;
// The overall difficulty. Tuned with tools/simulate.js.
export const TUNE = { hp: 2.5, dmg: 1.75, majorHp: 2.6, majorDmg: 1.85, hpUp: 0.2, dmgUp: 0.1, first: 0.85 };

export const PATIENCE = { ordinary: 8, major: 12 };

export const companion = (state) => (state.with && state.party[state.with].alive ? state.party[state.with] : null);
const def = (e) => MAJORS[e.id] || CREATURES[e.id];
const trait = (e) => (e.trait ? TRAITS[e.trait] : {});

export function enemyName(e) {
  return def(e).name;
}

// spec: {id, trait?, level, place, major?}
export function startFight(state, spec) {
  const d = MAJORS[spec.id] || CREATURES[spec.id];
  const t = spec.trait ? TRAITS[spec.trait] : {};
  const up = MAJORS[spec.id] ? 0 : spec.level - 1;
  const major = !!MAJORS[spec.id];
  const hp = Math.round(d.hp * (major ? TUNE.majorHp : TUNE.hp) * (1 + TUNE.hpUp * up) * (1 + (t.hpPct || 0) / 100));
  state.fight = {
    spec, place: spec.place || 'road', turn: 1, over: null, log: [],
    enemy: {
      id: spec.id, trait: spec.trait || null, hp, maxHp: hp, block: t.startBlock || 0,
      power: (major ? TUNE.majorDmg : TUNE.dmg) * (1 + TUNE.dmgUp * up) * (spec.level === 1 ? TUNE.first : 1) * (1 + (t.dmgPct || 0) / 100), grow: 0,
      prone: 0, bleed: 0, burn: 0, exposed: 0, rot: 0, dread: 0, dreadMax: 3,
      stunned: false, halved: false, last: null, forced: null, move: null, target: 'you', ward: 0,
    },
    you: { block: 0, stamina: 3, bleed: 0, exposed: 0, shaken: 0, held: false, shrugged: false, face: t.face ? 2 : 0 },
    deaths: [], used: [], waits: {}, spent: [], abilityWait: 0, hold: false, companionBlock: 0, flensed: false, acts: 0,
  };
  const f = state.fight;
  const m = mods(state);
  if (m.startDread) addDread(f.enemy, m.startDread);
  f.you.stamina = staminaFor(state);
  chooseMove(state);
  return f;
}

function staminaFor(state) {
  const f = state.fight;
  const m = mods(state);
  let n = 3 - f.you.shaken - (f.you.face > 0 ? 1 : 0);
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
  const mv = moves[id];
  e.move = id;
  e.last = id;
  e.forced = null;
  e.ward = mv.ward ? Math.round(mv.ward * (MAJORS[e.id] ? 1 : 1 + 0.15 * (f.spec.level - 1))) : 0;
  e.target = mv.to || 'you';
  if (!mv.to && mv.d && !PLACES[f.place].narrow && roll < def(e).prey) e.target = 'with';
  if (!companion(state)) e.target = 'you';
}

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
    if (e.prone) dmg /= 2;
    dmg = Math.round(dmg);
  }
  const onYou = Math.floor(dmg * (f.you.exposed ? HALF_AGAIN : 1));
  return {
    name: mv.name, wait: mv.wait || null, dmg, onYou, hits: mv.d ? hits : 0, target: mv.d || mv.put ? e.target : null,
    put: mv.put || {}, block: mv.block || 0, heal: mv.heal || 0, grow: mv.grow || 0, ward: e.ward,
  };
}

function say(f, text) { f.log.push(text); }

function hurtEnemy(state, n) {
  const f = state.fight;
  const e = f.enemy;
  if (f.over || n <= 0) return 0;
  const blocked = Math.min(e.block, n);
  e.block -= blocked;
  const through = Math.min(n - blocked, e.hp);
  loseEnemy(state, through);
  return through;
}

function loseEnemy(state, n) {
  const f = state.fight;
  const e = f.enemy;
  if (f.over || n <= 0) return;
  const before = men(e);
  e.hp -= Math.min(n, e.hp);
  if (e.ward > 0) {
    e.ward = Math.max(0, e.ward - n);
    if (!e.ward && e.hp > 0) { e.stunned = true; e.forced = null; say(f, 'You stopped it in time.'); }
  }
  if (e.hp <= 0) enemyDies(state);
  else if (before > men(e)) say(f, men(e) === 1 ? 'Another man falls out of it. One left, and he is furious.' : 'A man falls out of it and lies still.');
}

function enemyDies(state) {
  const f = state.fight;
  const e = f.enemy;
  const t = trait(e);
  if (t.second && !e.halved) {
    e.halved = true;
    e.hp = Math.max(1, Math.round(e.maxHp * t.second));
    e.rot = 0; e.bleed = 0; e.burn = 0;
    say(f, 'It comes apart, and the other half gets up.');
    return;
  }
  e.hp = 0;
  f.over = 'won';
}

function addDread(e, n) {
  e.dread += n;
  if (e.dread >= e.dreadMax) {
    e.dread -= e.dreadMax;
    e.dreadMax += 1;
    e.stunned = true;
  }
}

function hurtYou(state, n, { blockable = true, lethal = true, blow = false } = {}) {
  const f = state.fight;
  const y = f.you;
  let left = n;
  if (blockable) {
    const b = Math.min(y.block, left);
    y.block -= b;
    left -= b;
  }
  if (left > 0 && blow && !y.shrugged && mods(state).shrug) {
    y.shrugged = true;
    say(f, 'The borrowed skin takes it instead of you.');
    return 0;
  }
  const floor = y.held || !lethal ? 1 : 0;
  left = Math.min(left, Math.max(0, state.hp - floor));
  state.hp -= left;
  return left;
}

function hurtCompanion(state, n) {
  const f = state.fight;
  const c = companion(state);
  if (!c) return 0;
  const b = Math.min(f.companionBlock, n);
  f.companionBlock -= b;
  const left = Math.min(n - b, c.hp);
  c.hp -= left;
  if (c.hp <= 0) {
    c.alive = false;
    c.how = f.spec.id;
    f.deaths.push(state.with);
    say(f, `${PEOPLE[state.with].name} is dead.`);
    state.with = null;
  }
  return left;
}

// The helpers a skill uses. With act = false they only work out the numbers.
function context(state, act) {
  const f = state.fight;
  const e = f ? f.enemy : null;
  const m = mods(state);
  const c = { f, landed: false };
  c.has = (k) => (e ? e[k] : 0);
  c.low = () => state.hp * 2 < maxHp(state);
  c.missing = () => Math.floor((maxHp(state) - state.hp) / 2);
  const deal = (n) => {
    const total = Math.floor(n * (e && e.exposed ? HALF_AGAIN : 1));
    if (!act) return total;
    c.landed = true;
    return hurtEnemy(state, total);
  };
  c.hit = (n, { times = 1, strike = false, marrow = false, multi = false } = {}) => {
    let v = n + might(state) + (strike ? m.strike : 0) + (marrow ? m.marrow : 0) + (e && e.prone ? m.proneHit : 0);
    v = Math.max(1, v) * times;
    if (m.flense && e && (e.prone || e.bleed) && !f.flensed && !multi) {
      v += m.flense;
      if (act) f.flensed = true;
    }
    return deal(v);
  };
  c.raw = (n, { marrow = false } = {}) => (n > 0 ? deal(n + (marrow ? m.marrow : 0)) : 0);
  c.put = (k, n) => {
    let v = n + (['bleed', 'burn', 'rot', 'exposed', 'dread'].includes(k) ? m[k] : 0);
    if (k === 'burn' && e && trait(e).burnHalf) v = Math.ceil(v / 2);
    if (!act || f.over) return v;
    if (k === 'prone') { if (!trait(e).noProne) e.prone = 1; } else if (k === 'exposed') e.exposed = Math.max(e.exposed, v);
    else if (k === 'dread') addDread(e, v);
    else e[k] += v;
    return v;
  };
  c.set = (k, n) => { if (!f.over) e[k] = n; };
  c.clear = (k) => { e[k] = 0; };
  c.stun = () => { e.stunned = true; };
  c.guard = (n, { brace = false } = {}) => {
    const v = Math.max(0, n + (brace ? m.brace : 0));
    if (act) f.you.block += v;
    return v;
  };
  c.guardOther = (n) => { if (companion(state)) f.companionBlock += n; };
  c.heal = (n) => {
    const v = Math.floor((n * (100 + m.healPct)) / 100);
    if (act) state.hp = Math.min(maxHp(state), state.hp + v);
    return v;
  };
  c.lose = (n) => {
    const v = Math.max(1, n + m.spend);
    if (act) {
      state.hp = Math.max(1, state.hp - v);
      if (m.spendBlock) f.you.block += v * m.spendBlock;
    }
    return v;
  };
  c.stamina = (n) => { f.you.stamina += n; };
  return c;
}

export const describe = (state, id) => skill(id).text(context(state, false));

function healthCost(state, id) {
  let cost = 0;
  const c = context(state, false);
  const lose = c.lose;
  c.lose = (n) => (cost = lose(n));
  skill(id).text(c);
  return cost;
}

// Why a skill can't be used now, or null when it can.
export function blockedBy(state, id) {
  const f = state.fight;
  const s = skill(id);
  if (!f || f.over) return 'The fight is over';
  if (!BASICS[id]) {
    if (f.spent.includes(id)) return 'Used up for this fight';
    if (f.waits[id]) return f.waits[id] === 1 ? 'Ready next turn' : `Ready in ${f.waits[id]} turns`;
    if (f.used.includes(id)) return 'Used this turn';
  }
  if (f.you.stamina < s.cost) return 'Not enough Stamina';
  if (healthCost(state, id) >= state.hp) return 'Not enough Health';
  return null;
}

export function useSkill(state, id) {
  const why = blockedBy(state, id);
  if (why) throw new Error(`${id}: ${why}`);
  const f = state.fight;
  const s = skill(id);
  f.you.stamina -= s.cost;
  if (!BASICS[id]) f.used.push(id);
  if (s.wait) f.waits[id] = s.wait;
  if (s.once) f.spent.push(id);
  f.acts += 1;
  if (s.school) state.schoolUse[s.school] += 1;
  const m = mods(state);
  const c = context(state, true);
  s.use(c);
  if (id === 'strike' && m.strikeBurn) c.put('burn', m.strikeBurn);
  const t = trait(f.enemy);
  if (t.thorn && c.landed) hurtYou(state, t.thorn, { blockable: false, lethal: false });
  const toll = def(f.enemy).toll;
  if (toll && f.acts >= 3 && !f.over) hurtYou(state, toll, { blockable: false, lethal: false });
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
  if (state.with === 'crane') {
    const n = f.you.bleed ? 12 : 8;
    f.you.bleed = 0;
    context(state, true).heal(n);
  } else if (state.with === 'bram') f.hold = true;
  else if (state.with === 'agnes') addDread(e, 2);
  else if (state.with === 'nettle') { if (!trait(e).noProne) e.prone = 1; e.rot += 4; }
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
}

function enemyMoves(state) {
  const f = state.fight;
  const e = f.enemy;
  const it = intent(state);
  const mv = def(e).moves[e.move];
  if (it.stunned) { say(f, 'It loses its move.'); return; }
  e.block = 0;
  if (e.bleed) {
    say(f, `It bleeds for ${Math.min(e.bleed, e.hp)}.`);
    const n = e.bleed;
    e.bleed -= 1;
    loseEnemy(state, n);
    if (f.over) return;
    if (e.stunned) { say(f, 'It loses its move.'); return; }
  }
  const wasExposed = f.you.exposed > 0;
  let taken = 0;
  let blocked = 0;
  if (it.hits) {
    for (let i = 0; i < it.hits; i++) {
      if (it.target === 'you' || it.target === 'both') {
        if (f.hold && companion(state)) {
          hurtCompanion(state, Math.ceil(it.onYou / 2));
        } else {
          const b = Math.min(f.you.block, it.onYou);
          blocked += b;
          taken += hurtYou(state, it.onYou, { blow: true });
        }
      }
      if (it.target === 'with' || it.target === 'both') {
        if (companion(state)) hurtCompanion(state, it.dmg);
      }
    }
    const who = f.hold ? `${PEOPLE.bram.short} takes the blow` : it.target === 'with' ? 'It goes for your companion' : taken ? `You lose ${taken}` : 'You lose nothing';
    say(f, `${it.name}. ${who}${blocked && !f.hold ? `, and block ${blocked}` : ''}.`);
    if (trait(e).leech && taken) e.hp = Math.min(e.maxHp, e.hp + Math.floor(taken * trait(e).leech));
    if (it.target !== 'with') f.hold = false;
  } else say(f, `${it.name}.`);
  if (it.block) e.block = it.block;
  if (it.heal) e.hp = Math.min(e.maxHp, e.hp + it.heal);
  if (it.grow) e.grow += it.grow;
  if (mv.next) e.forced = mv.next;
  if (wasExposed) f.you.exposed -= 1;
  if (it.target !== 'with') {
    for (const k in it.put) {
      if (k === 'bleed') f.you.bleed += it.put.bleed;
      else f.you[k] = Math.max(f.you[k], it.put[k]);
    }
  }
}

export function endTurn(state) {
  const f = state.fight;
  const e = f.enemy;
  if (f.over) throw new Error('The fight is over');
  f.log = [];
  if (companion(state)) {
    const n = PEOPLE[state.with].dmg + Math.floor(state.level / 3);
    say(f, `${PEOPLE[state.with].short} hits it for ${n}.`);
    hurtEnemy(state, n);
  }
  if (!f.over && e.burn) {
    say(f, `It burns for ${Math.min(e.burn, e.hp)}.`);
    const n = e.burn;
    e.burn = Math.floor(e.burn / 2);
    loseEnemy(state, n);
  }
  if (!f.over && f.you.bleed) {
    say(f, `You bleed for ${f.you.bleed}.`);
    hurtYou(state, f.you.bleed, { blockable: false });
    f.you.bleed -= 1;
  }
  if (!f.over && state.hp > 0) enemyMoves(state);
  if (!f.over && e.rot && e.rot >= e.hp) {
    say(f, 'The rot reaches the last of it.');
    enemyDies(state);
  }
  if (f.over) return;
  e.stunned = false;
  e.prone = 0;
  if (e.exposed) e.exposed -= 1;
  chooseMove(state);
  if (state.hp <= 0) { youFall(state); return; }
  f.turn += 1;
  // Nothing may go on for ever: from the eighth turn it hits harder every time.
  if (f.turn >= PATIENCE[f.spec.major ? 'major' : 'ordinary']) e.grow += 2;
  if (f.you.face) f.you.face -= 1;
  f.you.stamina = staminaFor(state);
  f.you.shaken = 0;
  f.you.block = 0;
  f.companionBlock = 0;
  f.you.held = false;
  f.used = [];
  f.acts = 0;
  f.flensed = false;
  if (f.abilityWait) f.abilityWait -= 1;
  for (const k in f.waits) { f.waits[k] -= 1; if (!f.waits[k]) delete f.waits[k]; }
}

// You are down. Whoever is with you gets you away, and lives only if they can
// withstand what it does next.
function youFall(state) {
  const f = state.fight;
  f.over = 'lost';
  const c = companion(state);
  if (!c) { f.cover = null; return; }
  const it = intent(state);
  const total = it.dmg * it.hits;
  const lives = c.hp > total;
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
  const copy = structuredClone(state);
  const before = copy.with;
  endTurn(copy);
  const f = copy.fight;
  const died = before && !copy.party[before].alive;
  return {
    youFall: f.over === 'lost', compDies: died ? before : null, covering: !!(f.cover && !f.cover.lives),
    wins: f.over === 'won', youLose: state.hp - copy.hp, compLoses: before ? state.party[before].hp - copy.party[before].hp : 0,
  };
}
