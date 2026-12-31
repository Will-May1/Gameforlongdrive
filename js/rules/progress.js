import { rand, pick, shuffle } from './rng.js';
import { maxHp } from './mods.js';
import { SKILLS } from '../data/skills.js';
import { SCHOOLS, CLASSES } from '../data/schools.js';
import { ITEMS, WOUNDS } from '../data/items.js';
import { companionHp, IDS } from '../data/people.js';

export const TOP = 8;
export const SLOTS_FOR_SKILLS = 5;
export const MAX_WOUNDS = 4;
export const xpNeeded = (level) => 4 + 6 * level;

export function xpFor(state, { level, major, hunt }) {
  let n = 8 + 2 * level + (major ? 15 : 0);
  if (hunt) for (let l = state.level; l > level; l--) n *= 0.6;
  return Math.max(1, Math.round(n));
}

// Adds experience and returns how many levels it brought.
export function gainXp(state, n) {
  let up = 0;
  state.xp += n;
  while (state.level < TOP && state.xp >= xpNeeded(state.level)) {
    state.xp -= xpNeeded(state.level);
    state.level += 1;
    state.hp = Math.min(maxHp(state), state.hp + 5);
    for (const id of IDS) if (state.party[id].alive) state.party[id].hp += 6;
    up += 1;
  }
  if (state.level >= TOP) state.xp = 0;
  return up;
}

const learnedIn = (state, school) => state.skills.filter((id) => SKILLS[id].school === school).length;

// The four schools, the most used first.
export function favourites(state) {
  return Object.keys(SCHOOLS).sort((a, b) => state.schoolUse[b] - state.schoolUse[a] || learnedIn(state, b) - learnedIn(state, a));
}

// Three skills you don't have: one from the school you know best, the rest from anywhere.
export function skillOffers(state) {
  const open = Object.keys(SKILLS).filter((id) => !state.skills.includes(id));
  const best = Object.keys(SCHOOLS).sort((a, b) => learnedIn(state, b) - learnedIn(state, a))[0];
  const own = open.filter((id) => SKILLS[id].school === best);
  const first = own.length ? pick(state, own) : pick(state, open);
  const rest = shuffle(state, open.filter((id) => id !== first));
  const second = rest[0];
  const third = rest.find((id) => id !== second && SKILLS[id].school !== SKILLS[second].school) || rest[1];
  return shuffle(state, [first, second, third]);
}
export function firstOffers(state) {
  return { butcher: 'trip', lantern: 'ember', grave: 'digin', marrow: 'spur' };
}
export function learn(state, id) {
  state.skills.push(id);
  if (state.equipped.length < SLOTS_FOR_SKILLS) state.equipped.push(id);
}
export const classOffers = (state) => favourites(state).slice(0, 2).map((s) => Object.keys(CLASSES).find((k) => CLASSES[k].school === s));

export const owned = (state) => [...state.bag, ...Object.values(state.gear).filter(Boolean)];
export function giveItem(state, id) {
  if (owned(state).includes(id)) return false;
  const slot = ITEMS[id].slot;
  if (state.gear[slot]) state.bag.push(id);
  else state.gear[slot] = id;
  return true;
}
export function wear(state, id) {
  if (!state.bag.includes(id)) throw new Error(`You don't have ${id}`);
  const slot = ITEMS[id].slot;
  state.bag = state.bag.filter((x) => x !== id);
  if (state.gear[slot]) state.bag.push(state.gear[slot]);
  state.gear[slot] = id;
  state.hp = Math.min(state.hp, maxHp(state));
}
export function rollLoot(state, chance) {
  const roll = rand(state);
  const have = owned(state);
  const left = Object.keys(ITEMS).filter((id) => !have.includes(id) && !state.lost.includes(id));
  const id = left.length ? pick(state, left) : null;
  if (!id || roll >= chance) return null;
  giveItem(state, id);
  return id;
}

// What a defeat costs you: a wound, then gear, then nothing more.
export function scar(state, preferred) {
  if (state.wounds.length < MAX_WOUNDS) {
    const free = Object.keys(WOUNDS).filter((w) => !state.wounds.includes(w));
    const id = free.includes(preferred) ? preferred : pick(state, free);
    state.wounds.push(id);
    return { wound: id };
  }
  const have = owned(state);
  if (!have.length) return {};
  const id = pick(state, have);
  state.bag = state.bag.filter((x) => x !== id);
  for (const s in state.gear) if (state.gear[s] === id) state.gear[s] = null;
  state.lost.push(id);
  return { item: id };
}

export function healAll(state) {
  state.hp = maxHp(state);
  for (const id of IDS) if (state.party[id].alive) state.party[id].hp = companionHp(id, state.level);
}
