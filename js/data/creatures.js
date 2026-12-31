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
  // Further along the road.
  luggage: {
    name: 'The Luggage', about: 'Every trunk has somebody folded in it. They have learned to do it up from the inside.', hp: 40, prey: 0.35, wound: 'ribs',
    moves: { shut: { name: 'Do up the straps', block: 15, d: 4 }, unpack: { name: 'Unpack', d: 4, x: 3 }, swallow: { name: 'Find room for you', d: 14, next: 'shut' } },
  },
  bride: {
    name: 'The Bride', about: 'The train goes back a long way. There are other people in it.', hp: 37, prey: 0.35, wound: 'jaw',
    moves: { train: { name: 'Trip you with the train', d: 7, put: { exposed: 2 } }, veil: { name: 'Lower the veil', block: 9, heal: 7 }, kiss: { name: 'Kiss', d: 14 }, vows: { name: 'Say the words', d: 6, put: { shaken: 1 } } },
  },
  barber: {
    name: 'The Barber', about: 'He has an arm for each razor, and he does so hate it when people move.', hp: 34, prey: 0.2, wound: 'eye',
    moves: { shave: { name: 'Shave', d: 5, x: 2, put: { bleed: 3 } }, still: { name: 'Hold still, please', wait: 'choosing a razor', ward: 13, next: 'close' }, close: { name: 'A very close shave', d: 22, only: true }, strop: { name: 'Strop', d: 5, grow: 2 } },
  },
  rookery: {
    name: 'The Rookery', about: 'A black coat, buttoned up over about forty rooks. It is doing its best to walk.', hp: 32, prey: 0.4, wound: 'eye',
    moves: { peck: { name: 'Peck', d: 2, x: 5 }, rise: { name: 'All go up at once', d: 6, to: 'both', put: { shaken: 1 } }, roost: { name: 'Settle on you', d: 11 } },
  },
  ringer: {
    name: 'The Bell Ringer', about: 'He is inside it. He is what it hits.', hp: 42, prey: 0.2, wound: 'jaw',
    moves: { toll: { name: 'Toll', d: 7, to: 'both' }, swing: { name: 'Swing right over', wait: 'swinging back', block: 8, next: 'down' }, down: { name: 'Come down', d: 20, only: true }, hum: { name: 'Hum', d: 4, grow: 2, put: { shaken: 1 } } },
  },
  eelwife: {
    name: 'The Eel Wife', about: 'The basket is on her arm. The eels are in the basket. They go up her sleeve, and they are also her.', hp: 38, prey: 0.3, wound: 'cold',
    moves: { strike: { name: 'Let them out', d: 3, x: 4 }, coil: { name: 'Coil', d: 8, put: { exposed: 1 } }, gut: { name: 'Gut you', d: 9, put: { bleed: 4 } }, dip: { name: 'Back in the basket', block: 10, heal: 4 } },
  },
  // Low Carrow and after.
  pew: {
    name: 'The Pew', about: 'Six people who have knelt for so long that they share their knees.', hp: 39, prey: 0.3, wound: 'ribs',
    moves: { rise: { name: 'All stand', d: 4, x: 4 }, kneel: { name: 'All kneel', block: 14, heal: 6 }, amen: { name: 'Amen', d: 8, to: 'both', put: { shaken: 1 } }, shuffle: { name: 'Budge up', d: 12 } },
  },
  tribute: {
    name: 'The Floral Tribute', about: 'It says BELOVED. It keeps trying to rearrange itself into something else.', hp: 34, prey: 0.35, wound: 'palm',
    moves: { creep: { name: 'Put out a runner', d: 5, put: { bleed: 4 } }, smother: { name: 'With deepest sympathy', d: 13 }, petals: { name: 'Drop its petals', d: 3, x: 4, put: { exposed: 1 } }, water: { name: 'Drink', heal: 12, d: 4 } },
  },
  neighbour: {
    name: 'The Good Neighbour', about: "She has brought a dish. It's covered. She'd rather that you saw it on a full stomach.", hp: 36, prey: 0.4, wound: 'stitch',
    moves: { lift: { name: 'Bring it to the table', wait: 'getting a good grip on the lid', ward: 15, next: 'serve' }, serve: { name: 'Lift the lid', d: 20, only: true }, spoon: { name: 'Just a spoonful', d: 11 }, bearing: { name: "Ask how you're bearing up", d: 6, put: { shaken: 1, exposed: 1 } } },
  },
  verger: {
    name: 'The Verger', about: 'He has a great many keys. He keeps them in himself, where they will not get lost.', hp: 38, prey: 0.2, wound: 'eye',
    moves: { lock: { name: 'Lock up', block: 13, d: 5 }, find: { name: 'Look for the right key', d: 5, x: 2, put: { bleed: 3 } }, turn: { name: 'Turn it', d: 13 }, snuff: { name: 'Snuff the candles', d: 5, put: { exposed: 2 } } },
  },
  // Saltmere and after.
  catch: {
    name: 'The Catch', about: "It's a net, and it's full. Whatever is in there is hauling it along from the inside.", hp: 38, prey: 0.35, wound: 'palm',
    moves: { haul: { name: 'Haul in', d: 12, put: { exposed: 1 } }, thrash: { name: 'Thrash', d: 3, x: 5 }, tighten: { name: 'Pull tight', block: 12, d: 5 }, hooks: { name: 'Hooks', d: 6, put: { bleed: 4 } } },
  },
  figurehead: {
    name: 'The Figurehead', about: 'She came off the front of a ship. She has gone on ahead without it.', hp: 41, prey: 0.2, wound: 'ribs',
    moves: { lean: { name: 'Lean back', wait: 'leaning back as far as she goes', ward: 16, next: 'ram' }, ram: { name: 'Full ahead', d: 21, only: true }, crack: { name: 'Crack along the grain', d: 6, x: 2, put: { bleed: 2 } }, stare: { name: 'Look straight through you', d: 6, put: { shaken: 1, exposed: 1 } } },
  },
  oysterman: {
    name: 'The Oysterman', about: 'He has a short knife. He opens up his own arm to show you how fresh it is.', hp: 36, prey: 0.35, wound: 'palm',
    moves: { shuck: { name: 'Find the hinge', d: 6, put: { exposed: 2 } }, twist: { name: 'Twist', d: 13, put: { bleed: 2 } }, swallow: { name: 'Swallow one', heal: 12, d: 5 }, open: { name: 'Open another', d: 5, x: 2, grow: 2 } },
  },
  lifeboat: {
    name: 'The Lifeboat', about: 'Eight men, still rowing. Nobody has told them that they reached the beach.', hp: 40, prey: 0.4, wound: 'cold',
    moves: { row: { name: 'All together', d: 3, x: 4 }, launch: { name: 'Come straight over you', d: 14 }, save: { name: 'Save you', d: 7, to: 'both', put: { shaken: 1 } }, bail: { name: 'Bail out', block: 9, heal: 8 } },
  },
  // Harrowgate and after.
  bed: {
    name: 'The Bed', about: 'It has been made with somebody still in it. It has been made a great many times.', hp: 42, prey: 0.35, wound: 'ribs',
    moves: { tuck: { name: 'Tuck you in', d: 7, block: 8, put: { exposed: 1 } }, corners: { name: 'Hospital corners', d: 13 }, castors: { name: 'Take a run at you', d: 6, x: 2 }, turn: { name: 'Turn the mattress', heal: 10, d: 5 } },
  },
  nurse: {
    name: 'The Night Nurse', about: 'She makes no noise. She has got no feet. She has a lamp where you would like there to be a face.', hp: 36, prey: 0.45, wound: 'eye',
    moves: { lamp: { name: 'Hold up the lamp', d: 6, put: { exposed: 2 } }, pulse: { name: 'Take your pulse, and keep it', d: 12, put: { bleed: 2 } }, hush: { name: 'Hush', d: 6, put: { shaken: 1 }, block: 6 }, needle: { name: 'Just a scratch', d: 4, x: 3 } },
  },
  dressing: {
    name: 'The Dressing', about: 'Forty yards of bandage. It has kept the shape of the last person, and it would like another.', hp: 37, prey: 0.35, wound: 'stitch',
    moves: { wind: { name: 'Go round you', d: 4, x: 4 }, tight: { name: 'Pull tight', d: 13, put: { exposed: 1 } }, soak: { name: 'Soak it up', heal: 13, d: 4 }, change: { name: 'Come off all at once', d: 7, put: { bleed: 4 } } },
  },
  apothecary: {
    name: 'The Apothecary', about: "He's a cabinet. There are forty small drawers in him. He's looking for the right one.", hp: 40, prey: 0.25, wound: 'jaw',
    moves: { drawers: { name: 'Try all the drawers', d: 3, x: 5 }, dose: { name: 'Measure a dose', wait: 'counting drops into a glass', ward: 16, next: 'drink' }, drink: { name: 'Drink up', d: 21, only: true }, powder: { name: 'Blow powder', d: 6, put: { shaken: 1, exposed: 1 } } },
  },
  // Under everything.
  longcase: {
    name: 'The Long Case', about: 'It has a face, and hands, and a door in the front. It has stopped. It would like you to.', hp: 46, prey: 0.25, wound: 'ribs',
    moves: { hands: { name: 'Both hands', d: 7, x: 2 }, wind: { name: 'Wind itself up', wait: 'getting ready to strike', ward: 18, next: 'strike' }, strike: { name: 'Strike twelve', d: 24, only: true }, door: { name: 'Open the door', d: 6, block: 9, put: { exposed: 1 } }, swing: { name: 'Swing the weight', d: 14 } },
  },
  lamplighter: {
    name: 'The Lamplighter', about: "He goes round putting them out. He's got a pole for it, and it reaches a very long way.", hp: 40, prey: 0.45, wound: 'eye',
    moves: { hook: { name: 'Hook your lamp', d: 8, put: { shaken: 1 } }, pole: { name: 'The other end of the pole', d: 15 }, snuff: { name: 'Pinch it out', d: 7, block: 7, put: { exposed: 1 } }, round: { name: 'Do the whole street', d: 4, x: 4 } },
  },
  cradle: {
    name: 'The Cradle', about: "It rocks by itself. Don't look in. It isn't a baby. It is only what a baby is like.", hp: 41, prey: 0.35, wound: 'jaw',
    moves: { rock: { name: 'Rock', d: 6, x: 2, heal: 5 }, cry: { name: 'Cry', d: 8, put: { shaken: 1, exposed: 1 } }, bite: { name: 'Teethe', d: 13, put: { bleed: 3 } }, hush: { name: 'Hush', heal: 13, block: 6, d: 4 } },
  },
  rest: {
    name: 'The Rest of Them', about: 'It is everything that was left over from everybody. It has been put in one coat.', hp: 45, prey: 0.35, wound: 'stitch',
    moves: { grab: { name: 'Take hold', d: 4, x: 4 }, pile: { name: 'Pile on', d: 15, put: { exposed: 1 } }, borrow: { name: 'Borrow a bit of you', d: 8, heal: 8 }, sort: { name: 'Sort itself out', block: 14, d: 7 } },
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
  weigh: {
    name: 'The Weighman', about: 'He is fair. Half of any block you have left after his move goes on the scales, and comes down on you with his next blow.', hp: 190, prey: 0.25, wound: 'ribs', level: 9, weighs: 0.5,
    moves: { thumb: { name: 'Put his thumb on you', d: 21 }, beam: { name: 'Swing the beam', d: 13, to: 'both' }, chain: { name: 'Chains', d: 7, x: 3, put: { bleed: 3 } }, reckon: { name: 'Reckon you up', block: 24, d: 9, put: { exposed: 1 } } },
  },
  other: {
    name: 'The Other Coach', about: 'They take turns, and always in the same order: the surgeon, the big man, the old lady, the girl, and then everyone.', hp: 280, prey: 0.35, wound: 'stitch', level: 11, order: ['surgeon', 'soldier', 'widow', 'girl', 'all'],
    moves: { surgeon: { name: 'The surgeon sees to them', heal: 26, d: 11 }, soldier: { name: 'The big man holds the line', block: 30, d: 13 }, widow: { name: 'The old lady says your name', d: 10, put: { shaken: 1, exposed: 2 } }, girl: { name: 'The girl digs', d: 8, x: 2, put: { bleed: 4 } }, all: { name: 'Everybody gets out', d: 10, x: 4 } },
  },
  bearers: {
    name: 'The Bearers', about: "They won't put it down. Their block stays from turn to turn. Break all of it and they drop the box, and lose their next move.", hp: 385, prey: 0.35, wound: 'cold', level: 13, carry: 36,
    moves: { lift: { name: 'Take the weight', block: 26, d: 8 }, step: { name: 'Keep in step', d: 6, x: 6 }, lid: { name: 'Bring down the lid', d: 35 }, measure: { name: 'Measure you', block: 14, d: 17, put: { exposed: 1 } } },
  },
  tea: {
    name: 'The Funeral Tea', about: "It puts another plate in front of you each time it moves. For every two plates you have 1 less Stamina. Strike sends one back.", hp: 375, prey: 0.35, wound: 'jaw', level: 14, courses: true,
    moves: { ham: { name: 'Carve the ham', d: 12, x: 2, put: { bleed: 3 } }, urn: { name: 'Tip the urn', d: 22, to: 'both' }, cake: { name: 'Cut itself a slice', d: 18, heal: 16 }, sorry: { name: 'Say how sorry they are', d: 7, x: 4, put: { exposed: 1 } } },
  },
  congregation: {
    name: 'The Congregation', about: 'There are so many of them that no one hit of yours does more than 45 damage.', hp: 430, prey: 0.35, wound: 'ribs', level: 16, crowd: 45,
    moves: { hymn: { name: 'Sing the first verse', d: 21, to: 'both' }, kneel: { name: 'Let us kneel', block: 34, d: 11 }, plate: { name: 'Pass the plate', d: 9, x: 4 }, forth: { name: 'Come forward', d: 34, put: { exposed: 1 } } },
  },
  edwin: {
    name: 'Edwin Penhallow', about: 'He corrects you. Anything you did last turn costs 1 more Stamina.', hp: 440, prey: 0.35, wound: 'cold', level: 18, corrects: true,
    moves: { find: { name: "I think you'll find", d: 24 }, sigh: { name: 'Sigh', d: 12, to: 'both', put: { exposed: 1 } }, knock: { name: 'Knock', d: 10, x: 3 }, bowl: { name: 'Finish the bowl', heal: 24, d: 17 }, hands: { name: 'Take you by all his hands', d: 33 } },
  },
  crab: {
    name: 'The Crab', about: 'It moves with the tide, two turns at a time. When the tide is in, your hits do half. When it is out, they do half as much again.', hp: 470, prey: 0.3, wound: 'palm', level: 20, tide: true,
    moves: { shut: { name: 'Hold on tighter', block: 30, d: 14 }, legs: { name: 'Nine other legs', d: 5, x: 7 }, sidle: { name: 'Go over you sideways', d: 23, to: 'both' }, nip: { name: 'Find something else to hold', d: 32, put: { bleed: 4 } } },
  },
  tolliver: {
    name: 'Mrs Tolliver', about: "She won't let go. Each blow that takes Health from you makes all the ones after it do 2 more. Block all of one and she has to get hold of you again.", hp: 490, prey: 0.25, wound: 'ribs', level: 21, clings: 2,
    moves: { hug: { name: 'Hold you', d: 25 }, feed: { name: 'Fill your plate', heal: 22, d: 15 }, wipe: { name: 'Wipe your face', d: 11, x: 2, put: { exposed: 1 } }, bar: { name: 'Put up another bar', block: 32, d: 12 }, late: { name: 'Late for everything', d: 17, to: 'both', put: { shaken: 1 } } },
  },
  ellis: {
    name: 'You', about: 'They have all your tricks. They use your own skills, in your order. What you carry decides what they do.', hp: 520, prey: 0.2, wound: 'stitch', level: 22, yours: true,
    moves: { butcher: { name: 'Butcher', d: 11, x: 3, put: { bleed: 3 } }, lantern: { name: 'Lantern', d: 27, put: { exposed: 1 } }, grave: { name: 'Grave', d: 23, block: 24, put: { shaken: 1 } }, marrow: { name: 'Marrow', d: 24, heal: 22 } },
  },
  porter: {
    name: 'The Porter', about: 'He picks up another bag each time he moves, and each one makes his blows do 3 more. Hit him for 40 or more at once and he drops the lot.', hp: 590, prey: 0.3, wound: 'ribs', level: 24, burden: 3, drops: 40,
    moves: { swing: { name: 'Swing a trunk', d: 29 }, stack: { name: 'Stack them up', block: 36, d: 15 }, mind: { name: 'Mind your backs', d: 20, to: 'both', put: { exposed: 1 } }, strap: { name: 'Do up the straps', d: 11, x: 2, put: { bleed: 4 } } },
  },
  ninety: {
    name: 'The Ninety', about: 'It gives you its fever. That goes up by 3 each time it moves, and you lose that much at the end of your turn. Brace brings it down by 8.', hp: 670, prey: 0.35, wound: 'cold', level: 25, fever: 3, cools: 8,
    moves: { hold: { name: 'Hold on to you', d: 6, x: 6 }, turn: { name: 'All turn over', block: 34, d: 19 }, sweat: { name: 'Sweat', d: 25, to: 'both' }, water: { name: 'Ask for water', heal: 26, d: 20, put: { shaken: 1 } } },
  },
  consultant: {
    name: 'The Consultant', about: 'Each turn, he tells you which one of your skills to leave alone. Use it, and it costs you 14 Health.', hp: 660, prey: 0.2, wound: 'stitch', level: 26, tells: 14,
    moves: { incise: { name: 'A small incision', d: 26, put: { bleed: 5 } }, hands: { name: 'All of his hands', d: 7, x: 5 }, swab: { name: 'Swab, please', block: 30, d: 17 }, opinion: { name: 'Give his opinion', d: 21, put: { exposed: 1, shaken: 1 } }, deep: { name: 'Go in a bit deeper', d: 36 } },
  },
  holders: {
    name: 'The Holders-On', about: "When they ought to be done for, they say, \"Not yet.\" They get up again twice, with 110 Health. You get 24 back each time.", hp: 540, prey: 0.3, wound: 'cold', level: 27, notyet: { times: 2, hp: 110, heal: 24 },
    moves: { hug: { name: 'Hold you tight', d: 8, x: 5 }, stay: { name: 'Ask you to stay', d: 25, put: { shaken: 1 } }, rock: { name: 'Rock', heal: 22, d: 23 }, crowd: { name: 'All get in', d: 32, to: 'both' }, arms: { name: 'Shut all the arms', block: 34, d: 23, put: { exposed: 1 } } },
  },
  hob: {
    name: 'Hob', about: "He won't stop. It gets faster every turn, and everything that both of you do does 8% more damage for each mile.", hp: 820, prey: 0.3, wound: 'ribs', level: 28, miles: 0.08,
    moves: { bolt: { name: 'Give them their heads', d: 28 }, wheel: { name: 'Put a wheel over you', d: 12, x: 2, put: { bleed: 5 } }, reins: { name: 'Wrap you in the reins', d: 20, block: 28, put: { shaken: 1 } }, corner: { name: 'Take the corner', d: 23, to: 'both', put: { exposed: 1 } } },
  },
  animal: {
    name: 'The Long Animal', about: 'It swallows what you know how to do, one thing at a time. Do 60 damage to it in one turn, and it coughs them all up again.', hp: 1120, prey: 0.25, wound: 'cold', level: 30, coughs: 60,
    moves: { swallow: { name: 'Swallow', d: 22, swallow: true }, breathe: { name: 'Breathe in', d: 29, heal: 26 }, hill: { name: 'Bring down a hill', d: 46 }, faces: { name: 'Try your face', d: 26, put: { shaken: 1, exposed: 1 } }, ribs: { name: 'Shut its ribs', d: 9, x: 5 }, dusk: { name: 'Make it evening', block: 38, d: 27, to: 'both' } },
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
  hollow: { name: 'hollow', about: 'Nothing in there to lose. Bleeding lands at half strength.', bleedHalf: true, from: 7 },
  kept: { name: 'looked after', about: 'Somebody mends it. It recovers 8 Health each time it moves.', regen: 8, hpPct: -15, from: 7 },
  mourning: { name: 'in full mourning', about: 'It has nothing left to be frightened of. Dread takes 2 more to fill.', dreadUp: 2, hpPct: -5, from: 13 },
  salted: { name: 'salted', about: 'It was put up to last. Rotting lands at half strength.', rotHalf: true, hpPct: -5, from: 17 },
  feverish: { name: 'feverish', about: 'It gets worse. Its damage goes up by 1 each time it moves.', heats: 1, hpPct: -8, from: 21 },
  thick: { name: 'very old', about: 'Its hide has gone hard. Every hit on it does 3 less.', thick: 3, hpPct: -8, from: 25 },
};
// Pairs that would be unfair or make no sense.
export const BANNED = [['chimney', 'frantic'], ['chimney', 'buried'], ['postman', 'frantic'], ['milkmaid', 'frantic'], ['doorman', 'buried'], ['doorman', 'legs'], ['vicar', 'second'], ['vicar', 'hungry'], ['choir', 'legs'], ['choir', 'buried'], ['ditch', 'frantic'], ['flock', 'legs'],
  ['luggage', 'legs'], ['luggage', 'buried'], ['barber', 'frantic'], ['ringer', 'frantic'], ['ringer', 'legs'], ['bride', 'kept'], ['eelwife', 'legs'], ['eelwife', 'kept'], ['vicar', 'kept'], ['ditch', 'kept'], ['rookery', 'nails'], ['rookery', 'buried'], ['barber', 'hollow'],
  ['pew', 'legs'], ['tribute', 'nails'], ['tribute', 'kept'], ['neighbour', 'frantic'], ['pew', 'kept'],
  ['figurehead', 'frantic'], ['figurehead', 'legs'], ['lifeboat', 'legs'], ['lifeboat', 'wet'], ['oysterman', 'kept'], ['catch', 'buried'],
  ['apothecary', 'frantic'], ['apothecary', 'legs'], ['nurse', 'legs'], ['bed', 'kept'], ['dressing', 'kept'], ['dressing', 'nails'], ['apothecary', 'feverish'],
  ['longcase', 'frantic'], ['longcase', 'legs'], ['longcase', 'feverish'], ['cradle', 'kept'], ['cradle', 'legs'], ['rest', 'nails']];
export const PLACES = {
  road: { name: 'The road', about: '', mods: {} },
  yard: { name: 'The toll yard', about: 'Iron everywhere. Brace blocks 2 more.', mods: { brace: 2 } },
  lane: { name: 'The hedge lane', about: "Too narrow for it to pick its target. It can't single out whoever is with you.", narrow: true, mods: {} },
  orchard: { name: 'The orchard', about: 'Soft ground. Rotting you inflict is 1 higher.', mods: { rot: 1 } },
  inn: { name: 'The inn yard', about: 'Lamp oil on the cobbles. Burning you inflict is 1 higher.', mods: { burn: 1 } },
  weigh: { name: 'The weighhouse', about: 'Hooks and chain. Bleeding you inflict is 1 higher.', mods: { bleed: 1 } },
  wreck: { name: 'The wreck', about: 'Broken glass in the lamplight. Exposed lasts a turn longer.', mods: { exposed: 1 } },
  shop: { name: "The undertaker's yard", about: 'Boards and trestles. Hits on something Prone do 5 more damage.', mods: { proneHit: 5 } },
  carrow: { name: 'Low Carrow', about: 'Everyone has their curtains drawn. Nothing to change the odds.', mods: {} },
  church: { name: 'The church', about: 'Cold stone, and an echo. Dread you inflict is 1 higher.', mods: { dread: 1 } },
  graves: { name: 'The churchyard', about: 'Turned earth. Rotting you inflict is 3 higher.', mods: { rot: 3 } },
  strand: { name: 'The strand', about: 'Firm wet sand. Strike does 4 more damage.', mods: { strike: 4 } },
  saltmere: { name: 'Saltmere', about: 'There is salt in everything. Bleeding you inflict is 2 higher.', mods: { bleed: 2 } },
  pier: { name: 'The pier', about: 'Coloured lamps, and a good deal of paraffin. Burning you inflict is 3 higher.', mods: { burn: 3 } },
  lodge: { name: 'The gate lodge', about: 'Walls of luggage on every side. Brace blocks 5 more.', mods: { brace: 5 } },
  ward: { name: 'The ward', about: 'Clean sheets. You recover a quarter more Health.', mods: { healPct: 25 } },
  theatre: { name: 'The operating theatre', about: 'There is a tray of instruments, and most of them fit you. Marrow skills do 4 more damage.', mods: { marrow: 4 } },
  under: { name: 'Underneath', about: 'You can see where everything is fixed on. Exposed lasts a turn longer.', mods: { exposed: 1 } },
  deep: { name: 'A long way down', about: 'Nothing gets put down lightly here. Rotting you inflict is 2 higher, and hits on something Prone do 4 more damage.', mods: { rot: 2, proneHit: 4 } },
  front: { name: 'The front', about: 'There is nothing down here but the two of you. Nothing to change the odds.', mods: {} },
};
