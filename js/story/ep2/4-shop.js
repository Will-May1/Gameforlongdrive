// SPOILERS
import { hub, MOURN, ECHO } from './talk.js';

const ALL = ['crane', 'bram', 'agnes', 'nettle', 'tamsin'];
const each = (f) => ALL.map(f).join('\n');

// Mr Gilpin gives them somebody else.
const BLAME = {
  crane: `"This is the one, I'm afraid," says Mr Gilpin, and he puts his hand on Crane's shoulder. "A great loss to the profession."

"I'm *what?*" says Crane. She has two fingers on her own neck before she can stop herself. You watch her lose count.`,
  bram: `"This is the one, I'm afraid," says Mr Gilpin, and he puts his hand on Bram's shoulder. "He's taken it so well."

Bram laughs. Then he starts to pat himself, all over, faster and faster, like a man looking for his ticket. "I did the mirror," he says. "You all *saw* me do the mirror."`,
  agnes: `"This is the one, I'm afraid," says Mr Gilpin, and he puts his hand on Mrs Penhallow's shoulder. "Very peacefully. After a long illness."

Mrs Penhallow looks at his hand until he takes it away. "I have seen a *great* many men tell lies," she says. She's as white as he said she was.`,
  nettle: `"This is the one, I'm afraid," says Mr Gilpin, and he puts his hand on Nettle's shoulder. "So young. It's always a shame."

"I'm not," says Nettle. She looks down at her own boots, to be sure of the mark they've made. "I'm *not.* I'd know. I'd be the first to know."`,
  tamsin: `"This is the one, I'm afraid," says Mr Gilpin, and he puts his hand on Miss Vale's shoulder. "Nobody even remembered that she was with us."

"That isn't fair," says Miss Vale. She looks round for somebody who'll say so. It takes them all too long.`,
};
const GIVE = {
  crane: 'Crane looks at you. You see her go through it, quickly and in order: what you are, and what he said, and what you haven\'t. "Oh, I see," she says. "It\'s an *exchange.*" She holds her arms in to her sides, to make it easier for them.',
  bram: '"You\'d tell them, though," says Bram to you. "If it wasn\'t me. You\'d say." He\'s still saying it when they shut the lid. They have to press.',
  agnes: 'Mrs Penhallow takes out her hatpin, and gives it to you. "I shouldn\'t think that I shall need it," she says. "I should keep it by you. There\'ll be somebody who does to you what you\'ve just done to me." She lies down by herself.',
  nettle: 'Nettle gets in. She lies there and looks up at the sides. "It\'s bad work, this," she says. "It\'s six. I *said* seven." She\'s crying. "You never even said it nicely," she tells you.',
  tamsin: 'Miss Vale doesn\'t fight. She\'s used to it, you think. "Could somebody just remember my name?" she says. "This time?" The lid\'s heavy. It takes three of them.',
};
// Somebody who knows what you are speaks up for you.
const CLAIM = {
  crane: '"Yes," says Crane. She comes and stands next to you. She takes hold of your wrist, where the pulse isn\'t. "That\'s my patient."',
  bram: '"Yeah," says Bram. It comes out too loud. He gets up, and comes over, and stands in front of you with his arms folded. He\'s shaking so hard that his buttons rattle. "Ours. That one\'s ours. You want to make something of it?"',
  agnes: '"Certainly," says Mrs Penhallow. She takes your arm, as she might going in to dinner. "Family," she tells them. "On my side."',
  nettle: '"That one\'s mine," says Nettle. "I\'ve got the measurements. I\'ve got it *written down.* You can\'t just take someone else\'s." She\'s got the spade in both hands.',
  tamsin: '"Me," says Miss Vale. "I do. I did the hair." She\'s got hold of the back of your coat. You don\'t think that she knows she has.',
};
const knows = (id) => `alive.${id} & told_${id} & trust.${id}>=1 & !copy_${id}`;

export default `
${hub('hub_three', 'ask_gilpin', `The coach goes on. Miss Vale's in seat six, with her case on her knees. When you look away from her, you have to work to remember what she looks like. You've all started taking turns at looking.`, ['tamsin', 'copy'])}

== ask_gilpin
@art gilpin
{if living=0}
You take the tickets out, and lay them on your knee, one by one, where he'll see them when he opens his eyes.
{else}
They're asleep. You take the tickets out, and lay them on your knee, one by one, where he'll see them when he opens his eyes.
{end}

He opens his eyes.

"I do wish that you'd ask me something," says Mr Gilpin. "I can feel you not asking."

~ confront gilpin right=tickets

@art gilpin
{if right}
~ set gilpin_told
"Six singles," you say. "And one return."

He looks at them for so long that you think he's gone back to sleep.

"One can't get a party rate," says Mr Gilpin. Then he puts his hand over his eyes. "No. No, I'm sorry. That was a filthy thing to say. One gets into the way of it."

---

"You said you were in timber."

"I'm an undertaker. It's elm, mostly. It's a sort of timber." He won't take the hand away. "You're sitting in my hearse. I painted it myself. I thought green would be more cheerful."

! Yes.

"It gets through, you see. The thing we're in hasn't any use for the dead. It lets us by. But it can count. There's got to be somebody dead *in* it."

---

It's very quiet. You can hear the lamp burning.

{if asked_for}
A woman at a window told you to ask him that, a long way back. *Ask him what you were for.* You'd thought that it would be more.
{end}

"That's all you were for," says Mr Gilpin. "I'm so sorry. You were ballast."

! No.

He doesn't see it. He's got his eyes covered. You sit there and look at the word until it goes.
{end}
{if wrong}
"Now, that is interesting," says Mr Gilpin. He puts his spectacles on to look at it. He's as kind as anything. He explains it all to you, from the beginning, and when he's done, you know a good deal less than you did.

! No. No. No.
{end}
{if quiet}
You don't ask. You leave the tickets where they are.

"That's the way," says Mr Gilpin, after a time. He sounds tired. "It'll keep. It's all kept for so long." He turns his face to the wall.
{end}

+ Look out of the window -> breath_one

== breath_one
@art coach
~ recap You're on the road again, with Miss Vale aboard. Everybody's asleep but you.
${MOURN}

There's nothing out there to look at. You've got to know the dark quite well. You let your eyes go, and you listen to them all asleep, and to the wheels.

The ground goes down. You feel it through the floor. It waits, and comes up again.

---

You couldn't say how long it is before you notice.

You've got your hand flat on the front of your coat. It isn't for any reason. You'd only put it there. The ground goes down. Your hand goes down. They wait. The ground comes up.

You don't breathe. You've known that for a while, and you've been very careful about it. You'd just stopped being careful.

* Hold it -> breath_hold
* Let it go on -> breath_let

== breath_hold
You hold still. It's very easy, once you've thought of it. The ground goes down without you.

It waits a little longer than it did last time. You could almost think that it had felt you miss a step.

~ clue breath
~ set breath_held
-> breath_two

== breath_let
You let it. It's restful. It goes in, and it goes out. There isn't any air in it. It's like holding hands with someone in the dark, when you don't know who, and you don't want to be the one that asks.

~ clue breath
~ set breath_shared
-> breath_two

== breath_two
Three knocks on the roof. They're slow, and there's something polite about them.

{if alive.agnes}
"Nearly there, Aggie," says a voice. "I've had it aired."

Mrs Penhallow hasn't opened her eyes. She takes hold of your sleeve, and holds on to it.
{else}
"Is Mrs Penhallow in?" says a voice. "Will you tell her that I've had it aired?"

You say that you'll tell her. It seems the kindest thing.
{end}

You hear him get down. You hear him walk off, up ahead, into the dark, like a man going to put the kettle on. Then you hear him meet something, and raise his hat to it, and hurry.

~ coach Get down and see what it is

~ ordinary level=10 place=road

@art road
{if lost}
You wake up with the wheels turning. They've sat you in your own place, with that iron thing behind your neck to hold you up. You'd have looked quite natural.
{else}
You kick it off the road, and stand there with the lamp. There's a smell of varnish. There's a light, a square one, a little way on. It's a shop window.
{end}
-> shop_arrive

== shop_arrive
@art shop
~ newstop
~ recap The coach has stopped at the shop where it was painted.

There's no village. There's just the one shop, with a yard behind it, and it's as if somebody had cut it out of a street and put it down here. The bell over the door's been polished.

"No," says Mr Gilpin, sitting up. "No, no. I didn't ask to stop here."

"Horses know the way," says the coachman.

---

There's a sign over the window, gold on black. *GILPIN &*, it says. Then somebody's gone over the rest of it with green paint. They ran out of green before they'd got to the end. You can see the bottom half of an S, or it might be the bottom half of something else.

~ coach Get down

@art shop
There are coffins in the yard, stood up on end, out of the wet. They're all the same length. You find that you've gone and stood against one, to see.

{if with.crane}
"I've signed for enough of those," says Crane. She turns up her collar. "I always thought that there must be somebody who made them, and was glad."
{end}
{if with.bram}
"That's never forty," says Bram, counting along them under his breath. "What's he want with *forty?*"
{end}
{if with.agnes}
"I know this shop," says Mrs Penhallow, very quietly. "He did Edwin. He was so kind. I remember that he asked me if I had anybody to sit with me."
{end}
{if with.nettle}
Nettle raps on a lid. "Elm. Dovetailed. That's *love,* that is. You don't dovetail for a stranger."
{end}
{if with.tamsin}
"This is where I did it," says Miss Vale. "Up there. There's a north light." She looks at the window over the shop. Then she looks at you, quickly, to see if you know it. You don't.
{end}

---

One of the lids isn't leaning quite like the others.

~ ordinary level=10 place=shop

@art shop
{if lost}
You wake in the dark, lying on your back, in clean shavings. It's the best you've felt all night. It takes you a good while to make yourself push the lid.
{else}
You stand the lid up again, with the rest of them. It seems a pity to leave it lying about.
{end}
-> shop_yard

== shop_yard
@art shop
The shop door's on the latch. There's a lamp lit on the counter, and there's a broom leaning on the wall, and shavings swept into a heap. He might have gone out for five minutes.

* Look at the door frame -> shop_marks
* Go down to the cellar -> shop_cellar
* Read the notice by the bell -> shop_notice
+ Leave the lamplight -> shop_hunt
+ Go back to the coach for a while -> shop_coach
+ Go through to the back -> shop_back

== shop_coach
~ coach Get down again
-> shop_yard

== shop_hunt
You walk out past the end of the yard wall. There's a lot of digging been done out here. All of the holes are empty. They've all been dug from the inside.

~ hunt level=10 place=shop

-> shop_yard

== shop_marks
It's the frame of the door between the shop and the parlour. There are lines cut across it, with a chisel, up one side, and dates.

They start off at about your knee. There's one for every year. Somebody had to stand on tiptoe for the one at eleven: you can see where it's been scratched out, and put in again, lower, by someone who wasn't going to be cheated.

---

They stop at a line about level with your eyes. There's no date on that one. He's measured it very carefully, with a proper rule, and he's put the figure in, in pencil. *5 ft 9½.*

There's a stool just here. You sit on it for a minute. There's a hollow worn in the seat, and it fits.

~ clue marks
-> shop_yard

== shop_notice
It's a printed card, with a black edge.

*UNCLAIMED. Any deceased person not spoken for will be collected. Relatives, friends or others wishing to claim should do so IN PERSON and ALOUD. The Bearers call nightly.*

~ clue claim
Under it, in handwriting you've come to know, somebody has added, *Not tonight, thank you.* He's put it every night. He's worn a hole in the card.

-> shop_yard

== shop_cellar
@art cellar
It isn't coffins down there. It's luggage.

It's stacked up to the roof, on racks, with a path down the middle. It goes back further than your lamp does. Every piece has a label tied to it, in lovely handwriting, and none of it has ever been unpacked.

---

You read along. There's a surgeon's bag. Next to that there's a surgeon's bag. There are eleven of them on that shelf, and there's a shelf over it.

There are kitbags. There are spades. There are hatboxes, all black. There's a rack of cameras.

{if living}
You look for the last ones on the end of each row. The hooks are empty. They've got the labels on already.
{end}

There's a movement at the far end, down among the kitbags. Something has been living on them.

~ ordinary level=11 place=shop

@art cellar
{if lost}
You wake up on the cellar steps, in a clean waistcoat. It's green. It isn't yours. You have been *labelled.*
{else}
It was wearing a waistcoat, a good one, hardly touched. It's green. You find you've got it on. You find that you've checked it for a label.
{end}
~ item waistcoat
~ set cellar_seen
-> shop_yard

== shop_back
@art parlour
~ recap You're in the back of Mr Gilpin's shop. The bell has just rung.

It's a workshop. There's a long bench, and saws hung up by size. There's a pot of green paint with the brush still in it. You touch the brush. It's wet.

In the middle there's a coffin on trestles, with its lid off. The lining's been pinned, and unpinned, and done again in another colour. He couldn't make up his mind.

---

There's a big book open on the bench. It's his orders. He's ruled it all in red.

*For the journey,* it says. *One surgeon, to certify. One soldier, to carry. One widow, to weep. One sexton, to dig. One for the likeness.*

*One deceased. One chief mourner.*

*Seven.*

~ clue party
* Read it again -> back_again
* Shut the book -> back_bell

== back_again
You read it again.

It's a funeral. That's all it is, it's a very good one. He's thought of everything. They've been on the way to it since they got in, and it's been sitting there with them, knee to knee, asking them where they're going.

-> back_bell

== back_bell
@art parlour
"I did so want it done properly," says Mr Gilpin.

He's in the doorway, with his hat in his hands.

{if living}
The others have come in after him, out of the cold. They've all read the book. Nobody's going to say so. They're each looking for their own line in it.
{end}

---

Behind him, in the shop, the bell rings.

It's six men. They're in black, with weepers on their hats. They've got a coffin up on their shoulders, and it's empty. You can tell from the way that they're walking. They have to stoop for the door. They stoop all together. They've been carrying it for so long that there's only one shoulder now, going all the way round.

"Unclaimed," says the front one. "We've had word of one deceased."

-> bearers_who

== bearers_who
@art c_bearers
They wait. They're good at it.

* {living} Step in front of the others -> bearers_say
* Look for another way out -> bearers_door
* Look at Mr Gilpin -> bearers_say

== bearers_door
There's a back door. You try it. It opens on to the front of the shop.

-> bearers_say

== bearers_say
@art gilpin

{if deal & living}
Mr Gilpin looks at you. You had a bargain. He gives you a tiny nod.

~ blame
${each((id) => `{if blamed_${id}}\n${BLAME[id]}\n{end}`)}

! No.
{end}
{if !deal & living}
"I'm sorry," says Mr Gilpin. He really is. "I said I would if I was asked." And he points at you.
{end}
{if living=0}
Mr Gilpin doesn't say a word. He looks at you, and he looks at the floor, and he puts out one finger. He seems to be ashamed of how much it's shaking.
{end}

-> bearers_choose

== bearers_choose
@art c_bearers
"Which?" say the Bearers.

* It's me -> own_up
* It's him. He's the one who was under the sheet -> own_him
${each((id) => `+ {deal & blamed_${id} & alive.${id}} Let them take ${{ crane: 'Crane', bram: 'Bram', agnes: 'Penhallow', nettle: 'Nettle', tamsin: 'Miss Vale' }[id]} -> give_two_${id}`)}
+ Nobody. Get out -> bearers_fight

== own_him
They put down one end of the box. They measure Mr Gilpin, all six of them, with their hands. He stands quite still for it. You think that he's done it before.

"Five foot six," say the Bearers. "And warm. That's not the one we were told." They let go of him. "He's *tried* it," says the one at the back.

"I did think that it was worth asking," says Mr Gilpin faintly.

-> bearers_choose

== own_up
@art c_bearers
~ set owned_up
"It's me," you say.

{if living}
It isn't hard to say. You'd thought it would be. It's afterwards that's hard, when it's been said, and it's still in the room.

~ trust crane 1
~ trust bram 1
~ trust agnes 1
~ trust nettle 1
~ trust tamsin 1
{end}

They put down one end of the box. They measure you. They don't take long.

"Five foot nine and a half," say the Bearers. They sound relieved. They must have been carrying it for years. "Is there anybody here to claim the deceased?"

---

You can hear the shavings move on the floor.

${each((id) => `{if ${knows(id)}}\n~ set claimed\n~ set claimed_${id}\n${CLAIM[id]}\n{end}`)}
{if claimed}
-> own_wait
{else}
-> own_nobody
{end}

== own_wait
+ Don't move -> own_claimed

== own_nobody
{if living}
They look at you, and they look at the box. You can see that they'd like to. They're only trying to work out what it is they would be claiming.
{end}
Mr Gilpin opens his mouth. He's got one hand out. He's going to say it. You can see the word, all ready.

He shuts his mouth again.

"Then it's ours," say the Bearers.

* Get in the box -> own_box
* Fight -> bearers_fight

== own_box
~ set got_in
You get in. It fits. You've never been in anything that fitted you so well. They've even left a space at the back, for your collar.

They lower the lid. It's quiet in here, and it smells of cedar. You could do this. There's a moment where you really could.

Then you find that you've got both of your boots up against the wood.

-> bearers_fight

== own_claimed
@art parlour
The Bearers look at each other. It has to go all the way round.

"Aloud?" says the front one.

"I *said* it, didn't I?"

"And in person," say the Bearers. They seem at a loss. They pick up the end of their box. They stand there with it, in their beautiful hats. "Only nobody ever does," says the one at the back.

! That counts.

---

~ set bearers_talked
~ xp 55
They go out backwards. They stoop for the door. The bell rings after them. You hear them go away up the road, all in step, still looking.

One of them's left you his coat, over the end of the bench. You aren't certain if it's a mistake.

~ item bearer
It's a while before anybody lets go of you.

Mr Gilpin is watching. He looks like somebody at a shop window, with his hat in his hands, in the rain.

-> shop_after

${each((id) => `== give_two_${id}
@art c_bearers
~ set gave_two
~ set gave_two_${id}
${GIVE[id]}

~ kill ${id} bearers
~ set mourned_${id}
---

They go out backwards. They stoop for the door. The bell rings after them. It isn't empty now. You can tell from the way they're walking.

"There," says Mr Gilpin. He doesn't sound as though he's enjoyed it. He puts his hand out to pat your arm, and thinks better of it. "Yours and mine," he says. "All kept."

! Yes.

~ trust crane -2
~ trust bram -2
~ trust agnes -2
~ trust nettle -2
~ trust tamsin -2
-> shop_after
`)}

== bearers_fight
@art c_bearers
{if got_in}
The lid goes across the workshop, and takes the lamp with it. "Oh, dear," say the Bearers. "It's one of *those.*"
{else}
"It's always worse if there's a scene," say the Bearers. They don't put the box down. They swing it.
{end}

~ major bearers place=shop

@art parlour
{if lost}
{if living}
~ set bearers_took
You wake up on the bench, on your back, with your hands folded. Somebody has combed your hair.

~ takeleast bearers
The shop bell's still going. You get up. You get as far as the door. They're a long way up the road by now, all in step. They're carrying it as if it was heavy, and someone inside is knocking.

They came for one. They've got one. They'd stopped being particular.
{else}
~ set dug_out
You wake up in the dark, on your back, in clean shavings. There's a weight of earth on top of you. You lie there. It's nobody's business but yours, how long.

Then there's a spade. It's being used very badly. When the lid comes up, it's Mr Gilpin, in his shirtsleeves, with mud up to his elbows. He's been crying. He looks at your face, and you see him remember that it isn't any good.

"I couldn't leave it," he says. "I've never been able to leave it."
{end}
{else}
They come apart one man at a time, like a string of sausages, and each of them, when he's by himself, looks at his own two hands. They don't seem to know what those are for.

The box comes down last of all. It breaks open on the floor. It's full of nail-marks on the inside, and you think, *so somebody else changed their mind.*
${each((id) => `{if blamed_${id} & alive.${id}}\n~ trust ${id} 1\n{end}`)}
{end}
-> shop_after

== shop_after
@art shop
"That's enough, now," the coachman says from outside. "We're behind."

{if gave_two & living}
Nobody waits for you. They get in, and shut the door. You have to knock.
{end}

+ Get in -> end_mourn
`;
