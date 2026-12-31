export const SLOTS = { weapon: 'Weapon', coat: 'Coat', charm: 'Charm' };
export const ITEMS = {
  whip: { name: 'Coach whip', slot: 'weapon', about: 'Hits on something Prone do 4 more damage.', mods: { proneHit: 4 } },
  saw: { name: 'Bone saw', slot: 'weapon', about: 'Bleeding you inflict is 2 higher.', mods: { bleed: 2 } },
  iron: { name: 'Fire iron', slot: 'weapon', about: 'Strike also inflicts Burning 2.', mods: { strikeBurn: 2 } },
  spade: { name: "Sexton's spade", slot: 'weapon', about: 'Rotting you inflict is 2 higher.', mods: { rot: 2 } },
  hook: { name: "Butcher's hook", slot: 'weapon', about: 'Strike does 4 more damage.', mods: { strike: 4 } },
  oilcloth: { name: 'Oilcloth coat', slot: 'coat', about: 'Brace blocks 4 more.', mods: { brace: 4 } },
  mourning: { name: 'Mourning dress', slot: 'coat', about: 'Everything you fight starts with Dread 1.', mods: { startDread: 1 } },
  greatcoat: { name: "Soldier's greatcoat", slot: 'coat', about: '12 more Health.', mods: { maxHp: 12 } },
  apron: { name: 'Hide apron', slot: 'coat', about: 'Skills that cost you Health cost 2 less.', mods: { spend: -2 } },
  skin: { name: 'Borrowed skin', slot: 'coat', about: 'The first blow to land on you each fight does nothing.', mods: { shrug: 1 } },
  lens: { name: 'Cracked lens', slot: 'charm', about: 'Exposed lasts a turn longer.', mods: { exposed: 1 } },
  ring: { name: 'Two wedding rings', slot: 'charm', about: 'Whoever is with you can use their ability a turn sooner.', mods: { compWait: -1 } },
  coins: { name: 'Purse of odd coins', slot: 'charm', about: '1 more Stamina on the first two turns.', mods: { earlyStamina: 1 } },
  tooth: { name: 'Milk tooth', slot: 'charm', about: 'Recover 6 Health after every fight you win.', mods: { afterWin: 6 } },
  watch: { name: 'Stopped watch', slot: 'charm', about: '1 more Stamina from the fifth turn on.', mods: { lateStamina: 1 } },
  // From episode two on.
  mallet: { name: 'Coffin mallet', ep: 2, slot: 'weapon', about: 'Strike also inflicts Sapped 4.', mods: { strikeSap: 4 } },
  razor: { name: "Barber's razor", ep: 2, slot: 'weapon', about: 'Everything you fight starts with Bleeding 8.', mods: { startBleed: 8 } },
  bearer: { name: "Bearer's coat", ep: 2, slot: 'coat', about: 'A third of the block you have left stays for your next turn.', mods: { keepBlock: 33 } },
  waistcoat: { name: 'Green waistcoat', ep: 2, slot: 'coat', about: 'You start every fight with 24 block.', mods: { startBlock: 24 } },
  gloves: { name: 'White gloves', ep: 2, slot: 'charm', about: 'The first thing you do in each fight costs no Stamina.', mods: { firstFree: 1 } },
  locket: { name: "Locket of other people's hair", ep: 2, slot: 'charm', about: 'You get 1 Stamina back when whoever is with you uses their ability.', mods: { compStamina: 1 } },
  falseweight: { name: 'False weight', ep: 2, slot: 'charm', about: 'Edge 4 on your first two turns.', mods: { earlyEdge: 4 } },
  // From episode three on.
  crook: { name: "Churchwarden's staff", ep: 3, slot: 'weapon', about: 'Hits on something Prone do 12 more damage.', mods: { proneHit: 12 } },
  carver: { name: 'The good carving knife', ep: 3, slot: 'weapon', about: 'Strike does 9 more damage.', mods: { strike: 9 } },
  veil: { name: "Widow's veil", ep: 3, slot: 'coat', about: 'Everything you fight starts Exposed for 2 turns.', mods: { startExposed: 2 } },
  mug: { name: 'Christening mug', ep: 3, slot: 'charm', about: 'Recover 16 Health after every fight you win.', mods: { afterWin: 16 } },
  queen: { name: 'The queen with a bent corner', ep: 3, slot: 'charm', about: '1 more Stamina and Edge 3 on your first two turns.', mods: { earlyStamina: 1, earlyEdge: 3 } },
  // From episode four on.
  boathook: { name: 'Boathook', ep: 4, slot: 'weapon', about: 'Bleeding you inflict is 4 higher.', mods: { bleed: 4 } },
  oilskin: { name: "Somebody's father's oilskin", ep: 4, slot: 'coat', about: '30 more Health.', mods: { maxHp: 30 } },
  clawring: { name: 'Ring off a claw', ep: 4, slot: 'charm', about: 'Brace blocks 9 more.', mods: { brace: 9 } },
  matchbox: { name: 'One match', ep: 4, slot: 'charm', about: 'Burning you inflict is 4 higher.', mods: { burn: 4 } },
  sovereign: { name: 'A coin that comes back', ep: 4, slot: 'charm', about: 'The first two things you do in each fight cost no Stamina.', mods: { firstFree: 2 } },
  // From episode five on.
  scalpel: { name: 'A very thin knife', ep: 5, slot: 'weapon', about: 'Everything you fight starts with Bleeding 14.', mods: { startBleed: 14 } },
  strap: { name: "Strap somebody's bitten", ep: 5, slot: 'weapon', about: 'Strike also inflicts Sapped 10.', mods: { strikeSap: 10 } },
  cape: { name: "Night sister's cape", ep: 5, slot: 'coat', about: 'You recover two fifths more Health.', mods: { healPct: 40 } },
  handbell: { name: 'Bell, for attention', ep: 5, slot: 'charm', about: 'Whoever is with you can use their ability a turn sooner, and you get 1 Stamina back when they do.', mods: { compWait: -1, compStamina: 1 } },
  pinned: { name: 'Watch on a pin', ep: 5, slot: 'charm', about: '1 more Stamina on the first two turns, and from the fifth turn on.', mods: { earlyStamina: 1, lateStamina: 1 } },
  // From episode six on.
  peg: { name: 'A name in brown paper', ep: 6, slot: 'charm', about: 'Dread you inflict is 1 higher, and everything you fight starts Exposed for a turn.', mods: { dread: 1, startExposed: 1 } },
  shawl: { name: 'Shawl that has been held', ep: 6, slot: 'coat', about: 'Half of the block you have left over stays for the next turn.', mods: { keepBlock: 50 } },
  crop: { name: "Coachman's whip", ep: 6, slot: 'weapon', about: 'Strike does 5 more damage, and you have 1 more Stamina on the first two turns.', mods: { strike: 5, earlyStamina: 1 } },
  sexton: { name: 'A spade worn thin', ep: 6, slot: 'weapon', about: 'Rotting you inflict is 4 higher.', mods: { rot: 4 } },
  lampglass: { name: 'Lamp glass, not cracked', ep: 6, slot: 'charm', about: 'Marrow skills do 7 more damage.', mods: { marrow: 7 } },
};
// Each wound takes something and leaves something.
export const WOUNDS = {
  ribs: { name: 'Split ribs', bad: '7 less Health.', good: 'Marrow skills do 3 more damage.', mods: { maxHp: -7, marrow: 3 } },
  palm: { name: 'A nail through the palm', bad: 'Strike does 2 less damage.', good: 'Bleeding you inflict is 1 higher.', mods: { strike: -2, bleed: 1 } },
  eye: { name: 'A clouded eye', bad: '1 less Stamina on the first turn.', good: 'Exposed lasts a turn longer.', mods: { firstStamina: -1, exposed: 1 } },
  cold: { name: 'A patch that stays cold', bad: 'You recover a quarter less Health.', good: 'Rotting you inflict is 1 higher.', mods: { healPct: -25, rot: 1 } },
  jaw: { name: 'A loose jaw', bad: 'Brace blocks 2 less.', good: 'Burning you inflict is 1 higher.', mods: { brace: -2, burn: 1 } },
  stitch: { name: "Someone else's stitches", bad: 'Whoever is with you waits a turn longer to use their ability.', good: 'Recover 4 Health after every fight you win.', mods: { compWait: 1, afterWin: 4 } },
};
