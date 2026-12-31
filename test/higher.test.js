// The rules that start after level 14: what the big fights do, and what you become.
import test from 'node:test';
import assert from 'node:assert/strict';
import { startFight, useSkill, useAbility, endTurn, intent, staminaCost, blockedBy, forecast, counts, describe } from '../js/rules/fight.js';
import { MAJORS, TRAITS } from '../js/data/creatures.js';
import { HABITS, NATURES } from '../js/data/schools.js';
import { abilityOf } from '../js/data/people.js';
import { maxHp } from '../js/rules/mods.js';
import * as P from '../js/rules/progress.js';
import { usesFor } from '../js/rules/skills.js';
import { rollEncounter } from '../js/rules/encounter.js';
import { bare } from './helpers.js';

const E = (s) => s.fight.enemy;
// A big fight with one rule of its own, so that these don't depend on who has it.
const MOVES = { hit: { name: 'Hit', d: 10 }, again: { name: 'Hit', d: 10 } };
function big(rule, over = {}, moves = MOVES) {
  MAJORS.test = { name: 'A test', about: '', hp: 500, prey: 0, wound: 'ribs', level: 15, moves, ...rule };
  TRAITS.test = { name: 'tested', heats: 3 };
  const s = bare({ hp: 300, level: 20, ...over });
  startFight(s, { id: 'test', level: 15, major: true });
  Object.assign(E(s), { target: 'you', ward: 0 });
  test.after(() => { delete MAJORS.test; delete TRAITS.test; });
  return s;
}
const turns = (s, n) => { for (let i = 0; i < n; i++) { s.hp = 300; endTurn(s); } };

test('plates cost Stamina, and Strike sends one back', () => {
  const s = big({ courses: true }); turns(s, 1); assert.deepEqual([s.fight.you.plates, s.fight.you.stamina], [1, 3]);
  turns(s, 1); assert.deepEqual([s.fight.you.plates, s.fight.you.stamina], [2, 2]);
  useSkill(s, 'strike'); assert.equal(s.fight.you.plates, 1); assert.ok(counts(s).length);
  turns(s, 9); assert.equal(s.fight.you.stamina, 1, 'never fewer than one');
});
test('no single hit does more than a crowd lets through', () => {
  const s = big({ crowd: 7 }); s.fight.you.edge = 50; const was = E(s).hp; useSkill(s, 'strike'); assert.equal(was - E(s).hp, 7);
});
test('being corrected makes what you did last turn cost more', () => {
  const s = big({ corrects: true }); assert.equal(staminaCost(s, 'strike'), 1); useSkill(s, 'strike'); assert.equal(staminaCost(s, 'strike'), 1);
  turns(s, 1); assert.equal(staminaCost(s, 'strike'), 2); assert.equal(staminaCost(s, 'brace'), 1); turns(s, 1); assert.equal(staminaCost(s, 'strike'), 1);
});
test('the tide goes out for two turns and comes in for two', () => {
  const s = big({ tide: true }); const got = [];
  for (let i = 0; i < 5; i++) { const was = E(s).hp; useSkill(s, 'strike'); got.push(was - E(s).hp); turns(s, 1); }
  assert.deepEqual(got.map((n) => n > got[2]), [true, true, false, false, true]); assert.equal(Math.floor(got[0] / 3), got[2]);
});
test('she holds on harder each time she hurts you, until you block it all', () => {
  const s = big({ clings: 4 }); const was = intent(s).dmg; turns(s, 2); assert.equal(intent(s).dmg, was + 8);
  s.fight.you.block = 999; endTurn(s); assert.equal(intent(s).dmg, was);
});
test('the other you uses your own skills, in your order', () => {
  const moves = { butcher: { name: 'b', d: 5 }, lantern: { name: 'l', d: 5 }, grave: { name: 'g', d: 5 }, marrow: { name: 'm', d: 5 } };
  const s = big({ yours: true }, { skills: ['ember', 'trip'], equipped: ['ember', 'trip'] }, moves); const got = [];
  for (let i = 0; i < 4; i++) { got.push([E(s).move, intent(s).name]); turns(s, 1); }
  assert.deepEqual(got[0], got[2]); assert.deepEqual(got.map((x) => x[0]), ['lantern', 'butcher', 'lantern', 'butcher']); assert.notEqual(got[0][1], 'l');
  assert.ok(intent(big({ yours: true }, {}, moves)).name, 'with nothing equipped');
});
test('bags make every blow heavier until he drops them', () => {
  const s = big({ burden: 5, drops: 30 }); const was = intent(s).dmg; turns(s, 2); assert.equal(intent(s).dmg, was + 10);
  useSkill(s, 'strike'); assert.equal(E(s).bags, 2); s.fight.you.edge = 40; useSkill(s, 'strike'); assert.equal(E(s).bags, 0); assert.equal(intent(s).dmg, was);
});
test('a fever climbs, takes that much each turn, and comes down when you keep still', () => {
  const s = big({ fever: 3, cools: 4 }); turns(s, 2); assert.equal(s.fight.you.fever, 6); useSkill(s, 'brace'); assert.equal(s.fight.you.fever, 2);
  E(s).stunned = true; s.hp = 100; endTurn(s); assert.equal(s.hp, 98);
});
test('doing what you were told not to costs you, but never kills', () => {
  const s = big({ tells: 12 }, { skills: ['ember', 'trip'], equipped: ['ember', 'trip'] }); const no = s.fight.told; assert.ok(['ember', 'trip'].includes(no));
  useSkill(s, no); assert.equal(s.hp, 288); turns(s, 1); assert.notEqual(s.fight.told, no); s.hp = 5; useSkill(s, s.fight.told); assert.equal(s.hp, 1);
});
test('they get up again, and so do you', () => {
  const s = big({ notyet: { times: 1, hp: 40, heal: 25 } }, { hp: 50 }); E(s).hp = 1; useSkill(s, 'strike'); assert.deepEqual([E(s).hp, s.hp, s.fight.over], [40, 75, null]);
  E(s).hp = 1; useSkill(s, 'strike'); assert.equal(s.fight.over, 'won');
});
test('every mile makes everything hit harder, on both sides', () => {
  const s = big({ miles: 0.1 }); const hit = () => { const was = E(s).hp; useSkill(s, 'strike'); return was - E(s).hp; };
  const [a, b] = [hit(), intent(s).dmg]; turns(s, 5); assert.equal(hit(), Math.floor(a * 1.5)); assert.ok(Math.abs(intent(s).dmg - b * 1.5) <= 1);
});
test('what is swallowed is gone until you make it cough', () => {
  const s = big({ coughs: 30 }, { skills: ['ember', 'trip'], equipped: ['ember', 'trip'] }, { eat: { name: 'Swallow', swallow: true }, more: { name: 'Swallow', swallow: true } });
  turns(s, 1); assert.equal(s.fight.gone.length, 1); assert.equal(blockedBy(s, s.fight.gone[0]), 'Swallowed'); assert.ok(intent(s).swallow);
  turns(s, 2); assert.equal(s.fight.gone.length, 2); s.fight.you.edge = 40; useSkill(s, 'strike'); assert.equal(s.fight.gone.length, 0);
});
test('something feverish hits harder every move', () => {
  const s = bare({ hp: 300 }); TRAITS.test = { name: 'tested', heats: 3 }; startFight(s, { id: 'pew', trait: 'test', level: 1 });
  E(s).move = 'shuffle'; E(s).target = 'you'; endTurn(s); assert.equal(E(s).grow, 3);
});

test('what you become at 15 and 25 does something, and the levels stop where they should', () => {
  for (const [k, list] of [['habit', HABITS], ['nature', NATURES]]) {
    assert.equal(Object.keys(list).length, 3);
    for (const id in list) { const s = bare({ hp: 100 }); const t = bare({ hp: 100, [k]: id }); for (const x of [s, t]) { x.with = 'agnes'; startFight(x, { id: 'milkmaid', level: 1 }); x.first = [describe(x, 'strike'), x.fight.you.edge, staminaCost(x, 'strike')]; useAbility(x); x.first.push(x.fight.abilityWait, x.fight.you.stamina); for (let i = 0; i < 4; i++) { x.hp = 100; endTurn(x); } } assert.notDeepEqual([s.first, maxHp(s), s.fight.you, E(s), s.fight.abilityWait], [t.first, maxHp(t), t.fight.you, E(t), t.fight.abilityWait], id); }
  }
  for (const [ep, top] of Object.entries(P.TOPS)) { const s = bare({ episode: +ep }); P.gainXp(s, 1e6); assert.equal(s.level, top); }
  assert.equal(P.skillTop({ episode: 2 }), 12); assert.equal(P.skillTop({ episode: 3 }), 20);
  const s = bare({ episode: 2 }); P.practise(s, { strike: 9999 }); assert.equal(s.know.strike.uses, usesFor(12)); s.episode = 3; P.practise(s, { strike: 9999 }); assert.equal(s.know.strike.uses, usesFor(20));
});
test('what your companions can do grows with you, and can get better for good', () => {
  for (const id of ['crane', 'nettle', 'tamsin']) assert.notEqual(abilityOf(bare({ level: 14 }), id).about, abilityOf(bare({ level: 20 }), id).about);
  for (const id of ['crane', 'bram', 'agnes', 'nettle', 'tamsin']) {
    const say = (done) => { const s = bare({ level: 20, hp: 5, with: id, flags: done ? { [`${id}_done`]: true } : {} }); startFight(s, { id: 'milkmaid', level: 1 }); E(s).hp = E(s).maxHp = 900; Object.assign(E(s), { move: 'pail', target: 'you' }); useAbility(s); const f = forecast(s); return [abilityOf(s, id).about, JSON.stringify([s.hp, s.fight.you, E(s), f.compLoses])]; };
    const [a, b] = [say(false), say(true)]; assert.notEqual(a[0], b[0], id); assert.notEqual(a[1], b[1], id);
  }
});
test('further along you mostly meet what lives there', () => {
  const s = bare({ rng: 4, recent: [] }); let here = 0;
  for (let i = 0; i < 400; i++) { const e = rollEncounter(s, { level: 14, place: 'road' }); if (['pew', 'tribute', 'neighbour', 'verger'].includes(e.id)) here += 1; assert.notEqual(e.id, 'turnip'); }
  assert.ok(here > 180 && here < 380, `${here}`);
});
