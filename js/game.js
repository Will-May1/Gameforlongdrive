import { startFight, useSkill, useAbility, stepIn, canStepIn, endTurn, blockedBy, abilityBlockedBy } from './rules/fight.js';
import { maxHp, mods } from './rules/mods.js';
import { rollEncounter } from './rules/encounter.js';
import * as P from './rules/progress.js';
import { PEOPLE, IDS, companionHp } from './data/people.js';
import { CREATURES, MAJORS } from './data/creatures.js';
import { CLUES } from './data/clues.js';
import { look, fresh, canMerge, choicesDue, partsFor, count } from './rules/skills.js';
import { check } from './story/compile.js';
import { scenes, episode } from './story/index.js';

export const SAVE_VERSION = 4;
// Lets the tests see which scenes a playthrough went through.
export const trace = { scene: null };

// Somebody you haven't met. Neither alive nor dead, as far as the story knows.
export const notYet = () => ({ alive: false, hp: 0, trust: 0, away: true });

export function newGame(seed) {
  const state = {
    v: SAVE_VERSION, episode: 1, rng: seed | 0, level: 1, xp: 0, hp: 40, skills: [], equipped: [], know: { strike: fresh('strike'), brace: fresh('brace') }, made: 0,
    schoolUse: { butcher: 0, lantern: 0, grave: 0, marrow: 0 }, cls: null, vow: null, habit: null, nature: null, ending: null,
    gear: { weapon: null, coat: null, charm: null }, bag: [], lost: [], wounds: [],
    party: Object.fromEntries(IDS.map((id) => [id, PEOPLE[id].joins ? notYet() : { alive: true, hp: PEOPLE[id].hp, trust: 0 }])),
    with: null, flags: {}, clues: [], chosen: {}, recap: '', art: null, restUsed: false,
    at: { scene: episode(1).start, pc: 0 }, last: { fight: null, said: null }, todo: [], screen: null, fight: null,
    past: [], recent: [], stats: { fights: 0, won: 0, lost: 0, hunts: 0 }, before: { won: 0, lost: 0 },
  };
  run(state);
  return state;
}

// What a condition in the script refers to.
export function lookup(state, name) {
  const [a, b] = name.split('.');
  if (b !== undefined) {
    if (a === 'alive') return state.party[b].alive;
    if (a === 'dead') return !state.party[b].alive && !state.party[b].away;
    if (a === 'with') return state.with === b;
    if (a === 'trust') return state.party[b].trust;
    if (a === 'clue') return state.clues.includes(b);
    if (a === 'knows') return state.skills.some((id) => look(state, id).bases.includes(b));
    if (a === 'school') return state.skills.some((id) => look(state, id).schools.includes(b));
    if (a === 'class') return state.cls === b;
    // How somebody was lost. A person who's been copied can be lost and aboard at once.
    const p = state.party[b];
    const copied = p && p.alive && state.flags[`copy_${b}`];
    if (a === 'kept') return copied ? !!(state.flags[`taken_${b}`] || (state.flags.let_go && state.flags[`leaving_${b}`])) : !p.alive && ['host', 'let'].includes(p.how);
    if (a === 'boxed') return !p.alive && p.how === 'bearers';
    if (a === 'given') return copied ? !!state.flags[`gave_${b}`] : !p.alive && p.how === 'given';
    if (a === 'stayed') return !p.alive && ['stayed', 'home', 'dug', 'ward'].includes(p.how);
    throw new Error(`Unknown condition ${name}`);
  }
  if (name === 'won') return state.last.fight === 'won';
  if (name === 'lost') return state.last.fight === 'lost';
  if (name === 'right' || name === 'wrong' || name === 'quiet') return state.last.said === name;
  if (name === 'alone') return !state.with;
  if (name === 'living') return IDS.filter((id) => state.party[id].alive).length;
  if (name === 'wounded') return state.wounds.length > 0;
  return state.flags[name] || false;
}
const holds = (state, cond) => check(cond, (n) => lookup(state, n));

const named = (args) => Object.fromEntries(args.filter((a) => a.includes('=')).map((a) => a.split('=')));
const available = (state, c) => !(c.once && state.chosen[c.key]) && (!c.need || holds(state, c.need)) && (!c.when || holds(state, c.when));

function kill(state, id, how) {
  const p = state.party[id];
  p.alive = false;
  p.hp = 0;
  p.how = how;
  if (state.with === id) state.with = null;
}
const least = (state) => IDS.filter((x) => state.party[x].alive).sort((a, b) => state.party[a].trust - state.party[b].trust)[0];

// The next episode, if there is one and this one is over.
export const nextEpisode = (state) => (state.screen.type === 'end' && !state.ending ? episode(state.episode + 1) : null);
function startEpisode(state, e) {
  state.episode = e.n;
  state.before = { won: state.stats.won, lost: state.stats.lost };
  state.restUsed = false;
  P.healAll(state);
  state.at = { scene: e.start, pc: 0 };
  run(state);
}

// Runs the script until the player has something to read or decide.
function run(state) {
  let page = null;
  const show = (extra) => { state.screen = { type: 'story', art: state.art, paras: page || [], shown: 1, choices: null, ...extra }; remember(state); };
  for (let guard = 0; guard < 2000; guard++) {
    const ops = scenes[state.at.scene];
    if (state.at.pc === 0 && trace.scene) trace.scene(state.at.scene);
    const o = ops[state.at.pc];
    if (!o) throw new Error(`Ran off the end of ${state.at.scene}`);
    // Anything other than more text first lets the player finish the page.
    const stops = o.op === 'page' || o.op === 'art' || (o.op === 'do' && ['major', 'ordinary', 'hunt', 'coach', 'first', 'confront', 'xp', 'end'].includes(o.cmd));
    if (stops && page) return show();
    state.at.pc += 1;
    if (o.op === 'p') (page ||= []).push({ text: o.text.replace('%won%', () => count(state.stats.won)), ...(o.kind && { kind: o.kind }) });
    else if (o.op === 'art') state.art = o.name;
    else if (o.op === 'jump') state.at = { scene: o.to, pc: 0 };
    else if (o.op === 'unless') { if (!holds(state, o.cond)) state.at.pc = o.to; } else if (o.op === 'skip') state.at.pc = o.to;
    else if (o.op === 'choice') {
      const all = [];
      for (let pc = state.at.pc - 1; ops[pc].op === 'choice'; pc++) {
        if (available(state, ops[pc])) all.push({ text: ops[pc].text, to: ops[pc].to, key: ops[pc].key, tag: ops[pc].tag || null });
      }
      if (!all.length) throw new Error(`Nothing to choose in ${state.at.scene}`);
      // A page break with nothing after it but choices: put them under the text just read.
      const last = state.screen;
      if (!page && last && last.type === 'story' && !last.choices && last.paras.length) { state.screen = { ...last, choices: all }; return undefined; }
      return show({ choices: all });
    } else if (o.op === 'do') {
      if (command(state, o)) return undefined;
    }
  }
  throw new Error(`The story is going round in circles at ${state.at.scene}`);
}

// Carries out one command. Returns true when it opened another screen.
function command(state, { cmd, args }) {
  const o = named(args);
  switch (cmd) {
    case 'set': state.flags[args[0]] = true; return false;
    case 'unset': delete state.flags[args[0]]; return false;
    case 'trust': { const p = state.party[args[0]]; p.trust = Math.max(-3, Math.min(4, p.trust + +args[1])); return false; }
    case 'clue': if (!state.clues.includes(args[0])) state.clues.push(args[0]); return false;
    case 'item': P.giveItem(state, args[0]); return false;
    case 'recap': state.recap = args.join(' '); return false;
    case 'newstop': state.restUsed = false; return false;
    case 'heal': P.healAll(state); return false;
    case 'kill': kill(state, args[0], args[1] || 'story'); return false;
    // Whoever trusts you least is the one who's lost.
    case 'takeleast': {
      const id = least(state);
      if (id) { kill(state, id, args[0]); state.flags[`taken_${id}`] = true; }
      return false;
    }
    // Whoever trusts you least is the one who's accused.
    case 'blame': { const id = least(state); if (id) state.flags[`blamed_${id}`] = true; return false; }
    case 'join': state.party[args[0]] = { alive: true, hp: companionHp(args[0], state.level), trust: 0 }; return false;
    case 'revive': state.party[args[0]] = { alive: true, hp: companionHp(args[0], state.level), trust: 1 }; return false;
    // The last wound taken is sewn up.
    case 'mend': state.wounds.pop(); state.hp = maxHp(state); return false;
    case 'xp': {
      reward(state, +args[0]);
      if (!state.todo.length) return false;
      carryOn(state);
      return true;
    }
    case 'wound': if (!state.wounds.includes(args[0])) state.wounds.push(args[0]); state.hp = Math.min(state.hp, maxHp(state)); return false;
    case 'hurt': state.hp = Math.max(1, state.hp - +args[0]); return false;
    case 'first': state.screen = { type: 'level', first: true, offers: Object.values(P.firstOffers(state)) }; return true;
    case 'confront': state.screen = { type: 'confront', who: args[0], right: o.right.split(',') }; return true;
    case 'coach': state.screen = { type: 'coach', leave: args.join(' ') || 'Go on' }; return true;
    // With a name, it's the end of the story and not only of an episode.
    case 'end': state.ending = args[0] || null; state.screen = { type: 'end' }; return true;
    case 'major': {
      // Nobody starts a major fight already half dead.
      P.healAll(state);
      startFight(state, { id: args[0], level: MAJORS[args[0]].level, place: o.place, major: true });
      break;
    }
    default: startFight(state, rollEncounter(state, { level: +o.level, place: o.place, only: o.only, hunt: cmd === 'hunt' }));
  }
  state.screen = { type: 'fight' };
  state.stats.fights += 1;
  if (cmd === 'hunt') state.stats.hunts += 1;
  return true;
}

function remember(state) {
  const s = state.screen;
  const p = s.paras[s.shown - 1];
  if (!p) return;
  state.past.push(p.kind ? { text: p.text, kind: p.kind } : { text: p.text });
  if (state.past.length > 60) state.past.shift();
}

// Adds experience and queues the choices that come with it.
function reward(state, n) {
  const up = P.gainXp(state, n);
  for (let i = 0; i < up; i++) state.todo.push('level');
  if (state.level >= P.CLASS_AT && !state.cls && !state.todo.includes('class')) state.todo.push('class');
  if (state.level >= P.VOW_AT && !state.vow && !state.todo.includes('vow')) state.todo.push('vow');
  if (state.level >= P.HABIT_AT && !state.habit && !state.todo.includes('habit')) state.todo.push('habit');
  if (state.level >= P.NATURE_AT && !state.nature && !state.todo.includes('nature')) state.todo.push('nature');
}

function finishFight(state) {
  const f = state.fight;
  const { spec } = f;
  const won = f.over === 'won';
  const r = { type: 'result', won, id: spec.id, trait: spec.trait || null, major: !!spec.major, deaths: [...f.deaths], xp: 0, loot: null, record: f.record };
  state.last.fight = f.over;
  r.grew = P.practise(state, f.practice);
  for (const g of r.grew) grown(state, g.id);
  if (won) {
    state.stats.won += 1;
    r.xp = P.xpFor(state, spec);
    reward(state, r.xp);
    r.loot = P.rollLoot(state, spec.major ? 1 : spec.hunt ? 0.55 : 0.4);
    const heal = modsAfterWin(state);
    state.hp = Math.min(maxHp(state), state.hp + heal);
    r.healed = heal;
    const gift = spec.major && P.giftFrom(spec.id);
    if (gift && !state.skills.includes(gift)) { P.learn(state, gift); r.skill = gift; grown(state, gift); }
  } else {
    state.stats.lost += 1;
    r.cover = f.cover;
    if (f.cover && !f.cover.lives) r.deaths.push(f.cover.id);
    Object.assign(r, P.scar(state, (MAJORS[spec.id] || CREATURES[spec.id]).wound));
    state.with = null;
  }
  state.fight = null;
  if (!won) state.hp = maxHp(state);
  state.screen = r;
}
const grown = (state, id) => { if (choicesDue(state.know[id]) > 0) state.todo.push(`grow:${id}`); };
const modsAfterWin = (state) => { const m = mods(state); return Math.floor((m.afterWin * (100 + m.healPct)) / 100); };

function carryOn(state) {
  const next = state.todo.shift();
  // A skill has reached a level that brings a choice.
  if (next && next.startsWith('grow:')) {
    const id = next.slice(5);
    if (state.know[id] && choicesDue(state.know[id]) > 0) state.screen = { type: 'grow', id, offers: P.changeOffers(state, id) };
    else carryOn(state);
    return;
  }
  if (next === 'level') state.screen = { type: 'level', offers: P.skillOffers(state) };
  else if (next === 'class') state.screen = { type: 'class', offers: P.classOffers(state) };
  else if (next === 'vow') state.screen = { type: 'class', vow: true, offers: P.vowOffers(state) };
  else if (next === 'habit' || next === 'nature') state.screen = { type: 'class', step: next, offers: next === 'habit' ? P.habitOffers() : P.natureOffers() };
  else run(state);
}

export const willCome = (state, id) => state.party[id].alive && state.party[id].trust > -2;

// Everything the player can do right now.
export function actions(state) {
  const s = state.screen;
  switch (s.type) {
    case 'story':
      if (s.shown < s.paras.length || !s.choices) return [{ do: 'next' }];
      return s.choices.map((c, i) => ({ do: 'choose', i }));
    case 'fight': {
      const list = ['strike', 'brace', ...state.equipped].filter((id) => !blockedBy(state, id)).map((id) => ({ do: 'skill', id }));
      if (!abilityBlockedBy(state)) list.push({ do: 'ability' });
      if (canStepIn(state)) list.push({ do: 'step' });
      return [...list, { do: 'end' }];
    }
    case 'result': return [{ do: 'next' }];
    case 'level': return s.offers.map((id) => ({ do: 'learn', id }));
    case 'class': return s.offers.map((id) => ({ do: 'class', id }));
    case 'grow': return s.offers.map((o, i) => ({ do: 'grow', i }));
    case 'confront': return [...state.clues.map((id) => ({ do: 'say', id })), { do: 'say', id: null }];
    case 'coach': return [
      { do: 'leave' },
      ...(state.restUsed ? [] : [{ do: 'rest' }]),
      ...IDS.filter((id) => willCome(state, id) && state.with !== id).map((id) => ({ do: 'with', id })),
      ...(state.with ? [{ do: 'with', id: null }] : []),
      ...state.bag.map((id) => ({ do: 'wear', id })),
      ...state.skills.flatMap((a) => state.skills.filter((b) => canMerge(state.know[a], state.know[b], partsFor(state))).map((b) => ({ do: 'merge', a, b }))),
      ...state.equipped.map((id) => ({ do: 'unequip', id })),
      ...(state.equipped.length < P.SLOTS_FOR_SKILLS ? state.skills.filter((id) => !state.equipped.includes(id)).map((id) => ({ do: 'equip', id })) : []),
    ];
    case 'end': return nextEpisode(state) ? [{ do: 'episode' }] : [];
    default: throw new Error(`Unknown screen ${s.type}`);
  }
}

const same = (a, b) => a.do === b.do && a.id === b.id && a.i === b.i && a.a === b.a && a.b === b.b;

export function act(state, a) {
  if (!actions(state).some((b) => same(a, b))) throw new Error(`Can't do ${JSON.stringify(a)} on ${state.screen.type}`);
  const s = state.screen;
  switch (a.do) {
    case 'next':
      if (s.type === 'result') carryOn(state);
      else if (s.shown < s.paras.length) { s.shown += 1; remember(state); } else run(state);
      break;
    case 'choose': {
      const c = s.choices[a.i];
      state.chosen[c.key] = true;
      state.past.push({ text: c.text, kind: 'choice' });
      state.at = { scene: c.to, pc: 0 };
      run(state);
      break;
    }
    case 'skill': useSkill(state, a.id); break;
    case 'ability': useAbility(state); break;
    case 'step': stepIn(state); break;
    case 'end': endTurn(state); break;
    case 'learn':
      P.learn(state, a.id);
      if (s.first) state.schoolUse[look(state, a.id).schools[0]] += 1;
      grown(state, a.id);
      carryOn(state);
      break;
    case 'class': state[s.step || (s.vow ? 'vow' : 'cls')] = a.id; carryOn(state); break;
    case 'episode': startEpisode(state, nextEpisode(state)); break;
    case 'grow':
      P.takeChange(state, s.id, s.offers[a.i]);
      if (choicesDue(state.know[s.id]) > 0) s.offers = P.changeOffers(state, s.id);
      else if (s.back) state.screen = s.back;
      else carryOn(state);
      break;
    case 'merge': {
      const id = P.mergeSkills(state, a.a, a.b);
      s.made = id;
      if (choicesDue(state.know[id]) > 0) state.screen = { type: 'grow', id, offers: P.changeOffers(state, id), back: s };
      break;
    }
    case 'say':
      state.last.said = a.id === null ? 'quiet' : s.right.includes(a.id) ? 'right' : 'wrong';
      if (a.id) state.past.push({ text: CLUES[a.id].name, kind: 'choice' });
      run(state);
      break;
    case 'leave': run(state); break;
    case 'rest': P.healAll(state); state.restUsed = true; break;
    case 'with': state.with = a.id; break;
    case 'wear': P.wear(state, a.id); break;
    case 'equip': state.equipped.push(a.id); break;
    case 'unequip': state.equipped = state.equipped.filter((x) => x !== a.id); break;
    default: throw new Error(`Unknown action ${a.do}`);
  }
  if (state.fight && state.fight.over) finishFight(state);
  return state;
}
