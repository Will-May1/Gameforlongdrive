import { ITEMS, WOUNDS } from '../data/items.js';
import { CLASSES } from '../data/schools.js';
import { PLACES } from '../data/creatures.js';

const KEYS = ['strike', 'brace', 'proneHit', 'bleed', 'burn', 'rot', 'dread', 'exposed', 'marrow', 'maxHp', 'healPct', 'spend',
  'spendBlock', 'firstStamina', 'earlyStamina', 'lateStamina', 'compWait', 'afterWin', 'startDread', 'shrug', 'strikeBurn', 'flense'];

export const ALONE = { strike: 2, brace: 3 };

// Everything that changes the numbers, added together.
export function mods(state) {
  const total = Object.fromEntries(KEYS.map((k) => [k, 0]));
  const add = (m) => { for (const k in m) total[k] += m[k]; };
  for (const id of Object.values(state.gear)) if (id) add(ITEMS[id].mods);
  for (const id of state.wounds) add(WOUNDS[id].mods);
  if (state.cls) add(CLASSES[state.cls].mods);
  // Nobody to look after.
  if (state.fight && !state.with) add(ALONE);
  if (state.fight) add(PLACES[state.fight.place].mods);
  return total;
}
export const might = (state) => Math.floor(state.level / 2);
export const maxHp = (state) => 40 + 5 * (state.level - 1) + mods(state).maxHp;
