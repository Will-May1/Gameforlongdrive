// SPOILERS
import { MOURN } from './mourn.js';
export default `
== inn_arrive
@art coach
${MOURN}
~ recap The coach is coming up to an inn, with all its lights on.

There's a noise, and it's so long since you heard it that you have to think what it is. It's a lot of people enjoying themselves.

@art inn
~ newstop
An inn. Three floors, and a lamp in every window, and a painted sign as big as a door. *THE HALFWAY.* There are other coaches in the yard. There's a smell of onions.

"Half an hour," says the coachman.

---

{if living>=2}
They look at each other. You see it go round the coach like a yawn: *a chair. A fire. A bed.*
{end}
{if living=1}
"Oh, thank God," says the only other person left alive in here. It comes out before they can stop it.
{end}

The other coaches in the yard are green. All of them are green. The nearest has moss up to its windows.

~ coach Get down

@art inn
It's forty paces to the front door. There's straw down, to keep the mud off people's shoes.

{if with.agnes}
"I shouldn't eat the soup," says Mrs Penhallow.
{end}
{if with.nettle}
"That's a lot of coaches," says Nettle, "for nobody ever leaving."
{end}
{if with.crane}
"Nobody's coughing," says Crane. "All those people, in the winter. Listen. Not one of them's coughing."
{end}
{if with.bram}
Bram breathes in the onions, all the way to the bottom of his lungs. "It's a trap, isn't it?" he says sadly.
{end}

An ostler comes to take your coat. He goes on coming for some time after he's reached you.

~ ordinary level=6 place=inn

@art inn
{if lost}
You wake up in the straw. Someone has put a pillow under your head. It's embroidered. *STAY.*
{else}
It folds up on the straw. In the taproom, somebody starts another song.
{end}
-> inn_yard

== inn_yard
@art inn
The front door is standing open. It's very bright in there. Everyone in the window is laughing at the same time.

* Look into the other coaches -> inn_coaches
* Look in at the window -> inn_window
+ Leave the lamplight -> inn_hunt
+ Go back to the coach for a while -> inn_coach
+ Go in -> inn_inside

== inn_coach
~ coach Get down again
-> inn_yard

== inn_hunt
You go round by the stables. There's a kind of dark there that has been swept up into corners.

~ hunt level=6 place=inn

-> inn_yard

== inn_coaches
Seven seats. Seven people, all sitting up straight, with their hands in their laps and their hats on. The doors are locked. They've been locked from in here.

One of them's left a message on the glass, back to front, so you'd be able to read it. *DON'T SAY YOU'RE TIRED.*

---

There's a bag up on the rack. You reach in past them for it, and say excuse me.

~ item saw
One of the hats turns.

~ ordinary level=6 place=inn

@art inn
{if lost}
You wake in the straw again. It's getting to be quite familiar. You've still got the bag.
{else}
You shut the door of the coach as quietly as you can. It seems only decent.
{end}
-> inn_yard

== inn_window
You cup your hands against the glass. There must be forty of them in there, singing. You don't know the song, but you find that you're moving your lips.

A fat man wipes his mouth. A woman by the fire wipes hers. Then the boy with the tray, then everybody else, one by one along the benches, until it gets to the end and the last man wipes his.

You look at the floor. They've all got their feet under the tables. You can't see a single foot.

~ set inn_feet
-> inn_yard

== inn_inside
@art taproom
~ recap You're inside the Halfway Inn. Everyone is very pleased to see you.

"There you are!" says the landlord. He's come round the bar with his arms open. He's got a lovely face. You feel that you've seen it before, on somebody you were always glad to see.

"Sit, sit, sit. You'll be tired," he says.

---

A chair touches the back of your knees. There's a plate in front of you, and it's hot. Everybody at the table has turned to watch you eat.

{if living}
The others are coming in behind you. Somebody has already got their coats.
{end}

* I'm not tired -> inn_not_tired
* Eat something -> inn_eat
* {inn_feet} Look under the table -> inn_table

== inn_not_tired
"Not tired!" says the landlord, to the room, and the room roars. Then it stops, all at the same moment, and he looks at you again.

"No," he says slowly. "No, you're not, are you? Well, I never. You're not even a little bit."

He's still smiling. It has just got nothing to do with his eyes.

-> inn_morning

== inn_eat
It's beef. You can see that it's beef. You put it into your mouth, and you chew it, and you might be chewing your own tongue.

"Good?" says the landlord.

Forty people are leaning forward. You swallow. They all swallow.

-> inn_morning

== inn_table
You drop your fork, and bend down to get it.

There aren't any feet. All the legs go down together into something wide and pink, like the root of a tooth. It goes under every table. It goes up behind the bar, and in at the bottom of the landlord's trousers. It's tapping along to the tune.

You come up with the fork.

"Found it?" says the landlord.

~ set inn_seen
-> inn_morning

== inn_morning
@art window
"You'll have been wondering about the morning," says the landlord. "They all do. Well, we've got it here. We keep it upstairs, special."

He takes hold of a curtain at the end of the room, and pulls it to one side.

---

There's daylight.

It's lying across the floorboards in a long yellow square. Beyond the glass there's a field, and a gate, and a bit of blue. You can see a bird. You didn't know until now that you'd been holding your shoulders up around your ears.

"There," says the landlord. "Who's first?"

~ set tempted
{if living}
Behind you, somebody has started to cry.
{end}

* Go and touch the window -> window_touch
* Watch the others' faces -> window_faces

== window_touch
~ clue daylight
You walk down the room, and put your hand out into the sunshine. It isn't warm. You touch the glass, and your fingertip comes away blue.

You look at it. It's paint. It's still wet. When you look closely at the bird, it's a tick, the kind a child would do.

---

"Ah," says the landlord, "now, you weren't to touch it."

{if living}
You turn round and hold your finger up, so that they can all see. It's a very small patch of blue. It's enough. You watch the light go out of them, one after another, and you've never felt so cruel.

~ trust crane 1
~ trust bram 1
~ trust agnes 1
~ trust nettle 1
{end}
~ set showed
-> host_choice

== window_faces
{if living}
They've all got the same look. You've seen it on people coming up the stairs from a sickroom, when it's over. The yellow light is on every face, and it hasn't put a single shadow behind them.

That's what's wrong with it. You look at the floor. There aren't any shadows.
{else}
There's nobody left to watch. You look at the forty of them, then, with the light full on them. It hasn't put a single shadow behind them.

You look at the landlord. He doesn't have one either. You do.
{end}

---

You go up close. The field is only as deep as a brushstroke. The paint is still wet.

~ clue daylight
{if alive.agnes & trust.agnes<=-1}
-> window_agnes
{end}
{if alive.crane & trust.crane<=-1}
-> window_crane
{end}
{if alive.bram & trust.bram<=-1}
-> window_bram
{end}
{if alive.nettle & trust.nettle<=-1}
-> window_nettle
{end}
-> host_choice

== window_agnes
@art agnes
~ set leaving_agnes
Mrs Penhallow walks past you. She has taken off her hat.

"It's paint," you tell her. "It's not real."

"I dare say," says Mrs Penhallow. "But he isn't in it."

* Hold on to her -> window_hold
* Let her go -> window_let

== window_crane
@art crane
~ set leaving_crane
Crane walks past you. She's unpinning her watch.

"It's paint," you tell her. "It's not real."

"I know what a morning looks like," says Crane. "I've seen them all. I've seen every one, for years." She isn't angry. "I don't think I ought to take your word for things. Do you?"

* Hold on to her -> window_hold
* Let her go -> window_let

== window_bram
@art bram
~ set leaving_bram
Bram walks past you. "I can see the harbour," he says.

"It's a field. It's paint, Bram, it's not real."

"You'd say that, though." He says it quite gently. "You'd say that, if it was."

* Hold on to him -> window_hold
* Let him go -> window_let

== window_nettle
@art nettle
~ set leaving_nettle
Nettle walks past you with her spade on her shoulder.

"It's paint," you tell her. "It's not real."

"You would think that," says Nettle. "It's not for you, is it?"

* Hold on to her -> window_hold
* Let her go -> window_let

== window_hold
You get hold of a sleeve and you don't let go of it. You're dragged a yard across the boards. You're hit in the mouth, hard, by somebody who means it.

~ hurt 10
Then the weight goes out of the arm. The two of you stand there, breathing like horses, a foot away from a field that somebody has painted on a wall.

"All right," says a small voice. "All right. I can smell the turpentine."
-> host_choice

== window_let
~ set let_go
You let go.

It's only a step up. The paint closes over them without a ripple, and for a second there's a new figure in the field, a long way off, waving. Then it dries.

{if leaving_agnes}
~ kill agnes let
{end}
{if leaving_crane}
~ kill crane let
{end}
{if leaving_bram}
~ kill bram let
{end}
{if leaving_nettle}
~ kill nettle let
Something clangs. It's her spade. It's lying on the boards, on this side. It must have been too real to go in. You'll have to put it back behind her seat, where she could reach it.
{end}
{if living}
Nobody who's left says a word to you.
{end}
-> host_choice

== host_choice
@art taproom
"That's one way to look at it," the landlord says to the room. "But they do all come round. You've had a long day, and you're worn out." His arms are still open. They've got longer. "Say you're tired. It's all you have to do."

Nobody's singing now. All forty of them get up from the tables, in one movement, like a cloth being lifted by the middle.

* {inn_seen} Stamp on the floor -> host_stamp
* [clue.daylight] Tell him it's a terrible painting -> host_painting
* I've never been tired in my life -> host_never

== host_stamp
You bring your heel down on the boards as hard as you can.

Every one of them says "*Ow.*"

~ set stamped
-> host_fight

== host_painting
"The bird's wrong," you tell him. "And there aren't any shadows. You've never seen one, have you? A morning. You've only ever been told."

The whole room looks at the window. It looks for a long time. Forty lips begin to shake.

"I did it from memory," the Host says. "It was somebody else's memory. I thought it was good."

-> host_fight

== host_never
You hear yourself say it, and hear how true it is.

It goes round the tables in a whisper. *Never tired. Never tired. What is it? What have they brought in?*

"Then what are you doing in my house?" says the Host.

-> host_fight

== host_fight
@art taproom
{if living & alone}
There isn't time to call for anyone. They're all on the wrong side of the room.
{end}

It stands up. It turns out that the inn was sitting down.

~ major host place=inn

@art inn
{if lost}
{if living}
You wake up on the coach step, in the mud. The door's shut. All the lights are going out, floor by floor, and somebody is missing.

~ takeleast host
In the last lit window, there's a table being laid. There's someone sitting at it, in a clean collar. They've got their back to you. All along the bench, one after another, people are patting them on the arm.
{else}
You wake up on the coach step, in the mud. The door's shut. All the lights are going out, floor by floor.

It could have kept you. It had you, and it's put you outside, like something the cat brought in.
{end}
~ set host_won
{else}
The roof comes down softly, all in one piece, like a hat being put on. The lamps go out. The singing gets quieter, and further down, until you're standing in a field with some green coaches in it.

You look round for the morning. There's a square of canvas in the mud with a bird on it.
{end}

---

"Half an hour," says the coachman. "All aboard."

+ Get in -> last_mourn

== last_mourn
@art coach
~ recap You've left the inn. The man under the sheet moved.
{if living}
You find your own seats without looking.
{else}
You find your own seat without looking.
{end}
${MOURN}
+ Shut the door -> last

== last
@art coach

{if living>=2}
You all sit without speaking. You find you've counted them. You do it again.
{end}
{if living=1}
There are two of you now, and the sheet. You find that you're sitting on the same side, close together, the way people do in church.
{end}
{if living=0}
You sit by yourself, across from the sheet. It's the only company you've got, and you've started to feel quite kindly about it.
{end}

The coach pulls away. There's a bump at the gate, and the lamp swings, and the sheet slides down six inches.

---

It stops there. Then it's pulled back up.

A hand has done it. There's a hand, holding the edge of the sheet, with clean nails and a good cuff. It tucks the cotton in under a chin, like somebody who's cold, and still half asleep.

+ Lift the sheet -> last_sheet

== last_sheet
@art sheet
{if alive.crane}
Crane gets there first. She turns the sheet back, and puts two fingers under the man's jaw. She has to do it twice. Her hands aren't steady.

"Seventy," says Crane. "Seventy-two. It's perfect. He's asleep." She sits back on her heels. "He's just *asleep.* He's been asleep the whole time."
{else}
There's nobody else to do it. You turn the sheet back, and put two fingers under the man's jaw, where you've seen it done.

It's as steady as a clock. He's warm. He's fifty or so, and stout, with a neat little beard, and he smacks his lips, and turns his cheek against the seat. He's asleep. He's been asleep the whole time.
{end}

---

{if alive.bram}
"Well, that's good news," says Bram. "Isn't it? That's one better than we thought." He looks round for somebody to agree with him.
{end}
{if alive.agnes}
"Then somebody has made a mistake," says Mrs Penhallow, "with the paperwork."
{end}
{if alive.nettle}
Nettle doesn't say anything. She's looking at her boots.
{end}
{if living=0}
You laugh. It sounds loud in there. All that way, and all those people, and the one that everybody was sure about is the only one who's going to be all right.
{end}

{if clue.manifest}
You've still got the manifest. You hold it up to the lamp, though you know quite well what it says.
{else}
~ clue manifest
A paper has fallen out of the sheet. It's a passenger list, in lovely handwriting. You hold it up to the lamp.
{end}

---

*Living, six. Deceased, one.*

{if living}
You look up. They've all done the same sum. Everybody is looking at everybody else, round and round, from face to face, and nobody wants to be the first to stop.

It's very cold, now that the door's been open. Their breath goes up in the lamplight. You watch it to calm yourself. There's one for every one of them, and one from the man in the corner, small and even.
{else}
It's very cold, now that the door's been open. The man's breath goes up in the lamplight, small and even. You watch it, to calm yourself. There's his. It goes up, and it's gone. There's his again.
{end}

---

You count them. It's something to do.

Then you put your hand in front of your own mouth, and breathe out, and wait.

+ Breathe out again -> finish

== finish
@art black
! One deceased.

~ recap The end of episode one.
~ end
`;
