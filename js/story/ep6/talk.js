// SPOILERS. The last conversations.
import { hubs } from '../talk.js';
import { COPIED } from '../ep3/talk.js';

const LATE = 'carriage_last';
const talk = {
  crane: (n) => (n === LATE ? `
== crane_${n}
@art crane
~ set six_crane_two
Crane holds out her hand for your wrist. You give it to her. It's got to be a habit.

She looks at her watch. She's quite quiet, and she takes the whole minute over it, the way she did on the first night.

"Slow," says Crane.

* How slow? -> crane_${n}_slow
* You could write it down now -> crane_${n}_write

== crane_${n}_slow
"I'd say that you've got just the one," says Crane. "I don't know when you'll want it. I should be careful what I spent it on."

She gives you your hand back. She does it up in your lap with the other one, like a parcel.
~ trust crane 1
-> ${n}_on

== crane_${n}_write
"I could," she says. She looks at you over the watch. "I'm not going to. I've decided that I'm rather a *bad* doctor. It's a great weight off."
~ trust crane 1
-> ${n}_on
` : `
== crane_${n}
@art crane
~ set six_crane
{if crane_done}
Crane has got her half of the list on her knee. There are ninety more on it than there were. She's ruled one more line under those, and there's nothing on it.
{else}
Crane has got her list on her knee. She's looking at the last line, with nothing on it.
{end}

"I can't leave it like that," she says. "It's untidy. But I can't think what one would *put.*"

* Leave it blank -> crane_${n}_blank
* What would you put for you? -> crane_${n}_you

== crane_${n}_blank
"I could put a dash," says Crane. She puts one. It's very small. "That isn't a word. That's only so that they'll know I came by."
~ trust crane 1
-> ${n}_on

== crane_${n}_you
She has her answer ready. You can see that she's had it ready for years.

"*Ysolde Crane,*" she says. "*Sat down.*" She thinks it over. She gets out her pencil, and crosses out one word, and puts in two. She turns it round for you to see. *Got up again.*
~ trust crane 2
-> ${n}_on
`),
  bram: (n) => (n === LATE ? `
== bram_${n}
@art bram
~ set six_bram_two
"There's this kid on a coach," says Bram. "And he goes, 'Are we there yet?' And his dad goes, 'No.' And the kid goes, 'Are we there yet?' And his dad says, 'If you ask me that once more, I'm going to stop this coach, and we'll sit here until you're *sorry.*'"

He's looking at the lamp.

* And what did the kid do? -> bram_${n}_did
* That isn't a joke -> bram_${n}_not

== bram_${n}_did
"He was tired," says Bram. "He didn't want to get there. He'd got school." He turns his cap round, all the way, and back to the front. "So he *asked,*" says Bram.
~ trust bram 1
-> ${n}_on

== bram_${n}_not
"It was when I started it," says Bram.

You sit there. After about a minute he begins to laugh. He can't help it. It gets into the seat. You find that you're doing it, too. You've got no idea what at.
~ trust bram 1
-> ${n}_on
` : `
== bram_${n}
@art bram
~ set six_bram
Bram's doing names, on his fingers. He goes round three times. "Twenty-nine," he says. "It's always twenty-*nine.* There was a tall lad. We only ever called him Lofty. I never *asked* him."

* You could ask him -> bram_${n}_ask
* What was he like? -> bram_${n}_like

== bram_${n}_ask
"When I see him?" says Bram. He's gone still. "I suppose that I will, shan't I? If it's all down here." He looks at the finger that he's got left over. "What do I *say?* 'Hello, Lofty. Sorry about the door.'"

"I'd start with 'Hello,'" you say.
~ trust bram 2
-> ${n}_on

== bram_${n}_like
"Clumsy," says Bram. "Lovely singing voice. He used to give away his jam." He folds down the last finger, and he holds on to it. "There," he says. "That's better than a name."
~ trust bram 1
-> ${n}_on
`),
  agnes: (n) => (n === LATE ? `
== agnes_${n}
@art agnes
~ set six_agnes_two
"It's perfectly easy," says Mrs Penhallow. "You say how nice the flowers are. You say, 'They'd have liked it.' You don't stay until the end, and you *don't* ask what's to become of the furniture."

She has seen that you're worried. She's telling you how to go to a funeral.

* Would I have liked it? -> agnes_${n}_like
* What do you say to the family? -> agnes_${n}_family

== agnes_${n}_like
She gives it some thought. She doesn't believe in being kind for the sake of it.

"You'd have stood in front of the sandwiches," says Mrs Penhallow, "and asked everybody whether they were all right." She pats your knee, twice, as if she was putting out a small fire. "It would have been a very *good* one."
~ trust agnes 1
-> ${n}_on

== agnes_${n}_family
"Oh, one can't say anything to the family," says Mrs Penhallow. "One simply goes and stands next to them."

She gets up. She comes across, and she sits down on your side.
~ trust agnes 1
-> ${n}_on
` : `
== agnes_${n}
@art agnes
~ set six_agnes
"I look very well in green," says Mrs Penhallow.

You wait. It's best to, with her.

"I've been in black for so long that I'd forgotten. I had a green costume, with a little collar. I went to the *sea* in it." She looks down at herself, at the crape, and the jet, and the buttons. "I believe that I've been waiting for somebody to tell me I could stop."

* You can stop -> agnes_${n}_stop
* Did you like the sea? -> agnes_${n}_sea

== agnes_${n}_stop
"Thank you," says Mrs Penhallow. She takes the pin out of her hat. She takes off the hat, and puts it on the rack. There's a flat place in her hair, all the way round. "I dare say it's only the heat," she says.
~ trust agnes 2
-> ${n}_on

== agnes_${n}_sea
"I couldn't see the point of it," says Mrs Penhallow. "It just kept coming in." A bit later on she says, "Posy liked it." It's the first time that you've heard her say it as if it was only a name.
~ trust agnes 2
-> ${n}_on
`),
  nettle: (n) => (n === LATE ? `
== nettle_${n}
@art nettle
~ set six_nettle_two
"I haven't got anything on, after this," says Nettle.

You say that she'll be glad of the rest.

"I don't *do* anything else," she says. "I've only ever got as far as this one. I've been thinking about it so long. I never thought what I'd do on the Tuesday."

* What do you want to do? -> nettle_${n}_want
* There'll always be somebody -> nettle_${n}_always

== nettle_${n}_want
Nobody's ever asked her that. You can see it go down, and down, and not reach the bottom.

"I'd like to put something in," says Nettle in the end, "and have it come *up.* A bean." She's gone red. "I bet I'd be good at it. It's only the same thing."
~ trust nettle 1
-> ${n}_on

== nettle_${n}_always
"That's true," says Nettle. It cheers her up a lot.
~ trust nettle 1
-> ${n}_on
` : `
== nettle_${n}
@art nettle
~ set six_nettle
"I've changed yours," says Nettle.

She's got the notebook out. There's the hole, with its measurements. She's rubbed out the little window. She's put a door.

"I thought about it," she says. "You're no good at stopping in."

* Which way does it open? -> nettle_${n}_open
* Thank you -> nettle_${n}_thank

== nettle_${n}_open
"Out," says Nettle, as if you were simple. "If you have it open *in,* then you've got to stand up to do it, and there isn't the room."

She's really thought about it. She's put in a doormat.
~ trust nettle 2
-> ${n}_on

== nettle_${n}_thank
"That's all right," says Nettle. "I don't do it for everyone. I don't do it for *anyone.*" She leans up against you. She's very warm, and she smells of rain. She's asleep in about a minute.
~ trust nettle 2
-> ${n}_on
`),
  tamsin: (n) => (n === LATE ? `
== tamsin_${n}
@art tamsin
~ set six_tamsin_two
Miss Vale has run out of arm.

She's got *Tamsin Vale* all the way up the one, and all down the other. She's done the backs of her hands. She has the pencil, and she's looking for somewhere to put it.

* Put it on mine -> tamsin_${n}_mine
* I don't think that you need to -> tamsin_${n}_need

== tamsin_${n}_mine
You push up your sleeve. There's a space, down by the thumb. She writes it very small, so as not to be in anybody's way.

The marks all shuffle up. There's a small cold tick, right after it.

! We have her.

"Oh," says Miss Vale. She puts the pencil away.
~ trust tamsin 1
-> ${n}_on

== tamsin_${n}_need
"What's my name?" says Miss Vale. She's got her eyes shut.

"Tamsin Vale," you say. So does everybody else. You hadn't known that they were listening. It comes from all round the coach, out of the dark, and it isn't even quite together.
~ trust tamsin 1
-> ${n}_on
` : `
== tamsin_${n}
@art tamsin
~ set six_tamsin
"I've got one plate," says Miss Vale. "I've been saving it. I thought there'd be something." She's got the camera on her lap. "I've done four hundred and eleven people," she says. "I've never had one of *me.*"

* I'll do it. Sit still -> tamsin_${n}_sit
* What were you saving it for? -> tamsin_${n}_save

== tamsin_${n}_sit
She shows you what to do. You take off the cap. You count to eight. She sits there with her hands in her lap, and you see what they all look like, from this side. They look as if they'd like you to say something.

You put back the cap.

"I *blinked,*" says Miss Vale. She's delighted. "I couldn't help it. It'll have come out in a blur."
~ set tamsin_plate
~ trust tamsin 2
-> ${n}_on

== tamsin_${n}_save
"For the light," says Miss Vale. "I can do lamps. Anybody can do lamps. I wanted one with the sun coming in."

She puts the cloth back over it, and tucks it in round the edges.
~ trust tamsin 1
-> ${n}_on
`),
  copy: (n) => `
== copy_${n}
@art coach
~ set six_copy
"I'm not going to be able to come, am I?" says somebody who used to be dead. "To the end. I've thought about it. I'm made of this. It'd be like the fish getting out to look at the sea."

{if copy_true}
"I don't mind it. I've got eleven things. No. Twelve. I didn't use to have *minding.*"
{else}
"I expect that the real one would know what to say." There's a laugh. It's the right laugh, only it's a bit too long.
{end}

* I'm made of it, too -> copy_${n}_too
* We'll see -> copy_${n}_see

== copy_${n}_too
You get a good hard look. Then the left hand comes out, and gets hold of yours, and you put them up against the lamp, next to one another. You can't see anything through either of them. You both seem to have expected to.

"You're *miles* better at it than me," you're told.
~ set copy_true
-> ${n}_on

== copy_${n}_see
"That's what they say to children," says whoever it is, and is very pleased with having known it.
~ set copy_true
-> ${n}_on
`,
  before: (n) => (n === LATE ? `
== before_${n}
@art gilpin
~ set six_after
Mr Gilpin's looking at his boots. They're getting nearer to the floor all the time, by the look of him.

"It's the next one," he says.

"What is?"

"Six," says Mr Gilpin. He gets out his spectacles, and polishes them, and puts them away again without having had them on. "I always think that I'll be braver," he says.
-> ${n}
` : `
== before_${n}
@art gilpin
~ set six_before
"Have you been down here before?" you ask him.

"I know the way," says Mr Gilpin. He has the sheet on his knees. He's folding it, and it's folded already. "I'm rather an old hand. There's the toll, and there's the inn, and there's a wet bit. You want to mind your head at the coaches."

"And then what?"

"And then it's six," says Mr Gilpin.

* And after six? -> before_${n}_after
* What's at six? -> before_${n}_what

== before_${n}_after
"I couldn't say," says Mr Gilpin. He puts his hand into his waistcoat pocket, where the ticket is. He doesn't seem to know that he's done it.
-> ${n}

== before_${n}_what
"Nothing," says Mr Gilpin. "It's a hill."

! That is a lie. The first part.
-> ${n}
`),
};
const choice = {
  crane: '{alive.crane & !copy_crane & !hob_done & !six_crane | alive.crane & !copy_crane & hob_done & !six_crane_two} Sit with Crane',
  bram: '{alive.bram & !copy_bram & !hob_done & !six_bram | alive.bram & !copy_bram & hob_done & !six_bram_two} Sit with Bram',
  agnes: '{alive.agnes & !copy_agnes & !hob_done & !six_agnes | alive.agnes & !copy_agnes & hob_done & !six_agnes_two} Sit with Penhallow',
  nettle: '{alive.nettle & !copy_nettle & !hob_done & !six_nettle | alive.nettle & !copy_nettle & hob_done & !six_nettle_two} Sit with Nettle',
  tamsin: '{alive.tamsin & !hob_done & !six_tamsin | alive.tamsin & hob_done & !six_tamsin_two} Sit with Miss Vale',
  copy: `{${COPIED.map((id) => `copy_${id} & alive.${id} & !six_copy`).join(' | ')}} Sit with the one who came back`,
  before: '{!gilpin_gone & !hob_done & !six_before | !gilpin_gone & hob_done & !six_after} Have a word with Mr Gilpin',
};
export const hub = hubs({ talk, choice, free: ['before'] });
