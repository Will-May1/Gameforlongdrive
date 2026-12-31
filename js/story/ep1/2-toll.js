// SPOILERS
import { MOURN } from './mourn.js';
export default `
== toll_arrive
@art toll
~ newstop
~ recap The coach has stopped at a toll house, and the bar is down.

There's a light ahead. It's the first you've seen that didn't belong to the coach.

A low white house. An iron bar across the road. A window with a man in it, writing.

"Toll," says the coachman, through the roof. "He'll want paying."

---

"Paying what?" Bram asks.

It's some time before the answer comes. "He'll say."

You ought not to go alone. You ought not to take anybody you'd mind losing. You sit there for a moment with both of those.

~ coach Get down

@art toll
The yard is all iron: rails, hooks, hoops off barrels, laid out in rows by someone tidy. The window is fifty feet away.

{if with.bram}
"I'll go first," says Bram, and waits for you to go first.
{end}
{if with.crane}
Crane has her sleeves rolled already. "If I say run," she says, "it won't be a figure of speech."
{end}
{if with.agnes}
Mrs Penhallow steps over a puddle as if it had been left there by a servant.
{end}
{if with.nettle}
Nettle scuffs the ground with her heel. "Shallow," she says. "People in a hurry."
{end}

---

Something is standing in one of the rows, very straight, pretending to be iron.

~ ordinary level=2 place=yard

{if lost}
@art toll
You come round sitting against the coach wheel. Somebody has put your hat on for you. You don't own a hat.

You take it off, and put it down, and start across the yard again. This time nothing stops you.
{else}
@art toll
You leave it where it falls. It's an improvement on the rest of the row.
{end}

-> toll_yard

== toll_yard
@art toll
The man in the window is still writing. He hasn't looked up. From here you can hear the pen.

* Go round the back of the house -> toll_back
* Look at the plate on the sill, where the money goes -> toll_plate
* Look at the coach -> toll_paint
+ Leave the lamplight -> toll_hunt
+ Go back to the coach for a while -> toll_coach
+ Go up to the window -> toll_window

== toll_coach
~ coach Get down again
-> toll_yard

== toll_hunt
You walk out until the lamps are small, and stand still. You don't have to wait long.

~ hunt level=2 place=yard

-> toll_yard

== toll_paint
The bar has caught the coach's side. There's a long scrape in the green paint, and it's black underneath. Not dirt. Good black paint, in several coats, by someone who was paid properly.

---

~ clue paint
There are brass plates along the bottom of the door. You get a nail under one. Behind it is a socket, about where you'd put a handle, if you had six men and something long to carry.

You press the plate back. It's quite hard to make your thumb let go of it.

-> toll_yard

== toll_plate
It's a pewter plate, with coins in it for show. A queen with a bun. A bearded king. A different bearded king. A man in a crown made of leaves.

{if alone}
You go through your own pockets to compare. There's a coin in the lining. The face has been rubbed completely smooth.
{end}
{if with.bram}
"Who are they all supposed to be?" says Bram, holding his own up beside them. His has a girl on it, with her hair tied back. He's proud of it: it's this year's. "*That's* the Queen," he says. The one with the bun must be fifty. She's got the same nose.
{end}
{if with.crane}
Crane lays one of hers beside them. It's the one with the bun. "She's been on the throne since I was in my cradle," she says. "Who are all these other people?"
{end}
{if with.agnes}
Mrs Penhallow turns one over with her fingertip. "My grandmother had one of these," she says. "She kept it because it was old."
{end}
{if with.nettle}
"I take these out of eyes," says Nettle. She sorts them quickly, by some rule of her own. "That's two hundred years, that dish. End to end." She's got the queen left over. "I don't know *her,*" says Nettle.
{end}

~ clue coins
-> toll_yard

== toll_back
@art toll
There's a door at the back, and it's open an inch. Through the gap you can see shelves, floor to ceiling, and every shelf is full of the same book.

You can also see something between you and the shelves. It's been folded up small to fit in the passage. It begins to unfold.

~ ordinary level=2 place=yard

{if lost}
@art toll
You wake in the yard, with grit in your cheek. You have a book under your arm. You must have held on to it the whole time.
{else}
@art toll
You step over it, and take down the nearest book.
{end}

---

One line for every night. The date, the hour, the toll. Under *Vehicle*, always the same thing, in the same hand.

*Green coach. Seven.*

---

You turn back a year, and then ten. You take down another book, and another. The ink goes brown. The spelling goes strange. The hand never changes.

On the oldest shelf there's a book with a drawing on its first page, a plan for a house that hasn't been built yet. Under it, in brown ink: *Green coach. Seven.*

~ clue ledger
~ recap You're at the toll house. The ledger says your coach has been passing it every night for centuries.
-> toll_yard

== toll_window
@art toll
~ recap You're at the toll house window. The keeper wants paying before he'll lift the bar.

The keeper puts down his pen. He has a kind, tired, official sort of face.

It takes you a moment to see where the sill stops and he starts. It takes you another to see that it doesn't.

---

The wood goes into his ribs like a drawer into a desk. There are hinges in his shoulders. He's been sitting at this window for so long that somebody would have to choose, now, which of them was the house.

"One toll," he says. "One passenger, who won't be missed. You may take a moment. Most people don't need it."

-> toll_offer

== toll_offer
"One passenger," says the keeper. He turns to a clean line.

* Offer him the man under the sheet -> offer_sheet
* Offer him your own name -> offer_name
+ [clue.ledger] You've been paid already. Every night -> offer_ledger
+ {with.crane} Give him Crane -> give_crane
+ {with.bram} Give him Bram -> give_bram
+ {with.agnes} Give him Penhallow -> give_agnes
+ {with.nettle} Give him Nettle -> give_nettle
+ Refuse to pay -> toll_fight

== offer_sheet
He looks past you at the coach. He looks for quite a long time.

"No," he says. "That one's paid. That one paid for everybody."

He seems surprised that you'd bring it up.

~ set sheet_paid
-> toll_offer

== offer_name
You open your mouth to give it, and there's nothing in there. He waits, with his pen up.

"I can't take that," the keeper says at last, gently. "It's blank. I'd have to put something down." He looks at you more closely, and then he moves back from the window, as far as he can. It isn't far.

-> toll_offer

== offer_ledger
"Paid?" says the keeper.

You put the book on the sill and open it. You show him the line. You turn the page and show him the line. After the ninth or tenth page he puts his hand flat on the paper, to stop you.

---

"I thought it was a busy road," he says.

He looks at the pen, and at his hand, and at the place where his hand goes into the desk. You watch him work out how long he's been here. He does it carefully, carrying the numbers.

"I had a little girl," he says. "She was only going to be ten minutes."

---

He lifts the bar himself. It takes all of him to do it, and when it's up, you hear something in the house give way, from the cellar to the roof. He puts his head down on the ledger like a man at the end of a long day.

! That counts.

~ set toll_talked
~ item watch
~ xp 29
@art toll
His watch is lying on the sill. It stopped some time ago. You take it, because nobody else is going to.

{if with.crane}
~ trust crane 1
"That was well done," says Crane. She doesn't say it as if it were a comfort.
{end}
{if with.agnes}
~ trust agnes 1
Mrs Penhallow closes his eyes for him. She does it briskly. She's had the practice.
{end}
{if with.bram}
~ trust bram 1
Bram takes his cap off. He goes on holding it all the way back to the coach.
{end}
{if with.nettle}
~ trust nettle 1
"You can't bury that," says Nettle, looking at the house. "You'd need a hole the size of a house." She thinks it over. "I could do it, though."
{end}
-> toll_after

== give_crane
~ kill crane given
~ set gave_crane
Crane doesn't argue. She looks at you for a moment with real interest, as if you'd just shown her a symptom.

"I see," she says. "Yes. I did wonder."

She puts down her bag, where you'll be able to reach it, and goes in.
-> gave

== give_bram
~ kill bram given
~ set gave_bram
Bram laughs. Then he looks at your face, and goes on laughing for a second or two, because it has nowhere else to go.

"No, fair enough," he says. "No. Somebody was going to, sooner or later."

He ducks his head under the lintel, like a man going home.
-> gave

== give_agnes
~ kill agnes given
~ set gave_agnes
"Well," says Mrs Penhallow. She takes off her gloves, folds one inside the other, and gives them to you to hold.

"I should have done exactly the same," she tells you, "only I'd have been quicker about it."

She doesn't look back. You think that's the worst thing she could have done, and that she knows it.
-> gave

== give_nettle
~ kill nettle given
~ set gave_nettle
Nettle looks at the window, and at you.

"You're the wrong way round, you are," she says. You don't know what she means by it, and she doesn't stop to tell you.

She takes the spade as far as the door. Then she thinks better of it. She comes back, and wedges it behind her seat, and ties her notebook to the handle. "Somebody'll want that," says Nettle.
-> gave

== gave
---

The door closes. The keeper blots his line.

You don't hear anything. You stand there listening, so you know that you didn't hear anything.

The bar goes up.

~ trust crane -2
~ trust bram -2
~ trust agnes -1
~ trust nettle -2
~ set gave
-> toll_after

== toll_fight
"Then it's a fine," says the keeper.

He stands up. The window stands up with him. So does the wall.

~ major toll place=yard

@art toll
{if lost}
~ set toll_name
You wake with your cheek on the boards of the coach, and the wheels turning. The bar is behind you. So he's been paid.

You check everybody. You check yourself. There was a word, just now, in the dream, the beginning of a name, and you were so close to it.

You look for it, and there's a neat ruled line where it used to be.
{else}
He comes down in the wrong order: the roof, then the man, then the window. The bar goes up on its own.

In the bricks, the hand with the pen is still moving. You find you can read it from here. *Green coach. Seven.*
{end}
-> toll_after

== toll_after
{if !clue.ledger}
---

There are books all through the wreckage of that night, when you think back on it: books on the shelves behind him, books in his lap. Every page you saw had the same line. *Green coach. Seven.* Some of those pages were very old.

~ clue ledger
{end}
+ Look back at the toll house -> road_two

== road_two
@art coach
~ recap You're back on the road after the toll house. Something is on the roof.
~ newstop

The dark has closed up behind the wheels. You can't even see where the bar was.

{if gave}
Nobody asks. They look at the empty place, and then they each find something else to look at. When you sit down, the person next to you moves their coat.

---
{end}
${MOURN}
+ Settle back in your seat -> road_night

== road_night
@art coach
The coach goes on. It ought to be getting light. You've all had that thought by now, and nobody has shared it.

{if living>=2}
One after another they drop off to sleep, with their mouths open. You shut your eyes, to be companionable. You go on sitting there behind them, wide awake.
{end}
{if living=1}
The one of them who's left falls asleep, in the end. You don't. You aren't even tired.
{end}
{if living=0}
You've the coach to yourself, except for the man under the sheet. You ought to be tired. You sit and wait to be tired.
{end}

---

Then there are three knocks on the roof. They're slow, and there's something polite about them.

The coachman knocks twice.

{if alive.agnes}
Mrs Penhallow's eyes are open. She's looking at you, and she's shaking her head, very slightly, from side to side.
{end}

* Keep quiet -> roof_quiet
* Say "Who is it?" -> roof_ask
* Climb up and look -> roof_climb

== roof_quiet
You all keep quiet. The coach is so quiet you can hear the lamp burning.

{if alive.agnes}
~ trust agnes 1
{end}
"Agnes?" says a voice from the roof. It's a warm, reasonable voice, with a bit too much water in it. "Aggie. I can smell your scent."

Fingers come over the top of the window. There are more of them than there should be, and they're wet.

-> roof_fight

== roof_ask
"It's only me," says a voice from the roof. It's a warm, reasonable voice, with a bit too much water in it. "I've come about the funeral."

{if alive.agnes}
~ trust agnes -1
"Oh, you *stupid* creature," says Mrs Penhallow. It takes you a moment to see that she means you.
{end}
Fingers come over the top of the window. There are more of them than there should be, and they're wet.

-> roof_fight

== roof_climb
You put your head and shoulders out into the cold, and look.

Somebody is kneeling on the luggage in his good suit, with his hand raised to knock. He has turned his face a little to one side of you, politely, as if you weren't dressed. There's a great deal of it, and most of it's on upside down.

"I'm looking for my wife," he says.

-> roof_fight

== roof_fight
Something heavy swings itself down, off the roof and on to the step, and the coach leans over to meet it.

It isn't all him. He's brought something along to carry him.

~ coach Open the door

~ ordinary level=3 place=road

@art coach
{if lost}
You wake up in your seat with your collar straightened. The window has been closed again. Everybody is being very careful not to look at the roof.
{else}
It lets go of the coach somewhere in the dark. You hear it hit the road. You hear it start to walk.
{end}

{if alive.agnes}
-> widow
{else}
-> widow_gone
{end}

== widow
@art agnes
Mrs Penhallow has bitten through the finger of her glove. She takes it off to look at the damage.

There's a ring on that hand, a thick one, black enamel with gold letters. She sees you reading it, and she lets you.

*Edwin Penhallow. Departed this life.* And a date.

---

~ clue ring
~ set ring_read
You ask her what the date is today. She tells you at once. She's off by eleven years.

"He'll be back," says Mrs Penhallow. "He is a very patient man." She puts the glove on again. "You had better ask me, I suppose. I can see that you are going to."

~ confront agnes right=ring

@art agnes
{if right}
~ trust agnes 2
~ set agnes_told
"Yes," she says. "Eleven years. I have been going to that funeral for eleven years. I have been to it, I think, a great many times."

She folds her hands.

"It was in his soup. He knew. He looked at me and he finished the bowl. I have never understood that. I've been hoping he would tell me, but he only ever wants to come in."

---

It's a very ordinary voice. You could be talking about curtains.

"I'll come with you, wherever you're going," she says. "I should like to be of use. And he doesn't seem to like you at all, does he? I noticed that. He wouldn't look at you straight."
{end}
{if wrong}
~ trust agnes -1
She listens to the end. She has beautiful manners.

"How interesting," says Mrs Penhallow. "I thought for a moment you'd understood something." She closes her eyes, and that's the end of the conversation.
{end}
{if quiet}
You leave it alone. There's a short silence, in which you can both hear the road.

"Thank you," says Mrs Penhallow at last, sounding as if it had cost her something.
{end}
-> road_two_end

== widow_gone
There's something on the step, where it was holding on. You reach out and pick it up: a man's ring, black enamel with gold letters.

*Agnes Penhallow, his wife. Departed this life.* The date is eleven years old.

---

~ clue ring
You turn it over. Inside, where only the wearer would see it, somebody has scratched four words with a pin.

*I knew. I ate.*

{if gave_agnes}
You still have her gloves in your pocket. You put the ring in with them.
{end}
-> road_two_end

== road_two_end
@art coach
{if ticket}
You think about tickets for a while. Somebody bought them. You look at the man under the sheet, and the sheet moves in and out a little, with the rocking of the coach.
{else}
You look at the man under the sheet for a while. The sheet moves in and out a little, with the rocking of the coach.
{end}

Outside, the dark has started to smell of apples.

* See who's awake -> sit_two
* Watch the window by yourself -> orchard_watch

== orchard_watch
You watch. After a time there are trees, in rows, coming up to the edge of the lamplight and going away again. There's something wrong with the fruit.

You put your hand to the window. The glass has fogged from everybody's breathing. You wipe it clear, and it stays clear in front of you, and you go on looking out.

-> sit_two
`;
