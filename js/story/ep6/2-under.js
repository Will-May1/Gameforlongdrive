// SPOILERS
import { meet, NAMES, COPIED } from './fetch.js';
import { MOURN, EVERY, ALL } from '../ep3/talk.js';
import { hub } from './talk.js';

// Kept at the inn, or gone into the paint. Not dead; only stopped.
const KEPT = {
  crane: `She's got her sleeves rolled up. She's gone round all of them, by the look of it, and done their feet.

"I kept telling them that I wasn't tired," says Crane. "I must have said it for *years.*" She looks up at you. Her face does something that you've not seen before. She lets it. "I'm so tired," she says. "Isn't it nice?"`,
  bram: `He's right down in the middle, with somebody's arms round his neck, and a child asleep on his boot.

"It wasn't the harbour," says Bram. "It was a *field.* You did say." He's had a long time to think about how he'd put it. "They've no jokes in there," he says. "They laugh at everything. It's horrible."`,
  agnes: `She's sitting very upright in the thick of it, with her hands folded, being held on to by forty people she hasn't been introduced to.

"He wasn't in it," says Mrs Penhallow. "I looked. I'd thought that it was what I wanted." She gives you two fingers to pull on. "It turns out that I'd have liked to have had somebody to *complain* to," she says.`,
  nettle: `All that you can see of her is a boot. You take hold of it.

"I've been trying to dig," says Nettle, when she's got her mouth clear. She's got blue paint up to the elbows. "It hasn't got any *down.* It's just the front. It's the worst place I've ever been." She holds on to your sleeve until you're both quite sure about it.`,
};
// Carried off in the Bearers' box.
const BOXED = {
  crane: `"I've been taking my own pulse," says Crane. She sits up in it. She looks extremely cross. "I got up to four million. I should like it *noted.*"`,
  bram: `"I was going to do the mirror," says Bram, blinking. "Only there wasn't one." He looks at the lid. There are nail-marks in it. In between the nail-marks somebody's scratched a small drawing of a boat.`,
  agnes: `"Thank you," says Mrs Penhallow. She lets you help her out. You hold out her hatpin, and she looks at it, and she looks at you, for exactly as long as you deserve. "You might have wiped it," she says.`,
  nettle: `"It's *six,*" says Nettle. It's the first thing that she says. She hasn't stopped being angry about it. "They did it at six. I *said.*" Then she gets hold of you round the middle, and doesn't say anything.`,
  tamsin: `"What's my name?" says somebody in the dark.

"Tamsin Vale," you say.

You can hear her crying. "They *all* forgot," says Miss Vale. "I'd started to." You say it again. You say it all the time that you're getting her out.`,
};

export default `
== inn_under
@art paint
~ newstop
~ recap You're under the Halfway Inn. Nobody who was kept there is dead.
The third spit's all roots. They're pink, and as thick as your leg. You've seen the top of these before. They were going in under forty tables, and tapping along to a tune.

It's the Halfway, from underneath.

There's a big square of canvas, nailed on to a frame. It's got a light behind it. You can see the brush strokes, back to front. There's the field, and the gate, and a bird like a tick. From this side it's only sacking. There are people pressed up against it, from in there, as flat as leaves.

{if let_go}
There's one by the gate, sitting down. It's got its elbows on its knees. When you hold up the lamp, it lifts its head.
{end}

~ clue kept
They're not dead. You can see them breathe. They only stopped.

~ coach Get down

@art paint
One of the roots has got hold of the wheel. It's trying to give it something to eat.

~ ordinary level=27 place=under

@art paint
{if lost}
You wake up tucked in under a root, with a napkin on. Somebody's cut up your food.
{else}
It lets go. From up above, somewhere, there's a cheer, and then a small, puzzled silence.
{end}

+ Go in under the roots -> holders_meet

== holders_meet
@art c_holders
~ recap The Holders-On won't let anybody go.
It's arms.

It's everybody who ever said that they'd just stop for the one night. They've all got hold of each other. They're so afraid somebody'll go that they've gone round, and round, and round. There are people in the middle who haven't seen a face in a hundred years. It's as big as a barn, and it's rocking.

"There you are," they say. There are so many of them that it's only a hum. "Come in out of it. You don't want to go out *there.* You'll stop until it's light, won't you?"

{if kept.crane | kept.bram | kept.agnes | kept.nettle}
Someone has said your name in there, quite near the outside. It isn't a name. It's "Oh!"
{end}

---

"It isn't going to *get* light," you say. "Not while you do that."

"Don't let's talk about it," they say. An arm has come round your shoulders. It's lovely and warm. It's got another arm holding on to it.

-> holders_ask

== holders_ask
~ confront holders right=notyet

@art c_holders
{if right}
-> holders_talk
{end}
{if wrong}
"You tell us about it in the morning," they say. They give you a squeeze.
{end}
{if quiet}
"That's right," they say. "You just sit quiet." There's another arm.
{end}
-> holders_fight

== holders_talk
@art c_holders
"I know what you said," you tell them. "At the end. I've seen it written up. You all said it."

The rocking slows down.

"You said, 'Not yet.' And it *heard* you. It's got nobody else to talk to. It thought that it was being asked. So it's waiting." You can feel all of the arms listening. "It's stood there with its coat on," you say. "It's waiting for one of you to say 'All right.'"

It's the longest that anyone in there has gone without saying "Stay."

---

"Is it time?" says somebody small.

"Yes," you say.

"Oh, *good,*" they say. "My arms are killing me."

It comes undone. It takes ages. Everyone's got to find out which hands are theirs. They stand about, rubbing their elbows, and looking at one another. "You're much *older* than I thought," says one. They begin to go off, in ones and twos, with their coats over their arms, and it's dark where they're going, and they don't mind it.

! That counts.

---

~ set holders_settled
~ xp 128
~ item shawl
@art paint
Somebody's left you a shawl. Where they were, there's a wide, warm, trodden place.
-> holders_after

== holders_fight
"*Stay,*" they say, and all the arms shut.

~ major holders place=under

@art paint
{if lost}
-> holders_lost
{end}
It comes undone all at once, like knitting. There are a great many people sitting on the ground, looking at their own hands. They've got nobody to hold on to. One or two of them try it with themselves.

"It's cold," says somebody.

"Yes," you say.

They think about it. It seems to be all right. It's only cold.
-> holders_after

== holders_lost
{if kept.crane | kept.bram | kept.agnes | kept.nettle}
~ set still_kept
You wake up outside it. You've been put out, quite gently, like a cat.

There's one arm sticking out near the edge. You know the sleeve. You get hold of the hand. It holds on, very hard. Then it lets go. It gives you a push.

*Go on,* it means. You stand there for a bit. It does it again.
-> holders_after
{end}
{if living}
~ takeleast holders
You wake up outside it. You've been put out, quite gently, like a cat. You count the coats, and there's one too many.

There's a new pair of boots near the outside of it. You can see a bit of a face. It has its eyes shut. "It's only for a minute," somebody's saying, in a voice that you know. "I'll catch you up. I'm just going to get *warm.*"
{else}
You wake up outside it. You've been put out, quite gently, like a cat. It can tell that there's no use in it. You aren't warm, and there's nobody who'd miss you.

"Shut the door after you," they say.
{end}
-> holders_after

== holders_after
{if holders_settled | won}
~ set holders_open
{end}
{if holders_open}
The light's gone out behind the canvas. It wasn't up to much. You can see better without it.
{else}
The light's still on behind the canvas. It's always going to be about to be morning.
{end}

${COPIED.map((id) => `+ {holders_open & kept.${id}} There's one who hasn't gone off with the others -> kept_${id}`).join('\n')}
+ {!holders_open | !kept.crane & !kept.bram & !kept.agnes & !kept.nettle} Get back in the coach -> clay

${COPIED.map((id) => `== kept_${id}
@art ${id}
${KEPT[id]}

{if alive.${id}}
Somebody's come up behind you with a lamp. They've stopped.

+ Turn round -> meet_${id}_roots
{else}
~ revive ${id}
~ unset taken_${id}
! That counts.

+ Hold on to one another -> holders_after
{end}
${meet(id, 'roots', 'holders_after')}`).join('\n')}

== clay
@art coach
~ recap You're going down past the roots of the inn.
You've got the door shut, and you're going again, when somebody knocks on it. It's very civil. It's got a tray.

"You've not *paid,*" it says.

~ ordinary level=27 place=deep

@art coach
{if lost}
You wake up on the floor of the coach, with a bill pinned to you. It's nine hundred years, with breakfasts.
{else}
You leave it what you've got in your pockets. It isn't much. It bites one of the buttons, to see.
{end}

+ Go on down -> clay_quiet

== clay_quiet
@art hole
~ recap It's four spits down. It's clay. It's very quiet.
The fourth one's clay.

It's blue, and there's nothing in it. There aren't any roots. It shuts up behind you as you go. The wheels don't make a noise. Someone drops a button, and you all hear it, and look round.

You hadn't known how much noise there's always been. It's been wind, and wheels, and breath. It doesn't get down here.

---

There's a light coming the other way.

@art c_bearers
It's six men, with one shoulder. They're carrying their box. They've been going round and round in the clay, looking for somewhere to put it. They've worn a passage.

"Unclaimed," says the front one. He says it like somebody talking in his sleep.

{if boxed.crane | boxed.bram | boxed.agnes | boxed.nettle | boxed.tamsin}
There's somebody inside it, knocking. It's slow. It's only so as to have something to do.

* That's mine. I'm claiming it -> clay_claim
{else}
"I don't suppose," says the one at the back, "that there's *anybody?*"

* You could put it down here -> clay_down
{end}

== clay_claim
"In person?" say the Bearers.

"Yes."

"*Aloud?*"

You say it so that it comes back to you off the clay. It's the loudest thing that's ever happened down here. They look so relieved that they nearly drop it.

! That counts.

They put it on the ground. They get the lid up.

${ALL.map((id) => `{if boxed.${id}}
~ revive ${id}
~ set back_${id}
${BOXED[id]}
{end}`).join('\n')}

"We'd have come to the *door,*" says the front one, to nobody in particular. "Only nobody ever left a card."

+ Help carry the empty one -> clay_shout

== clay_down
"*Here?*" they say. They look at the ground. They've never been told that they could.

They do it very slowly. They bend their knees. The box touches the clay, and stops, and there's a gap between it and them. You can see them find out about the gap. One of them moves his arm. It's just his. It doesn't take anybody else's with it.

"Well, I'll be blowed," he says. "It's *empty.*"

They all have a sit-down on the lid.

! That counts.

+ Sit down with them -> clay_shout

== clay_shout
@art hole
{if shouted}
It's so quiet that you hear it a long way off. It's coming down through the clay after you. It's been right round the hills, and under the sea, and in at one end of the hospital and out at the other.

It's your shout. It's the one that you gave on the hill, on the first night, before you had a name to put in it.
{else}
It's so quiet that somebody ought to say something. You shout. You don't know why. You never have.

It comes back before you've shut your mouth. It sounds as though it had been waiting in there for years, for somebody to start it off.
{end}

---

It's got bigger. Everybody who's heard it has put a bit in. There are women in it, and there's a choir. There's somebody selling eels. There are ninety people who can't lift their heads. *Hello?* it says. *Hello? Is anybody there? Is one of you mine?*

You've heard it asked before, and you didn't know what to say.

~ clue shout
* Yes -> clay_yes
* All of you, I think -> clay_yes

== clay_yes
It stops.

It's quite sudden. It's like when a baby's been crying in the next house, all night, and somebody goes in. The whole of the clay lets go a little. You feel it in your teeth.

Something else has heard you, too. It's been asleep down here since before there were hills. It would like to know what all the noise is.

~ ordinary level=27 place=deep

@art hole
{if lost}
You wake up with your face pressed into the clay. You peel it off. It's made a very good likeness. You turn it round, so that it's looking the way you're going.
{else}
It goes back to sleep, for good this time. You pull the clay up over it.
{end}
${MOURN}
+ Go on down -> roofs

== roofs
@art coaches
~ newstop
~ recap It's five spits down. It's all the other nights.
There's a bang, and the wheels stop.

The fifth spit isn't earth. It's roofs.

It's green coaches. They're nose to tail, and side by side, and one on top of another. They go off in every direction, as far as the lamp does. They're packed in like the bricks in a wall. They've all got moss on. In every window, in every one of them, there's a light.

~ coach Climb down

@art coaches
There's no way round. You open the door in the roof of the first one, and let yourself down into it. "Excuse me," you say.

They move their knees for you. There are seven of them. You know all of their faces.

* Go through -> roofs_in

== roofs_in
@art coach
"Is it morning?" says Bram. He's got more hair.

"Nearly," you say. You open the door in the floor.

In the next one they're all playing cards. In the next there's just Crane, by herself, with her mouth open, asleep. In the next one it's early. They're still being polite. There's somebody at the end with a clean collar on, sat up ever so straight, with nobody in it at all. You step across its knees.

You do that a great many times.

---

{if living<=4}
You see the ones that you lost. Of course you do. They're in all of them. They look up, and they see somebody going by with a lamp. One of them waves. You can't have them. It isn't their night. But you put your hand on the glass, and they put theirs on the other side of it, and it's warm.
{if cut_out}
There's one who waves to you as if they knew you very well. You wave back. You've no idea who it is. You see them see it.
{end}
{else}
The ones you've brought with you are coming down behind you, holding on to each other's coats. They meet themselves on every seat. "Don't get up," they say. Nobody can think what else there is to say.
{end}

You start to count the empty seats. It's a habit. You go on through a hundred of them, and through a hundred more.

There aren't any.

~ clue lamps
He'd thought it was all rubbed out. It's all here. It's just that nobody had ever come down and looked.

There's a scratching overhead. Not everything that's got into the coaches ever had a ticket.

~ ordinary level=27 place=deep

@art coaches
{if lost}
You wake up on a seat in somebody else's night. They've dealt you in.
{else}
"Thank you," says the whole of the row, one coach after another, until it's too far off to hear.
{end}

+ Open the last door -> hob_meet

== hob_meet
@art c_hob
~ recap Hob won't go any further. He never has.
You come out at the bottom, and there's a coach in the way.

It's yours. He's got it there ahead of you, somehow. He's pulled it right across the way down, and he's up on the box, with his back to you, and with his collar up. The reins have come out of his sleeves. They've gone all round it, in and out of the wheels.

"That's far enough," says Hob.

You've never heard him say it. You'd not thought that he could.

---

"You'll go down there," he says, "and it'll be round the *front.* There's nobody been round the front. I can't have it. I can't have you go down there and look, and come back up, and look at *me.*"

"It's only a face," you say.

"It isn't, though, is it?" says Hob. The whole coach is shaking. "I'll take you up again. I'll take you all round. It's a lovely road, if you don't look. I'll never put you down. I've not lost anyone since I stopped *counting.*"

-> hob_ask

== hob_ask
~ confront hob right=lamps

@art c_hob
{if right}
-> hob_talk
{end}
{if wrong}
"That's very kind," says Hob. He isn't listening. The reins have gone tight.
{end}
{if quiet}
"There," says Hob. "Nobody say anything. That's the best way."
{end}
-> hob_fight

== hob_talk
@art c_hob
"You said that you'd never looked," you tell him. "To see if they're still in there. I have. I've just come down through all of it."

He doesn't say a word.

"There isn't an empty seat," you say. "I counted. There's somebody in every one. There was one that was a *very* old one. It was right down at the bottom. It had a carter in it, and there was a little lad on his knee, holding the whip."

Something has gone wrong with the capes. They've come down round his ears.

"Was he warm enough?" says Hob.

* Go and see -> hob_turn

== hob_turn
@art hobfront
He turns round.

It takes him a long time. You can hear it creak. He's never done it. He keeps stopping. You hold up the lamp for him.

It's just a hollow. It goes in from the brim of the hat to the belt, like the inside of a mould. It's got rain in. It's not a bit frightening. It looks like something that somebody had put down a long time ago, and had meant to come back for.

You look at it. You go on looking at it, right in the middle, for as long as it takes. It's only manners.

---

It might be the lamp.

There's a sort of an edge there. You'd have said that it was a chin. You keep on looking. It comes up slowly, the way that one of Miss Vale's plates does, from the outside in. It's a big, plain, anxious sort of face. It's got two eyebrows. There's a nose.

The nose twitches.

Hob sneezes.

It's enormous. All of the horses jump. He sits there with his mouth open. It's got a *mouth.* "Well, I never," says Hob, and he puts up a sleeve, and there's a hand in it, and he feels all round his own face, very carefully, like somebody who's been left a house.

+ Bless you -> hob_bless

== hob_bless
@art hobfront
"Thank you," says Hob. He's got a big, slow smile. It's never been used. "I've *missed* that."

! That counts.

---

~ set hob_down
~ set hob_done
~ xp 136
~ item crop
"I'd like to get *in,*" says Hob. "If it's all the same to you. I've never been in it."

He climbs down. He opens the door, and he takes off his hat, and stoops. You hear them all move up.
-> hob_after

== hob_fight
@art c_hob
"*Hold tight,*" says Hob, and the whole thing goes off like a gun.

~ major hob place=deep

~ set hob_done
@art c_hob
{if lost}
You wake up on the seat. The road's going by. There's a hedge, and there's a gate. It's just as if you'd never been anywhere.

It slows down. It stops.

"It's no use," says Hob. He's crying. You'd wondered how he'd do it. It comes out of his cuffs. "I'd only go round again. I'd know that you knew." You hear him climb down off the box. You hear the horses turning. "I'll stop here," he says. "I'd be obliged if you didn't look."
{else}
~ set hob_won
It turns over. It does it with a click.

You get up off the ground. The wheels are going round. There's a big coat lying in the road, and a tall hat. They're both quite empty. You fold up the one, and you put the other on top. The reins have come out by the root. They let go of the wheels one after another, and they lie down flat, like something that's been let off.

The horses haven't run away. They stand there and shiver, on all their knees. They look at you to see who's going to be cross.
{end}
-> hob_after

== hob_after
@art coach
{if !hob_down}
You put the lamp back on its hook. There's nobody on the box. "Walk on," you say, out of the window, not very loud. They look at one another. They do.
{end}

+ Shut the door -> carriage_last

${hub('carriage_last', 'six_deep', `{if hob_down}
Hob's got the seat by the window. He's holding his hat on his knees. He keeps looking at everybody, one after another, and then going back to the beginning. "It's *full,*" he says to you in a whisper.
{else}
There isn't anyone driving. You can feel it, like a step that's not there. It goes on down all the same.
{end}`, EVERY)}
`;
