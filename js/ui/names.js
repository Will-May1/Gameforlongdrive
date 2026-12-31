import { CLUES } from '../data/clues.js';
import { PEOPLE } from '../data/people.js';
import { SCHOOLS, CLASSES } from '../data/schools.js';
import { SKILLS } from '../data/skills.js';
import { CREATURES, MAJORS, TRAITS } from '../data/creatures.js';

// Why a choice is there: "clue.ledger" becomes "The toll ledger".
export function tagName(tag) {
  const [a, b] = tag.split('.');
  if (a === 'clue') return CLUES[b].name;
  if (a === 'school') return SCHOOLS[b].name;
  if (a === 'class') return CLASSES[b].name;
  if (a === 'knows') return SKILLS[b].name;
  return PEOPLE[b]?.short || tag;
}
export const creature = (id) => MAJORS[id] || CREATURES[id];
export function fullName(id, trait) {
  return trait ? `${creature(id).name}, ${TRAITS[trait].name}` : creature(id).name;
}
export const list = (a) => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a.at(-1)}`);
