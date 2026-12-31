import { newGame, act, nextEpisode } from './game.js';
import { Store, readSave, writeSave } from './save.js';
import { h, pictureUrl, PC, TAP, HERE } from './ui/dom.js';
import { showKeys, pressKey } from './ui/keys.js';
import { fightScreen, foeDetails, yourDetails, logSheet } from './ui/fight.js';
import * as S from './ui/screens.js';
import { canSpeak, speak, hush, onVoices } from './ui/speech.js';
import * as sound from './sound/player.js';
import { snapshot, soundsFor, placeFor, moodFor } from './sound/what.js';
import { CLUES } from './data/clues.js';
import { CONDITIONS } from './data/schools.js';
import { count } from './rules/skills.js';
import { maxHp } from './rules/mods.js';

const root = document.getElementById('app');
const over = document.getElementById('over');
// The Android app, which gives the page a few things of its own: see android/java.
const APP = globalThis.LastCoachApp;
let storage = null;
if (APP) storage = { getItem: (k) => APP.read(k) ?? null, setItem(k, v) { if (!APP.write(k, v)) throw new Error('The phone is full'); } };
else try { storage = window.localStorage; } catch { storage = { getItem() { throw new Error(); }, setItem() { throw new Error(); } }; }
const store = new Store(storage);
const settings = store.settings();
let state = null;
let at = 'title';
let art = null;
let quietUntil = 0;
let warned = false;

// Inside another page (a try-out copy) the game can't keep itself on the phone or hand out files.
const TRYOUT = window.self !== window.top;
const ONE_FILE = !!globalThis.LAST_COACH_ART;
const SIGNAL = PC ? 'internet connection' : 'signal';
let offline = APP ? 'The whole game is on this phone. It works with no signal.' : ONE_FILE ? 'The whole game is in this file. It works with no internet connection.' : TRYOUT ? `This is a try-out copy. It needs ${PC ? 'an' : 'a'} ${SIGNAL}.` : 'serviceWorker' in navigator ? `Saving the game to ${HERE}. Keep your ${SIGNAL} until this says it's ready.` : `This browser can't keep the game, so it needs ${PC ? 'an' : 'a'} ${SIGNAL}.`;
function setOffline(text) {
  offline = text;
  const line = document.getElementById('offline');
  if (line) line.textContent = text;
}

const SIZES = ['Small', 'Normal', 'Large', 'Largest'];
function applySettings() {
  document.documentElement.dataset.size = settings.size;
  document.documentElement.dataset.font = settings.plain ? 'plain' : 'book';
  document.documentElement.dataset.fades = settings.fades ? 'on' : 'off';
  if (PC) document.documentElement.dataset.keys = 'on';
  sound.setVolume(settings);
  store.saveSettings(settings);
}

// One tap does one thing: anything that lands just after a screen changes is ignored.
const tooSoon = () => performance.now() < quietUntil;

const ui = {
  picture(name, alt) {
    const same = name === art;
    art = name;
    if (!name || name === 'black') return h('div.picture.none');
    return h('div', { class: same ? 'picture' : 'picture fresh' }, h('img', { src: pictureUrl(name), alt, width: 960, height: 720 }));
  },
  ask(text, yes, then, no) {
    sheet([h('p.big', text)], [h('button.main.danger', { 'data-do': 'yes', onclick: () => { if (tooSoon()) return; close(); quietUntil = 0; then(); } }, yes), h('button.main.quiet', { 'data-do': 'no', onclick: () => { if (!tooSoon()) close(); } }, no)]);
  },
  foe: (s) => sheet(foeDetails(s)),
  you: (s) => sheet(yourDetails(s)),
  log(r) { sheet(logSheet(r)); const b = over.querySelector('.body'); b.scrollTop = b.scrollHeight; },
  sheet,
  ready: () => !tooSoon(),
  // Closes a sheet to do something straight away. Says no to a stray second tap.
  close() { if (tooSoon()) return false; close(); quietUntil = 0; return true; },
  title() { at = 'title'; draw(); },
};

function sheet(content, foot) {
  quietUntil = performance.now() + 350;
  const back = document.activeElement;
  over.replaceChildren(h('div.body', content), h('div.foot', foot || h('button.main', { 'data-do': 'close', onclick: () => close() }, 'Close')));
  over.hidden = false;
  showKeys(over);
  root.inert = true;
  over.back = back;
  // A key pressed without looking should never be the one that can't be taken back.
  (over.querySelector('[data-do=no]') || over.querySelector('.foot button'))?.focus({ preventScroll: true });
}
function close() { over.hidden = true; root.inert = false; over.replaceChildren(); quietUntil = performance.now() + 250; }

function send(a) {
  if (tooSoon()) return;
  const before = state.screen;
  const text = before.type === 'story' && a.do === 'next' && before.shown < before.paras.length;
  const was = snapshot(state);
  act(state, a);
  sound.play(soundsFor(was, a, state));
  if (!store.save(state) && !warned) {
    warned = true;
    draw();
    sheet([h('h2', "The game can't save"), h('p', `${PC ? 'This browser' : 'This phone'} isn't letting the game store anything, so your progress will be lost when you close it. Private browsing or a full ${PC ? 'disk' : 'phone'} can cause this.`)]);
    return;
  }
  // Reading on can go quickly. A new screen or a new set of choices waits a moment longer.
  quietUntil = performance.now() + (text && state.screen.shown < state.screen.paras.length ? 160 : state.screen.type === 'fight' && before.type === 'fight' ? 200 : 380);
  draw();
}

function draw() {
  hush();
  const keep = root.querySelector('.body')?.scrollTop || 0;
  const was = root.firstElementChild?.className;
  const hadWin = !!root.querySelector('.win');
  let el;
  if (at === 'title') el = titleScreen();
  else {
    const t = state.screen.type;
    el = t === 'story' ? S.storyScreen(state, send, ui) : t === 'fight' ? fightScreen(state, send, ui) : t === 'result' ? S.resultScreen(state, send, ui)
      : t === 'level' ? S.levelScreen(state, send) : t === 'grow' ? S.growScreen(state, send) : t === 'class' ? S.classScreen(state, send) : t === 'coach' ? S.coachScreen(state, send, ui)
        : t === 'confront' ? S.confrontScreen(state, send, ui) : S.endScreen(state, send, ui);
    if (!['story', 'confront', 'result', 'fight'].includes(t)) art = null;
    el.prepend(topBar());
  }
  showKeys(el);
  root.replaceChildren(el);
  const body = el.querySelector('.body');
  if (body) {
    if (el.className === was && at !== 'title' && ['fight', 'coach'].includes(state.screen.type)) body.scrollTop = body.querySelector('.win') && !hadWin ? 0 : keep;
    else if (at === 'game' && state.screen.type === 'story') {
      // Show the end of the text, but never past the start of the newest paragraph.
      const newest = body.querySelector('.new');
      body.scrollTop = newest ? Math.min(body.scrollHeight, newest.offsetTop - body.offsetTop - 8) : body.scrollHeight;
    }
  }
  if (at === 'game' && settings.speak) readOut();
  listen();
}

// Tells the sound where you are. Where you were is kept, since a picture of a face doesn't say.
function listen() {
  if (at === 'title') { sound.setScene({ place: 'road', mood: 'title', low: false, fight: false }); sound.setTalking(false); return; }
  const place = placeFor(state, settings.place);
  if (place !== settings.place) { settings.place = place; store.saveSettings(settings); }
  const fight = state.screen.type === 'fight';
  sound.setScene({ place, mood: moodFor(state, place), low: fight && state.hp < 0.3 * maxHp(state), fight });
  sound.setTalking(settings.speak && state.screen.type === 'story');
}

function readOut() {
  const s = state.screen;
  if (s.type !== 'story') return;
  const p = s.paras[s.shown - 1];
  const choices = s.shown >= s.paras.length && s.choices && s.choices.length > 1 ? `You can: ${s.choices.map((c) => c.text).join('. Or: ')}` : null;
  speak(p && p.text, choices);
}

function topBar() {
  return h('header.top',
    h('button', { 'data-do': 'journal', onclick: () => sheet(S.journal(state)) }, 'Journal'),
    canSpeak() ? h('button', { 'aria-pressed': settings.speak ? 'true' : 'false', 'data-do': 'speak', onclick: () => { settings.speak = !settings.speak; applySettings(); draw(); } }, settings.speak ? 'Stop reading' : 'Read aloud') : null,
    h('button', { 'data-do': 'settings', onclick: options }, 'Settings'));
}

function titleScreen() {
  const { state: saved, problem } = store.load();
  art = null;
  const begin = () => {
    if (tooSoon()) return;
    const go = () => { state = newGame(Math.floor(Math.random() * 2 ** 31)); store.save(state); navigator.storage?.persist?.(); at = 'game'; quietUntil = performance.now() + 380; draw(); };
    if (saved) ui.ask('This replaces your game. Everyone and everything in it will be gone.', 'Start again', go, 'Go back'); else go();
  };
  return h('div.screen.title',
    h('div.body',
      h('img.cover', { src: pictureUrl('hob'), alt: 'A coachman, seen from behind', width: 960, height: 720 }),
      h('h1', 'The Last Coach'),
      problem ? h('p.problem', problem) : null,
      saved ? [h('p', saved.recap), saved.clues.length && saved.screen.type !== 'end' ? h('details', h('summary', 'What you know so far'), h('ul', saved.clues.slice(-10).reverse().map((id) => h('li', CLUES[id].text)))) : null]
        : h('p', 'A horror story for a long drive. It saves after everything you do, so you can stop whenever you like. What happens stays happened.'),
      h('p.dim#offline', { role: 'status' }, offline)),
    h('div.foot',
      saved ? h('button.main', { 'data-do': 'continue', onclick: () => { if (tooSoon()) return; state = saved; at = 'game'; quietUntil = performance.now() + 380; draw(); } }, saved.screen.type === 'end' && !nextEpisode(saved) ? 'See how it ended' : saved.screen.type === 'end' ? `Go on to episode ${count(nextEpisode(saved).n)}` : 'Continue') : null,
      h('button', { class: saved ? 'main quiet' : 'main', 'data-do': 'new', onclick: begin }, saved ? 'Start again' : 'Begin'),
      h('button.main.quiet', { 'data-do': 'settings', onclick: options }, 'Settings and help')));
}

// Off, Low or Full. The new loudness is heard straight away.
function loudness(what, name) {
  return h('div.pick.three', { role: 'group', 'aria-label': name }, ['Off', 'Low', 'Full'].map((n, i) => h('button', { 'aria-pressed': settings[what] === i ? 'true' : 'false', 'data-do': `${what}${i}`, onclick: () => {
    settings[what] = i;
    applySettings();
    sound.start();
    options();
    if (what === 'sound') sound.play([['item', 0.7, 0.05]]);
  } }, n)));
}

function options() {
  const redraw = () => { applySettings(); options(); };
  const file = h('input', { type: 'file', accept: '.json,application/json', hidden: true, onchange: async () => {
    const f = file.files[0];
    if (!f) return;
    let next;
    try { next = readSave(await f.text()); } catch (e) { sheet([h('h2', "That didn't work"), h('p', e.message), h('p', 'Your current game is unchanged.')]); return; }
    const go = () => { state = next; store.save(state); at = 'title'; draw(); };
    if (store.load().state) ui.ask(`This replaces the game on ${HERE} with the one in the file.`, 'Replace it', go, 'Go back'); else { close(); go(); }
  } });
  const now = at === 'game' ? state : store.load().state;
  sheet([
    h('h2', 'Text size'),
    h('div.pick', SIZES.map((n, i) => h('button', { 'aria-pressed': settings.size === i ? 'true' : 'false', 'data-do': `size${i}`, onclick: () => { settings.size = i; redraw(); draw(); } }, n))),
    h('h2', 'Font'),
    h('div.pick', [['book', 'Old book'], ['plain', 'Plain']].map(([id, name]) => h(`button.${id}`, { 'aria-pressed': (settings.plain ? 'plain' : 'book') === id ? 'true' : 'false', 'data-do': `font-${id}`, onclick: () => { settings.plain = id === 'plain'; redraw(); draw(); } }, name))),
    h('h2', 'Music'),
    loudness('music', 'Music'),
    h('h2', 'Sounds'),
    loudness('sound', 'Sounds'),
    navigator.audioSession ? h('p.dim', "The phone's silent switch turns both of these off.") : null,
    h('h2', 'Comfort'),
    h('button.card', { 'aria-pressed': settings.fades ? 'true' : 'false', 'data-do': 'fades', onclick: () => { settings.fades = !settings.fades; redraw(); } }, h('span.name', settings.fades ? 'Fades are on' : 'Fades are off'), h('span.what', 'Pictures and text fade in gently. Nothing else on the screen ever moves by itself.')),
    h('p.dim', canSpeak() ? `${TAP} Read aloud at the top of the screen to have the story read to you.` : `${PC ? 'This computer' : 'This phone'} has no English voice that works without ${PC ? 'an internet connection' : 'signal'}, so the game can't read aloud.`),
    PC ? [h('h2', 'On a computer'),
      document.fullscreenEnabled ? h('button.card', { 'data-do': 'full', onclick: fullScreen }, h('span.name', document.fullscreenElement ? 'Leave full screen' : 'Full screen'), h('span.what', 'The F key does this at any time.')) : null,
      h('p', 'You can play the whole game from the keyboard. The key for each thing is shown next to it.'),
      h('dl', KEYS_HELP.map(([k, what]) => [h('dt', k), h('dd', what)]))] : null,
    h('h2', 'Your save'),
    h('p', 'The game saves itself. Keep a file as well if you might change to another phone or computer. The same file works on both.'),
    now && !TRYOUT ? h('button.card', { 'data-do': 'backup', onclick: () => backup(now) }, h('span.name', 'Save a backup file')) : null,
    h('button.card', { 'data-do': 'restore', onclick: () => file.click() }, h('span.name', 'Restore from a file')), file,
    at === 'game' ? h('button.card', { 'data-do': 'quit', onclick: () => { close(); ui.title(); } }, h('span.name', 'Back to the title')) : null,
    h('h2', 'How fighting works'),
    h('p', 'You have 3 Stamina each turn. The strokes on a skill are its cost. Each skill works once a turn, but Strike and Brace can be used again and again. Stamina you don\'t use is lost. Choose your own name to see everything you have going, and choose Log to see what every action did and why.'),
    h('p', 'Skills get better by being used in fights, once for each turn you use them. Every third level you choose how one changes. At the coach you can merge two into one. Some pairs make something of their own.'),
    h('p', "You can always see what it's about to do. There's no luck in it: the numbers you're shown are the numbers you get."),
    h('p', 'If you fall, you wake at the coach with a wound that stays. Whoever was with you gets you away, and dies if they can\'t survive its next move. Dead people stay dead.'),
    h('dl', Object.values(CONDITIONS).map((c) => [h('dt', c.name), h('dd', c.about)])),
  ]);
}

const KEYS_HELP = [['Space or Enter', 'Read on'], ['1 to 9', 'Choose, or use a skill'], ['E', 'End your turn'], ['A and S', 'What your companion can do, and stepping in front of them'], ['L', 'The log of a fight'], ['J', 'Your journal'], ['Up and Down', 'Scroll'], ['Tab', 'Move to anything else, such as what you take from the coach'], ['Esc', 'Settings, or close what is open'], ['F', 'Full screen']];
function fullScreen() {
  const p = document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen();
  p?.catch?.(() => {});
}

async function backup(s) {
  if (APP) { APP.saveFile('last-coach-save.json', writeSave(s)); return; }
  const f = new File([writeSave(s)], 'last-coach-save.json', { type: 'application/json' });
  try {
    if (navigator.canShare?.({ files: [f] })) { await navigator.share({ files: [f] }); return; }
  } catch (e) { if (e.name === 'AbortError') return; }
  const url = URL.createObjectURL(f);
  const a = h('a', { href: url, download: f.name });
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}

// The back button on Android. True if it closed something.
if (APP) window.lastCoachBack = () => { if (over.hidden) return false; close(); return true; };
document.addEventListener('visibilitychange', () => { if (document.hidden) hush(); sound.setHidden(document.hidden); });
// The Android app says so itself when it's put away.
window.lastCoachAway = (away) => sound.setHidden(away || document.hidden);
// Browsers don't let a page make any noise until it's been touched.
for (const kind of ['click', 'keydown']) document.addEventListener(kind, () => sound.start(), true);
document.addEventListener('keydown', (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key === 'Escape') {
    if (!over.hidden) close(); else if (!e.repeat) options();
    return;
  }
  if ((e.key === 'f' || e.key === 'F') && !e.repeat && document.fullscreenEnabled) { fullScreen(); return; }
  pressKey(e, over.hidden ? root : over);
});
// Clicking the dark round a sheet puts it away. Questions wait for an answer.
over.addEventListener('click', (e) => { if (PC && e.target === over && over.querySelector('[data-do=close]') && !tooSoon()) close(); });
document.addEventListener('fullscreenchange', () => { if (!over.hidden && over.querySelector('[data-do=full]')) options(); });
onVoices(() => { if (at === 'game' && over.hidden) { const has = !!root.querySelector('[data-do=speak]'); if (has !== canSpeak()) draw(); } });
applySettings();
draw();
if (!APP && !TRYOUT && !ONE_FILE && 'serviceWorker' in navigator) {
  navigator.serviceWorker.ready.then(() => setOffline(`Ready to play with no ${SIGNAL}.`));
  navigator.serviceWorker.register('sw.js').then((reg) => {
    const w = reg.installing;
    if (w && !reg.active) w.addEventListener('statechange', () => { if (w.state === 'redundant') setOffline(`The game couldn't be saved to ${HERE}. Close it and open it again with a better ${SIGNAL}.`); });
  }).catch(() => {
    if (!navigator.serviceWorker.controller) setOffline(`The game couldn't be saved to ${HERE}. Close it and open it again with a better ${SIGNAL}.`);
  });
}
