// SPOILERS
import { MOURN } from './talk.js';
export default `
== three_end
@art coach
~ recap You've left Low Carrow. Something has changed.
${MOURN}
Nobody has shut the door yet. You find that you're looking back the way you came.

{if agnes_went}
Her shoes are on the seat. You brought them away with you. You don't know why. You couldn't leave them out there in the wet.
{end}
{if alive.agnes & agnes_done}
Mrs Penhallow gets in, and sits down, and takes out her hatpin. She puts it away in her bag, and shuts the bag. "I don't suppose that I've anywhere to go, now," she says. She sounds quite interested. "I must say, it's very *roomy.*"
{end}
{if alive.agnes & !agnes_done}
Mrs Penhallow gets in, and looks at the roof. Nobody knocks. She goes on looking at it.
{end}
{if edwin_follows}
There are three knocks on the roof, very slow. "Only me," says somebody. "I'll just sit up here, if it's all the same to you. I shan't be in the way."
{end}

+ Shut the door -> three_road

== three_road
@art coach
The coach moves off.

{if edwin_follows}
"I saw that star," says Mr Gilpin. He's pressed up to the glass. "Did you see it? It was only there for a second. I've never seen one in here. I've never once seen it *move.*"
{else}
"There was a star," says Mr Gilpin. He's pressed up to the glass, trying to see behind you. "I've never seen a star in here. I've been along this road so many times, and it's always been just getting dark. I didn't know that it could *do* that." He turns round. "What did you do?"

"We finished it," you say.
{end}

He sits back. He's thinking. You can see that he doesn't like it. He has the look of a man who has been pushing for years at a door, and has just been shown the little sign that says *Pull.*

---

! Do that again.

It's the longest thing that it's ever said to you. You look at it until it's gone. You notice that you're smiling.

Then the ground goes down.

* Wait for it to come up -> three_wait

== three_wait
@art coach
It goes down gently, the way it does, with the road, and the hills, and all of you.

You wait.

{if alive.crane}
Crane has her watch out. "Thirty," she says.
{end}
{if alive.bram}
"It's a long one," says Bram.
{end}
{if alive.nettle}
Nettle has put her hand down flat on the floor.
{end}
{if alive.tamsin}
"It's holding still," says Miss Vale. "That's what people do, when they... oh, no."
{end}
{if alive.agnes}
Mrs Penhallow has hold of your sleeve.
{end}
{if living=0}
"It's a long one," says Mr Gilpin. Neither of you laughs.
{end}

---

It doesn't come up.

The wheels have stopped. There isn't any wind. You'd never known there was a wind until now. All along the road, ahead of you and behind you, every one of those lamps has stopped moving.

You've done it yourself. You've done it lying in bed, you suppose, or somebody has, and left you the memory. You hear a noise downstairs. You stop breathing, so that you can hear if there's another one.

"Oh, now you've done it," says the coachman, very quietly.

+ Look at your arm -> three_finish

== three_finish
@art black
~ clue noticed
! It heard us.

! Nobody breathe.

~ recap The end of episode three.
~ end
`;
