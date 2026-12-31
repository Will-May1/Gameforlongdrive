// SPOILERS
import { hub } from './talk.js';
import { meet, NAMES, COPIED } from './fetch.js';
import { EVERY } from '../ep3/talk.js';

// Whoever was given to the toll house has been on a shelf ever since.
const SHELF = {
  crane: `Crane's on the third shelf, between somebody's umbrella and somebody's leg. She has her bag on her knees. There's a ticket pinned to her collar.

"Oh," says Crane. She looks at you with real interest. "I'd put you down as the kind who doesn't come back." She unpins the ticket, and she writes something on the other side of it. "I do like to be wrong," she says. "It's so seldom good news."`,
  bram: `You can hear Bram before you see him. "...and then you come round by the net sheds," he's saying, "and there's this *step*..." He's got a whole shelf of them listening. There are hats, and wooden legs. There's a singing voice in a jar.

He sees you. He stops. It's the only time that you've known him do it in the middle.

"I told them that you would," says Bram. "I *told* them. I've had a bet on it with an arm."`,
  agnes: `Mrs Penhallow's on the top shelf. She's sitting as though it were her own idea.

You hold out her gloves. You've had them in your pocket all this time, one inside the other.

"I told you that I should have done exactly the same," says Mrs Penhallow. "I've had leisure to go into it. I would have. But I'd not have come back." She puts them on, and she does up each of the buttons. "I find that it's been *that* I minded," she says.`,
  nettle: `Nettle's on the bottom shelf, with her chin on her knees.

"You're late," says Nettle. "I've counted all the bricks. There's nine thousand, and one's a loaf." She gets down. She's got no feeling in her legs, and she has to hold on to you. "I knew that you'd come, though," she says into your coat. "I said. You're the wrong way round. You do the bad bit *first.*"`,
};

export default `
== six_start
@art edge
~ newstop
~ recap The road has stopped. It wasn't ever going to go down.
He's still holding them out to you.

You don't take them. You look at the horses, with their knees up. You look at the place where the road isn't.

{if alive.nettle}
"You can't *drive* it," says somebody. It's Nettle. She's climbed up over the wheel, and she's got her spade. "It isn't a road. It's a *job.*"

She jumps down. She walks out past the horses' noses, on to the ordinary ground, and she stamps on it.
{else}
It isn't a road. It's something else. You get down. There's a spade wedged in behind the seat, where somebody could always reach it. The blade's worn thin, and it's very bright.

You walk out past the horses' noses, on to the ordinary ground. You don't know why you do it. You stamp.
{end}

It sounds like a door.

+ Say it again -> six_spit

== six_spit
{if alive.nettle}
@art nettle
"The big one," says Nettle. She takes his letter out of her boot. It's in the lovely handwriting. She's read it so often that it's in four pieces. "*Seven deep,* he put. I thought, that's one over. What's the seventh one *for?*"

She looks up at the sky, with your face on, crying down one side. She looks at her feet.

"Six is for keeping things in," says Nettle. "That's all six is. So seven's for getting out. It's not to put anything *in.* You don't fill it. You go *through.*"
~ set nettle_done
{else}
@art edge
There's a notebook tied on to the handle. It's hers. There's the letter tucked into the back of it, in his lovely handwriting. *The big one,* it says. *Seven deep.* She's drawn a line under *seven.* She's gone over it so hard that it's torn.

*6 is for keeping things in,* she's put, in pencil. *What's 7 for???* And lower down, in another pencil, on another night: *you dont fill it. you go THROUGH.*
{end}

~ clue spit
You spit on your hands. It's what people do. You put your boot on the blade.

* Dig -> six_dig

== six_dig
@art hole
~ recap You're digging. It's seven spits down, and the first one's topsoil.
{if living}
They all do it. They haven't got spades. They've got a kidney dish, and a hatbox lid, and their hands. Nobody says anything. It's the first thing that you've ever all done at once.
{else}
You dig. You aren't tired. You were never going to be tired. It's as if somebody had thought about it, and picked the right person.
{end}

It comes up in rolls, with the grass on. It's red underneath. It's warm. There are things living in it that have never had the roof off.

~ ordinary level=26 place=under

@art hole
{if lost}
You wake up in the hole. Something's been filling it in on top of you, a bit at a time, very neatly. You sit up through it.
{else}
You throw it out over the side. You put your boot back on the blade.
{end}

---

"I can go *through,*" says Hob, from up on the box. "I can always go through a thing, if there's a hole in it." He sounds as if he was trying it on to see if it fitted. "Will you shut the doors? It'll be a bit steep."

The horses look over the edge. They put down their feet, one after another. You'd think that it would fall. It goes down the side as if the side had always been the road, and everybody's luggage slides up to the front, and stops.

+ Hold on to something -> carriage_down

${hub('carriage_down', 'toll_under', `{if living}
It's one spit down. It's black at the windows, and there are roots going by. Everybody's very polite about whose knees are where.
{else}
It's one spit down. It's black at the windows, and there are roots going by. The lamp hangs towards the front.
{end}`, EVERY)}

== toll_under
@art under
~ newstop
~ recap You're under the toll house. Everything that he ever took is down here.
You come out through a ceiling.

It's the toll house. You'd only ever seen the top of it. It goes down, like a tooth does. There's a hatch up there with a bit of light in it, and every so often there's a hand, and it drops something down.

It's all on shelves. It's been sorted. There are wedding rings, and there's a drawer for wedding rings with something inside them. There are left legs, by size. There's a good singing voice, in a jar.

---

There's a counter. There's a pair of boots behind it. They're all he's got, down at this end. They shuffle about.

"Deposits?" say the boots.

"Collections," you say.

They stop dead. You'd almost think that they'd gone pale. "Nobody's *ever* come for a collection," say the boots.

~ coach Get down

@art under
There's a bell on the counter. Something comes out from the back to see who rang it.

~ ordinary level=26 place=under

@art under
{if lost}
You wake up on a shelf, with a ticket on your coat. *1 traveller. Slight wear.* You take it off. You put it on the jar.
{else}
You leave it on the counter, under *D.*
{end}
-> under_yard

== under_yard
@art under
{if given.crane | given.bram | given.agnes | given.nettle}
There's somebody a long way along who's humming. You know the tune. You know who it is that can't ever get the end of it right.
{else}
There are miles of it. It's very quiet. It's all been put away so that it won't be missed.
{end}

* Look in the drawer for names -> under_drawer
${COPIED.map((id) => `* {given.${id}} Ask for ${NAMES[id]} -> shelf_${id}`).join('\n')}
+ Leave the lamplight -> under_hunt
+ Go back to the coach for a while -> under_coach
+ Look for the way down -> under_pegs

== under_coach
~ coach Get down again
-> under_yard

== under_hunt
You go along the shelves till you can't see the lamp. Some of what they've got isn't sorted yet, and some of it doesn't care to be.

~ hunt level=26 place=under

-> under_yard

== under_drawer
It's a long, narrow drawer, like the ones for butterflies. There's a pin through each of them. *Aunt Bea. The baby. My husband. That awful man from the bank.* They're all the people who somebody said wouldn't be missed.

You try one. You say it aloud. It's only *Mr Tibbs,* and you've no idea who he was.

All the way along the shelf, everything turns round to listen. They look so *hopeful.*

---

You say every one that you can reach. It takes a good while. When you've finished there's a thing on the counter for you, wrapped in brown paper. The boots push it across with one toe.

~ item peg
"We'd not have known what to do with it," say the boots.
-> under_yard

${COPIED.map((id) => `== shelf_${id}
@art under
${SHELF[id]}

{if alive.${id}}
There's a noise behind you. Somebody's come in from the coach, to see what you were doing.

+ Turn round -> meet_${id}_shelf
{else}
~ revive ${id}
~ unset gave_${id}
! That counts.

+ Go back along the shelves together -> under_yard
{end}
${meet(id, 'shelf', 'under_yard')}`).join('\n')}

== under_pegs
@art under
There's a cloakroom, by the way down. It's only names. They're hanging up in rows, by the loop.

{if toll_name}
You know it as soon as you see it. It's the one that he took out of your mouth. *Ellis.* You get it down. It's a very good one. It's hardly been worn.

You try it on. You look at yourself in the brass. It's tight across the shoulders. Whoever it was for, they used to keep their elbows in.
{else}
You read along. They're somebody's best, most of them. They smell of camphor. You'd thought that there might be one here with your face on it, waiting. There's only the row, and the dust, and the gaps where people have thought better of it.
{end}

---

Then you see the last peg. It's low down, by the skirting board, where you'd put one for a child. It's got a label, in the keeper's writing. He's put it up himself. He was a careful man, and he'd looked in at that window every night for hundreds of years, and he'd counted.

*Six,* says the label. *And one.*

You say it under your breath. *And one.* You wait for it to catch on something. It goes all the way down. This time it touches the sides.

~ clue ledgername
! Hello, And One.

+ Take it down off the peg -> under_down

== under_down
You put it on. You do up the front. It isn't much of a name, but it's never belonged to anyone else.

{if living}
"Are you coming?" somebody calls out from the coach. You notice that they always have. They've always waited until you were in.
{end}

"Mind the step," say the boots.

Something has come along the row behind you. It's been in here a lot longer than you have. It had a name once, and it's hung it up somewhere, and it can't remember which one it was. It's trying them all on. It would like to try on yours.

~ ordinary level=26 place=under

@art under
{if lost}
You wake up on the cloakroom floor. You feel for it before you've got your eyes open. *And one.* It's still done up. It'd tried, and it hadn't fitted.
{else}
You find it another one, off the end of the row. *Mr Tibbs.* It goes away saying it.
{end}

+ Go down -> inn_under
`;
