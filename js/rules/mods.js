import { ITEMS, WOUNDS } from '../data/items.js';
import { CLASSES, VOWS, HABITS, NATURES } from '../data/schools.js';
import { PLACES } from '../data/creatures.js';

const KEYS = ['strike', 'brace', 'proneHit', 'bleed', 'burn', 'rot', 'dread', 'exposed', 'marrow', 'maxHp', 'healPct', 'spend',
  'spendBlock', 'firstStamina', 'earlyStamina', 'lateStamina', 'compWait', 'afterWin', 'startDread', 'shrug', 'strikeBurn', 'flense',
  'strikeSap', 'startBleed', 'startExposed', 'startBlock', 'keepBlock', 'firstFree', 'compStamina', 'earlyEdge'];

export const ALONE = { strike: 2, brace: 3 };

// Everything that changes the numbers, added together.
export function mods(state) {
  const total = Object.fromEntries(KEYS.map((k) => [k, 0]));
  for (const [, m] of sources(state)) for (const k in m) total[k] += m[k];
  return total;
}
function sources(state) {
  const list = [];
  for (const id of Object.values(state.gear)) if (id) list.push([ITEMS[id].name, ITEMS[id].mods]);
  for (const id of state.wounds) list.push([WOUNDS[id].name, WOUNDS[id].mods]);
  if (state.cls) list.push([CLASSES[state.cls].name, CLASSES[state.cls].mods]);
  if (state.vow) list.push([VOWS[state.vow].name, VOWS[state.vow].mods]);
  if (state.habit) list.push([HABITS[state.habit].name, HABITS[state.habit].mods]);
  if (state.nature) list.push([NATURES[state.nature].name, NATURES[state.nature].mods]);
  // Nobody to look after.
  if (state.fight && !state.with) list.push(['being alone', ALONE]);
  if (state.fight) list.push([PLACES[state.fight.place].name, PLACES[state.fight.place].mods]);
  return list;
}
// What is changing one number, for the log: ["+4 Butcher's hook"].
export const reasons = (state, key) => sources(state).filter(([, m]) => m[key]).map(([name, m]) => `${m[key] > 0 ? '+' : ''}${m[key]} ${name}`);
export const maxHp = (state) => 40 + 5 * (state.level - 1) + mods(state).maxHp;
