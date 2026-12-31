// SPOILERS. Said once about each of the dead, at the next quiet moment.
const LINES = {
  crane: `
Crane's bag is still on her seat. Everything in it is clean and in its place. There is a list pinned inside the lid of the people she couldn't save, and there is one line left at the bottom.`,
  bram: `
Nobody sits where Bram sat. The seat keeps the shape of him. After a while you notice you're all waiting for somebody to make a joke about it.`,
  agnes: `
Mrs Penhallow's gloves are folded on her seat, one inside the other. She must have taken them off before she went. You don't know why that should be the thing you can't look at.`,
  nettle: `
Nettle's spade is wedged behind the seat, where she could reach it. The blade is worn thin and very bright. Nobody aboard knows how to dig a grave properly now.`,
};
export const MOURN = Object.entries(LINES).map(([id, text]) => `
{if dead.${id} & !mourned_${id} & !gave_${id}}
~ set mourned_${id}
---
${text.trim()}
---
{end}`).join('\n');
