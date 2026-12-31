import test from 'node:test';
import assert from 'node:assert/strict';
import { SKILLS, BASICS, RECIPES } from '../js/data/skills.js';
import { build, fresh, merge, canMerge, isSecret, levelOf, usesFor, usesLeft, choicesDue, changesFor, TOP_SKILL, PARTS, partsFor } from '../js/rules/skills.js';
import { useSkill, endTurn, blockedBy, describe, describeShort, describeKnown, describeChange, forecast, intent } from '../js/rules/fight.js';
import * as P from '../js/rules/progress.js';
import { newGame, act, actions } from '../js/game.js';
import { changed } from '../js/ui/screens.js';
import { bare, versus } from './helpers.js';

const E = (s) => s.fight.enemy;
const ids = Object.keys(SKILLS);
const pairs = ids.flatMap((a, i) => ids.slice(i + 1).map((b) => [a, b]));
const holding = (k, over = {}, foe) => { const s = versus(over, foe); s.know.x = k; s.skills = ['x']; s.equipped = ['x']; return s; };

// Everything a skill does, as numbers where more is better.
function worth(s) {
  const v = { cheap: -s.cost, soon: -s.wait };
  const add = (k, n) => { v[k] = (v[k] || 0) + n; };
  const go = (fx, when) => {
    for (const e of fx) {
      if (e.fx) { go(e.fx, `${when}${e.k}${e.k === 'later' ? '' : e.left || ''} `); continue; }
      const k = e.k === 'both' ? 'block' : e.k === 'put' ? e.c : e.k;
      add(when + k, e.k === 'lose' ? -e.n : (e.n || 1) * (e.x || 1));
      if (e.if && e.by) add(`${when}${k} if ${e.if}`, e.n * e.by);
      if (e.k === 'per') add(`${when}per ${e.c}`, e.by);
      if (e.k === 'both') add(`${when}other`, e.n);
      if (e.feed) add(`${when}feed`, e.feed);
    }
  };
  go(s.fx, '');
  return v;
}
const beats = (a, b) => { const x = worth(a); const y = worth(b); return [...new Set([...Object.keys(x), ...Object.keys(y)])].every((k) => (x[k] || 0) >= (y[k] || 0)); };

test('no skill is as good as another in every way, at any level', () => {
  for (let l = 1; l <= TOP_SKILL; l++) {
    const all = Object.keys({ ...BASICS, ...SKILLS }).map((id) => [id, build(fresh(id, l))]);
    for (const [a, x] of all) for (const [b, y] of all) if (a !== b) assert.ok(!beats(x, y), `${a} makes ${b} pointless at level ${l}`);
  }
});
test('the short words on a fight button give the same numbers as what happens', () => {
  for (const id of [...ids, 'strike']) {
    const s = versus({ hp: 20 }); Object.assign(E(s), { bleed: 5, burn: 5, exposed: 1 });
    const shown = describeShort(s, id); assert.ok(!/undefined|NaN/.test(shown)); if (build(s.know[id]).passive) { assert.equal(shown, ''); continue; }
    const m = shown.match(/^(?:[^:]*\. )?(\d+) damage(?: ×(\d+))?/); const hp = E(s).hp; useSkill(s, id); assert.equal(hp - E(s).hp, m ? m[1] * (m[2] || 1) : 0, `${id}: ${shown}`);
  }
});
test('there are eight skills in each school, and two more later, of many kinds', () => {
  const open = Object.values(SKILLS).filter((s) => !s.from);
  for (const k of ['butcher', 'lantern', 'grave', 'marrow']) assert.equal(open.filter((s) => s.school === k && s.min < 13).length, 2);
  for (const k of ['butcher', 'lantern', 'grave', 'marrow']) assert.equal(open.filter((s) => s.school === k && !s.min).length, 8);
  assert.ok(new Set(open.map((s) => s.type)).size >= 10);
  assert.equal(new Set(ids.flatMap((id) => [SKILLS[id].adj, SKILLS[id].noun])).size, ids.length * 2);
});

test('practice counts once a turn for each skill, and is kept after the fight', () => {
  const s = versus({ skills: ['ember'], equipped: ['ember'] }); useSkill(s, 'strike'); useSkill(s, 'strike'); useSkill(s, 'ember'); endTurn(s); useSkill(s, 'strike');
  assert.deepEqual(s.fight.practice, { strike: 2, ember: 1 });
  const up = P.practise(s, s.fight.practice); assert.equal(s.know.strike.uses, 2); assert.equal(levelOf(s.know.strike), 2); assert.deepEqual(up, [{ id: 'strike', from: 1, to: 2, uses: 2 }]);
});
test('every level makes every skill better, and none worse', () => {
  for (const id of [...ids, 'strike', 'brace']) {
    for (let l = 2; l <= TOP_SKILL; l++) assert.ok(beats(build(fresh(id, l)), build(fresh(id, l - 1))), `${id} ${l}`);
    const top = worth(build(fresh(id, TOP_SKILL))); const low = worth(build(fresh(id)));
    if (!['snuff'].includes(id)) assert.ok(Object.keys(top).some((k) => top[k] > low[k]), id);
  }
});
test('every third level brings a choice of two different changes, and every one does something', () => {
  for (const id of [...ids, 'strike', 'brace']) {
    const k = fresh(id); assert.equal(choicesDue(k), 0);
    k.uses = usesFor(3); assert.equal(choicesDue(k), 1);
    for (const roll of [0, 0.5, 0.99]) {
      const o = changesFor(k, () => roll); assert.equal(o.length, 2); assert.notEqual(o[0][0], o[1][0]);
      for (const u of o) {
        assert.ok(describeChange(bare(), u[1]).length > 5 && !/undefined|NaN/.test(describeChange(bare(), u[1])), u[0]);
        const n = { ...k, ups: [u], took: 1 }; assert.equal(choicesDue(n), 0); assert.notDeepEqual(build(n), { ...build(k), changes: 1, rank: build(n).rank }, `${id} ${u[0]}`);
        assert.notEqual(describeKnown(bare(), n), describeKnown(bare(), k), `${id}: ${u[0]} changes nothing`);
        const last = { ...n, uses: usesFor(6) }; assert.equal(choicesDue(last), 1); const more = changesFor(last, () => roll); assert.equal(new Set([u[0], ...more.map((x) => x[0])]).size, 3);
        // And there's still something left to choose at the top.
        for (const l of [6, 9, 12, 15, 18]) { n.uses = usesFor(l); const c = changesFor(n, () => roll); assert.equal(c.length, 2, `${id} at ${l}`); assert.equal(new Set([...n.ups.map((x) => x[0]), ...c.map((x) => x[0])]).size, n.ups.length + 2); n.ups.push(c[roll > 0.4 ? 1 : 0]); n.took += 1; assert.ok(!/undefined|NaN/.test(describeKnown(bare(), n))); }
      }
    }
  }
});
test('the window shows what a level changed', () => {
  const s = bare(); const text = (l) => describeKnown(s, fresh('dirt', l)); assert.equal(changed(text(2), text(1)), 'Rotting 17 (was 15).'); assert.equal(changed('a 1', 'b'), 'a 1');
});

test('any two skills merge into something that works and says what it does', () => {
  assert.equal(pairs.length, (ids.length * (ids.length - 1)) / 2);
  for (const [a, b] of pairs) {
    for (const [x, y] of [[a, b], [b, a]]) {
      const k = merge(fresh(x), fresh(y)); const s = holding(k, { hp: 25 }); Object.assign(E(s), { bleed: 3, burn: 3, rot: 3 });
      const built = build(k); const text = describe(s, 'x'); assert.ok(text.length > 5 && !/undefined|NaN/.test(text + built.name), `${x}+${y}: ${text}`);
      assert.ok(built.rank >= 1);
      if (built.passive) continue;
      assert.equal(blockedBy(s, 'x'), null, `${x}+${y}`); const was = JSON.stringify([s.hp, E(s), s.fight.you, s.fight.things, s.fight.answers, s.fight.stance]); useSkill(s, 'x');
      assert.notEqual(JSON.stringify([s.hp, E(s), s.fight.you, s.fight.things, s.fight.answers, s.fight.stance]), was);
      while (!s.fight.over && s.fight.turn < 5) endTurn(s);
    }
  }
});
test('a merged skill does more than either half would at the same cost', () => {
  for (const [a, b] of pairs) {
    if (isSecret(fresh(a), fresh(b))) continue;
    const m = worth(build(merge(fresh(a), fresh(b)))); const both = [a, b].map((id) => worth(build(fresh(id))));
    for (const w of both) for (const k in w) if (!['cheap', 'soon', 'lose'].includes(k)) assert.ok(m[k] > 0 || w[k] <= 0, `${a}+${b} lost ${k}`);
  }
});
test('merging keeps the practice and the changes, and frees a place', () => {
  const s = bare({ skills: ['dirt', 'trip', 'ember'], equipped: ['dirt', 'trip', 'ember'] });
  s.know.dirt = { ...fresh('dirt', 3), ups: [['Wet Soil', { add: [{ k: 'put', c: 'bleed', n: 3 }] }]], took: 1 }; s.know.trip = fresh('trip', 2);
  const id = P.mergeSkills(s, 'dirt', 'trip'); assert.deepEqual(s.skills, [id, 'ember']); assert.deepEqual(s.equipped, ['ember', id]); assert.equal(s.know.dirt, undefined);
  assert.equal(s.know[id].uses, 7); assert.ok(build(s.know[id]).fx.some((e) => e.c === 'bleed')); assert.equal(choicesDue(s.know[id]), 0);
  assert.ok(Array.from({ length: 60 }, (_, i) => P.skillOffers({ ...s, rng: i })).flat().includes('dirt'), 'it can be learned again');
});
test('three skills can go into one, not four until level 20, and never Strike or Brace', () => {
  const three = merge(merge(fresh('dirt'), fresh('trip')), fresh('ember')); assert.equal(build(three).bases.length, PARTS);
  assert.ok(!canMerge(three, fresh('spur'))); assert.ok(canMerge(three, fresh('spur'), partsFor({ level: 20 }))); assert.ok(!canMerge(three, fresh('spur'), partsFor({ level: 19 }))); assert.ok(!canMerge(fresh('strike'), fresh('spur'))); assert.ok(!canMerge(fresh('spur'), fresh('brace')));
  let r = 1; const roll = () => { r = (r * 1103515245 + 12345) % 2147483648; return r / 2147483648; }; const any = () => ids[Math.floor(roll() * ids.length)];
  for (let i = 0; i < 1200; i++) {
    const a = merge(fresh(any(), 1 + Math.floor(roll() * TOP_SKILL)), fresh(any())); const c = fresh(any(), 1 + Math.floor(roll() * TOP_SKILL)); const k = roll() < 0.5 ? merge(a, c) : merge(c, a);
    while (choicesDue(k) > 0) { const o = changesFor(k, roll); assert.ok(o[1]); k.ups.push(o[Math.floor(roll() * 2)]); k.took += 1; }
    const s = holding(k, { hp: 30 }, { hp: 60 }); assert.ok(!/undefined|NaN/.test(describe(s, 'x')));
    for (let t = 0; t < 6 && !s.fight.over; t++) { if (!blockedBy(s, 'x')) useSkill(s, 'x'); if (s.fight.over) break; const f = forecast(s); const hp = s.hp; endTurn(s); assert.equal(hp - s.hp, f.youLose); }
    assert.ok(Number.isInteger(s.hp) && Number.isInteger(E(s).hp) && s.fight.you.stamina < 12, JSON.stringify(k));
  }
});
test('the secret pairs are real pairs with their own names, and work either way round', () => {
  for (const key of Object.keys(RECIPES)) {
    const [a, b] = key.split('+'); assert.equal([a, b].sort().join('+'), key); assert.ok(SKILLS[a] && SKILLS[b], key);
    const x = build(merge(fresh(a), fresh(b))); assert.equal(x.name, RECIPES[key].name); assert.deepEqual(build(merge(fresh(b), fresh(a))).fx, x.fx); assert.ok(x.secret);
    assert.ok(![a, b].some((id) => beats(build(fresh(id)), x)), `${key} is worse than what went into it`);
  }
  assert.equal(new Set(Object.values(RECIPES).map((r) => r.name)).size, Object.keys(RECIPES).length);
});

test('stances last, and a new one replaces the old', () => {
  const s = versus(); useSkill(s, 'vigil'); assert.equal(s.fight.you.block, 3); assert.equal(E(s).rot, 3); endTurn(s); assert.equal(s.fight.you.block, 3); assert.equal(E(s).rot, 6); assert.equal(blockedBy(s, 'vigil'), 'You already stand like this');
  useSkill(s, 'cleaver'); useSkill(s, 'strike'); assert.equal(E(s).hp, 492); endTurn(s); assert.equal(s.fight.you.block, 0); assert.equal(s.fight.you.edge, 3);
});
test('counters wait for a blow', () => {
  const s = versus(); useSkill(s, 'hook'); assert.equal(E(s).bleed, 0); endTurn(s); assert.equal(s.hp, 38); assert.ok(E(s).bleed > 0); E(s).move = 'yoke'; const b = E(s).bleed; useSkill(s, 'hook'); endTurn(s); assert.ok(E(s).bleed < b, 'nothing hit you, so nothing answers');
  const t = versus(); useSkill(t, 'ribs'); endTurn(t); assert.equal(E(t).hp, 493);
});
test('rites arrive later and lingering things act for some turns', () => {
  const s = versus(); useSkill(s, 'bell'); endTurn(s); assert.equal(E(s).rot, 0); endTurn(s); assert.equal(E(s).rot, 28); assert.equal(s.fight.things.length, 0);
  const t = versus(); useSkill(t, 'moths'); for (let i = 0; i < 5; i++) endTurn(t); assert.equal(E(t).hp, 485);
});
test('passive skills are always on and cannot be pressed', () => {
  const s = versus({ equipped: ['wick', 'scar'], skills: ['wick', 'scar'] }); assert.equal(blockedBy(s, 'wick'), 'Always on'); assert.equal(E(s).burn, 2); endTurn(s); assert.equal(E(s).burn, 3);
  useSkill(s, 'quicken'); assert.equal(s.fight.you.block, 3); assert.equal(s.fight.you.edge, 4, '2 kept from the blow, 2 more now');
});
test('Sapped lowers every blow until it has moved', () => { const s = versus(); useSkill(s, 'hands'); assert.equal(intent(s).dmg, 1); endTurn(s); assert.equal(s.hp, 39); assert.equal(E(s).sap, 0); });

test('a choice is offered in the game when a skill reaches it, and merging at the coach works', () => {
  let grew = 0; let merged = 0;
  for (let seed = 1; seed < 12; seed++) {
    const s = newGame(seed); let n = seed;
    for (let i = 0; i < 4000 && s.screen.type !== 'end'; i++) {
      const a = actions(s); const m = a.filter((x) => x.do === 'merge'); const u = a.filter((x) => x.do === 'skill'); n = (n * 1103515245 + 12345) % 2147483648;
      const from = s.screen.type; const id = s.screen.id; const go = m.length && n % 3 === 0 ? m[n % m.length] : u.length ? u[n % u.length] : a[n % a.length]; const had = s.skills.length; act(s, go);
      if (from === 'grow') { grew += 1; assert.ok(s.know[id].ups.length); }
      if (go.do === 'merge') { merged += 1; assert.equal(s.skills.length, had - 1); assert.ok(!s.know[go.a] && !s.know[go.b]); }
      assert.deepEqual(Object.keys(s.know).sort(), ['strike', 'brace', ...s.skills].sort()); assert.ok(s.equipped.every((x) => s.skills.includes(x)) && s.equipped.length <= 5);
    }
  }
  assert.ok(grew > 20 && merged > 10, `${grew} ${merged}`);
});
