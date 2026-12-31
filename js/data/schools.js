export const SCHOOLS = {
  butcher: { name: 'Butcher', about: 'Knock it down, open it up, finish it.' },
  lantern: { name: 'Lantern', about: 'Burn it, expose it, stop it moving.' },
  grave: { name: 'Grave', about: 'Let it rot, make it wait, profit when it dies.' },
  marrow: { name: 'Marrow', about: 'Spend your own body to break something else.' },
};

// Chosen at level 5, from the two schools used most.
export const CLASSES = {
  flenser: {
    name: 'Flenser', school: 'butcher',
    about: 'Your first hit each turn on something Prone or Bleeding does 8 more damage.',
    mods: { flense: 8 },
  },
  lampwright: {
    name: 'Lampwright', school: 'lantern',
    about: 'Burning you inflict is 2 higher, and Exposed lasts a turn longer.',
    mods: { burn: 2, exposed: 1 },
  },
  sexton: {
    name: 'Sexton', school: 'grave',
    about: 'Rotting you inflict is 2 higher, and you recover 8 Health when something dies.',
    mods: { rot: 2, afterWin: 8 },
  },
  bonesetter: {
    name: 'Bonesetter', school: 'marrow',
    about: 'Health you spend on your own skills comes back as twice as much block.',
    mods: { spendBlock: 2 },
  },
};

// The second half of the word, chosen at level 10.
export const VOWS = {
  thorough: { name: 'the Thorough', cls: 'flenser', about: 'Your first hit each turn on something Prone or Bleeding does 8 more damage again.', mods: { flense: 8 } },
  untidy: { name: 'the Untidy', cls: 'flenser', about: 'Bleeding you inflict is 2 higher.', mods: { bleed: 2 } },
  constant: { name: 'the Constant', cls: 'lampwright', about: 'Burning you inflict is 3 higher.', mods: { burn: 3 } },
  unkind: { name: 'the Unkind', cls: 'lampwright', about: 'Everything you fight starts Exposed for 2 turns.', mods: { startExposed: 1 } },
  patient: { name: 'the Patient', cls: 'sexton', about: 'Rotting you inflict is 3 higher.', mods: { rot: 3 } },
  invited: { name: 'the Invited', cls: 'sexton', about: 'Everything you fight starts with Dread 1, and you recover 8 more Health when something dies.', mods: { startDread: 1, afterWin: 8 } },
  sparing: { name: 'the Sparing', cls: 'bonesetter', about: 'Skills that cost you Health cost 2 less, and Marrow skills do 5 more damage.', mods: { spend: -2, marrow: 5 } },
  upright: { name: 'the Upright', cls: 'bonesetter', about: '15 more Health, and Brace blocks 4 more.', mods: { maxHp: 15, brace: 4 } },
};

// Chosen at level 15. They came with the hands.
export const HABITS = {
  sleeve: { name: 'Something Up Your Sleeve', about: 'The first thing you do in each fight costs no Stamina, and you have Edge 5 on your first two turns.', mods: { firstFree: 1, earlyEdge: 5 } },
  desk: { name: 'A Good Plain Hand', about: 'Strike does 6 more damage, and Brace blocks 6 more.', mods: { strike: 6, brace: 6 } },
  straight: { name: 'Sat Up Ever So Straight', about: '15 more Health, and a third of the block you have left stays for your next turn.', mods: { maxHp: 15, keepBlock: 33 } },
};
// Chosen at level 25.
export const NATURES = {
  somebody: { name: 'Somebody', about: 'Whoever is with you can use their ability a turn sooner, and you get 1 Stamina back when they do.', mods: { compWait: -1, compStamina: 1 } },
  something: { name: 'Something', about: 'The first blow to land on you each fight does nothing, and you recover 20 Health when something dies.', mods: { shrug: 1, afterWin: 20 } },
  number: { name: 'A Number', about: 'Everything you fight starts with Dread 2, and you have 1 more Stamina from the fifth turn on.', mods: { startDread: 2, lateStamina: 1 } },
};

export const CONDITIONS = {
  prone: { name: 'Prone', about: 'Its next blow does half damage. It gets up after it moves.' },
  bleed: { name: 'Bleeding', about: 'Loses this much Health each time it moves, then 1 less the next time.' },
  burn: { name: 'Burning', about: 'Loses this much Health when you end your turn, then half as much the next time.' },
  exposed: { name: 'Exposed', about: 'Takes half as much damage again from every hit. The number is how many turns are left.' },
  rot: { name: 'Rotting', about: 'Does nothing yet. If it is as high as its remaining Health once it has moved, it dies.' },
  dread: { name: 'Dread', about: 'When this fills up, it loses its next move. It takes 1 more to fill each time.' },
  sap: { name: 'Sapped', about: 'Each of its blows does this much less damage until it has moved.' },
  barb: { name: 'Barbed', about: 'Each blow that lands on you this turn hurts it this much.' },
  edge: { name: 'Edge', about: 'Each of your hits does this much more damage this turn.' },
  breath: { name: 'Breath', about: 'You have this much more Stamina next turn.' },
  shaken: { name: 'Shaken', about: 'You have 1 less Stamina next turn.' },
};
