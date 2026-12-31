import { compile } from './compile.js';
import { text as one } from './ep1/index.js';
import { text as two } from './ep2/index.js';
import { text as three } from './ep3/index.js';
import { text as four } from './ep4/index.js';
import { text as five } from './ep5/index.js';
import { text as six } from './ep6/index.js';

// Each episode's scenes start at `start` and finish at an "end" command.
export const EPISODES = [
  { n: 1, title: 'Seven seats', start: 'wake', scenes: compile(one, 'episode 1') },
  { n: 2, title: 'The man under the sheet', start: 'two_start', scenes: compile(two, 'episode 2') },
  { n: 3, title: 'Low Carrow', start: 'three_start', scenes: compile(three, 'episode 3') },
  { n: 4, title: 'Saltmere', start: 'four_start', scenes: compile(four, 'episode 4') },
  { n: 5, title: 'Harrowgate', start: 'five_start', scenes: compile(five, 'episode 5') },
  { n: 6, title: 'Morning', start: 'six_start', scenes: compile(six, 'episode 6') },
];
export const PLANNED = 6;
// How it can finish: what it's called, and what's said under that.
export const ENDINGS = {
  roadside: { name: 'The roadside', about: 'Somebody said that you were theirs.' },
  reins: { name: 'The reins', about: 'Room for seven. You go right through.' },
  morning: { name: 'Morning', about: 'And one.' },
  return: { name: 'The return half', about: 'They have kept your place.' },
};
// They share one set of names, so a save only has to say which scene it's in.
export const scenes = {};
for (const e of EPISODES) {
  for (const name in e.scenes) {
    if (scenes[name]) throw new Error(`Two episodes have a scene called "${name}"`);
    scenes[name] = e.scenes[name];
  }
}
export const episode = (n) => EPISODES.find((e) => e.n === n) || null;
