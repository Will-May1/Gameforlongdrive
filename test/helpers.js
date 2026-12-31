import { startFight, TUNE } from '../js/rules/fight.js';
import { ALONE } from '../js/rules/mods.js';
import { fresh } from '../js/rules/skills.js';
import { SKILLS } from '../js/data/skills.js';
import { PEOPLE } from '../js/data/people.js';
// The rules are tested at plain difficulty, so tuning the game doesn't break them.
Object.assign(TUNE, { hp: 1, dmg: 1, majorHp: 1, majorDmg: 1, first: 1, farHp: 0, farDmg: 0, late: 1 });
export const REAL_ALONE = { ...ALONE };
Object.assign(ALONE, { strike: 0, brace: 0 });
export function bare(over = {}) {
  return {
    v: 4, episode: 1, vow: null, habit: null, nature: null, rng: 1, level: 1, xp: 0, hp: 40, skills: [], equipped: [], know: Object.fromEntries(['strike', 'brace', ...Object.keys(SKILLS)].map((id) => [id, fresh(id)])), made: 0, schoolUse: { butcher: 0, lantern: 0, grave: 0, marrow: 0 },
    cls: null, gear: { weapon: null, coat: null, charm: null }, bag: [], wounds: [],
    party: Object.fromEntries(Object.entries(PEOPLE).map(([k, p]) => [k, { alive: true, hp: p.hp, trust: 0 }])),
    with: null, fight: null, ...over,
  };
}
// A fight against something big that always makes the given move.
export function versus(over = {}, { id = 'milkmaid', move = 'pail', hp = 500, target = 'you', place = 'road', trait } = {}) {
  const s = bare(over);
  startFight(s, { id, level: 1, place, trait });
  Object.assign(s.fight.enemy, { hp, maxHp: hp, move, target, ward: 0, block: 0 });
  return s;
}
