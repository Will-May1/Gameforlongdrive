// What a skill is at this moment: its effects after merging, changes and practice.
//
// state.know[id] holds only { is } or { from: [a, b] }, plus { uses, ups, took }. Everything else is worked out.
import { SKILLS, BASICS, RECIPES } from '../data/skills.js';
import { CONDITIONS } from '../data/schools.js';

export const RANKS = ['Common', 'Uncommon', 'Rare', 'Epic', 'Unspeakable'];
export const PARTS = 3;
// From level 20 one more will go in.
export const partsFor = (state) => PARTS + (state.level >= 20 ? 1 : 0);
const USES = [0, 2, 5, 9, 15, 23, 33, 45, 60, 77, 96, 117, 140, 165, 192, 221, 252, 285, 320, 357];          // uses needed for each level
export const TOP_SKILL = USES.length;
export const CHOICES = [3, 6, 9, 12, 15, 18];                       // the levels that bring a choice
export const FUSE = 0.8;
const GROWTH = 0.1;
// These stay the same however practised you are.
const FIXED = ['prone', 'exposed', 'dread'];

export const usesFor = (level) => USES[level - 1];
export const levelOf = (k) => { let l = 1; while (l < USES.length && k.uses >= USES[l]) l += 1; return l; };
export const usesLeft = (k) => { const l = levelOf(k); return l >= TOP_SKILL ? 0 : USES[l] - k.uses; };
const crossed = (level) => CHOICES.filter((l) => l <= level).length;
export const choicesDue = (k) => crossed(levelOf(k)) - (k.took || 0);
// Uses needed before the skill it's shown as goes up again, and one level back, for showing what changed.
export const before = (k) => ({ ...k, uses: usesFor(Math.max(1, levelOf(k) - 1)) });
export const fresh = (id, level = 1) => ({ is: id, uses: usesFor(level), ups: [], took: 0 });

const grows = (e) => e.n !== undefined && !(e.k === 'put' && FIXED.includes(e.c)) && !['stamina', 'breath', 'back'].includes(e.k);
// Goes through effects and the effects inside them.
const each = (fx, f) => fx.map((e) => f(e.fx ? { ...e, fx: each(e.fx, f) } : e));
const times = (fx, n, only) => each(fx, (e) => (grows(e) && (!only || only === (e.k === 'put' ? e.c : e.k === 'both' ? 'block' : e.k)) ? { ...e, n: e.n * n, ...(e.low && { low: e.low * n }) } : e));

// Adds together effects that say the same thing, so a merged card stays short.
const SUMS = ['block', 'heal', 'lose', 'edge', 'barb', 'put', 'stamina', 'breath'];
const WHEN = ['stance', 'start', 'hurt', 'answer', 'ifdead', 'each', 'later'];
function tidy(fx) {
  const out = [];
  for (const e of fx) {
    const twin = out.find((o) => o.k === e.k && ((SUMS.includes(e.k) && o.c === e.c && !!o.low === !!e.low) || (e.k === 'hit' && !e.x && !o.x && !e.if && !o.if && !e.feed && !o.feed && !e.marrow === !o.marrow)
      || (WHEN.includes(e.k) && o.left === e.left) || ['stun', 'held'].includes(e.k)));
    if (!twin) out.push({ ...e });
    else if (WHEN.includes(e.k)) twin.fx = tidy([...twin.fx, ...e.fx]);
    else if (e.k === 'put' && e.c === 'prone') { /* it can only fall over once */ } else if (e.k === 'put' && e.c === 'exposed') twin.n = Math.max(twin.n, e.n);
    else if (e.n !== undefined) { twin.n += e.n; if (e.low) twin.low += e.low; }
  }
  return out;
}

function change(s, spec) {
  const o = { ...s };
  if (spec.add) o.fx = tidy([...o.fx, ...spec.add]);
  if (spec.more) o.fx = times(o.fx, spec.more[1], spec.more[0]);
  if (spec.all) o.fx = times(o.fx, spec.all);
  if (spec.left) o.fx = o.fx.map((e) => (e.left ? { ...e, left: Math.max(1, e.left + spec.left) } : e));
  if (spec.wait) o.wait = Math.max(0, o.wait + spec.wait);
  if (spec.cost) o.cost = Math.max(0, o.cost + spec.cost);
  if (spec.twice) o.twice = true;
  if (spec.first) o.first = true;
  return o;
}

export const pairKey = (a, b) => [a, b].sort().join('+');
export const isSecret = (a, b) => !!(a.is && b.is && RECIPES[pairKey(a.is, b.is)]);

// Without practice.
function plan(k) {
  let s;
  if (k.is) {
    const d = SKILLS[k.is] || BASICS[k.is];
    s = { name: d.name, adj: d.adj, noun: d.noun, types: [d.type], schools: d.school ? [d.school] : [], bases: [k.is], cost: d.cost, wait: d.wait || 0, fx: d.fx, changes: 0, secret: false, pool: d.ups };
  } else {
    const [a, b] = k.from.map(plan);
    const all = { bases: [...a.bases, ...b.bases], schools: [...new Set([...a.schools, ...b.schools])], changes: a.changes + b.changes, adj: a.adj, noun: b.noun, twice: a.twice || b.twice, first: a.first || b.first };
    const r = isSecret(...k.from) && RECIPES[pairKey(k.from[0].is, k.from[1].is)];
    if (r) {
      s = { ...all, name: r.name, types: [r.type], cost: r.cost, wait: r.wait || 0, fx: r.fx, secret: true };
      for (const p of k.from) for (const u of p.ups) s = change(s, u[1]);
    } else {
      const still = (x) => x.passive;
      s = {
        ...all, name: `${a.adj} ${b.noun}`, types: [...new Set([...a.types, ...b.types])], cost: Math.max(a.cost, b.cost), secret: a.secret || b.secret,
        // Something that's always there doesn't share its wait with the rest.
        wait: still(a) ? b.wait : still(b) ? a.wait : Math.ceil((a.wait + b.wait) / 2),
        fx: tidy([...times(a.fx, FUSE), ...times(b.fx, FUSE)]),
      };
    }
    s.pool = [...a.pool.filter((u) => !k.from[0].ups.some((x) => x[0] === u[0])).slice(0, 1), ...b.pool.filter((u) => !k.from[1].ups.some((x) => x[0] === u[0])).slice(0, 1)];
  }
  for (const u of k.ups) s = change(s, u[1]);
  return { ...s, changes: s.changes + k.ups.length, passive: s.fx.every((e) => ['start', 'hurt'].includes(e.k)) };
}

const cache = new WeakMap();
export function build(k) {
  const key = `${k.uses}/${k.ups.length}`;
  const had = cache.get(k);
  if (had && had.key === key) return had.s;
  const s = plan(k);
  const level = levelOf(k);
  const g = 1 + GROWTH * (level - 1);
  s.fx = each(s.fx, (e) => {
    if (e.n === undefined) return e;
    if (e.k === 'lose') return { ...e, n: Math.max(1, Math.round(e.n * (1 - 0.06 * (level - 1)))) };
    if (!grows(e)) return e;
    return { ...e, n: Math.max(e.n ? 1 : 0, Math.round(e.n * g)), ...(e.low && { low: Math.round(e.low * g) }) };
  });
  s.level = level;
  s.rank = Math.min(RANKS.length - 1, s.bases.length - 1 + s.changes + (s.secret ? 1 : 0));
  cache.set(k, { key, s });
  return s;
}
export const look = (state, id) => build(state.know[id]);

// ---- Merging

export function canMerge(a, b, parts = PARTS) {
  if (!a || !b || a === b) return false;
  const x = build(a).bases;
  const y = build(b).bases;
  return x.length + y.length <= parts && !x.concat(y).some((id) => BASICS[id]);
}
export function merge(a, b) {
  const k = { from: [a, b], uses: Math.min(USES.at(-1), a.uses + b.uses), ups: [], took: 0 };
  // A choice already made isn't offered again. A level reached by joining them is.
  k.took = Math.min(crossed(levelOf(k)), crossed(Math.max(levelOf(a), levelOf(b))));
  return k;
}

// ---- Changes

const COMMON = [
  ['Again', { twice: true }, (s) => !s.twice && s.cost > 0 && !s.wait && s.cost < 2],
  ['Head Start', { first: true }, (s) => !s.first && s.cost > 0 && !s.passive],
  ['Keener', { all: 1.25 }, () => true],
  ['Given Back', { add: [{ k: 'heal', n: 2 }] }, (s) => !s.passive && !s.fx.some((e) => e.k === 'heal')],
  ['Impatient', { wait: -1 }, (s) => s.wait > 1],
  ['Worn to Your Hand', { all: 1.15 }, (s) => s.level >= 9],
  ['With Your Elbows Out', { add: [{ k: 'barb', n: 3 }] }, (s) => s.level >= 9 && !s.passive],
  ['Always Fed', { add: [{ k: 'start', fx: [{ k: 'heal', n: 1 }] }] }, (s) => s.level >= 9 && s.passive],
  ['Second Nature', { all: 1.2 }, (s) => s.level >= 15],
  ['A Cold Hand On It', { add: [{ k: 'put', c: 'sap', n: 3 }] }, (s) => s.level >= 15 && !s.passive],
  ['Something Behind It', { add: [{ k: 'block', n: 4 }] }, (s) => s.level >= 15 && !s.passive],
  ['Never Quite Off', { add: [{ k: 'start', fx: [{ k: 'block', n: 2 }] }] }, (s) => s.level >= 15 && s.passive],
  ['Under Your Breath', { add: [{ k: 'start', fx: [{ k: 'edge', n: 1 }] }] }, (s) => s.level >= 15 && s.passive],
];
// Two changes to choose between: its own first, then ones any skill can have.
export function changesFor(k, pick) {
  const s = { ...plan(k), level: levelOf(k) };
  const had = k.ups.map((u) => u[0]);
  const own = s.pool.filter((u) => !had.includes(u[0]));
  const common = COMMON.filter((u) => !had.includes(u[0]) && u[2](s)).map((u) => u.slice(0, 2));
  while (own.length < 2) own.push(common.splice(Math.floor(pick() * common.length), 1)[0]);
  return own.slice(0, 2);
}

// ---- Words

const NUMBERS = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty'];
export const count = (n) => NUMBERS[n] || `${n}`;
const often = (n) => (n === 2 ? 'twice' : `${count(n)} times`);
const cond = (c) => CONDITIONS[c].name;
const turns = (n) => (n === 1 ? '1 turn' : `${n} turns`);

// The words for one effect. `c` is the context a skill acts through, which knows the real numbers.
function say(e, c) {
  const inside = () => e.fx.map((x) => say(x, c)).join(', ');
  const small = (t) => t[0].toLowerCase() + t.slice(1);
  switch (e.k) {
    case 'hit': {
      const on = e.if && c.any(e.if);
      const by = e.if ? (on ? e.by : 1) : 1;
      let t = `${c.hit(e.n, { ...e, times: by })} damage`;
      if (e.x) t += `, ${often(e.x)}`;
      if (e.if && !on) t += `, or ${often(e.by)} as much if it's ${e.if.map(cond).join(' or ')}`;
      if (e.feed) t += e.feed === 1 ? '. Recover all of it' : '. Recover half of it';
      return t;
    }
    case 'per': {
      const plus = e.n ? `, plus ${e.n}` : '';
      const now = c.f ? ` (${c.raw(e.by * c.has(e.c) + e.n)})` : '';
      return e.clear ? `Puts it out for ${often(e.by)} its ${cond(e.c)}${plus}${now}` : `Damage equal to ${often(e.by)} its ${cond(e.c)}${plus}${now}`;
    }
    case 'missing': return `Damage equal to half the Health you're missing, plus ${e.n}${c.f ? ` (${c.raw(c.missing() + e.n, { marrow: true })})` : ''}`;
    case 'block': return `Block ${c.guard(e.n, e)}`;
    case 'both': { const on = e.if && c.any(e.if); return `Block ${c.guard(on ? Math.round(e.n * e.by) : e.n)} for you and whoever is with you${e.if && !on ? `, or ${c.guard(Math.round(e.n * e.by))} if it's ${e.if.map(cond).join(' or ')}` : ''}`; }
    case 'heal': return `Recover ${c.heal(e.n)} Health${e.low ? `, or ${c.heal(e.low)} if you have less than half` : ''}`;
    case 'lose': return `Lose ${c.lose(e.n)} Health`;
    case 'edge': return `Edge ${e.n}`;
    case 'barb': return `Barbed ${e.n}`;
    case 'breath': return `${e.n} more Stamina next turn`;
    case 'stamina': return `Gain ${e.n} Stamina`;
    case 'back': return `If it's ${e.if.map(cond).join(' or ')}, get ${e.n} Stamina back`;
    case 'put': return e.c === 'prone' ? 'Leaves it Prone' : e.c === 'exposed' ? `Exposed for ${turns(c.put('exposed', e.n))}` : `${cond(e.c)} ${c.put(e.c, e.n)}`;
    case 'double': return `Doubles its ${cond(e.c)}`;
    case 'stun': return 'It loses the move it was about to make (once in three turns)';
    case 'held': return "You can't fall below 1 Health this turn (three times a fight)";
    case 'stance': return `Stance. Every turn starts with ${inside()}`;
    case 'start': return `Always: every turn starts with ${inside()}`;
    case 'hurt': return `Always: the first time you lose Health each turn, ${inside()}`;
    case 'answer': return `If it attacks you this turn, ${inside()}`;
    case 'each': return `For ${turns(e.left)}, as your turn ends: ${inside()}`;
    case 'later': return e.left === 1 ? `Next turn: ${inside()}` : `In ${turns(e.left)}: ${inside()}`;
    case 'ifdead': return `If this kills it, ${small(inside())}`;
    default: throw new Error(`Unknown effect ${e.k}`);
  }
}
// The same, as short as it can be, for the buttons in a fight. Tapping "You" shows the full words.
function brief(e, c) {
  const inside = () => e.fx.map((x) => brief(x, c)).join(', ');
  switch (e.k) {
    case 'hit': {
      const on = e.if && c.any(e.if);
      return `${c.hit(e.n, { ...e, times: on ? e.by : 1 })} damage${e.x ? ` ×${e.x}` : ''}${e.if && !on ? `, ×${e.by} if ${e.if.map(cond).join(' or ')}` : ''}${e.feed ? `. Recover ${e.feed === 1 ? 'it' : 'half'}` : ''}`;
    }
    case 'per': return `${c.raw(e.by * c.has(e.c) + e.n)} damage, from ${cond(e.c)}`;
    case 'missing': return `${c.raw(c.missing() + e.n, { marrow: true })} damage, from lost Health`;
    case 'both': return `Block ${c.guard(e.if && c.any(e.if) ? Math.round(e.n * e.by) : e.n)} for both${e.if && !c.any(e.if) ? `, ${c.guard(Math.round(e.n * e.by))} if ${e.if.map(cond).join(' or ')}` : ''}`;
    case 'heal': return `Recover ${c.heal(e.low && c.low() ? e.low : e.n)}`;
    case 'back': return `${e.n} Stamina back if ${e.if.map(cond).join(' or ')}`;
    case 'breath': return `${e.n} Stamina next turn`;
    case 'put': return e.c === 'prone' ? 'Prone' : `${cond(e.c)} ${c.put(e.c, e.n)}`;
    case 'stun': return 'Stops its move';
    case 'held': return "Can't fall this turn";
    case 'stance': return `Every turn: ${inside()}`;
    case 'answer': return `If attacked: ${inside()}`;
    case 'each': return `${turns(e.left)}: ${inside()}`;
    case 'later': return `In ${turns(e.left)}: ${inside()}`;
    case 'ifdead': return `If it dies: ${inside()}`;
    default: return say(e, c);
  }
}
export function shortBuilt(s, c) {
  return s.fx.filter((e) => !['start', 'hurt'].includes(e.k)).map((e) => `${brief(e, c)}.`).join(' ');
}
export function describeBuilt(s, c) {
  const t = s.fx.map((e) => `${say(e, c)}.`);
  if (s.wait) t.push(`Then wait ${turns(s.wait)}.`);
  if (s.twice) t.push('Twice a turn.');
  if (s.first) t.push('Free the first time in a fight.');
  return t.join(' ');
}
export function changeText(spec, c) {
  const names = { hit: 'damage', block: 'block', edge: 'Edge', barb: 'Barbed', heal: 'recovery' };
  if (spec.add) return `Also: ${spec.add.map((e) => say(e, c)).join('. ')}.`;
  if (spec.more) { const [what, n] = spec.more; const name = names[what] || (what === 'lose' ? 'Health cost' : cond(what)); return n < 1 ? `Its ${name} is halved.` : n >= 2 ? `Its ${name} is ${n === 2 ? 'doubled' : `${n} times as high`}.` : `Its ${name} is ${Math.round((n - 1) * 100)}% higher.`; }
  if (spec.all) return `All its numbers are ${Math.round((spec.all - 1) * 100)}% higher.`;
  if (spec.left) return spec.left > 0 ? 'It lasts a turn longer.' : 'It comes a turn sooner.';
  if (spec.wait) return `Ready ${turns(-spec.wait)} sooner.`;
  if (spec.twice) return 'You can use it twice a turn.';
  if (spec.first) return 'Free the first time you use it in each fight.';
  return '';
}
