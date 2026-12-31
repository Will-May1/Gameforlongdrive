import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { Store, readSave, writeSave } from '../js/save.js';
import { newGame, act, actions, lookup } from '../js/game.js';
import { rand } from '../js/rules/rng.js';
import { EPISODES } from '../js/story/index.js';
import { stamp } from '../tools/stamp.js';

const memory = (o = {}) => ({ o, getItem: (k) => (k in o ? o[k] : null), setItem: (k, v) => { o[k] = v; } });
function played(n, seed = 5) {
  const s = newGame(seed);
  const r = { rng: 9 };
  for (let i = 0; i < n; i++) { const a = actions(s); if (!a.length) break; act(s, a[Math.floor(rand(r) * a.length)]); }
  return s;
}

test('a saved game comes back exactly the same', () => {
  for (const n of [0, 30, 150, 400]) {
    const s = played(n);
    const store = new Store(memory());
    assert.ok(store.save(s));
    const back = store.load().state;
    delete back.at.of;
    assert.deepEqual(back, JSON.parse(JSON.stringify(s)));
  }
});
test('a full phone is reported and keeps the last good save', () => {
  const m = memory();
  const store = new Store(m);
  store.save(played(10));
  const good = m.o['last-coach.save'];
  m.setItem = () => { throw new Error('QuotaExceededError'); };
  assert.equal(store.save(played(50)), false);
  assert.equal(m.o['last-coach.save'], good);
});
test('blocked storage is explained rather than crashing', () => {
  const store = new Store({ getItem() { throw new Error(); }, setItem() { throw new Error(); } });
  assert.match(store.load().problem, /won't let the game save/);
  assert.equal(store.save(played(3)), false);
  assert.equal(store.settings().size, 1);
});
test('a damaged save is kept aside and explained', () => {
  const good = writeSave(played(40));
  for (const bad of ['{', 'null', '{}', good.slice(0, 300), JSON.stringify({ game: 'the-last-coach', state: { v: 1 } }), good.replace(/"scene":"[^"]+"/, '"scene":"nowhere"')]) {
    const m = memory({ 'last-coach.save': bad });
    const got = new Store(m).load();
    assert.equal(got.state, null, bad.slice(0, 60));
    assert.ok(got.problem);
    assert.equal(m.o['last-coach.unreadable'], bad);
  }
});
test('a save from a newer version is refused', () => {
  const s = played(5); s.v = 99;
  assert.throws(() => readSave(writeSave(s)), /newer version/);
});
test('a save made before the current scene was rewritten starts that scene again', () => {
  const data = JSON.parse(writeSave(played(20)));
  data.state.at.of += 3;
  assert.equal(readSave(JSON.stringify(data)).at.pc, 0);
});
test('saves from before skills could grow still work, whatever was on screen', () => {
  const dir = new URL('./saves/', import.meta.url);
  const files = readdirSync(dir);
  assert.equal(files.length, 12);
  for (const f of files) {
    const text = readFileSync(new URL(f, dir), 'utf8');
    const old = JSON.parse(text).state;
    const s = readSave(text);
    assert.equal(s.v, 4);
    for (const k of ['skills', 'equipped', 'wounds', 'clues', 'flags', 'level', 'hp', 'gear']) assert.deepEqual(s[k], old[k], `${f} ${k}`);
    for (const id in old.party) assert.deepEqual(s.party[id], old.party[id], `${f} ${id}`);
    if (old.v < 3) assert.deepEqual([s.party.tamsin.alive, lookup(s, 'dead.tamsin'), s.vow], [false, false, null]);
    assert.deepEqual([s.habit, s.nature, s.ending || null], [null, null, null]);
    assert.ok(['strike', 'brace', ...s.skills].every((id) => s.know[id]));
    // It has to be playable to the end from here, and saving it again must not convert it twice.
    assert.deepEqual(readSave(writeSave(s)).know, s.know);
    const r = { rng: 3 };
    // On through all the others as well, even if episode one was over when it was saved.
    for (let i = 0; i < 40000 && actions(s).length; i++) { const a = actions(s); act(s, a[Math.floor(rand(r) * a.length)]); }
    assert.deepEqual([s.screen.type, s.episode], ['end', EPISODES.length], f);
  }
});
test('the offline list is up to date (if not, run: npm run stamp)', () => {
  const { old, now } = stamp();
  assert.equal(old, now);
});
