import test from 'node:test';
import assert from 'node:assert/strict';
import { EPISODES } from '../js/story/index.js';
import { useSkill, endTurn, forecast, intent, blockedBy, describe, useAbility, stepIn, canStepIn, startFight, men } from '../js/rules/fight.js';
import { fresh, look } from '../js/rules/skills.js';
import { SKILLS, BASICS } from '../js/data/skills.js';
import { CREATURES, MAJORS, TRAITS } from '../js/data/creatures.js';
import { ALONE } from '../js/rules/mods.js';
import { bare, versus, REAL_ALONE } from './helpers.js';

const E = (s) => s.fight.enemy;

test('Strike does 5, and more with practice', () => {
  const s = versus(); useSkill(s, 'strike'); assert.equal(E(s).hp, 495);
  const t = versus(); t.know.strike = fresh('strike', 5); useSkill(t, 'strike'); assert.equal(E(t).hp, 493);
});
test('Trip then Execute does three times the damage', () => {
  const s = versus(); useSkill(s, 'trip'); useSkill(s, 'execute'); assert.equal(E(s).hp, 500 - 4 - 30);
});
test('Prone halves the next blow and then ends', () => {
  const s = versus(); useSkill(s, 'trip'); assert.equal(intent(s).dmg, 4); endTurn(s); assert.equal(s.hp, 36); assert.equal(E(s).prone, 0);
});
test('Bleeding hurts it when it moves, then falls by 1', () => {
  const s = versus(); useSkill(s, 'vein'); endTurn(s); assert.equal(E(s).hp, 500 - 2 - 4); assert.equal(E(s).bleed, 3);
});
test('Burning hurts at the end of your turn, then halves', () => {
  const s = versus(); useSkill(s, 'ember'); useSkill(s, 'oil'); assert.equal(E(s).burn, 12); endTurn(s); assert.equal(E(s).hp, 488); assert.equal(E(s).burn, 6);
});
test('Exposed adds half to every hit, for this turn and the next', () => {
  const s = versus(); useSkill(s, 'glare'); useSkill(s, 'strike'); assert.equal(E(s).hp, 500 - 3 - 7); endTurn(s); assert.equal(E(s).exposed, 1); endTurn(s); assert.equal(E(s).exposed, 0);
});
test('Rotting kills only once it has moved', () => {
  const s = versus({}, { hp: 9 }); useSkill(s, 'dirt'); assert.equal(s.fight.over, null); endTurn(s); assert.equal(s.fight.over, 'won'); assert.equal(s.hp, 32);
});
test('Dread at 3 costs it a move and then takes 4', () => {
  const s = versus({ with: 'agnes' }); useSkill(s, 'hands'); useAbility(s); assert.ok(intent(s).stunned); endTurn(s); assert.equal(s.hp, 40); assert.equal(E(s).dreadMax, 4);
});
test('block absorbs, and is gone next turn', () => {
  const s = versus(); useSkill(s, 'brace'); useSkill(s, 'brace'); endTurn(s); assert.equal(s.hp, 40); assert.equal(s.fight.you.block, 0);
});
test('skills work once per turn, Strike and Brace do not run out', () => {
  const s = versus(); useSkill(s, 'trip'); assert.equal(blockedBy(s, 'trip'), 'Used this turn'); assert.throws(() => useSkill(s, 'trip')); useSkill(s, 'strike'); useSkill(s, 'strike'); assert.equal(blockedBy(s, 'strike'), 'Not enough Stamina');
});
test('some skills need a wait', () => {
  const s = versus(); useSkill(s, 'snuff'); endTurn(s); assert.equal(blockedBy(s, 'snuff'), 'Ready in 3 turns');
  const t = versus(); useSkill(t, 'borrowed'); endTurn(t); assert.equal(blockedBy(t, 'borrowed'), 'Ready in 5 turns');
});
test('Borrowed Time stops at 1 Health', () => { const s = versus({ hp: 1 }, { move: 'drop' }); useSkill(s, 'borrowed'); E(s).grow = 50; endTurn(s); assert.equal(s.hp, 1); assert.equal(s.fight.over, null); });
test('you cannot spend Health you do not have', () => { const s = versus({ hp: 3 }); assert.equal(blockedBy(s, 'spur'), 'Not enough Health'); });

test('being alone makes Strike and Brace better', () => {
  Object.assign(ALONE, REAL_ALONE); const s = versus(); useSkill(s, 'strike'); useSkill(s, 'brace'); assert.equal(E(s).hp, 493); assert.equal(s.fight.you.block, 11);
  const t = versus({ with: 'bram' }); useSkill(t, 'strike'); assert.equal(E(t).hp, 495); Object.assign(ALONE, { strike: 0, brace: 0 });
});
test('every skill does something and describes itself in and out of a fight', () => {
  for (const id of Object.keys({ ...BASICS, ...SKILLS })) {
    assert.ok(describe(bare(), id).length > 5, id);
    if (look(bare(), id).passive) continue;
    const s = versus({ hp: 20 }); Object.assign(E(s), { bleed: 3, burn: 3, rot: 3, prone: 0 });
    const strip = () => JSON.stringify([s.hp, E(s), { ...s.fight.you, stamina: 0 }, s.fight.answers, s.fight.things, s.fight.stance, s.fight.you.stamina + (SKILLS[id] || BASICS[id]).cost]);
    assert.ok(!/undefined|NaN/.test(describe(s, id)), id);
    const before = strip().replace(/,\d+\]$/, ''); useSkill(s, id); assert.notEqual(strip(), before, id);
  }
});
test('the number a skill shows is the number it does', () => {
  for (const id of ['strike', 'trip', 'vein', 'carve', 'spur', 'mouth', 'twist', 'flare', 'spite', 'execute']) {
    for (const cls of [null, 'flenser']) {
      const s = versus({ hp: 20, level: 6, cls, wounds: ['ribs'] }); Object.assign(E(s), { bleed: 5, burn: 5, exposed: 1 });
      const text = describe(s, id); const shown = (text.match(/\((\d+)\)/) || text.match(/(\d+) damage/))[1];
      const hp = E(s).hp; useSkill(s, id); assert.equal(hp - E(s).hp, +shown, `${id} ${cls} ${text}`);
    }
  }
});

test('what is shown is what happens: forecast matches for hundreds of random turns', () => {
  for (let seed = 1; seed < 400; seed++) {
    const ids = Object.keys(CREATURES); const tr = Object.keys(TRAITS);
    const s = bare({ rng: seed, with: ['crane', 'bram', 'agnes', 'nettle', null][seed % 5], hp: 25, skills: [] });
    startFight(s, { id: ids[seed % ids.length], trait: tr[seed % tr.length], level: 1 + (seed % 5), place: 'road' });
    for (let i = 0; i < 6 && !s.fight.over; i++) {
      if (seed % 2) useSkill(s, 'strike');
      if (s.fight.over) break;
      const fc = forecast(s); const hp = s.hp; const w = s.with; const chp = w ? s.party[w].hp : 0;
      const it = intent(s); const b = s.fight.you.bleed; const total = it.onYou * it.hits; const hits = ['you', 'both'].includes(it.target) && !E(s).bleed && !fc.wins && !E(s).burn;
      const block = s.fight.you.block;
      endTurn(s);
      assert.equal(hp - s.hp, fc.youLose); assert.equal(s.fight.over === 'lost', fc.youFall);
      if (w) assert.equal(chp - s.party[w].hp, fc.compLoses);
      if (hits && s.hp > 0 && s.fight.over !== 'won') assert.equal(hp - s.hp, Math.max(0, total - block) + b, `${seed} ${it.name}`);
    }
  }
});

test('a companion at 0 Health is dead for good, in any fight', () => {
  const s = versus({ with: 'crane' }, { target: 'with' }); s.party.crane.hp = 5;
  assert.equal(forecast(s).compDies, 'crane'); endTurn(s); assert.equal(s.party.crane.alive, false); assert.equal(s.with, null); assert.equal(s.fight.over, null);
});
test('you can step in front of a blow', () => {
  const s = versus({ with: 'crane' }, { target: 'with' }); assert.ok(canStepIn(s)); stepIn(s); endTurn(s); assert.equal(s.party.crane.hp, 26); assert.equal(s.hp, 32);
});
test('Bram takes the next blow at half', () => { const s = versus({ with: 'bram' }); useAbility(s); endTurn(s); assert.equal(s.hp, 40); assert.equal(s.party.bram.hp, 36); assert.equal(s.fight.hold, false); });
test('Suture heals and stops bleeding', () => { const s = versus({ with: 'crane', hp: 10 }); s.fight.you.bleed = 3; useAbility(s); assert.equal(s.hp, 22); assert.equal(s.fight.you.bleed, 0); assert.throws(() => useAbility(s)); });
test('when you fall, whoever covers you lives only if they can take its next move', () => {
  let lived = 0, died = 0;
  for (let rng = 1; rng < 60; rng++) {
    const s = versus({ hp: 1, with: 'crane', rng }, { id: 'doorman', move: 'letter' }); s.party.crane.hp = 9; const fc = forecast(s); endTurn(s);
    assert.equal(s.fight.over, 'lost'); const c = s.fight.cover; assert.equal(c.lives, 9 > c.dmg); assert.equal(s.party.crane.alive, c.lives); assert.equal(fc.covering, !c.lives);
    c.lives ? lived++ : died++;
  }
  assert.ok(lived && died);
});

test('traits', () => {
  let s = versus({}, { trait: 'second', hp: 5 }); E(s).maxHp = 30; useSkill(s, 'strike'); assert.equal(s.fight.over, null); assert.equal(E(s).hp, 10); useSkill(s, 'strike'); useSkill(s, 'strike'); assert.equal(s.fight.over, 'won');
  s = versus({}, { trait: 'legs' }); useSkill(s, 'trip'); assert.equal(E(s).prone, 0);
  s = versus({}, { trait: 'wet' }); useSkill(s, 'ember'); assert.equal(E(s).burn, 3);
  s = versus({}, { trait: 'nails' }); useSkill(s, 'strike'); assert.equal(s.hp, 39);
  s = versus({}, { trait: 'hungry' }); E(s).hp = 400; endTurn(s); assert.equal(E(s).hp, 404);
  s = versus({}, { trait: 'face' }); assert.equal(s.fight.you.stamina, 2); endTurn(s); assert.equal(s.fight.you.stamina, 2); endTurn(s); assert.equal(s.fight.you.stamina, 3);
});
test('a ward broken in time cancels the move and what follows', () => {
  const s = bare(); startFight(s, { id: 'postman', level: 1 }); Object.assign(E(s), { move: 'find', ward: 14, hp: 100, maxHp: 100 });
  useSkill(s, 'strike'); useSkill(s, 'strike'); assert.equal(E(s).ward, 4); useSkill(s, 'strike'); assert.ok(intent(s).stunned); endTurn(s); assert.notEqual(E(s).move, 'deliver');
});
test('the major fights keep their own rules', () => {
  let s = bare(); startFight(s, { id: 'toll', level: 3 }); useSkill(s, 'strike'); useSkill(s, 'strike'); assert.equal(s.hp, 40); useSkill(s, 'strike'); assert.equal(s.hp, 37);
  s = bare(); startFight(s, { id: 'company', level: 5 }); assert.equal(men(E(s)), 3); E(s).hp = 40; assert.equal(men(E(s)), 2); E(s).hp = 30; assert.equal(men(E(s)), 1);
  // Six, sixteen, ten and forty-six in the first two episodes, and three, four, one and six in each after that.
  const more = EPISODES.length - 2;
  assert.deepEqual([MAJORS, CREATURES, TRAITS, SKILLS].map((x) => Object.keys(x).length), [6 + 3 * more, 16 + 4 * more, 10 + more, 46 + 6 * more]);
});
test('nothing can be stopped from moving more than once in three turns', () => {
  const s = versus(); const stopped = [];
  for (let i = 0; i < 7; i++) { s.hp = 40; s.fight.waits = {}; s.fight.you.stamina = 9; useSkill(s, 'snuff'); stopped.push(!!E(s).stunned); endTurn(s); }
  assert.deepEqual(stopped, [true, false, false, true, false, false, true]);
});
