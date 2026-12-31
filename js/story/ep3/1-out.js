// SPOILERS
import { hub, EVERY } from './talk.js';
export default `
== three_start
@art gilpin
~ newstop
~ recap Mr Gilpin would like to know who you are. So would the Tally.

*We* had wondered. You read it again, to be sure about the *we.* Then it goes, the way they do, and there's only your arm.

Mr Gilpin has read it too. He's had a lot of practice at reading upside down.

"Who's *we?*" he says.

It doesn't tell him. It doesn't tell you, either.

---

"It's only that I'd promised to bury it," says Mr Gilpin. He's holding his hat in front of him, with both hands. "I don't say that to be unpleasant. I'm sure you're a very nice... I'm sure that you're very nice. But I can't very well do it with you stood there *in* it. You do see my difficulty."

He clears his throat.

"I don't suppose that you could get out?" says Mr Gilpin.

* Try -> out_try
* Where would I go? -> out_where
* No -> out_no

== out_try
~ set tried_out
You shut your eyes, and you try.

It's easier than it should be. You let go of the hands first, and then of the feet. You go back, and further back, feeling behind you for the wall, the way you would in a dark room.

There isn't a wall.

---

It just goes on. You're the floor of the coach, and then you're the road. You're some hills. You're eleven wet hills in a row, with a very great many lamps crawling along you, and they don't even tickle. You aren't thinking about anything. You've never had to.

Something turns over, to make room for you. It's pleased. It thinks that one of its fingers has woken up.

---

You come back so fast that you crack your head on the iron.

"No," you say. You've got hold of your own knees. "No. I can't."

"No," says Mr Gilpin, sadly. "I was rather afraid you'd say that."
-> out_end

== out_where
"I don't know," says Mr Gilpin. "Home?"

"Where's that?"

"Well, where were you before?"

You think about it. You go back as far as you can. There's lamplight, and somebody's knee, and before the knee there's nothing. It isn't dark. There's just nobody there to be in the dark.

"I wasn't," you say.

Mr Gilpin looks at his hat for some time. "No," he says at last. "Then I don't suppose that I'd get out, either."
-> out_end

== out_no
"No," you say.

"No." He nods. He even smiles a bit. "I'd have said just the same. I only thought that it was polite to ask."

He's looking at your hands while he says it. He goes on looking at them, and not at you, like somebody visiting a house they used to live in.
-> out_end

== out_end
@art coach
"Then we'll go on as we are," says Mr Gilpin. "You'd come as far as the grave, though? You wouldn't mind coming that far?"

! He means it kindly.

+ Nod -> out_nod

== out_nod
@art coach
He settles himself in his corner. He only pulls the sheet up to his chin, this time. He's stopped pretending. He watches you over the top of it.

---

{if living}
{if owned_up | weighed_open}
All of them know, by now, that there's something the matter with you. Nobody has said so. They pass you things. They say *excuse me.* It's how people behave when there's a piano being carried through a room.
{else}
You don't think that the others have worked it out. They're all very kind to one another. They ask each other, every few minutes, how they're feeling.
{end}
{else}
You look at the empty seats. You'd have liked to ask one of them. *Did you know there was somebody in here?* You think that at least two of them would have said yes.
{end}

+ Sit back -> carriage_one

${hub('carriage_one', 'lantern_road', `{if living}
Somewhere up ahead there's a bell. It rings, and leaves a gap, and rings.

There's time to sit with somebody before you get to it.
{else}
Somewhere up ahead there's a bell. It rings, and leaves a gap, and rings. You've time to talk to Mr Gilpin, if you want to.
{end}`, EVERY)}

== lantern_road
@art road
~ newstop
~ recap There's a bell ringing. Somebody is walking in front of the coach with a lantern.

There's a light on the road. It's been there for a while, and it stays the same distance away. You lean out to look.

It's a man in his good suit, walking in front of the horses, with a lantern held up in one hand. He's got his hat under his arm. He's going slowly, with his toes turned out. It's how you're supposed to walk, in front of a hearse.

"Mind the puddle," he calls back.

---

{if alive.agnes}
"He used to do that," says Mrs Penhallow. "He'd walk ahead of me and tell me what was on the ground. For thirty-one years. I had perfectly good *eyes.*"
{else}
You mind the puddle. It's quite a deep one. It minds you back.
{end}

He stops. He lifts the lantern a bit higher, and looks at the hedge on your side, and tuts.

"Now, that shouldn't be there," says Edwin Penhallow.

~ coach Get down and see

~ ordinary level=13 place=road

@art road
{if lost}
You wake up in the road. There's a lantern standing by your head, so that nobody will tread on you. He's gone on without it. You can hear him, a little way in front, telling the dark about the kerb.
{else}
You roll it into the ditch. He holds the light for you while you do it. He's looking a foot or so to one side of you, very politely, as if you were undressed.

"Not far now," he says.
{end}
-> carrow_arrive
`;
