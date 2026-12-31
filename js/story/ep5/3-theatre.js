// SPOILERS
import { hub } from './talk.js';
import { EVERY } from '../ep3/talk.js';
export default `
== theatre_arrive
@art theatre
~ newstop
~ recap The Consultant would like to have a look at you.

It's a round room. There are benches going up on every side, for people to watch from. In the middle there's a table, with a drain, under a big white light. It's so bright that it hums. There isn't a shadow in the place, except for the one that you've brought in.

It's *cleaner* than anywhere you've been. There isn't a speck. It's as though somebody had gone round and taken out everything that didn't matter.

There are people on the benches. They're all in white. They've got their notebooks out. They don't seem to have anything over the collar, but they're paying very close attention.

---

One of them has come down from the benches, to get you ready. It's got a sponge.

~ ordinary level=23 place=theatre

@art theatre
{if lost}
You wake up on the table. You're very clean. You've been shaved, in one or two places where you hadn't anything to shave.
{else}
There's a splash on the floor. Somebody tuts. It's the first untidy thing in here for a hundred years.
{end}

+ Look round for the doctor -> theatre_doctor

== theatre_doctor
@art c_consultant
He's drying his hands. He does each of the fingers. There are more of them than you'd expected, but they're beautifully kept.

"Ah," says the Consultant. "Now, *you're* the one that I've been hearing about. Hop up."

He has a grey beard, and a good coat, and half-moon spectacles. He's got a voice like a warm bath. You want to do what he says. You're sitting on the table before you've thought about it.

"And how long have we had this?" says the Consultant.

* Had what? -> theatre_what

== theatre_what
@art c_consultant
"*This,*" he says. He moves one finger round in the air. It takes in your face, and your coat, and the way that you're holding your own elbow. "The *I.* 'I think.' 'I'd rather.' 'I'm sorry.'" He pulls down your eyelid, and has a look. "One sees it from time to time. A bit gets separated. It gets in among them, and it's warm, and it picks things up."

He looks at your tongue.

"You've caught it off *them,*" says the Consultant. "You've come out in a person."

---

{if living}
You can see the door from here. They've all got their faces up against the glass.
{end}

"It's quite treatable," says the Consultant. "I'm not a butcher. It comes away in one piece, at this stage. You wouldn't miss it. There'd be no *you* to miss it, don't you see? You'd just go home."

~ clue cure
You can feel home. It's under the floor. It's warm, and it goes up and down, and nobody in it has ever once been lonely.

"It must *hurt* so," he says. He's really sorry for you. You can tell. He's looking at the inside of your arm.

* It does -> theatre_does
* Not all the time -> theatre_does

== theatre_does
@art c_consultant
"Well, there we are, then," says the Consultant.

{if clue.second}
You think of a square of light. It was only for a moment. You turned your head.
{end}

He picks something out of the tray. It's very thin.

"I'll tell you what we might do," he says. "We needn't take it all. We could have just the *worst* of it out. There'll be one bit that's causing the trouble. There always is. You'd be surprised how much lighter you'll feel."

* What would you take? -> theatre_worst

== theatre_worst
@art c_consultant
He puts one finger on your chest. He knows just where.

It's not a pain. It's a list. It's the ones you lost, and the ones you left, and what they said. It's a hand that let go of yours. You carry it all the time. It's got so that you walk a bit to one side.

"That," says the Consultant. "Two minutes. I'd do it as a favour."

+ {wounded} Let him take that -> theatre_cure
+ I'd rather have it -> theatre_keep

== theatre_keep
~ set kept_it
"I'd rather have it," you say.

Up on the benches every pencil stops.

"I beg your pardon?" says the Consultant.

"It's mine," you say. You feel about for how to put it. "It's what they're *in.*"

! Yes.

! Yes. Yes.

He looks at you over his spectacles, for a long time. "Oh, my dear," he says. "It's gone to the *bone.*"
-> theatre_fight

== theatre_cure
~ set took_cure
~ mend
@art c_consultant
It doesn't hurt. It's like having a splinter out. He holds it up in the tweezers, to the light. It's grey. It's about as big as a milk tooth, and it's crying.

He drops it in a dish.

You do feel lighter. You feel *much* better. You go to think about whoever it was, and there's a smooth place there. You go round the edge of it, a time or two. You can't make out how big it is.

---

"There," says the Consultant. "Now, wasn't that nice?"

It was. It was lovely. You look at your arm. There's a gap in it, about as wide as a finger. All the marks on either side are leaning in to look.

"So we'll just whip out the *rest,*" says the Consultant.

* No -> theatre_no

== theatre_no
You get down off the table.

"I don't know what you took," you say, "and I want it *back.*"

He's put his hand over the dish. "It's gone in the incinerator," says the Consultant. Your arm calls him a liar. The dish is still crying.
-> theatre_fight

== theatre_fight
@art c_consultant
"I'm afraid that this is the *illness* talking," says the Consultant. He nods to somebody behind you. "Do try not to struggle. And I'd leave *that* alone, if I were you."

~ major consultant place=theatre

{if lost}
-> theatre_lost
{else}
-> theatre_won
{end}

== theatre_won
@art theatre
~ item cape
He comes apart very cleanly. There isn't anyone in there. There's a coat, and a beard, and a lot of beautiful hands. They finish off drying one another, and they fold themselves up.

"You'll have it for *life,*" says the voice. It isn't a threat. It's only a prognosis.

Then the benches start. You think that it's rain. It's applause. They haven't anything to do it with but notebooks.

{if took_cure}
You tip up the dish. You put it back, whatever it is. You just swallow it. It goes down like a stone, and it hurts all the way, and you know who they were.

You have to sit down on the edge of the table for a while.

! Better.
{else}
You put your shirt on. You do up the buttons. Your hands are shaking. They've never done that before, and you hold them up, to have a look.
{end}
-> theatre_after

== theatre_lost
@art theatre
You wake up on the table with your chest open. It's been pinned back, like a coat.

There's no one there. The light's still on. There's a note, on the tray, in a hand that nobody could read. You make it out in the end.

*Opened. Inoperable. It goes all the way through. Closed.*

{if took_cure}
~ set cut_out
The dish has been washed up. It's dry. You look in it for quite a time.
{else}
He hasn't closed it. You do it yourself. You're getting to be quite neat.
{end}

You get your coat on over the top, and you go to look for the others.
-> theatre_after

== theatre_after
* Look what's behind the benches -> gallery

== gallery
@art marks
~ recap The marks on the wall have started to talk to you.
You go up the steps, between the benches. There's a curtain at the back. You'd expected a corridor.

It's a wall.

It goes up until you can't see it. It goes off on both sides. You hold up the lamp. It's scratched all over. There are four strokes, and one across. There are four strokes, and one across. It's in chalk, and it's in pencil, and it's in fingernail. Some of it's only a dent, where somebody was very small, or very tired.

There must be a mark here for everyone who's ever been swallowed.

---

~ set harrow_seen
It's not still. It's like standing in front of a field. It starts a long way off, and it comes towards you, along the wall, in a ripple. All of the strokes are moving, a very little, to make room for each other.

They're spelling.

! Hello. You came round the back.

{if living}
The others have stopped at the top of the steps. They can see it, too. It's the first time that it's been said to anybody else.
{end}

-> tally_ask

== tally_ask
@art marks
There are such a lot of things that you'd like to ask it.

* Who are you? -> tally_who
* Why do you count? -> tally_why
* What do I owe you? -> tally_owe
* {tally_told} What do you want? -> tally_want

== tally_who
! Everybody.

! When it eats, it keeps the shape. It has no use for the rest. What we were called. What we would have said.

! It was dark, and we did not know who else was there. So somebody scratched a line. Somebody put one next to it.

! That was all. It was just to say. I'm here. Are you?

---

You think of being in the dark, and putting out your hand, and there's a scratch. You think of finding the second.

-> tally_ask

== tally_why
~ clue notyet
! So that somebody would know how many.

! It never knew. It thinks that it is by itself. It thinks that it has had one long dinner.

! We thought, if we could make it add up, it would have to notice. That we were not dinner.

---

! Do you know what they say? At the end. We have it from all of them. It is nearly always the same.

"What?" you say.

It comes from all over the wall. Every one of them does it in a different hand.

! Not yet.

~ set tally_told
-> tally_ask

== tally_owe
You've been waiting for it. You'd never liked to say. There's always a bill. You've had things off it, all night. You've got quicker, and harder. You've got teeth that you hadn't got before.

! Nothing.

You look at your arm, to see if that's a lie. It *is* your arm.

! We had hands, once. We had all sorts of things that we were good at. They were not being used.

! It was a pleasure.

---

You can't think what to say. You say, "Thank you."

It goes right along the wall. It takes a long time to get to the end. You think that perhaps nobody's ever said it before.

-> tally_ask

== tally_want
@art marks
It doesn't answer straight away.

! To be finished.

! We nearly are. We have been nearly for such a long time. There is always one over. It takes one more, and that is one more to count, and there is nobody left outside to count that one.

! It has to be counted by somebody who is in here, and is not one of us. Who is one of it, and is not it.

---

! We had been trying to think who.

~ clue count
{if living}
Nobody on the steps says anything. You can feel them not looking at you.
{end}

"What happens to me?" you say.

! You would be last. We do not know what that is like. No one has been it.

* I'll do it -> tally_yes
* Not yet -> tally_notyet

== tally_yes
~ set will_count
! You need not say so now.

! But we have written it down.

There's a small, cold tick, on the inside of your wrist. It's a new hand. It takes you a moment to know it. It's yours.
-> tally_end

== tally_notyet
There's a sort of shiver, all along the wall. It's a second or two before you see what it is. They're laughing.

! No. Quite right.

! Nor us.
-> tally_end

== tally_end
~ set told_count
@art marks
The lamp's burning down. You ought to be getting back.

You put your hand flat on the wall for a moment. It's only a wall. You can feel them, though. They're all leaning on the other side of it.

+ Go back down to the coach -> harrow_leave

== harrow_leave
@art coach
~ recap You've left Harrowgate. The road is running out.
The coach is standing in the corridor. Hob's wheeled it round to face the other way. There's a bedsock on one of the horses.

You're a mile down the road when you notice that you aren't by yourselves. Something has come away from the hospital with you. It's hanging on behind, and it's got its slippers on.

~ ordinary level=23 place=road

@art coach
{if lost}
You wake up in your seat with a blanket over you, and a bunch of somebody else's grapes.
{else}
You put it down at the side of the road, facing the right way.
{end}

+ Shut the door -> carriage_six

${hub('carriage_six', 'five_road', `{if living}
Nobody's asleep. The lamp's down low. They've all heard what it said to you, and nobody knows how to start.
{else}
The lamp's down low. You look at your arm, now and then. It's company. You suppose that it always was.
{end}`, EVERY)}
`;
