import { startFight } from '../js/rules/fight.js';
import { PEOPLE } from '../js/data/people.js';
export function bare(over = {}) {
  return {
    v: 1, rng: 1, level: 1, xp: 0, hp: 40, skills: [], equipped: [], schoolUse: { butcher: 0, lantern: 0, grave: 0, marrow: 0 },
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
