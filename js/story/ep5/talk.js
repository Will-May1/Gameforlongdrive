// SPOILERS. Conversations on the road to Harrowgate and after it.
import { hubs } from '../talk.js';
import { COPIED } from '../ep3/talk.js';

const LATE = 'carriage_six';
const talk = {
  crane: (n) => (n === LATE ? `
== crane_${n}
@art crane
~ set five_crane_two
Crane's asleep. She's sitting straight up, with her chin on her collar, and her mouth's open. It's the first time that you've seen her do it properly.

You're moving away, so as not to wake her, when she speaks. "I'm not on duty," says Crane. She hasn't opened her eyes.

* No. You're not -> crane_${n}_no
* What will you do now? -> crane_${n}_now

== crane_${n}_no
She thinks about it. A smile goes slowly right across her face, like somebody getting into a hot bath.

"I'm *not,*" says Crane. She starts to snore.
~ trust crane 1
-> ${n}_on

== crane_${n}_now
"I should like to be bored," says Crane. "I should like to be on a very long journey, in the daytime, with nothing to look at. I should like somebody to say, 'Are we nearly there?' and for it to be *annoying.*"

She opens one eye.

"I'd say that you were good company for it," says Crane, "only I'd be spoiling you."
~ trust crane 1
-> ${n}_on
` : `
== crane_${n}
@art crane
~ set five_crane
Crane's bag is on her knees. She isn't looking in it. She has her hand flat on the lid.

"I had a letter from the Board," she says. "They wrote to say that it wasn't anybody's fault. I'd been hoping that it would be." She looks out of the window. "If it's somebody's fault, you see, they can stop."

* Was it yours? -> crane_${n}_yours
* You don't have to go in -> crane_${n}_in

== crane_${n}_yours
"I went and sat down," says Crane.

She lets you look at that for as long as you want.

"For a minute," you say.

"Yes," says Crane. "It's a perfectly reasonable length of time. I've told a great many people so. I've told their *mothers.*"
~ trust crane 2
-> ${n}_on

== crane_${n}_in
"They sent for me," says Crane.

She checks that her watch is wound. She does up the button on each cuff. You see what she's doing. She's putting herself on, a piece at a time, from the outside.

"I should be very glad," she says, "if you'd walk in just behind me. It needn't look like anything."
~ trust crane 2
~ set crane_behind
-> ${n}_on
`),
  bram: (n) => `
== bram_${n}
@art bram
~ set five_bram
"I was in one of these," says Bram. "Not this one. They're all the one, though, aren't they? It's the smell." He's turning his cap round. "There was a lad in the next bed. He'd got no face. I mean he had *some.* They'd done what they could. He used to ask me to tell him about the harbour."

* What did you tell him? -> bram_${n}_tell
* What was his name? -> bram_${n}_name

== bram_${n}_tell
"I did the works," says Bram. "I did the gulls. I'd never done it so well. And I thought, I'm lying here with nothing wrong with me but my *feet,* and I'm making it up as I go along. And he's got hold of my sleeve like it was a rope."

He puts his cap on.

"I don't mind now," he says. "If that's what it was for. I wouldn't mind that."
~ trust bram 2
-> ${n}_on

== bram_${n}_name
"*Bird,*" says Bram at once. "Arthur Bird. He was a clerk." He's very pleased with himself. He looks at you, sideways. "I'm getting better at that," he says. "I've been practising. Seat one, two sugars, no hat."
~ trust bram 1
-> ${n}_on
`,
  agnes: (n) => `
== agnes_${n}
@art agnes
~ set five_agnes
"I was in the Harrowgate paper once," says Mrs Penhallow. "I gave them a piano."

She waits for you to be impressed. You do your best.

"It was for the patients. Edwin chose it. He had them put up a plate, with his name. I went to see it. It was in a corridor, with a sheet on, and a boy was lying on the floor underneath it, because it was the only place that there was." She folds her hands. "I took off the sheet, and I put it over him. I've often thought that it's the one thing I ever really *gave.*"

* That was kind -> agnes_${n}_kind
* What happened to the boy? -> agnes_${n}_boy

== agnes_${n}_kind
"It was a *sheet,*" says Mrs Penhallow. "I stood there for a good ten minutes first, wondering what people would think." But she's gone rather pink. You aren't to tell anyone.
~ trust agnes 1
-> ${n}_on

== agnes_${n}_boy
"I didn't ask," says Mrs Penhallow. "I was afraid that somebody would tell me."

She looks at the glass for a good while.

"I believe I'll ask," she says. "If there's anybody there who would know."
~ trust agnes 2
-> ${n}_on
`,
  nettle: (n) => `
== nettle_${n}
@art nettle
~ set five_nettle
Nettle's got mud on a bit of card, and she's drawing in it with a pin.

"That's the top," she says. "That's the turf. Then that's one spit, that's as deep as your spade goes. And that's two. And you change over there, because it's a different colour." She draws six lines. "Most people stop at that. It's six for a person, isn't it? Six foot. Only I measured it once, and it's not. It's six *spits.*"

* What's under six? -> nettle_${n}_under
* Who decided on six? -> nettle_${n}_who

== nettle_${n}_under
"That's what he wanted me for," says Nettle. "Old Gilpin. He says, 'How deep can you go, girl?' And I said, 'How deep have you got?'" She draws one more line. She has to go off the edge of the card to do it. "He gave me two pounds," says Nettle. "I'd never *seen* two pounds."
~ trust nettle 2
~ set seven_spits
-> ${n}_on

== nettle_${n}_who
"Dogs," says Nettle. "It's as far as a dog can smell." She thinks about that, with the pin in her mouth. "It must be a really *big* dog," she says.
~ trust nettle 1
-> ${n}_on
`,
  tamsin: (n) => `
== tamsin_${n}
@art tamsin
~ set five_tamsin
Miss Vale is watching the sky. She's got her thumb up, at arm's length, and one eye shut.

"It's got the light in the wrong place," she says. "Look. It's got my nose lit from *underneath.* It must have seen me with the lamp in my lap." She can't leave it alone. "And nobody's face does both sides at once. Somebody ought to tell it to just *think* of something. It's what I say. Think of what you had for breakfast."

* It hasn't had breakfast -> tamsin_${n}_break
* Could you take its likeness? -> tamsin_${n}_like

== tamsin_${n}_break
"No," says Miss Vale. She lowers her thumb. "Oh, dear. No, I suppose that it hasn't. It's never been *anywhere,* has it? It's only ever been where it is."

It's the sort of thing that you'd say about somebody's aunt. She gives it a small wave.
~ trust tamsin 2
-> ${n}_on

== tamsin_${n}_like
You mean it for a joke. She turns round and looks at you.

"I'd need more plates," says Miss Vale. "And for everybody to stand a very, very long way back." You can see that she's working out the exposure.
~ trust tamsin 1
-> ${n}_on
`,
  copy: (n) => `
== copy_${n}
@art coach
~ set five_copy
"Can I ask you something?" says somebody who used to be dead. "You needn't say. It's about the other one. The one who I'm..." There's a wave of the hand. It's the left. "Do you think they'd *mind?*"

{if copy_true}
"I've got my own things, now. I've got eleven. I don't need to use theirs as much. I thought I'd like to give some of them back."
{else}
"Only, I keep finding their things. In my pockets. In my head. It's like wearing somebody's coat, and there's a letter in it."
{end}

* I think they'd want you warm -> copy_${n}_warm
* We could go and ask them -> copy_${n}_ask

== copy_${n}_warm
It takes a while to go in.

"That's nice," you're told. "That sounds like them." And then, "I don't know if I know that, or if you just told me. It's getting hard to tell." It's said with great satisfaction.
~ set copy_true
-> ${n}_on

== copy_${n}_ask
"*Could* we?" You get a long look. It's frightened, and then it isn't. "I'd have to think what to wear," says whoever it is.
~ set copy_true
~ set copy_asks
-> ${n}_on
`,
  wife: (n) => `
== wife_${n}
@art gilpin
~ set five_wife
"Did Ellis have a mother?" you ask him.

"Most people do," says Mr Gilpin. He's looking at the sign on the road ahead. It's still too far off to read, and he looks as if he knows what it says. "She was here for nine weeks. They were very good. They let me do everything myself. I'd got it all ready, you see. I'd got the oak." He clears his throat. "Ellis was four. I said that she'd gone on ahead."

* What did Ellis say? -> wife_${n}_say
* That was a lie -> wife_${n}_lie

== wife_${n}_say
"Ellis said, 'In the *coach?*'" says Mr Gilpin.

It's a while before he can go on.

"I'd come down in the morning, and there'd be that child in the yard. Sat up on the box, in a nightshirt. Holding the reins. I said, 'What are you doing up there?' 'I'm catching her up,' says Ellis."

! Yes.
-> ${n}

== wife_${n}_lie
"It's what one *says,*" says Mr Gilpin. You both look at your arm. It isn't calling him anything.

"I've said it to nine thousand people," he says. "She's only gone on ahead. I said it so often that I started to wonder where to."
-> ${n}
`,
  hat: (n) => `
== hat_${n}
@art coach
~ set five_hat
Mr Gilpin's hat has slipped down over where his face would be. You go across and put it straight.

There's something tucked into the lining. It's a scrap of paper, folded very small. You think it'll be a ticket. It's only a drawing, in crayon. It's a black coach, with four black horses, and a very small person up on the box with a very big smile.

*GON ON AHED,* it says.

* Put it back -> hat_${n}_back
* Keep it for him -> hat_${n}_keep

== hat_${n}_back
You fold it up along the folds that it's got. It's been done so often that they've gone to cloth.
-> ${n}

== hat_${n}_keep
You put it in your pocket, with the rest of the things that you've been given to look after. It's getting to be quite a pocketful.
~ set has_drawing
-> ${n}
`,
};
const choice = {
  crane: '{alive.crane & !copy_crane & !harrow_seen & !five_crane | alive.crane & !copy_crane & harrow_seen & !five_crane_two} Sit with Crane',
  bram: '{alive.bram & !five_bram & !copy_bram} Sit with Bram',
  agnes: '{alive.agnes & !five_agnes & !copy_agnes} Sit with Penhallow',
  nettle: '{alive.nettle & !five_nettle & !copy_nettle} Sit with Nettle',
  tamsin: '{alive.tamsin & !five_tamsin} Sit with Miss Vale',
  copy: `{${COPIED.map((id) => `copy_${id} & alive.${id} & !five_copy`).join(' | ')}} Sit with the one who came back`,
  wife: '{!five_wife & !gilpin_gone} Ask Mr Gilpin about Ellis\'s mother',
  hat: '{!five_hat & gilpin_gone} Put Mr Gilpin\'s hat straight',
};
export const hub = hubs({ talk, choice, free: ['wife', 'hat'] });
