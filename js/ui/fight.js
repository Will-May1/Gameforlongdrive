import { h } from './dom.js';
import { fullName, creature, list } from './names.js';
import { intent, describe, blockedBy, abilityBlockedBy, canStepIn, companion, forecast } from '../rules/fight.js';
import { maxHp } from '../rules/mods.js';
import { companionHp, PEOPLE } from '../data/people.js';
import { CONDITIONS, SCHOOLS } from '../data/schools.js';
import { TRAITS, PLACES } from '../data/creatures.js';
import { skill } from '../data/skills.js';

export const bar = (now, max, cls = '') => h(`div.bar${cls}`, { role: 'img', 'aria-label': `${now} of ${max}` }, h('div', { style: `width:${(100 * Math.max(0, now)) / max}%` }));

const cost = (s) => h(s.cost ? 'span.cost' : 'span.cost.word', { 'aria-label': `costs ${s.cost} Stamina` }, s.cost ? '|'.repeat(s.cost) : 'free');

function conditions(what) {
  const show = [];
  for (const k of ['prone', 'exposed', 'bleed', 'burn', 'rot', 'dread', 'shaken']) {
    if (!what[k]) continue;
    show.push(h('span.cond', CONDITIONS[k].name, k === 'prone' ? null : h('b', ` ${what[k]}${k === 'dread' ? `/${what.dreadMax}` : ''}`)));
  }
  if (what.block) show.unshift(h('span.cond.block', 'Block', h('b', ` ${what.block}`)));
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
  const rest = bits.map((b, i) => (i ? `Then it ${b}.` : `${b[0].toUpperCase()}${b.slice(1)}.`)).join(' ');
  return { name: it.name, rest, ward: it.ward ? `Deal ${it.ward} more damage this turn to stop it.` : null, hurt: it.hits };
}

export function fightScreen(state, send, ui) {
  const f = state.fight;
  const e = f.enemy;
  const c = companion(state);
  const it = intentText(state);
  const act = (a) => () => send(a);

  const button = (id) => {
    const why = blockedBy(state, id);
    const s = skill(id);
    return h('button.skill', { disabled: !!why, 'data-do': id, onclick: act({ do: 'skill', id }) },
      h('span.name', s.name, cost(s)),
      h('span.what', why && why !== 'Not enough Stamina' ? why : describe(state, id)));
  };

  const last = f.log.length ? h('p.last', f.log.join(' ')) : h('p.last', PLACES[f.place].about || creature(e.id).about);
  return h('div.screen.fight',
    ui.picture(`c_${e.id}`, creature(e.id).name),
    h('div.body',
      h('button.foe', { onclick: () => ui.foe(state), 'aria-label': 'About this enemy' },
        h('span.names', h('h1', fullName(e.id, e.trait)), h('span.more', 'About')),
        h('div.meter', bar(e.hp, e.maxHp, '.red'), h('span.num', `${e.hp}`)),
        conditions(e)),
      h('div.intent', { class: it.hurt ? 'intent hurt' : 'intent' }, h('b', `${it.name}.`), ' ', it.rest, it.ward ? h('span.ward', ` ${it.ward}`) : null),
      last,
      h('div.sides',
        h('div.side', h('span.who', 'You'), h('div.meter', bar(state.hp, maxHp(state)), h('span.num', `${state.hp}/${maxHp(state)}`)), conditions(f.you)),
        c ? h('div.side', h('span.who', PEOPLE[state.with].short), h('div.meter', bar(c.hp, companionHp(state.with, state.level)), h('span.num', `${c.hp}/${companionHp(state.with, state.level)}`)), conditions({ block: f.companionBlock }), f.hold ? h('span.cond', 'Taking the next blow') : null) : null),
      h('div.skills', ['strike', 'brace', ...state.equipped].map(button),
        c ? (() => { const why = abilityBlockedBy(state); const a = PEOPLE[state.with].ability; return h('button.skill.ally', { disabled: !!why || f.hold, 'data-do': 'ability', onclick: act({ do: 'ability' }) }, h('span.name', a.name, h('span.cost.word', PEOPLE[state.with].short)), h('span.what', why || a.about)); })() : null,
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

export function foeDetails(state) {
  const e = state.fight.enemy;
  const d = creature(e.id);
  const keys = ['prone', 'exposed', 'bleed', 'burn', 'rot', 'dread'];
  return [
    h('h2', fullName(e.id, e.trait)), h('p', d.about),
    e.trait ? h('p', `${TRAITS[e.trait].name[0].toUpperCase()}${TRAITS[e.trait].name.slice(1)}. ${TRAITS[e.trait].about}`) : null,
    PLACES[state.fight.place].about ? h('p', PLACES[state.fight.place].about) : null,
    h('h3', 'Conditions'),
    h('dl', keys.map((k) => [h('dt', CONDITIONS[k].name), h('dd', CONDITIONS[k].about)])),
    h('p.dim', `From turn ${state.fight.spec.major ? 12 : 8} it hits harder every turn. This is turn ${state.fight.turn}.`),
  ];
}

// A skill as a card, outside a fight.
export function skillCard(state, id, props = {}, note) {
  const s = skill(id);
  return h('button.card', props,
    h('span.name', s.name, cost(s)),
    h('span.what', describe(state, id)), h('span.school', note || SCHOOLS[s.school].name));
}
