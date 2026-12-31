// Every skill is a list of effects. js/rules/skills.js turns the list into text, numbers, levels and merges.
//
// Effects that happen when you use it:
//   hit(n, {x: times, if: [conditions], by: multiplier, feed: share recovered})
//   per(condition, by, n, {clear})     by times the condition, plus n
//   missing(n)                         half the Health you're missing, plus n
//   block(n) both(n) heal(n, whenLow) lose(n) edge(n) barb(n) put(condition, n) double(condition)
//   stamina(n) breath(n) back(n, [conditions]) stun() held()
// Effects that happen at some other time:
//   stance([...]) start([...]) hurt([...]) answer([...]) each(turns, [...]) later(turns, [...]) ifdead([...])
const hit = (n, o) => ({ k: 'hit', n, ...o });
const per = (c, by, n, o) => ({ k: 'per', c, by, n, ...o });
const missing = (n) => ({ k: 'missing', n });
const block = (n) => ({ k: 'block', n });
const both = (n, o) => ({ k: 'both', n, ...o });
const heal = (n, low) => ({ k: 'heal', n, ...(low && { low }) });
const lose = (n) => ({ k: 'lose', n });
const edge = (n) => ({ k: 'edge', n });
const barb = (n) => ({ k: 'barb', n });
const put = (c, n) => ({ k: 'put', c, n });
const double = (c) => ({ k: 'double', c });
const stamina = (n) => ({ k: 'stamina', n });
const breath = (n) => ({ k: 'breath', n });
const back = (n, cond) => ({ k: 'back', n, if: cond });
const stun = () => ({ k: 'stun' });
const held = () => ({ k: 'held' });
const stance = (fx) => ({ k: 'stance', fx });
const start = (fx) => ({ k: 'start', fx });
const hurt = (fx) => ({ k: 'hurt', fx });
const answer = (fx) => ({ k: 'answer', fx });
const each = (left, fx) => ({ k: 'each', left, fx });
const later = (left, fx) => ({ k: 'later', left, fx });
const ifdead = (fx) => ({ k: 'ifdead', fx });

// The changes a skill can take. Each is a name and what it does:
//   add: more effects   more: [what, how much]   cost, wait, left: change by   twice, first: true   free: no Health cost
export const BASICS = {
  strike: {
    name: 'Strike', type: 'Attack', cost: 1, fx: [hit(5, { strike: true })],
    ups: [['Barbed Knuckles', { add: [put('bleed', 1)] }], ['Whole Weight', { more: ['hit', 1.35] }]],
  },
  brace: {
    name: 'Brace', type: 'Guard', cost: 1, fx: [{ ...block(8), brace: true }],
    ups: [['Elbows Out', { add: [barb(2)] }], ['Planted Feet', { more: ['block', 1.3] }]],
  },
};

export const SKILLS = {
  // Butcher: knock it down, open it up, finish it.
  trip: {
    name: 'Trip', adj: 'Stumbling', noun: 'Fall', school: 'butcher', type: 'Attack', cost: 1, fx: [hit(4), put('prone', 1)],
    ups: [['Break the Knee', { add: [put('sap', 3)] }], ['Boot After', { more: ['hit', 1.8] }]],
  },
  execute: {
    name: 'Execute', adj: 'Final', noun: 'Verdict', school: 'butcher', type: 'Finisher', cost: 2, fx: [hit(10, { if: ['prone'], by: 3 })],
    ups: [['Clean Cut', { add: [ifdead([heal(8)])] }], ['Messy Cut', { add: [put('bleed', 4)] }]],
  },
  vein: {
    name: 'Open Vein', adj: 'Bleeding', noun: 'Wound', school: 'butcher', type: 'Affliction', cost: 1, fx: [hit(2), put('bleed', 4)],
    ups: [['Longer Cut', { more: ['bleed', 1.4] }], ['Red Hands', { add: [edge(2)] }]],
  },
  twist: {
    name: 'Twist', adj: 'Turning', noun: 'Knife', school: 'butcher', type: 'Finisher', cost: 1, fx: [per('bleed', 3, 2)],
    ups: [['And Leave It In', { add: [put('bleed', 2)] }], ['And Lean', { add: [put('sap', 3)] }]],
  },
  flurry: {
    name: 'Flurry', adj: 'Frantic', noun: 'Knives', school: 'butcher', type: 'Attack', cost: 2, fx: [hit(4, { x: 4 })],
    ups: [['Fifth Hand', { add: [hit(4)] }], ['Everywhere at Once', { add: [block(8)] }]],
  },
  carve: {
    name: 'Carve', adj: 'Carving', noun: 'Joint', school: 'butcher', type: 'Attack', cost: 1, fx: [back(1, ['prone', 'bleed']), hit(4)],
    ups: [['Second Helping', { twice: true }], ['Against the Grain', { more: ['hit', 1.5] }]],
  },
  cleaver: {
    name: "Butcher's Stance", adj: 'Squared', noun: 'Shoulders', school: 'butcher', type: 'Stance', cost: 1, fx: [stance([edge(3)])],
    ups: [['Apron On', { add: [stance([block(3)])] }], ['Sleeves Up', { more: ['edge', 1.5] }]],
  },
  hook: {
    name: 'Meathook', adj: 'Hooked', noun: 'Hook', school: 'butcher', type: 'Counter', cost: 1, fx: [block(6), answer([put('bleed', 5)])],
    ups: [['Hang It Up', { add: [answer([put('exposed', 2)])] }], ['Heavier Hook', { more: ['block', 1.7] }]],
  },

  // Lantern: burn it, expose it, stop it moving.
  ember: {
    name: 'Ember', adj: 'Burning', noun: 'Ember', school: 'lantern', type: 'Affliction', cost: 1, fx: [put('burn', 5)],
    ups: [['Hotter', { more: ['burn', 1.35] }], ['Hands Warm', { add: [heal(3)] }]],
  },
  flare: {
    name: 'Flare', adj: 'Flaring', noun: 'Flare', school: 'lantern', type: 'Finisher', cost: 1, fx: [per('burn', 3, 2, { clear: true })],
    ups: [['After-image', { add: [put('exposed', 2)] }], ['Ash in Its Eyes', { add: [put('sap', 4)] }]],
  },
  glare: {
    name: 'Glare', adj: 'Glaring', noun: 'Stare', school: 'lantern', type: 'Affliction', cost: 1, fx: [hit(3), put('exposed', 2)],
    ups: [['Unblinking', { more: ['hit', 2.5] }], ['Look Away', { add: [put('sap', 3)] }]],
  },
  snuff: {
    name: 'Snuff', adj: 'Lightless', noun: 'Dark', school: 'lantern', type: 'Affliction', cost: 2, wait: 4, fx: [stun(), hit(5)],
    ups: [['Pinch It Out', { wait: -1 }], ['In the Dark With It', { add: [heal(5)] }]],
  },
  oil: {
    name: 'Lamp Oil', adj: 'Oiled', noun: 'Oil', school: 'lantern', type: 'Finisher', cost: 1, fx: [put('burn', 1), double('burn')],
    ups: [['Splash', { add: [put('sap', 2)] }], ['Thick Oil', { more: ['burn', 3] }]],
  },
  halo: {
    name: 'Halo', adj: 'Hallowed', noun: 'Halo', school: 'lantern', type: 'Guard', cost: 1, fx: [both(7, { if: ['burn'], by: 1.7 })],
    ups: [['Too Bright to Hit', { add: [put('sap', 2)] }], ['Warm Light', { add: [heal(2)] }]],
  },
  moths: {
    name: 'Moths', adj: 'Swarming', noun: 'Moths', school: 'lantern', type: 'Lingering', cost: 1, wait: 3, fx: [each(3, [hit(5)])],
    ups: [['They Stay', { left: 1 }], ['Wings Alight', { add: [each(3, [put('burn', 2)])] }]],
  },
  wick: {
    name: 'Long Wick', adj: 'Smouldering', noun: 'Wick', school: 'lantern', type: 'Passive', cost: 0, fx: [start([put('burn', 2)])],
    ups: [['Trimmed', { more: ['burn', 1.5] }], ['Lit From Both Ends', { add: [start([edge(1)])] }]],
  },

  // Grave: let it rot, make it wait, profit when it dies.
  dirt: {
    name: 'Grave Dirt', adj: 'Rotting', noun: 'Soil', school: 'grave', type: 'Affliction', cost: 1, fx: [put('rot', 15)],
    ups: [['Deep Soil', { more: ['rot', 1.35] }], ['Wet Soil', { add: [put('bleed', 3)] }]],
  },
  bell: {
    name: 'Last Bell', adj: 'Tolling', noun: 'Bell', school: 'grave', type: 'Rite', cost: 1, wait: 2, fx: [later(2, [put('rot', 28)])],
    ups: [['Second Bell', { add: [later(2, [put('dread', 1)])] }], ['Rung Early', { left: -1 }]],
  },
  hands: {
    name: 'Cold Hands', adj: 'Cold', noun: 'Hands', school: 'grave', type: 'Affliction', cost: 1, fx: [put('dread', 1), put('sap', 7)],
    ups: [['Colder', { more: ['sap', 1.6] }], ['Under the Skin', { add: [put('rot', 6)] }]],
  },
  digin: {
    name: 'Dig In', adj: 'Buried', noun: 'Ditch', school: 'grave', type: 'Guard', cost: 1, fx: [block(6), put('rot', 7)],
    ups: [['Deeper', { more: ['block', 1.6] }], ['Pull It In', { add: [answer([put('rot', 7)])] }]],
  },
  epitaph: {
    name: 'Epitaph', adj: 'Written', noun: 'Epitaph', school: 'grave', type: 'Finisher', cost: 1, wait: 5, fx: [put('rot', 5), double('rot')],
    ups: [['Shorter Verse', { wait: -2 }], ['Spelled Wrong', { add: [put('exposed', 2)] }]],
  },
  borrowed: {
    name: 'Borrowed Time', adj: 'Borrowed', noun: 'Hour', school: 'grave', type: 'Guard', cost: 1, wait: 6, fx: [held(), heal(10)],
    ups: [['At Interest', { add: [breath(1)] }], ['Sooner', { wait: -2 }]],
  },
  mourner: {
    name: 'Paid Mourner', adj: 'Weeping', noun: 'Mourner', school: 'grave', type: 'Lingering', cost: 1, wait: 3, fx: [each(3, [put('rot', 5), put('sap', 2)])],
    ups: [['Paid Double', { more: ['rot', 1.5] }], ['Paid to Stay', { left: 1 }]],
  },
  vigil: {
    name: 'Vigil', adj: 'Watchful', noun: 'Vigil', school: 'grave', type: 'Stance', cost: 1, fx: [stance([block(3), put('rot', 3)])],
    ups: [['Long Vigil', { more: ['rot', 2] }], ['Beside the Bed', { more: ['block', 1.7] }]],
  },

  // Marrow: spend your own body to break something else.
  quicken: {
    name: 'Quicken', adj: 'Quickened', noun: 'Pulse', school: 'marrow', type: 'Surge', cost: 0, fx: [lose(5), stamina(2)],
    ups: [['Skip a Beat', { add: [edge(2)] }], ['Second Heart', { more: ['lose', 0.5] }]],
  },
  spur: {
    name: 'Bone Spur', adj: 'Jagged', noun: 'Bone', school: 'marrow', type: 'Attack', cost: 1, fx: [lose(4), hit(12, { marrow: true })],
    ups: [['Longer Bone', { more: ['hit', 1.3] }], ['Snap It Off', { add: [put('bleed', 3)] }]],
  },
  knit: {
    name: 'Knit', adj: 'Knitted', noun: 'Stitches', school: 'marrow', type: 'Mending', cost: 1, wait: 3, fx: [heal(9, 16)],
    ups: [['Tighter', { wait: -1 }], ['Extra Skin', { add: [block(5)] }]],
  },
  thick: {
    name: 'Thick Skin', adj: 'Thickened', noun: 'Hide', school: 'marrow', type: 'Guard', cost: 1, fx: [lose(2), block(19)],
    ups: [['Bristles', { add: [barb(3)] }], ['Thicker', { more: ['block', 1.3] }]],
  },
  spite: {
    name: 'Spite', adj: 'Spiteful', noun: 'Grudge', school: 'marrow', type: 'Finisher', cost: 1, fx: [missing(5)],
    ups: [['Enjoy It', { add: [heal(3)] }], ['Mean It', { add: [put('sap', 3)] }]],
  },
  mouth: {
    name: 'Second Mouth', adj: 'Hungry', noun: 'Mouth', school: 'marrow', type: 'Mending', cost: 2, fx: [hit(12, { feed: 0.5, marrow: true })],
    ups: [['More Teeth', { add: [put('bleed', 3)] }], ['Wider', { more: ['hit', 1.3] }]],
  },
  ribs: {
    name: 'Ribs Outward', adj: 'Ribbed', noun: 'Ribs', school: 'marrow', type: 'Counter', cost: 1, fx: [block(5), barb(7)],
    ups: [['Sharpened', { more: ['barb', 1.5] }], ['Closed Again', { more: ['block', 1.7] }]],
  },
  scar: {
    name: 'Scar Tissue', adj: 'Scarred', noun: 'Scar', school: 'marrow', type: 'Passive', cost: 0, fx: [hurt([block(3), edge(2)])],
    ups: [['Proud Flesh', { more: ['block', 1.7] }], ['Old Anger', { more: ['edge', 1.6] }]],
  },

  // Known only to somebody who has come a long way: see min.
  quarter: {
    name: 'Quarter', adj: 'Quartered', noun: 'Joints', school: 'butcher', min: 8, type: 'Attack', cost: 2, fx: [hit(6, { x: 2 }), put('sap', 7)],
    ups: [['Along the Lines', { more: ['hit', 1.3] }], ['Hung to Drain', { add: [put('bleed', 4)] }]],
  },
  gap: {
    name: 'Find the Gap', adj: 'Parted', noun: 'Gap', school: 'butcher', min: 8, type: 'Finisher', cost: 1, fx: [per('exposed', 5, 4)],
    ups: [['Leave It Open', { add: [put('exposed', 2)] }], ['Go In Twice', { twice: true }]],
  },
  beacon: {
    name: 'Beacon', adj: 'Beckoning', noun: 'Beacon', school: 'lantern', min: 8, type: 'Lingering', cost: 1, wait: 3, fx: [each(3, [put('burn', 3), block(3)])],
    ups: [['Seen for Miles', { more: ['burn', 1.7] }], ['Never Let Out', { left: 1 }]],
  },
  shadow: {
    name: 'Your Shadow', adj: 'Shadowed', noun: 'Shadow', school: 'lantern', min: 8, type: 'Counter', cost: 1, fx: [block(6), answer([put('exposed', 2), put('burn', 5)])],
    ups: [['Longer Than You', { add: [answer([put('sap', 6)])] }], ['Darker', { more: ['block', 1.8] }]],
  },
  wake: {
    name: 'The Wake', adj: 'Wakeful', noun: 'Wake', school: 'grave', min: 8, type: 'Mending', cost: 1, wait: 1, fx: [heal(6), put('rot', 8)],
    ups: [['Cold Ham', { more: ['heal', 1.6] }], ['Nobody Goes Home', { more: ['rot', 1.6] }]],
  },
  damp: {
    name: 'Rising Damp', adj: 'Dank', noun: 'Damp', school: 'grave', min: 8, type: 'Passive', cost: 0, fx: [start([put('rot', 4)])],
    ups: [['Up the Walls', { more: ['rot', 1.5] }], ['In the Bedding', { add: [start([put('sap', 2)])] }]],
  },
  tongue: {
    name: 'Bite Your Tongue', adj: 'Bitten', noun: 'Tongue', school: 'marrow', min: 8, type: 'Attack', cost: 1, fx: [lose(4), hit(9, { marrow: true }), put('sap', 6)],
    ups: [['Right Through', { more: ['hit', 1.4] }], ['Spit It Out', { add: [put('exposed', 2)] }]],
  },
  husk: {
    name: 'Leave It Behind', adj: 'Shed', noun: 'Husk', school: 'marrow', min: 8, type: 'Guard', cost: 0, wait: 1, fx: [lose(5), block(18)],
    ups: [['It Stays Standing', { add: [barb(3)] }], ['Come Away Clean', { more: ['lose', 0.5] }]],
  },

  joint: {
    name: 'At the Joint', adj: 'Jointed', noun: 'Cut', school: 'butcher', min: 13, type: 'Finisher', cost: 1, wait: 1, fx: [hit(7, { if: ['sap'], by: 3 })],
    ups: [['Between the Bones', { more: ['hit', 1.3] }], ['And Twist', { add: [put('bleed', 4)] }]],
  },
  candle: {
    name: 'Both Ends', adj: 'Guttering', noun: 'Candle', school: 'lantern', min: 13, type: 'Affliction', cost: 0, wait: 2, fx: [put('burn', 6), put('exposed', 1)],
    ups: [['And the Middle', { more: ['burn', 1.5] }], ['Hot Wax', { add: [put('sap', 4)] }]],
  },
  pall: {
    name: 'The Pall', adj: 'Draped', noun: 'Pall', school: 'grave', min: 13, type: 'Stance', cost: 1, fx: [stance([put('rot', 5), put('sap', 2)])],
    ups: [['Heavier Cloth', { more: ['sap', 2] }], ['Drawn Up', { more: ['rot', 1.5] }]],
  },

  salt: {
    name: 'Salt', adj: 'Salted', noun: 'Salt', school: 'butcher', min: 17, type: 'Finisher', cost: 1, wait: 2, fx: [put('bleed', 3), double('bleed')],
    ups: [['By the Handful', { more: ['bleed', 2] }], ['Rubbed Well In', { add: [put('sap', 5)] }]],
  },
  undertow: {
    name: 'Undertow', adj: 'Dragging', noun: 'Undertow', school: 'grave', min: 17, type: 'Affliction', cost: 1, wait: 2, fx: [put('rot', 13), put('prone', 1)],
    ups: [['Further Out', { more: ['rot', 1.5] }], ['Colder Underneath', { add: [put('sap', 6)] }]],
  },
  airless: {
    name: 'Hold Your Breath', adj: 'Breathless', noun: 'Breath', school: 'marrow', min: 17, type: 'Guard', cost: 1, wait: 1, fx: [lose(3), block(15), breath(1)],
    ups: [['Count to a Hundred', { more: ['block', 1.5] }], ['Blue in the Face', { add: [edge(3)] }]],
  },

  nightlight: {
    name: 'Night Light', adj: 'Dimmed', noun: 'Nightlight', school: 'lantern', min: 21, type: 'Lingering', cost: 1, wait: 3, fx: [each(3, [put('sap', 5), block(5)])],
    ups: [['Till Morning', { left: 1 }], ['Left on the Landing', { add: [each(3, [put('burn', 3)])] }]],
  },
  fever: {
    name: 'Run Hot', adj: 'Fevered', noun: 'Fever', school: 'marrow', min: 21, type: 'Surge', cost: 0, wait: 2, fx: [lose(5), stamina(1), edge(4)],
    ups: [['A Hundred and Three', { more: ['edge', 1.6] }], ['Sweat It Out', { add: [heal(5)] }]],
  },
  amputate: {
    name: 'Take It Off', adj: 'Severed', noun: 'Stump', school: 'butcher', min: 21, type: 'Finisher', cost: 2, wait: 1, fx: [hit(17, { if: ['bleed'], by: 2 })],
    ups: [['Above the Knee', { more: ['hit', 1.3] }], ['Tie It Off', { add: [heal(7)] }]],
  },

  unpick: {
    name: 'Unpick', adj: 'Unpicked', noun: 'Seam', school: 'butcher', min: 25, type: 'Attack', cost: 1, wait: 1, fx: [hit(5, { x: 2 }), put('exposed', 1), put('bleed', 1)],
    ups: [['Stitch by Stitch', { more: ['hit', 1.4] }], ['And the Lining', { add: [put('bleed', 3)] }]],
  },
  putout: {
    name: 'Put Out the Lamps', adj: 'Unlit', noun: 'Lamps', school: 'lantern', min: 25, type: 'Finisher', cost: 1, wait: 2, fx: [per('burn', 3, 5, { clear: true }), block(9)],
    ups: [['All the Way Along', { add: [put('sap', 6)] }], ['Goodnight', { add: [heal(5)] }]],
  },
  deeper: {
    name: 'One More Spit', adj: 'Deepened', noun: 'Spit', school: 'grave', min: 25, type: 'Affliction', cost: 1, wait: 2, fx: [put('rot', 8), block(10)],
    ups: [['And Another', { more: ['rot', 1.5] }], ['Square the Sides', { more: ['block', 1.6] }]],
  },

  // Taken from the major enemies. Never offered.
  change: {
    name: 'Exact Change', adj: 'Counted', noun: 'Change', school: 'lantern', from: 'toll', type: 'Guard', cost: 1, fx: [block(7), breath(1)],
    ups: [['Keep It', { more: ['block', 1.8] }], ['Short-change', { add: [put('sap', 3)] }]],
  },
  onemore: {
    name: 'One More Man', adj: 'Marching', noun: 'Man', school: 'butcher', from: 'company', type: 'Lingering', cost: 1, wait: 3, fx: [each(3, [hit(4), put('sap', 2)])],
    ups: [['And One More', { left: 1 }], ['Bayonet Fixed', { more: ['hit', 1.6] }]],
  },
  curtain: {
    name: 'Drawn Curtain', adj: 'Drawn', noun: 'Curtain', school: 'lantern', from: 'host', type: 'Affliction', cost: 2, wait: 2, fx: [hit(8), put('exposed', 2), put('dread', 1)],
    ups: [['Pulled Down', { more: ['hit', 1.6] }], ['Turned Down', { add: [heal(6)] }]],
  },
  thumb: {
    name: 'Thumb on the Scale', adj: 'Weighted', noun: 'Thumb', school: 'marrow', from: 'weigh', type: 'Surge', cost: 1, fx: [block(6), edge(4)],
    ups: [['Lean', { more: ['edge', 1.5] }], ['And They Lean Less', { add: [put('sap', 3)] }]],
  },
  room: {
    name: 'Room for One More', adj: 'Crowded', noun: 'Lap', school: 'lantern', from: 'other', type: 'Mending', cost: 1, wait: 2, fx: [heal(5), both(9)],
    ups: [['Budge Up', { more: ['block', 1.5] }], ['Warm Seat', { more: ['heal', 1.7] }]],
  },
  lid: {
    name: 'The Lid', adj: 'Lidded', noun: 'Lid', school: 'grave', from: 'bearers', type: 'Finisher', cost: 2, wait: 2, fx: [hit(11), put('prone', 1), put('rot', 12)],
    ups: [['Pressed Down', { more: ['hit', 1.6] }], ['Nailed', { add: [put('dread', 1)] }]],
  },
  seconds: {
    name: 'Second Helpings', adj: 'Heaped', noun: 'Plate', school: 'marrow', from: 'tea', type: 'Mending', cost: 1, wait: 2, fx: [heal(8), breath(1)],
    ups: [['Eat Up', { more: ['heal', 1.6] }], ['Something to Lean On', { add: [block(7)] }]],
  },
  allrise: {
    name: 'All Rise', adj: 'Risen', noun: 'Pews', school: 'butcher', from: 'congregation', type: 'Attack', cost: 2, wait: 2, fx: [hit(3, { x: 7 })],
    ups: [['Latecomers', { add: [hit(3, { x: 2 })] }], ['And Remain Standing', { more: ['hit', 1.35] }]],
  },
  correct: {
    name: "I Think You'll Find", adj: 'Corrected', noun: 'Remark', school: 'lantern', from: 'edwin', type: 'Counter', cost: 1, fx: [block(4), answer([put('sap', 8), put('dread', 1)])],
    ups: [['Raised Eyebrow', { more: ['sap', 1.6] }], ['For Your Own Good', { more: ['block', 2] }]],
  },
  claw: {
    name: 'You Let Go First', adj: 'Clenched', noun: 'Claw', school: 'marrow', from: 'crab', type: 'Counter', cost: 1, fx: [lose(2), block(9), answer([heal(6), put('sap', 6)])],
    ups: [['Not Got the Brains', { more: ['block', 1.7] }], ['Thumb and All', { add: [answer([put('bleed', 5)])] }]],
  },
  strings: {
    name: 'Apron Strings', adj: 'Tied', noun: 'Apron', school: 'grave', from: 'tolliver', type: 'Affliction', cost: 1, wait: 1, fx: [put('rot', 12), put('sap', 8)],
    ups: [['Double Knot', { more: ['sap', 1.7] }], ['Under Her Arm', { add: [block(7)] }]],
  },
  palmed: {
    name: 'Palmed', adj: 'Palmed', noun: 'Coin', school: 'lantern', from: 'ellis', type: 'Surge', cost: 0, wait: 2, fx: [stamina(1), put('burn', 5)],
    ups: [['Heads', { more: ['burn', 1.8] }], ['Tails', { add: [edge(3)] }]],
  },
  setdown: {
    name: 'Put It Down', adj: 'Laden', noun: 'Load', school: 'grave', from: 'porter', type: 'Finisher', cost: 2, wait: 1, fx: [hit(9), put('prone', 1), put('rot', 16)],
    ups: [['From a Height', { more: ['hit', 1.8] }], ['Mind Your Backs', { add: [block(10)] }]],
  },
  rounds: {
    name: 'Doing the Rounds', adj: 'Counting', noun: 'Round', school: 'lantern', from: 'ninety', type: 'Lingering', cost: 1, wait: 3, fx: [each(3, [heal(4), put('burn', 4)])],
    ups: [['And One More Bed', { left: 1 }], ['By Name', { more: ['heal', 1.7] }]],
  },
  opinion: {
    name: 'A Second Opinion', adj: 'Inoperable', noun: 'Opinion', school: 'marrow', from: 'consultant', type: 'Mending', cost: 1, wait: 2, fx: [heal(6), hit(10, { marrow: true }), put('bleed', 3)],
    ups: [['Rather Have It', { more: ['heal', 1.7] }], ['To the Bone', { more: ['hit', 1.5] }]],
  },
  holdon: {
    name: 'Hold On to It', adj: 'Clinging', noun: 'Embrace', school: 'marrow', from: 'holders', type: 'Mending', cost: 1, wait: 3, fx: [heal(7), barb(4), block(8)],
    ups: [['Tighter', { more: ['barb', 1.8] }], ['Warmer', { more: ['heal', 1.6] }]],
  },
  bolt: {
    name: 'Give Them Their Heads', adj: 'Runaway', noun: 'Horses', school: 'butcher', from: 'hob', type: 'Attack', cost: 2, wait: 1, fx: [hit(5, { x: 3 }), breath(1)],
    ups: [['Downhill', { more: ['hit', 1.4] }], ['Whoa', { add: [block(10)] }]],
  },
  regard: {
    name: 'Look It in the Face', adj: 'Unblinking', noun: 'Regard', school: 'grave', from: 'animal', type: 'Affliction', cost: 1, wait: 3, fx: [put('dread', 1), put('exposed', 2), put('rot', 9)],
    ups: [['For as Long as It Takes', { more: ['rot', 1.6] }], ['It Is Only Manners', { add: [heal(6)] }]],
  },
};

// SPOILERS. Pairs that know each other. The result replaces what the rules would have made.
export const RECIPES = {
  'execute+trip': { name: 'The Long Drop', type: 'Finisher', cost: 2, fx: [put('prone', 1), hit(8, { if: ['prone'], by: 3 }), ifdead([heal(8)])] },
  'twist+vein': { name: 'Red Thread', type: 'Finisher', cost: 1, fx: [put('bleed', 3), per('bleed', 2, 0)] },
  'carve+hook': { name: 'Dressed Meat', type: 'Attack', cost: 1, fx: [put('bleed', 3), back(1, ['prone', 'bleed']), hit(4), block(3)] },
  'cleaver+flurry': { name: 'The Slaughterman', type: 'Stance', cost: 2, fx: [stance([edge(3)]), hit(3, { x: 3 })] },
  'ember+flare': { name: 'Flashover', type: 'Finisher', cost: 1, fx: [per('burn', 2, 0), put('burn', 4)] },
  'halo+oil': { name: 'Burning Saint', type: 'Guard', cost: 1, fx: [both(6), barb(4), put('burn', 4)] },
  'glare+snuff': { name: 'The Dark Looks Back', type: 'Affliction', cost: 2, wait: 3, fx: [stun(), put('exposed', 3)] },
  'moths+wick': { name: 'Every Moth There Is', type: 'Passive', cost: 0, fx: [start([hit(3), put('burn', 1)])] },
  'dirt+epitaph': { name: 'Mass Grave', type: 'Affliction', cost: 1, wait: 3, fx: [put('rot', 11), double('rot')] },
  'bell+mourner': { name: 'Full Service', type: 'Lingering', cost: 1, wait: 3, fx: [each(3, [put('rot', 10), put('sap', 2)])] },
  'hands+vigil': { name: 'Kept Waiting', type: 'Stance', cost: 1, fx: [stance([put('sap', 4)]), put('dread', 1)] },
  'borrowed+spite': { name: 'Not Yet', type: 'Finisher', cost: 1, wait: 4, fx: [held(), missing(12)] },
  'quicken+scar': { name: 'It Only Hurts', type: 'Surge', cost: 0, fx: [lose(4), stamina(2), hurt([block(5), edge(3)])] },
  'ribs+spur': { name: 'Broken Basket', type: 'Counter', cost: 1, fx: [lose(3), hit(9, { marrow: true }), barb(8)] },
  'knit+mouth': { name: 'Second Supper', type: 'Mending', cost: 2, wait: 1, fx: [hit(11, { feed: 1, marrow: true })] },
  'digin+thick': { name: 'Coffin', type: 'Guard', cost: 1, fx: [lose(1), block(15), put('rot', 8)] },
  'glare+hands': { name: 'What It Saw', type: 'Affliction', cost: 1, fx: [put('exposed', 2), put('dread', 1), put('sap', 3)] },
  'ember+spite': { name: 'Burn the House', type: 'Affliction', cost: 1, fx: [lose(4), put('burn', 14)] },
  'gap+glare': { name: 'Nowhere to Look', type: 'Finisher', cost: 1, fx: [put('exposed', 2), per('exposed', 5, 3)] },
  'beacon+halo': { name: 'Lighthouse', type: 'Guard', cost: 1, wait: 1, fx: [both(9), each(3, [put('burn', 4), block(3)])] },
  'shadow+snuff': { name: 'Two of You', type: 'Counter', cost: 2, wait: 2, fx: [stun(), block(6), put('exposed', 3), put('burn', 8)] },
  'damp+dirt': { name: 'Subsidence', type: 'Passive', cost: 0, fx: [start([put('rot', 9)])] },
  'spite+tongue': { name: 'What You Meant to Say', type: 'Attack', cost: 1, fx: [lose(4), missing(9), put('sap', 7)] },
  'borrowed+husk': { name: "Somebody Else's Turn", type: 'Guard', cost: 0, wait: 3, fx: [lose(4), held(), block(20)] },
  'joint+quarter': { name: 'A Side of Something', type: 'Attack', cost: 2, fx: [put('sap', 9), hit(8, { if: ['sap'], by: 3 })] },
  'candle+wick': { name: 'It Was Only Down for a Minute', type: 'Passive', cost: 0, fx: [start([put('burn', 5)])] },
  'pall+vigil': { name: 'Lying in State', type: 'Stance', cost: 1, fx: [stance([put('rot', 7), block(3), put('sap', 3)])] },
  'seconds+wake': { name: 'Funeral Baked Meats', type: 'Mending', cost: 1, wait: 1, fx: [heal(9), put('rot', 10), breath(1)] },
  'salt+vein': { name: 'Rubbed In', type: 'Finisher', cost: 1, wait: 1, fx: [put('bleed', 6), double('bleed')] },
  'trip+undertow': { name: 'The Shelf', type: 'Affliction', cost: 1, wait: 1, fx: [hit(6), put('prone', 1), put('rot', 16)] },
  'airless+knit': { name: 'The Bottom of the Pool', type: 'Mending', cost: 1, wait: 2, fx: [heal(9), block(14), breath(1)] },
  'glare+palmed': { name: 'Watch the Hands', type: 'Surge', cost: 0, wait: 2, fx: [stamina(1), put('burn', 6), put('exposed', 2)] },
  'amputate+flurry': { name: 'While We Are In There', type: 'Attack', cost: 2, wait: 1, fx: [put('bleed', 5), hit(6, { x: 4 })] },
  'fever+quicken': { name: 'A Hundred and Six', type: 'Surge', cost: 0, wait: 1, fx: [lose(7), stamina(2), edge(5)] },
  'moths+nightlight': { name: 'What They Were Looking For', type: 'Lingering', cost: 1, wait: 2, fx: [each(3, [hit(5), put('sap', 4), block(5)])] },
  'knit+opinion': { name: 'Discharged', type: 'Mending', cost: 1, wait: 2, fx: [heal(12), hit(11, { marrow: true })] },
  'deeper+digin': { name: 'Seven Deep', type: 'Affliction', cost: 1, wait: 1, fx: [put('rot', 13), block(16)] },
  'flurry+unpick': { name: 'Down to the Thread', type: 'Attack', cost: 1, wait: 1, fx: [hit(5, { x: 4 }), put('exposed', 2)] },
  'ember+putout': { name: 'It Was Light Already', type: 'Finisher', cost: 1, wait: 1, fx: [put('burn', 4), per('burn', 4, 6, { clear: true }), block(9)] },
  'glare+regard': { name: 'As Long as It Takes', type: 'Affliction', cost: 1, wait: 2, fx: [put('dread', 1), put('exposed', 3), put('rot', 12), put('sap', 8)] },
};
