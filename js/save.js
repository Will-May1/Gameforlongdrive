import { SAVE_VERSION, actions, notYet } from './game.js';
import { fresh } from './rules/skills.js';
import { scenes } from './story/index.js';

const KEY = 'last-coach.save';
const BROKEN = 'last-coach.unreadable';
const SETTINGS = 'last-coach.settings';
const MARK = 'the-last-coach';

// Saves from before skills could grow. What you know is kept, partly practised.
function fromFirst(s) {
  s.know = {};
  s.made = 0;
  // Not far enough for a choice, or there'd be eight of them in a row.
  for (const id of ['strike', 'brace', ...s.skills]) s.know[id] = fresh(id, s.level > 1 ? 2 : 1);
  const f = s.fight;
  if (f) {
    f.enemy.sap = 0;
    Object.assign(f.you, { edge: 0, barb: 0, breath: 0 });
    Object.assign(f, { freed: [], practice: {}, stance: null, things: [], answers: [], stung: false });
    delete f.spent;
  }
  s.v = 2;
}
// Saves from before episode two.
function fromSecond(s) {
  s.party.tamsin = notYet();
  s.vow = null;
  s.before = { won: 0, lost: 0 };
  if (s.fight) s.fight.enemy.press = 0;
  s.v = 3;
}
// Saves from before episode three.
function fromThird(s) {
  Object.assign(s, { habit: null, nature: null, ending: null });
  if (s.fight) {
    Object.assign(s.fight, { before: [], told: null, gone: [], miles: 0, dealt: 0 });
    Object.assign(s.fight.enemy, { hold: 0, bags: 0, again: 0, plan: null, called: null });
    Object.assign(s.fight.you, { plates: 0, fever: 0 });
  }
  s.v = 4;
}
// Fights saved before there was a full log start keeping one from here.
function keepRecord(s) { if (s.fight && !s.fight.record) Object.assign(s.fight, { record: [], now: -1 }); }

// Turns saved text back into a game, or explains why it can't.
export function readSave(text) {
  let data;
  try { data = JSON.parse(text); } catch { throw new Error("This isn't a save from The Last Coach."); }
  const state = data && data.game === MARK ? data.state : null;
  if (!state) throw new Error("This isn't a save from The Last Coach.");
  if (state.v > SAVE_VERSION) throw new Error('This save comes from a newer version of the game. Update the game first.');
  try {
    if (!state.party || !state.at || !state.screen) throw new Error();
    if (state.v === 1) fromFirst(state);
    if (state.v === 2) fromSecond(state);
    if (state.v === 3) fromThird(state);
    keepRecord(state);
    // If the script has changed since, start the current scene again.
    const scene = scenes[state.at.scene];
    if (!scene) throw new Error();
    if (state.at.pc > scene.length || (state.at.of && state.at.of !== scene.length)) state.at.pc = 0;
    actions(state);
  } catch { throw new Error('This save is damaged and can\'t be opened.'); }
  return state;
}
export function writeSave(state) {
  return JSON.stringify({ game: MARK, state: { ...state, at: { ...state.at, of: scenes[state.at.scene].length } } });
}

export class Store {
  constructor(storage) { this.storage = storage; this.failed = false; }

  save(state) {
    try { this.storage.setItem(KEY, writeSave(state)); this.failed = false; } catch { this.failed = true; }
    return !this.failed;
  }

  // {state} or {state: null, problem}
  load() {
    let text;
    try { text = this.storage.getItem(KEY); } catch { return { state: null, problem: "This browser won't let the game save. Your progress will be lost when you close it." }; }
    if (!text) return { state: null };
    try { return { state: readSave(text) }; } catch (e) {
      try { this.storage.setItem(BROKEN, text); } catch { /* nothing more to be done */ }
      return { state: null, problem: `${e.message} A copy has been kept.` };
    }
  }

  settings() {
    const base = { size: 1, fades: true, speak: false, music: 2, sound: 2, place: 'road' };
    try { return { ...base, ...JSON.parse(this.storage.getItem(SETTINGS) || '{}') }; } catch { return base; }
  }

  saveSettings(s) { try { this.storage.setItem(SETTINGS, JSON.stringify(s)); } catch { /* they just won't be remembered */ } }
}
