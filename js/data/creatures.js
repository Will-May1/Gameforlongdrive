// Moves: d damage, x number of hits, to 'you' | 'with' | 'both', put conditions on you,
// block, heal, grow (all its damage goes up), next (what it must do afterwards),
// ward (deal this much before it moves to cancel it).
// prey: how often a blow goes for whoever is with you.
export const CREATURES = {
  flock: {
    name: 'The Flock', about: 'Eight sheep, or one, depending where you count.', hp: 34, prey: 0.3, wound: 'cold',
    moves: { graze: { name: 'Graze', d: 3, x: 3 }, huddle: { name: 'Huddle', block: 9, d: 3 }, bleat: { name: 'Bleat in your voice', put: { shaken: 1 }, d: 5 } },
  },
  milkmaid: {
    name: 'The Milkmaid', about: 'The yoke grew in long ago. The pails are part of her.', hp: 39, prey: 0.25, wound: 'ribs',
    moves: { yoke: { name: 'Lift the yoke', wait: 'gathering herself', block: 6, next: 'drop' }, drop: { name: 'Drop it', d: 19, only: true }, pail: { name: 'Swing a pail', d: 8 } },
  },
  doorman: {
    name: 'The Doorman', about: 'A front door, and the man who was behind it.', hp: 38, prey: 0.15, wound: 'palm',
    moves: { shut: { name: 'Shut', block: 13, next: 'slam' }, slam: { name: 'Slam', d: 13 }, letter: { name: 'Bite through the letterbox', d: 5, put: { bleed: 3 } } },
  },
  washer: {
    name: 'The Washerwoman', about: 'What she is wringing out still has its buttons.', hp: 36, prey: 0.3, wound: 'cold',
    moves: { wring: { name: 'Wring you out', d: 5, put: { exposed: 2 } }, beat: { name: 'Beat you clean', d: 5, x: 2 }, soak: { name: 'Hold you under', d: 11 } },
  },
  choir: {
    name: 'The Choir', about: 'They hang from the same rope, and it goes down all their throats.', hp: 32, prey: 0.35, wound: 'jaw',
    moves: { hymn: { name: 'Sing', d: 5, to: 'both', put: { shaken: 1 } }, verse: { name: 'Second verse', d: 8, to: 'both' }, rope: { name: 'Lower the rope', d: 10 } },
  },
  hound: {
    name: 'The Hound of Hands', about: 'It runs on them. It wags one.', hp: 30, prey: 0.4, wound: 'palm',
    moves: { grab: { name: 'Snatch', d: 4, x: 2, put: { bleed: 2 } }, drag: { name: 'Drag you down', d: 10 }, fetch: { name: 'Hold on', d: 5, put: { exposed: 1 } } },
  },
  vicar: {
    name: 'The Stuffed Vicar', about: 'Somebody has filled him with straw and sewn him shut, and he is grateful.', hp: 40, prey: 0.2, wound: 'stitch',
    moves: { bless: { name: 'Say grace', heal: 9, block: 5 }, needle: { name: 'Stitch', d: 7, put: { bleed: 2 } }, sermon: { name: 'Lay on hands', d: 12 } },
  },
  chimney: {
    name: 'The Chimney', about: 'A house, breathing in. It gets hotter the longer you let it.', hp: 36, prey: 0.2, wound: 'jaw',
    moves: { stoke: { name: 'Stoke', d: 4, grow: 3 }, cough: { name: 'Cough soot', d: 7, to: 'both' }, brick: { name: 'Throw a brick', d: 8 } },
  },
  ditch: {
    name: 'The Ditch Mother', about: 'She only wants to hold somebody. She has so many arms for it.', hp: 40, prey: 0.75, wound: 'stitch',
    moves: { hold: { name: 'Hold', d: 11 }, rock: { name: 'Rock to sleep', d: 6, put: { shaken: 1 } }, coo: { name: 'Coo', heal: 5, d: 4 } },
  },
  postman: {
    name: 'The Postman', about: 'The bag is full of skin, folded and addressed.', hp: 34, prey: 0.25, wound: 'eye',
    moves: { find: { name: 'Look for your name', wait: 'reading the addresses', ward: 14, next: 'deliver' }, deliver: { name: 'Deliver it', d: 21, only: true }, paper: { name: 'Paper cuts', d: 3, x: 3 } },
  },
};
export const MAJORS = {
  toll: {
    name: 'The Tollkeeper', about: 'From your third action each turn, he charges 3 Health for every one.', hp: 56, prey: 0.2, wound: 'eye', level: 3, toll: 3,
    moves: { bar: { name: 'Lower the bar', block: 14, next: 'swing' }, swing: { name: 'Raise it, fast', d: 17 }, levy: { name: 'Count your change', d: 7, put: { shaken: 1 } }, stamp: { name: 'Stamp you', d: 6, x: 2, put: { exposed: 1 } } },
  },
  company: {
    name: 'The Company', about: 'It hits once for every man still standing. The last one hits hardest.', hp: 114, prey: 0.3, wound: 'ribs', level: 5, men: 3,
    moves: { volley: { name: 'Volley', d: 6, x: 'men' }, bayonet: { name: 'Bayonets', d: 5, x: 'men', put: { bleed: 2 } }, form: { name: 'Form up', block: 12, d: 4 }, march: { name: 'March over you', d: 7, x: 'men', to: 'you' } },
  },
  host: {
    name: 'The Host', about: 'When it opens the curtains, hurt it enough and it will let them fall.', hp: 205, prey: 0.4, wound: 'stitch', level: 7,
    moves: { curtain: { name: 'Open the curtains', wait: 'reaching for the curtains', ward: 26, next: 'daylight' }, daylight: { name: 'Daylight', d: 31, to: 'both', only: true }, pour: { name: 'Fill your glass', d: 12, put: { shaken: 1 } }, seat: { name: 'Sit you down', d: 19 }, turn: { name: 'Turn down the bed', d: 9, x: 2, put: { bleed: 3 } }, serve: { name: 'Serve another guest', heal: 8, d: 11 } },
  },
};
export const TRAITS = {
  second: { name: 'splits when cut', about: 'The first time it dies, the other half gets up with a third of its Health, and without any Rotting, Bleeding or Burning.', second: 0.33, hpPct: -28 },
  face: { name: "wears someone's face", about: 'You start with 1 less Stamina for two turns.', face: true },
  buried: { name: 'half buried', about: 'Starts with 14 block.', startBlock: 14 },
  hungry: { name: 'hungry', about: 'Recovers half the Health it takes from you.', leech: 0.5, hpPct: -10 },
  legs: { name: 'too many legs', about: "Can't be knocked Prone.", noProne: true },
  wet: { name: 'wet through', about: 'Burning lands at half strength.', burnHalf: true },
  frantic: { name: 'frantic', about: 'Hits a quarter harder, with less Health.', dmgPct: 25, hpPct: -32 },
  nails: { name: 'full of nails', about: 'Each skill or Strike that hits it costs you 1 Health.', thorn: 1 },
};
// Pairs that would be unfair or make no sense.
export const BANNED = [['chimney', 'frantic'], ['chimney', 'buried'], ['postman', 'frantic'], ['milkmaid', 'frantic'], ['doorman', 'buried'], ['doorman', 'legs'], ['vicar', 'second'], ['vicar', 'hungry'], ['choir', 'legs'], ['choir', 'buried'], ['ditch', 'frantic'], ['flock', 'legs']];
export const PLACES = {
  road: { name: 'The road', about: '', mods: {} },
  yard: { name: 'The toll yard', about: 'Iron everywhere. Brace blocks 2 more.', mods: { brace: 2 } },
  lane: { name: 'The hedge lane', about: "Too narrow for it to pick its target. It can't single out whoever is with you.", narrow: true, mods: {} },
  orchard: { name: 'The orchard', about: 'Soft ground. Rotting you inflict is 1 higher.', mods: { rot: 1 } },
  inn: { name: 'The inn yard', about: 'Lamp oil on the cobbles. Burning you inflict is 1 higher.', mods: { burn: 1 } },
};
