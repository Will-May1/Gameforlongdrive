// Plays the episode automatically, many times, and reports how it went.
//   npm run simulate -- 200
import { newGame, actions, act, trace } from '../js/game.js';
import { startFight, useSkill, useAbility, stepIn, endTurn, blockedBy, abilityBlockedBy, canStepIn, TUNE } from '../js/rules/fight.js';
import { maxHp } from '../js/rules/mods.js';
import { look, choicesDue } from '../js/rules/skills.js';
import { skillOffers, learn, takeChange, changeOffers, rollLoot, scar, classOffers, vowOffers, habitOffers, natureOffers, mergeSkills, skillTop, TOPS, VOW_AT, HABIT_AT, NATURE_AT } from '../js/rules/progress.js';
import { usesFor, canMerge, partsFor } from '../js/rules/skills.js';
import { CLUES } from '../js/data/clues.js';
import { MAJORS } from '../js/data/creatures.js';
import { readSave, writeSave } from '../js/save.js';
import { rand, pick } from '../js/rules/rng.js';
import { SKILLS } from '../js/data/skills.js';
import { pathToFileURL } from 'node:url';
import { execFile } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { availableParallelism } from 'node:os';

// Copies only what a fight can change. Much quicker than structuredClone.
function copy(s) {
  const f = s.fight;
  return {
    ...s, schoolUse: { ...s.schoolUse }, party: Object.fromEntries(Object.entries(s.party).map(([k, p]) => [k, { ...p }])),
    fight: { ...f, enemy: { ...f.enemy }, you: { ...f.you }, log: [], record: null, deaths: [...f.deaths], used: [...f.used], freed: [...f.freed], practice: { ...f.practice }, things: f.things.map((t) => ({ ...t })), answers: [...f.answers], waits: { ...f.waits } },
  };
}
const words = (t) => t.split(/\s+/).length;

function doFight(s, a) {
  if (a.do === 'skill') useSkill(s, a.id);
  else if (a.do === 'ability') useAbility(s);
  else if (a.do === 'step') stepIn(s);
}
const WORTH = { hit: 0.8, block: 0.7, heal: 1, edge: 1.5, barb: 0.5 };
const PUT = { rot: 0.45, burn: 1.5, bleed: 2, dread: 3, sap: 1, exposed: 4, prone: 4 };
const worth = (fx) => fx.reduce((t, x) => t + (x.k === 'put' ? PUT[x.c] : WORTH[x.k] || 0) * (x.n || 1) * (x.x || 1), 0);
// How good a position is once the turn has been ended.
function value(s, w) {
  const f = s.fight;
  const e = f.enemy;
  if (f.over === 'lost') return -1000;
  const c = s.with && s.party[s.with];
  let v = s.hp * 1.0 + (c ? c.hp * 0.6 : w ? -60 : 0);
  if (f.over === 'won') return v + 200;
  v -= e.hp * 0.9 + e.block * 0.3;
  // What is still to come from things already set going.
  for (const t of f.things) v += worth(t.fx) * t.left * 0.8;
  v += (f.you.stamina - 3) * 7;
  if (f.stance) v += worth(f.stance.fx) * 2.5;
  // What a big fight has built up against you.
  v -= f.you.plates * 4 + f.you.fever * 1.5 + f.gone.length * 10 + e.hold * 1.5 + e.bags * 6;
  v += Math.min(e.rot, e.hp) * 0.55 + e.bleed * 2.5 + e.burn * 0.9 + e.dread * 3 + (e.exposed ? 4 : 0) + (e.stunned ? 8 : 0);
  return v;
}
// Looks through what can be done this turn and picks the best line. `care` is how
// many positions it bothers to consider: 1 is a careless player, 300 a thorough one.
export function bestTurn(s, care = 200, noise = () => 0) {
  const w = !!s.with;
  let best = null;
  let seen = 0;
  const keys = new Set();
  const list = (x) => {
    if (x.fight.over) return [];
    const a = ['strike', 'brace', ...x.equipped].filter((id) => !blockedBy(x, id)).map((id) => ({ do: 'skill', id }));
    if (!abilityBlockedBy(x)) a.push({ do: 'ability' });
    if (canStepIn(x)) a.push({ do: 'step' });
    return a;
  };
  const queue = [{ s: copy(s), path: [] }];
  while (queue.length && seen < care) {
    const { s: x, path } = queue.shift();
    seen += 1;
    const end = copy(x);
    if (!end.fight.over) endTurn(end);
    const v = value(end, w) + noise();
    if (!best || v > best.v) best = { v, path };
    for (const a of list(x)) {
      const y = copy(x);
      doFight(y, a);
      const k = JSON.stringify([y.hp, y.fight.enemy, y.fight.you, y.fight.used.slice().sort(), y.fight.abilityWait, y.fight.stance, y.fight.things, y.fight.answers.length]);
      if (!keys.has(k)) { keys.add(k); queue.push({ s: y, path: [...path, a] }); }
    }
  }
  return best.path;
}

const NOSY = /_(back|plate|paint|fruit|grass|horses|box|coaches|window|six|slips|stack|river|copies|bags|paper|marks|cellar|notice|people|shop|kitchen|garden|board|books|register|child|pools|boats|girl|pub|machines|side|piano|marks|lid|wheel|hedge|drawing|drawer|signs|wall|labels|beds|chart|desk|roots|pit|copy_[a-z]+)$/;
// The way things can stand when an episode begins, for trying each one in every state without playing up to it.
const ENDS = [null, 'finish', 'finish_two', 'three_finish', 'four_finish', 'five_finish'];
const LATER = [[], [], ['deal', 'refused', 'owned_up', 'claimed', 'copied', 'weighed_open', 'told_crane', 'told_bram', 'told_agnes', 'told_nettle', 'told_tamsin', 'claimed_crane', 'claimed_nettle', 'case_found', 'called_back', 'breath_held', 'gilpin_told'],
  ['carrow_done', 'agnes_done', 'edwin_follows', 'tried_out', 'copy_true', 'told_ellis', 'tea_talked', 'church_talked'],
  ['bram_done', 'tamsin_done', 'gilpin_gone', 'saltmere_done', 'saw_hill', 'crab_settled', 'hob_kind', 'knows_hob'],
  ['crane_done', 'ward_counted', 'harrow_done', 'took_cure', 'told_count', 'will_count', 'has_drawing']];
// Somebody who might have finished episode `after`.
export function arriveAfter(seed, after, { dead = null, flags = null } = {}) {
  const s = arrival(seed, { dead, flags });
  if (after === 1) return s;
  const r = { rng: seed * 977 };
  const maybe = (p) => rand(r) < p;
  s.episode = after;
  s.vow = pick(r, vowOffers(s));
  const top = TOPS[after] - Math.floor(rand(r) * 3);
  while (s.level < top) {
    s.level += 1;
    const id = pick(r, skillOffers(s));
    learn(s, id);
    s.know[id].uses = Math.floor(rand(r) * usesFor(Math.min(skillTop(s), 4 + 2 * after)));
    while (choicesDue(s.know[id]) > 0) takeChange(s, id, changeOffers(s, id)[Math.floor(rand(r) * 2)]);
    if (s.skills.length > 7) {
      const pairs = s.skills.flatMap((a) => s.skills.filter((b) => canMerge(s.know[a], s.know[b], partsFor(s))).map((b) => [a, b]));
      if (pairs.length) { const [a, b] = pick(r, pairs); const m = mergeSkills(s, a, b); while (choicesDue(s.know[m]) > 0) takeChange(s, m, changeOffers(s, m)[0]); }
    }
  }
  if (s.level >= HABIT_AT) s.habit = pick(r, habitOffers());
  if (s.level >= NATURE_AT) s.nature = pick(r, natureOffers());
  for (let i = 0; i < 3 * after; i++) rollLoot(s, 0.5);
  if (dead ? !dead.includes('tamsin') : maybe(0.7)) s.party.tamsin = { alive: true, hp: 28, trust: Math.floor(rand(r) * 5) - 1 };
  else s.party.tamsin = { alive: false, hp: 0, trust: 0, how: maybe(0.5) ? 'bearers' : 'pew' };
  // Each of the lost was lost in some particular way, and the story remembers which.
  for (const id of ['crane', 'bram', 'agnes', 'nettle']) {
    const p = s.party[id];
    delete s.flags[`taken_${id}`];
    if (p.alive) continue;
    p.how = pick(r, ['host', 'let', 'given', 'bearers', 'flock', ...(id === 'bram' ? ['company'] : [])]);
    s.flags[`mourned_${id}`] = maybe(0.8);
    if (p.how === 'host' || p.how === 'bearers') s.flags[`taken_${id}`] = true;
    if (p.how === 'let') { s.flags.let_go = true; s.flags[`leaving_${id}`] = true; }
    if (p.how === 'company') { s.flags.bram_went = true; delete s.flags.company_follows; delete s.flags.bram_opened; }
    if (p.how === 'given') { s.flags.gave = true; s.flags[`gave_${id}`] = true; }
    if (!dead && !s.flags.copied_in && maybe(0.3)) { s.flags.copied_in = true; s.flags[`copy_${id}`] = true; s.party[id] = { alive: true, hp: 20, trust: 1 }; }
  }
  for (let e = 2; e <= after; e++) for (const f of LATER[e]) if (flags ? flags.includes(f) : maybe(0.4)) s.flags[f] = true;
  if (s.flags.edwin_follows) { delete s.flags.carrow_done; delete s.flags.agnes_done; }
  for (const c of Object.keys(CLUES)) if ((CLUES[c].ep || 1) > 1 && CLUES[c].ep <= after && maybe(0.8)) s.clues.push(c);
  for (const id in s.party) s.party[id].trust = Math.min(4, s.party[id].trust);
  s.hp = maxHp(s);
  s.at = { scene: ENDS[after], pc: 0 };
  return s;
}
// Somebody who might have finished episode one, without playing it: used to try episode two in every state.
const LEFT = ['gave', 'let_go', 'company_follows', 'bram_opened', 'shouted', 'toll_name', 'card_sharp', 'crane_knows', 'ticket', 'chalk', 'asked_for'];
export function arrival(seed, { dead = null, flags = null } = {}) {
  const s = newGame(seed);
  const r = { rng: seed * 131 };
  s.level = 7 + Math.floor(rand(r) * 2);
  for (let i = 0; i < s.level; i++) {
    const id = pick(r, skillOffers(s));
    learn(s, id);
    s.know[id].uses = Math.floor(rand(r) * 30);
    while (choicesDue(s.know[id]) > 0) takeChange(s, id, changeOffers(s, id)[0]);
  }
  for (let i = 0; i < 5; i++) rollLoot(s, 0.8);
  for (let i = 0; i < Math.floor(rand(r) * 4); i++) scar(s);
  s.cls = classOffers(s)[0];
  for (const id of ['crane', 'bram', 'agnes', 'nettle']) {
    s.party[id].trust = Math.floor(rand(r) * 6) - 2;
    if (dead ? dead.includes(id) : rand(r) < 0.35) {
      Object.assign(s.party[id], { alive: false, hp: 0, how: 'host' });
      if (rand(r) < 0.8) s.flags[`mourned_${id}`] = true;
      if (rand(r) < 0.3) s.flags[`taken_${id}`] = true;
    }
  }
  for (const f of LEFT) if (flags ? flags.includes(f) : rand(r) < 0.4) s.flags[f] = true;
  for (const c of ['glove', 'coins', 'ledger', 'paint', 'ring', 'key', 'horses', 'manifest', 'measure', 'daylight']) if (rand(r) < 0.8) s.clues.push(c);
  s.hp = maxHp(s);
  s.at = { scene: 'finish', pc: 0 };
  s.screen = { type: 'end' };
  return s;
}

const PLAY = {
  // Rests when hurt, takes along whoever is healthiest, wears new gear, picks skills at random.
  sensible(s, r, o) {
    const t = s.screen;
    const list = actions(s);
    if (t.type === 'end') return { do: 'episode' };
    if (t.type === 'coach') {
      const rest = list.find((a) => a.do === 'rest');
      if (rest && s.hp < maxHp(s) * 0.6) return rest;
      if (!s.with && !o.alone) {
        const c = list.filter((a) => a.do === 'with' && a.id).sort((a, b) => s.party[b.id].hp - s.party[a.id].hp)[0];
        if (c && s.party[c.id].hp > 8) return c;
      }
      if (o.merge && s.skills.length > 3 && r() < o.merge) {
        const m = list.filter((a) => a.do === 'merge');
        if (m.length) return m[Math.floor(r() * m.length)];
      }
      const eq = list.find((a) => a.do === 'equip');
      if (eq) return eq;
      return { do: 'leave' };
    }
    // A curious player works out what to say about half of the time.
    if (t.type === 'confront' && o.curious && r() < 0.5) { const hit = list.find((a) => t.right.includes(a.id)); if (hit) return hit; }
    if (t.type === 'level' && o.school) {
      const own = t.offers.filter((id) => SKILLS[id].school === o.school);
      if (own.length) return { do: 'learn', id: own[Math.floor(r() * own.length)] };
    }
    if (t.type === 'story' && t.choices && t.shown === t.paras.length) {
      const i = t.choices.map((c, k) => k);
      const hunts = i.filter((k) => /hunt/.test(t.choices[k].to));
      const back = i.filter((k) => /_coach$/.test(t.choices[k].to));
      const gives = i.filter((k) => /^give_/.test(t.choices[k].to));
      // Somebody who might do anything, for reaching the corners of the story.
      if (o.wander) { const any = i.filter((k) => !gives.includes(k)); return { do: 'choose', i: any[Math.floor(r() * any.length)] }; }
      if (back.length && !s.restUsed && s.hp < maxHp(s) * 0.5) return { do: 'choose', i: back[0] };
      if (hunts.length && s.hp > maxHp(s) * 0.75 && r() < o.hunt) return { do: 'choose', i: hunts[0] };
      const rest = i.filter((k) => !hunts.includes(k) && !back.includes(k) && !gives.includes(k));
      // A curious player looks at everything in a place before going on.
      const nosy = o.curious ? rest.filter((k) => NOSY.test(t.choices[k].to) && !['toll_window', 'shop_back', 'church_service'].includes(t.choices[k].to)) : [];
      const from = nosy.length ? nosy : rest;
      return { do: 'choose', i: from[Math.floor(r() * from.length)] };
    }
    return list[Math.floor(r() * list.length)];
  },
};

export function playthrough(seed, o = {}) {
  const opts = { care: 200, hunt: 0.15, merge: 0.35, ...o };
  let x = seed * 7919 + 1;
  const r = () => { x = (Math.imul(x, 1103515245) + 12345) >>> 0; return ((x >>> 16) & 0x7fff) / 32768; };
  const scenes = new Set();
  trace.scene = (name) => scenes.add(name);
  const s = opts.from ? opts.from(seed) : newGame(seed);
  const last = opts.last || 1;
  if (opts.prepare) opts.prepare(s);
  const log = { fights: [], scenes, words: 0, gap: 0, worst: 0, worstAt: null, taps: 0, turns: 0, picks: [] };
  let plan = null;
  let read = null;
  for (let step = 0; step < 6000 * last; step++) {
    if (opts.each) opts.each(s);
    const t = s.screen;
    if (t.type === 'end' && s.episode >= last) { log.state = s; return log; }
    log.taps += 1;
    if (t.type === 'story') {
      const p = t.paras[t.shown - 1];
      const n = p && p !== read ? words(p.text) : 0;      // choices can appear under text already read
      read = p;
      log.words += n;
      log.gap += n;
      if (log.gap > log.worst) { log.worst = log.gap; log.worstAt = s.at.scene; }
      if (t.choices && t.shown >= t.paras.length) log.gap = 0;
    } else log.gap = 0;
    let a;
    if (t.type === 'fight') {
      if (opts.lose) a = { do: 'end' };
      else {
        if (!plan) { plan = bestTurn(s, opts.care, opts.noise ? () => (r() - 0.5) * opts.noise : undefined); log.turns += 1;
          log.picks.push({ fight: log.fights.length, set: plan.map((x) => x.id || x.do).sort().join(' '), can: ['strike', 'brace', ...s.equipped].filter((id) => !blockedBy(s, id)) });
        }
        a = plan.shift() || { do: 'end' };
      }
      const spec = s.fight.spec;
      const turn = s.fight.turn;
      act(s, a);
      if (a.do === 'end' || s.screen.type !== 'fight') plan = null;
      if (s.screen.type === 'result') log.fights.push({ ...spec, ep: s.episode, won: s.screen.won, turn, deaths: s.screen.deaths.length, hp: s.hp / maxHp(s), lvl: s.level, cls: s.cls, equipped: s.equipped.flatMap((id) => look(s, id).bases), merged: s.equipped.filter((id) => s.know[id].from).length });
      continue;
    }
    a = PLAY.sensible(s, r, opts);
    act(s, a);
  }
  throw new Error(`Seed ${seed} never finished: ${s.at.scene} ${s.screen.type}`);
}

// Which episode to report on: EPISODE=2 plays through to the end of the second.
const LAST = +(process.env.EPISODE || 1);
// `noise` is how badly the player misjudges a position. The typical player is the one to tune for.
const T = { care: 60, noise: 45 };
const MODES = {
  typical: T, thorough: { care: 250 }, curious: { ...T, curious: true }, careless: { care: 25, noise: 90 }, alone: { ...T, alone: true },
  unmerged: { ...T, merge: 0 }, butcher: { ...T, school: 'butcher' }, lantern: { ...T, school: 'lantern' }, grave: { ...T, school: 'grave' }, marrow: { ...T, school: 'marrow' },
};
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const n = +(process.argv[2] || 100);
  const mode = process.argv[3];
  for (const kv of (process.env.TUNE || '').split(',').filter(Boolean)) { const [k, v] = kv.split('='); TUNE[k] = +v; }
  if (!mode) {
    // One process per kind of player, a few at a time.
    const queue = Object.keys(MODES);
    const next = () => { const m = queue.shift(); if (m) execFile(process.execPath, [process.argv[1], n, m], (e, out, err) => { process.stdout.write(out + err); next(); }); };
    for (let i = 0; i < Math.min(4, availableParallelism()); i++) next();
  } else {
    const pct = (a, b) => `${b ? Math.round((100 * a) / b) : 0}%`;
    const runs = [];
    // SAVES=folder keeps the end of each game there, so that the next episode can start from it instead of from the beginning.
    const dir = process.env.SAVES;
    const kept = (e, i) => `${dir}/${mode}-${e}-${i}.json`;
    if (dir) mkdirSync(dir, { recursive: true });
    for (let i = 1; i <= n; i++) {
      const from = dir && existsSync(kept(LAST - 1, i)) ? () => readSave(readFileSync(kept(LAST - 1, i), 'utf8')) : undefined;
      const r = playthrough(i, { ...MODES[mode], last: LAST, from });
      if (dir) writeFileSync(kept(LAST, i), writeSave(r.state));
      runs.push(r);
    }
    // Only the last episode played.
    for (const r of runs) r.fights = r.fights.filter((x) => x.ep === LAST);
    const f = runs.flatMap((r) => r.fights);
    const ord = f.filter((x) => !x.major);
    const maj = f.filter((x) => x.major);
    const mean = (g) => (runs.reduce((t, r) => t + g(r), 0) / runs.length).toFixed(1);
    const dead = runs.map((r) => Object.values(r.state.party).filter((p) => !p.alive && !p.away).length);
    const long = [...runs].sort((a, b) => b.worst - a.worst)[0];
    let out = `\n${mode}: ordinary won ${pct(ord.filter((x) => x.won).length, ord.length)}, major won ${pct(maj.filter((x) => x.won).length, maj.length)} (${Object.keys(MAJORS).filter((id) => maj.some((x) => x.id === id)).map((id) => { const m = maj.filter((x) => x.id === id); return `${id} ${pct(m.filter((x) => x.won).length, m.length)} in ${(m.reduce((t, x) => t + x.turn, 0) / m.length || 0).toFixed(1)}`; }).join(', ')})\n`;
    out += `  fights ${mean((r) => r.fights.length)}, turns ${(ord.reduce((t, x) => t + x.turn, 0) / ord.length).toFixed(1)}, words ${mean((r) => r.words)}, longest read ${long.worst} at ${long.worstAt}, taps ${mean((r) => r.taps)}\n`;
    out += `  dead ${[0, 1, 2, 3, 4, 5].map((k) => `${k}: ${pct(dead.filter((d) => d === k).length, dead.length)}`).join('  ')}; level ${mean((r) => r.state.level)}; wounds ${mean((r) => r.state.wounds.length)}; skill levels ${mean((r) => Math.max(...r.state.skills.map((id) => look(r.state, id).level)))} best, merges ${mean((r) => r.state.made)}\n`;
    if (mode === 'typical') {
      const by = (key, list) => { const m = {}; for (const x of list) { const k = x[key]; (m[k] ||= [0, 0, 0]); m[k][0] += 1; m[k][1] += x.won; m[k][2] += x.deaths; } return Object.entries(m).sort((a, b) => a[1][1] / a[1][0] - b[1][1] / b[1][0]).map(([k, v]) => `${k} ${pct(v[1], v[0])}/${v[0]} d${v[2]}`).join(', '); };
      out += `  by creature: ${by('id', ord)}\n  by trait: ${by('trait', ord)}\n  by level: ${by('level', f)}\n`;
      const final = maj.at(-1).id;
      const host = f.filter((x) => x.id === final);
      const rate = {};
      for (const h of host) for (const id of h.equipped) { (rate[id] ||= [0, 0]); rate[id][0] += 1; rate[id][1] += h.won; }
      const wins = host.filter((h) => h.won).length;
      out += `  skills at the last fight (share of wins, win rate): ${Object.entries(rate).sort((a, b) => b[1][1] - a[1][1]).map(([k, v]) => `${k} ${pct(v[1], wins)} ${pct(v[1], v[0])}`).join(', ')}\n`;
    }
    process.stdout.write(out);
  }
}
