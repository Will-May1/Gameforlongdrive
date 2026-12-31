// SPOILERS
import { MOURN } from './mourn.js';
export default `
== orchard_arrive
@art orchard
~ newstop
~ recap The coach has stopped in an orchard. There's a door standing by itself among the trees.

The coach stops without being asked to.

It's an orchard, on both sides, going back further than the light does. The trees are very well kept. Whoever prunes them has a feeling for joints.

---

"Water for the horses," says the coachman. You can't hear any water. You can't hear any horses.

{if alive.bram}
Bram is at the window. He's stopped joking. He stopped a mile or so back, and you've only now noticed.

"I know this place," he says. "Why do I know this place?"
{else}
From somewhere in among the trees there's a sound like men's voices, a long way down.
{end}

~ coach Get down

@art orchard
The grass is long, and so wet that it's like wading. You keep the lamp low. The fruit hangs at about the height of your face.

Some of it's just apples.

---

Some of it has ears. A few are quite far along: there's a brow, and a cheek with the colour coming in. They're all asleep. They're all on the same branch, and you'd swear they were brothers.

{if with.nettle}
"Graft," says Nettle, looking at the join. "That's good work, that is." She doesn't touch it.
{end}
{if with.crane}
Crane lifts one, very gently, in her palm, the way you'd take the weight of a baby's head. "There's a pulse," she says. She's gone the colour of candles.
{end}

One of them, lower down, is only windfall. Something is eating it.

~ ordinary level=4 place=orchard

@art orchard
{if lost}
You wake under the trees. There's juice all down your front. You lie there and hope very hard that it's juice.
{else}
It dies with its mouth full. Up in the branches they go on sleeping, and one of them smiles.
{end}
-> orchard

== orchard
@art orchard
The rows run downhill. At the bottom, on its own, with no wall and no house, there's a door.

* Pick one of the fruit -> orchard_fruit
* Search the long grass -> orchard_grass
+ Leave the lamplight -> orchard_hunt
+ Go back to the coach for a while -> orchard_coach
+ Go down to the door -> orchard_door

== orchard_coach
~ coach Get down again
-> orchard

== orchard_hunt
You go along the rows, away from the lamps, until the trees stop being quite so careful about looking like trees.

~ hunt level=4 place=orchard

-> orchard

== orchard_fruit
You choose an apple. It's only an apple. You check it all over.

You bite it. It's crisp, and it's wet, and that's all it is. You chew for a while, waiting for the taste to arrive, and at the end of the row all the sleeping faces turn towards the noise.

---

You put the rest of it down in the grass, politely, where they can see you do it.

There's something else in the grass, by the trunk. Somebody was here before you, picking. They left their ladder. They left most of a coat.

~ item skin
You find you've put it on. It fits as if it had been waiting.

-> orchard

== orchard_grass
You go along on your hands and knees with the lamp. There are buttons in the grass. Army buttons, a lot of them, all pulled off with the thread still in.

They make a path, more or less. Something at the end of it has been picking them up again.

~ ordinary level=4 place=orchard

{if lost}
You wake with your hand shut tight on something. You have to open the fingers one at a time.
{else}
There's something hard under it, trodden into the ground.
{end}

---

It's a key, army pattern, as long as your hand, and still wired to a tag. Somebody has scratched on the tag with a bayonet point: *NOT FROM INSIDE.*

~ clue key
{if with.bram}
Bram looks at it for as long as it takes to breathe in and out.

"Chuck that," he says. "Go on. It's only rust. Chuck it."

You put it in your pocket, and he watches it go in.
{end}
-> orchard

== orchard_door
@art door
~ recap You're at the door in the orchard. Someone is behind it.

It's a barn door, a heavy one. It's standing up in the wet grass with nothing on either side of it. You walk all the way round. There's nothing behind it but the back of a door.

It's barred, on this side.

---

"Tolliver," says somebody, from inside.

It's a man's voice, hoarse and good-humoured. There's a second voice right under it, saying the same thing, a little late. "Bram Tolliver. Is that you? Be a good lad."

{if alive.bram}
-> company_bram
{else}
-> company_no_bram
{end}

== company_bram
@art bram
{if with.bram}
Bram has got his back against a tree. He's holding on to it, with both hands, behind him.
{else}
You turn round, and Bram is there. He's come down through the grass by himself with no lamp. He's crying, without seeming to know about it.
{end}

"I'm not here," he says to you, very quietly. "Tell them I'm not here."

---

"They were my company," he says. "They're... They died. In a barn. It was the straw went up. It was an accident."

{if iron}
You remember the thing inside his coat that knocked like iron.
{end}
{if !clue.key}
~ clue key
There's something in his hand. He's been turning it over and over. It's a key, as long as your hand, army pattern, with a tag wired to it: *NOT FROM INSIDE.* He sees you see it.
{end}

~ confront bram right=key

@art bram
{if right}
~ trust bram 2
~ set bram_told
You hold up the key. He looks at it, and all the breath goes out of him.

"They'd have hanged me," he says. "I was only going to go home. The captain woke up, and he saw me with my boots on. He wasn't even angry. He said, 'Be a good lad, Bram.'"

He wipes his face with his sleeve.

---

"So I barred it. Just so I'd get a start on them. Just an hour. I didn't know about the lamp. I didn't know the lamp was down."

Behind the door, thirty men are listening with every sign of interest.

"I heard them," Bram says. "I'd got as far as the road. I heard them, and I kept walking."
{end}
{if wrong}
~ trust bram -1
He looks at what you're showing him, and he doesn't understand, and then he does. You're guessing.

"Don't," says Bram. "Don't you make a game of it." He won't look at you after that.
{end}
{if quiet}
You don't say anything. You stand next to him. After a bit, he lets go of the tree.
{end}

-> company_choice

== company_no_bram
{if dead.bram}
You tell the door that Bram Tolliver is dead.

There's a pause. "Is he?" say the voices. They sound sorry about it, all of them, one after another. "Is he, though? That's a pity. He had the key."
{end}

{if !clue.key}
~ clue key
Something is lying in the grass on the doorstep, as if it had been posted out. It's a key, army pattern, with a tag wired to it. *NOT FROM INSIDE.*
{end}
-> company_choice

== company_choice
@art door
"We'll come out, then," say the voices, comfortably. "We've nearly got it. We've only the one shoulder to push with, but it's a good one."

The bar has begun to bend.

+ {alive.bram & bram_told} Let Bram open the door -> company_open
+ Stand ready -> company_fight

== company_open
@art door
You give him the key.

He holds it for a moment. Then he does up his coat, all the buttons, and puts his cap on straight. You see how he must have looked on the day he joined, to somebody who was fond of him.

"Company," says Bram. His voice cracks, and he does it again. "*Company.* Fall out."

He lifts the bar.

---

{if trust.bram>=3}
~ set bram_opened
They come out one at a time. It takes a while. There's not enough to go round, and they have to pass the eyes along. Each of them stops in front of him.

The last is the captain. He's hardly there: a collar, and a hand. He does up the top button on Bram's coat, which Bram had missed.

"Good lad," he says.

! That counts.

~ xp 33
~ item greatcoat
~ trust bram 1
@art orchard
Bram walks back up the hill with you. He doesn't make a joke, and he doesn't need one. He's carrying a coat that one of them gave him, and he puts it round you.
{else}
~ set bram_went
They come out one at a time. It takes a while. There's not enough to go round, and they have to pass the eyes along. Each of them stops in front of him.

"Fall in, then," says the last one, kindly enough. "We've kept your place."

Bram looks round at you. You think that if you'd known him any better, you'd have known what to call out.

He goes in. The door shuts. You find that you're the one holding the key.

! That counts.

~ xp 33
~ kill bram company
~ item greatcoat
~ set mourned_bram
@art orchard
His coat is hanging on the handle. It's still warm. You wear it back up the hill.
{end}
-> orchard_leave

== company_fight
The bar goes, and the door opens the wrong way, and they come out all together, because that's how they are now. Thirty men went in. There were arms and legs enough left over for about three.

"Volley fire," says the captain, from somewhere near the middle.

~ major company place=orchard

@art door
{if lost}
~ set company_follows
You wake on the coach floor. The orchard is going by. The coachman must have decided that you'd stopped for long enough.

You put your head out and look back. The door is standing open on its hill. On the road behind you, not hurrying, someone is calling the step. *Left. Left. Left.*
{else}
The last of them sits down against the doorpost. He gets out a pipe, and finds he has nothing to put it in, and laughs.

"Is it morning?" he asks you.

You tell him yes. He seems to be pleased. After that he's only a heap of coats.
{end}
{if alive.bram & won}
~ trust bram 1
Bram goes round them with his cap off, saying their names. He knows all thirty.
{end}
-> orchard_leave

== orchard_leave
-> passing

== hedge_lane
@art coach
~ recap The coach has turned down a narrow lane.

${MOURN}

The road gets narrower. Twigs drag along both sides of the coach, with a noise like someone looking for the catch.

{if company_follows}
Behind you, a good way off, they're singing something to keep the time. It's a cheerful song. Every so often, two of the voices are the same voice.
{end}

---

{if living}
Then you stop, all at once, and everybody ends up in everybody else's lap.
{else}
Then you stop, all at once, and you end up on the floor.
{end}

{if living}
The man under the sheet has slid down sideways. Nobody wants to do it, so you prop him up again. Through the cotton, his shoulder is only a shoulder. It isn't even cold.
{else}
The man under the sheet has slid down sideways. You prop him up again. Through the cotton, his shoulder is only a shoulder. It isn't even cold.
{end}

---

"Wheel," says the coachman, above.

He doesn't get down. You realise that he's never going to.

~ newstop
~ coach Get down and look

@art lane
The hedge comes right up to the wheels. You have to go sideways, with your back against the paint, and the lamp held up over your head. It's the front wheel. There's a rut.

There's also something in the rut. It has its arms round the wheel, and it's sound asleep, or it was.

~ ordinary level=5 place=lane

@art lane
{if lost}
When you wake, you're lying in the rut yourself, with the coach standing over you. You are looking up at the underneath of it. You've time to see that it's been built like nothing else you ever saw. It's one long box.
{else}
You get your shoulder to the wheel, and it lifts. You're surprised how easily it lifts. You look underneath while you're there. It isn't built like a coach. It's one long box.
{end}
-> lane

== lane
@art lane
You're a yard away from the horses. You've been on this road all night, and it's the first time you've been anywhere near them.

* Look at the horses -> lane_horses
* Look in the driver's box -> lane_box
+ {lane_seen} Get back in -> lane_leave
+ Leave the lamplight -> lane_hunt

== lane_hunt
You squeeze along the hedge until you find a gap. It isn't a gap that anything went through by accident.

~ hunt level=5 place=lane

-> lane

== lane_horses
There are four of them, in good wool blankets, buckled under the belly and right up over the head. They stand very quietly. They don't stamp. They don't steam.

You undo one buckle.

---

Knees. It's knees, mostly. They've been put together with a lot of thought, by somebody who'd once been told about horses. There's a long place in the middle where all the backs join on. It ripples when the air gets to it.

It isn't suffering. You look quite hard for that. It leans its weight against your hand, and goes on waiting for you to finish.

You do up the buckle.

~ clue horses
~ set lane_seen
-> lane

== lane_box
@art hob
The coachman sits up on the box with his back to you: a tall hat, a wide collar, a great many capes. The reins go up into his sleeves.

"Don't mind me," he says.

His voice comes from the back of his head. You wait for him to turn round. It comes to you, after a time, that he isn't going to, and that he isn't being rude.

---

There's a leather pocket on the side of the box, with a paper in it.

* Take the paper -> lane_manifest
* Ask him where we're going -> lane_ask
* Climb up and look at his face -> lane_face

== lane_ask
"Same as always," says the coachman. "Right through."

"Through what?"

He considers it. You get the feeling that he really would like to help you. "It hasn't got a name," he says. "It's never met anybody else."

-> lane_box2

== lane_face
You put your foot on the step, and take hold of the rail, and lean round.

You see the brim of the hat, and the back of the collar. You lean further. You see the brim of the hat, and the back of the collar.

"There isn't one," the coachman says, not unkindly. "I'd have said, if you'd asked."

You climb down. You're quite careful how you do it.

-> lane_box2

== lane_box2
@art hob
There's still the paper, in its leather pocket.

* Take the paper -> lane_manifest
* Ask him where we're going -> lane_ask
* Climb up and look at his face -> lane_face

== lane_manifest
~ clue manifest
~ set lane_seen
~ recap You've read the manifest. Seven passengers: six living, one deceased.
It's the passenger list. The handwriting's lovely.

*Seats, seven. Fares, seven, paid in full by the gentleman. Living, six. Deceased, one.*

There aren't any names. Where the names should go, there are seven little drawings of chairs.

---

You count. You, four others when you started, somebody's warm glove. That's six. And one under the sheet.

So that's all right. It adds up. You stand in the lane for a while with the paper in your hand, wondering why it doesn't feel as though it does.

-> lane

== lane_leave
@art coach
{if alive.nettle}
-> nettle_ask
{else}
-> nettle_gone
{end}

== nettle_ask
@art nettle
Nettle has a notebook open on her knee. When you sit down, she shuts it, but she isn't quick enough.

It's a drawing of a hole, properly done, with all the sides marked. *5 ft 9½. Shoulders 17. Seven deep.*

~ clue measure
"You've a customer," you say.

"I've always got a customer."

{if clue.manifest}
You show her the manifest. She looks at the writing, not the words. "That's him. That's who wrote to me," she says. "That's the same loopy G."
{end}

~ confront nettle right=measure

@art nettle
{if right}
~ trust nettle 2
~ set nettle_told
"I'm not allowed to say whose," says Nettle. "It's not a rule. It's just manners."

"Is it the man under the sheet?"

"I did him while you were all asleep. I pulled the sheet tight." She opens the notebook, and finds another page. "Five foot six. He's little. It's never him."

---

{if trust.nettle>=3}
She looks at you. She just goes on looking. She has very pale eyes, and there's no harm in them.

"I'd do it nicely," says Nettle. "Whoever it was. I'd want them to know that."
{else}
She closes the book, and snaps the elastic round it.

"Go to sleep," says Nettle. Then she seems to hear what she's said, and is embarrassed, and looks out of the window.
{end}
{end}
{if wrong}
~ trust nettle -1
"No," says Nettle. "You're just picking things up and showing them to me. My dog did that."
{end}
{if quiet}
"Good," says Nettle, after a while. "Most people ask." She sharpens the pencil with the edge of the spade.
{end}
-> sit_three

== nettle_gone
You sit down in your place. There's chalk on the floor, between your feet. You must have been resting your boots on it all night.

It's a drawing of a hole, properly done, with all the sides marked. *5 ft 9½. Shoulders 17. Seven deep.*

~ clue measure
---

It'll have been Nettle who did it. You look at the man under the sheet, and try to judge the length of him, sitting down.

You're no good at it. You haven't the eye. But you don't think he's as tall as that.

-> sit_three
`;
