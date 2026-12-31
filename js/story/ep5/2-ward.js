// SPOILERS
import { MOURN } from '../ep3/talk.js';
export default `
== ward_arrive
@art lodge
~ newstop
~ recap You're in the corridors of the fever hospital, looking for the ward.
From the top you can see the hospital. It's only a brick box, with a lot of windows. It looks as if it had been put down in the dark by somebody who was in a hurry to have their hands free.

You go down the other side. There's a door, and a corridor, and a door. The coach comes after you. You can hear Hob saying "Excuse us." You don't look back to see how he does it.

---

There are arrows on the wall. *WARDS. SURGERY. MORTUARY.* They've been painted in different colours, and they all point the same way.

It's the kind of corridor where you hear somebody coming a long time before they get to you. There's one squeaky wheel. It gets nearer. It gets nearer for so long that you've stopped being ready for it.

~ ordinary level=22 place=ward

@art black
{if lost}
You wake up in the linen cupboard. You've been folded in three.
{else}
The wheel goes on squeaking, round and round, on its own. You put your foot on it.
{end}

+ Follow the arrows -> ward_in

== ward_in
@art ward
~ recap You're on the fever ward. There are ninety people in forty beds.
There's a piano in the last corridor, with nobody on it.

Then you're in a long room with a lamp at one end. There are forty beds. You can see that there *were* forty. There are twenty down each side, with iron rails. They've been pushed up closer, and closer, so as to get in more. After that there wasn't anywhere closer to push them.

It's ninety people. It's one breath.

---

It goes down, and all the sheets go with it. It comes up. It's four times a minute.

~ clue ward
You've come across that before. It's outside, under the road. It's hot in here, for the others. You can see them pulling at their collars.

{if living}
All down the room there are faces on the pillows. They've turned to look. They've had to do it all together.
{else}
All down the room there are faces on the pillows. They've turned to look at you. They've had to do it all together.
{end}

"Is it Doctor?" they say.

~ coach Go in

@art ward
{if with.crane}
Crane's got her sleeves rolled up. You didn't see her do it. "Good evening," she says, and her voice doesn't shake at all. "And how are *we?*"
{if crane_behind}
You walk in just behind her. You don't make it look like anything.
{end}
{end}
{if with.bram}
Bram's got his cap off. He's looking along the beds for somebody. He's trying to look as if he weren't.
{end}
{if with.agnes}
"There was a *boy,*" says Mrs Penhallow, to nobody. She has begun, very quietly, to go from bed to bed.
{end}
{if with.nettle}
"They're not dead," says Nettle. She sounds as if somebody had cheated her. "It isn't right. Look at them. They ought to've been *let.*"
{end}
{if with.tamsin}
"Nobody's to take a likeness of this," says Miss Vale. "Not ever." She's put her own hand over her lens.
{end}

One of the beds has got out of line. It's coming down the middle, on its own feet.

~ ordinary level=22 place=ward

@art ward
{if lost}
You wake up between cool sheets. They've been tucked in with hospital corners. It takes you a quarter of an hour to get out without spoiling them.
{else}
You push it back into its place. "Thank you, Nurse," say all the pillows.
{end}
-> ward_yard

== ward_yard
@art ward
There's a chair at the far end, under the lamp. There's a door behind that.

* Look at the wall over the beds -> ward_marks
* Read a chart -> ward_chart
* Look inside the piano -> ward_piano
+ Leave the lamplight -> ward_hunt
+ Go back to the coach for a while -> ward_coach
+ Walk down to the chair -> ninety_meet

== ward_coach
~ coach Go back in
-> ward_yard

== ward_hunt
There's a sluice, and a linen room, and a stair going down that says *NO.* You go down it.

~ hunt level=22 place=ward

-> ward_yard

== ward_piano
There's a brass plate on it. *GIVEN BY E. PENHALLOW ESQ., CHURCHWARDEN.* You lift up the lid. There aren't any strings. It's full of thermometers.

There's a boy underneath, asleep, with a dust sheet over him. He's got it pulled up to his chin. He opens one eye.

{if alive.agnes}
~ trust agnes 1
You fetch Mrs Penhallow. She stands there for some time. "I hoped that you'd be warm enough," she says to him in the end.

"Yes, miss," says the boy. He moves over. She gets down on her knees, in her good black, on the floor, and tucks him in.
{else}
"Did the lady want it back?" he says.

You tell him that she didn't. You tell him she'd often thought about it. He nods, and pulls it up over his ears.
{end}

~ item strap
There's a leather strap lying next to him, off somebody's trunk. "You can have that," says the boy. "I was only biting it."
-> ward_yard

== ward_chart
There's a board on the end of every bed, with a line going up it like the side of a roof. *Mon. Tues. Weds.* You follow it along to see where it comes down. It's still going up at the edge of the paper. It goes on over the bed rail, in pencil, and up the wall.

*Nil by mouth,* it says, and under that, *Nil by anything.*

There's a space at the bottom, for the outcome. There are two boxes. *Discharged. Died.* Nobody has put a tick. It's been waiting for so long that the boxes have grown over.

---

"What would you like me to put?" you say.

They all think about it. You see it go along the pillows, like wind along a hedge.

"We'd like it to be *one,*" say the ninety. "We don't mind which."

Something in white is coming along the row to see who's talking.

~ ordinary level=22 place=ward

@art ward
{if lost}
You wake with a thermometer in your mouth. You take it out and look. It hasn't gone up at all.
{else}
You straighten the charts. You find that you've been doing it with your heels together.
{end}
-> ward_yard

== ward_marks
@art marks
You take the lamp along the wall.

There are marks over the bed, scratched into the paint. There are four strokes, and one across. There are four strokes, and one across. They go all the way up, as far as somebody could reach, and on, for a good way further than that.

It's over every bed. You think that they must have been counting the days.

You look again. It isn't days. There's a hand that goes with each lot. Some of them press hard. Some of them lean. One's a child's. You put your finger into a stroke.

It fits. You push up your sleeve.

---

~ clue strokes
It's the same hand. It's the four strokes on the inside of your elbow. You've had those since your first fight. The long wobbly ones on your wrist are over the next bed. There's one that you've always thought was a scratch, and it belongs to somebody called *Dot, aged 9.*

You stand there with your arm up against the wall. You go along, and you match them, one after another. They aren't *like* yours. They *are* yours. It's them. It's everybody.

! Hello.

-> ward_yard

== ninety_meet
@art c_ninety
~ recap The Ninety want to know how many of them there are.
It's a kitchen chair. There's a cup under it, with moss in.

"Are you the round?" say the ninety. It comes from all down the room. It's hoarse, and it's patient. "We've been waiting for the round. You've to say how many of us there are. She'd got as far as sixty. Then she said that she'd only be a minute."

They're sitting up. They've all got to do it at once. The beds come with them. It's sheets, and rails, and wet hair, and it goes on up until it's right under the ceiling. It's as hot as an oven door. It's got a hundred and eighty hands, and it's holding them out to you, so that you can take its pulse.

---

{if alive.crane}
"Ninety," says Crane. She's gone the colour of paper. She's come up next to you. "There are ninety. I *know* that there are. I just didn't get as far as saying."
{else}
You look round for somebody who'd know what to do. There's only you. You've got the bag.
{end}

"We're so *hot,*" say the ninety.

-> ninety_ask

== ninety_ask
~ confront ninety right=strokes

@art c_ninety
{if right}
-> ninety_count
{end}
{if wrong}
"That isn't for us," they say. They're very nice about it. "You've got us mixed up with somebody."
{end}
{if quiet}
"She doesn't know, either," they say to one another. It goes up and down the room. It gets hotter.
{end}
-> ninety_fight

== ninety_count
@art c_ninety
You show them your arm.

"I can't do it all in one go," you say. "I'll have to come round."

You start at the door. You take hold of a hand. "What's your name?" you say. "Joseph," says the first. "One," you say, and there's a small cold tick on the inside of your elbow. "What's your name?" "Mrs Pell." "Two."

You don't hurry. You don't sit down. You aren't ever going to have to. It's what you're *good* at. "What's your name?" "Dot." "I know," you say. "You press too hard. Seventy-one."

---

{if alive.crane}
Crane walks just behind you. She has her pencil. She's writing every one of them down, and when you get past sixty, she takes hold of the back of your coat.
{end}

As you say each of them, they lie down. It's as if they'd each had hold of the end of a rope. They go back into their own beds, with their own arms. There's more and more room.

"Ninety," you say.

It's so quiet. It's got quite cool.

+ Go down to the end -> ninety_chair

== ninety_chair
@art ward
"You've missed one," says somebody small. It's Dot. She's pointing at the chair.

{if alive.crane}
You look at Crane. She looks at the chair. There's a dent in the seat of it.

"No," says Crane. "No, I only sat down. I'm not... I'm *staff.*"

"What's your name?" you say.

It takes her three goes. "Ysolde," she says.

"Ninety-one."

She puts both her hands up over her face. You've never heard anybody cry so tidily. You put your arm round her. All down the ward, in the dark, ninety people are pretending to be asleep, so as not to embarrass her.
{else}
There's a dent in the seat. There's an apron over the back of it. *Crane,* it says, inside the band.

"She said she'd only be a minute," says Dot.

"She was," you say. You have to stop for a bit. "She came straight back. She's been on her feet the whole night." You pick up the apron, and you fold it. "Ninety-one," you say.
{end}

! That counts.

~ set ward_counted
~ set harrow_done
~ xp 112
~ item pinned
{if alive.crane}
-> crane_light
{else}
-> ward_dark
{end}

== crane_light
@art crane
~ set crane_done
~ trust crane 2
She's got her face dry before they've finished. She's checked that nobody saw.

+ Sit down with her -> crane_light_two

== crane_light_two
@art crane
"I've something to tell you," says Crane. "I said that I'd do it when it was light."

They're putting out the lamps, one after another, all down the room. It isn't light. It's only stopped being so dark.

"You know that you haven't a pulse," she says. "That isn't it. That was never it." She's opened her bag. She's got the list there, with its one empty line, and she's holding the pencil. "There's a thing one says. You look at your watch, and you say the time, and that's when it was. It isn't a formality. They're not dead until somebody says. I've said it for ninety people tonight, if you like. I'm *good* at it."

---

"I had your wrist," says Crane. "It was twenty to seven. I'd got my mouth open. And you *looked* at me. You looked as if you'd like to know how *I* was."

You don't remember it. It does sound like you.

"So I never *said* it," says Crane. "That's what I wanted to tell you. I've been meaning to, all night. I'm supposed to, and I've not done it, and I don't intend to. So I shouldn't think it counts."

She folds the list up. She tears it across, very neatly, and gives you the half with nothing on it.

+ Keep it safe -> ward_dark

== ninety_fight
@art c_ninety
"*Please,*" say the ninety. They get hold of you, with as many hands as there's room for, and every one of the hands is burning.

~ major ninety place=ward

{if lost}
{if alive.crane}
-> ninety_lost_crane
{else}
-> ninety_lost
{end}
{else}
-> ninety_won
{end}

== ninety_won
@art ward
~ set harrow_done
It breaks, the way that a fever does. It goes all at once, in the small hours, when nobody was looking.

They're wet through. They're lying anyhow, in heaps, in forty beds. There's one breath. It goes down. You wait, with your hand on somebody's hair.

You go all along the room and shut their eyes. It takes a good while. There are a hundred and eighty, and you don't like to miss any.

{if alive.crane}
Crane has got the list. She's writing, and writing. "Would you tell me the *time?*" she says. "I've stopped being able to see it."
{else}
You get down the list from her bag, and you write *90.* It doesn't seem like enough. You put a full stop.
{end}

+ Put the lamps out -> ward_dark

== ninety_lost_crane
@art ward
~ kill crane ward
~ set crane_stays
~ set mourned_crane
You wake up on the floor by the door. You've got a pillow under your head. It's cool. Somebody has opened a window.

Crane's at the far end of the ward, in her apron. She's got a basin. She's going along the beds. You can't see where her sleeve stops and the first of them begins.

"It's all right," she says. "They only wanted somebody to *stay.* I ought to have thought of it. I can do the nights."

+ Tell her to come away -> ninety_lost_two

== ninety_lost_two
@art crane
"I'd have to sit down again some time," says Crane. She smiles at you. She looks about twenty. "I'd sooner do it here, with my shoes off."

"Doctor," say the pillows.

"I'm *coming,*" says Crane. She wipes her hands. She's got to do it on somebody else's sheet. "There's something that I was going to tell you, when it was light," she says. "I was going to say that I never wrote you down. You might look, if you don't believe me. I left the line."

She puts her finger to her lips. She goes back up the ward, very quietly, in her stockings, to see who called.

+ Let her get on -> ward_dark

== ninety_lost
@art ward
You wake up in the chair. Somebody's put a blanket over your knees.

They've all lain down again. You can see how hot it is by the way the air's moving. "Don't get up," they say. "You have your minute."

There's a cup of tea by your foot. It's fresh.

You get up. You're as quiet as you can be. They hear you all the same. All the way down to the far door you can feel them trying not to ask.

+ Keep walking -> ward_dark

== ward_dark
@art ward
{if harrow_done}
It gets dark in the windows. It's proper dark. There's a star in the top pane, and there's another one a bit further along.

Under the floor something gives a great jerk, like a leg when you're just dropping off. All of the bedpans ring.
{else}
The lamp's burning down at the end of the ward. It'll burn all night. It's always going to be nearly time for the round.
{end}
~ set harrow_seen
${MOURN}
There's one more of them, between you and the far door. It's walking up and down. It's on nights, and it hasn't been told.

~ ordinary level=22 place=ward

@art ward
{if lost}
You wake up on the floor. There's a screen round you. Somebody's put it there so that you could be ill in private.
{else}
You sit it down in the chair. It'll do it good to have its minute.
{end}

There's a noise behind the far door. It's water running, into a basin. Somebody's washing their hands. They're very thorough.

"*Next,*" says somebody.

+ Go in -> theatre_arrive
`;
