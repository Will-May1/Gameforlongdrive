export const PEOPLE = {
  crane: {
    name: 'Ysolde Crane', short: 'Crane', role: 'Surgeon', hp: 26, dmg: 2,
    ability: { name: 'Suture', wait: 3, about: (n) => `You recover ${8 + n} Health, or ${12 + n} if you are Bleeding, which stops.`, better: ' Block 12.', flag: 'crane_done' },
  },
  bram: {
    name: 'Bram Tolliver', short: 'Bram', role: 'Soldier', hp: 40, dmg: 4,
    ability: { name: 'Hold the Line', wait: 3, about: (n, b) => `He takes the next blow meant for you, at ${b ? 'a quarter' : 'half'} damage.`, better: '', flag: 'bram_done' },
  },
  agnes: {
    name: 'Agnes Penhallow', short: 'Mrs Penhallow', role: 'Widow', hp: 24, dmg: 2,
    ability: { name: 'Say His Name', wait: 3, about: () => 'Dread 2.', better: ' Exposed for 2 turns.', flag: 'agnes_done' },
  },
  nettle: {
    name: 'Nettle', short: 'Nettle', role: 'Gravedigger', hp: 30, dmg: 3,
    ability: { name: 'Shallow Grave', wait: 3, about: (n, b) => `Leaves it Prone. Rotting ${(4 + n) * (b ? 2 : 1)}.`, better: '', flag: 'nettle_done' },
  },
  // Not there from the start: see "join" in game.js.
  tamsin: {
    name: 'Tamsin Vale', short: 'Miss Vale', role: 'Photographer', hp: 28, dmg: 2, joins: true,
    ability: { name: 'Hold Still', wait: 3, about: (n) => `Burning ${6 + Math.floor(n / 2)}. Exposed for 2 turns.`, better: ' Sapped 12.', flag: 'tamsin_done' },
  },
};
// Can be spoken to, but never comes with you. `they` is he unless it says so.
export const OTHERS = { gilpin: { name: 'Mr Gilpin', short: 'Mr Gilpin' }, edwin: { name: 'Edwin Penhallow', short: 'Edwin', art: 'c_edwin' },
  tolliver: { name: 'Mrs Tolliver', short: 'Mrs Tolliver', art: 'c_tolliver', they: 'she' }, ellis: { name: 'The other you', short: 'the other you', art: 'c_ellis', they: 'they' },
  porter: { name: 'The Porter', short: 'the Porter', art: 'c_porter' }, ninety: { name: 'The Ninety', short: 'the ninety', art: 'c_ninety', they: 'they' },
  holders: { name: 'The Holders-On', short: 'the Holders-On', art: 'c_holders', they: 'they' }, hob: { name: 'Hob', short: 'Hob', art: 'c_hob' } };
// Past level 14 what they can do gets stronger with you. Each can also get better once, for good, in the story.
export const strength = (state) => Math.max(0, state.level - 14);
export function abilityOf(state, id) {
  const a = PEOPLE[id].ability;
  const better = !!state.flags && !!state.flags[a.flag];
  return { name: a.name, wait: a.wait, better, about: a.about(strength(state), better) + (better ? a.better : '') };
}
// What became of somebody, for the journal and the last page.
export const FATES = { stayed: 'stayed behind', host: 'was kept by the inn', let: 'went into the painting', given: 'was given to the toll', bearers: 'was carried off', company: 'went back to the Company', home: 'stayed at home', dug: 'went under', ward: 'stayed on the ward', holders: "wouldn't let go" };
export const fate = (p) => FATES[p.how] || 'is dead';
// They get tougher as you do, and more so the longer they've lasted.
export const companionHp = (id, level) => PEOPLE[id].hp + 6 * (level - 1) + 6 * Math.max(0, level - 8);
export const IDS = Object.keys(PEOPLE);
export function trustWord(n) {
  if (n <= -2) return 'afraid of you';
  if (n < 0) return 'wary of you';
  if (n === 0) return 'unsure of you';
  if (n < 3) return 'starting to trust you';
  return 'with you, whatever comes';
}
