import { h, rich, tally } from './dom.js';
import { tagName, fullName, list } from './names.js';
import { bar, skillCard } from './fight.js';
import { willCome } from '../game.js';
import { maxHp } from '../rules/mods.js';
import { xpNeeded, TOP, SLOTS_FOR_SKILLS } from '../rules/progress.js';
import { PEOPLE, IDS, companionHp, trustWord } from '../data/people.js';
import { SCHOOLS, CLASSES } from '../data/schools.js';
import { SKILLS } from '../data/skills.js';
import { ITEMS, SLOTS, WOUNDS } from '../data/items.js';
import { CLUES } from '../data/clues.js';
import { DEATHS } from '../data/deaths.js';

export function storyScreen(state, send, ui) {
  const s = state.screen;
  const done = s.shown >= s.paras.length;
  const next = () => send({ do: 'next' });
  const waiting = !done || !s.choices;
  return h('div.screen.story',
    ui.picture(s.art, ''),
    h('div.body.text', waiting ? { onclick: next } : null,
      s.paras.slice(0, s.shown).map((p, i) => h('p', { class: `${p.kind || ''}${i === s.shown - 1 ? ' new' : ' old'}` }, p.kind === 'tally' ? h('span', p.text) : rich(p.text)))),
    h('div.foot',
      waiting ? h('button.main.quiet', { 'data-do': 'next', onclick: next }, 'Continue')
        : s.choices.map((c, i) => h('button.choice', { 'data-do': `choose${i}`, 'data-to': c.to, onclick: () => send({ do: 'choose', i }) }, c.tag ? h('span.tag', tagName(c.tag)) : null, h('span', rich(c.text))))));
}

const dead = (id, how) => h('div.death', h('img', { src: `art/${id}.png`, alt: PEOPLE[id].name }), h('div', h('h2', `${PEOPLE[id].name} is dead`), h('p', how)));

export function resultScreen(state, send, ui) {
  const r = state.screen;
  const rows = [];
  if (r.won) {
    const full = state.level >= TOP;
    rows.push(h('div.row', h('span.tallies', tally(state.level, `Level ${state.level}`)), full ? h('p', 'The Tally is as high as it goes, for now.') : h('div', h('p', `${r.xp} experience. ${xpNeeded(state.level) - state.xp} more for the next mark.`), bar(state.xp, xpNeeded(state.level), '.red'))));
    if (r.healed) rows.push(h('p', `You recover ${r.healed} Health.`));
    if (r.loot) rows.push(item(state, r.loot, 'You find'));
  } else {
    if (r.cover && r.cover.lives) rows.push(h('p', `${PEOPLE[r.cover.id].name} got you away, and lived. ${state.party[r.cover.id].hp} Health left.`));
    if (r.wound) rows.push(h('div.gain', h('h2', WOUNDS[r.wound].name), h('p', `${WOUNDS[r.wound].bad} ${WOUNDS[r.wound].good}`), h('p.dim', "This won't heal.")));
    if (r.item) rows.push(h('p', `You lost something on the way: ${ITEMS[r.item].name}.`));
    if (!r.wound && !r.item) rows.push(h('p', 'There was nothing left for it to take.'));
  }
  return h('div.screen.result',
    ui.picture(`c_${r.id}`, ''),
    h('div.body',
      h('h1', r.won ? `${fullName(r.id, r.trait).split(',')[0]} is finished` : 'You fall'),
      r.deaths.map((id) => dead(id, r.cover && r.cover.id === id ? DEATHS[id].cover : DEATHS[id].fight)), rows),
    h('div.foot', h('button.main', { 'data-do': 'next', onclick: () => send({ do: 'next' }) }, 'Continue')));
}
const item = (state, id, label) => {
  const worn = Object.values(state.gear).includes(id);
  return h('div.gain', h('p.dim', label), h('h2', ITEMS[id].name), h('p', ITEMS[id].about), h('p.dim', worn ? 'You put it to use.' : 'It goes in your bag. You can change what you carry at the coach.'));
};

export function levelScreen(state, send) {
  const s = state.screen;
  return h('div.screen.level',
    h('div.body',
      s.first ? null : h('div.mark', tally(state.level, `Level ${state.level}`)),
      h('h1', s.first ? 'What do your hands remember?' : 'Another mark'),
      h('p.dim', s.first ? 'Choose the first thing you know how to do. The strokes on the right are what it costs. You have 3 Stamina each turn.' : `5 more Health. Choose something to learn.${state.equipped.length >= SLOTS_FOR_SKILLS ? ' You can take five into a fight, and change them at the coach.' : ''}`),
      s.offers.map((id) => skillCard(state, id, { 'data-do': `learn-${id}`, onclick: () => send({ do: 'learn', id }) }, s.first ? `${SCHOOLS[schoolOf(id)].name}. ${SCHOOLS[schoolOf(id)].about}` : null))));
}
const schoolOf = (id) => SKILLS[id].school;

export function classScreen(state, send) {
  return h('div.screen.level', h('div.body',
    h('div.mark', tally(state.level, `Level ${state.level}`)),
    h('h1', 'The marks run together'),
    h('p.dim', 'They spell something. Choose what it says. This is for good.'),
    state.screen.offers.map((id) => h('button.card', { 'data-do': `class-${id}`, onclick: () => send({ do: 'class', id }) }, h('span.name', CLASSES[id].name), h('span.what', CLASSES[id].about), h('span.school', SCHOOLS[CLASSES[id].school].name)))));
}

export function confrontScreen(state, send, ui) {
  const who = state.screen.who;
  return h('div.screen.confront', ui.picture(who, PEOPLE[who].name),
    h('div.body', h('h1', `What do you say to ${PEOPLE[who].short}?`), h('p.dim', "Show the right thing and you'll learn something. Guess, and you'll be trusted less."),
      state.clues.map((id) => h('button.card', { 'data-do': `say-${id}`, onclick: () => send({ do: 'say', id }) }, h('span.name', CLUES[id].name), h('span.what', CLUES[id].text)))),
    h('div.foot', h('button.main.quiet', { 'data-do': 'say-nothing', onclick: () => send({ do: 'say', id: null }) }, 'Say nothing')));
}

export function coachScreen(state, send) {
  const max = maxHp(state);
  const people = IDS.filter((id) => state.party[id].alive);
  const card = (on, props, ...kids) => h('button.card', { 'aria-pressed': on ? 'true' : 'false', class: on ? 'card on' : 'card', ...props }, ...kids);
  return h('div.screen.coach',
    h('div.body',
      h('h1', 'At the coach'),
      h('div.meter', bar(state.hp, max), h('span.num', `${state.hp}/${max}`)),
      h('button.card', { disabled: state.restUsed, 'data-do': 'rest', onclick: () => send({ do: 'rest' }) }, h('span.name', state.restUsed ? 'You have rested here' : 'Rest'), h('span.what', state.restUsed ? 'You can rest again at the next stop.' : 'Everyone recovers fully. Once at each stop.')),
      h('h2', 'Who comes with you?'),
      card(!state.with, { 'data-do': 'with-none', disabled: !state.with, onclick: () => send({ do: 'with', id: null }) }, h('span.name', 'Nobody'), h('span.what', 'Nobody else gets hurt. Strike does 2 more damage and Brace blocks 3 more.')),
      people.map((id) => {
        const p = state.party[id];
        const ok = willCome(state, id);
        return card(state.with === id, { 'data-do': `with-${id}`, disabled: !ok || state.with === id, onclick: () => send({ do: 'with', id }) },
          h('span.name', PEOPLE[id].name, h('span.cost.num', `${p.hp}/${companionHp(id, state.level)}`)), h('span.what', ok ? `${PEOPLE[id].ability.name}: ${PEOPLE[id].ability.about}` : `${PEOPLE[id].short} won't come with you.`), h('span.school', `${PEOPLE[id].role}, ${trustWord(p.trust)}`));
      }),
      h('h2', `Skills to take (${state.equipped.length} of ${SLOTS_FOR_SKILLS})`),
      state.skills.map((id) => { const on = state.equipped.includes(id); return skillCard(state, id, { class: on ? 'card on' : 'card', 'aria-pressed': on ? 'true' : 'false', disabled: !on && state.equipped.length >= SLOTS_FOR_SKILLS, 'data-do': `equip-${id}`, onclick: () => send({ do: on ? 'unequip' : 'equip', id }) }, on ? 'Taking it' : state.equipped.length >= SLOTS_FOR_SKILLS ? 'Leave something else behind first' : 'Leaving it'); }),
      h('h2', 'What you carry'),
      Object.entries(SLOTS).map(([slot, name]) => (state.gear[slot] ? h('div.card.on', h('span.name', ITEMS[state.gear[slot]].name), h('span.what', ITEMS[state.gear[slot]].about), h('span.school', name)) : h('p.dim', `${name}: nothing yet.`))),
      state.bag.map((id) => h('button.card', { 'data-do': `wear-${id}`, onclick: () => send({ do: 'wear', id }) }, h('span.name', ITEMS[id].name), h('span.what', ITEMS[id].about), h('span.school', state.gear[ITEMS[id].slot] ? `In your bag. Tap to swap with ${ITEMS[state.gear[ITEMS[id].slot]].name.toLowerCase()}` : 'In your bag. Tap to use it'))),
      wounds(state)),
    h('div.foot', h('button.main', { 'data-do': 'leave', onclick: () => send({ do: 'leave' }) }, state.screen.leave)));
}
const wounds = (state) => (state.wounds.length ? [h('h2', 'Wounds'), state.wounds.map((id) => h('p', h('b', WOUNDS[id].name), `. ${WOUNDS[id].bad} ${WOUNDS[id].good}`))] : null);

export function endScreen(state, ui) {
  const alive = IDS.filter((id) => state.party[id].alive);
  const lost = IDS.filter((id) => !state.party[id].alive);
  return h('div.screen.end', h('div.body',
    h('h1', 'The end of episode one'),
    h('p', alive.length ? `Still on the coach: ${list(alive.map((id) => PEOPLE[id].short))}.` : 'Nobody else is left on the coach.'),
    lost.length ? h('p', `Lost: ${list(lost.map((id) => PEOPLE[id].short))}.`) : null,
    h('p', `You found ${state.clues.length} of 10 things out. You won ${state.stats.won} of your ${state.stats.won + state.stats.lost} fights.`),
    h('div.mark', tally(state.level, `Level ${state.level}`)),
    h('p.dim', 'Your save is kept, ready for the next episode. Starting again will replace it.')),
  h('div.foot', h('button.main', { 'data-do': 'title', onclick: ui.title }, 'Back to the start')));
}

export function journal(state) {
  return [
    h('h2', 'What you know'),
    state.clues.length ? h('dl', state.clues.map((id) => [h('dt', CLUES[id].name), h('dd', CLUES[id].text)])) : h('p', 'Nothing yet. Look closely at things.'),
    h('h2', 'You'),
    h('p', tally(state.level, `Level ${state.level}`), ` Level ${state.level}${state.cls ? `, ${CLASSES[state.cls].name}` : ''}. ${state.hp} of ${maxHp(state)} Health.`),
    state.cls ? h('p', CLASSES[state.cls].about) : null,
    wounds(state),
    h('h2', 'The others'),
    IDS.map((id) => h('p', h('b', PEOPLE[id].name), state.party[id].alive ? `, ${trustWord(state.party[id].trust)}.` : '. Dead.')),
    h('h2', 'What just happened'),
    state.past.slice(-24).map((p) => h('p', { class: `past ${p.kind || ''}` }, rich(p.text))),
  ];
}
