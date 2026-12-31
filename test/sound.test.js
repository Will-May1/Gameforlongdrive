import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { newGame, act, actions } from '../js/game.js';
import { snapshot, soundsFor, placeFor, moodFor, PLACES } from '../js/sound/what.js';
import { Composer, MOODS, instrumentsIn } from '../js/sound/music.js';
import { versus } from './helpers.js';

const ROOT = new URL('..', import.meta.url).pathname;
const FILES = new Set(readdirSync(`${ROOT}sound`).map((f) => f.replace('.mp3', '')));
const player = readFileSync(`${ROOT}js/sound/player.js`, 'utf8');
const EFFECTS = new Set(player.match(/const EFFECTS = \[([^\]]*)\]/)[1].match(/\w+/g));
const dice = (n) => () => { n = (n * 16807) % 2147483647; return n / 2147483647; };
// What one action in a fight sounds like.
const after = (s, a) => { const was = snapshot(s); act(s, a); return soundsFor(was, a, s).map(([n]) => n); };
const fight = (over, how) => Object.assign(versus(over, how), { screen: { type: 'fight' }, at: { scene: 'x', pc: 0 }, clues: [], last: {}, stats: { won: 0, lost: 0 }, lost: [], schoolUse: { butcher: 0, lantern: 0, grave: 0, marrow: 0 }, todo: [], past: [], flags: {}, chosen: {} });

test('every sound the game can ask for has a file, and every file is asked for', () => {
  const asked = new Set([...EFFECTS, ...Object.values(PLACES).flatMap((p) => [p.loop, ...p.now.map(([n]) => n)]).filter(Boolean), ...Object.keys(MOODS).flatMap(instrumentsIn)]);
  assert.deepEqual([...asked].filter((n) => !FILES.has(n)), []);
  assert.deepEqual([...FILES].filter((n) => !asked.has(n)), []);
  const size = [...FILES].reduce((t, f) => t + statSync(`${ROOT}sound/${f}.mp3`).size, 0);
  assert.ok(size < 3e6, `${size} bytes is a lot to keep on a phone`);
});

test('the whole story: listening never changes the game, and it always knows where it is', () => {
  const heard = {}; const places = new Set(); const moods = new Set(); const music = new Set();
  for (let seed = 1; seed <= 14; seed++) {
    const roll = dice(seed * 7919); const s = newGame(seed); let place = 'road';
    for (let i = 0; i < 9000; i++) {
      let all = actions(s);
      if (!all.length) break;
      if (s.screen.type === 'coach' && roll() < 0.4) all = [{ do: 'leave' }];
      // It fights badly, so make most fights short, one way or the other.
      if (s.screen.type === 'fight') { if (roll() < 0.12) s.fight.enemy.hp = 1; if (all.length > 1 && roll() < 0.7) all = all.filter((a) => a.do !== 'end'); }
      const a = all[Math.floor(roll() * all.length)];
      const was = snapshot(s);
      act(s, a);
      const kept = JSON.stringify(s);
      const list = soundsFor(was, a, s);
      place = placeFor(s, place);
      const mood = moodFor(s, place);
      assert.equal(JSON.stringify(s), kept);
      assert.ok(PLACES[place], place); assert.ok(MOODS[mood], mood);
      places.add(place); moods.add(mood); music.add(`${s.screen.type}`);
      assert.ok(list.length <= 6, `too much at once: ${JSON.stringify(list)}`);
      for (const [name, level, wait] of list) { assert.ok(EFFECTS.has(name), name); assert.ok(level > 0 && level <= 1, `${name} ${level}`); assert.ok(wait >= 0 && wait < 2); heard[name] = (heard[name] || 0) + 1; }
    }
    assert.equal(s.screen.type, 'end'); assert.equal(actions(s).length, 0);
  }
  assert.deepEqual([...EFFECTS].filter((e) => !heard[e]), [], 'all of them are heard somewhere');
  assert.deepEqual(Object.keys(PLACES).filter((p) => !places.has(p)), []);
  assert.deepEqual(Object.keys(MOODS).filter((m) => !moods.has(m)), []);
});

test('every picture in the story is of a place or of somebody', () => {
  const what = readFileSync(`${ROOT}js/sound/what.js`, 'utf8');
  const known = new Set(what.match(/const PICTURES = \{([\s\S]*?)\};/)[1].match(/\w+(?=:)/g));
  const people = /^(c_|crane$|bram$|nettle$|agnes$|hob$|gilpin$|tamsin$|ellis$)/;
  const used = new Set(readdirSync(`${ROOT}js/story`, { recursive: true }).filter((f) => f.endsWith('.js')).flatMap((f) => [...readFileSync(`${ROOT}js/story/${f}`, 'utf8').matchAll(/^@art (\w+)/gm)].map((m) => m[1])));
  assert.deepEqual([...used].filter((a) => !known.has(a) && !people.test(a)), []);
});

test('what you do in a fight can be heard', () => {
  assert.deepEqual(after(fight(), { do: 'skill', id: 'strike' }), ['strike']);
  assert.deepEqual(after(fight(), { do: 'skill', id: 'brace' }), ['brace']);
  const s = fight({ equipped: ['cleaver', 'ember', 'dirt'], skills: ['cleaver', 'ember', 'dirt'] });
  assert.ok(after(s, { do: 'skill', id: 'cleaver' }).includes('butcher'));
  assert.deepEqual(after(s, { do: 'skill', id: 'ember' }).filter((n) => n !== 'strike'), ['lantern', 'burn']);
  const t = fight({ equipped: ['dirt'], skills: ['dirt'] });
  assert.ok(after(t, { do: 'skill', id: 'dirt' }).includes('grave'));
  assert.ok(after(t, { do: 'end' }).some((n) => n === 'hurt' || n === 'badly'));
});
test('a blow that Brace stops sounds stopped', () => {
  const s = fight(); s.fight.you.block = 99;
  assert.deepEqual(after(s, { do: 'end' }), ['blocked']);
});
test('winning and falling sound different', () => {
  const s = fight(); s.fight.enemy.hp = 1; const won = after(s, { do: 'skill', id: 'strike' });
  assert.ok(won.includes('dies') && !won.includes('fallen'));
  const l = fight({ hp: 1 }); const lost = after(l, { do: 'end' });
  assert.ok(lost.includes('fallen') && !lost.includes('dies'));
});

test('music keeps going, in order, never too thick, and never comes round again', () => {
  for (const mood of Object.keys(MOODS).filter((m) => m !== 'none')) {
    const c = new Composer(mood, 5, dice(11)); const notes = []; let at = 5;
    for (; at < 605; at += 0.4) { const n = c.next(at + 1.6); for (const x of n) assert.ok(x.at >= at - 0.5 && x.at < at + 18, `${mood} ${x.at} at ${at}`); notes.push(...n); }
    for (const n of notes) {
      assert.ok(FILES.has(n.inst)); assert.ok(n.level > 0 && n.level < 0.7);
      assert.ok(n.pitch >= -14 && n.pitch <= 16, `${mood} ${n.inst} ${n.pitch}`); assert.ok(Number.isFinite(n.at + n.pitch + n.pan));
    }
    assert.ok(notes.length > 60, `${mood} is nearly silent: ${notes.length}`);
    const slow = notes.filter((n) => !['short', 'drum', 'tick', 'heart'].includes(n.inst)).map((n) => n.at).sort((a, b) => a - b);
    const gap = Math.max(...slow.map((t, i) => t - (slow[i - 1] ?? 5)));
    assert.ok(gap < 25, `${mood} stops for ${gap} seconds`);
    // The first two minutes and the next two aren't the same.
    const part = (a, b) => notes.filter((n) => n.at >= a && n.at < b).map((n) => `${n.inst}${n.pitch}`).join(' ');
    assert.notEqual(part(5, 125), part(125, 245));
  }
  assert.deepEqual(new Composer('none').next(1000), []);
});
test('your heart is heard when you are nearly dead', () => {
  const beats = (low) => { const c = new Composer('fight', 0, dice(3)); c.low = low; return c.next(60).filter((n) => n.inst === 'heart').length; };
  assert.ok(beats(true) > beats(false) + 8);
});
