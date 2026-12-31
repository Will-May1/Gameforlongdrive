// SPOILERS
import { hub } from './talk.js';
import { MOURN, EVERY } from '../ep3/talk.js';
export default `
== four_start
@art coach
~ newstop
~ recap It has stopped breathing, so that it can listen. Nobody must make a sound.

Nobody breathes.

It's easy, for you. You only have to stop pretending.

{if living}
It's harder for them. You look along the seats. They've all got their lips shut tight. They're looking at each other over the tops of their hands. Somebody's going red. Somebody has got their eyes shut, and is counting on their fingers.
{else}
It's harder for Mr Gilpin. He's got both hands over his mouth, and the sheet over his hands. Above it, his eyes are getting rounder.
{end}

Under the floor, under the road, something's got its head on one side.

---

A minute goes by. You've never known how long one was. Mr Gilpin has turned the colour of a plum.

* Take hold of the nearest hand -> four_hand
* Keep your eyes on the window -> four_window

== four_hand
You take hold of it. It grips you so hard that you hear something click, and it's one of yours. It doesn't matter. You've got nine others.

You hold on. *Not yet,* you think, as loudly as you can. *Not yet. Not yet.*

Then you wonder how you know to say that.
-> four_turn

== four_window
Outside it's completely black. All down the road you can see the other lamps, thousands of them, perfectly still. In the nearest one there's somebody at the window. They've got their hand over their mouth, too.

They see you looking. They shake their head, very slightly. *Don't.*
-> four_turn

== four_turn
@art coach
It lets go.

It comes up like a wave under a boat. The road goes with it, and so do you. All the luggage comes down. The lamp swings right up to the ceiling. For a time the window's full of road, and then of sky, and it's going across from left to right in great soft folds, like somebody dragging a quilt.

You come down on your wheels. You've no idea how.

"It's rolled over," says the coachman.

---

You wait. You all know how it goes. It'll go down now, and there will be the long, long gap.

It goes down. It comes up. It goes down. It comes up.

~ clue waking
{if alive.crane}
"Four a minute," says Crane. "That's not asleep. That's hardly even *dozing.*"
{else}
It's four times a minute. You used to be able to eat an apple between one and the next.
{end}

+ Look outside -> four_shaken

== four_shaken
@art road
The road isn't where it was. It's been rucked up, like a rug. All sorts of things have been shaken out of it. They've been down in the creases for a very long time, and they're blinking.

One of them has had a bad fright, and it wants to hold on to somebody.

~ coach Get down

~ ordinary level=17 place=road

@art road
{if lost}
You wake up with your face in the ruts. It's still holding on to you. It takes you some time to undo all its fingers, and then it goes away by itself, sucking one of yours.
{else}
You put what's left of it back in a crease, and pull the road up over it.
{end}

+ Get back in -> four_gilpin

== four_gilpin
@art gilpin
"It's never done that," says Mr Gilpin. He's quite white. "I've had them scream. I've had *fires.* I once had a brass band. In all this time it's never so much as turned over."

He looks at you.

"It's what you did at the grave," he says. "It's that star. It felt it."

* Is that a good thing? -> four_good
* Shall I stop? -> four_stop

== four_good
You both look at your arm, to see.

! Yes.

! And no.

"That's what I was afraid of," says Mr Gilpin.
-> four_road

== four_stop
You both look at your arm, to see.

! Do not stop.

It's come up so fast that the ink has run.
-> four_road

== four_road
@art coach
You go on. There isn't a great deal else you can do. You notice that the coachman has stopped knocking the mud off his wheels at every halt. He's going a bit faster.

{if edwin_follows}
There's a cough from the roof. "I don't want to be a nuisance," says Edwin Penhallow. "Only somebody's hat has blown off. It was a very *nice* hat."
{end}

You can smell something. It gets in round the edges of the door. It's cold, and it's green, and it's a little bit off.

{if alive.bram}
Bram has put down his cards. "That's *low tide,*" he says.
{else}
It's low tide. You know that somebody once told you all about it. You look at the seat he told you from.
{end}

+ Shut the window -> carriage_three

${hub('carriage_three', 'strand_arrive', `{if living}
There's a mile or so of it to go. You can hear gulls. You're nearly sure that they're gulls.
{else}
There's a mile or so of it to go. You can hear gulls, or something that does gulls. Mr Gilpin is looking for his hat under the seats.
{end}`, EVERY)}

== strand_arrive
@art strand
~ newstop
~ recap The road has run out on a beach. There's something on it the size of a church.

The road goes down on to a beach, and it doesn't come up again.

It's miles of wet sand, as flat as a plate. A long way out there's a white line. It moves in, and hangs about, and moves off. You count. It's four times a minute.

"We'll have to wait for the tide," says the coachman. "There's one in the way."

~ coach Get down on the sand

@art strand
{if with.bram}
Bram has stopped on the bottom step. He's got one boot held out over the sand. "I used to know every stone on this," he says. He puts it down as if it might be hot.
{end}
{if with.crane}
"There aren't any shells," says Crane. She turns something over with her toe. "Those are *nails.*"
{end}
{if with.agnes}
"I was brought to the sea once," says Mrs Penhallow. "I was told that it would do me good. I thought that it was very *repetitive.*"
{end}
{if with.nettle}
"You can't dig in sand," says Nettle. She doesn't trust it. "It keeps coming back in to look."
{end}
{if with.tamsin}
"Oh, *light,*" says Miss Vale. There isn't really. It's only that the wet's got hold of your lamp, and it's passing it along.
{end}

The tide has left a line of things behind it. You've got to get over it to go anywhere. One of the things gets up.

~ ordinary level=17 place=strand

@art strand
{if lost}
You wake with water running in and out of your ears. You've been left along the line with everything else, quite neatly, between a boot and a bottle.
{else}
It lies down again. In a bit the water comes up and has a look at it, and takes it away to use for something else.
{end}
-> strand_yard

== strand_yard
@art strand
There's a hill at the far end, with the road going up it. Between here and there is the thing that's in the way.

* Look in the rock pools -> strand_pools
* Go over to the boats -> strand_boats
+ Leave the lamplight -> strand_hunt
+ Go back to the coach for a while -> strand_coach
+ Walk up to the thing in the way -> strand_crab

== strand_coach
~ coach Get down again
-> strand_yard

== strand_hunt
You walk straight out, towards the white line. It isn't as far as it looks. It's been coming to meet you.

~ hunt level=17 place=strand

-> strand_yard

== strand_boats
There's a row of boats pulled up on the sand, upside down. They've all got a name on the back, in white paint. *Margaret,* says the first.

*Margaret,* says the next one. *Margaret. Margaret. Margaret.* There are forty of them. He only ever told anyone the name of one.

---

There's a man sitting on the last boat, mending a net. He has very good hands. You can see every hair on them, and the place where a hook went in once.

You look up from the hands. There's a jersey, and a pipe. In between the pipe and the hat there isn't anything. It's quite smooth. It's been left till later.

"All right?" he says, round the pipe. You can tell that it's all he ever says.

{if alive.bram}
~ trust bram 1
You tell Bram about it. "He *was* quiet," says Bram. It's a good while before he says anything else. "I never said what he looked like? I must have said. Somebody must have *asked* me."
{end}
-> strand_yard

== strand_pools
@art strand
You get down on your knees, by a pool, with the lamp.

It's as clear as a window. There's weed in there, and a starfish, and a very small blue sky. There's a very small boy as well. He's about as long as your finger. He's standing in the bottom of it with his trousers rolled up, and he's roaring.

There's a crab got hold of him by the thumb. He's got hold of the crab.

---

Somebody puts their boots down on either side of him. You can only see up to the knee.

"Well, *one* of you's got to go first," says a man's voice, not cross at all. "It's not going to be him, son. He's only a crab. He hasn't got the brains."

~ clue crab
The boy thinks about it. You see him make up his mind. He's got his whole face screwed up. He opens his hand.

Then something comes up through the sky, and has you by the wrist.

~ ordinary level=17 place=strand

@art strand
{if lost}
You wake up with your head in the pool. You've had your eyes open. There's a starfish on one of them, being careful.
{else}
You get your hand back. The pool's only water now. When it's settled, there's nobody in there but you.
{end}
-> strand_yard

== strand_crab
@art c_crab
~ recap There's a crab the size of a church. It won't let go of what it's holding.

It's a crab. You walk along beside it for a while before you're sure.

It's as big as Low Carrow church. It's all over barnacles, and the barnacles have fingernails. It isn't doing any harm. It's only sitting there, across the whole of the beach, with one claw shut and held up against its chest, like somebody minding a purse.

There's a hand sticking out of the end of the claw. It's a boy's. It's got hold too.

---

"Let go," says somebody very small, from inside. He's been saying it for so long that he's lost his voice. "You let go. *You* let go."

The claw gets a bit tighter. So does the hand.

You see how it is. It's holding on because he's holding on. There's no telling any more which of them it was that started it.

-> crab_ask

== crab_ask
@art c_crab
One of the crab's eyes comes round on its stalk, and has a look at you.

* Tell it to let him go -> crab_tell
+ [clue.crab] Tell the boy to go first -> crab_settle
+ Get the claw open -> crab_fight

== crab_tell
You say it quite firmly. The eye goes on looking at you. You're only a voice, and it's heard one of those before.

"It won't," says the boy. "It's not got the *brains.*"
-> crab_ask

== crab_settle
@art c_crab
You climb up. It takes some time. You sit down on the claw, next to the hand, and you don't touch it.

"One of you's got to go first," you say.

There's a sniff.

"It's not going to be him," you say. "He's only a crab."

"It *hurts,*" says the boy.

"I know. It'll hurt when you let go, too. Then it'll stop."

It goes very quiet in there. You can feel him thinking. It comes up through the shell.

---

The fingers open, one at a time.

Nothing happens, for about as long as it takes to be frightened. Then the claw drops open, like a gate. The crab looks at it. It holds it up to one eye, and then to the other. It tries it, open and shut, open and shut. It's had that arm full for fifteen years.

It gets up. It goes off sideways down the beach, very fast, with a sort of skip.

! That counts.

---

~ set crab_settled
~ xp 72
~ item clawring
@art strand
There isn't any boy. There's a dent in the wet sand, in the shape of two bare feet, and it's filling up.

{if alive.bram}
~ trust bram 2
Bram's come down to look. He's rubbing his thumb. He's got a mark on it, a little white half moon. You've seen him rub it all night, and you'd never thought to ask.

"I *said* he told it differently," says Bram.
{end}
-> strand_after

== crab_fight
@art c_crab
You get your shoulder into the hinge of the claw, and you shove.

It isn't angry. It only wants to keep what it's got. It's got nine other legs to do it with.

~ major crab place=strand

@art strand
{if lost}
You wake a long way up the beach, on your back, with a line of small round holes going across you. It's gone off to sit somewhere quieter. You can just see it, out by the white line, with its arm held up against its chest.

It's still got hold of him. He's still got hold of it.
{else}
It goes over on its back, and all of its legs fold up, one after another. The claw's the last. It falls open.

There's nobody in it. There's only a hand, very small, shut tight on nothing. You sit by it for a while. You can't get it to open.
{end}
-> strand_after

== strand_after
+ Go up the hill -> last_hill

== last_hill
@art strand
~ recap You're on the last hill before Saltmere.

You walk up ahead of the horses. It isn't a big hill. The road's got grass down the middle of it.

Halfway up, somebody's in the hedge. They've come off the beach after you. They've left wet prints all the way up the road, and none of the prints match.

~ ordinary level=18 place=road

@art strand
{if lost}
You wake up on your back, in the grass down the middle. The horses have stopped just short of you. One of them has put a knee on either side.
{else}
You roll it down the hill. It goes a long way. You can hear it being surprised at every bump.
{end}

{if alive.bram}
-> hill_bram
{else}
-> hill_boots
{end}

== hill_bram
@art bram
{if with.bram}
Bram has got slower and slower. Ten yards from the top, he stops altogether.
{else}
Bram has got down, and caught up with you. He gets slower and slower. Ten yards from the top, he stops altogether.
{end}

"I've been here," says Bram. "I've been *here* before. I never said."

You wait.

{if copy_bram}
"Or he had," says Bram. "The other one. I've got it as clear as clear, but it's like something I've read."
{end}

---

"I'd walked for nine days," he says. "I'd got the key in my coat. I knew that when I got to the top of this I'd see the harbour lights, and I'd be home, and then it'd all have been *for* something. The lads. I'd say sorry every day, and I'd be home."

He's looking at the top of the hill as if it were a dog.

"I got to the top," says Bram. "And there weren't any lights. I thought, it's the war, they've doused them. There was only the sea. It was that flat, and that dark. It'd come right up over the roofs. And I stood here, and I looked at it for a bit. And it wasn't the sea."

* What was it? -> hill_what
* Say nothing -> hill_what

== hill_what
~ clue noharbour
"It was breathing," says Bram.

He laughs. He puts the back of his hand against his mouth, and it stops him.

"Thirty men, for that," he says, when he can. "I shut the door on thirty men, and there wasn't any *home.* It had gone already. It had gone before I'd even got my boots on. So I sat down on that milestone there. And I thought, well, the coach'll be along. I'll just wait for the coach."

---

{if trust.bram>=3}
He's never told that to anyone. You can see that he hadn't told it to himself. He puts his arm across your shoulders, and he leans, and he's extremely heavy. You're glad that you don't get tired.
{else}
He's never told that to anyone. You can see him wishing that he hadn't. He gets his cap straight. "So I don't know *what's* down there," says Bram. "I'd like that understood."
{end}
~ trust bram 1
+ Go up to the top -> salt_arrive

== hill_boots
There's a milestone near the top. It's got a kitbag leaning on it. There's a pair of army boots, side by side, very well polished, and somebody's sat down to take them off and hasn't got up again.

There's a letter in the left one. It's to his mother. It's in pencil.

---

*Dear Mam,* it says. *I am on the hill and I can see our house. I can't see it but I know where it would be. There is only a lot of dark here and it is going up and down.*

*I did a bad thing to get home early and now I am here and you are not. I don't know what it was for.*

*I will wait here for the coach. It is late. I know what you'd say.*

*Your loving son Bram.*

~ clue noharbour
You fold it up. You're holding it very carefully. You've got a feeling that it ought to be delivered.

+ Go up to the top -> salt_arrive
`;
