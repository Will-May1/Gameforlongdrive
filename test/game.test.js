import test from 'node:test';
import assert from 'node:assert/strict';
import { newGame, actions, act } from '../js/game.js';
import { playthrough } from '../tools/simulate.js';
import { maxHp } from '../js/rules/mods.js';

const go = (s, until) => { for (let i = 0; i < 3000 && !until(s); i++) { const l = actions(s); act(s, s.screen.type === 'coach' ? { do: 'leave' } : l[0]); } return s; };

test('actions that are not on offer are refused', () => {
  const s = newGame(1); assert.throws(() => act(s, { do: 'rest' })); assert.throws(() => act(s, { do: 'choose', i: 9 }));
});
test('text comes a paragraph at a time, then the choices', () => {
  const s = newGame(1); assert.equal(s.screen.shown, 1); while (!s.screen.choices || s.screen.shown < s.screen.paras.length) { assert.deepEqual(actions(s), [{ do: 'next' }]); act(s, { do: 'next' }); } assert.equal(actions(s).length, 3);
});
test('closing and reopening after every single action changes nothing', () => {
  const steps = [];
  const plain = playthrough(3, { care: 6, each: (s) => steps.push(JSON.stringify(s)) });
  // Play it again from the saved text of every moment, and compare the next one.
  for (let i = 0; i < steps.length - 1; i += 1) {
    const now = JSON.parse(steps[i]);
    const next = actions(now).some((a) => { const t = JSON.parse(steps[i]); act(t, a); return JSON.stringify(t) === steps[i + 1]; });
    assert.ok(next, `step ${i} ${now.screen.type}`);
  }
  assert.equal(JSON.stringify(plain.state), steps.at(-1));
});
test('one rest per stop, and it heals everyone', () => {
  const s = go(newGame(2), (x) => x.screen.type === 'coach'); s.hp = 3; s.party.crane.hp = 1; act(s, { do: 'rest' });
  assert.equal(s.hp, maxHp(s)); assert.ok(s.party.crane.hp >= 26); assert.throws(() => act(s, { do: 'rest' }));
});
test('major fights start at full Health, defeats end at full Health', () => {
  let majors = 0; let losses = 0;
  for (let i = 1; i < 6; i++) {
    playthrough(i, { lose: true, each: (s) => {
      if (s.screen.type === 'fight' && s.fight.spec.major && s.fight.turn === 1) { majors += 1; assert.equal(s.hp, maxHp(s)); }
      if (s.screen.type === 'result' && !s.screen.won) { losses += 1; assert.equal(s.hp, maxHp(s)); assert.ok(s.wounds.length <= 4); }
    } });
  }
  assert.ok(majors >= 10 && losses > 40);
});
test('somebody afraid of you will not come', () => {
  const s = go(newGame(2), (x) => x.screen.type === 'coach'); s.party.crane.trust = -2; assert.ok(!actions(s).some((a) => a.do === 'with' && a.id === 'crane')); s.party.bram.alive = false; assert.ok(!actions(s).some((a) => a.do === 'with' && a.id === 'bram'));
});
