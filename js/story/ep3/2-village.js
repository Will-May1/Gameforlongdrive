// SPOILERS
import { ALL, COPIED, NAMES } from './talk.js';
const others = (id) => ALL.filter((x) => x !== id);
export default `
== carrow_arrive
@art carrow
~ newstop
~ recap You've reached Low Carrow. The whole village has turned out.

*LOW CARROW,* says the milestone. Under that, where there ought to be a number, somebody has carved, *Here.*

It's one street, going up to a church. There are slate roofs. There's smoke coming out of the chimneys, and every curtain's drawn, and everybody is outside.

---

They're standing along both sides of the road, all the way up. They're in black. They've got their hats off and their heads down. Not one of them looks up as you go by.

It takes you a minute to see what's odd about it. Then you do. It's just what people do for a hearse. In all this time, they're the first ones who've known what it was.

{if alive.agnes}
Mrs Penhallow sits up very straight at the window. "That's Mr Tully," she says. "Those are the Misses Orde. That's the boy who does the coal." Her voice isn't quite level. "They *came,*" says Mrs Penhallow. "They all came. I'd wondered if anyone would."
{end}

~ coach Get down

@art carrow
{if with.agnes}
All the hats go down another inch. She bows to the left, and she bows to the right. "Stand up straight," she tells you, without moving her lips.
{end}
{if with.crane}
"They're not breathing," Crane says quietly. Then she says, "No. They are. They start when you look at them."
{end}
{if with.bram}
"My mum would love this," says Bram. "She goes to strangers'. She takes a *cushion.*"
{end}
{if with.nettle}
"Good turn-out," says Nettle. "You'd only get that for a very nice man, or the other sort."
{end}
{if with.tamsin}
"Nobody move," says Miss Vale, under her breath, from habit. Then she looks along the street. "Oh," she says. "Nobody *is.*"
{end}

You walk up between them. There's a baker, with a big red face, and flour in the creases of his knuckles. You nod to him. He nods to you. You've gone past before you think to look back.

---

~ clue fronts
He stops. He's got a face, and an apron, and there's nothing behind it. It's hollow, like the inside of a mask. It goes in where his nose goes out.

They're all like it. There's a whole street of fronts, propped up on the pavement. They've got the parts that somebody saw. It's only that nobody ever looked at the baker from behind.

One of them's more finished than the rest. It turns round.

~ ordinary level=13 place=carrow

@art carrow
{if lost}
You wake up on somebody's front step. They've put a cushion under your head. There's a front standing over you, with its hat off, being sorry.
{else}
Nobody has looked up. A woman near you moves her skirt, about an inch, so as not to get any on it.
{end}
-> carrow_yard

== carrow_yard
@art carrow
The bell goes on. They're all waiting for something, and they don't mind how long it takes. The Penhallows' is the tall house, with the crape on the knocker.

* Speak to somebody -> carrow_people
* Go into the shop -> carrow_shop
${COPIED.map((id) => `* {copy_${id} & alive.${id}} They're waving at ${NAMES[id]} -> carrow_copy_${id}`).join('\n')}
+ Leave the lamplight -> carrow_hunt
+ Go back to the coach for a while -> carrow_coach
+ Go up to the house -> house_arrive

== carrow_coach
~ coach Get down again
-> carrow_yard

== carrow_hunt
You go round behind the houses. There isn't very much there. There are some washing lines, and a dog that somebody was once fond of, and after that it hasn't been filled in.

~ hunt level=13 place=carrow

-> carrow_yard

== carrow_people
You say good evening to a man in a hat. He's only a smudge. There's the hat, and there's a sort of brown feeling underneath it. He owed people money, you find out later. They never looked straight at him if they could help it.

The woman next to him is all there. She has every hair. You can see each one going in.

---

"I'm Mrs Dace," she says. "I did the babies."

Everyone must have looked at her, all the time, from every side. It's all been put in. She's laughing, and she's tired, and she's bending down to a child, and she's asking after your mother. She has nine or ten faces, and she's wearing them all at once. They go round like a lamp.

"They did so *like* me," says Mrs Dace, with some of them.

-> carrow_yard

== carrow_shop
It's the chemist's. There are the big coloured bottles in the window, and a brass till. The drawer's open. All of the coins in it have the same face on them, a queen with a bun, and they've all got the same year.

You put down one of yours. The front behind the counter picks it up, and tilts it. "What's this, now?" says the chemist. "A button?"

---

There's a big ledger by the till, on a chain. *POISONS,* it says. *Purchasers to sign.* It's been read so many times that it falls open by itself.

*Rats,* it says. *One packet. A. Penhallow.* She's signed it very neatly. There are greasy thumb-marks all around the name. They come right up to the edge of it, on all four sides, dozens and dozens of them, all sizes.

~ set poisons
-> carrow_yard

${COPIED.map((id) => `== carrow_copy_${id}
@art carrow
~ set copy_known
There's a stir in the crowd. Somebody's seen ${NAMES[id]}. "There's one of ours!" they say, and the hats all come up. They want to shake hands.

They all put out the left one.

${NAMES[id]} has put out the left one too. You watch ${NAMES[id]} look at it. It goes along the row, from one hand to the next, all of them left, and all of them exactly as warm as each other.

---

"I didn't use to be, did I?" says ${NAMES[id]}. "Left-handed."

"No," you say.

"I'm one of those. I'm not back. I'm just another go."

They're all nodding and smiling. They're so pleased. Nobody here is being careful.

* You're the one I pulled out -> carrow_come_${id}
${id === 'agnes' ? '* You can stop here, if you want to -> carrow_stop_agnes' : `* You can stop here, if you want to -> carrow_stay_${id}`}

== carrow_come_${id}
~ set copy_true
~ trust ${id} 2
"That's true," says ${NAMES[id]}, slowly. "That's a thing that happened to *me,* isn't it? It didn't happen to the other one."

You both think about it. It isn't much. There's a broken window in it, and some glass, and you, hauling.

"I could start from there," says ${NAMES[id]}.
-> carrow_yard

${id === 'agnes' ? `== carrow_stop_agnes
~ set copy_true
~ trust agnes 1
"I can't stop *here,*" says Mrs Penhallow. She has both her gloves on the wrong hands, and she draws herself up. "I've a husband to bury. I may not be the one who killed him, but I do seem to be the one who came."
-> carrow_yard` : `== carrow_stay_${id}
~ kill ${id} stayed
~ set copy_gone
~ set mourned_${id}
"Could I?" says ${NAMES[id]}.

They've made a gap in the row already. It's the right width. ${NAMES[id]} goes and stands in it, and somebody passes down a hat. You see the shoulders drop. You hadn't noticed how high they'd been.

"It's nice not to have to *think,*" says ${NAMES[id]}.

---

You go a little way up the street before you look back. There's a row of fronts, with their heads down. You can't tell which one it is.

{if ${others(id).map((x) => `alive.${x}`).join(' | ')}}
Nobody says anything about it at the coach. Somebody breathes out.
{end}
-> carrow_yard`}
`).join('\n')}

== house_arrive
@art house
~ recap You're in the Penhallows' house. There's a tea laid for after the funeral.

The door's on the latch. There's a hat on the peg in the hall, a man's, and it's still swinging.

There's somebody in the hall as well. They've brought something round. They don't seem to have been told that they can go.

~ ordinary level=13 place=carrow

@art house
{if lost}
You wake up on the mat, with your boots off. Somebody has put them neatly by the door.
{else}
You step over what's left, and wipe your feet.
{end}

+ Go in -> house_in

== house_in
@art house

In the front room there's a tea laid out for after the funeral. There's a ham, and an urn, and a cake on a stand. There are forty chairs, all different, that have been carried in from all the other houses. Nobody has sat on any of them.

---

You look closely at the ham. It's been carved. There are slices laid out in a fan, enough for eleven years, right down to the bone. The ham's still whole.

{if with.agnes}
Mrs Penhallow runs her finger along the top of the piano, and looks at it. "It's been *dusted,*" she says. She seems to think that that's the worst thing yet.
{end}
-> house_yard

== house_yard
@art house
The stairs go up into the dark. There's a passage through to the kitchen.

* Go upstairs -> house_drawer
* Look in the kitchen -> house_kitchen
* {house_kitchen_seen} Look out at the garden -> house_garden
+ Go back to the coach for a while -> house_coach
+ [clue.latch] Sit down at the table -> house_tea
+ {!clue.latch} Sit down at the table -> house_noise

== house_noise
You pull out a chair. Over your head, something heavy turns over in its sleep. All the cups on the table ring against their saucers.

You push the chair back in. You think that you'd better see to that first.
-> house_drawer

== house_coach
~ coach Go back to the house
-> house_yard

== house_kitchen
~ set house_kitchen_seen
There's one soup bowl on the draining board. It's a blue one, or it was. It's been washed so often that the pattern has come off. You can just make out where there used to be a bridge, and some people on it.

There's a spoon next to it. That's clean, too. It has tooth-marks in it. Somebody bit down, and thought about it, and went on.

-> house_yard

== house_garden
It's a long, narrow garden. There's a path, and a gate at the bottom of it. The gate's swinging. It bangs against the post, and swings out, and bangs. It doesn't catch. On the other side of it something flat is shining, and that's a pond.

By the back door there's a row of boots. There's a man's pair, and a woman's. Then there's a pair that would both stand on your hand.

~ set garden_seen
-> house_yard

== house_drawer
@art house
There's something on the landing. It must have come up to lie down with the coats. It's found one that it likes.

~ ordinary level=14 place=carrow

@art house
{if lost}
You wake in the big bed, on the right-hand side. The covers have been pulled up. The left-hand side is cold, in a way that has a person's shape.
{else}
You go in past it. It's a plain room, with a big bed. The bed's been slept in on one side only.
{end}

There's a chest with a drawer on the left. It isn't locked.

* Open it -> drawer_open
* Leave it shut -> drawer_shut

== drawer_shut
You go as far as the door. Then you go back.

{if drawer}
*I expect that you'll look in it,* she'd said. *You're that sort.*
{else}
You're that sort. You're beginning to think that you always would be.
{end}

-> drawer_open

== drawer_open
~ clue packet
~ clue latch
There's a paper packet, from the chemist's. It's got a drawing of a rat on it. It's empty, and it's been folded up small.
{if poisons}
It's the one in the chemist's book.
{end}

There's an iron latch, off a garden gate. It's snapped through the middle. The break's old. It's gone brown.
{if garden_seen}
You think of a gate that swings, and bangs, and doesn't catch.
{end}

There's one child's shoe.

---

They've been set out side by side, on a clean handkerchief. They haven't been put away. They've been *arranged,* like something you'd leave out for a person to find.

There's a sheet of stamps in there as well, pushed to the back. That'll be what he came up for.

{if with.agnes}
Mrs Penhallow hasn't come in. She's in the doorway, with her hand on the frame.

"He told me that I'd left the gate," she says. "I was thirty-four. I went on having left it for twenty years." She looks at the latch, not the packet. "He was so *kind* about it," says Mrs Penhallow.
{if drawer}

"Well?" she says, after a bit. "You asked me whether I'd do it again."

You say that you don't know what you'd have done.

"No," says Mrs Penhallow. "Nor do I. And I *did* it."
{end}
{end}

+ Put the latch in your pocket -> house_yard

== house_tea
@art house
You sit down.

They've come in behind you. You didn't hear them, because they haven't got any backs to their shoes. All forty chairs are full. They've all got a plate. They look at the food, and at you, and at each other, and every one of them is simply dying to ask.

---

"You'll have something," says one of the Misses Orde.

There's a plate in front of you. It's ham.

"We're so sorry," she says. "It was so *sudden.*" They all lean in. It makes a noise like a wardrobe. "How did he go? Only one hears things."

-> tea_ask

== tea_ask
@art c_tea
"How did he *go?*" they say.

* It was very peaceful -> tea_peace
+ [clue.packet] It was in the soup -> tea_talk
+ I'm not hungry -> tea_fight

== tea_peace
"Ah," they say, and they all sit back. They look at their plates. They've been told that every day for eleven years.

! No.

"More ham?" says Miss Orde, not very hopefully.
-> tea_ask

== tea_talk
Forty forks go down.

It's so quiet that you can hear the urn think.

"I *knew* it," says Miss Orde.

"You never."

"I *said.* I said to Dilys. *Rats,* I said. In *that* house?"

---

They've all turned to one another. They're all talking. They've had eleven years with nothing new to say, and now they've got it, they can't hold it, it's coming out of the sides. "*And* she's got his *hat* still up." "*And* the little girl." "It was never her that left that gate." "Well, we all knew *that.*"

Somebody asks for their coat. Somebody says that they must just run and tell her at number nine.

! That counts.

---

~ set tea_talked
~ xp 62
~ item carver
@art house
They go off down the path in twos and threes, holding on to each other. You hear doors, all along the street. You realise you've never heard one here before. They're going in.

There's nobody left at the table. You take the good knife. There isn't going to be any more ham.

{if alive.agnes}
~ trust agnes 1
Mrs Penhallow has been standing in the hall. "Did they take it badly?" she says.

You tell her that you think it's the best day they've ever had.

"Yes," says Mrs Penhallow. "Yes, it would be." She touches the corner of one eye, with one finger. "They always *were* good company."
{end}
-> house_after

== tea_fight
@art c_tea
"But you must," they say. "You've got to keep your strength up." They haven't got up from their chairs. The chairs have got up. The table comes with them, and all of the arms come up from under the cloth, holding dishes.

~ major tea place=carrow

@art house
{if lost}
~ set full
You wake up under the table, among the fronts of all their shoes. There's a napkin tucked into your collar.

You're full. You've never been full before. You put your hand on your stomach, and it's hard and round, and you don't know what's in there. It shifts, to get comfortable.
{else}
The table comes down. The urn goes on for a bit, by itself, looking for a cup. Then there are only a lot of chairs that don't match, lying on their backs, with crumbs on them.
{end}
-> house_after

== house_after
+ Go back out to the street -> street_after

== street_after
@art carrow
{if tea_talked}
There are lights on in some of the houses. There's nobody at all on the left-hand side of the road. On the right they're all still standing with their hats off, and one or two of them have started looking at the gap.
{else}
They haven't moved. There's a gap in the line, about as wide as a table.
{end}

Something comes through it. It's been waiting its turn.

~ ordinary level=14 place=carrow

@art carrow
{if lost}
You wake up in the gutter, laid out straight, with a penny on each eye. You keep the pennies.
{else}
The line closes up again behind it. Somebody says, "Well done, dear," without raising their head.
{end}

+ Go up to the church -> church_arrive
`;
