import test from 'node:test';
import assert from 'node:assert/strict';
import { useSkill, useAbility, stepIn, endTurn, forecast, startFight, blockedBy, abilityBlockedBy, canStepIn } from '../js/rules/fight.js';
import { SKILLS } from '../js/data/skills.js';
import { CREATURES, MAJORS, TRAITS } from '../js/data/creatures.js';
import { ITEMS, WOUNDS, SLOTS } from '../js/data/items.js';
import { CLASSES } from '../js/data/schools.js';
import { fresh, merge } from '../js/rules/skills.js';
import { bare, versus } from './helpers.js';

const said = (s) => s.fight.record.flatMap((r) => r.d);
const has = (s, re) => assert.ok(said(s).some((t) => re.test(t)), `${re} not in:\n${said(s).join('\n')}`);
// The last number the log gives for something, or null.
const last = (s, re) => { const all = said(s).flatMap((t) => [...t.matchAll(re)].map((m) => +m[1])); return all.length ? all.at(-1) : null; };

test('when it splits, the log says your Rotting went with the half that died', () => {
  const s = versus({}, { trait: 'second', hp: 20 }); s.fight.enemy.maxHp = 60; s.fight.enemy.rot = 25; endTurn(s);
  has(s, /Rotting 25 has reached its 20 Health/); has(s, /splits.*Your Rotting 25 went with the half that died/); has(s, /can't split again/); assert.match(s.fight.log.join(' '), /Your Rotting 25 went/); assert.equal(s.fight.enemy.rot, 0);
  assert.match(TRAITS.second.about, /without any Rotting/);
});
test('it shows how a number was reached', () => {
  const s = versus({ gear: { weapon: 'hook', coat: null, charm: null }, equipped: ['cleaver'], skills: ['cleaver'] }); s.fight.enemy.exposed = 2; useSkill(s, 'cleaver'); useSkill(s, 'strike');
  has(s, /^18 damage \(5, \+3 Edge, \+4 Butcher's hook, ×1.5 for Exposed\)\. It has 482 left\.$/);
});
test('it says why something did not work', () => {
  let s = versus({}, { trait: 'legs' }); useSkill(s, 'trip'); has(s, /can't be knocked Prone/); useSkill(s, 'execute'); has(s, /isn't Prone, so there's nothing extra/);
  s = versus({}, { trait: 'wet' }); useSkill(s, 'ember'); has(s, /Burning 3 \(5, halved, wet through\)/); useSkill(s, 'twist'); has(s, /isn't Bleeding, so this only does 2/);
  s = versus(); useSkill(s, 'dirt'); endTurn(s); has(s, /Rotting 15, and it still has 500 Health/);
  s = versus({ hp: 38 }); useSkill(s, 'knit'); has(s, /recover 2 of 9, because you're full/);
  s = versus(); useSkill(s, 'epitaph'); useSkill(s, 'hands'); useSkill(s, 'brace'); endTurn(s); has(s, /1 damage \(8, -7 Sapped\)/); has(s, /Your block stops 1 of 1/); has(s, /left to block with is gone/);
});
test('Edge that arrives as the turn ends is kept for the next one', () => {
  const s = versus({ equipped: ['scar'], skills: ['scar'] }); endTurn(s); has(s, /Edge 2, for your next turn/); assert.equal(s.fight.you.edge, 2); useSkill(s, 'strike'); assert.equal(s.fight.enemy.hp, 493); s.fight.enemy.move = 'yoke'; endTurn(s); assert.equal(s.fight.you.edge, 0);
});
test('looking ahead leaves nothing in the log', () => { const s = versus({ with: 'crane' }); useSkill(s, 'strike'); const was = JSON.stringify(s); forecast(s); assert.equal(JSON.stringify(s), was); });

test('the log always agrees with what really happened, for hundreds of mixed fights', () => {
  let n = 7; const roll = (k) => { n = (n * 1103515245 + 12345) % 2147483648; return Math.floor((n / 2147483648) * k); }; const one = (a) => a[roll(a.length)];
  const ids = Object.keys(SKILLS); const foes = [...Object.keys(CREATURES), ...Object.keys(MAJORS)];
  let lines = 0; const titles = new Set();
  for (let i = 0; i < 700; i++) {
    const id = one(foes); const s = bare({ rng: i, hp: 40, level: 1 + roll(8), with: one(['crane', 'bram', 'agnes', 'nettle', null]), cls: one([null, ...Object.keys(CLASSES)]), wounds: roll(2) ? [one(Object.keys(WOUNDS))] : [] });
    for (const slot of Object.keys(SLOTS)) if (roll(2)) s.gear[slot] = one(Object.keys(ITEMS).filter((x) => ITEMS[x].slot === slot));
    s.know.m = merge(fresh(one(ids)), fresh(one(ids), 4)); s.skills = s.equipped = ['m', ...new Set([one(ids), one(ids), one(ids)])];
    startFight(s, { id, level: 1 + roll(6), place: one(['road', 'yard', 'lane', 'orchard', 'inn']), trait: MAJORS[id] ? null : one([null, ...Object.keys(TRAITS)]) });
    for (let t = 0; t < 60 && !s.fight.over; t++) {
      const from = s.fight.record.length; const e = s.fight.enemy; const was = { hp: s.hp, it: e.hp, rot: e.rot, bleed: e.bleed, burn: e.burn, with: s.with && s.party[s.with].hp }; const who = s.with;
      const can = ['strike', 'brace', ...s.equipped].filter((x) => !blockedBy(s, x)); const k = roll(5);
      if (k && can.length) useSkill(s, one(can)); else if (k === 0 && !abilityBlockedBy(s)) useAbility(s); else if (canStepIn(s) && roll(2)) stepIn(s); else endTurn(s);
      const what = `fight ${i} against ${id}\n${JSON.stringify(s.fight.record.slice(from), null, 1)}`;
      assert.ok(s.fight.record.length > from, 'every action is in the log');
      const it = last(s, /\b(?:It has|, and it still has) (\d+)(?: left| now)?(?: Health)?\./g); if (s.fight.over === 'won') has(s, /^It dies\.$/); else if (e.hp !== was.it || it !== null) assert.equal(it, e.hp, what);
      const you = last(s, /You have (\d+) (?:left|now)\./g); if (s.hp !== was.hp || you !== null) assert.equal(you, s.hp, what);
      if (who && s.party[who].hp !== was.with && !s.fight.cover) assert.ok(s.fight.record.slice(from).some((r) => r.d.some((d) => /loses \d+, and has \d+ left/.test(d))), what);
      for (const r of s.fight.record.slice(from)) { titles.add(r.w); for (const d of r.d) { lines += 1; assert.ok(!/undefined|NaN|null|\[object|\(\)|\d\.\d{2}|  /.test(r.t + d), `${r.t}: ${d}`); } }
    }
    assert.ok(JSON.stringify(s.fight.record).length < 40000, 'it stays small enough to save after every tap');
  }
  assert.ok(lines > 15000); assert.equal(titles.size, 4);
});
