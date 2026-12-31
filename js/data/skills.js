// Each skill describes itself through the same helpers that carry it out:
//   hit(n) guard(n) put(cond, n) heal(n) lose(n)
// For `text` those helpers return the number the player would really get.
// `use` returns nothing; it acts through the context.
export const BASICS = {
  strike: { name: 'Strike', cost: 1, text: (c) => `${c.hit(6, { strike: true })} damage.`, use: (c) => c.hit(6, { strike: true }) },
  brace: { name: 'Brace', cost: 1, text: (c) => `Block ${c.guard(7, { brace: true })}.`, use: (c) => c.guard(7, { brace: true }) },
};

export const SKILLS = {
  // Butcher
  trip: {
    name: 'Trip', school: 'butcher', cost: 1,
    text: (c) => `${c.hit(3)} damage. Leaves it Prone.`,
    use: (c) => { c.hit(3); c.put('prone', 1); },
  },
  execute: {
    name: 'Execute', school: 'butcher', cost: 2,
    text: (c) => `${c.hit(9, { times: c.has("prone") ? 3 : 1 })} damage${c.has("prone") ? "" : ", or three times as much if it is Prone"}.`,
    use: (c) => { c.hit(9, { times: c.has('prone') ? 3 : 1 }); },
  },
  vein: {
    name: 'Open Vein', school: 'butcher', cost: 1,
    text: (c) => `${c.hit(4)} damage. Bleeding ${c.put('bleed', 4)}.`,
    use: (c) => { c.hit(4); c.put('bleed', 4); },
  },
  twist: {
    name: 'Twist', school: 'butcher', cost: 1,
    text: (c) => `Damage equal to three times its Bleeding${c.f ? ` (${c.raw(3 * c.has('bleed'))})` : ''}.`,
    use: (c) => { c.raw(3 * c.has('bleed')); },
  },
  flurry: {
    name: 'Flurry', school: 'butcher', cost: 2,
    text: (c) => `${c.hit(3, { multi: true })} damage, four times.`,
    use: (c) => { for (let i = 0; i < 4; i++) c.hit(3); },
  },
  carve: {
    name: 'Carve', school: 'butcher', cost: 1,
    text: (c) => `${c.hit(7)} damage. If it's Prone or Bleeding, get 1 Stamina back.`,
    use: (c) => { const open = c.has('prone') || c.has('bleed'); c.hit(7); if (open) c.stamina(1); },
  },

  // Lantern
  ember: {
    name: 'Ember', school: 'lantern', cost: 0,
    text: (c) => `Burning ${c.put('burn', 4)}.`,
    use: (c) => { c.put('burn', 4); },
  },
  flare: {
    name: 'Flare', school: 'lantern', cost: 1,
    text: (c) => `Puts the fire out for three times its Burning${c.f ? ` (${c.raw(3 * c.has('burn'))})` : ''}.`,
    use: (c) => { const n = c.has('burn'); c.clear('burn'); c.raw(3 * n); },
  },
  glare: {
    name: 'Glare', school: 'lantern', cost: 1,
    text: (c) => `${c.hit(3)} damage. Exposed for ${c.put('exposed', 2)} turns, this one included.`,
    use: (c) => { c.hit(3); c.put('exposed', 2); },
  },
  snuff: {
    name: 'Snuff', school: 'lantern', cost: 2, wait: 4,
    text: () => 'It loses the move it was about to make. Then wait 4 turns.',
    use: (c) => { c.stun(); },
  },
  oil: {
    name: 'Lamp Oil', school: 'lantern', cost: 1,
    text: (c) => `Burning ${c.put('burn', 2)}, then doubles its Burning.`,
    use: (c) => { c.put('burn', 2); c.set('burn', c.has('burn') * 2); },
  },
  halo: {
    name: 'Halo', school: 'lantern', cost: 1,
    text: (c) => `Block ${c.guard(6)} for you and whoever is with you. ${c.guard(10)} if it's Burning.`,
    use: (c) => { const n = c.has('burn') ? 10 : 6; c.guard(n); c.guardOther(n); },
  },

  // Grave
  dirt: {
    name: 'Grave Dirt', school: 'grave', cost: 1,
    text: (c) => `Rotting ${c.put('rot', 16)}.`,
    use: (c) => { c.put('rot', 16); },
  },
  bell: {
    name: 'Last Bell', school: 'grave', cost: 1,
    text: (c) => `Rotting equal to six times the turn number${c.f ? ` (${c.put('rot', 6 * c.f.turn)})` : ''}.`,
    use: (c) => { c.put('rot', 6 * c.f.turn); },
  },
  hands: {
    name: 'Cold Hands', school: 'grave', cost: 1,
    text: (c) => `${c.hit(5)} damage. Dread ${c.put('dread', 1)}. Rotting ${c.put('rot', 3)}.`,
    use: (c) => { c.hit(5); c.put('dread', 1); c.put('rot', 3); },
  },
  digin: {
    name: 'Dig In', school: 'grave', cost: 1,
    text: (c) => `Block ${c.guard(7)}. Rotting ${c.put('rot', 6)}.`,
    use: (c) => { c.guard(7); c.put('rot', 6); },
  },
  epitaph: {
    name: 'Epitaph', school: 'grave', cost: 1, once: true,
    text: () => 'Doubles its Rotting. Once per fight.',
    use: (c) => { c.set('rot', c.has('rot') * 2); },
  },
  borrowed: {
    name: 'Borrowed Time', school: 'grave', cost: 1, once: true,
    text: () => "You can't fall below 1 Health until your next turn. Once per fight.",
    use: (c) => { c.f.you.held = true; },
  },

  // Marrow
  quicken: {
    name: 'Quicken', school: 'marrow', cost: 0,
    text: (c) => `Lose ${c.lose(5)} Health. Gain 2 Stamina.`,
    use: (c) => { c.lose(5); c.stamina(2); },
  },
  spur: {
    name: 'Bone Spur', school: 'marrow', cost: 1,
    text: (c) => `Lose ${c.lose(3)} Health. ${c.hit(14, { marrow: true })} damage.`,
    use: (c) => { c.lose(3); c.hit(14, { marrow: true }); },
  },
  knit: {
    name: 'Knit', school: 'marrow', cost: 1, wait: 3,
    text: (c) => `Recover ${c.heal(8)} Health, or ${c.heal(14)} if you have less than half. Then wait 3 turns.`,
    use: (c) => { c.heal(c.low() ? 14 : 8); },
  },
  thick: {
    name: 'Thick Skin', school: 'marrow', cost: 1,
    text: (c) => `Lose ${c.lose(2)} Health. Block ${c.guard(13)}.`,
    use: (c) => { c.lose(2); c.guard(13); },
  },
  spite: {
    name: 'Spite', school: 'marrow', cost: 1,
    text: (c) => `Damage equal to half the Health you're missing${c.f ? ` (${c.raw(c.missing(), { marrow: true })})` : ''}.`,
    use: (c) => { c.raw(c.missing(), { marrow: true }); },
  },
  mouth: {
    name: 'Second Mouth', school: 'marrow', cost: 2,
    text: (c) => `${c.hit(11, { marrow: true })} damage. Recover half of it.`,
    use: (c) => { const n = c.hit(11, { marrow: true }); c.heal(Math.floor(n / 2)); },
  },
};
export const skill = (id) => BASICS[id] || SKILLS[id];
