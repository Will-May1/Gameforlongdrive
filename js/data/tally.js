// What the Tally says about your skills. It keeps count, and it doesn't like you.
import { count } from '../rules/skills.js';

const GROW = [
  'It has begun to use you.',
  'Your hands did it before you decided to.',
  'It no longer waits to be asked.',
  'There is less of you in it each time.',
  'It would like you to stop calling it yours.',
  'You used to hesitate. It has taken that out.',
  'Something is pleased. It is not you.',
  'It practises when you sleep.',
];
const MERGE = [
  'There were two. One of them is still in there, knocking.',
  'They did not want this. Now they want the same thing.',
  'It has two memories and one mouth.',
  'The seam will show for a while. Do not pick at it.',
  'It asks which of them you liked better.',
];
const SECRET = [
  'They have been looking for each other.',
  'It was one thing once. You have only put it back.',
  'That was not in your hands. That was in the count from the start.',
];
const from = (list, n) => list[n % list.length];

export const growLine = (name, uses) => `You have used ${name} ${count(uses)} times. ${from(GROW, uses + name.length)}`;
export const mergeLine = (s) => from(s.secret ? SECRET : MERGE, s.name.length);
