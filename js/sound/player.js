// Plays what js/sound/what.js and js/sound/music.js ask for. If a phone can't, the game carries on in silence.
import { PLACES } from './what.js';
import { Composer, instrumentsIn } from './music.js';

// How loud Off, Low and Full are.
const LEVELS = [0, 0.4, 1];
const AHEAD = 1.6;
const EFFECTS = ['strike', 'brace', 'blocked', 'butcher', 'lantern', 'grave', 'marrow', 'bleed', 'burn', 'rot', 'hurt', 'badly', 'friend', 'helps', 'comes', 'dies', 'fallen', 'knell', 'chalk', 'page', 'quill', 'item', 'cloth', 'rest', 'merge', 'right', 'wrong'];
const Context = globalThis.AudioContext || globalThis.webkitAudioContext;

let ctx = null;
let musicBus; let soundBus; let talkOver;
let volume = { music: 2, sound: 2 };
let want = { place: null, mood: 'none', low: false, fight: false };
let hidden = false;
let score = null;      // What's being written and the volume it's played at.
let loop = null;       // The place that's being heard.
let nextCue = 0;
let timer = null;
const kept = new Map(); // name: { buffer } once it's ready
export const played = []; // The last few sounds, for the tests.

async function bytes(name) {
  // In the one-file copy the sounds are inside the page.
  const inside = globalThis.LAST_COACH_SOUND?.[name];
  if (inside) return Uint8Array.from(atob(inside), (c) => c.charCodeAt(0)).buffer;
  const r = await fetch(`sound/${name}.mp3`);
  if (!r.ok) throw new Error(`No sound called ${name}`);
  return r.arrayBuffer();
}
/** The sound if it's ready. If it isn't, it gets ready for next time. */
function get(name) {
  let k = kept.get(name);
  if (!k || (k.failed && performance.now() - k.failed > 30000)) {
    k = {};
    kept.set(name, k);
    k.wait = bytes(name).then((b) => ctx.decodeAudioData(b)).then((b) => { k.buffer = b; }, () => { k.failed = performance.now(); });
  }
  return k.buffer || null;
}

function sound(buffer, bus, { at = ctx.currentTime, level = 1, rate = 1, pan = 0 }) {
  const from = ctx.createBufferSource();
  const gain = ctx.createGain();
  from.buffer = buffer;
  from.playbackRate.value = rate;
  gain.gain.value = level;
  from.connect(gain);
  if (pan && ctx.createStereoPanner) { const p = ctx.createStereoPanner(); p.pan.value = pan; gain.connect(p).connect(bus); } else gain.connect(bus);
  from.start(Math.max(at, ctx.currentTime));
  return from;
}
const fade = (gain, to, seconds) => { const now = ctx.currentTime; gain.gain.cancelScheduledValues(now); gain.gain.setTargetAtTime(to, now, seconds / 3); };

/** Has to be called from a tap or a key, because browsers don't let a page make noise before one. */
export function start() {
  if (!Context || hidden || (!volume.music && !volume.sound)) return;
  if (ctx) { if (ctx.state !== 'running') ctx.resume().catch(() => {}); return; }
  try {
    // On an iPhone this mixes with your own music, and does as the silent switch says.
    if (navigator.audioSession) navigator.audioSession.type = 'ambient';
    ctx = new Context({ latencyHint: 'interactive' });
    const out = ctx.createDynamicsCompressor();
    out.threshold.value = -10; out.ratio.value = 8; out.attack.value = 0.004; out.release.value = 0.2;
    out.connect(ctx.destination);
    [musicBus, soundBus, talkOver] = [0, 0, 1].map((v) => { const g = ctx.createGain(); g.gain.value = v; return g; });
    musicBus.connect(talkOver); talkOver.connect(out); soundBus.connect(out);
    ctx.resume().catch(() => {});
  } catch { ctx = null; return; }
  if (volume.sound) for (const e of EFFECTS) get(e);
  setVolume(volume);
}

export function setVolume(v) {
  const more = v.sound && !volume.sound;
  volume = { music: v.music, sound: v.sound };
  if (!ctx) return;
  if (more) for (const e of EFFECTS) get(e);
  fade(musicBus, LEVELS[volume.music] * 0.9, 0.4);
  fade(soundBus, LEVELS[volume.sound], 0.4);
  keepUp();
}

/** Where you are and what the music should be. Nothing changes if it's the same as before. */
export function setScene(scene) { want = scene; if (ctx) tick(); }
export function setTalking(on) { if (ctx) fade(talkOver, on ? 0.3 : 1, 0.6); }
export function setHidden(yes) { hidden = yes; if (ctx) keepUp(); }

function keepUp() {
  const on = !hidden && (volume.music || volume.sound);
  if (on) {
    ctx.resume().catch(() => {});
    if (!timer) timer = setInterval(tick, 400);
    tick();
  } else {
    clearInterval(timer);
    timer = null;
    ctx.suspend().catch(() => {});
  }
}

/** [name, loudness, seconds from now], from soundsFor. */
export function play(list) {
  if (!ctx || hidden || !volume.sound) return;
  for (const [name, level, wait] of list) {
    const go = (late) => sound(kept.get(name).buffer, soundBus, { at: ctx.currentTime + Math.max(0, wait - late), level, rate: name === 'knell' || name === 'right' ? 1 : 0.95 + Math.random() * 0.1 });
    played.push(name);
    if (played.length > 40) played.shift();
    if (get(name)) go(0);
    else {
      // The very first ones may not be ready yet. A sound that's late is worse than none.
      const k = kept.get(name); const asked = performance.now();
      k.wait.then(() => { const late = (performance.now() - asked) / 1000; if (k.buffer && late < 0.4 + wait && !hidden) go(late); });
    }
  }
}

function tick() {
  if (!ctx || hidden) return;
  music();
  place();
}

function music() {
  if (!volume.music) { if (score) { drop(score, 0.4); score = null; } return; }
  if (!score || score.mood !== want.mood) {
    if (score) drop(score, score.composer.mood.parts ? 0.9 : 5);
    const gain = ctx.createGain();
    gain.gain.value = 1;
    gain.connect(musicBus);
    score = { mood: want.mood, gain, composer: new Composer(want.mood, ctx.currentTime + 0.1) };
  }
  const ready = instrumentsIn(score.mood).map(get).every(Boolean);
  score.composer.low = want.low;
  for (const n of score.composer.next(ctx.currentTime + AHEAD)) {
    // Until it's all here it waits, instead of starting with pieces missing.
    if (ready && n.at > ctx.currentTime - 0.05) sound(get(n.inst), score.gain, { at: n.at, level: n.level, rate: 2 ** (n.pitch / 12), pan: n.pan });
  }
}
function drop(old, seconds) {
  fade(old.gain, 0, seconds);
  setTimeout(() => { old.gain.disconnect(); }, seconds * 1500 + 500);
}

function place() {
  const p = volume.sound && PLACES[want.place];
  const level = p ? p.level * (want.fight ? 0.6 : 1) : 0;
  const name = p ? p.loop : null;
  if (loop && loop.name !== name) {
    const old = loop;
    loop = null;
    fade(old.gain, 0, 2.5);
    // These are the big ones, so only the one that's playing is kept.
    setTimeout(() => { old.from.stop(); old.gain.disconnect(); if (loop?.name !== old.name) kept.delete(old.name); }, 4500);
  }
  if (name && !loop) {
    const buffer = get(name);
    if (buffer) {
      const gain = ctx.createGain();
      gain.gain.value = 0;
      gain.connect(soundBus);
      const from = ctx.createBufferSource();
      from.buffer = buffer;
      from.loop = true;
      // The file runs on for half a second past each end, so the join is somewhere in the middle of the wind.
      const length = Math.round(buffer.duration - 1);
      from.loopStart = 0.3;
      from.loopEnd = 0.3 + length;
      from.connect(gain);
      from.start(0, 0.3 + Math.random() * length);
      loop = { name, from, gain, level: null };
      nextCue = ctx.currentTime + 6 + Math.random() * 14;
    }
  }
  if (loop && loop.level !== level) { fade(loop.gain, level, loop.level === null ? 3 : 1.5); loop.level = level; }
  if (p && p.now.length && !want.fight && ctx.currentTime > nextCue) {
    const [cue, loud] = p.now[Math.floor(Math.random() * p.now.length)];
    if (get(cue)) {
      sound(get(cue), soundBus, { level: loud * (0.6 + 0.4 * Math.random()), rate: 0.92 + Math.random() * 0.14, pan: Math.random() * 1.6 - 0.8 });
      nextCue = ctx.currentTime + 14 + Math.random() * 28;
    }
  }
}

/** For the tests. */
export const hearing = () => ({ state: ctx ? ctx.state : 'none', place: loop?.name || null, mood: score?.mood || null, ready: [...kept].filter(([, k]) => k.buffer).map(([n]) => n), failed: [...kept].filter(([, k]) => k.failed).map(([n]) => n), played: [...played] });
