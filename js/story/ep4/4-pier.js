// SPOILERS
export default `
== pier_arrive
@art pier
~ newstop
~ recap There's a pier. Somebody is waiting for Mr Gilpin at the end of it.

"There's a pier," says the coachman. He doesn't sound pleased. "There never used to be a pier."

It goes out from the road on iron legs, straight into the dark. It's lit up from end to end with coloured glass lamps. There's music, on a steam organ, just a bit too slow. Over the gate it says, in electric bulbs, *WELCOME HOME.*

Mr Gilpin's sitting up. "That's *new,*" he says.

~ coach Get down and look

@art pier
The boards are wet. You can see down between them. There's no water. There's a kind of soft red floor, a long way down, and it's wrinkled, and it moves.

It's *made* this. You can tell. It's had a good think about what people like.

{if with.bram}
"I never told anyone about a pier," says Bram. "This isn't me."
{end}
{if with.crane}
"It smells of sugar," says Crane, "and iodine."
{end}
{if with.agnes}
"How very *vulgar,*" says Mrs Penhallow. She sounds quite cheered up.
{end}
{if with.nettle}
"It's bait," says Nettle.
{end}
{if with.tamsin}
"It's looking for something that works," says Miss Vale. "It's what I'd do. You hold up a toy, over the camera."
{end}

There's a man in the box by the gate, tearing tickets. He tears yours, and he goes on to your hand.

~ ordinary level=19 place=pier

@art pier
{if lost}
You wake up on a bench, with a paper hat on. The organ has come round to the beginning again.
{else}
You leave him in his box. There's a sign that you can hang on the window. *Back soon.*
{end}
-> pier_yard

== pier_yard
@art pier
You can see right to the end from here. There's somebody there, leaning on the rail, with their back to you.

* Look at the penny machines -> pier_machines
* Look over the side -> pier_side
+ Leave the lamplight -> pier_hunt
+ Go back to the coach for a while -> pier_coach
+ Walk out to the end -> pier_end

== pier_coach
~ coach Get down again
-> pier_yard

== pier_hunt
There's a ladder, down through the boards. It's dark under there, in among the legs, and it's very well attended.

~ hunt level=19 place=pier

-> pier_yard

== pier_machines
There's a row of glass cases on legs. You put a penny in, and something happens. You've got plenty of pennies.

*THE EXECUTION.* It's a little prison. The doors fly open, and a little man drops. Everyone in the crowd is you.

*THE HAUNTED BEDROOM.* A lid goes up. It goes down again.

*THE ACCIDENT.* There's a hill in that one, made of green felt, with a hearse at the top.

* Put a penny in -> machine_hill

== machine_hill
It starts to whirr. There's somebody up on the box, in a black coat with a carpet bag. They've got a very small ticket in their hat.

The hearse goes down the hill. It goes a bit too fast. Halfway down, one of the back wheels comes off, and rolls away by itself, and falls over. The hearse falls over too. It does it with a click. Then it all goes back to the top.

---

You put another penny in. You're watching the top of the hill this time, and not the bottom.

There's a second figure. He's behind the hedge. You wouldn't see him unless you'd got your cheek right up against the glass. He's stout. He's got his hat in one hand. He has something in the other, about as long as a nail.

It goes round again. You haven't put in a penny.

~ set saw_hill
-> pier_yard

== pier_side
You lean over the rail. It goes a long way down.

It's all pink, and wet, and folded. In the coloured lights it looks nearly pretty. As you're looking, a bit of it comes up in a point, a yard high. It has a go at being a hand. It's got too many on one side. It puts itself down, and thinks, and has another go.

It's practising. You find that you've put your own hand behind your back.

Something that didn't work out has got up on the rail beside you, to complain.

~ ordinary level=19 place=pier

@art pier
{if lost}
You wake hanging from a lamp bracket by your collar. You're turning round slowly. The organ's playing something in three-four.
{else}
You tip it back in. It doesn't splash.
{end}
-> pier_yard

== pier_end
@art c_ellis
~ recap The other you is at the end of the pier.

{if copied}
You know the coat. It's yours. The last time you saw it, it was going past you in the other coach, and it breathed on the glass.
{else}
You know the coat. It's yours. It's cleaner. Everything's a bit cleaner. It must have been trying for a long time to get this right.
{end}

They turn round. They're eating a toffee apple.

"God," says the other you. "You look *dreadful.*"

---

They're warm. You can feel it from here. They've got colour in their face. Every time that they laugh there's a puff of white in the air, and it hangs about in the lights. They laugh a lot. It's your face, and you'd had no idea that it could do any of this.

They flick a coin. It goes across the backs of the knuckles, there and back, and it's gone. You could do that. It wouldn't have occurred to you to do it just because it was nice.

"Is he with you?" they say. "Is the old man here?"

+ Look round -> pier_gilpin

== pier_gilpin
@art gilpin
Mr Gilpin's halfway down the pier. He's come without his hat, and he's still got hold of the sheet. It's dragging along behind him in the wet.

He's staring. You've seen that look before. You saw it on moths.

"Hello, Dad," says the other you. "You took your time. I've been stood here like a *lemon.*"

! That is not Ellis.

---

"You said that when you were six," says Mr Gilpin. "At the fair. I'd only gone for the..." He can't go on.

"Gingerbread," they say, "and you got the wrong sort. I *ate* it, though."

He laughs. He's crying so hard that it comes out as a bark. He's got one foot in front of the other foot. "That's right," says Mr Gilpin. "That's *right.* You did. You said it was very nice. And I found it behind the clock."

* Mr Gilpin, don't -> pier_dont
* Let them talk -> pier_talk

== pier_dont
"I know," says Mr Gilpin. He doesn't take his eyes away. "I know what it is. I'm not a *fool.* I've eyes in my head." He takes another step. "It's only that it's so very *like.*"
-> pier_talk

== pier_talk
@art c_ellis
"You're not still cross?" say they. "About the ticket? I'd have written."

! That is a lie.

"I'd have come back at Christmas."

! That is a lie.

"I was *going* to say goodbye." They've got their head on one side, just like he does. "I thought that you'd make a fuss."

---

There's nothing on your arm. You look twice.

"Oh, *that* one's true," says the other you. They've seen you looking. "I've got the lot, you know. It never throws anything out. I know what he said to me when I had the measles. What have you got? You've got my boots, and a lot of *scratches.*" They hold out their hand to him, over your shoulder. The breath smokes out of their mouth. "Come on, Dad. We'll go home. There's nobody in that one. There never was."

-> pier_ask

== pier_ask
~ confront ellis right=second

@art c_ellis
{if right}
-> pier_shown
{end}
{if wrong}
"What's that supposed to be?" they say. They take it off you, and look at both sides, and do something with their wrist. You've got a toffee apple stick in your hand. "You're no *good* at this, are you?" says the other you.
{end}
{if quiet}
You don't say anything. What could you say? They've got the voice, and the breath, and the gingerbread. All you've got is that you were there.

"See?" they say to him.
{end}
-> pier_fight

== pier_shown
@art second
You don't give it to them. You hold it out behind you, to him.

He takes it, so as to be polite. He holds it up to the coloured lights. You hear his breath stop.

"That's the yard," says Mr Gilpin. "That's our own tree. It's *day.*"

"It's spoiled," says the other you. "She must have joggled it."

"No," he says. "No. It's looking out of the window."

---

@art c_ellis
"What's it like?" you ask the other you.

"What?"

"Outside. In the morning. What's it *like?*"

They open your mouth. They've got the lot, they said. They've got the measles, and the gingerbread. They go down through all of it, looking. You see them get to the bottom.

"It's..." they say. "There's a sort of... It's *bright.* Isn't it?"

They're asking you. For the first time, they aren't smiling. "It's never seen one," says the other you, in a small voice. "It doesn't know how they *go.*"

* It's warm on one side -> pier_end_kind
* No. I don't suppose it does -> pier_end_kind

== pier_end_kind
@art c_ellis
You've no idea where that came from. It must have been your neck.

"On one *side,*" says the other you. They think about it. The coin has stopped going across the knuckles. "Well, now I shall want to go and see," they say, and it isn't a line, it's only true.

They look down. It's coming up through the boards for them. It's got them round the ankles. It's in a hurry to have another try.

! That counts.

---

~ set saw_other
~ xp 95
~ item sovereign
@art pier
They flip you the coin, over their shoulder. You catch it. You didn't look.

"*There* you go," says the other you. Then there's a coat, folding up, with nobody inside.

Mr Gilpin gets down on his knees on the wet boards. He picks up the collar. It's a clean one. He puts it in his pocket, and he keeps his hand on it.

"I'd have gone, you know," he says to you. "I'd only got to take one more step. I *knew,* and I would have gone." He looks at the plate again. "What did you want to look out of the window for?" says Mr Gilpin. He really wants to know.
-> pier_after

== pier_fight
@art c_ellis
"I'll fight you for him," says the other you. They finish off the toffee apple, and throw the stick over the side. "Go on. I know all your tricks. They're all *mine.*"

~ major ellis place=pier

{if lost}
-> pier_lost
{else}
-> pier_won
{end}

== pier_won
@art pier
~ set saw_other
They're quicker than you, and they're cleverer. They're warm all the way through, and they get tired.

"That's not *fair,*" says the other you. They're down on one knee, with their hand against their side. They look at what's on it. It's red. They'd never seen the point of it until now. "You're not even *out of breath,*" they say. The last word makes a very small cloud.

There's a coat, folding up, with nobody inside.

---

Mr Gilpin has watched it all. He gets down on his knees on the wet boards. He picks up the collar. It's a clean one.

"I've lost that child twice," he says. He isn't angry. He puts it in his pocket. He looks up at your face, and he looks away, and he makes himself look back. "I knew that it wasn't," says Mr Gilpin. "But I should have liked to have been let *off.*"
-> pier_after

== pier_lost
@art pier
~ set gilpin_gone
You wake up on the boards. It's quiet. All of the coloured lamps have gone out. There's a toffee apple stick lying by your hand.

They've left you the sheet. It's been folded up.

You sit up. A long way off, down on that soft red floor, there are two people walking. One of them's stout. He's got his arm through the other one's arm. He's looking up at them the whole time. He's not once looked to see where he's going.

---

"And when I was *nine,*" you can hear them saying. "Go on. Do when I was nine."

"I'd got you a kite," says Mr Gilpin. You can hear that he's happy. It's dreadful. "I'd got you a kite, and you said..."

They go behind a fold. You wait for them to come out on the other side of it.

There's a hat on the bench. You take it with you. You don't know why. He'd fret.
-> pier_after

== pier_after
+ Go back to the coach -> four_end
`;
