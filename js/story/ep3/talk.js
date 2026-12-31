// SPOILERS. Conversations on the road to Low Carrow and in it.
import { hubs } from '../talk.js';
import { MOURN } from '../ep2/mourn.js';

export { MOURN };
// Tamsin was never in the other coach's copy of us, so there was only ever one of her.
export const COPIED = ['crane', 'bram', 'agnes', 'nettle'];
const talk = {
  crane: (n) => `
== crane_${n}
@art crane
~ set three_crane
"I've been thinking about my tea," says Crane.

She has her bag open on her knees. She's been folding the same clean cloth for some time.

"There was a step, round the back, where the laundry went out. I sat down on it for a minute. I had a cup of tea with me. It was just getting dark. I'd have got up again. I'd like you to know that. I would have got up again."

* I know you would -> crane_${n}_know
* Did you finish the tea? -> crane_${n}_tea
* {!told_crane} It's me. I'm the one on the list -> crane_${n}_tell

== crane_${n}_know
~ trust crane 2
"Do you?" She looks at you to see if you're only being nice. You aren't. You don't seem to have the knack of it.

"Well," says Crane. "That's one of us." But she shuts the bag, and she leaves her hands lying on top of it, and for a mile or so they don't do anything at all.
-> ${n}_on

== crane_${n}_tea
~ trust crane 1
"It was hot when I sat down. I remember, because I burned my mouth." She stops folding. "Then I looked, and it had a skin on it. And I looked again, and it had moss."

She thinks about that, quite calmly, like somebody finding a lump.

"I was only waiting for the coach," she says. "I thought that it was late."
-> ${n}_on

== crane_${n}_tell
~ set told_crane
~ trust crane 1
"Yes," says Crane. "Seat one. I took your pulse. I said *slow.*" She goes on folding. "I wondered when you'd come and tell me. I did ask you to. You're only about a hundred miles late."

She pats the seat. You sit down next to her, and after a while she takes your wrist again. She isn't counting. She's just got hold of it.
-> ${n}_on
`,
  bram: (n) => `
== bram_${n}
@art bram
~ set three_bram
"You'd like my mother," says Bram. "She'd have you sat down with a plate in front of you before you'd got your hat off. 'Late for everything,' she says. She says it every time I come in. 'Late for everything, wipe your feet.'"

He's smiling. He's told you that one before. It strikes you that he's told you it in exactly the same words.

* What else does she say? -> bram_${n}_else
* Tell me about the eel girl again -> bram_${n}_eel
* {!told_bram} Bram, I'm dead -> bram_${n}_tell

== bram_${n}_else
"Oh, all sorts," says Bram.

You wait. He opens his mouth. You can see him go along the shelf for one, and there's a gap, and another gap.

"All sorts," he says again. He looks out of the window. "It's been a while, that's all it is. She'll have some new ones."
~ trust bram 1
-> ${n}_on

== bram_${n}_eel
"She had this bucket," says Bram, and he's off.

You know it by heart. There's the bucket, and the wet step, and what she said to the bishop. You laugh in the right places. He knows you know it. You can see that it's doing him good all the same, like somebody warming his hands at a picture of a fire.
~ trust bram 2
-> ${n}_on

== bram_${n}_tell
~ set told_bram
~ trust bram 2
{if fooled_bram}
"Yeah," says Bram. "I know. You licked your thumb. I thought, if that's what they want me to think, I'll think it." He digs you in the ribs with his elbow, and then you can see him wondering if he ought to have.
{else}
"Yeah," says Bram. "I know. Everybody had a go on my mirror but you." He digs you in the ribs with his elbow, and then you can see him wondering if he ought to have.
{end}

"You all right, though?" he says. "In yourself?"

Nobody's asked you that before. You think it over carefully. You tell him that you believe you might be.
-> ${n}_on
`,
  agnes: (n) => `
== agnes_${n}
@art agnes
~ set three_agnes
Mrs Penhallow is getting ready. She has a clothes brush, and she's doing her skirt, in short hard strokes, all in one direction.

"I've never minded his being dead," she says. "I should like that to be understood. What I've minded is that he sat there and looked at me, and picked up his spoon. I've wanted to ask him about it for eleven years. One can't, through a door."

* What will you say to people? -> agnes_${n}_say
* Would you do it again? -> agnes_${n}_again
* {!told_agnes} I ought to tell you what I am -> agnes_${n}_tell

== agnes_${n}_say
"I shan't say anything. They'll say that they're sorry, and I shall say thank you. It's like tennis." She holds up the brush. "Do my back, would you? One can never reach. I always had to ask *him.*"

You do her back. You're careful to go all in one direction.
~ trust agnes 2
-> ${n}_on

== agnes_${n}_again
The brush stops.

"There's a drawer," says Mrs Penhallow. "In the bedroom, on the left. I expect that you'll look in it. You're that sort, I've always thought so. You might tell me, when you have."

She doesn't sound angry. She sounds as if she'd like a second opinion.
~ trust agnes 1
~ set drawer
-> ${n}_on

== agnes_${n}_tell
~ set told_agnes
~ trust agnes 2
You tell her. She goes on brushing until you've finished.

"My dear," says Mrs Penhallow, "I have been waiting for you to bring it up. One doesn't like to say. It's like spinach in the teeth." She turns you round by the shoulder, and starts on your collar. "There. If one's going to be the deceased, one can at least be *tidy.*"
-> ${n}_on
`,
  nettle: (n) => `
== nettle_${n}
@art nettle
~ set three_nettle
"You know what the worst bit is?" says Nettle. "It's not the box. It's not when they throw the dirt in. It's after. They all go home for their ham, and there's still a big heap at the side. That's me, that is. I put that back."

She's sharpening the spade. She does it by ear.

"It's got to be every bit. If there's any left over, it isn't finished. It's only a hole with somebody in it."

* What happens if it isn't finished? -> nettle_${n}_not
* That sounds lonely -> nettle_${n}_lonely
* {!told_nettle} Would you do mine? -> nettle_${n}_tell

== nettle_${n}_not
"I don't know. I always finish." She holds the edge up to the lamp. "My old boss left one once. It was raining. He said he'd do it in the morning."

"And did he?"

"There's always something *leaning* on it, that one," says Nettle. "When you go past. You feel you ought to stop."
~ trust nettle 1
~ set left_open
-> ${n}_on

== nettle_${n}_lonely
"No," says Nettle, surprised. "There's two of you."
~ trust nettle 2
-> ${n}_on

== nettle_${n}_tell
~ set told_nettle
~ trust nettle 2
"Course I'd do yours," says Nettle. "I've *got* yours. I've had it drawn up since the first night."

She turns to the page, to show you. She's gone over the lines so often that they've come through on the other side. She has put in a little window, down at the bottom.

"There's no need for that," she says. "I just thought you'd like it."
-> ${n}_on
`,
  tamsin: (n) => `
== tamsin_${n}
@art tamsin
~ set three_tamsin
"What's my name?" says Miss Vale.

She does this now, every few miles. You turn round to look at her. There's a moment, before you do, when you couldn't have said that there was anybody in seat six.

* Tamsin Vale -> tamsin_${n}_name
* What happens if I don't say it? -> tamsin_${n}_dont
* {!told_tamsin} Do you know whose portrait it was? -> tamsin_${n}_tell

== tamsin_${n}_name
"Thank you," she says. She writes it on the back of her hand, under the last one. She's got as far as her elbow.

"It isn't that I think you'll forget," says Miss Vale. "Everybody forgets. That's my whole trade. It's just that I felt it *happen,* you see. I was reaching down for my glove, and I felt them all stop."
~ trust tamsin 2
-> ${n}_on

== tamsin_${n}_dont
"I don't know," says Miss Vale. "I think I'd be all right for a bit."

You look at her for the whole of the next mile. You don't blink. You've no need to. By the end of it she's stopped gripping the seat.
~ trust tamsin 1
-> ${n}_on

== tamsin_${n}_tell
~ set told_tamsin
~ trust tamsin 2
"Yours," she says. "Well, it's your *coat.*" She has her head on one side. "I did two, you know. You always do two. The second one's spoiled. There's a blur. I've not shown him."

"What sort of blur?"

Miss Vale starts to say, and changes her mind. "It'll be the plate," she says.
-> ${n}_on
`,
  copy: (n) => `
== copy_${n}
@art coach
~ set three_copy
Somebody who used to be dead has moved up, to make room for you.

"Do they seem a bit quiet to you?" you're told, in a whisper. "I've said some things that were quite funny. I know they were, because I've said them before."

* I laughed -> copy_${n}_laughed
* They're still getting used to you -> copy_${n}_used

== copy_${n}_laughed
"You did," you're told. "You did, didn't you? You're the only one." The left hand takes hold of yours, and gives it a shake, up and down, as if you had both just been introduced.
~ set copy_welcome
-> ${n}_on

== copy_${n}_used
"But they've known me for *ages,*" says whoever it is. Then, a good deal later, looking down at both hands, turning them over: "Haven't they?"
-> ${n}_on
`,
  tries: (n) => `
== tries_${n}
@art gilpin
~ set three_tries
"How many times have you done this?" you ask him.

"I only count the good ones," says Mr Gilpin.

"How many good ones?"

He looks in his hat. You think he's really working it out.

"There was one where we got as far as the hospital," he says. "I had a very nice widow, that time. She used to share her sandwiches." He turns the hat round by the brim. "It's always the same road, you see, and it's always getting dark. One doesn't like to keep a diary."

~ clue tries
* What happened to them? -> tries_${n}_them
* Leave him be -> ${n}

== tries_${n}_them
"They got on," says Mr Gilpin, "and then I got off."

! Yes.

He's quite cross about it. "I *do* always send a wreath," he says.
-> ${n}
`,
};
const choice = {
  crane: '{alive.crane & !three_crane & !copy_crane} Sit with Crane',
  bram: '{alive.bram & !three_bram & !copy_bram} Sit with Bram',
  agnes: '{alive.agnes & !three_agnes & !copy_agnes} Sit with Penhallow',
  nettle: '{alive.nettle & !three_nettle & !copy_nettle} Sit with Nettle',
  tamsin: '{alive.tamsin & !three_tamsin} Sit with Miss Vale',
  copy: `{${COPIED.map((id) => `copy_${id} & alive.${id} & !three_copy`).join(' | ')}} Sit with the one who came back`,
  tries: '{!three_tries} Ask Mr Gilpin how often he does this',
};
export const hub = hubs({ talk, choice, free: ['tries'] });
export const ALL = ['crane', 'bram', 'agnes', 'nettle', 'tamsin'];
export const NAMES = { crane: 'Crane', bram: 'Bram', agnes: 'Mrs Penhallow', nettle: 'Nettle', tamsin: 'Miss Vale' };
export const EVERY = ['crane', 'bram', 'agnes', 'nettle', 'tamsin', 'copy'];

// People who were lost but aren't dead go on writing.
export const ECHO = `
{if kept.crane | kept.bram | kept.agnes | kept.nettle | kept.tamsin}
{if !echo_inn_two}
~ set echo_inn_two
---
{if let_go}
You hold your fingernail up to the lamp. There's a grain of blue left in it. The figure in there has stopped waving, and has sat down. It's put its elbows on its knees. It looks like anybody waiting for a coach.
{else}
There's another postcard on your seat. It's of the taproom, and everybody in the picture is looking at the camera. *They have given me the good room,* it says, in writing you know. *It has a window. I don't look out of it.*

It isn't signed. Under that, very small, as if somebody had been standing over them: *Still not tired.*
{end}
---
{end}
{end}`;
