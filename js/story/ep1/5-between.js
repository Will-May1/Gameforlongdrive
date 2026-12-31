// SPOILERS. Scenes on the road between the stops.
import { MOURN } from './mourn.js';

// Offers a conversation with somebody you haven't sat with yet, then goes to \`next\`.
const sit = (name, next, alone) => `
== ${name}
@art coach
{if living=0}
-> ${alone}
{end}
{if living=1}
There's only one person to sit with. You both know it, and you both make an effort.
{else}
You could shut your eyes with the rest of them. Or you could sit with somebody for a while.
{end}

* {alive.crane & !sat_crane} Sit with Crane -> sit_crane_${name}
* {alive.bram & !sat_bram} Sit with Bram -> sit_bram_${name}
* {alive.agnes & !sat_agnes} Sit with Penhallow -> sit_agnes_${name}
* {alive.nettle & !sat_nettle} Sit with Nettle -> sit_nettle_${name}
* Keep to yourself -> ${next}

== sit_crane_${name}
@art crane
~ set sat_crane
Crane is writing in her little book, a list of names. She writes each one, and looks at it, and leaves a gap underneath.

"In case there's anything to add," she says. "There never is. I just don't like to crowd them."

---

"Did you save anybody?" you ask her.

"One, for certain. He was a horrible man. He'd be in the pub now." She smiles, and you see what she was like before the ninety beds. "I used to think it was unfair. Now I think about him all the time. I hope he's having a drink."

* I think you did your best -> sit_crane_${name}_kind
* Whose name is going in the last gap? -> sit_crane_${name}_gap

== sit_crane_${name}_kind
"Everybody does their best," says Crane. "It isn't a treatment."

But she turns to a clean page, and she writes something at the top of it, and this time she lets you see. It's *Patient unknown.* Underneath it says, *Kind.*

~ trust crane 2
-> ${next}

== sit_crane_${name}_gap
Her pencil stops.

"Do you know, I had been going to tell you something," she says. "I've had it ready for hours. And I find that if I say it, I'll have to have been right." She shuts the book. "Ask me when it's light."

~ trust crane 1
~ set crane_knows
-> ${next}

== sit_bram_${name}
@art bram
~ set sat_bram
Bram has a pack of cards with the sevens missing. He deals you a hand, and doesn't say what the game is.

"What's the first thing you remember?" he says. "Not here. Ever."

You try. You get lamplight, and a knee against yours.

---

"Mine's a crab," says Bram. "I'd got hold of a crab, and it had got hold of me, and neither of us would let go. My dad had to come and settle it." He lays down a card. "I think about that crab. I bet he told it differently."

He's cheating, very badly. He's cheating so that you'll win.

* Let him lose -> sit_bram_${name}_lose
* Cheat back -> sit_bram_${name}_cheat

== sit_bram_${name}_lose
You win four hands. He groans and swears, and slaps his forehead, and all the time he's watching you, to see whether it's working.

It is, a bit. You tell him so. He goes red to the ears.

~ trust bram 2
-> ${next}

== sit_bram_${name}_cheat
You take a card out of your sleeve. You don't know how it came to be there. Your hands do. They're very, very good at it.

Bram looks at the card, and at the sleeve.

"Well, now," he says softly. "So who were *you*, then?"

~ trust bram 1
~ set card_sharp
-> ${next}

== sit_agnes_${name}
@art agnes
~ set sat_agnes
"You may sit," says Mrs Penhallow, "if you don't sigh. Mr Penhallow was a great one for sighing."

You sit. You don't sigh. It isn't difficult. After a time she gives a small nod, as though you'd passed something.

---

"I shall ask you a thing," she says, "and I should like you to think before you speak. Suppose there was a drawer, and in it there was a paper with your name on, and everything that you had ever done. Would you open it?"

* Yes -> sit_agnes_${name}_yes
* No -> sit_agnes_${name}_no

== sit_agnes_${name}_yes
"Yes," says Mrs Penhallow. "I thought that you might. So did he."

She pats your hand, twice. She keeps her own there, a little longer than she needs to, and frowns. She rubs it on her skirt, as you would to warm it.

~ trust agnes 1
-> ${next}

== sit_agnes_${name}_no
"No," says Mrs Penhallow. "Nor would I. And I *know* what's in mine."

She gets a pin out of her hat, a long one with a jet head, and shows you where on a person's neck to put it. She's very thorough. It's the nicest anyone has been to you all night.

~ trust agnes 2
-> ${next}

== sit_nettle_${name}
@art nettle
~ set sat_nettle
Nettle is cleaning under her nails with a splinter of somebody's coffin.

"They're heavier, after," she says. She's not somebody who starts at the beginning. "Everyone says they'd be lighter, with the soul gone. They're not. It's because they've stopped helping."

---

You say that it must be a hard job for somebody her age.

"It's all right. It's quiet. You get to finish things." She looks at the splinter. "I watched everyone get on, you know. I always watch the springs, how far they go down. I like to guess."

* What was mine? -> sit_nettle_${name}_springs
* I'd like to hear about the job -> sit_nettle_${name}_job

== sit_nettle_${name}_springs
She thinks about whether to answer. You can see her thinking.

"You were already on," says Nettle. "When I got on. You were the first one here." She goes back to her nails. "You were sat up ever so straight."

~ trust nettle 1
~ set first_aboard
-> ${next}

== sit_nettle_${name}_job
She tells you. She tells you about clay, and chalk, and why you never dig facing the church. She tells you how to talk to the family. Nobody has asked her before, and it all comes out in the wrong order, and it's the best conversation you can remember having.

You can only remember about six. Still.

~ trust nettle 2
-> ${next}
`;

export default `
${sit('sit_two', 'orchard_arrive', 'alone_two')}
${sit('sit_three', 'hill', 'alone_three')}

== alone_two
You talk to the man under the sheet. You tell him about the toll house. You tell it quite well, you think. You leave a gap where he'd laugh.

The sheet goes in and out.

* Tell him you're sorry about the others -> alone_two_sorry
* Tell him a joke -> alone_two_joke

== alone_two_sorry
You say all their names, in the order they went. It's four names. It takes less time than you'd thought it would, so you say them again.
-> orchard_arrive

== alone_two_joke
You can't think of one. You find you know how they go, the shape of them, the bit where it turns. You just haven't got any to put in it.
-> orchard_arrive

== alone_three
You try all the other seats, one after another. You sit in each of them for a minute or two. From Crane's you can see the road. From Nettle's you can see everybody's boots.

From your own seat, you notice, you can't see very much. You'd put somebody there if you didn't need them to look out.

* Sit in the empty one -> alone_three_six
* Go back to your own -> hill

== alone_three_six
Seat six is still warm. You sit in it until it isn't. It takes about as long as you'd expect it to take, if you were the one making it cold.
-> hill

== passing
@art coach
~ recap You've left the orchard. The road is narrowing.
~ newstop
${MOURN}

There's a light on the road ahead, and it's coming towards you.

It hadn't struck you till now that nothing else ever has. You feel the coach pull over to make room.

* Lean out to see it -> passing_lean
* Sit back, out of the light -> passing_back

== passing_lean
You put your head out. The air's cold, and it smells of horses, and they aren't yours.

-> passing_near

== passing_back
You sit well back. The light comes in anyway, and goes along the seats one at a time.

-> passing_near

== passing_near
@art passing
It's another coach. It's green. It slows to a walk as it comes alongside, the way you do for a neighbour, until the two windows are level, and stop.

You could reach out and knock on the glass.

* Look in -> passing_look
* Put out the lamp -> passing_lamp

== passing_lamp
You pinch out the flame. It makes no difference. They've got a lamp in theirs, and it shines straight in, all over you.

-> passing_look

== passing_look
@art passing
A surgeon, with a bag on her lap. A big man with a flask. An old lady. A girl, with clay on her boots. They're all looking out at you with the same expression that you suppose you've got.

They look well. They look as if they've had a much better night.

---

In the far seat there's a gentleman with a neat beard, reading a newspaper. When he sees you, he takes his hat off, like someone you've met.

There's a woman in seat six. She has only one glove. She holds up her bare hand and lays it flat on the window. Her lips move.

{if clue.glove}
You've got the other glove in your pocket. You take it out, and hold it up. She starts to cry.
{end}

---

You look for yourself. You go along the seats twice. In your place, between the big man and the door, there's nobody at all.

{if alive.bram}
"Is that good?" Bram whispers. "Or is that bad?"
{end}

* Try to hear what she's saying -> passing_hear
* Pull down the blind -> passing_blind

== passing_hear
You lay your ear on the cold glass. It's a long way off, and it's very clear, like a voice coming down a pipe.

"He *paid* for you," she's saying. "He paid for you to be on it. Ask him what you were *for.*"

Then something gets hold of the back of her dress.

~ set asked_for
-> passing_fight

== passing_blind
You pull down the blind. There's a pause. Then, from the other side, very quietly, somebody begins to tap on it with one finger. It's quite patient.

It stops. It stops in the middle of a tap.

-> passing_fight

== passing_fight
The other coach rocks on its springs. All the lamps in it go out. You hear the door on the far side come open, and something that's been riding in there with them gets down, and walks around the back to you.

~ coach Get out and meet it

~ ordinary level=5 place=road

@art road
{if lost}
You wake with the wheels turning. There's no other coach. There's just the road, and your own lamps, and a smear on the outside of the window in the shape of a hand.
{else}
When you've finished with it, you look round for the other coach. There's only the road, and the hedge, and one line of wheel marks. They're yours.
{end}
-> hedge_lane

== hill
@art hill
~ recap The coach has stopped at the top of a long hill.
~ newstop

The coach climbs for a long time. Then it stops, and the coachman says, "Breathing space."

"The horses need one?"

"No," says the coachman.

---

You get out. It's the first time you've been able to see any distance at all. There's a sort of light that comes up off the ground, and it goes on, and on, and there's no edge to it.

There are hills. They're long, and they curve, all the same way, one behind another, evenly. You count eleven. Then you stop counting, because you've remembered where you've seen that shape. It was on a plate, with the meat gone.

* Look down at the road -> hill_road
* Look up -> hill_up

== hill_road
The road runs through the middle of it all. There are lights on the road. You take them for lamps in houses. They're moving.

They're coaches. There's one every half a mile or so, as far ahead as you can see, and as far behind. There must be thousands of them. They're all going at the same speed. They all stop, together, while you're watching, and wait, and go on.

-> hill_breath

== hill_up
There are no stars. There's something where stars would be. It's very high up, and it's wet, and here and there it catches the light. It goes over you from one side to the other in long folds.

As you're looking, a ripple starts at one end of it. You watch it all the way across. It takes about as long as it takes to say your prayers.

-> hill_breath

== hill_breath
The ground goes down.

It isn't much, a foot perhaps. It goes down gently, under all of you, with the hills, and the road, and the coaches. It stays there. Then it comes up again.

Nobody has fallen over. It's just that everything there is has breathed out.

---

{if alive.crane}
"Twice a minute," says Crane. She has her watch in her hand. Her voice is perfectly calm. "It's resting."
{end}
{if alive.nettle}
"The big one," says Nettle, quietly. She has the letter out. She's looking at it, and at the hills. "Oh, that's not *fair.* That's not a job for one person."
{end}
{if living=0}
You stand there for three of them. You find that you've been trying to do it at the same time. You find that you hadn't been doing it at all, until you thought of it.
{end}

It hasn't noticed you. You'd like to be able to say that you felt it notice. You could shout, you think, all night. You could shout for a thousand years, and you'd never be so much as an itch.

* Shout anyway -> hill_shout
* Get back in the coach -> hill_back

== hill_shout
You shout. You haven't got a name to shout, so it's only a noise.

It goes out over the hills. Nothing happens. Then, in the hedge, much closer to, something lifts its head.

~ set shouted
-> hill_fight

== hill_back
You turn round to go. There's something between you and the step. It's quite small. It must live here, you suppose, the way things live on a whale.

-> hill_fight

== hill_fight
~ coach Face it

~ ordinary level=6 place=road

@art hill
{if lost}
You wake up on your own seat. You can feel it now, through the floor. You don't suppose you'll ever stop feeling it. Down, and wait. And up.
{else}
You wipe your hands on the grass. You look at the grass. You decide not to do that again.
{end}

{if alive.bram}
"Nobody's to tell my mother about this," says Bram.
{end}
{if alive.agnes}
"Well," says Mrs Penhallow, "one did wonder." She gets back into the coach, and holds the door for the rest of you.
{end}
-> inn_arrive
`;
