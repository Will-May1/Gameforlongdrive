// SPOILERS
import { ALL, COPIED } from '../ep3/talk.js';

const CLAIM = {
  crane: '"*Yes,*" says Crane. "We\'ve been through this. That\'s mine."',
  bram: '"Me," says Bram. He\'s put his hand up. "Me, sir. Ours."',
  agnes: '"Must one say it every time?" says Mrs Penhallow. "Family."',
  nettle: '"I\'ve got it *written down,*" says Nettle.',
  tamsin: '"Me," says Miss Vale. "I\'d know that one anywhere."',
};
// Says so if it knows what you are, or trusts you enough not to mind.
const claims = (id) => `alive.${id} & claimed_${id} | alive.${id} & told_${id} & trust.${id}>=1 | alive.${id} & trust.${id}>=3`;
// Getting down, at about ten in the morning.
const DOWN = {
  crane: 'Crane gets down. She stands in the road with her bag. She looks up it, and she looks down it. "There\'s nothing to *do,*" she says. She sits on the bank, and she shuts her eyes, and she turns up her face.',
  bram: 'Bram gets down backwards. There\'s a gull. It\'s only a gull, on a post. He takes his cap off to it. You can smell the sea, a bit, if the wind\'s right. He isn\'t going to say anything about it. You can see him not saying.',
  agnes: 'Mrs Penhallow takes a hand from anybody who\'ll give her one. She lets down her veil, against the sun. Then she takes the whole thing off, and she hangs it on the hedge. "There," she says. "The birds can have it."',
  nettle: 'Nettle jumps. She gets down on her knees, and puts both her hands flat on the ground. She waits. She waits for a really long time. "It\'s *stopped,*" says Nettle. "It\'s just dirt. Oh, it\'s *lovely.*"',
  tamsin: 'Miss Vale gets down with her camera, and walks straight into a gatepost. She\'s been looking at the light. "It\'s on one *side,*" she says. "Look. It\'s all coming from one side."',
};
// And at the other sort of morning.
const WINDOW = {
  crane: 'There\'s Crane. She\'s asleep, with her mouth open. Nobody\'s going to wake her.',
  bram: 'There\'s Bram, with thirty men in with him, all singing. There\'s a tall one at the end with a really lovely voice.',
  agnes: 'There\'s Mrs Penhallow, in green. She has a little girl on her knee, who\'s got pond weed in her hair. There\'s a man next to them, looking for his spectacles.',
  nettle: 'There\'s Nettle. She\'s hanging right out of the window. She\'s got something in a flowerpot.',
  tamsin: 'There\'s Miss Vale. You\'d know her anywhere.',
};

export default `
== seven
@art front
~ newstop
~ recap It's the seventh spit. This is where the front is.
You go through.

There isn't any earth down here. It's not a hole. It's a room. It's as big as a night, and it's exactly the shape of a person, from the inside. There's where the knees would go. There's a place for the hands. It goes up, and up, and it's smooth, and it's dark, and there's a bit of rain in the bottom.

You've seen one of these. It was a lot smaller. It'd got a hat on.

---

~ clue front
It's never had a front. That's all that's wrong with it. It's never had one, because nobody's ever gone round to look. They've been in it, and under it, and down it. You've driven along it for a thousand nights, and you've never once said good evening.

It's heard you come in. You can hear it getting itself ready. There's a sort of scuffle, a long way up, like somebody in a dark bedroom who can't find their collar.

There's something in your way. It's the last one. It's only here because it hadn't anywhere else to be put.

~ ordinary level=29 place=front

@art front
{if lost}
You wake up in the wet, on your back, in the place where a heart would go. It isn't using it.
{else}
You lay it down, and you go round it. There's nothing between you and the front now.
{end}

~ coach Go round to the front

@art c_animal
It comes down to have a look at you.

It's got your face on. It's holding it up with both hands. It's holding it very carefully by the edges. The paint has run. It's trying to do the thing with the eyebrows.

You look at it. You look it right in the middle, for as long as it takes. It's only manners.

Nothing has ever done that before. It doesn't know what it is. It thinks that it hurts. It does the only thing it knows how to do about anything.

+ Stand still -> animal_fight

== animal_fight
@art c_animal
It opens.

~ major animal place=front

{if lost}
-> animal_lost
{else}
-> animal_won
{end}

== animal_won
@art front
The face comes off in your hands.

It's only thin. It's about as thick as a plate. You put it down. You look up, and you wait for what was under it. There isn't anything. It hasn't got anything else. It's just very big, and it's got its hands up over where a face would go.

It's stopped.

You'd thought that it would roar, or fall down. It isn't doing anything. It's waiting to be told what happens now.
-> last_quiet

== animal_lost
@art front
You wake up.

It's dark, and it's wet, and you're lying at the bottom of something. You know where you are. It's got you. It's had you. It goes down, and it waits, and it comes up again.

You sit up.

You feel it notice. It's had such a lot of them, and they've all lain still. It's never swallowed anything that *sat up.* You climb back the way that you came. You go hand over hand. You come out through the front, and you wipe your eyes, and you go round, and you stand there, and you look at it again.

It puts its hands up over where a face would go.

"Yes," you say. "I know. I do that."
-> last_quiet

== last_quiet
@art front
It isn't cruel. It never was. It was asked to wait, once, very politely, one evening. So it waited. And nobody has ever come back to tell it that they'd finished.

+ Listen -> last_count

== last_count
@art marks
You can hear them.

It's all down both of your arms. It's going up your neck. It's everybody. They're going so fast that it's only a sort of rustle. They've got the porter's bags in there, and thirty men, and an old lady's drawer. They've got everyone who had their pen in the air. They're adding up.

It slows down. It gets to the end. It stops.

! That is everyone.

---

! We have been through it twice. It comes out right.

! There is only the one over.

~ clue last
You look round, to see if there's anybody behind you.

There's a long, long quiet. Six men have come in at the back. They've got their hats off. They've brought the box, only so as to have something to stand next to.

"I'm sorry to ask," says the front one. "It's just for the book. Is there anybody here to claim the deceased?"

* Wait and see -> last_claim

== last_claim
@art black
${ALL.map((id) => `{if ${claims(id)}}\n~ set claimed_last\n${CLAIM[id]}\n{end}`).join('\n')}
{if hob_down}
"I'd be glad to," says somebody by the door. He sneezes.
~ set claimed_last
{end}
{if pin_told | gave_drawing}
~ set claimed_last
"That's mine," says Mr Gilpin.

"No," he says. "No, I know that. I know who it isn't. I'm saying *that* one." He's got his hat in his hands. He looks at you, and he goes on looking. He doesn't once look at the coat. "I'd like to have that one as well," says Mr Gilpin. "If there's no objection."
{end}
{if !claimed_last}
Nobody says anything.

They would, you think. It isn't that they wouldn't. It's just that nobody here ever really knew what you were. You'd never quite said.
{end}

+ Look at what there is to do -> last_choice

== last_choice
@art front
It's very quiet. Everything there's ever been is standing here with its hat off, to see what you'll do.

{if claimed_last}
There's a bit of light down by the floor, where there was somebody's heel. It's yellow. It's the size of a door. It isn't painted. They could get out of that. So could you, for as long as it lasted.
{end}

There's the coach. There's nobody on the box.

There's the bottom line. It's still got nothing on it.

And there's a ticket. It's only a bit of card.

+ {claimed_last} Get out, with the ones who claimed you -> last_road
+ Take the reins -> last_reins
+ Tell them to put you down -> last_morning
+ Use the return half -> last_return

== last_road
@art front
You look at the light. You know what you are. You know what you'll be out there. You'd be in the open air, with the sun on you, for as long as it takes to fall down.

It won't end anything. It'll go on being evening, in here. There'll be other coaches. But there won't be this one.

+ Get out -> road_out
+ Not yet -> last_choice

== road_out
@art roadside
~ recap You got out, at the side of the road.
It's a road.

It's got a hedge, and a gate. There's a cow. It's looking at you, and it's chewing. It's wet underfoot. It's about ten o'clock in the morning.

The coach is standing on the verge, ticking a bit, the way they do. It's green. It wants painting.

+ Open the door -> road_doors

== road_doors
@art roadside
The air comes in. It's only air. Everybody sits and looks at it.

${ALL.map((id) => `{if alive.${id} & !copy_${id}}\n${DOWN[id]}\n${COPIED.includes(id) ? `{if settled_${id}}\nTwo hands come out of the pockets, to feel the sun. One of them is waving. You don't look to see which.\n{end}\n` : ''}{end}`).join('\n')}

+ Get down -> road_down

== road_down
@art roadside
{if ${COPIED.map((id) => `alive.${id} & copy_${id}`).join(' | ')}}
There's somebody who hasn't got down. You look in. There's only a coat on the seat, sitting up, with eleven small things laid out next to it in a row. One's about a horse.
{end}
{if hob_down}
"Would you look at that," says Hob. He's got his face right up to the cow's.
{end}
Mr Gilpin's holding the door for you.

You put your foot on the step. The sun's just coming round the side of the coach, and it falls across your hand.

It's warm. It's warm on one side.

You turn your head, to see where it's coming from. You remember this. You remember the *exact* thing. It's the first thing that ever happened to you.

---

You get as far as the grass.

It's not like falling. It's only that the knees have gone back to being somebody's knees. They get hold of you before you're all the way down. There seem to be a lot of hands. You're looking up. There's blue, and there's a bird in it. It's nothing like a tick. It goes all over the place.

"It's all right," says somebody. "I've got you."

"Is it nice?" you ask. You mean out here. You'd like to know what they think.

+ Hear what they say -> road_last

== road_last
@art roadside
You don't quite catch it. But they're all laughing. So it must be.
{if alive.tamsin & tamsin_plate}

Miss Vale put up a likeness in her window, afterwards. It was of herself. It had come out in a blur, because she'd blinked. People used to stop and look at it. They couldn't think why they liked it so much.
{end}
{if alive.tamsin & !tamsin_plate}

Miss Vale had one plate left. There's a bank on it, and a bit of hedge, and the sun's coming in from one side. There are a lot of people laughing. In the middle of them there's somebody who's turned their head.
{end}

---

It was a very good one. It was six deep, and they put back every bit.

{if alive.nettle}
Nettle did the sides with the back of the spade. She put the door in. She'd said that she would.
{else}
Mr Gilpin did it by himself. It took him until the evening, and he got blisters. He had never dug one before. He'd always sent a man.
{end}

He'd had the stone ready for years. It's got a good clear name on it, and twenty-six, and a small carved coach. There was some room left at the bottom. He got down on his knees, and he did it with a nail.

*And one,* it says.

Then it was dark, just the ordinary way. And then it was the next day.
~ end roadside

== last_reins
@art hob
You climb up. The seat's hard, and it's been polished by someone else's trousers. The reins are lying where he left them.
{if hob_won}
There's a big coat on the seat, folded up, with a tall hat on top of it. You move them over a bit. You don't put them on.
{end}

Somebody's got to. There are thousands of coaches down here with their lamps lit, and there's nobody in the world who knows the way but you. You wouldn't get there yourself. You'd get *them* there. You'd never be able to stop.

+ Take hold of them -> reins_up
+ Not yet -> last_choice

== reins_up
@art hill
~ recap You took the reins.
They're warm. There's a pulse in them. You wind them round your hand, once, and there's a tug, and you feel all of those knees lift up together.

"Walk on," you say.

It goes *through.* It's in at one end, and out of the other. There's a crack of yellow, and there's a hedge, and somebody inside cries out, and a door bangs. You hear feet on a road. You hear them running. You don't look round.

You'd like to. You'd like to see which ones. You listen, instead, and you count the feet, and it comes out right.

---

Then it's dusk again. There's the road, and the two ruts, and the bit of grass. There's a coach pulled in at the side, with moss on, and a light in the window. You stop next to it. You knock on the glass with the end of the whip.

"Room for seven," you say. "I go right through."

They look up at you, one after another. They always think that you're going to be worse.

+ Shut the door for them -> reins_last

== reins_last
@art hill
It's a long night. You've got to like it. You do thousands of them. You know all of the horses. You had each of them out, and you asked them what they were called, and three of them wanted to go home.

{if hob_down}
There's an old boy who comes along for the ride, now and then. He sits inside. He's got a terrible cold.
{end}

You don't let your collar get up round your ears. That's how it starts. At every stop you turn round, and take off your hat, and have a good look at them, and let them have a good look at you. Children do, mostly. They put a foot up on the wheel and lean right round.

"You've got a face," one of them told you.

"I know," you said. "It was left me."

---

There's a light coming up, by a bar across the road. There's a man in the window. He holds up his lamp, and he looks in at them, and he moves his lips.

"Seven," says the man.

"Six," you tell him.

He looks up. He's never been spoken to before.

"And one," you say, and you touch your hat, and drive on.
~ end reins

== last_morning
@art marks
{if will_count}
There's a mark on the inside of your wrist that you put there yourself. It's been there since the hospital. It's been very patient.
{else}
You look at the bottom line. It's quite short. It wouldn't take a minute.
{end}

! You need not.

! We have waited before.

"What will happen?" you say.

! It will add up.

You think about that. It'd be over. It'd all be over, for all of them, every night there's ever been. It'd get light. You wouldn't be anywhere to see it. You'd be what it *was.*

* {clue.notyet} Think about what everybody says -> morning_ask
+ Say it -> morning_say
+ Not yet -> last_choice

== morning_ask
They're listening to you think. They've been so good about it.

You try it, to see what it's like. *Not yet.* It fits right into your mouth. It's lovely. You can feel the whole of the dark lean in, to do as it's told.

You see how it happened. You don't blame anybody.

+ Say it -> morning_say
+ Not yet -> last_choice

== morning_say
@art black
~ recap You said that you'd been counted.
You go up to the front, where it can hear you. You've got to tip your head right back.

"All right," you tell it. "We're ready now. Thank you for waiting."

It takes its hands down.

You push up your sleeve. There isn't any room left, except for the one place. You've got a fingernail. You make it nice and straight.

"And one," you say.

---

! And one.

---

It's like when a clock stops, and you hadn't known that there was one.

+ Look up -> morning_hill

== morning_hill
@art morning
There's a hill. There's a line along the top of it, as thin as a hair, and it's yellow.

You hear them before you see them. It's wheels. It's a great many wheels, and they're coming up on the other side. Then there's a lamp, and there's a green roof. There's another one beside it. They come up over the hill all in one go, right along, from one end of the sky to the other. It's all of them. It's every night there's ever been. They've all got their lamps lit, and they don't need them.

They're putting them out. You can see them doing it, one by one, leaning over, and cupping their hands.

+ Let them by -> morning_by

== morning_by
@art morning

They go right by you. The windows are all down.

${ALL.map((id) => WINDOW[id]).join('\n\n')}

There's a stout man, up on the roof of the last one, with no hat on. There's somebody next to him, who's twenty-six, and quick, and not very kind, and is laughing at something. They've got the reins.

+ Wave -> morning_last

== morning_last
@art morning
You aren't anywhere, really. You're on the side of things. You're on one side of the horses, and the gate, and on one side of all their faces, and you're warm.

There's a very small person at the window of the very last coach. They've been asleep. They've got a crease down one cheek. They look out at the hedge, and the wet grass, and at you.

~ clue there
"Are we there?" they say.

+ Yes -> morning_end

== morning_end
@art morning
Yes.
~ end morning

== last_return
@art gilpin
{if has_ticket}
You take it out. It's hardly anything. There's a corner that he's never clipped.
{else}
You look at him. He's got it out already. He's holding it in both of his hands.
{end}

You'd have them all again. You'd have every one of them, on every seat, with their knees up against yours. They'd not know a thing about it. Nor would you. There'd be all of it still to come.

It'd be one more, on the pile. They'd keep the lamp lit.

"It's only that it's so hard to *stop,*" says Mr Gilpin.

+ Clip it -> return_clip
+ Not yet -> last_choice

== return_clip
@art black
~ recap You used the return half.
It makes a very small noise.

! Oh.

! Never mind.

! We will keep your place.

---

You go to say something to somebody. You'd got it all ready. It was important. It was about a

+ Wake up -> return_wake

== return_wake
@art coach
You wake because the coach has stopped.

For a while that is all there is. A lamp swings on its hook. Somebody's knee is against yours. It is very dark outside, and nobody is talking about it.

There's a mark on the inside of your elbow. It's one small stroke. It's quite old. You can't think how you came by it.

! Hello again.
~ end return
`;
