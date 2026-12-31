// SPOILERS. Said once about each of the dead, at the next quiet moment.
import { MOURN as BEFORE } from '../ep1/mourn.js';

export const MOURN = `${BEFORE}
{if dead.tamsin & !mourned_tamsin}
~ set mourned_tamsin
---
Miss Vale's camera is still on its strap, on the hook over seat six. It has one plate left in it. Nobody can decide who ought to sit for it.
---
{end}`;
