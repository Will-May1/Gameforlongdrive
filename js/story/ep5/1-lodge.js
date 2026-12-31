// SPOILERS
import { hub } from './talk.js';
import { EVERY } from '../ep3/talk.js';
export default `
== five_start
@art face
~ newstop
~ recap It's awake, and it has never had a face. It's trying some on.

It puts its hand down. It didn't get much out of that.

It looks at you for a bit longer. The hills on both sides go up, and a ridge comes down between them. A long crack opens underneath, with trees along it, on the slant. It's you. It's quite good. It's you as you'd be done by somebody who'd been told about you on a bad line.

It waits to see what you think.

Then it all slides off. It can't keep it on. It hasn't got anything to pin it to.

---

{if living>=2}
It tries on the others next. It leans down and looks in at the windows, one after another.

{if alive.crane}
It does Crane. It has her eyes shut. It must only ever have noticed her when she was asleep.
{end}
{if alive.bram}
It does Bram. It's got him laughing. It's got a great many teeth, and it isn't sure where he stops having them.
{end}
{if alive.agnes}
It does Mrs Penhallow. "I do *not* look like that," says Mrs Penhallow.
{end}
{if alive.nettle}
It does Nettle. She pulls a face at it. It tries to do that too, and a hill falls over.
{end}
{if alive.tamsin}
It does Miss Vale, with one enormous glove.
{end}
{else}
{if gilpin_gone}
It tries Hob next. It's a while before it gives up. There's nothing to go on. You see it looking from one side of the hat to the other.
{else}
It does Mr Gilpin next. He's crying in it. It's got that part of him exactly. He pulls down the blind.
{end}
{end}

* It doesn't know what they're for -> five_faces

== five_faces
@art face
~ clue faces
It can do every one of you, for about as long as it takes to say so. It can't hold still in any of them. It's like a child with a box of hats.

"It'd been asleep," says Hob. "It was only ever eating in its sleep, you know. You can't hold that against anybody." He gives the reins a shake. "I don't know what it'll do *awake.*"

Something drops out of the sky and hits the road. It's the size of a cow. It's a nose.

It's not a bad nose. It's got up, and it's coming to ask you where it goes.

~ coach Get down

~ ordinary level=21 place=road

@art road
{if lost}
You wake up in the road, with the sky about a yard away. It's got very close, to see how you do it. You blink. The whole of the night goes dark, and comes back.
{else}
You leave it in the ditch. All the way along the road, things are dropping. You can hear them landing, out in the fields. It's got a good many still to get through.
{end}

+ Get back in -> five_sign

== five_sign
@art coach
{if edwin_follows}
"There's an *ear* up here," says Edwin Penhallow from the roof. "I only mention it. It isn't one of mine."
{end}

You go on. Hob's got them trotting. You've never known them trot. It's a lot of knees.

There's a wall beside the road now, a high one, in yellow brick, with glass along the top. It goes on for a long time. Then there's a sign.

*HARROWGATE FEVER HOSPITAL,* it says. *VISITORS WILL NOT BE ADMITTED. VISITORS WILL NOT BE ADMITTED. PLEASE DO NOT WAVE.*

{if alive.crane}
Crane reads it aloud. She gets as far as *wave.*
{else}
You know who was going here. You read it for her, down to the bottom, in case there's anything that she'd have wanted to know.
{end}

+ Shut the window -> carriage_five

${hub('carriage_five', 'lodge_arrive', `{if living}
It's a long wall. Nobody is saying much. Everybody's trying not to have a face.
{else}
It's a long wall. You count the bricks for a while, to keep your own face busy.
{end}`, EVERY)}

== lodge_arrive
@art lodge
~ newstop
~ recap You're at the gate lodge of the fever hospital. It's full of luggage.

"Bags to be left at the lodge," says Hob. "It's the rule."

There's an arch, and a yard behind it, with one lamp. You can't see the hospital. You can't see it because of the luggage.

It goes up like a cliff. It's in rows, as neat as bricks. There are ladders. It's been stacked by somebody who took a pride in it, and there are thousands and thousands of them.

~ coach Get down

@art lodge
{if with.crane}
Crane doesn't get any further than the arch. "They're the same," she says. "They're all the *same,*" and she looks down at what she's carrying.
{end}
{if with.bram}
"That's never all one train," says Bram.
{end}
{if with.agnes}
"In my day," says Mrs Penhallow, "one was allowed a *hatbox.*"
{end}
{if with.nettle}
"It's a cairn," says Nettle. "People do that. You put one on, every time you go by."
{end}
{if with.tamsin}
"There's somebody up the ladder," says Miss Vale. "He's holding *ever* so still."
{end}

There's a bell on the wall, for attention. You don't ring it. Something comes anyway, wheeling a trolley, with somebody still on it.

~ ordinary level=21 place=lodge

@art lodge
{if lost}
You wake up on the trolley. You've been labelled. It's tied on to your big toe, through the boot.
{else}
You push the trolley into a corner. You put the brake on.
{end}
-> lodge_yard

== lodge_yard
@art lodge
There's only the one way through, up a ladder and over the top. There's a man on it.

* Look at the labels -> lodge_labels
* Read the visitors' book -> lodge_book
* {clue.labels} Open one -> lodge_lid
+ Leave the lamplight -> lodge_hunt
+ Go back to the coach for a while -> lodge_coach
+ Go up to the man on the ladder -> porter_meet

== lodge_coach
~ coach Get down again
-> lodge_yard

== lodge_hunt
There are alleys, in between the stacks. Some of the luggage has been here for so long that it's begun to get ideas.

~ hunt level=21 place=lodge

-> lodge_yard

== lodge_labels
@art lodge
It's bags. It's the same bag. They're black leather, with a brass clasp, and a scuff on one corner where it was once dropped down some stairs.

You know it. It's been on the seat across from yours all night.

{if cellar_seen}
There were eleven on a shelf in his cellar. You'd thought that that was a lot.
{end}

They've all got a label. *Y. CRANE. TO BE CALLED FOR.* You go along the row, and up a ladder, and along the next one. They get older as you go down. At the bottom they've gone soft, and there are mushrooms.

~ clue labels
{if alive.crane}
"How many times have I been here?" says Crane behind you.

You don't answer. You're looking up.

"I see," says Crane. "And I never once got further than the lodge."
{else}
She's got here, then. She's got here thousands of times. And she's never once called for her bag.
{end}
-> lodge_yard

== lodge_book
It's a big ledger, on a slope, with a pen on a chain. *VISITORS,* it says. *Name. Whom visiting. Time in. Time out.*

It's the loopy G again, all the way down. *C. Gilpin and party. C. Gilpin and party.* He's come in every night. You turn back, and back, and back. The ink goes brown. There's something in every column but the last.

---

It isn't quite the same every time. There's a little cross, sometimes, in the margin. You work it out after a page or two. It's for how many were left. There are fives, and fours. There's a one. There's a whole page of noughts.

In the last line he's signed already. It's still wet. There's one cross for everybody who's still with you.

{if living}
You count them. You look up, and count the others, over by the coach. It comes out right. You count them again anyway.
{else}
There isn't one.
{end}

~ clue nights
{if gilpin_gone}
You look round for him, to ask when he'd got out to do it. Then you remember.
{end}
-> lodge_yard

== lodge_lid
@art lodge
You take one down. The clasp goes with a click, just like hers does.

Everything's clean, and in its place. There's a list pinned inside the lid, of the people that she couldn't save. There's one like it in hers. You've seen her looking. She leaves one line at the bottom, with nothing on it.

There isn't, in this one. It's been filled in.

*Seat one,* it says. *Deceased. 6.40 p.m.*

---

You open the next. *Seat one. Deceased. 6.40 p.m.* You open the one above it. They've all got it. She has a nice clear hand. She must have taken your wrist, every single night, and looked at her watch, and written it down.

{if alive.crane}
Crane doesn't say anything. She undoes her own bag, and she holds it open for you to see.
{else}
You go back to the coach, and get hers down off the rack. You undo the clasp.
{end}

It's blank.

~ clue gaps
Something's been listening to you go through its things. It comes round the end of the row with a hook.

~ ordinary level=21 place=lodge

@art lodge
{if lost}
You wake up inside a trunk. It's roomy. Somebody has put in a lavender bag.
{else}
You hang the hook up on a nail. You shut all the bags again, one after another. It seems only polite.
{end}
-> lodge_yard

== porter_meet
@art c_porter
~ recap The Porter won't let anybody by with a bag.
"Mind your backs," says the Porter.

He's coming down the ladder. It takes a while. There's a bag in each of his hands, and there's one in each of his other hands, and there are straps across him, and straps across the straps. You can't see much of him at all. There's a cap. There's a moustache, with sweat running off it.

"I'll take that for you," he says, and he holds out a hand. "All bags to be left. They'll be called for."

---

"By whom?" you say.

It's as if you'd hit him. He looks up at the stack, and down the stack. He's got a kind face. He's been awake for a very long time.

"By the *party,*" says the Porter. "They always say. 'I'll be back for it directly.' You can't put a bag down, not if they're coming back for it. It'd get wet." He's shaking, all over, with the weight of it. "I've not had one called for yet," he says.

-> porter_ask

== porter_ask
~ confront porter right=gaps

@art c_porter
{if right}
-> porter_open
{end}
{if wrong}
"That's not a ticket," says the Porter. He takes it, all the same, and he finds a place for it, under his chin.
{end}
{if quiet}
"I'd best take you, too," says the Porter. "You look as if you'd been left."
{end}
-> porter_fight

== porter_open
@art c_porter
You hold up the bag, and you open the lid for him.

"There," you say. "It's not finished. She's left a line."

He bends down. All of the straps creak. He moves his lips when he reads. "It wants a name," says the Porter.

"She wouldn't write it. She's not going to, either. So she's not left it for anyone. She's still *using* it."

He looks at the bag. He looks up at the other ones, right to the top, at all those clean, neat, finished lists.

"Then these," he says.

"They're mine," you say. "Seat one. It says so, in all of them. I'm calling for them."

---

He doesn't believe it, at first. He takes a stub of pencil from behind one ear. He looks for the place on the docket. It's so old that it comes apart when he opens it.

"Sign there," says the Porter.

You haven't got a name that's yours. You put a small drawing of a chair.

! That counts.

---

~ set porter_settled
~ xp 104
~ item handbell
@art lodge
He puts them down.

He puts them down one at a time, and he's very careful of the corners. It goes on for ever. When he's got to the last one he's only a little man, in a big waistcoat, with his arms held out from his sides, because they don't remember how to hang.

"I could have a *cup of tea,*" says the Porter.
-> porter_after

== porter_fight
@art c_porter
"It's no *trouble,*" says the Porter, and he gets hold of you by the collar and the belt.

~ major porter place=lodge

@art lodge
{if lost}
You wake up on a shelf, a long way up, between a hatbox and a birdcage. There's a label on you. *TO BE CALLED FOR.*

You lie there. It's not so bad. It's dry. Somebody will be along.

It's a while before you think, *who?* You climb down by yourself. He's too busy to notice. Somebody's left another one.
{else}
A strap goes. Then they all go. It comes down off him like a hillside. It bursts, and out of every bag there's the same clean cloth, and the same bright scissors, and the same list.

He's sitting in the middle of it. He's quite small. He's picking up the scissors, and he's trying to put them back into the right one. "They'll *want* these," says the Porter.
{end}
-> porter_after

== porter_after
+ Go up over the top -> ward_arrive
`;
