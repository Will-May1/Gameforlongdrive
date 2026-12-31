import { h } from './dom.js';
import { fullName, creature, list } from './names.js';
import { intent, describe, describeKnown, describeShort, staminaCost, blockedBy, abilityBlockedBy, canStepIn, companion, forecast, counts } from '../rules/fight.js';
import { maxHp } from '../rules/mods.js';
import { companionHp, PEOPLE, abilityOf } from '../data/people.js';
import { CONDITIONS, SCHOOLS } from '../data/schools.js';
import { look, build, fresh, levelOf, usesLeft, count, RANKS, TOP_SKILL } from '../rules/skills.js';
import { startLevel } from '../rules/progress.js';
import { TRAITS, PLACES } from '../data/creatures.js';

export const bar = (now, max, cls = '') => h(`div.bar${cls}`, { role: 'img', 'aria-label': `${now} of ${max}` }, h('div', { style: `width:${(100 * Math.max(0, now)) / max}%` }));

const cost = (n, passive) => h(n ? 'span.cost' : 'span.cost.word', { 'aria-label': passive ? 'always on' : `costs ${n} Stamina` }, passive ? 'always on' : n ? '|'.repeat(n) : 'free');
const named = (s) => h('span', s.name, h('span.lv', { 'aria-label': `, level ${s.level}` }, ` ${s.level}`));

function conditions(what, extra = []) {
  const show = extra.map(([, name, n]) => h('span.cond', name, n === null ? null : h('b', ` ${n}`)));
  for (const k of ['prone', 'exposed', 'bleed', 'burn', 'rot', 'sap', 'dread', 'shaken', 'edge', 'barb', 'breath']) {
    if (!what[k]) continue;
    show.push(h('span.cond', CONDITIONS[k].name, k === 'prone' ? null : h('b', ` ${what[k]}${k === 'dread' ? `/${what.dreadMax}` : ''}`)));
  }
  if (what.block) show.unshift(h('span.cond.block', 'Block', h('b', ` ${what.block}`)));
  return show.length ? h('div.conds', show) : null;
}

// What you've set going: a stance, things that act by themselves, things still to come.
function going(f) {
  const show = [];
  if (f.you.held) show.push(h('span.cond', "Can't fall this turn"));
  if (f.stance) show.push(h('span.cond', f.stance.name));
  for (const t of f.things) show.push(h('span.cond', t.name, h('b', t.wait ? ` in ${t.wait}` : ` ${t.left}`)));
  for (const a of f.answers) show.push(h('span.cond', a.name));
  return show.length ? h('div.conds', show) : null;
}

export function intentText(state) {
  const it = intent(state);
  if (it.stunned) return { name: "It can't move", rest: 'It will lose this turn.', hurt: 0 };
  const who = state.with ? PEOPLE[state.with].short : '';
  const bits = [];
  const amount = (n) => (it.hits > 1 ? `${it.hits} hits of ${n}` : `${n} damage`);
  if (it.hits) {
    if (it.target === 'both') bits.push(it.onYou === it.dmg ? `${amount(it.dmg)}, to you and to ${who}` : `${amount(it.onYou)} to you, ${amount(it.dmg)} to ${who}`);
    else if (it.target === 'with') bits.push(`${amount(it.dmg)} to ${who}`);
    else bits.push(`${amount(it.onYou)} to you`);
  } else if (it.wait) bits.push(it.wait);
  if (it.target && it.target !== 'with') {
    const put = [];
    if (it.put.bleed) put.push(`Bleeding ${it.put.bleed}`);
    if (it.put.exposed) put.push('Exposed');
    if (it.put.shaken) put.push('Shaken');
    if (put.length) bits.push(`leaves you ${list(put)}`);
  }
  if (it.block) bits.push(`blocks ${it.block}`);
  if (it.heal) bits.push(`recovers ${it.heal}`);
  if (it.grow) bits.push(`all its damage goes up by ${it.grow}`);
  if (it.swallow) bits.push('swallows one of your skills');
  const rest = bits.map((b, i) => (i ? `Then it ${b}.` : `${b[0].toUpperCase()}${b.slice(1)}.`)).join(' ');
  return { name: it.name, rest, ward: it.ward ? `Deal ${it.ward} more damage this turn to stop it.` : null, hurt: it.hits };
}

export function fightScreen(state, send, ui) {
  const f = state.fight;
  const e = f.enemy;
  const c = companion(state);
  const it = intentText(state);
  const act = (a) => () => send(a);
  const kept = counts(state);
  const of = (who) => kept.filter((x) => x[0] === who);

  const button = (id) => {
    const why = blockedBy(state, id);
    const s = look(state, id);
    return h('button.skill', { disabled: !!why, 'data-do': id, onclick: act({ do: 'skill', id }) },
      h('span.name', named(s), cost(staminaCost(state, id))),
      h('span.what', why && why !== 'Not enough Stamina' ? why : describeShort(state, id)));
  };

  // What came of the last thing done: yours if you've acted this turn, or the whole of the turn before.
  const did = f.record[f.now] && f.record[f.now].n === f.turn && f.record[f.now].d.length ? f.record[f.now] : null;
  const last = h('button.last', { 'data-do': 'log', onclick: () => ui.log(f.record) },
    h('span.said', did ? `${did.t}: ${did.d.join(' ').replace(/ \([^)]*\)/g, '')}` : f.log.length ? f.log.join(' ') : PLACES[f.place].about || creature(e.id).about), h('span.more', 'Log'));
  return h('div.screen.fight',
    ui.picture(`c_${e.id}`, creature(e.id).name),
    h('div.body',
      h('button.foe', { onclick: () => ui.foe(state), 'aria-label': 'About this enemy' },
        h('span.names', h('h1', fullName(e.id, e.trait)), h('span.more', 'About')),
        h('div.meter', bar(e.hp, e.maxHp, '.red'), h('span.num', `${e.hp}`)),
        conditions(e, of('it'))),
      h('div.intent', { class: it.hurt ? 'intent hurt' : 'intent' }, h('b', `${it.name}.`), ' ', it.rest, it.ward ? h('span.ward', ` ${it.ward}`) : null),
      last,
      h('div.sides',
        h('button.side', { 'data-do': 'you', onclick: () => ui.you(state), 'aria-label': 'About you' }, h('span.who', 'You', conditions(f.you, of('you'))), going(f), h('div.meter', bar(state.hp, maxHp(state)), h('span.num', `${state.hp}/${maxHp(state)}`))),
        c ? h('div.side', h('span.who', PEOPLE[state.with].short, conditions({ block: f.companionBlock })), h('div.meter', bar(c.hp, companionHp(state.with, state.level)), h('span.num', `${c.hp}/${companionHp(state.with, state.level)}`)), f.hold ? h('span.cond', 'Taking the next blow') : null) : null),
      h('div.skills', ['strike', 'brace', ...state.equipped.filter((id) => !look(state, id).passive)].map(button),
        c ? (() => { const why = abilityBlockedBy(state); const a = abilityOf(state, state.with); return h('button.skill.ally', { disabled: !!why || f.hold, 'data-do': 'ability', onclick: act({ do: 'ability' }) }, h('span.name', a.name, h('span.cost.word', PEOPLE[state.with].short)), h('span.what', why || a.about)); })() : null,
        canStepIn(state) ? h('button.skill.ally', { 'data-do': 'step', onclick: act({ do: 'step' }) }, h('span.name', 'Step in front', h('span.cost', '|')), h('span.what', `Take the blow meant for ${PEOPLE[state.with].short}.`)) : null)),
    h('div.foot.turn',
      h('div.stamina', { 'aria-label': `${f.you.stamina} Stamina left` }, h('span', 'Stamina'), h('span.pips', Array.from({ length: Math.max(3, f.you.stamina) }, (_, i) => h(i < f.you.stamina ? 'i.on' : 'i')))),
      h('button.main', { 'data-do': 'end', onclick: () => endTurn(state, send, ui) }, 'End turn')));
}

function endTurn(state, send, ui) {
  const w = forecast(state);
  if (!w.youFall && !w.compDies) { send({ do: 'end' }); return; }
  const who = w.compDies && PEOPLE[w.compDies].name;
  const text = w.youFall && who ? `You'll fall, and ${who} will die getting you away.` : w.youFall ? "You'll fall. You'll wake at the coach with a wound that doesn't heal." : `${who} will die, and won't come back.`;
  ui.ask(text, 'End turn anyway', () => send({ do: 'end' }), 'Go back');
}

// Everything that has happened in a fight, in order. It opens at the end.
export function logSheet(record) {
  if (!record.length) return [h('h2', 'Log'), h('p', 'Nothing has happened yet.')];
  const turns = [...new Set(record.map((r) => r.n))].sort((a, b) => a - b);
  return [h('h2', 'Log'), turns.map((n) => h('section.turnlog', h('h3', `Turn ${n}`),
    record.filter((r) => r.n === n && (r.d.length || r.w !== 'end')).map((r) => h(`div.did.${r.w}`, h('b', r.t), r.d.map((d) => h('p', d))))))];
}

export function foeDetails(state) {
  const e = state.fight.enemy;
  const d = creature(e.id);
  const keys = ['prone', 'exposed', 'bleed', 'burn', 'rot', 'sap', 'dread'];
  return [
    h('h2', fullName(e.id, e.trait)), h('p', d.about),
    e.trait ? h('p', `${TRAITS[e.trait].name[0].toUpperCase()}${TRAITS[e.trait].name.slice(1)}. ${TRAITS[e.trait].about}`) : null,
    PLACES[state.fight.place].about ? h('p', PLACES[state.fight.place].about) : null,
    h('h3', 'Conditions'),
    h('dl', keys.map((k) => [h('dt', CONDITIONS[k].name), h('dd', CONDITIONS[k].about)])),
    h('p.dim', `From turn ${state.fight.spec.major ? 12 : 8} it hits harder every turn. This is turn ${state.fight.turn}.`),
  ];
}

// Your side of the fight, in full.
export function yourDetails(state) {
  const f = state.fight;
  const s = (id) => { const k = look(state, id); return [h('dt', named(k)), h('dd', describe(state, id))]; };
  return [
    h('h2', 'You'),
    h('p', `${state.hp} of ${maxHp(state)} Health, ${f.you.stamina} Stamina left this turn.`),
    f.stance ? h('p', `You're standing in ${f.stance.name}. It lasts until you take another stance or the fight ends.`) : null,
    f.things.map((t) => h('p', t.wait ? `${t.name} arrives in ${count(t.wait)} ${t.wait === 1 ? 'turn' : 'turns'}.` : `${t.name} has ${count(t.left)} ${t.left === 1 ? 'turn' : 'turns'} left.`)),
    h('h3', 'What you can do'),
    h('dl', ['strike', 'brace', ...state.equipped].map(s)),
    h('h3', 'Words'),
    h('dl', ['edge', 'barb', 'breath', 'bleed', 'exposed', 'shaken'].map((k) => [h('dt', CONDITIONS[k].name), h('dd', yours[k] || CONDITIONS[k].about)])),
  ];
}
const yours = { bleed: 'You lose this much Health at the end of your turn, then 1 less the next time.', exposed: 'You take half as much damage again from every hit. The number is how many turns are left.' };

// What a skill is, for a card or a window: "Uncommon. Grave, affliction."
export function tags(s) {
  const t = [...s.schools.map((x) => SCHOOLS[x].name), ...s.types].join(', ').toLowerCase();
  return `${RANKS[s.rank]}. ${t[0].toUpperCase()}${t.slice(1)}.`;
}
export const known = (state, id) => state.know[id] || fresh(id, startLevel(state));
export const progress = (k) => (levelOf(k) >= TOP_SKILL ? `Level ${levelOf(k)}, as far as it goes.` : `Level ${levelOf(k)}. ${usesLeft(k)} more ${usesLeft(k) === 1 ? 'use' : 'uses'} to level ${levelOf(k) + 1}.`);

// A skill as a card, outside a fight.
export function skillCard(state, id, props = {}, note) {
  const k = known(state, id);
  const s = build(k);
  return h('button.card', props,
    h('span.name', named(s), cost(s.cost, s.passive)),
    h('span.what', describeKnown(state, k)), h('span.school', tags(s)), note ? h('span.school', note) : null);
}
