// What should be heard: which place, which music, and which sounds something you did has made.
// It only looks at the game. It never changes it, and it makes no noise itself, so it can be tested anywhere.
import { look } from '../rules/skills.js';
import { MAJORS } from '../data/creatures.js';

// Each place is a loop, how loud it is, and things heard now and then in it: [sound, loudness].
export const PLACES = {
  road: { loop: 'wind', level: 0.8, now: [['crow', 0.25], ['board', 0.2], ['chain', 0.15]] },
  orchard: { loop: 'leaves', level: 0.8, now: [['crow', 0.2], ['board', 0.2]] },
  yard: { loop: 'wind', level: 0.6, now: [['chain', 0.4], ['chain', 0.25], ['board', 0.2]] },
  coach: { loop: 'coach', level: 0.9, now: [['board', 0.25], ['chain', 0.1]] },
  room: { loop: 'hearth', level: 0.8, now: [['clock', 0.35], ['board', 0.3], ['clock', 0.25]] },
  workshop: { loop: 'stone', level: 0.5, now: [['board', 0.35], ['clock', 0.3], ['knock', 0.2]] },
  stone: { loop: 'stone', level: 0.8, now: [['drip', 0.35], ['board', 0.2], ['whisper', 0.18]] },
  ward: { loop: 'stone', level: 0.65, now: [['clock', 0.3], ['drip', 0.3], ['whisper', 0.2]] },
  river: { loop: 'river', level: 0.8, now: [['drip', 0.3], ['board', 0.2]] },
  sea: { loop: 'sea', level: 0.8, now: [['gull', 0.22], ['gull', 0.14], ['chain', 0.15]] },
  under: { loop: 'under', level: 1, now: [['drip', 0.35], ['whisper', 0.25]] },
  dawn: { loop: 'dawn', level: 1, now: [] },
  nothing: { loop: null, level: 0, now: [] },
};

// The pictures of places. A picture of somebody leaves you wherever you were.
const PICTURES = {
  road: 'road', hill: 'road', front: 'road', graves: 'road', door: 'road', wreck: 'road', passing: 'road', two: 'road', star: 'road', carrow: 'road', lane: 'orchard', orchard: 'orchard',
  toll: 'yard', weigh: 'yard', coach: 'coach', coaches: 'coach', sheet: 'coach', plate: 'coach', hobfront: 'coach',
  inn: 'room', taproom: 'room', house: 'room', kitchen: 'room', shop: 'workshop', parlour: 'workshop', window: 'stone',
  church: 'stone', cellar: 'stone', lodge: 'stone', ward: 'ward', theatre: 'ward', river: 'river', strand: 'sea', saltmere: 'sea', pier: 'sea', second: 'sea',
  face: 'under', hole: 'under', paint: 'under', under: 'under', marks: 'under', six: 'under', edge: 'under', morning: 'dawn', roadside: 'dawn', black: 'nothing',
};
// Where a fight is.
const GROUNDS = { yard: 'yard', lane: 'orchard', inn: 'yard', weigh: 'yard', shop: 'workshop', carrow: 'road' };

export function pictureOf(state) {
  const s = state.screen;
  return s.type === 'story' || s.type === 'confront' ? s.art : null;
}

/** The name of a place in PLACES, given the last one. */
export function placeFor(state, last = 'road') {
  const t = state.screen.type;
  if (t === 'coach') return 'coach';
  if (t === 'fight') { const p = state.fight.place; return GROUNDS[p] || PICTURES[p] || last; }
  return PICTURES[pictureOf(state)] || last;
}

/** The name of a piece of music in MOODS. */
export function moodFor(state, place) {
  const t = state.screen.type;
  if (t === 'fight') return MAJORS[state.fight.enemy.id] ? 'worse' : 'fight';
  if (place === 'nothing') return 'none';
  if (t === 'end') return place === 'dawn' ? 'dawn' : 'title';
  return { dawn: 'dawn', under: 'under', sea: 'sea', river: 'sea', stone: 'church', ward: 'church', room: 'room', workshop: 'room', coach: 'coach' }[place] || 'road';
}

/** What to compare against afterwards. Small, because it's taken at every tap. */
export function snapshot(state) {
  const f = state.fight;
  return {
    type: state.screen.type, scene: state.at.scene, shown: state.screen.shown || 0, picture: pictureOf(state), hp: state.hp, wounds: state.wounds.length, clues: state.clues.length,
    things: state.bag.length + Object.values(state.gear).filter(Boolean).length,
    dead: Object.keys(state.party).filter((id) => !state.party[id].alive), with: state.with, withHp: state.with ? state.party[state.with].hp : 0,
    foe: f ? { ...f.enemy, turn: f.turn, stood: f.you.block } : null,
  };
}

const SCHOOL = ['butcher', 'lantern', 'grave', 'marrow'];

/** The sounds an action made: [name, loudness, seconds from now], loudest matter first. */
export function soundsFor(was, action, state) {
  const now = snapshot(state);
  const out = [];
  const add = (name, level = 1, wait = 0) => out.push([name, level, wait]);
  const died = now.dead.filter((id) => !was.dead.includes(id));
  if (was.type === 'fight') {
    const e = was.foe;
    // The fight has gone by the time it's won or lost, but how it went is still there.
    const f = state.fight?.enemy;
    const hit = f ? e.hp - f.hp : 0;
    let wait = 0;
    if (action.do === 'skill') {
      const id = action.id;
      if (id === 'strike') add('strike', 0.8);
      else if (id === 'brace') add('brace', 0.7);
      else add(SCHOOL.find((s) => look(state, id).schools[0] === s) || 'strike', 0.85);
      wait = 0.22;
    } else if (action.do === 'ability') { add('helps', 0.7); wait = 0.3; } else if (action.do === 'step') add('brace', 0.5);
    if (f && action.do !== 'end') {
      if (hit > 0 && action.id !== 'strike') add('strike', Math.min(0.8, 0.35 + hit / 80), wait);
      if (f.burn > e.burn) add('burn', 0.45, wait + 0.08); else if (f.bleed > e.bleed) add('bleed', 0.6, wait + 0.08); else if (f.rot > e.rot) add('rot', 0.5, wait + 0.08);
    }
    if (action.do === 'end') {
      if (hit > 0) { add(e.burn ? 'burn' : e.rot ? 'rot' : 'bleed', 0.5); wait = 0.35; }
      const lost = was.hp - now.hp;
      if (now.type === 'fight' && lost > 0) add(lost >= 0.3 * was.hp ? 'badly' : 'hurt', 0.9, wait);
      else if (now.type === 'fight' && was.foe.stood > 0) add('blocked', 0.7, wait);
      if (was.with && !died.includes(was.with) && state.party[was.with].hp < was.withHp) add('friend', 0.75, wait + 0.16);
    }
    if (now.type !== 'fight') {
      if (state.screen.won) add('dies', 0.9, wait + 0.1);
      else { add('badly', 0.9, wait); add('fallen', 1, wait + 0.35); }
    }
  }
  if (died.length) add('knell', 0.9, 0.6);
  if (now.type === 'fight' && was.type !== 'fight') add('comes', 0.8);
  if (was.type === 'confront') add(state.last.said === 'right' ? 'right' : state.last.said === 'wrong' ? 'wrong' : 'quill', state.last.said === 'quiet' ? 0.35 : 0.7);
  if (['level', 'class', 'grow'].includes(now.type) && now.type !== was.type) add('chalk', 0.6, 0.1);
  if (['learn', 'class', 'grow'].includes(action.do)) add('quill', 0.5);
  if (action.do === 'merge') add('merge', 0.9);
  if (action.do === 'rest') add('rest', 0.7);
  if (['wear', 'equip', 'unequip', 'with'].includes(action.do)) add('cloth', 0.5);
  if (action.do === 'choose') add('quill', 0.4);
  if (now.things > was.things && action.do !== 'wear') add('item', 0.5, 0.15);
  if (now.wounds > was.wounds && was.type !== 'fight') add('marrow', 0.6);
  if (now.type === 'story') {
    const p = state.screen.paras[state.screen.shown - 1];
    if (p?.kind === 'tally') add('chalk', 0.45);
    else if (was.type === 'story' && action.do === 'next' && now.scene === was.scene && now.shown <= was.shown) add('page', 0.35);
    else if (was.type === 'story' && now.picture !== was.picture && action.do === 'next') add('page', 0.35);
  }
  return out;
}
