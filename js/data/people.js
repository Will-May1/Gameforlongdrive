export const PEOPLE = {
  crane: {
    name: 'Ysolde Crane', short: 'Crane', role: 'Surgeon', hp: 26, dmg: 2,
    ability: { name: 'Suture', wait: 3, about: 'You recover 8 Health, or 12 if you are Bleeding, which stops.' },
  },
  bram: {
    name: 'Bram Tolliver', short: 'Bram', role: 'Soldier', hp: 40, dmg: 4,
    ability: { name: 'Hold the Line', wait: 3, about: 'He takes the next blow meant for you, at half damage.' },
  },
  agnes: {
    name: 'Agnes Penhallow', short: 'Mrs Penhallow', role: 'Widow', hp: 24, dmg: 2,
    ability: { name: 'Say His Name', wait: 3, about: 'Dread 2.' },
  },
  nettle: {
    name: 'Nettle', short: 'Nettle', role: 'Gravedigger', hp: 30, dmg: 3,
    ability: { name: 'Shallow Grave', wait: 3, about: 'Leaves it Prone. Rotting 4.' },
  },
  // Not there from the start: see "join" in game.js.
  tamsin: {
    name: 'Tamsin Vale', short: 'Miss Vale', role: 'Photographer', hp: 28, dmg: 2, joins: true,
    ability: { name: 'Hold Still', wait: 3, about: 'Burning 6. Exposed for 2 turns.' },
  },
};
// Can be spoken to, but never comes with you.
export const OTHERS = { gilpin: { name: 'Mr Gilpin', short: 'Mr Gilpin' } };
// They get tougher as you do.
export const companionHp = (id, level) => PEOPLE[id].hp + 6 * (level - 1);
export const IDS = Object.keys(PEOPLE);
export function trustWord(n) {
  if (n <= -2) return 'afraid of you';
  if (n < 0) return 'wary of you';
  if (n === 0) return 'unsure of you';
  if (n < 3) return 'starting to trust you';
  return 'with you, whatever comes';
}
