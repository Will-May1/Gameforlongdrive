// SPOILERS
export default `
== salt_arrive
@art saltmere
~ newstop
~ set salt_seen
~ recap You've come to Saltmere. It's all just as Bram said.

There are lights.

There's a harbour, with boats in it. There's a sea wall, and a row of white houses, and gulls. There's a public house on the corner with its door open. It's all so exactly what you'd expected that you stop dead at the top of the street. You feel as though you'd grown up here.

{if alive.bram}
Bram makes a noise. It isn't a word.
{end}

---

There's a girl on the corner with a bucket. "Eels!" she shouts. "Lovely eels!" You've heard all about her.

There's a girl on the next corner, with a bucket. "Eels!" she shouts.

There's one on every corner. They've all got the same bucket, and the same wet step, and the same laugh. It goes off down the street, from one to another, like dogs.

~ coach Go down into the town

@art saltmere
~ clue told
{if with.bram}
"I might have laid that on a bit," says Bram.
{end}
{if with.crane}
"Look at the houses," says Crane. "There's only the one door between them. It's just that somebody's said it a great many times."
{end}
{if with.agnes}
"That poor man," says Mrs Penhallow. "He only ever told us the *nice* parts."
{end}
{if with.nettle}
"There's no backs," says Nettle. "Not like Carrow. There's just nothing round there. He never said there was."
{end}
{if with.tamsin}
"It's all in focus," says Miss Vale uneasily. "It's *all* in focus. Nothing's ever all in focus."
{end}
{if alone}
There's nothing behind the houses. You've looked. He never said that there was.
{end}

You go down. The cobbles are lovely. You could count every one. In the places in between them, where he never thought to mention it, there's something moving.

~ ordinary level=18 place=saltmere

@art saltmere
{if lost}
You wake up on a wet step. Somebody's given you an eel to hold. They've closed your fingers round it for you.
{else}
You push it back down between the stones. "Lovely *eels,*" says the girl on the corner, stepping over it.
{end}
-> salt_yard

== salt_yard
@art saltmere
You know where you're going. It's the fourth house along, with the blue door. He's told you about that door.

* Talk to an eel girl -> salt_girl
* Go into the public house -> salt_pub
* Go down the street with no lamps -> salt_wall
+ Leave the lamplight -> salt_hunt
+ Go back to the coach for a while -> salt_coach
+ Knock on the blue door -> mam_arrive

== salt_coach
~ coach Go back down
-> salt_yard

== salt_hunt
You go along the sea wall, past the last of the lamps. He must have come along here a good deal. He's told people about it, but not the sort of people who'd have believed him.

~ hunt level=18 place=saltmere

-> salt_yard

== salt_girl
"So I said to the *bishop,*" says the eel girl.

You tell her that you know. She doesn't mind. She goes on to the end, and she laughs, and she wipes her nose on her wrist. She really is very pretty. She's got a freckle just there.

"What's your name?" you say.

She stops.

---

You see her look for it. She looks in the bucket. She looks at the girl on the next corner, who's looking at her.

"He never *asked,*" says the eel girl.

It goes all the way down the street, from one to another. *He never asked. He never asked.* They don't sound sad. They sound as if they'd just been told the end of the joke.

* {alive.bram} Go and ask Bram -> girl_bram
* Give her one -> girl_name
* Say you're sorry -> salt_yard

== girl_bram
"Peg," says Bram straight away. "It was *Peg.* I do know. I was always going to say." He's gone scarlet. "I went to ask her, once. I had a clean shirt on. I got as far as the bucket, and I bought an eel."

~ trust bram 1
You go back, and tell her. She says it over a few times. She puts down the bucket. All down the street you hear buckets being put down.

"*That's* better," says Peg.
-> salt_yard

== girl_name
"Margaret," you say. It's the only one that you can think of. It's on all the boats.

She tries it on. "I like *that,*" says the eel girl. She picks up the bucket, and puts it down again somewhere else, as if she lived here. "Margaret," she calls out to the next corner. "What's *yours?*"
-> salt_yard

== salt_wall
@art black
It's a side street. There's a sign on the wall that says *Something Lane.* You go down it.

After about ten yards there aren't any doors. After about twenty there's no wall. You put your foot out in front of you and there isn't any street, either, only a kind of warmth.

He never mentioned what was down here.

---

You think about that. He told everyone about the harbour, and the girl, and the eels, and he told it to stop himself from telling something else. You feel about with your hand. There's a door, after all. It's a big one, and it's got a bar on it. There's straw poking out underneath.

You leave it alone. Something else hasn't.

~ ordinary level=18 place=saltmere

@art saltmere
{if lost}
You wake at the top of the lane with your boots on fire. It's only a small fire. You tread it out.
{else}
You come back up into the light. There's straw on your sleeve. You pick it off.
{end}
-> salt_yard

== salt_pub
@art taproom
{if bram_went}
-> pub_went
{end}
{if company_follows}
-> pub_follows
{end}
{if bram_opened}
-> pub_opened
{end}
-> pub_empty

== pub_opened
It's full. There are thirty men in there, sitting round with their collars undone. They've got a face each. They've got enough hands to go round. You can see them being careful with them.

"He told us it was *here,*" says one. "Didn't he? We thought that we'd come and see. We had nothing on."

"It's just how he said," says another. "It's *just* how he said it was."

---

The captain has a glass of something in front of him, with a skin on it. He gets up when he sees you.

{if alive.bram}
"Is Tolliver with you?" You tell him. "No, don't send him in. He'd only want to say it all again." He gives you a box. It's a big brass army matchbox, and there's just one left in it. "Tell him that we found the lamp," says the captain. "It was one of ours who'd kicked it over. Tell him it would have made no odds, about the door."

! That is a lie.

"I know it is," says the captain, looking at your arm. "But tell him."
{else}
"Is Tolliver with you?" You tell him. He sits down again. All along the benches they're taking off their caps, and some of them have to take off somebody else's. "He'd only just learned to do up his top button," says the captain.

He gives you a box. It's a big brass army matchbox, and there's just one left in it. "It was only ever a *lamp,*" he says. "We might any of us have knocked it over."
{end}

~ item matchbox
-> salt_yard

== pub_follows
You hear it before you get to the door. *Left. Left. Left.*

They're all in there. They've had to come in sideways. There are thirty voices, and three or four mouths, and they're having a drink, and it's running out of them on to the floor. "Here's the one who wouldn't let us have him," they say, and they turn round on the bench. It takes quite some time for all of them to have turned.

"We've walked," they say. "We've walked *all* the way. We've had our boots off, and there's no feet left in them. We'd only like to know where he *lives.*"

It's four doors down. You say that you couldn't tell them.

~ ordinary level=18 place=saltmere

@art taproom
{if lost}
You wake under a table. They've gone. Somebody's left you the money for the drinks, in a row on your chest, with a button on the end to make it up.
{else}
There are a lot of coats on the floor, and a smell of singeing. One hand's still going. It's got a finger held up, for another round.

{if alive.bram}
Bram has followed you in. He takes his cap off. He puts his own money down on the bar, all of it, coin after coin. "That's for the lads," he says. There's nobody there to say it to.
~ trust bram 1
{end}
{end}

There's a big brass army matchbox on the bar. It's got one left in it.
~ item matchbox
-> salt_yard

== pub_went
It's full. There are thirty men in there, sitting round with their collars undone. No. You count again. There are thirty-one.

He's at the end of the bench, squashed up against the wall. He's got a hand of cards, and somebody else's arm round his neck. He looks up, and he sees you, and his whole face goes.

"*There* you are," says Bram Tolliver. "I've been telling them about you."

---

{if alive.bram & copy_bram}
He's been looking out of the window. "There's one of me out there," he says. "He's got my cap on. He looks all right, doesn't he? I shouldn't tell him."

{end}
He can't get up. They're all joined on, along the shoulder. He doesn't seem to mind it. He tells you that it's warm.

"Have you been to see my mum?" he says. You say that you're just going. He nods, for some time. He looks in his glass.

"Tell her that I didn't get home," says Bram. "Only, say it nicely." He goes through his pockets, and theirs. He gives you a box. It's a big brass army matchbox, with just one left in it. "You'd better have that," he says. "They won't let us, in here."

~ item matchbox
~ set bram_asked
-> salt_yard

== pub_empty
There's nobody in there. There are thirty glasses set out along the bar, all full. They've got a skin on them. Somebody has put a card up against the first. *PAID FOR,* it says. *Keep our place.*

There's a big brass army matchbox next to it. It's got one left in it.

~ item matchbox
{if alive.bram}
You tell Bram. He goes and looks in through the window, with his hands up round his eyes. He stands there until the glass has steamed over. "They always said that they'd come," he says.
~ trust bram 1
{end}
-> salt_yard

== mam_arrive
@art saltmere
~ recap You're at Bram's mother's house. She's got supper on.

It's a blue door. It isn't quite the blue you'd thought of. You put up your hand to knock, and it opens.

{if alive.bram}
-> mam_bram
{else}
-> mam_you
{end}

== mam_bram
@art kitchen
"Late for everything," says his mother. "Wipe your feet."

She's little. She's got her sleeves rolled up, and flour on her arms. She doesn't come up to Bram's top button. He's taken off his cap. He can't say a word.

"You'll have had nothing hot," says Mrs Tolliver. "Sit yourself down. Who's this? Are they one of yours? They want feeding *up.*"

She's got hold of both of you by the wrists. It's like being taken in charge by a small warm bear.

-> supper

== mam_you
@art kitchen
"Late for everything," says his mother. "Wipe your feet."

She's little. She's got her sleeves rolled up, and flour on her arms. She's looking past you. She looks up the street, and down the street.

"Is he behind you?" says Mrs Tolliver.

You've had all this time to think of something. You wipe your feet.

"He'll be along, then," she says. "He'd be late for his own funeral. Sit down, you must be *starved.* You're one of his."

She's got you by the wrist. It's like being taken in charge by a small warm bear.

-> supper

== supper
@art kitchen
There's a table, with a cloth on it. There's a clock. There's a fire. It's all been told so often that it shines.

There's stew. She fills your plate up to the edge. You eat it, and you can't taste it, and it's still the best thing that you've ever eaten. You leave a bit. She fills it up.

"You'll have had nothing hot," says Mrs Tolliver. "Late for everything. They want feeding up. Wipe your feet."

---

You look at her over the spoon. She's smiling, and she's just about to say something. You can see it coming. It gets as far as her teeth.

"Late for everything," she says.

+ Look at her properly -> supper_look

== supper_look
@art kitchen
~ clue supper
She hasn't got anything else. It's only what he's ever told anybody that she said. He's been away for a long time, and it wasn't ever very much. She's been going round and round on it, by herself, in the evenings, with the table laid.

{if alive.bram}
Bram has put down his fork. "What about Dad, Mam?" he says. "How's his chest? How's Auntie Jean?" She looks at him, so lovingly, and so lost. "You'll have had nothing hot," says Mrs Tolliver.
{end}

* Get up from the table -> mam_door

== mam_door
@art c_tolliver
"You're never going *out,*" says Mrs Tolliver.

It's a new one. It surprises her as much as it does you. She goes to the door, and puts her back against it. She reaches behind her, without looking, and she lets down the bar.

It's a big iron one, army pattern. There's a tag on it.

---

"You'll only be late," she says. "It's cold out. You'd be late, and I'd be stood here. I've been *stood* here." She's got bigger. She's spread out along the door, to the hinges on the one side and the lock on the other. Her arms go all the way round the room. "You're home now. There's no need for anyone to go anywhere. I've got you, and I shan't let go, so you can't be late."

-> mam_ask

== mam_ask
~ confront tolliver right=noharbour

@art c_tolliver
{if right}
{if alive.bram}
-> mam_told
{else}
-> mam_letter
{end}
{end}
{if wrong}
"Eat up," says Mrs Tolliver. She hasn't looked at it. She's put it in the stew.
{end}
{if quiet}
You can't think how to tell her. You stand there with your spoon.

"That's right," says Mrs Tolliver, and there's another bar on the door.
{end}
-> mam_fight

== mam_told
@art c_tolliver
Bram gets up. He moves his chair back in under the table, the way he must have been taught to.

"I'm not late, Mam," says Bram. "I'm not coming."

"You're *here,*" says Mrs Tolliver.

"I'm not, though. I got as far as the hill. I looked, and you'd gone. All of you had." His chin's going. "I've told everyone about you. I told it so well that I thought it was true. I never got home, Mam. You can stop waiting up."

+ Wait -> mam_told_two

== mam_told_two
@art c_tolliver
It's very quiet. The arms have stopped where they were, halfway round the wall.

She looks at him. You can see her go along the shelf. *Late for everything. Wipe your feet.* She gets to the end of it. She stands there, at the end, with her mouth open. Then she takes one more step.

"Well," says his mother slowly, "that isn't your *fault,* love."

He's never told anybody that she said that. She never has. He puts his face down in her apron. He's far too big, and she has to hold him up.

! That counts.

---

~ set bram_done
~ set saltmere_done
{if copy_bram}
~ set copy_true
{end}
~ trust bram 2
~ xp 82
~ item oilskin
@art kitchen
She lifts up the bar. She does his top button. She stands on the step to see him off, with her arms folded, looking pleased and cross.

"Off you go, then," says Mrs Tolliver. "I've got things to do."

She hasn't. She's never had any. You look back when you've got as far as the corner. She's taken her apron off. She's walking down to the harbour by herself, in no hurry, to see what's there.
-> mam_after

== mam_letter
@art c_tolliver
You take out the letter.

You read it to her. You go slowly, because it's in pencil. *I am on the hill, and I can see our house.* The arms have stopped where they were, halfway round the wall. *I did a bad thing to get home early, and now I am here and you are not.*

{if bram_asked}
"He said to say it nicely," you tell her.
{end}

"He isn't late," you say. "He's not coming. He got as far as the hill. He wanted to, very much."

+ Wait -> mam_letter_two

== mam_letter_two
@art c_tolliver
She looks at you. You can see her go along the shelf. *Late for everything. Wipe your feet.* She gets to the end of it. She stands there, at the end, with her mouth open. Then she takes one more step.

"The *hill,*" says his mother. "He got all that way? With his chest?"

He never told anybody about his chest. That's hers. That's all her own.

"Well," she says, and she has to sit down. "Well, he was nearly *early.*"

! That counts.

---

~ set bram_done
~ set saltmere_done
~ xp 82
~ item oilskin
@art kitchen
She has the letter on her knee. She's flattening it out, over and over, with the side of her hand. After a while she gets up, and lifts the bar. She puts a coat round you. It would have been much too big for you, and it's only a bit too big.

"You tell the next one," says Mrs Tolliver, "to wipe their feet."

You look back when you've got as far as the corner. She's taken down the lamp from the window. She's turning it out.
-> mam_after

== mam_fight
@art c_tolliver
"*Sit down,*" says Mrs Tolliver, "it's getting *cold.*"

She puts her arms round you, three or four times.

~ major tolliver place=saltmere

{if lost}
{if alive.bram}
-> mam_lost_bram
{else}
-> mam_lost
{end}
{else}
-> mam_won
{end}

== mam_won
@art kitchen
~ set saltmere_done
She gets smaller, and she keeps on getting smaller. At the end there's only an apron, and it's got its strings round your wrist.

You undo it. You hang it up on the nail by the fire. There's a dent in the wall behind it, where it's always hung.

{if alive.bram}
Bram has been standing in the corner with his face to the wall. He says, "Is it over?" in a voice that you haven't heard before. It must be about seven years old.

He washes up. He won't come until he's done it. He does the stew pan twice.
{else}
The table's laid for three. You put the third plate back on the dresser. You turn it so that the crack won't show.
{end}

You lift off the bar, and you go out. On the step you wipe your feet.
-> mam_after

== mam_lost_bram
@art kitchen
~ kill bram home
~ set bram_stays
~ set mourned_bram
You wake up in a bed with a patchwork quilt. You've been tucked in so tightly that you can't feel your arms.

There are voices downstairs. You go down. Bram is at the table, with his sleeves rolled up. He's got a plate in front of him, and he's got all her arms round him, like a scarf.

"It's all right," he says. "I said I'd stop, if she let you go."

"You'll have had nothing hot," says Mrs Tolliver, into his hair.

+ Tell him she isn't real -> mam_lost_bram_two

== mam_lost_bram_two
@art kitchen
"She's not real," you say.

"No," says Bram. "I know. I made her up." He leans his head back against her. He looks as if he'd put down something very heavy, that he'd carried all night, and told jokes about. "I thought, I'll tell her some new ones. I've got a few. I'll tell her about you."

He holds out his hand for you to shake. Then he thinks better of it, and he digs you in the ribs.

"Go on," says Bram. "You'll be late."

She bars the door behind you. You hear him laugh. After that you hear somebody else laugh, as if she were trying it out.
-> mam_after

== mam_lost
@art saltmere
You wake up on the step, on the wrong side of the door. You're wearing a scarf that you didn't have before. You've got a parcel in your lap, wrapped up in a cloth, and it's hot.

You can hear her in there, setting the table. "Late for everything," she's saying. "You'll have had nothing hot."

*FOR THE ROAD,* says a bit of paper on the parcel. *There's one for him as well.*
-> mam_after

== mam_after
+ Go back up the hill -> box_call
`;
