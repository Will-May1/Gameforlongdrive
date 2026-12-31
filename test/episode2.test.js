// Episode two, from every state somebody could arrive in.
import test from 'node:test';
import assert from 'node:assert/strict';
import { EPISODES } from '../js/story/index.js';
import { IDS, PEOPLE } from '../js/data/people.js';
import { newGame, lookup, act, actions, nextEpisode } from '../js/game.js';
import { readSave, writeSave } from '../js/save.js';
import { startFight, useSkill, useAbility, endTurn, intent, staminaCost, forecast } from '../js/rules/fight.js';
import * as P from '../js/rules/progress.js';
import { VOWS, CLASSES } from '../js/data/schools.js';
import { ITEMS } from '../js/data/items.js';
import { SKILLS } from '../js/data/skills.js';
import { CREATURES, MAJORS } from '../js/data/creatures.js';
import { rand } from '../js/rules/rng.js';
import { playthrough, arrival } from '../tools/simulate.js';
import { bare, versus } from './helpers.js';

const FIRST = IDS.filter((id) => !PEOPLE[id].joins);
const { scenes } = EPISODES[1];
const go = (seed, opts = {}, how) => playthrough(seed, { from: (n) => arrival(n, how), last: 2, care: 4, ...opts });
const E = (s) => s.fight.enemy;
const into = (s, scene) => { s.episode = 2; s.at = { scene, pc: 0 }; s.screen = { type: 'result' }; act(s, { do: 'next' }); };

const ESSENTIAL = ['weight', 'copies', 'tickets', 'breath', 'party', 'plate'];
test('any set of dead companions can finish, with the clues that matter', () => {
  for (let mask = 0; mask < 16; mask++) {
    const dead = FIRST.filter((_, i) => mask & (1 << i));
    for (let seed = 1; seed <= 6; seed++) {
      const r = go(seed, { lose: seed > 4 }, { dead });
      for (const c of ESSENTIAL) assert.ok(r.state.clues.includes(c), `${dead}, seed ${seed}: ${c}`);
    }
  }
});
test('every scene is reached, and nobody reads more than a minute without doing something', () => {
  const seen = new Set(); let worst = 0; let at = '';
  for (let i = 1; i <= 500; i++) {
    const r = go(i, { lose: i % 5 === 0, curious: i % 2 === 0, wander: i % 4 > 1 });
    r.scenes.forEach((x) => seen.add(x)); if (r.worst > worst) { worst = r.worst; at = r.worstAt; }
  }
  // The automatic player never gives anybody up, so those are checked below.
  assert.deepEqual(Object.keys(scenes).filter((s) => !seen.has(s) && !s.startsWith('give_')), []);
  assert.ok(worst <= 240, `${worst} words at ${at}`);
});
test('somebody can be given up, and it costs what it should', () => {
  for (const id of IDS) {
    const s = arrival(3, { dead: [] }); s.party.tamsin = { alive: true, hp: 28, trust: 0 };
    into(s, `give_two_${id}`);
    for (let i = 0; i < 60 && s.screen.type === 'story' && s.at.scene.startsWith('give_two'); i++) act(s, s.screen.shown < s.screen.paras.length ? { do: 'next' } : actions(s)[0]);
    assert.equal(s.party[id].alive, false, id); assert.ok(s.flags.gave_two); assert.ok(IDS.filter((x) => s.party[x].alive).every((x) => s.party[x].trust <= 5));
  }
});

test('Miss Vale is neither alive nor dead until she is met', () => {
  const s = newGame(2);
  assert.equal(lookup(s, 'alive.tamsin'), false); assert.equal(lookup(s, 'dead.tamsin'), false); assert.equal(lookup(s, 'living'), 4);
  for (let i = 1; i <= 40; i++) go(i, { each: (t) => { if (t.party.tamsin.away) { assert.notEqual(t.with, 'tamsin'); assert.equal(lookup(t, 'dead.tamsin'), false); } } });
});
test('finishing episode one leads to episode two, and that to episode three', () => {
  const s = arrival(7); assert.equal(nextEpisode(s).n, 2); assert.deepEqual(actions(s), [{ do: 'episode' }]);
  const level = s.level; act(s, { do: 'episode' });
  assert.equal(s.episode, 2); assert.equal(s.at.scene.startsWith('two_'), true); assert.equal(s.level, level); assert.equal(s.restUsed, false);
  const back = readSave(writeSave(s)); delete back.at.of; assert.deepEqual(back, s);
  const end = go(7).state; assert.equal(nextEpisode(end).n, 3); assert.deepEqual(actions(end), [{ do: 'episode' }]);
});
test('episode one stops at level 8, episode two at 14, and the word is finished at 10', () => {
  const one = bare({ level: 7 }); P.gainXp(one, 1e6); assert.equal(one.level, 8);
  const two = bare({ level: 7, episode: 2 }); P.gainXp(two, 1e6); assert.equal(two.level, 14);
  for (const cls of Object.keys(CLASSES)) assert.equal(P.vowOffers({ cls }).length, 2, cls);
  let vows = 0;
  for (let i = 1; i <= 25; i++) { const s = go(i).state; if (s.level >= 10) { vows += 1; assert.equal(VOWS[s.vow].cls, s.cls); } else assert.equal(s.vow, null); assert.ok(s.level <= 14); }
  assert.ok(vows > 15, `${vows}`);
});
test('what belongs further along the road stays there', () => {
  for (let i = 1; i <= 60; i++) {
    const s = bare({ rng: i, level: 6 }); assert.ok(P.skillOffers(s).every((id) => !SKILLS[id].min));
    const r = playthrough(i, { care: 4 });
    assert.ok(r.fights.every((f) => !['luggage', 'bride', 'barber', 'rookery', 'ringer', 'eelwife'].includes(f.id) || f.level >= 7)); if (i > 8) break;
  }
});

test('the Weighman adds half of what you had left over to his next blow', () => {
  const s = bare({ hp: 200 }); startFight(s, { id: 'weigh', level: 1 }); Object.assign(E(s), { move: 'reckon', target: 'you', ward: 0, block: 0 });
  s.fight.you.block = 39; endTurn(s); assert.equal(E(s).press, 15);
  E(s).move = 'thumb'; E(s).target = 'you'; const was = intent(s).dmg; E(s).press = 0; assert.equal(was - intent(s).dmg, 15);
});
test('the Other Coach always takes its turns in the same order', () => {
  const s = bare({ hp: 9999 }); startFight(s, { id: 'other', level: 1 }); const got = [];
  for (let i = 0; i < 10; i++) { got.push(E(s).move); s.hp = 9999; endTurn(s); }
  assert.deepEqual(got, [...MAJORS.other.order, ...MAJORS.other.order]);
});
test("the Bearers' block stays, and breaking it costs them a move", () => {
  const s = bare({ hp: 500 }); startFight(s, { id: 'bearers', level: 1 }); const had = E(s).block; assert.ok(had > 0);
  Object.assign(E(s), { move: 'lift', target: 'you' }); endTurn(s); assert.equal(E(s).block, had + MAJORS.bearers.moves.lift.block);
  E(s).block = 3; s.hp = 500; useSkill(s, 'strike'); assert.ok(E(s).stunned); endTurn(s); assert.equal(s.hp, 500); assert.equal(E(s).stunned, false);
});
test("a skill that keeps you up can't do it for ever", () => {
  const s = versus({ hp: 5, skills: ['borrowed'], equipped: ['borrowed'] });
  for (let i = 1; i <= 4; i++) { s.hp = 5; E(s).grow = 500; E(s).move = 'pail'; E(s).target = 'you'; s.fight.waits = {}; useSkill(s, 'borrowed'); endTurn(s); assert.equal(s.fight.over, i < 4 ? null : 'lost', `time ${i}`); }
});
test('the later traits', () => {
  const h = versus({}, { trait: 'hollow' }); useSkill(h, 'vein'); const n = versus(); useSkill(n, 'vein'); assert.equal(E(h).bleed, Math.ceil(E(n).bleed / 2));
  const k = versus({}, { trait: 'kept' }); E(k).hp -= 50; const hp = E(k).hp; endTurn(k); assert.equal(E(k).hp, hp + 8);
});
test('every later item and word does what it says', () => {
  const w = (id) => ({ weapon: null, coat: null, charm: null, [ITEMS[id].slot]: id });
  let s = versus({ gear: w('mallet') }); useSkill(s, 'strike'); assert.equal(E(s).sap, 4);
  s = versus({ gear: w('razor') }); assert.equal(E(s).bleed, 8);
  s = versus({ gear: w('waistcoat') }); assert.equal(s.fight.you.block, 24);
  s = versus({ gear: w('bearer') }); s.fight.you.block = 60; const blow = intent(s); endTurn(s); assert.equal(s.fight.you.block, Math.floor((60 - blow.dmg * blow.hits) * 0.33));
  s = versus({ gear: w('falseweight') }); assert.equal(s.fight.you.edge, 4); endTurn(s); assert.equal(s.fight.you.edge, 4); endTurn(s); assert.equal(s.fight.you.edge, 0);
  s = versus({ gear: w('gloves') }); assert.equal(staminaCost(s, 'strike'), 0); useSkill(s, 'strike'); assert.equal(s.fight.you.stamina, 3); assert.equal(staminaCost(s, 'strike'), 1); endTurn(s); assert.equal(staminaCost(s, 'strike'), 1);
  s = versus({ gear: w('locket'), with: 'tamsin' }); useAbility(s); assert.equal(s.fight.you.stamina, 4); assert.equal(E(s).burn, 6); assert.equal(E(s).exposed, 2);
  s = versus({ cls: 'lampwright', vow: 'unkind' }); assert.equal(E(s).exposed, 2);
});
test('the warning before you end a turn is always right, with everything in play', () => {
  for (const id of [...Object.keys(CREATURES), ...Object.keys(MAJORS)]) for (let i = 1; i <= 4; i++) {
    const s = arrival(i * 7); s.episode = 2; s.with = null; startFight(s, { id, level: 10 }); const r = { rng: i };
    for (let t = 0; t < 14 && !s.fight.over; t++) {
      const a = [...s.equipped, 'strike', 'brace'].sort(() => rand(r) - 0.5);
      for (const k of a) { try { useSkill(s, k); } catch { /* can't just now */ } if (s.fight.over) break; }
      if (s.fight.over) break;
      const f = forecast(s); const hp = s.hp; endTurn(s); assert.equal(hp - s.hp, f.youLose, id); assert.ok(Number.isInteger(s.hp) && Number.isInteger(E(s).hp), `${id} ${E(s).hp}`);
    }
    assert.ok(!/undefined|NaN/.test(JSON.stringify(s.fight.record)));
  }
});
