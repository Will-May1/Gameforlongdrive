import { rand, pick, shuffle } from './rng.js';
import { maxHp } from './mods.js';
import { SKILLS } from '../data/skills.js';
import { SCHOOLS, CLASSES, VOWS, HABITS, NATURES } from '../data/schools.js';
import { ITEMS, WOUNDS } from '../data/items.js';
import { look, fresh, merge, canMerge, levelOf, usesFor, changesFor, partsFor, TOP_SKILL } from './skills.js';
import { companionHp, IDS } from '../data/people.js';

// How high the Tally goes in each episode, and what comes at which level.
export const TOPS = { 1: 8, 2: 14, 3: 18, 4: 22, 5: 26, 6: 30 };
export const topLevel = (state) => TOPS[state.episode || 1];
export const CLASS_AT = 5;
export const VOW_AT = 10;
export const HABIT_AT = 15;
export const NATURE_AT = 25;
// How good a skill can get in the first two episodes, and after that.
export const skillTop = (state) => ((state.episode || 1) < 3 ? 12 : TOP_SKILL);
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
  while (state.level < topLevel(state) && state.xp >= xpNeeded(state.level)) {
    state.xp -= xpNeeded(state.level);
    state.level += 1;
    state.hp = Math.min(maxHp(state), state.hp + 5);
    for (const id of IDS) if (state.party[id].alive) state.party[id].hp += companionHp(id, state.level) - companionHp(id, state.level - 1);
    up += 1;
  }
  if (state.level >= topLevel(state)) state.xp = 0;
  return up;
}

const learnedIn = (state, school) => state.skills.filter((id) => look(state, id).schools.includes(school)).length;

// The four schools, the most used first.
export function favourites(state) {
  return Object.keys(SCHOOLS).sort((a, b) => state.schoolUse[b] - state.schoolUse[a] || learnedIn(state, b) - learnedIn(state, a));
}

// Three skills you don't have on their own: one from the school you know best, the rest from anywhere.
export function skillOffers(state) {
  const open = Object.keys(SKILLS).filter((id) => !SKILLS[id].from && (SKILLS[id].min || 1) <= state.level && !state.skills.includes(id));
  const best = Object.keys(SCHOOLS).sort((a, b) => learnedIn(state, b) - learnedIn(state, a))[0];
  const own = open.filter((id) => SKILLS[id].school === best);
  const first = own.length ? pick(state, own) : pick(state, open);
  const rest = shuffle(state, open.filter((id) => id !== first));
  // Different kinds, so there's a real choice.
  const second = rest.find((id) => SKILLS[id].type !== SKILLS[first].type) || rest[0];
  const third = rest.find((id) => id !== second && SKILLS[id].school !== SKILLS[second].school && ![first, second].some((x) => SKILLS[x].type === SKILLS[id].type)) || rest.find((id) => id !== second);
  return shuffle(state, [first, second, third]);
}
export function firstOffers() {
  return { butcher: 'trip', lantern: 'ember', grave: 'digin', marrow: 'spur' };
}
// Later skills arrive partly practised, so they're worth taking.
export const startLevel = (state) => 1 + Math.floor((state.level - 1) / 3);
export function learn(state, id) {
  state.know[id] = fresh(id, startLevel(state));
  state.skills.push(id);
  if (state.equipped.length < SLOTS_FOR_SKILLS) state.equipped.push(id);
}
export const giftFrom = (major) => Object.keys(SKILLS).find((id) => SKILLS[id].from === major);

// Uses from a fight become practice. Returns what went up.
export function practise(state, used) {
  const up = [];
  for (const id in used) {
    const k = state.know[id];
    if (!k) continue;
    const was = levelOf(k);
    k.uses = Math.max(k.uses, Math.min(usesFor(skillTop(state)), k.uses + used[id]));
    const now = levelOf(k);
    if (now > was) up.push({ id, from: was, to: now, uses: k.uses });
  }
  return up;
}
export const changeOffers = (state, id) => changesFor(state.know[id], () => rand(state));
export function takeChange(state, id, change) {
  const k = state.know[id];
  k.ups.push(change);
  k.took += 1;
}

// Uses up two skills and makes one.
export function mergeSkills(state, a, b) {
  if (!state.skills.includes(a) || !state.skills.includes(b) || !canMerge(state.know[a], state.know[b], partsFor(state))) throw new Error(`Can't merge ${a} and ${b}`);
  const id = `m${state.made = (state.made || 0) + 1}`;
  const on = state.equipped.includes(a) || state.equipped.includes(b);
  state.know[id] = merge(state.know[a], state.know[b]);
  delete state.know[a];
  delete state.know[b];
  const at = state.skills.indexOf(a);
  state.skills[at] = id;
  state.skills = state.skills.filter((x) => x !== b);
  state.equipped = state.equipped.filter((x) => x !== a && x !== b);
  if (on || state.equipped.length < SLOTS_FOR_SKILLS) state.equipped.push(id);
  return id;
}

export const classOffers = (state) => favourites(state).slice(0, 2).map((s) => Object.keys(CLASSES).find((k) => CLASSES[k].school === s));

export const vowOffers = (state) => Object.keys(VOWS).filter((k) => VOWS[k].cls === state.cls);

export const habitOffers = () => Object.keys(HABITS);
export const natureOffers = () => Object.keys(NATURES);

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
  const left = Object.keys(ITEMS).filter((id) => !have.includes(id) && !state.lost.includes(id) && (ITEMS[id].ep || 1) <= (state.episode || 1));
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
