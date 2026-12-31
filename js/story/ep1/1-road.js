// SPOILERS
export default `
== wake
@art coach
~ recap You've woken up in a coach full of strangers, at night, and it has stopped.

You wake because the coach has stopped.

For a while that is all there is. A lamp swings on its hook. Somebody's knee is against yours. It is very dark outside, and nobody is talking about it.

---

Seven seats. Five have people in them, counting you. One is empty.

In the last one, by the far door, something sits upright under a bedsheet.

"He was like that when I got on," says the big man opposite, because you're staring. "Dead, I mean. Seemed rude to move him."

* Where are we going? -> where
* Why have we stopped? -> stopped
* Look at your own hands -> hands

== where
"Harrowgate," says a tired woman with a surgeon's bag on her lap.

"Saltmere," says the big man, at the same moment.

"Low Carrow," says an old lady in black.

A girl in the corner, with clay on her boots, says, "The big one," and doesn't explain.

---

They look at one another. It is clearly the first time anybody has asked.

"This is the Harrowgate coach," the surgeon says slowly.

Nobody agrees with her.

You try to remember what you'd have said, and there's nothing there. Not a place. Not a name. It's like putting your foot down for a stair that isn't there.

-> knock

== stopped
"We stop," the big man says. "It's a thing we do. Then we go again."

"How long have you been on?"

He opens his mouth to tell you, and you watch him not be able to.

"Since dusk," says the old lady in black. She has a very small, very level voice. "One gets on at dusk."

---

"What time is it now?"

The surgeon has a watch pinned to her coat. She doesn't look at it. She has the air of someone who looked at it several times, earlier, and then made a decision.

You could tell them your name, to be polite. You reach for it. It's like putting your foot down for a stair that isn't there.

-> knock

== hands
They're clean. There's a callus where a pen would sit. You've no idea what you used to write.

You turn them over. You try for your name, casually, the way you'd check a pocket. It's like putting your foot down for a stair that isn't there.

---

"All right?" says the big man.

"I don't know who I am."

You had expected that to get more of a reaction. The surgeon looks at you for a moment, and then at the lamp. A girl in the corner with clay on her boots nods, as if you'd said it looked like rain.

-> knock

== knock
Two knocks on the roof. Everybody flinches except the girl.

"Something in the road," says the coachman, from above. His voice is flat and close, as if he were speaking into the wood. "One of you shift it."

Nobody moves. It becomes obvious, by degrees, that it's going to be you.

* Get down -> road_step
* Wait for somebody else to do it -> road_wait

== road_wait
You wait. The lamp swings. The old lady in black clears her throat.

The surgeon reaches across you, and opens the door on your side, and smiles.

-> road_step

== road_step
@art road
The step is wet. The road is wet. There are hedges, or something the height of hedges, and past the lamps there isn't anything at all.

It's cold enough that the others' breath is smoking up the coach window behind you.

You look for the part of yourself that would know what to do. You don't find it. But your hands seem to have an idea.

~ first

At first it's a sheep, lying across the ruts. Then it's eight sheep, packed close for warmth.

Then you bring the lamp round, and they have one mouth between them, and it's open.

---

It gets up on more legs than you want to count, and it stops.

It puts its head on one side. For a moment it seems honestly unsure about you, like a dog that can't place a smell.

Then it makes up its mind.

~ ordinary level=1 place=road only=flock

@art road
{if lost}
You're on your back on the coach floor. Your boots are still wet. The big man has you by the collar, and he's breathing hard.

"It got bored," he says. "I'd not count on that twice."
{else}
It lies down in the order it was put together, one piece at a time. The last part to stop is the mouth.

You drag it off the road by whichever legs come to hand. It's lighter than it should be, and it's warm all the way through.
{end}

---

@art coach
Inside, your forearm itches. You push up the sleeve.

There's a stroke on the skin, as long as your thumb, as red as if it had just been cut. It doesn't bleed. It isn't ink.

! One.

---

"That's just the Tally," says the big man. He shows you his own arm: a neat fence of red strokes, crossed off in fives. "It counts. You get stronger. Did nobody ever tell you about it?"

"Who's doing the counting?"

He laughs, and then sees that you mean it, and pulls his sleeve down.

---

The coach moves off without anyone giving the word.

~ recap You're on a coach at night with four strangers and a body. None of them agree where it's going.

There's a long dark road ahead, and there are people to talk to.

-> seats

== seats
@art coach
{if !talk1}
You've time to get to know them. Not all of them. The old lady's eyes are closing already, and then they aren't.
{else}
The lamp swings. The road goes on.
{end}

* {!talk3} Talk to the surgeon -> talk_crane
* {!talk3} Talk to the big man -> talk_bram
* {!talk3} Talk to the old lady -> talk_agnes
* {!talk3} Talk to the girl -> talk_nettle
* Look at the empty seat -> seat_six
+ {talk3} Look out of the window -> toll_arrive

== seat_six
Seat six is empty. You put your hand on it, for no good reason, and it's warm.

There's a glove down the side of the cushion. Left hand, brown leather, good stitching. That's warm too.

---

~ clue glove
"Whose is this?"

They look at the glove, and at the seat.

"There's always been the five of us," the surgeon says. She sounds quite certain. Then, not long afterwards, she moves her bag off the edge of seat six, as if to make room.

-> seats

== talked
{if talk2}
~ set talk3
{end}
{if talk1}
~ set talk2
{end}
~ set talk1
-> seats

== talk_crane
@art crane
"Ysolde Crane. Fever hospital, at Harrowgate. They sent for me." She already has two fingers on your wrist. "You took a knock out there. Look at the lamp, please. Not at me."

You look at the lamp. She counts under her breath.

---

She goes on counting for some time after she's stopped moving her lips.

"Slow," she says. She lets go, and wipes her fingers on her skirt.

* How slow? -> crane_slow
* I don't remember anything before the coach -> crane_truth
* You look tired -> crane_tired

== crane_slow
"Slow," she says again, pleasantly, and shuts her bag. The catch takes her two tries.

You have the impression that a question has been asked and answered, and that you weren't told either part.

~ trust crane -1
-> talked

== crane_truth
"Nothing at all?" She's interested, and then you can see her being careful about how interested she is.

"Sometimes that's a kindness," she says. "If it comes back, come and tell me first. Before the others. Will you do that?"

You say you will. She writes something in a small book, and doesn't show you.

~ trust crane 1
-> talked

== crane_tired
"There were forty beds," she says. "Then there were ninety, in the same room." She looks at her hands. "I sat down for a minute. I remember thinking I'd sit down for a minute, and then somebody had bought me a ticket."

"Who?"

"I assumed it was the hospital," Crane says, and frowns.

~ trust crane 1
~ set ticket
-> talked

== talk_bram
@art bram
"Bram Tolliver. Late of the Ninth Foot. Late for everything, my mother says." He's already unscrewing a flask. "Home to Saltmere. Get that down you. It took the varnish off my sergeant's table."

You drink. It might be water. It might be nothing. You hold it in your mouth and wait for it to taste of something.

---

He's watching you, ready to laugh at your face, and your face isn't doing anything.

"Well," he says, taking it back. "Hard case. All right."

* Tell him it's good -> bram_good
* Were you discharged? -> bram_discharged
* Who's the man under the sheet? -> bram_sheet

== bram_good
"It's terrible," he says, delighted. "It's absolutely terrible. You're a liar. I like that in a person, it's restful."

He tells you about Saltmere: the harbour, the smell of it, a girl who sold eels. He tells it well. He's told it a good many times, and you get the feeling it's to stop himself telling something else.

~ trust bram 1
-> talked

== bram_discharged
"Course I was." It comes quickly. "Honourable. I've a paper somewhere."

He pats his coat, on the left side, and something in there knocks against the buttons. It doesn't sound like paper. It sounds like iron.

"Somewhere," says Bram, and does up the coat.

~ trust bram -1
~ set iron
-> talked

== bram_sheet
"Never seen his face. I did think about looking." He turns the flask round in his hands. "You know when you know a thing's a bad idea, but you can't say why? It's like that. It's like your mum's told you not to."

He leans in. "Between us, though. He's not started to smell. And I've been around it. He should have, by now."

~ trust bram 1
-> talked

== talk_agnes
@art agnes
"Mrs Penhallow. Agnes, if we are still here at breakfast." She gives you two fingers to shake, in a black glove. "I am going to bury my husband."

"I'm sorry."

"It was a very well-attended service," says Mrs Penhallow. Then: "It will be."

* What did he die of? -> agnes_cause
* You must miss him -> agnes_miss
* What are you listening for? -> agnes_listen

== agnes_cause
"His supper," she says.

It's a while before you can tell whether you're supposed to smile. She watches you wonder. You think it's the first thing she's enjoyed all evening.

"You're easier company than you look," says Mrs Penhallow.

~ trust agnes 1
-> talked

== agnes_miss
"No," says Mrs Penhallow.

She turns to the window, where there's nothing to see. She has taken the comb out of her hair, and is holding it with the teeth outwards.

"People do say that, though, don't they. I expect it's kindly meant."

~ trust agnes -1
-> talked

== agnes_listen
Her eyes go to the roof, and come back.

"You're quick," she says. "I didn't expect anyone to be quick." She lowers her voice. "If there should be a knock, and it isn't the coachman, then nobody is at home. Do you understand me? No matter what it says it is."

~ trust agnes 1
~ set warned
-> talked

== talk_nettle
@art nettle
She doesn't give a name until you ask for it. "Nettle." She's nineteen or so. She has a gravedigger's shoulders, and is looking you up and down like somebody pricing a wardrobe.

"What are you, five foot nine? Ten?"

"I don't know."

"Nine and a half," says Nettle, with certainty. She writes it on her knee with a bit of chalk.

* Why do you want to know? -> nettle_why
* Who are you burying? -> nettle_who
* Can you teach me to use that spade? -> nettle_spade

== nettle_why
"Habit." She rubs it out with her thumb, but not very well. "I do it to everyone. I did him." She nods at the big man. "He's a two-man job."

She didn't chalk his down, though. You can see her other knee from here. There's nothing on it.

~ trust nettle 1
~ set chalk
-> talked

== nettle_who
"Don't know. Got a letter, got a ticket, got half up front. 'The big one.' I thought, right, big fella. Extra foot at the end." She shrugs. "Then I got on and there's one dead already, so I suppose that's him."

She looks at the sheet, unconvinced.

"He's not big, though," says Nettle.

~ trust nettle 1
~ set ticket
-> talked

== nettle_spade
"No."

"I only thought..."

"You'd hold it wrong, and I'd have to watch." But she moves her feet, so you can see it: the blade worn thin, the edge like a razor. "It's not for hitting. You can hit with it. It's for after."

~ trust nettle -1
-> talked
`;
