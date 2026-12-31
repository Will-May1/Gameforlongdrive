// SPOILERS
import { MOURN } from './talk.js';
export default `
== end_mourn
@art coach
~ recap You've left Mr Gilpin's shop behind. There's a photograph to look at.
{if gave_two & living}
There's room for everybody's knees now. They've all moved up to the other end.
{else}
You find your seat. There's a dent in it, the right size. There always has been.
{end}
${MOURN}
{if claimed & living>=2}
They've left a place for you in the middle. Nobody makes anything of it. Somebody's shoulder is up against yours, and it stays there, and it's warm.
{end}

+ Shut the door -> end_road

== end_road
@art coach
The coach pulls away. There's a bell somewhere, a long way ahead. It rings once, and leaves it long enough for you to think that it's finished, and rings again.

"Low Carrow," says the coachman, "by and by."

{if alive.agnes}
Mrs Penhallow puts up her hands and straightens her hat. She takes out the long pin, and looks at the point, and puts it back in.

"Well," she says. "I suppose that I'd better think of something to say to people."
{else}
You look at the seat where somebody used to be sitting who was going there. It would be polite, you think, if one of you went to the funeral.
{end}

---

{if alive.tamsin}
Miss Vale has asked Mr Gilpin for a lend of his sheet. She's got it over her head, with the leather case in under there with her, and you can hear bottles.

"It wants dark," she says. "I know there's plenty. It wants *proper* dark."

She's a long time coming out. When she does come, she doesn't say anything. She holds it by the edges, and she gives it to you.
{else}
Miss Vale's leather case is still up on the rack. There was one plate she hadn't brought up yet.

It needs the dark, and it needs somebody with nothing else to do. You take down Mr Gilpin's sheet, and get in under it, and go by the labels on the bottles. You make a mess of the corners. It comes up in the end, a bit at a time, from the edges in.
{end}

* Look at it -> end_plate

== end_plate
@art plate
~ clue plate
It's the inside of this coach. It's daytime. You've never seen it by day. There's a tree outside the window, only an ordinary one, and you look at that for longer than you'd meant to.

All the seats are empty except for yours.

It's you. You're sat up ever so straight. You've got your hands in your lap, the right one on top of the left, and a clean collar on. You look like a person who's just about to say something clever.

---

It's beautiful work. It takes you a good while to see what's the matter with the eyes. They're very bright. They look directly at you.

They're painted on. She's done them on the lids.
{if first_aboard}
*You were already on,* Nettle told you once. *You were sat up ever so straight.*
{end}

---

There's a label on the back. He must have written it out before there was anything to put it on. It's the loopy G again.

{if toll_name}
*For the parlour wall,* it says. *My own dear,* and then there's a neat ruled line, and after it, *Gilpin, aged twenty-six.*

You tilt it to the lamp. You try it from the side. You can tell that there's a name there. It's just that you can't get to it.
{else}
*For the parlour wall. My own dear Ellis. Ellis Gilpin, aged twenty-six.*

You say it over to yourself. It's a perfectly good name. You wait for it to catch on something. It goes all the way down, and it doesn't touch the sides.
{end}

* Look at Mr Gilpin -> end_gilpin

== end_gilpin
@art gilpin
He's awake. He's sitting forward, with his elbows on his knees. He's been waiting for you to finish.

{if living}
The others have all dropped off. He keeps his voice down, so as not to wake them.
{end}

"I shut your eyes myself," says Mr Gilpin. "I wouldn't have one of the men do it. I washed you. I've buried nine thousand people, and I know what dead is. I'd know it blindfold. It doesn't sit up. It doesn't get down in the road with a lamp."

---

"I've been lying under that sheet, and listening. I thought, *it's worked.* God forgive me. All those people, and I thought, it's *worked,* I've got my child back." He wipes his eyes with the heel of his hand, one and then the other, like somebody much younger.

* I'm sorry -> end_sorry
* Say nothing -> end_ask

== end_sorry
"You see?" says Mr Gilpin. "You see, that's just what I mean."

-> end_ask

== end_ask
@art gilpin

{if owned_up}
"And then you stood up in my shop, and you said, 'It's me.'" He shakes his head. "That child never owned up to a thing. Not from the cradle."
{else}
{if gave_two}
"And then you let them have that poor soul. And you were *sorry.* I saw you." He shakes his head. "That child was never sorry for a thing. Not from the cradle."
{else}
{if living}
"And then you stood up in my shop, and you fought six men, and it wasn't for yourself." He shakes his head. "That child never lifted a hand for anyone. Not from the cradle."
{else}
"And every time that he's knocked on that roof, you've got down. There was nobody to see you do it." He shakes his head. "That child never got up for anything. Not from the cradle."
{end}
{end}
{end}

---

You've never heard anybody love anyone as much as that. It comes off him like heat. None of it's for you.

He's moved back. He's gone as far as the seat will let him. He's looking at you with his head on one side, and you know the look. It's how they all do it, out on the road, before they make up their minds.

"So I'd like to ask you," says Mr Gilpin, ever so politely, "who that is in there."

+ I don't know -> finish_two
+ Look at your arm -> finish_two

== finish_two
@art black
! We had wondered.

~ recap The end of episode two.
~ end
`;
