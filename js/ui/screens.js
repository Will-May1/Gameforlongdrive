import { h, rich, tally, pictureUrl, TAP } from './dom.js';
import { tagName, fullName, list } from './names.js';
import { bar, skillCard, tags, known, progress } from './fight.js';
import { describeKnown, describeChange } from '../rules/fight.js';
import { look, build, before, merge, canMerge, isSecret, levelOf, count, partsFor } from '../rules/skills.js';
import { growLine, mergeLine } from '../data/tally.js';
import { willCome, nextEpisode } from '../game.js';
import { EPISODES, ENDINGS } from '../story/index.js';
import { maxHp } from '../rules/mods.js';
import { xpNeeded, topLevel, SLOTS_FOR_SKILLS } from '../rules/progress.js';
import { PEOPLE, OTHERS, IDS, companionHp, trustWord, abilityOf, fate } from '../data/people.js';
import { SCHOOLS, CLASSES, VOWS, HABITS, NATURES } from '../data/schools.js';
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

const dead = (id, how) => h('div.death', h('img', { src: pictureUrl(id), alt: PEOPLE[id].name }), h('div', h('h2', `${PEOPLE[id].name} is dead`), h('p', how)));

export function resultScreen(state, send, ui) {
  const r = state.screen;
  const rows = [];
  if (r.won) {
    const full = state.level >= topLevel(state);
    rows.push(h('div.row', h('span.tallies', tally(state.level, `Level ${state.level}`)), full ? h('p', 'The Tally is as high as it goes, for now.') : h('div', h('p', `${r.xp} experience. ${xpNeeded(state.level) - state.xp} more for the next mark.`), bar(state.xp, xpNeeded(state.level), '.red'))));
    if (r.healed) rows.push(h('p', `You recover ${r.healed} Health.`));
    if (r.loot) rows.push(item(state, r.loot, 'You find'));
    if (r.skill && state.know[r.skill]) rows.push(h('p.tally', 'You have taken something it was using.'), skillWindow(state, known(state, r.skill)));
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
      r.deaths.map((id) => dead(id, r.cover && r.cover.id === id ? DEATHS[id].cover : DEATHS[id].fight)), rows, grew(state, r.grew)),
    h('div.foot',
      r.record && r.record.length ? h('button.main.quiet', { 'data-do': 'log', onclick: () => ui.log(r.record) }, 'See how it went') : null,
      h('button.main', { 'data-do': 'next', onclick: () => send({ do: 'next' }) }, 'Continue')));
}
const item = (state, id, label) => {
  const worn = Object.values(state.gear).includes(id);
  return h('div.gain', h('p.dim', label), h('h2', ITEMS[id].name), h('p', ITEMS[id].about), h('p.dim', worn ? 'You put it to use.' : 'It goes in your bag. You can change what you carry at the coach.'));
};

// A level gained, with the numbers it changed.
function grew(state, list) {
  // One that brings a choice gets a screen of its own next.
  const now = (list || []).filter((g) => state.know[g.id] && !state.todo.includes(`grow:${g.id}`));
  return now.length ? h('div.win', h('div.head', h('h2', 'You are getting used to it')), h('dl', now.map((g) => {
    const k = state.know[g.id];
    return [h('dt.head', h('span', build(k).name), h('span.num', `Level ${g.to}`)), h('dd', changed(describeKnown(state, k), describeKnown(state, before(k))))];
  }))) : null;
}
// "Rotting 19." becomes "Rotting 19 (was 16)." The words around the numbers are always the same.
export function changed(now, was) {
  const a = now.split(/(\d+)/);
  const b = was.split(/(\d+)/);
  return a.length === b.length ? a.map((t, i) => (t === b[i] ? t : `${t} (was ${b[i]})`)).join('') : now;
}
export function skillWindow(state, k, compare) {
  const s = build(k);
  const text = describeKnown(state, k);
  return h('div.win',
    h('div.head', h('h2', s.name), h('span.num', `Level ${s.level}`)),
    h('p.dim', tags(s)),
    h('p.what', compare ? changed(text, describeKnown(state, before(k))) : text));
}

export function growScreen(state, send) {
  const s = state.screen;
  const k = state.know[s.id];
  return h('div.screen.grow.level', h('div.body',
    h('p.tally', growLine(look(state, s.id).name, k.uses)),
    skillWindow(state, k, true),
    h('h1', 'Choose what it becomes'),
    h('p.dim', 'This is for good.'),
    s.offers.map(([name, spec], i) => h('button.card', { 'data-do': `grow-${i}`, onclick: () => send({ do: 'grow', i }) }, h('span.name', name), h('span.what', describeChange(state, spec))))));
}

// Choosing two skills to make into one.
export function mergeSheet(state, send, ui) {
  const picked = [];
  const show = () => {
    const [a, b] = picked;
    const ka = a && state.know[a];
    const kb = b && state.know[b];
    const can = (id) => id !== a && canMerge(ka, state.know[id], partsFor(state));
    if (b) {
      const secret = isSecret(ka, kb);
      const k = merge(ka, kb);
      ui.sheet([
        h('p.tally', secret ? 'These two have met.' : 'It will hold them still while you do it.'),
        secret ? h('div.win', h('div.head', h('h2', 'It has a name already'), h('span.num', `Level ${levelOf(k)}`)), h('p.what', "The Tally won't say what they make. It will be its own thing, not just the two together.")) : skillWindow(state, k),
        h('p', `${build(ka).name} and ${build(kb).name} will both be gone. This can't be undone, though you might learn them again.`),
        secret ? null : h('p.dim', 'The first skill you chose gives the first half of the name.'),
      ], [
        h('button.main.danger', { 'data-do': 'merge-yes', onclick: () => { if (ui.close()) send({ do: 'merge', a, b }); } }, 'Make them one'),
        h('button.main.quiet', { 'data-do': 'merge-back', onclick: () => { picked.pop(); show(); } }, 'Choose another'),
      ]);
      return;
    }
    const list = state.skills.filter((id) => (a ? can(id) : state.skills.some((x) => canMerge(state.know[id], state.know[x], partsFor(state)))));
    ui.sheet([
      h('h2', a ? `${build(ka).name} and what?` : 'Merge two skills'),
      h('p', a ? 'Choose the second.' : `Choose the first. The two become one skill that does what both did, a little weaker each, for the higher of their two costs. It keeps their practice and leaves you a free place. Up to ${count(partsFor(state))} skills can end up in one.`),
      list.map((id) => skillCard(state, id, { 'data-do': `pick-${id}`, onclick: () => { if (ui.ready()) { picked.push(id); show(); } } }, a && isSecret(ka, state.know[id]) ? 'It has gone quiet, looking at this one.' : null)),
    ], a ? [h('button.main.quiet', { 'data-do': 'merge-back', onclick: () => { picked.pop(); show(); } }, 'Choose another')] : null);
  };
  show();
}

export function levelScreen(state, send) {
  const s = state.screen;
  return h('div.screen.level',
    h('div.body',
      s.first ? null : h('div.mark', tally(state.level, `Level ${state.level}`)),
      h('h1', s.first ? 'What do your hands remember?' : 'Another mark'),
      h('p.dim', s.first ? 'Choose the first thing you know how to do. The strokes on the right are what it costs. You have 3 Stamina each turn. It gets better the more you use it.' : `5 more Health. Choose something to learn.${state.equipped.length >= SLOTS_FOR_SKILLS ? ' You can take five into a fight, and change them at the coach.' : ''}`),
      s.offers.map((id) => skillCard(state, id, { 'data-do': `learn-${id}`, onclick: () => send({ do: 'learn', id }) }, s.first ? SCHOOLS[SKILLS[id].school].about : null))));
}

export const className = (state) => (state.cls ? `${CLASSES[state.cls].name}${state.vow ? ` ${VOWS[state.vow].name}` : ''}` : '');

const LATER = {
  habit: { of: HABITS, title: "These aren't your habits", text: 'They came with the hands. You can keep one. This is for good.' },
  nature: { of: NATURES, title: 'What is it that has been counted?', text: 'The Tally has got as far as you. It would like to know what to put. This is for good.' },
};
export function classScreen(state, send) {
  const later = LATER[state.screen.step];
  if (later) {
    return h('div.screen.level', h('div.body',
      h('div.mark', tally(state.level, `Level ${state.level}`)),
      h('h1', later.title), h('p.dim', later.text),
      state.screen.offers.map((id) => h('button.card', { 'data-do': `class-${id}`, onclick: () => send({ do: 'class', id }) }, h('span.name', later.of[id].name), h('span.what', later.of[id].about)))));
  }
  if (state.screen.vow) {
    return h('div.screen.level', h('div.body',
      h('div.mark', tally(state.level, `Level ${state.level}`)),
      h('h1', "The word wasn't finished"),
      h('p.dim', `It said ${CLASSES[state.cls].name}. Choose how it goes on. This is for good.`),
      state.screen.offers.map((id) => h('button.card', { 'data-do': `class-${id}`, onclick: () => send({ do: 'class', id }) }, h('span.name', `${CLASSES[state.cls].name} ${VOWS[id].name}`), h('span.what', VOWS[id].about)))));
  }
  return h('div.screen.level', h('div.body',
    h('div.mark', tally(state.level, `Level ${state.level}`)),
    h('h1', 'The marks run together'),
    h('p.dim', 'They spell something. Choose what it says. This is for good.'),
    state.screen.offers.map((id) => h('button.card', { 'data-do': `class-${id}`, onclick: () => send({ do: 'class', id }) }, h('span.name', CLASSES[id].name), h('span.what', CLASSES[id].about), h('span.school', SCHOOLS[CLASSES[id].school].name)))));
}

export function confrontScreen(state, send, ui) {
  const id = state.screen.who;
  const who = PEOPLE[id] || OTHERS[id];
  return h('div.screen.confront', ui.picture(who.art || id, who.name),
    h('div.body', h('h1', `What do you say to ${who.short}?`), h('p.dim', PEOPLE[id] ? "Show the right thing and you'll learn something. Guess, and you'll be trusted less." : `Show the right thing and you'll learn something. Guess, and ${who.they || 'he'}'ll know that you're guessing.`),
      // The newest first. What's from earlier episodes is folded away, or the list would never end.
      EPISODES.filter((e) => e.n <= state.episode).reverse().map((e) => {
        const cards = state.clues.filter((c) => (CLUES[c].ep || 1) === e.n).reverse().map((c) => h('button.card', { 'data-do': `say-${c}`, onclick: () => send({ do: 'say', id: c }) }, h('span.name', CLUES[c].name), h('span.what', CLUES[c].text)));
        return !cards.length ? null : e.n === state.episode ? cards : h('details.older', h('summary', `From episode ${count(e.n)}`), cards);
      })),
    h('div.foot', h('button.main.quiet', { 'data-do': 'say-nothing', onclick: () => send({ do: 'say', id: null }) }, 'Say nothing')));
}

export function coachScreen(state, send, ui) {
  const max = maxHp(state);
  const people = IDS.filter((id) => state.party[id].alive);
  const made = state.screen.made;
  const mergeable = state.skills.some((a) => state.skills.some((b) => canMerge(state.know[a], state.know[b], partsFor(state))));
  const card = (on, props, ...kids) => h('button.card', { 'aria-pressed': on ? 'true' : 'false', class: on ? 'card on' : 'card', ...props }, ...kids);
  return h('div.screen.coach',
    h('div.body',
      h('h1', 'At the coach'),
      made && state.know[made] ? [h('p.tally', mergeLine(look(state, made))), skillWindow(state, state.know[made])] : null,
      h('div.meter', bar(state.hp, max), h('span.num', `${state.hp}/${max}`)),
      h('button.card', { disabled: state.restUsed, 'data-do': 'rest', onclick: () => send({ do: 'rest' }) }, h('span.name', state.restUsed ? 'You have rested here' : 'Rest'), h('span.what', state.restUsed ? 'You can rest again at the next stop.' : 'Everyone recovers fully. Once at each stop.')),
      h('h2', 'Who comes with you?'),
      card(!state.with, { 'data-do': 'with-none', disabled: !state.with, onclick: () => send({ do: 'with', id: null }) }, h('span.name', 'Nobody'), h('span.what', 'Nobody else gets hurt. Strike does 2 more damage and Brace blocks 3 more.')),
      people.map((id) => {
        const p = state.party[id];
        const ok = willCome(state, id);
        return card(state.with === id, { 'data-do': `with-${id}`, disabled: !ok || state.with === id, onclick: () => send({ do: 'with', id }) },
          h('span.name', PEOPLE[id].name, h('span.cost.num', `${p.hp}/${companionHp(id, state.level)}`)), h('span.what', ok ? `${abilityOf(state, id).name}: ${abilityOf(state, id).about}` : `${PEOPLE[id].short} won't come with you.`), h('span.school', `${PEOPLE[id].role}, ${trustWord(p.trust)}`));
      }),
      h('h2', `Skills to take (${state.equipped.length} of ${SLOTS_FOR_SKILLS})`),
      h('button.card', { 'data-do': 'open-merge', disabled: !mergeable, onclick: () => mergeSheet(state, send, ui) }, h('span.name', 'Merge two skills'), h('span.what', mergeable ? 'Both are used up. What they make is stronger, and leaves you a free place.' : 'You need two skills that can still be merged.')),
      state.skills.map((id) => { const on = state.equipped.includes(id); return skillCard(state, id, { class: on ? 'card on' : 'card', 'aria-pressed': on ? 'true' : 'false', disabled: !on && state.equipped.length >= SLOTS_FOR_SKILLS, 'data-do': `equip-${id}`, onclick: () => send({ do: on ? 'unequip' : 'equip', id }) }, `${progress(state.know[id])} ${on ? 'Taking it.' : state.equipped.length >= SLOTS_FOR_SKILLS ? 'Leave something else behind first.' : 'Leaving it.'}`); }),
      h('h2', 'What you carry'),
      Object.entries(SLOTS).map(([slot, name]) => (state.gear[slot] ? h('div.card.on', h('span.name', ITEMS[state.gear[slot]].name), h('span.what', ITEMS[state.gear[slot]].about), h('span.school', name)) : h('p.dim', `${name}: nothing yet.`))),
      state.bag.map((id) => h('button.card', { 'data-do': `wear-${id}`, onclick: () => send({ do: 'wear', id }) }, h('span.name', ITEMS[id].name), h('span.what', ITEMS[id].about), h('span.school', state.gear[ITEMS[id].slot] ? `In your bag. ${TAP} to swap with ${ITEMS[state.gear[ITEMS[id].slot]].name.toLowerCase()}` : `In your bag. ${TAP} to use it`))),
      wounds(state)),
    h('div.foot', h('button.main', { 'data-do': 'leave', onclick: () => send({ do: 'leave' }) }, state.screen.leave)));
}
const wounds = (state) => (state.wounds.length ? [h('h2', 'Wounds'), state.wounds.map((id) => h('p', h('b', WOUNDS[id].name), `. ${WOUNDS[id].bad} ${WOUNDS[id].good}`))] : null);

// The end of the whole story: which of the ways it finished, and what the whole of it came to.
const WHERE = { roadside: 'Got out with you', reins: 'Got out while you were driving', morning: 'Still with you at the end', return: 'Still with you when you clipped it' };
function lastPage(state, ui) {
  const e = ENDINGS[state.ending];
  const alive = IDS.filter((id) => state.party[id].alive);
  const lost = IDS.filter((id) => !state.party[id].alive && !state.party[id].away);
  return h('div.screen.end', h('div.body',
    h('h1', e.name),
    h('p', e.about),
    h('div.mark', tally(state.level, `Level ${state.level}`)),
    h('p', alive.length ? `${WHERE[state.ending]}: ${list(alive.map((id) => PEOPLE[id].short))}.` : 'There was nobody else left on the coach.'),
    lost.length ? h('p', `Lost on the way: ${list(lost.map((id) => PEOPLE[id].short))}.`) : null,
    h('p', `You won ${state.stats.won} of your ${state.stats.won + state.stats.lost} fights, and found ${state.clues.length} of ${Object.keys(CLUES).length} things out.`),
    h('p.dim', `That's the end of The Last Coach. It has ${count(Object.keys(ENDINGS).length)} endings, and this is one of them. Starting again will replace this save.`)),
  h('div.foot', h('button.main', { 'data-do': 'title', onclick: ui.title }, 'Back to the start')));
}

export function endScreen(state, send, ui) {
  if (state.ending) return lastPage(state, ui);
  const alive = IDS.filter((id) => state.party[id].alive);
  const lost = IDS.filter((id) => !state.party[id].alive && !state.party[id].away);
  const n = state.episode;
  const next = nextEpisode(state);
  const mine = (id) => (CLUES[id].ep || 1) === n;
  const won = state.stats.won - state.before.won;
  const all = won + state.stats.lost - state.before.lost;
  return h('div.screen.end', h('div.body',
    h('h1', `The end of episode ${count(n)}`),
    h('p', alive.length ? `Still on the coach: ${list(alive.map((id) => PEOPLE[id].short))}.` : 'Nobody else is left on the coach.'),
    lost.length ? h('p', `Lost: ${list(lost.map((id) => PEOPLE[id].short))}.`) : null,
    h('p', `You found ${state.clues.filter(mine).length} of ${Object.keys(CLUES).filter(mine).length} things out. You won ${won} of your ${all} fights.`),
    h('div.mark', tally(state.level, `Level ${state.level}`)),
    h('p.dim', `Everything carries on into episode ${count(next.n)}: who's alive, what you know, and what you can do.`)),
  h('div.foot',
    h('button.main', { 'data-do': 'episode', onclick: () => send({ do: 'episode' }) }, `Begin episode ${count(next.n)}`),
    h('button', { class: 'main quiet', 'data-do': 'title', onclick: ui.title }, 'Back to the start')));
}

export function journal(state) {
  // This episode's first.
  const parts = EPISODES.filter((e) => e.n <= state.episode).reverse().map((e) => ({ e, ids: state.clues.filter((id) => (CLUES[id].ep || 1) === e.n) }));
  return [
    h('h2', 'What you know'),
    parts.map(({ e, ids }) => [
      state.episode > 1 ? h('h3', `Episode ${count(e.n)}: ${e.title.toLowerCase()}`) : null,
      ids.length ? h('dl', ids.map((id) => [h('dt', CLUES[id].name), h('dd', CLUES[id].text)])) : h('p', e.n === state.episode ? 'Nothing yet. Look closely at things.' : 'Nothing.')]),
    h('h2', 'You'),
    h('p', tally(state.level, `Level ${state.level}`), ` Level ${state.level}${state.cls ? `, ${className(state)}` : ''}. ${state.hp} of ${maxHp(state)} Health.`),
    state.cls ? h('p', CLASSES[state.cls].about) : null,
    state.vow ? h('p', VOWS[state.vow].about) : null,
    state.habit ? h('p', h('b', HABITS[state.habit].name), `. ${HABITS[state.habit].about}`) : null,
    state.nature ? h('p', h('b', NATURES[state.nature].name), `. ${NATURES[state.nature].about}`) : null,
    wounds(state),
    h('h2', 'What you can do'),
    ['strike', 'brace', ...state.skills].map((id) => h('div.win', h('div.head', h('h2', look(state, id).name), h('span.num', `Level ${look(state, id).level}`)), h('p.dim', tags(look(state, id))), h('p.what', describeKnown(state, state.know[id])), h('p.dim', progress(state.know[id])))),
    h('h2', 'The others'),
    IDS.filter((id) => !state.party[id].away).map((id) => h('p', h('b', PEOPLE[id].name), state.party[id].alive ? `, ${trustWord(state.party[id].trust)}.` : ` ${fate(state.party[id])}.`)),
    h('h2', 'What just happened'),
    state.past.slice(-24).map((p) => h('p', { class: `past ${p.kind || ''}` }, rich(p.text))),
  ];
}
