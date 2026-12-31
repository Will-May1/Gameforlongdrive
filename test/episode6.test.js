import test from 'node:test';
import assert from 'node:assert/strict';
import { episode } from './later.js';
import { EPISODES, ENDINGS } from '../js/story/index.js';
import { IDS } from '../js/data/people.js';
import { act, actions, lookup } from '../js/game.js';
import { playthrough, arriveAfter } from '../tools/simulate.js';

episode(6, { essential: ['spit', 'ledgername', 'kept', 'shout', 'lamps', 'ticket', 'front', 'last'], creatures: ['longcase', 'lamplighter', 'cradle', 'rest'], majors: ['holders', 'hob', 'animal'],
  // Meeting the copy of somebody you've got back is rare, so it's tried on its own below.
  unseen: ['crane', 'bram', 'agnes', 'nettle'].flatMap((id) => ['shelf', 'roots'].flatMap((w) => ['', '_both', '_settle'].map((x) => `meet_${id}_${w}${x}`))) });

test('somebody who was lost can meet the one who was made, and only one of them gets back in', () => {
  for (const id of ['crane', 'bram', 'agnes', 'nettle']) for (const [w, from, how] of [['shelf', 'under_yard', { gave: true, [`gave_${id}`]: true }], ['roots', 'holders_after', { holders_open: true, [`taken_${id}`]: true }]]) for (const pick of [0, 1]) {
    const s = arriveAfter(5, 5, { dead: IDS.filter((x) => x !== id), flags: [] });
    for (const x of IDS) if (x !== id) s.party[x].how = 'flock';
    Object.assign(s.flags, { [`copy_${id}`]: true, ...how }); s.at = { scene: from, pc: 0 }; s.screen = { type: 'coach', leave: 'Go on' }; act(s, { do: 'leave' });
    const go = (to) => { while (s.screen.type !== 'story' || !s.screen.choices || s.screen.shown < s.screen.paras.length) act(s, actions(s)[0]); const i = s.screen.choices.findIndex((c) => c.to === to); assert.ok(i >= 0, `${s.at.scene} to ${to}`); act(s, { do: 'choose', i }); };
    go(w === 'shelf' ? `shelf_${id}` : `kept_${id}`); go(`meet_${id}_${w}`); go(`meet_${id}_${w}_${pick ? 'settle' : 'both'}`);
    assert.ok(s.party[id].alive && !s.flags[`copy_${id}`]); assert.equal(lookup(s, `${w === 'shelf' ? 'given' : 'kept'}.${id}`), false); go(w === 'shelf' ? 'under_pegs' : 'clay');
  }
});

test('all four endings can be reached, whoever is left', () => {
  const doors = { roadside: 'last_road', reins: 'last_reins', morning: 'last_morning', return: 'last_return' };
  assert.deepEqual(Object.keys(doors), Object.keys(ENDINGS));
  for (const dead of [[], IDS, ['crane', 'nettle']]) {
    for (const [name, door] of Object.entries(doors)) {
      const s = structuredClone(playthrough(3, { from: (x) => arriveAfter(x, 5, { dead }), last: 6, care: 4 }).state);
      s.flags.pin_told = true; s.ending = null; s.at = { scene: 'last_claim', pc: 0 }; s.screen = { type: 'coach', leave: 'Go on' }; act(s, { do: 'leave' });
      for (let i = 0; i < 80 && s.screen.type !== 'end'; i++) {
        const at = s.at.scene; const all = actions(s); let a = all[0];
        if (at === 'last_choice' && s.screen.choices && all.length > 1) a = { do: 'choose', i: s.screen.choices.findIndex((c) => c.to === door) };
        act(s, a);
      }
      assert.deepEqual([s.screen.type, s.ending], ['end', name], `${dead}: ${name}`); assert.deepEqual(actions(s), []);
    }
  }
});
test('nobody is ever left with no way to finish', () => {
  const { scenes } = EPISODES[5]; const choices = scenes.last_choice.filter((o) => o.op === 'choice');
  assert.equal(choices.length, 4); assert.ok(choices.every((c) => !c.once)); assert.equal(choices.filter((c) => c.when).length, 1);
});
