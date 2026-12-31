// What every episode after the second has to manage, from every state somebody could arrive in.
import test from 'node:test';
import assert from 'node:assert/strict';
import { EPISODES } from '../js/story/index.js';
import { IDS } from '../js/data/people.js';
import { act, actions, nextEpisode } from '../js/game.js';
import { readSave, writeSave } from '../js/save.js';
import { rand } from '../js/rules/rng.js';
import { startFight, useSkill, endTurn, forecast } from '../js/rules/fight.js';
import { TOPS } from '../js/rules/progress.js';
import { CREATURES, MAJORS } from '../js/data/creatures.js';
import { playthrough, arriveAfter } from '../tools/simulate.js';

// unseen: scenes only somebody who goes looking for them would find, tried on their own.
export function episode(n, { essential, creatures, majors, unseen = [], runs = 500 }) {
  const { scenes } = EPISODES[n - 1];
  const go = (seed, opts = {}, how) => playthrough(seed, { from: (x) => arriveAfter(x, n - 1, how), last: n, care: 4, ...opts });

  test('any set of dead companions can finish, with the clues that matter', () => {
    for (let mask = 0; mask < 32; mask++) {
      const dead = IDS.filter((_, i) => mask & (1 << i));
      for (let seed = 1; seed <= 3; seed++) {
        const r = go(seed, { lose: seed === 3 }, { dead });
        for (const c of essential) assert.ok(r.state.clues.includes(c), `${dead}, seed ${seed}: ${c}`);
      }
    }
  });
  test('every scene is reached, and nobody reads more than a minute without doing something', () => {
    const seen = new Set(); let worst = 0; let at = '';
    for (let i = 1; i <= runs; i++) {
      const r = go(i, { lose: i % 5 === 0, curious: i % 2 === 0, wander: i % 4 > 1 });
      r.scenes.forEach((x) => seen.add(x)); if (r.worst > worst) { worst = r.worst; at = r.worstAt; }
      assert.ok(r.state.level <= TOPS[n]);
    }
    assert.deepEqual(Object.keys(scenes).filter((s) => !seen.has(s) && !unseen.includes(s)), []);
    assert.ok(worst <= 240, `${worst} words at ${at}`);
  });
  test('there is always something to read above the choices, and it all makes a sentence', () => {
    for (let seed = 1; seed <= 60; seed++) {
      const s = arriveAfter(seed, n - 1); const r = { rng: seed * 31 };
      for (let i = 0; i < 4000 && s.episode <= n; i++) {
        const a = actions(s); if (!a.length || (s.screen.type === 'end' && s.episode === n)) break;
        act(s, a[Math.floor(rand(r) * a.length)]);
        if (s.screen.type !== 'story') continue;
        assert.ok(s.screen.paras.length, `nothing to read in ${s.at.scene}`);
        for (const p of s.screen.paras) assert.ok(!/undefined|NaN|[{}~]|%\w+%/.test(p.text), `${s.at.scene}: ${p.text}`);
      }
    }
  });
  test('it leads on to the next, and a save of it comes back the same', () => {
    const s = go(5).state; const next = nextEpisode(s);
    assert.equal(next ? next.n : null, n < EPISODES.length ? n + 1 : null);
    const back = readSave(writeSave(s)); delete back.at.of; assert.deepEqual(back, JSON.parse(JSON.stringify(s)));
  });
  test('the warning before you end a turn is always right', () => {
    for (const id of [...creatures, ...majors]) {
      assert.ok(CREATURES[id] || MAJORS[id], id);
      for (let i = 1; i <= 6; i++) {
        const s = arriveAfter(i * 7, n - 1); s.episode = n; s.with = i % 2 ? null : IDS.find((x) => s.party[x].alive) || null; startFight(s, { id, level: TOPS[n] - 2 }); const r = { rng: i };
        for (let t = 0; t < 14 && !s.fight.over; t++) {
          for (const k of [...s.equipped, 'strike', 'brace'].sort(() => rand(r) - 0.5)) { try { useSkill(s, k); } catch { /* can't just now */ } if (s.fight.over) break; }
          if (s.fight.over) break;
          const f = forecast(s); const hp = s.hp; endTurn(s); assert.equal(hp - s.hp, f.youLose, id);
          assert.ok(Number.isInteger(s.hp) && Number.isInteger(s.fight.enemy.hp), `${id} ${s.fight.enemy.hp}`);
        }
        assert.ok(!/undefined|NaN/.test(JSON.stringify(s.fight.record)), id);
      }
    }
  });
}
