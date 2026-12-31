// Writes the music as it goes along, so it never comes round to the same place twice.
// It only decides which note, when and how loud. js/sound/player.js plays them.
// Pitches are in semitones from D. Each instrument has one recorded note, a D, played faster or slower.

// An old tune in threes: [beat, pitch]. It's nearly always left unfinished.
const TUNE = [
  [[0, 0], [1, 7], [2, 5], [3, 3], [5, 2]],
  [[0, 0], [1, 7], [2, 8], [3, 7], [5, 3]],
  [[0, 3], [1, 2], [2, 0], [3, -2], [5, 0]],
  [[0, 12], [2, 10], [3, 7], [5, 5], [6, 7]],
];
const HOME = [[0, 3], [1, 2], [2, 0], [3, -1], [5, 0]];

// chords: the first note is the root. change: seconds on one chord. A layer plays one note of the chord,
// at `up` semitones from the instrument's own octave, every so many seconds.
const D = [0, 3, 7]; const Bb = [-4, 0, 3]; const Gm = [-7 + 12, 8, 0]; const A = [-5, -1, 2]; const C = [-2, 2, 5]; const Eb = [1, 5, 8]; const Dmaj = [0, 4, 7]; const G = [5, 9, 0]; const F = [3, 7, 10];
export const MOODS = {
  title: { chords: [D, Bb, Gm, A], change: [16, 24], tune: { inst: 'box', beat: 0.62, every: [16, 30], level: 0.42, finish: 0.3 },
    layers: [{ inst: 'low', root: true, every: [9, 13], level: 0.32 }, { inst: 'choir', every: [16, 28], level: 0.18, up: [0, -12] }, { inst: 'cello', every: [12, 22], level: 0.2 }] },
  road: { chords: [D, D, Gm, Bb, Eb], change: [24, 40], tune: { inst: 'cello', beat: 1.05, every: [60, 110], level: 0.22, finish: 0.05 },
    layers: [{ inst: 'low', root: true, every: [12, 22], level: 0.3 }, { inst: 'cello', every: [18, 38], level: 0.2 }, { inst: 'scrape', every: [45, 90], level: 0.1, up: [0, -3] }] },
  coach: { chords: [D, Bb, F, A], change: [20, 32], tune: { inst: 'piano', beat: 0.72, every: [28, 55], level: 0.34, finish: 0.15 },
    layers: [{ inst: 'piano', every: [7, 15], level: 0.2, up: [0, -12, 12] }, { inst: 'low', root: true, every: [16, 28], level: 0.2 }] },
  room: { chords: [Bb, D, F, Gm], change: [20, 34], tune: { inst: 'box', beat: 0.7, every: [40, 75], level: 0.26, finish: 0.05 },
    layers: [{ inst: 'piano', every: [9, 18], level: 0.22, up: [0, -12] }, { inst: 'cello', every: [20, 36], level: 0.16 }, { inst: 'tremolo', every: [50, 95], level: 0.07, up: [1, -11] }] },
  church: { chords: [D, Gm, Eb, D, Bb], change: [22, 38], tune: { inst: 'choir', beat: 2.2, every: [70, 120], level: 0.16, finish: 0 },
    layers: [{ inst: 'choir', every: [13, 24], level: 0.2, up: [0, -12] }, { inst: 'bell', root: true, every: [30, 60], level: 0.18, up: [0, -12] }, { inst: 'low', root: true, every: [18, 30], level: 0.26 }] },
  sea: { chords: [D, C, Gm, Bb], change: [22, 36], tune: { inst: 'piano', beat: 1, every: [38, 70], level: 0.26, finish: 0.1 },
    layers: [{ inst: 'cello', every: [13, 25], level: 0.22 }, { inst: 'low', root: true, every: [15, 26], level: 0.24 }, { inst: 'choir', every: [40, 75], level: 0.12, up: [0, 5] }] },
  under: { chords: [D, Eb, D, A], change: [26, 44], tune: { inst: 'box', beat: 1.3, every: [55, 100], level: 0.16, finish: 0, up: -5 },
    layers: [{ inst: 'low', root: true, every: [9, 17], level: 0.36, up: [0, -2] }, { inst: 'scrape', every: [24, 50], level: 0.14, up: [0, -5, 2] }, { inst: 'heart', root: true, every: [5, 9], level: 0.3, flat: true }, { inst: 'choir', every: [35, 60], level: 0.12, up: [-12, 1] }] },
  dawn: { chords: [Dmaj, G, Dmaj, A], change: [14, 22], tune: { inst: 'piano', beat: 0.8, every: [14, 26], level: 0.36, finish: 0.8 },
    layers: [{ inst: 'cello', every: [9, 16], level: 0.24 }, { inst: 'choir', every: [15, 28], level: 0.14 }, { inst: 'low', root: true, every: [12, 20], level: 0.22 }] },
  // Fights have a beat. A dash is a rest, and a bigger number is louder.
  fight: { chords: [D, D, Eb, Bb], change: [11, 17], beat: 60 / 84 / 4,
    parts: [
      { short: '9--5--7-5---7---', drum: '9-------6-------' }, { short: '9---5-7-9---5-75', drum: '9-----4---6-----' }, { short: '9-5-7-5-9-5-7---', drum: '9---4---7-----44', tick: '--3---3---3---3-' },
      { short: '9-------9--5----', drum: '7---------5-----', tick: '4---3---4---3---' }, { heart: '7-------7-------', tick: '--3-----3-----3-' },
    ],
    layers: [{ inst: 'cello', every: [9, 17], level: 0.2 }, { inst: 'tremolo', every: [13, 26], level: 0.12, up: [0, 1, -12] }, { inst: 'low', root: true, every: [11, 18], level: 0.22 }] },
  worse: { chords: [D, Eb, D, Gm, A], change: [8, 13], beat: 60 / 98 / 4,
    parts: [
      { short: '9-5-7-5-9-5-7-57', drum: '9-----6-9---6---' }, { short: '9--7--5-9--7--55', drum: '9--6--4-9--6--44', tick: '3---3---3---3---' }, { short: '9-559-559-55775-', drum: '9---7---9---7-66' },
      { short: '9-----9---9-----', drum: '9-----9---9-----' }, { heart: '8-------8-------', drum: '--------4-----4-', tick: '3-3-3-3-3-3-3-3-' },
    ],
    layers: [{ inst: 'choir', every: [9, 16], level: 0.2, up: [0, -12] }, { inst: 'tremolo', every: [8, 15], level: 0.16, up: [0, 1, 7] }, { inst: 'low', root: true, every: [8, 13], level: 0.26 }, { inst: 'bell', root: true, every: [24, 45], level: 0.16, up: [-12] }] },
  none: { chords: [D], change: [60, 60], layers: [] },
};
export const instrumentsIn = (mood) => [...new Set([...MOODS[mood].layers.map((l) => l.inst), ...(MOODS[mood].tune ? [MOODS[mood].tune.inst] : []), ...(MOODS[mood].parts || []).flatMap(Object.keys), ...(MOODS[mood].parts ? ['heart'] : [])])];

/** Writes one mood, from a moment on. Ask for notes up to a time, as often as you like. */
export class Composer {
  constructor(mood, start = 0, random = Math.random) {
    this.mood = MOODS[mood];
    this.random = random;
    this.low = false; // Nearly dead: your heart joins in.
    this.chord = this.mood.chords[0];
    this.turn = start + this.between(this.mood.change);
    // The first note comes soon, and the rest arrive one at a time.
    this.layers = this.mood.layers.map((l, i) => ({ ...l, at: start + (i ? this.random() * l.every[1] : 0.3 + this.random()) }));
    this.sing = this.mood.tune ? start + 3 + this.random() * this.mood.tune.every[0] * 0.7 : Infinity;
    this.step = 0;
    this.beatAt = this.mood.parts ? start + 0.9 : Infinity;
    this.part = null;
    this.last = null;
  }

  between([a, b]) { return a + (b - a) * this.random(); }
  one(list) { return list[Math.floor(this.random() * list.length)]; }

  /** Every note before `until` not given out yet: { at, inst, pitch, level, pan }. */
  next(until) {
    const out = [];
    const add = (at, inst, pitch, level, pan = 0) => out.push({ at, inst, pitch, level, pan });
    for (;;) {
      const layer = this.layers.reduce((a, b) => (!a || b.at < a.at ? b : a), null);
      const first = Math.min(layer ? layer.at : Infinity, this.sing, this.beatAt, this.turn);
      if (first >= until) break;
      if (first === this.turn) {
        const others = this.mood.chords.filter((c) => c !== this.chord);
        if (others.length) this.chord = this.one(others);
        this.turn += this.between(this.mood.change);
      } else if (first === this.beatAt) this.beat(add);
      else if (first === this.sing) this.tune(add);
      else {
        let pitch = layer.flat ? 0 : (layer.root ? this.chord[0] : this.one(this.chord)) + (layer.up ? this.one(layer.up) : 0);
        // Too far from the recorded note and it stops sounding like itself.
        while (pitch > 14) pitch -= 12;
        while (pitch < -14) pitch += 12;
        add(layer.at, layer.inst, pitch, layer.level * (0.75 + 0.25 * this.random()), this.random() * 1.2 - 0.6);
        layer.at += this.between(layer.every);
      }
    }
    return out.sort((a, b) => a.at - b.at);
  }

  tune(add) {
    const t = this.mood.tune;
    const whole = this.random() < t.finish;
    const line = whole ? [...this.one(TUNE.slice(0, 2)), ...HOME.map(([b, p]) => [b + 6, p])] : this.one(TUNE);
    // Mostly it loses the last note or two.
    const left = whole ? line : line.slice(0, line.length - Math.floor(this.random() * 3));
    // In a major key the tune turns major as well.
    const bright = this.chord.includes(4) || this.mood === MOODS.dawn;
    const pan = this.random() * 0.8 - 0.4;
    for (const [b, p] of left) {
      const pitch = bright ? { 3: 4, 8: 9, 10: 11, '-2': -1 }[p] ?? p : p;
      add(this.sing + (b + (this.random() - 0.5) * 0.09) * t.beat + 0.05, t.inst, pitch + (t.up || 0), t.level * (0.8 + 0.2 * this.random()), pan);
    }
    this.sing += line.at(-1)[0] * t.beat + this.between(t.every);
  }

  beat(add) {
    const i = this.step % 16;
    // Four bars of one pattern, then another one.
    if (this.step % 64 === 0) { this.part = this.one(this.mood.parts.filter((p) => p !== this.last)); this.last = this.part; }
    for (const [inst, line] of Object.entries(this.part)) {
      if (line[i] === '-') continue;
      const level = (+line[i] / 9) * { short: 0.24, drum: 0.27, tick: 0.13, heart: 0.36 }[inst] * (0.88 + 0.12 * this.random());
      add(this.beatAt, inst, inst === 'short' ? this.chord[0] + (line[i] === '7' && this.random() < 0.4 ? 7 : 0) : 0, level, inst === 'tick' ? 0.4 : 0);
    }
    if (this.low && !this.part.heart && i === 0) add(this.beatAt, 'heart', 0, 0.4);
    this.step += 1;
    this.beatAt += this.mood.beat;
  }
}
