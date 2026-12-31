// SPOILERS
import { hub, MOURN, ECHO } from './talk.js';
export default `
${hub('hub_one', 'weigh_arrive', `{if living}
The coach goes on. They've stopped talking to each other. Every so often somebody breathes out, on purpose, at the glass.
{else}
The coach goes on. It's you and the sheet again, only now you know that it's listening.
{end}

There's time to sit with somebody.`)}

== weigh_arrive
@art weigh
~ newstop
~ recap The coach has come to a river. Everyone has to be weighed before they can cross.

You smell the river before you see it. It smells like the inside of a cheek.

There's a landing stage, and a flat boat on a chain. In front of it stands a tall black building with no front wall. It has to be tall, because of what's in it. There's a beam up in the roof, as long as the coach, and from each end of it hangs a pan that you could stand a horse on.

---

"He'll want to weigh us," says the coachman. "He's very fair."

You can't tell from his voice if that's a good thing.

{if gave}
"What's he do if we're over?" somebody asks, and then they all look at the place where there used to be one more of you. They look at it for exactly as long as it takes to look at you afterwards.
{end}

~ coach Get down

@art weigh
It's all mud and planks. There are slips of paper nailed along the front of the building, hundreds and hundreds of them, turning over in the wind.

{if with.crane}
"I don't like the colour of that river," says Crane. "I've seen that colour. I've seen it in a basin."
{end}
{if with.bram}
"Weighed," says Bram. "I've eaten nothing but fright since Tuesday. I'll float off."
{end}
{if with.agnes}
"A lady does not discuss it," says Mrs Penhallow, looking up at the pans.
{end}
{if with.nettle}
Nettle is delighted. "That's a proper beam," she says. "You could do a *cow* on that."
{end}

---

Someone is standing in the queue. They must have been in it for a very long time. The queue has gone, and they're still in it.

~ ordinary level=8 place=weigh

@art weigh
{if lost}
You wake on the planks, at the front of the queue. It's your turn. You get up, and get out of the line, and nobody stops you.
{else}
You step over it. That makes you next.
{end}

-> weigh_yard

== weigh_yard
@art weigh
In the lit part of the building somebody very large is moving about. You can hear chain.

* Read the slips -> weigh_slips
* Look at the stack of weights round the side -> weigh_stack
* Go down to the water -> weigh_river
+ Leave the lamplight -> weigh_hunt
+ Go back to the coach for a while -> weigh_coach
+ Go in and be weighed -> weigh_in

== weigh_coach
~ coach Get down again
-> weigh_yard

== weigh_hunt
You go along the bank until the lamps are small. The mud is warm. It takes hold of your boots each time, and gives them back.

~ hunt level=8 place=weigh

-> weigh_yard

== weigh_slips
They all have the same thing printed on them. *Fair weight.* Under that there's a figure, in pencil.

You go along the rows. A family, all on one nail, biggest to smallest. A bridegroom. Somebody has drawn a heart on that one, and somebody else has rubbed it out.

---

{if gave}
There's one that isn't like the others. It's on toll-house paper. *One passenger, passed through, paid.* The weight's been left blank. You think you could make a guess at it. You've been carrying it for long enough.

You take it down. There isn't anywhere you can put it that feels right.
{else}
Near the bottom, where the paper's gone brown, there's a row of seven. *Green coach.* And below that another seven, and another. You read the weights along. A surgeon would come to about that. A big man. An old lady.

The last one in every row says the same thing. *Fourteen stone nine. Query.*
{end}

~ set slips_read
-> weigh_yard

== weigh_stack
There's a heap of iron weights as high as your chest. They're all the right shape. They've each got a number stamped in the top, and a ring to lift it by.

They've also got something sitting on them, which has been told to look after them.

~ ordinary level=8 place=weigh

@art weigh
{if lost}
You come round lying across the heap. There's a half-hundredweight on your chest. You think about that for a moment. Then you pick it up, in one hand, and sit up.
{else}
You put your hand on a half-hundredweight, to get your breath. You haven't got a breath to get. Your hand goes down, and the weight goes sideways, and rolls.
{end}

---

It's a shell. It's iron on the outside, thin as an egg, and there's nothing in it.

You knock on the others, one after another. Half of them ring like bells.

~ clue thumb
~ item falseweight
You put a small one in your pocket. It might be useful, a thing that looks heavier than it is.

-> weigh_yard

== weigh_river
There's no current. It goes up the bank an inch or two, and stays, and goes down again. It's the colour of milk that's had something in it.

There's a boot on the bottom, close in. It's a good boot. The river has eaten all the stitching, very neatly, and left the leather for later.

{if shouted}
Out in the dark, from the far side, somebody calls to you.

It's your voice. It's the shout that you gave on the hill, when you hadn't got a name to put in it. It's been all the way round, and come back, and now there are some words in it. *Hello?* it calls. *Hello? Is one of you mine?*
{end}

---

{if shouted}
* Call back -> river_call
* Keep very quiet -> river_quiet
{else}
* Put your hand in -> river_hand
* Go back up the bank -> weigh_yard
{end}

== river_call
"No," you call.

It doesn't answer. You get the impression that something a very long way off, and very big, is trying to remember where it left you.

~ set called_back
-> weigh_yard

== river_quiet
You stand there with your mouth shut. The water comes up the bank, an inch or two, and feels about, and goes away.

-> weigh_yard

== river_hand
You put your hand in, up to the wrist. It's as warm as a bath. You wait for it to hurt.

It doesn't do anything at all. The water draws back from your fingers on every side, and leaves a little space round them, politely, the way people do for a hearse.

~ set river_knows
-> weigh_yard

== weigh_in
@art weigh
~ recap You're in the weighhouse. Everyone has to go on the scales.

He comes out from behind the beam with his sleeves rolled up. He's nine feet tall, and he has an honest face. He's keeping his right hand behind him.

"One at a time," says the Weighman. "No pushing. It's all fair here. Everybody's the same to me."

{if living}
They've all come in out of the wind. They look at the pan, and they look at each other. It's just struck them what it might show.
{else}
"I'm only luggage," Mr Gilpin calls out from the coach. "Don't mind me."
{end}

---

{if alive.crane}
Crane goes first, because she would. "Nine stone two," says the Weighman, and he writes it on a slip. "Fair weight."
{end}
{if alive.bram}
Bram holds his breath, as if that would help. "Seventeen stone. Fair weight."
{end}
{if alive.agnes}
Mrs Penhallow sits down on the pan sideways, with her ankles crossed. "Seven stone. And a hatpin. Fair weight."
{end}
{if alive.nettle}
Nettle won't let go of the spade. "Eleven stone *with,*" says the Weighman. "Fair weight."
{end}
{if living}
"I'm luggage," says Mr Gilpin, from the coach door. "Don't mind me." Nobody does. They're all looking at you.
{end}

* Step on -> scale_step
* {card_sharp} Palm something first -> scale_cheat
* I'd rather not -> scale_no

== scale_no
"Everybody's weighed," says the Weighman. He's perfectly nice about it. "It'd hardly be fair, would it? On the rest."

He puts one finger on your shoulder. You find you're standing in the pan.

-> scale_step

== scale_step
~ clue weight
~ set weighed_open
The pan goes down. It goes down a good deal faster than anybody else's did, and it hits the boards with a bang.

The Weighman puts on iron. He puts on more. He stoops down to look you over, and then he stands up, and looks at the needle.

"Eleven stone," he says slowly, "of what you'd expect." He adds another. "And three stone nine of something else."

---

You can hear the chain creak.

"There's two of you on there," says the Weighman. "And one's dead weight."

{if living}
{if alive.crane & !told_crane}
~ trust crane -1
{end}
{if alive.bram & !told_bram}
~ trust bram -1
{end}
{if alive.agnes & !told_agnes}
~ trust agnes -1
{end}
{if alive.nettle & !told_nettle}
~ trust nettle -1
{end}
You look round.

{if told_crane | told_bram | told_agnes | told_nettle}
Anybody you'd told doesn't look surprised. It's a help. Anybody you hadn't has moved away from you, about half a step.
{else}
They've moved away from you, all together, about half a step. They don't seem to know that they've done it.
{end}
{end}

* Get down -> weigh_over
* Ask him which one is talking -> scale_which

== scale_cheat
~ clue weight
~ set weighed_quiet
You drop your hat. When you've picked it up, there's a length of chain hooked under the pan, with your boot on the end of it. Your hands have a great opinion of themselves.

The needle swings, and settles. "Eleven stone," says the Weighman, loudly. He writes it down. "Fair weight."

---

Then he bends down until his big honest face is next to yours.

"There's two of you on there," he says in your ear. "One's dead weight. I don't mind what people do, only I like to be *told.*"

! Yes.

* Get down -> weigh_over
* Ask him which one is talking -> scale_which

== scale_which
"Which of them's talking?" you ask him.

He gives it some thought. He'd like to be fair.

"Well," says the Weighman, "it isn't the eleven stone."

-> weigh_over

== weigh_over
@art weigh
He adds up the slips. He licks the pencil, and goes down the column a second time. He's ever so careful.

"You're over," he says. "The boat takes what it takes. I can't make it more than that, it wouldn't be fair on the boat." He gives you all a sorry sort of smile. "Something comes off. I don't mind what. It could be a bit from everybody."

He brings his other hand round from behind his back.

---

The thumb is as long as your arm. It's thick and white, with a great flat pad on the end of it, and it's worn quite smooth. It rests on the edge of the pan as though it lived there. The needle goes over, all by itself.

"Now," says the Weighman. "Who'll be first?"

+ [clue.thumb] Your weights are hollow -> weigh_talk
+ Take hold of the beam -> weigh_fight

== weigh_talk
You put it down on the boards in front of him, the little one, out of your pocket. It rolls. It goes on rolling for a lot longer than iron should.

He watches it go. He's still smiling. He's waiting for the rest of him to catch up.

"That's only for bread," he says.

"What was?"

---

"There was a bad winter. They'd come to me for flour. I'd only so much. If I gave them all fair weight then it wouldn't have gone round." It's a thing he's said very often. "So I leaned on it. Just a touch, just with the one thumb. It was so it'd go round."

"Did it go round?"

He doesn't say anything for a bit.

"I had some over," says the Weighman.

* Put them on the other pan -> weigh_pan
* How many were there? -> weigh_many

== weigh_many
He knows. He knows it straight off, to the last child. He tells you what they weighed.

-> weigh_pan

== weigh_pan
@art weigh
"Put them on the other side, then," you say.

He looks up at the empty pan. It's going down. There's nobody on it. It goes down slowly, a bit at a time, like a cart filling up with people. You can hear them being polite to each other about the room.

He steps on to his own. He takes his thumb off the edge. He has to use his other hand to lift it.

---

He goes up. He goes up without a sound, nine feet of him, like a feather in a chimney, until he's in among the beams and you can't see him any more. A slip of paper comes down.

*Nothing,* it says. *Fair weight.*

! That counts.

~ set weigh_talked
~ xp 45
~ item mallet
@art weigh
He's left his mallet by the stage, for knocking the pins out of the chain. You knock them out.

{if with.crane}
~ trust crane 1
"There's always some over," Crane says. "They never tell you that. You find it afterwards in a cupboard."
{end}
{if with.bram}
~ trust bram 1
Bram is looking up into the roof. "D'you think it's *nice,*" he says, "to know the number?"
{end}
{if with.agnes}
~ trust agnes 1
"One does tell oneself it's for the best," says Mrs Penhallow. She waits until she thinks you're not listening. "It *was,* though."
{end}
{if with.nettle}
~ trust nettle 1
"There wasn't anyone on that pan," says Nettle. Then: "There was, though, wasn't there?"
{end}
-> weigh_after

== weigh_fight
"There's no call for that," says the Weighman. "I've been nothing but fair."

He leans on the beam. All the chains in the roof start to run.

~ major weigh place=weigh

@art weigh
{if lost}
~ set slip_kept
You wake on the boat. It's moving. He must have let you go across, in the end.

You feel lighter. You go over yourself, and can't find what's missing, and that's worse. Back on the bank, in the lamplight, he's nailing up a slip of paper. He gives it a pat with his thumb, to be sure that it'll stay.
{else}
He comes down with the beam, and the beam comes down with the roof. When it's stopped, his thumb is lying across the landing stage, by itself, pressing on the planks.

You wait. It goes on pressing. You think that it would probably like you to say thank you.
{end}
-> weigh_after

== weigh_after
+ Get everyone across -> river_cross

== river_cross
@art river
~ recap You're crossing the river on the chain boat.
~ newstop

The coach stands in the middle of the boat with its lamps lit. You haul on the chain. Nobody else is going to do it, and you don't get tired.

${MOURN}
+ Take up the chain -> river_mid

== river_mid
@art river
There's nothing to see but the ring of lamplight on the water. It goes along with you. The water rises a foot, and waits, and goes down a foot. After a time, you find that you're hauling on the downs.

{if company_follows}
---

Behind you, on the bank you've left, there are boots. *Left. Left. Left.* They get to the edge, and they don't stop. You hear them go in. You hear the step go on, under the water, just as steady. They've started singing again. It comes up in bubbles.
{end}
{if bram_opened}
---

Behind you, on the bank you've left, somebody has lit a pipe. You can see the glow of it, and thirty shapes sitting round, taking turns. They've come to see him over. One of them has his hand up.

Bram lifts his own, a little way, and puts it back in his pocket.
{end}

* Keep hauling -> cross_haul
* Stop, and listen -> cross_stop

== cross_haul
You haul. Your hands don't blister. You look at them now and again, to see if they'd like to.

-> cross_fight

== cross_stop
You stop. The boat stops. All round it, the water stops too.

It's waiting to see what you'll do.

-> cross_fight

== cross_fight
Then the chain goes heavy. Something has come up it, from the bottom, hand over hand, and it gets a leg over the side.

~ coach Get between it and the coach

~ ordinary level=8 place=weigh

@art river
{if lost}
You wake up in the bottom of the boat, in an inch of water. It hasn't touched you. It's drawn itself up on both sides like a pair of curtains.
{else}
It goes back over the side. The water closes on it from underneath, very quickly, the way you'd snatch a plate away from a child.
{end}

{if company_follows}
The singing has gone on ahead. They'll be out first. They'll be somewhere up in front of you now, in the dark, drying their boots.
{end}

-> cross_end

== cross_end
The boat bumps. You're over.

${ECHO}

+ Get back in the coach -> hub_two
`;
