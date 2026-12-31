// SPOILERS. Conversations on the road to Saltmere and after it.
import { hubs } from '../talk.js';
import { COPIED } from '../ep3/talk.js';

const talk = {
  crane: (n) => `
== crane_${n}
@art crane
~ set four_crane
Crane has her watch out. She's timing it. You can feel it too, now that you know: down, and up, and hardly any wait at all.

"That's somebody coming round," she says. "I used to sit with them. They don't wake up all at once. First they start to breathe. Then they frown." She clicks the watch shut. "It's a horrid thing to say, but I always wished that they'd wait until I had gone off."

* Why? -> crane_${n}_why
* What do they do after they frown? -> crane_${n}_after

== crane_${n}_why
"They'd ask me things," says Crane. "'Is he all right? The one in the next bed?' You wouldn't believe how fast one learns to look at the chart."

She looks at your wrist. She's looking at it the way that you'd look at a chart.
~ trust crane 1
-> ${n}_on

== crane_${n}_after
"They open their eyes," says Crane. "And they look round for whoever's hurting them."

Nobody says anything to that. After a bit she leans over, and turns down the lamp.
~ trust crane 2
-> ${n}_on
`,
  bram: (n) => (n === 'carriage_four' ? `
== bram_${n}
@art bram
~ set four_bram_two
{if bram_done}
Bram has his cap off. It's on his knee, and he's looking into it as though there might be something in there.

"She never said that," he says. "'It isn't your *fault,* love.' I'd have remembered. I went all through it, after. I never told it, because it never happened."

* So who said it? -> bram_${n}_who
* How do you feel? -> bram_${n}_feel
{else}
Bram has his cap off. He's still got a tea towel over his shoulder. He hasn't noticed.

"I should've been the one to do it," he says. "I stood in the corner. You'd think I'd have learned." He looks at his hands. They're very clean. "She'd have gone for *anyone* who tried to go out of that door," says Bram. "She'd have gone for the Queen."

* So who does that remind you of? -> bram_${n}_who
* How do you feel? -> bram_${n}_feel
{end}

== bram_${n}_who
{if bram_done}
"I reckon she did," says Bram, after a bit. "I made her up out of every nice thing I could think of. And then I wasn't looking, and she went and thought of one."
{else}
It takes him a while. Then he goes red, and he laughs, and it nearly turns into something else. "Barring a door," says Bram. "So that nobody'd go off without her. It runs in the *family.*"
{end}
~ trust bram 1
-> ${n}_on

== bram_${n}_feel
"Hungry," says Bram. He sounds amazed. "Isn't that awful? I could eat a horse."

There's a pause. You both look at the front of the coach.

"Sorry, lads," says Bram.
~ trust bram 1
-> ${n}_on
` : `
== bram_${n}
@art bram
~ set four_bram
Bram's doing his boots. He's spat on them, and he's going round and round with his cuff.

"You'll have to watch her with the plates," he says. "If you clear it, she'll fill it. You've got to leave a bit. There's an art to it." Round and round. "She'll want to know who your people are."

* What shall I say? -> bram_${n}_say
* You don't want to go, do you? -> bram_${n}_want

== bram_${n}_say
Bram thinks about it. He's really thinking.

"Say you're with me," says Bram.
~ trust bram 2
-> ${n}_on

== bram_${n}_want
The cuff stops.

"I've told everybody about it," says Bram. "Four years. I told it in the line, I told it in the hospital. There were men who'd never been *near* the sea who could've found their way to our back door." He holds up the boot, and looks at his face in it. "It gets so it's more yours than mine," he says. "The telling. It gets so you don't like to go and check."
~ trust bram 1
-> ${n}_on
`),
  agnes: (n) => `
== agnes_${n}
@art agnes
~ set four_agnes
{if agnes_done}
Mrs Penhallow has her hands in her lap. She keeps turning them over. "I don't know what I'm supposed to do with these," she says. "I've had them full for thirty years. I keep on listening for the roof."

* What would you like to do? -> agnes_${n}_like
* Do you forgive him? -> agnes_${n}_forgive
{else}
Mrs Penhallow is listening to the roof. There's nothing on it. She has her head on one side all the same.

"It's worse," she says. "I'd got used to being asked."

* What would you like to do? -> agnes_${n}_like
* Do you forgive him? -> agnes_${n}_forgive
{end}

== agnes_${n}_like
"Do you know," says Mrs Penhallow, "I've no idea. I believe that I should like to be *rude* to somebody." She thinks about whom. A look comes over her face that must have been there when she was about nine. "I should like to go to Bath, and be rude to a bishop."
~ trust agnes 2
-> ${n}_on

== agnes_${n}_forgive
"Don't be impertinent," says Mrs Penhallow.

A mile goes by.

"No," she says. "But I've stopped waiting to. It isn't the same thing. It takes up a great deal less room."
~ trust agnes 1
-> ${n}_on
`,
  nettle: (n) => `
== nettle_${n}
@art nettle
~ set four_nettle
Nettle has her ear against the floor. She waves at you to get down there too. You lie on your stomachs, with your noses nearly touching.

"Hear that?"

You can hear wheels. Under them there's something else, very slow and very big, like furniture being moved in a house down the road.

"I've been working it out," says Nettle. "The big one. I thought it'd be a hole for *something* big. I don't think it is. I think it's just got to go a long way down."

* To where? -> nettle_${n}_where
* Aren't you frightened? -> nettle_${n}_fright

== nettle_${n}_where
"Out," says Nettle. "Everything's got a bottom. My old boss said so. You get through the topsoil, and you get through the clay, and you think that's it, and it's just that you've stopped."
~ trust nettle 1
~ set big_out
-> ${n}_on

== nettle_${n}_fright
"Course I am," says Nettle. She thinks that it's a strange thing to ask. "You're *supposed* to be. It's how you know where the edge is."

She pats the floor of the coach, twice, just as you'd pat a horse.
~ trust nettle 2
-> ${n}_on
`,
  tamsin: (n) => `
== tamsin_${n}
@art tamsin
~ set four_tamsin
Miss Vale has her case on her knees. She undoes one catch, and does it up. She undoes the other.

"When I do a likeness," she says, "the family come round behind me, after. They want to see. And they always say the same thing. They say, 'Oh, that's *him.*' And I've never met him. I've only met what they brought in on the door."

* What did Mr Gilpin say? -> tamsin_${n}_what
* What would you say about me? -> tamsin_${n}_me

== tamsin_${n}_what
"He never came round," says Miss Vale. "He stopped where he was, with his hand on the mantelpiece. He said, 'Is it like?' I said that it was very like. He said, 'Then I won't, thank you.'"

She does up the catch.
~ trust tamsin 1
-> ${n}_on

== tamsin_${n}_me
Miss Vale has a proper look. She shuts one eye, and she moves her head until the lamp's behind you.

"You're a terrible sitter," she says. "You keep on *doing* things." It's the nicest thing that you've ever been called. You sit there and go on doing them.
~ trust tamsin 2
-> ${n}_on
`,
  copy: (n) => `
== copy_${n}
@art coach
~ set four_copy
Somebody who used to be dead is looking out of the window with you.

"I've remembered something," you're told. "It's from this morning. I mean, it's from since I got in. We went over a bump, and you put your arm out in front of me, so I wouldn't go into the lamp." There's a frown. "It's not much, is it? It's just, the other one never had that."

* It's a good one to start with -> copy_${n}_good
* I'd do it again -> copy_${n}_again

== copy_${n}_good
"I thought so," you're told. "I've put it at the front."
~ set copy_true
-> ${n}_on

== copy_${n}_again
There's a bump. You do it again. You both look down at your arm.

"*Two,*" says whoever it is, extremely pleased.
~ set copy_true
-> ${n}_on
`,
  buried: (n) => `
== buried_${n}
@art gilpin
~ set four_buried
"Did you mind it?" you say. "Burying people?"

"I liked it," says Mr Gilpin. He's surprised into it. "It's nice work. You come into a house on the worst day that they've ever had, and you know where everything goes." He smooths the sheet over his knees. "They'd be running about with their hair down. I'd say, 'Now, then. Shall we find him a clean shirt?' And they'd *stop.* You could see it do them good. There was a next thing."

* Who told you what the next thing was? -> buried_${n}_who
* That sounds kind -> buried_${n}_kind

== buried_${n}_who
Mr Gilpin opens his mouth.

"Well," he says. "I had to do the hill by myself. There wasn't anybody to send for, you see. I *was* who you'd send for."

He doesn't say what hill. He's found a loose thread in the sheet, and he pulls it, and it goes on coming.
~ set gilpin_hill
-> ${n}

== buried_${n}_kind
"It *was* kind," says Mr Gilpin. He looks at the seats, one after another, and at you. "I used to be thought of as quite a kind man," he says.

! Yes.
-> ${n}
`,
};
const choice = {
  crane: '{alive.crane & !four_crane & !copy_crane} Sit with Crane',
  bram: '{alive.bram & !copy_bram & !salt_seen & !four_bram | alive.bram & !copy_bram & salt_seen & !four_bram_two} Sit with Bram',
  agnes: '{alive.agnes & !four_agnes & !copy_agnes} Sit with Penhallow',
  nettle: '{alive.nettle & !four_nettle & !copy_nettle} Sit with Nettle',
  tamsin: '{alive.tamsin & !four_tamsin} Sit with Miss Vale',
  copy: `{${COPIED.map((id) => `copy_${id} & alive.${id} & !four_copy`).join(' | ')}} Sit with the one who came back`,
  buried: '{!four_buried} Ask Mr Gilpin if he minded his work',
};
export const hub = hubs({ talk, choice, free: ['buried'] });
