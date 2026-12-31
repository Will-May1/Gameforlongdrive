// SPOILERS. Conversations between the stops, and the things that come back.
import { MOURN } from './mourn.js';

// The conversations. Each happens once, at whichever stretch of road you choose it.
const TALK = {
  clamp: (name) => `
== clamp_${name}
@art coach
You've had a stiff neck ever since you woke. You feel about behind you, in the buttoned leather. There's something in there, and it isn't a spring.

You work it out through the seam. It's an iron upright, bolted to the frame, with a half-ring on the end about the size of a neck. It's been padded with flannel, so as not to leave a mark. There's a screw to set the height.

---

You try the other seats. You say you've lost a button. None of the others has one.

{if alive.nettle}
"That's for keeping them sat up," says Nettle, watching you. "For when there's family coming to look." She sounds like somebody telling you the time.
{end}

~ clue clamp
You push it back in through the seam. When you lean against it, it's at exactly the right height.
-> ${name}
`,
  crane: (name) => `
== crane_${name}
@art crane
~ set two_crane
Crane has her watch in one hand and her little book in the other. She's been round everybody.

{if crane_knows}
"I told you to ask me when it's light," she says. "It isn't going to get light, is it?" She moves along to make room. "I've done them all. I've left you till last, and I think you know why."
{else}
"I've done them all," she says. "It seemed a sensible thing to do. I've left you till last, and I think you know why."
{end}

She holds out two fingers, for your wrist.

* Give it to her -> crane_${name}_tell
* I'd rather you didn't -> crane_${name}_hide

== crane_${name}_tell
~ set told_crane
~ trust crane 2
She counts for a whole minute by the watch. She's very thorough. Then she does the other wrist.

"Nothing," says Crane. "There was nothing the first time. I said slow. I'm sorry. It was the only word I had with me."

---

She doesn't let go. You look down at her hand.

"I had ninety people in a room," she says, "and every one of them was breathing, and I couldn't get one of them to stand. You get down and move things off the road. I don't know what you are. But I know I'd have you on my ward."

By the time she gives you your wrist back, it's warm. It's from her. It lasts nearly a mile.

-> ${name}_on

== crane_${name}_hide
"Of course," says Crane. She puts the watch away. "You're quite within your rights."

She writes it in her book and turns it round, so you can see she's being fair. There's a row of names, and by each one there's a number. By yours it says, *Declined.*

She hasn't written your name, naturally. She's put a small drawing of a chair.

-> ${name}_on
`,
  bram: (name) => `
== bram_${name}
@art bram
~ set two_bram
Bram has a shaving mirror the size of a penny bun. He's been passing it round. He's made a game out of it, and nobody has had the heart to stop him.

"See? Look at that. Great fat cloud," he says, and he huffs on it, and wipes it with his cuff. "That's me passed. I'm alive. Mother'll be thrilled." He holds it out. "Go on. Your go."

He's laughing. He's got it held out at arm's length.

* Breathe on it -> bram_${name}_tell
* {card_sharp} Do it with a wet thumb -> bram_${name}_trick
* I don't want to play -> bram_${name}_hide

== bram_${name}_tell
~ set told_bram
~ trust bram 2
You breathe on it.

Bram looks in the mirror. He can see himself, perfectly clearly, with his mouth open. He gives it a rub on his sleeve and holds it up again. You breathe on it again.

"It's broke," he says after a while. "It's an old one." He puts it away in his coat, and does the button up.

---

You ride along like that. You wait for him to go and sit somewhere else.

"I had thirty friends," says Bram, "and I got up and left." He's looking straight ahead. "I'm not getting up from this seat. You can be what you like."

-> ${name}_on

== bram_${name}_trick
~ set fooled_bram
~ trust bram 1
You take it from him. You lick your thumb on the way past, and you breathe, and turn the glass, and there's a lovely grey smear. Your hands did it. You were as surprised as anyone.

"There you go!" says Bram. "Never in doubt." He's so relieved that he claps you on the back. He goes on being relieved all evening. It's quite hard to watch.

-> ${name}_on

== bram_${name}_hide
"No," says Bram. "No, fair enough. It's a stupid game." He's still got it held out. He looks at it as though somebody else had put it in his hand.

"Only everyone else has," he says.

-> ${name}_on
`,
  agnes: (name) => `
== agnes_${name}
@art agnes
~ set two_agnes
"Give me your hand," says Mrs Penhallow.

You give it to her. She takes off her glove first. She holds it in both of hers, in her lap, and looks out of the window at nothing.

"When I was first widowed," she says, "I used to put my hand out, in the night, on to his side of the bed. I wouldn't have said *cold.* Cold is only weather." She presses your fingers. "Unoccupied, I'd have said."

* It's me he meant -> agnes_${name}_tell
* I've always had cold hands -> agnes_${name}_hide

== agnes_${name}_tell
~ set told_agnes
~ trust agnes 2
"Yes, dear," says Mrs Penhallow. "I know it is."

You ask her if she's afraid.

"I have been visited by a dead man for eleven years. I find that it comes down to manners." She thinks it over. "He knocks. He stands on the roof in the rain, and he knocks, so that I shall have to be the one who opens. *You* held the door for me."

---

She puts her glove on again, finger by finger.

"I should like to have met you sooner," says Mrs Penhallow. "I expect we should both have behaved better."

-> ${name}_on

== agnes_${name}_hide
"Have you?" says Mrs Penhallow. "Always. How do you know?"

You haven't got an answer to that. She pats your hand, and gives it back to you.

"One should be careful," she says, "who one lets speak for one."

She looks at the sheet in the corner. It goes in and out, very evenly. It's a little too even.

-> ${name}_on
`,
  nettle: (name) => `
== nettle_${name}
@art nettle
~ set two_nettle
"It's you," says Nettle.

She says it before you've properly sat down. She keeps her voice low, as far as she's able to.

"I was going to not say. It's not manners. But it's stupid, you going round with your mouth shut." She shows you the notebook. *5 ft 9½.* "I've had it since the first night. I thought you *knew.*"

* I know now -> nettle_${name}_tell
* You've measured wrong -> nettle_${name}_hide

== nettle_${name}_tell
~ set told_nettle
~ trust nettle 2
"Oh, good," says Nettle. She's so relieved she nearly smiles. "I hate it when they don't."

She thinks about something, chewing the pencil.

"There's a thing I can't make out, though. I watch the springs. I told you they're heavier, after. When *you* get in, it goes right down. It goes down like there's two of you."

---

"Two of me?"

"There's what's meant to be there," she says. "Eleven stone. That's a dead one, eleven stone, that's what I'd dig for. And then there's somebody else getting in after." She shrugs. "I like you, anyway. Whichever one it is that talks."

-> ${name}_on

== nettle_${name}_hide
"I don't measure wrong," says Nettle.

She waits. You don't say anything else.

"All right," she says, and shuts the book. "I never saw anybody be shy about it before. Mostly they're not up to being shy."

-> ${name}_on
`,
  tamsin: (name) => `
== tamsin_${name}
@art tamsin
~ set two_tamsin
Miss Vale moves her camera case so that you can sit. She keeps looking at you sideways. She has the expression of somebody who's painted a wall, and come back to find it's got a door in it.

"Do your eyes hurt?" she says. "I used a spirit gum. I was told it wouldn't matter."

"What did he hire you for?"

---

"What I always do. People want a likeness. They leave it till after, mostly, because they never think." She turns the one glove round and round in her lap. "You sit them up in good clothes. You put a bit of colour on. You paint the eyes on the lids, if they won't stay open. Then it's a nice family portrait, and it goes on the wall, and nobody has to know."

* Which of us did you do? -> tamsin_${name}_tell
* I don't think I want to know -> tamsin_${name}_hide

== tamsin_${name}_tell
~ set told_tamsin
~ trust tamsin 2
"I did your collar," says Miss Vale. "I did your hands. I talked to you the whole time, I always do, I told you about my sister." She's gone very pink. "You're a good listener. That's a joke. I say it to all of them."

"Was it a good likeness?"

---

"It was the best I ever did," she says. "He wouldn't come round and see. He asked me if it was like, and I said that it was very like, and he said, 'Now leave it in the seat.'"

She puts her hand out and straightens your collar. She does it without thinking. Then she thinks, and leaves her hand there anyway.

-> ${name}_on

== tamsin_${name}_hide
"No," she says. "I wouldn't either."

She starts to polish a lens. Every time you turn your head, she looks at the side of your neck. She's looking for a join.

-> ${name}_on
`,
  copy: (name) => `
== copy_${name}
@art coach
~ set two_copy
{if copy_crane}
Crane is taking her own pulse. She's using the wrong hand. She seems contented with the result.
{end}
{if copy_bram}
Bram is dealing cards, left-handed. He's humming. It's the tune that they were all singing at the inn.
{end}
{if copy_agnes}
Mrs Penhallow is putting on her gloves. She has them on the wrong hands, and she can't see why they won't go.
{end}
{if copy_nettle}
Nettle is sharpening her spade. She's doing the back of it.
{end}

"I had the strangest dream," you're told, when you sit down. "I dreamed I wasn't here any more. You were all very upset."

---

"We were," you say.

"That's nice." The smile is exactly right. You remember it. It was one of the things that you'd been trying not to forget. "And now I'm back. And nobody's looking at me."

* I'm glad you're here -> copy_${name}_glad
* What's the first thing you remember? -> copy_${name}_first

== copy_${name}_glad
~ set copy_welcome
You say so, and it's true. That's what is so awful about it.

There's a nod. A hand comes over and takes hold of yours. It isn't warm, and it isn't cold. It's the same as yours is. The two of you sit there, holding hands, and look at the others, who are all being so careful not to look.

-> ${name}_on

== copy_${name}_first
There's a pause.

"Lamplight," says somebody who used to know you. "And somebody's knee."

It's what you'd have said. It's the only thing you've got. You both sit there and think about it.

-> ${name}_on
`,
  cards: (name) => `
== cards_${name}
@art gilpin
~ set two_cards
You ask him if he plays. The sheet comes down. He's wide awake.

"I used to," says Mr Gilpin. "I'd a regular partner."

He deals. He has a lovely, quick, soft deal, and halfway through it he lifts his wrist half an inch, and a card goes away. Nobody else alive would have seen it. You know where it went. It's where you'd have put it.

* Do it back to him -> cards_${name}_back
* Tell him you saw -> cards_${name}_saw

== cards_${name}_back
~ set card_sharp
You pick up your hand. You lift your wrist half an inch.

He stops with a card in the air. He looks at your sleeve for a long time. You think he's going to laugh. His mouth has started to.

"Who taught you that?" says Mr Gilpin.

"I don't know."

"No," he says. "No. Of course you don't." He squares up the pack. It takes him a few goes to get the edges straight. He says that he's rather tired.

-> ${name}

== cards_${name}_saw
~ set card_sharp
"Up your left sleeve," you say. "It's the queen."

You hadn't seen that it was the queen. You just know that it would be. He takes her out and lays her on the table, face up.

"You always did," says Mr Gilpin, and then he's putting the cards away, fast, dropping some of them. "You'd always spot a thing like that, I should think. A sharp person like you."

! The first thing he said.

-> ${name}
`,
};
const CHOICE = {
  crane: '{alive.crane & !two_crane & !copy_crane} Sit with Crane',
  bram: '{alive.bram & !two_bram & !copy_bram} Sit with Bram',
  agnes: '{alive.agnes & !two_agnes & !copy_agnes} Sit with Penhallow',
  nettle: '{alive.nettle & !two_nettle & !copy_nettle} Sit with Nettle',
  tamsin: '{alive.tamsin & !two_tamsin} Sit with Miss Vale',
  copy: '{copied_in & !two_copy} Sit with the one who came back',
  cards: '{!two_cards} Play cards with Mr Gilpin',
  clamp: "{!clue.clamp} There's something digging into your neck",
};
// Time to sit with one person, then on to `next`. Cards and the seat don't take up that time.
export const hub = (name, next, intro, more = []) => {
  const who = ['crane', 'bram', 'agnes', 'nettle', ...more, 'cards', 'clamp'];
  return `
== ${name}
@art coach
{if ${name}_seen}
The lamp swings. The road goes on.
{else}
${intro}
~ set ${name}_seen
{end}

${who.map((k) => `* ${CHOICE[k]} -> ${k}_${name}`).join('\n')}
* Keep to yourself -> ${next}

== ${name}_on
+ Look out of the window -> ${next}
${who.map((k) => TALK[k](name)).join('')}`;
};

// What happened in episode one, coming back. Said once.
export const ECHO = `
{if taken_crane | taken_bram | taken_agnes | taken_nettle}
{if !echo_inn}
~ set echo_inn
---
There's a picture postcard on your seat. Nobody saw who put it there. It's of the Halfway Inn, with all its lamps lit, and in one of the windows somebody has inked a very small cross.

*Quite comfortable. They ask after you. Not tired yet.*

You know the handwriting. You put it in your inside pocket, and you keep a hand over it for a while.
---
{end}
{end}
{if let_go & !echo_paint}
~ set echo_paint
---
The blue paint under your fingernail has never dried. You hold it up to the lamp. You have to bring it very close.

There's somebody in there. They're the size of a grain of rice. They're waving, and they've been waving for some time, and you can see that their arm is getting tired.
---
{end}`;
export { MOURN };
