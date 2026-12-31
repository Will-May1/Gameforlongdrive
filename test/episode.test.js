import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { EPISODES, PLANNED } from '../js/story/index.js';
import { CLUES } from '../js/data/clues.js';
import { ITEMS } from '../js/data/items.js';
import { MAJORS, PLACES } from '../js/data/creatures.js';
import { IDS, OTHERS, PEOPLE } from '../js/data/people.js';
import { newGame, lookup, act, actions } from '../js/game.js';
import { rand } from '../js/rules/rng.js';
import { playthrough } from '../tools/simulate.js';

const scenes = EPISODES[0].scenes;
const ops = EPISODES.flatMap((e) => Object.entries(e.scenes)).flatMap(([scene, list]) => list.map((o) => ({ ...o, scene })));
const dos = (cmd) => ops.filter((o) => o.op === 'do' && o.cmd === cmd);
const BUILT_IN = ['won', 'lost', 'right', 'wrong', 'quiet', 'alone', 'living', 'wounded'];
const conds = ops.flatMap((o) => [o.cond, o.need, o.when].filter(Boolean).flat(2).map((a) => ({ ...a, scene: o.scene })));

test('everything the script mentions exists', () => {
  const s = newGame(1);
  for (const c of conds) assert.doesNotThrow(() => lookup(s, c.name), `${c.scene}: ${c.name}`);
  const set = new Set([...dos('set').map((o) => o.args[0]), ...IDS.flatMap((i) => [`taken_${i}`, `blamed_${i}`, `copy_${i}`])]);
  for (const c of conds) if (!c.name.includes('.') && !BUILT_IN.includes(c.name)) assert.ok(set.has(c.name), `${c.scene} checks ${c.name}, which nothing sets`);
  for (const c of conds) if (c.name.startsWith('clue.')) assert.ok(CLUES[c.name.slice(5)], c.name);
  for (const o of dos('clue')) assert.ok(CLUES[o.args[0]], o.args[0]);
  for (const o of dos('item')) assert.ok(ITEMS[o.args[0]], o.args[0]);
  for (const o of dos('major')) assert.ok(MAJORS[o.args[0]]);
  for (const o of [...dos('ordinary'), ...dos('hunt'), ...dos('major')]) assert.ok(PLACES[o.args.find((a) => a.startsWith('place=')).slice(6)]);
  for (const o of [...dos('trust'), ...dos('kill'), ...dos('join'), ...dos('revive')]) assert.ok(IDS.includes(o.args[0]));
  for (const o of dos('confront')) assert.ok(IDS.includes(o.args[0]) || OTHERS[o.args[0]]);
  for (const o of dos('confront')) for (const c of o.args[1].slice(6).split(',')) assert.ok(CLUES[c]);
});
test('ten clues in each episode, all of them findable, and no scene in two episodes', () => {
  assert.equal(PLANNED, 6);
  for (const e of EPISODES) assert.equal(Object.keys(CLUES).filter((c) => (CLUES[c].ep || 1) === e.n).length, 10);
  assert.equal(new Set(EPISODES.flatMap((e) => Object.keys(e.scenes))).size, EPISODES.reduce((n, e) => n + Object.keys(e.scenes).length, 0));
  for (const c of Object.keys(CLUES)) assert.ok(dos('clue').some((o) => o.args[0] === c), c);
});

const FIRST = IDS.filter((id) => !PEOPLE[id].joins);
const ESSENTIAL = ['ledger', 'ring', 'key', 'measure', 'manifest'];
test('any set of dead companions can finish, with the clues that matter', () => {
  for (let mask = 0; mask < 16; mask++) {
    const dead = FIRST.filter((_, i) => mask & (1 << i));
    for (let seed = 1; seed <= 3; seed++) {
      const r = playthrough(seed, { care: 6, prepare: (s) => { for (const id of dead) Object.assign(s.party[id], { alive: false, hp: 0, how: 'test' }); } });
      if (dead.length) for (const c of ESSENTIAL) assert.ok(r.state.clues.includes(c), `${dead}: ${c}`);
    }
  }
});
test('a player who loses every fight still finishes with the clues that matter', () => {
  for (let i = 1; i <= 20; i++) { const r = playthrough(i, { lose: true }); for (const c of ESSENTIAL) assert.ok(r.state.clues.includes(c), c); }
});
test('every scene is reached, and nobody reads more than a minute without doing something', () => {
  const seen = new Set(); let worst = 0; let at = '';
  for (let i = 1; i <= 400; i++) {
    const r = playthrough(i, { care: 5, lose: i % 5 === 0, curious: i % 2 === 0, wander: i % 4 > 1, prepare: (s) => { if (i % 13 === 0) for (const id of i % 2 ? FIRST : ['agnes', 'crane']) Object.assign(s.party[id], { alive: false, hp: 0, how: 'test' }); }, each: i % 3 ? undefined : (s) => { if (i % 6 && s.at.scene === 'inn_arrive') for (const id of IDS) s.party[id].trust = -1; if (s.at.scene === 'orchard_door') s.party.bram.trust = i % 2 ? 4 : 0; } });
    r.scenes.forEach((x) => seen.add(x)); if (r.worst > worst) { worst = r.worst; at = r.worstAt; }
  }
  // Paying with a person is never chosen by the automatic player, so those are checked below.
  const missed = Object.keys(scenes).filter((s) => !seen.has(s) && !/^(give_|gave$)/.test(s));
  assert.deepEqual(missed, []);
  assert.ok(worst <= 240, `${worst} words at ${at}`);
});
test('you can pay the toll with whoever is with you, and the rest remember it', () => {
  for (const id of IDS.filter((x) => !PEOPLE[x].joins)) {
    const s = newGame(4); s.with = id; s.at = { scene: 'toll_offer', pc: 0 }; s.screen = { type: 'result' }; act(s, { do: 'next' });
    while (s.screen.shown < s.screen.paras.length) act(s, { do: 'next' });
    act(s, { do: 'choose', i: s.screen.choices.findIndex((c) => c.to === `give_${id}`) });
    assert.equal(s.party[id].alive, false); while (!s.flags.gave) act(s, { do: 'next' }); assert.ok(IDS.filter((x) => x !== id && s.party[x].alive).every((x) => s.party[x].trust < 0));
    assert.equal(s.fight, null);
  }
});
test('every picture the script asks for is there', () => {
  const have = readdirSync(new URL('../art', import.meta.url));
  for (const o of ops) if (o.op === 'art') assert.ok(have.includes(`${o.name}.png`), o.name);
});

test('there is always something to read above the choices', () => {
  for (let seed = 1; seed <= 60; seed++) {
    const s = newGame(seed);
    const r = { rng: seed * 31 };
    for (let i = 0; i < 4000; i++) {
      const a = actions(s);
      if (!a.length) break;
      act(s, a[Math.floor(rand(r) * a.length)]);
      if (s.screen.type === 'story') assert.ok(s.screen.paras.length, `nothing to read in ${s.at.scene}`);
    }
  }
});
