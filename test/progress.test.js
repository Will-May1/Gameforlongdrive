import test from 'node:test';
import assert from 'node:assert/strict';
import * as P from '../js/rules/progress.js';
import { rollEncounter, allowed } from '../js/rules/encounter.js';
import { startFight } from '../js/rules/fight.js';
import { maxHp } from '../js/rules/mods.js';
import { SKILLS } from '../js/data/skills.js';
import { ITEMS, WOUNDS } from '../js/data/items.js';
import { EPISODES } from '../js/story/index.js';
import { bare as plain } from './helpers.js';
const bare = (o) => plain({ lost: [], recent: [], ...o });

test('levels go from 1 to 8, each adding Health', () => {
  const s = bare(); let ups = 0;
  for (let i = 0; i < 40; i++) ups += P.gainXp(s, 10);
  assert.equal(s.level, 8); assert.equal(ups, 7); assert.equal(maxHp(s), 75); assert.equal(s.hp, 75);
});
test('one lump of experience can bring several levels', () => { const s = bare(); assert.equal(P.gainXp(s, 30), 2); assert.equal(s.xp, 4); });
test('each level offers three different skills you do not have', () => {
  for (let rng = 0; rng < 300; rng++) {
    const s = bare({ rng, skills: ['trip'], equipped: ['trip'] });
    for (let l = 0; l < 8; l++) { const o = P.skillOffers(s); assert.equal(new Set(o).size, 3); assert.ok(o.every((id) => SKILLS[id] && !SKILLS[id].from && !s.skills.includes(id))); P.learn(s, o[0]); }
    assert.equal(s.equipped.length, 5); assert.equal(s.skills.length, 9);
  }
});
test('one offer is always from the school you know best', () => {
  for (let rng = 0; rng < 200; rng++) assert.ok(P.skillOffers(bare({ rng, skills: ['dirt', 'bell'] })).some((id) => SKILLS[id].school === 'grave'));
});
test('the class comes from the two schools used most', () => {
  assert.deepEqual(P.classOffers(bare({ schoolUse: { butcher: 1, lantern: 9, grave: 0, marrow: 4 } })), ['lampwright', 'bonesetter']);
});
test('never the same item twice, and never more than there are', () => {
  const s = bare({ rng: 5 }); const got = [];
  for (let i = 0; i < 60; i++) { const id = P.rollLoot(s, 1); if (id) got.push(id); }
  assert.equal(got.length, 15); assert.equal(new Set(got).size, 15); assert.ok(got.every((id) => !ITEMS[id].ep));
  // Seven more turn up once you've gone further.
  s.episode = 2; for (let i = 0; i < 60; i++) { const id = P.rollLoot(s, 1); if (id) got.push(id); }
  assert.equal(got.length, 22); assert.equal(new Set(got).size, 22);
  // And five more in each episode after that.
  for (let ep = 3; ep <= EPISODES.length; ep++) { s.episode = ep; for (let i = 0; i < 90; i++) { const id = P.rollLoot(s, 1); if (id) got.push(id); } assert.equal(new Set(got).size, 12 + 5 * ep); }
  assert.equal(got.length, Object.keys(ITEMS).length);
});
test('wearing something puts the old one in the bag', () => { const s = bare(); P.giveItem(s, 'saw'); P.giveItem(s, 'hook'); assert.equal(s.gear.weapon, 'saw'); P.wear(s, 'hook'); assert.equal(s.gear.weapon, 'hook'); assert.deepEqual(s.bag, ['saw']); });
test('four wounds, then gear, then nothing', () => {
  const s = bare(); P.giveItem(s, 'saw'); P.giveItem(s, 'hook');
  for (let i = 0; i < 4; i++) assert.ok(WOUNDS[P.scar(s, 'ribs').wound]);
  assert.equal(new Set(s.wounds).size, 4); assert.ok(P.scar(s, 'ribs').item); assert.ok(P.scar(s, 'ribs').item); assert.deepEqual(P.scar(s, 'ribs'), {}); assert.equal(P.owned(s).length, 0);
});
test('ordinary fights never pair what should not be paired, and vary', () => {
  const s = bare({ rng: 9 }); let last = null; const seen = new Set();
  for (let i = 0; i < 5000; i++) {
    const e = rollEncounter(s, { level: 1 + (i % 6), place: 'road' });
    assert.ok(!e.trait || allowed(e.id, e.trait)); assert.notEqual(e.id, last); last = e.id; seen.add(`${e.id}/${e.trait}`);
  }
  assert.ok(seen.size > 60, `${seen.size}`);
});
test('the same seed gives the same fight', () => {
  const a = bare({ rng: 77 }); const b = bare({ rng: 77 });
  for (const s of [a, b]) startFight(s, rollEncounter(s, { level: 4, place: 'orchard' }));
  assert.deepEqual(a.fight, b.fight);
});
test('hunting below your level brings less', () => {
  assert.ok(P.xpFor(bare({ level: 6 }), { level: 2, hunt: true }) < P.xpFor(bare({ level: 2 }), { level: 2, hunt: true }) / 3);
});
