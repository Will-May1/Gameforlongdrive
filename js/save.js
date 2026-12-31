import { SAVE_VERSION, actions } from './game.js';
import { scenes } from './story/ep1/index.js';

const KEY = 'last-coach.save';
const BROKEN = 'last-coach.unreadable';
const SETTINGS = 'last-coach.settings';
const MARK = 'the-last-coach';

// Turns saved text back into a game, or explains why it can't.
export function readSave(text) {
  let data;
  try { data = JSON.parse(text); } catch { throw new Error("This isn't a save from The Last Coach."); }
  const state = data && data.game === MARK ? data.state : null;
  if (!state) throw new Error("This isn't a save from The Last Coach.");
  if (state.v > SAVE_VERSION) throw new Error('This save comes from a newer version of the game. Update the game first.');
  try {
    if (!state.party || !state.at || !state.screen) throw new Error();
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
    const base = { size: 1, fades: true, speak: false };
    try { return { ...base, ...JSON.parse(this.storage.getItem(SETTINGS) || '{}') }; } catch { return base; }
  }

  saveSettings(s) { try { this.storage.setItem(SETTINGS, JSON.stringify(s)); } catch { /* they just won't be remembered */ } }
}
