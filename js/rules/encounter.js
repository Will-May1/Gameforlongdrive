import { rand, pick } from './rng.js';
import { CREATURES, TRAITS, BANNED } from '../data/creatures.js';

// The first level each creature turns up at. Anything not listed can appear from the start.
const FROM = { doorman: 2, washer: 2, choir: 3, vicar: 3, chimney: 3, postman: 4, ditch: 2, milkmaid: 2, luggage: 7, bride: 7, barber: 7, rookery: 7, ringer: 7, eelwife: 7, pew: 13, tribute: 13, neighbour: 13, verger: 13, catch: 17, figurehead: 17, oysterman: 17, lifeboat: 17, bed: 21, nurse: 21, dressing: 21, apothecary: 21, longcase: 25, lamplighter: 25, cradle: 25, rest: 25 };
const BANDS = [1, 7, 13, 17, 21, 25];
export const allowed = (id, trait) => !BANNED.some(([c, t]) => c === id && t === trait);

// Builds an ordinary fight. Avoids the last few creatures so they stay varied.
export function rollEncounter(state, { level, place, only, hunt = false }) {
  const recent = state.recent || [];
  let pool = Object.keys(CREATURES).filter((id) => (FROM[id] || 1) <= level && !recent.includes(id));
  if (!pool.length) pool = Object.keys(CREATURES).filter((id) => (FROM[id] || 1) <= level);
  // The further you've come, the more of what lives there you meet, and the less of what you left behind.
  const band = BANDS.filter((l) => l <= level).at(-1);
  if (band > 7) { pool = pool.filter((id) => FROM[id] >= 7); const here = pool.filter((id) => FROM[id] === band); pool = [...pool, ...here, ...here, ...here]; } else
  if (level >= 7) { const near = pool.filter((id) => FROM[id] >= 7); if (near.length > 1) pool = [...pool, ...near, ...near]; }
  const id = only || pick(state, pool);
  const traits = Object.keys(TRAITS).filter((t) => allowed(id, t) && (TRAITS[t].from || 1) <= level);
  const roll = rand(state);
  const t = pick(state, traits);
  const trait = !only && roll < Math.min(0.75, 0.25 * (level - 1)) ? t : null;
  const keep = level < 2 ? 1 : level < 4 ? 3 : 5;
  state.recent = [id, ...recent].slice(0, keep);
  return { id, trait, level, place, hunt };
}
