// SPOILERS
import { MOURN } from '../ep3/talk.js';

export default `
== six_deep
@art six
~ newstop
~ recap It's six spits down. It's a hill.
${MOURN}
The sixth one is a hole.

It's a plain, square, careful hole, with straight sides. It's about as long as a person. It's got daylight-coloured grass at the bottom of it, like something in a glass case. You can see a hill, and a hedge. There's a hearse lying on its side.

{if gilpin_gone}
There's somebody down there already. He's sitting on the grass, with no hat on. He's got a stick from a toffee apple in his hand.

"It got bored," says Mr Gilpin. He doesn't look up. "It was ever so nice about it. It said that I'd *told* it that one." You've still got his hat. You put it on his head for him, and he lets you.
{else}
"Here we are, then," says Mr Gilpin. He's got down before anybody else. He's brushing the grass off his knees, and there isn't any grass on them. "It's a very good depth. Nobody could say that it hadn't been done *properly.*"
{end}

~ coach Get down

@art six
It's the only green in the place. It's so green that it hurts. There's something lying in it, waiting for you to admire the view.

~ ordinary level=28 place=deep

@art six
{if lost}
You wake up lying in the grass. You think for one moment that it's over, and you're outside. There's a price ticket on the tree.
{else}
You leave it under the hedge. It goes quite well with the hedge.
{end}
-> six_yard

== six_yard
@art six
"That'll do," says Mr Gilpin. "I should think that'll do. That's six."

He says it to the hole. He's standing with his back to the hearse, and he's taking a lot of trouble to do it.

* Look at the hearse -> six_wheel
* {saw_hill} Look behind the hedge -> six_hedge
* {has_drawing} Give him back the drawing -> six_drawing
+ Leave the lamplight -> six_hunt
+ Go back to the coach for a while -> six_coach
+ Ask him why it's always six -> six_gilpin

== six_coach
~ coach Get down again
-> six_yard

== six_hunt
You climb over the hedge. It's painted on this side as well, but they've stopped bothering by the time that you get to the field.

~ hunt level=28 place=deep

-> six_yard

== six_wheel
It's black. It's got glass sides, and brass lamps, and it's lying in the grass like a dropped clock. You walk all round. You used to be in that. It's odd to look at it from here.

There are three wheels on it. The fourth has gone off by itself, down to the bottom of the hill. You go and have a look.

It isn't broken. The spokes are all right, and so's the rim. It just came off. There's a hole through the end of the axle, about as big as your little finger, where there ought to be something to stop it.

---

You get down on your hands and knees. You look through the grass, up at the top of the hill, where they'd have started from.

It's behind the hedge. It's been put down very neatly, with its head to the north. It's an iron pin, about as long as a nail.

It isn't bent. It didn't fall out. It's got a thumb mark on it, in green paint.

~ clue pin
You put it in your pocket. It's the coldest thing that you've ever held, and you don't feel the cold.
-> six_yard

== six_hedge
There's a flat place behind the hedge, where somebody has been standing for a long time. They were heavy, and they'd got good boots on. You can see where they've gone up on their toes.

There's a clean white handkerchief, with *C.G.* in the corner. It's been bitten nearly through.
-> six_yard

== six_drawing
@art gilpin
You unfold it, along the folds, and you hold it out to him. It's a black coach, with four black horses. There's a very small person up on the box, with a very big smile.

He takes it. He doesn't look at it. He knows what it is.

"I kept it in my hat," says Mr Gilpin. "I thought, if I kept it on, then it couldn't get out." He looks at the bottom of the page, and at the spelling. "I ought to have said that she'd *died,*" he says. "It isn't a hard word. I've got it on my window."

~ set gave_drawing
He gives it back to you. "I think that you'd better hold on to it," he says. "You're the only one here who's ever gone after anybody."
-> six_yard

== six_gilpin
@art gilpin
"It's customary," says Mr Gilpin.

! That is a lie.

He looks at your arm. He sighs. "I do wish that it wouldn't," he says.

{if clue.pin}
-> six_ask
{else}
-> six_nothing
{end}

== six_ask
~ confront gilpin right=pin

@art gilpin
{if right}
-> six_pin
{end}
{if wrong}
"I don't see what that's got to do with it," says Mr Gilpin. He doesn't, either. He's so relieved that he has to sit down on the grass.
{end}
{if quiet}
"Thank you," says Mr Gilpin, after a while. He knows that you know. He's looking at your pocket. "That's very *tactful,*" he says.
{end}
-> six_ticket

== six_nothing
You wait. He looks at the hearse. He'd very much like you to ask him something. He'd do nearly anything for you not to.

You don't know what it is. You can only see that there's something.
-> six_ticket

== six_pin
@art gilpin
You hold it out to him, on the flat of your hand.

He doesn't say that it isn't his. He looks at it for so long that you wonder if he's stopped, like one of the ones at the inn.

"I only wanted it to be *late,*" says Mr Gilpin.

---

"There was a ticket on the hall table. A single. There was a letter, and it was a very good letter. I thought, if the wheel was loose, they'd have to send to Harrowgate for the man. They'd not get off until the morning. And we'd have had our breakfast." He's got both hands up in front of him, as if he was holding a plate. "That's all. I thought it would come off in the *yard.* I only wanted for it to be a bit late. And it is," he says. "It *is.* It's been late ever since."

! Yes.

! Yes. Yes. Yes.

You look up at the top of the hole. You look at the folds of it, all drawn up, waiting. He'd only asked for one more evening. It was the sort of thing that anyone might say. It had just happened that something was listening.

* What happens when you get this far? -> six_pin_two

== six_pin_two
"There's the wheel," says Mr Gilpin. "Every time. I come down here, and I think, this time I'll go on by. I'll take that poor child, and I'll go straight on down, and I'll do it right. And there's the *wheel.*" He takes a bit of card out of his waistcoat. It's the return. It's gone soft, with being held. "And I get this out," he says.

He looks at it. You can hear him breathing.

~ clue ticket
~ set pin_told
~ set has_ticket
"I believe that you had better look after it," says Mr Gilpin. He puts it into your hand, and folds up your fingers for you, one by one. It's how you'd give a child its dinner money. "I'd only *use* it."

! That counts.
~ xp 60
@art gilpin
He's standing up straighter. He'd never known how much it weighed, you think. He'd just thought that he was stout.
-> six_down

== six_ticket
@art gilpin
"I could put it right, you know," says Mr Gilpin.

He's got something out of his waistcoat. It's a bit of card. It's gone soft, with being held. It's the return.

"It only wants clipping. We'd all be back on the road. You'd have the whole lot of them again. Every single one." He says it very gently. "They wouldn't know. You wouldn't, either. You'd only wake up, and the coach would have stopped. It's not so bad. I've done it more times than I could tell you."

~ clue ticket
{if living<=4}
You think of who you'd have. You can't help it. You go right round the seats.
{else}
You look round at them. They're all still here. "Not *me,* thank you," says somebody.
{end}

"I'll keep it by me," says Mr Gilpin. "You've only got to say."
-> six_down

== six_down
@art six
{if alive.nettle}
Nettle hasn't been listening. She's down on her knees at the bottom of it, with her ear to the grass.

"There's one more," says Nettle. "There's always one *more.* You've just got to not stop."
{else}
You take hold of the spade. The grass is only about as thick as a carpet. There's something hollow underneath. You think of somebody who'd have been so *pleased.*
{end}

You put your boot on the blade.

+ Dig -> seven
`;
