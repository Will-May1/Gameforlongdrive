// SPOILERS
import { MOURN } from './talk.js';
export default `
== grave_arrive
@art graves
~ newstop
~ recap They're all at the graveside. They're waiting for the widow.

They've got as far as *dust to,* and stopped.

They're standing all round it. Edwin's in the queue, behind the parson, with his hat in his hands. There's a heap of earth with a clean spade stuck in it. On the near side, right at the edge, there's a gap in the crowd. It's about as wide as one old lady.

~ coach Go over to them

@art graves
{if with.nettle}
"That's a *lovely* hole," says Nettle, with real respect.
{end}
{if with.crane}
"It's all right," Crane tells somebody in the crowd, who hasn't asked her. "It'll soon be over." She shuts her mouth. She looks as if she'd bitten something.
{end}
{if with.bram}
"I've never been to one," says Bram. "Not a real one. We just used to get told a number."
{end}
{if with.tamsin}
Miss Vale is looking at the sky. "It's *exactly* the same," she says. "It's the same as when we got here. It's been ten minutes to six the whole time."
{end}
{if with.agnes}
Mrs Penhallow has taken your arm. It isn't how you'd hold on to someone. It's how you would hold someone up.
{end}

One of the wreaths has got to its feet. It says *BELOVED,* and it doesn't want him to go.

~ ordinary level=15 place=graves

@art graves
{if lost}
You wake up with your face in the heap of earth. It's in your mouth. It tastes of nothing. You think it might be the only thing here that's supposed to.
{else}
You hang it on a headstone. They've waited for you.
{end}

{if alive.agnes}
-> grave_widow
{else}
-> grave_you
{end}

== grave_widow
@art c_edwin
Mrs Penhallow walks up to the gap in the crowd and stands in it. It fits her. There's a sigh, all round.

Her husband has turned to her. He has a long, kind, reasonable face. There's a good deal more of it than there needs to be.

"You came, Aggie," says Edwin Penhallow.

"There was some difficulty with the road," says Mrs Penhallow.

---

Then he looks at you. He's never done it before. He looks you full in the face, and he starts back.

"I do beg your pardon," he says. "I couldn't look at you, before. I took you for the *place.*"

{if copy_agnes}
He's looking from you to her. "I took you *both* for it," he says. "I'm so sorry. I can see that you've somebody in."
{end}

"You wanted to ask him something," you say to her.

She's trying to. Her mouth's moving. She's had it ready for eleven years, and she can't get it over the step. She squeezes your arm. *You.*

-> grave_ask

== grave_you
@art c_edwin
They've all turned round to look at you.

"You'll do, dear," says Miss Orde. She has a veil, and she puts it over your head, and straightens it. She pushes you into the gap. "Somebody's got to be her. We can't get *on.*"

He has turned to you too. He has a long, kind, reasonable face, and there's a good deal more of it than there needs to be.

"Aggie?" says Edwin Penhallow. Then he sees who it is, and he starts back. "I do beg your pardon. I couldn't look at you before. I took you for the *place.*"

---

"She couldn't come," you say.

"No," he says. "No, she'd be angry. She'd every right." His hands are going round and round on the brim of his hat. There are five or six of them. "I'd only wanted to have it finished. I thought that if I knocked, she might come out."

{if given.agnes}
You've still got her gloves. You've had them in your pocket since the toll house. You put them on.
{else}
You've still got her gloves. They were on her seat, one folded inside the other, and nobody else would pick them up. You put them on.
{end}
-> grave_ask

== grave_ask
~ confront edwin right=latch

@art c_edwin
{if right}
{if alive.agnes}
-> latch_widow
{else}
-> latch_you
{end}
{end}
{if wrong}
"I think you'll find," says Edwin Penhallow, gently, "that you've got hold of the wrong end of the stick." He raises his eyebrows. He's got four. You feel a good deal stupider than you did.

{if alive.agnes}
"*That,*" Mrs Penhallow says to you, through her teeth. "*That* is what it was like."
{end}
{end}
{if quiet}
You don't say anything. Nobody does. He waits, with his head on one side, being patient. He's always been so patient.

"There," he says. "It'll come to you."
{end}
-> grave_fight

== latch_widow
@art c_edwin
You hold out the latch.

He looks at it for a long time. All his hands have stopped.

"I'd said that I'd see to it," says Edwin. "I'd said so on the Tuesday. I was going to do it on the Sunday. And then there was all that shouting down by the pond, and you came running up the path, and I heard myself say, 'Aggie, did you leave the *gate?*'"

---

"Twenty years," says Mrs Penhallow.

"I always meant to tell you. It got to be such a *long time* since I hadn't." He's crying. It's coming from all over. "I went up for a stamp. You'd set them out on a handkerchief, the latch and the packet. I thought, she knows. I thought, she's never asked me for one single thing. So I came down, and I sat, and I picked up my spoon."

"You could have *said,* Edwin." It's hardly a voice at all. "You let me *kill* you, sooner than say it."

"Yes," says Edwin Penhallow.

* Say it now, then. Out loud -> latch_aloud

== latch_you
@art c_edwin
You hold out the latch.

He looks at it for a long time. All his hands have stopped.

"I'd said that I'd see to it," says Edwin. "I was going to do it on the Sunday. And then there was all that shouting down by the pond, and she came running up the path, and I heard myself say, 'Aggie, did you leave the *gate?*'" He puts his hat over his face. "She thought so for twenty years. Posy was *four.*"

---

"She knew," you say. "She'd found it. She kept it in a drawer."

"I know. I went up for a stamp. She'd put them out on a handkerchief, the latch and the packet, side by side. I thought, she knows. I thought, she's never asked me for one single thing. So I went down, and I sat, and I picked up my spoon." He wipes his eyes. It takes him some time to find them all. "I couldn't *say* it, you see. It was easier to eat."

* Say it now, then. Out loud -> latch_aloud

== latch_aloud
@art c_edwin
He turns round to all of them. He stands up straight, with his hat held against his chest, like a boy reciting.

"It was the latch," says Edwin Penhallow. "It was broken, and I'd said I'd mend it, and I didn't. It was never Agnes. I let you all think that it was. I'm sorry."

You can hear the earth settling.

{if alive.agnes}
"I'm sorry too," says Mrs Penhallow. She considers. "Not *very.*"

He laughs. It's a real one, it surprises him. For a second or two there's only the right number of him.
{else}
He looks at what you've got on your hand. He bends down, and he tells it that he's sorry, very quietly, as if it could be woken up.
{end}

---

Then he puts on his hat, and steps down into the hole. He lies down in it, and folds his hands. All of them.

"It's not nearly so cold as the roof," says Edwin.

{if alive.agnes}
Mrs Penhallow takes up a handful of earth. She holds it for as long as she needs to. She opens her fingers.
{else}
You take up a handful of earth, and hold it out, and open your fingers. You do it for her. You think that she'd have done it faster.
{end}

You pick up the spade. You put it all back, every bit, until there isn't any heap.

! That counts.

~ set carrow_done
~ set agnes_done
~ xp 80
~ item veil
{if alive.agnes}
~ trust agnes 2
{end}
{if copy_agnes & alive.agnes}
~ set copy_true
{end}
-> grave_up

== grave_fight
@art c_edwin
"I think you'll find," says Edwin Penhallow, "that it's *raining,*" and it is. "I think you'll find that you're tired. I think you'll find that you left the gate."

He takes hold of you by your collar, and your sleeve, and your hair, and your other sleeve.

~ major edwin place=graves

@art graves
{if lost}
{if alive.agnes}
-> grave_lost_widow
{else}
-> grave_lost
{end}
{else}
-> grave_won
{end}

== grave_won
@art graves
He comes to bits very politely. He folds up his hands as they come off, two by two, and he puts them down in the hole. When he's finished there isn't much more than a hat.

{if alive.agnes}
Mrs Penhallow stands looking down at it. She throws in her handful. It rattles.

"I never did find out," she says. "He *had* a reason. I could see that he'd got one. He was just about to be tactful." She brushes off her glove. "Oh, well," says Mrs Penhallow, and that's worse than if she'd cried.
{else}
You throw in a handful, for her. It rattles.
{end}

You pick up the spade. You put it all back, every bit, until there isn't any heap.

~ set carrow_done
-> grave_up

== grave_lost_widow
@art graves
~ kill agnes dug
~ set mourned_agnes
~ set carrow_done
~ set agnes_went
You wake up lying in the grass. It's very quiet.

Mrs Penhallow is standing at the edge of the grave. She's taken off her shoes, and she's put them side by side. "That will *do,* Edwin," she's saying. "Leave them be. I'm coming."

"Mind," says a voice from down there. "It's a bit of a step."

"I can *see* that it's a step," says Mrs Penhallow.

---

She looks round, and she sees you looking. She doesn't smile. She gives you a small nod, as you would to somebody who's kept your place.

"One can't let him do it by himself," she says. "He'd only get it wrong."

Then you can't see her. There's a murmur, down there, two voices. It goes on, a little cross, for as long as it takes you to pick up the spade. You do it properly. You think she would mind if you didn't. You put it all back, every bit, until there isn't any heap.
-> grave_up

== grave_lost
@art graves
~ clue finish
~ set edwin_follows
You wake up in the grass. He's standing over the grave with one foot in it. He's looking at the sky.

For a second, it's *dark.* It isn't the dark that you're used to. It goes up. There's one star in it. All of them are looking at it, with their mouths open.

"No," says Edwin Penhallow. "No, I don't think... not without Aggie."

He takes his foot out again.

---

It's ten to six. The hats go down. Along at the bottom of the street, a bell starts to ring.

"I'll just go on ahead," he says to you, "and see if she's coming."
-> carrow_end

== grave_up
@art graves
You pat it flat, with the back of the spade. Somebody puts on their hat.

+ Look up -> grave_dark

== grave_dark
@art star
~ clue finish
It's a moment before you can tell what's different. It's got *dark.* It isn't the dark that you've had all night, that starts at the edge of the lamps. This is only what happens after the evening. It goes all the way up.

There's a star.

---

They're all looking at it. They've got their heads right back.

"Well," says somebody, "that's that, then." They're saying good night to each other. They go off down the hill in ones and twos. You can hear them all along the street, wiping their feet, and going in. One after another the doors shut. The lamps go out. They don't go out as if anything had got them. They go out like lamps, when people go to bed.

Nobody's left on the street. There isn't any street. There's a field, at night, and you're standing in it with a spade.

{if alive.nettle}
"*That's* what it's meant to do," says Nettle. She's whispering. She's got her head back like the rest of them. "When you finish. That's what it's *for.*"
{end}
-> carrow_end

== carrow_end
+ Go back to the coach -> three_end
`;
