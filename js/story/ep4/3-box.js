// SPOILERS
import { hub } from './talk.js';
import { MOURN, EVERY } from '../ep3/talk.js';
export default `
== box_call
@art coach
~ newstop
~ recap You've left Saltmere. The coachman would like some company.
{if saltmere_done}
You're at the top of the hill when it happens. You all feel it. It gets *dark* behind you.

You look round. There's a real night over the harbour, with the lights going out under it, one by one by one. There are three stars. Something under the road takes a sharp breath, like a person who's been poked.
{else}
You look back from the top of the hill. All the lights are on. There are the boats, and the wall, and the girls on the corners. It'll always be just coming up to supper time.
{end}
${MOURN}
You're about to get in when the coachman speaks.

"There's room up here," he says. "If you'd like some air."

+ Climb up -> box_up

== box_up
@art hob
You've never been up on the box. It's a hard wooden seat, polished by someone else's trousers. You can see for a very long way, and you'd sooner that you couldn't.

He doesn't turn his head. You sit beside him, and you look at the side of him, and it's the back.

"I'm Hob," says the coachman. "Nobody's asked. I don't mind it. I only thought, you'd be wondering what to call me."

---

He's got a nice voice, once you're used to where it comes from.

"There'll be one on the off-side leader in a minute," says Hob. "They get up on the reins when they're frightened. Would you mind?"

~ ordinary level=19 place=road

@art hob
{if lost}
You wake up lying along the backs of the horses. They've all bunched up together underneath you, so you wouldn't fall off.
{else}
You kick it off into the ditch. The horses have bunched up together, and one of them's leaning on your leg.
{end}

"They like you," says Hob. "They'd have, anyway."

* Who are they? -> box_horses

== box_horses
@art hob
~ clue walked
"You'll have heard people say it," says Hob. "It's late, and they're tired, and it's a long way. Somebody always says it. *I'd sooner get out and walk.*"

You look down at them. You look at the blankets, and the buckles. There are such a lot of knees.

"Well," says Hob, "they did."

---

He lets the reins run through his sleeves. "I didn't like to leave them on the road. It's no weather for it. And I thought that if they'd got to walk, they'd sooner be *going* somewhere." He clicks his tongue. They lift their heads, all together. "They're very good. They never ask if we're nearly there."

* What about all the other coaches? -> box_coaches

== box_coaches
@art hill
You can see them from here. They go off into the dark ahead of you, one behind the other, right up over the ribs of the hills. They go off behind you too. There's one passing now. There's somebody up on the box of it. It's a tall hat, and a wide collar. There's somebody sitting next to him.

They lift their hand to you. You've already lifted yours.

---

~ clue coaches
"It doesn't throw anything away," says Hob. "That's its whole trouble. The old gentleman gets as far as he gets. Then he takes out his ticket, and he goes home, and he starts again. He thinks it's all been rubbed out." He nods at the lamps. "It never is. It's kept them all. That's you, that is, over there. That's the time you lost the doctor at the gate. That's the time you all stopped in and played cards."

"There's *thousands* of them," you say.

"It's been a long night," says Hob.

* Why do I remember only this one? -> box_scrap

== box_scrap
@art hob
"Ah," says Hob.

He's quiet for about half a mile. You go down, and up, and down.

"You take an empty house," he says. "You leave the door open. Something'll get in. It doesn't mean any harm by it. A bit of weather gets in. A leaf. It isn't *living* there, it just hasn't got any reason to leave."

"I'm a leaf," you say.

"You were a bit of *it,*" says Hob. "You were no more than would go in a thimble. You blew into that poor child's coat the first night, and you went round and round in there. You weren't anybody. You didn't mind."

---

"But there's a book. There's a man at a gate, and he looks in at the window, and he counts. *Seven,* he says, and he writes it down. And it's seven the next night. It's seven every night. He never looked very hard. But you can't say that to a thing thousands and thousands of times, and it not start to wonder." He tips his head towards your arm. "*Six,* it'd hear, and it'd think, that's them. *And one.*"

~ clue scrap
You look at the marks on your skin. You look at the hands. You think of a leaf, going round and round, in the dark, in somebody's coat. It hears itself being counted.

"So one night," says Hob, "you sat up."

* Was it like that for you? -> box_hob
* Say nothing -> box_hob

== box_hob
@art hob
~ set knows_hob
He doesn't answer straight away. The capes go up, and down.

"There was one before you," says Hob. "I'd have been a carter. The one that I was in. I sat up, the same as you. I'd got six of them, and I was that *fond* of them. I lost one at the toll. I lost two at the river. And there was only me, and a little lad, and I thought, I can't. I can't be doing with it. I'll not look round again. If I don't look round, then they're all still in there."

---

"So I got up here," he says. "It was only for a bit. I thought that I'd just drive. I'd see them all through, and I'd never have to know which ones." He holds up one sleeve, and there isn't a hand in it. "Nobody ever comes round the front, you know. If nobody looks at a thing, then it doesn't keep. It fell in. It didn't hurt."

You sit there. The road goes under you.

* I'd have looked -> hob_looked
* Do you miss it? -> hob_miss
* Are they still in there? -> hob_still

== hob_looked
~ set hob_kind
"I know that you would," says Hob. "Somebody does put their foot on the step, now and then, and lean right round. I could cry, if I'd the wherewithal."

He passes you the end of one of the reins. You hold it for him for a mile or two. It isn't leather. It's warm, and there's a pulse in it.
-> hob_end

== hob_miss
~ set hob_kind
"I miss sneezing," says Hob.

You laugh. After a moment he laughs too. It comes out of the back of his collar, and it's rusty. All of the horses turn their heads to see what's the matter.
-> hob_end

== hob_still
"I couldn't tell you," says Hob. "I've never looked."

You both listen. There's somebody talking, down there, under the roof. You can't hear what they're saying.

"It's *full,*" says Hob. "That's what I tell myself. It's nice and full."
-> hob_end

== hob_end
@art hob
"I shouldn't stop up here too long," he says, a bit later. "It's comfortable. That's what's wrong with it."

You get down.

+ Get back inside -> carriage_four

${hub('carriage_four', 'luggage_shift', `{if living}
Everyone moves up for you. Your seat's still warm. Somebody must have been sitting in it so that it would be.
{else}
Mr Gilpin moves his feet for you. You sit, and you listen to the knees going along, all in step.
{end}`, EVERY)}

== luggage_shift
@art coach
There's a bump, and then a slither. Something has come down off the roof, and it's going along the side of the coach, trying the windows.

"It's one of the ones from the town," Hob says. "They've nobody to be, now. Send it off nicely."

~ ordinary level=19 place=road

@art coach
{if lost}
You wake up on the floor. The window's open. All that it's taken is Mr Gilpin's other boot.
{else}
You send it off. You weren't all that nice about it.
{end}

+ Shut the window -> plate_two

== plate_two
@art tamsin
~ recap There's a second photograph.
{if alive.tamsin}
"I've got to show you something," says Miss Vale. She says it all in one breath. "I should have before. I told you that it was the plate. It wasn't the plate."

She has got it wrapped up in her other glove.

"I do two," she says. "Always. In case somebody coughs. I did yours in the yard, before they'd put the horses to. It was about ten in the morning. It was *lovely* out."

~ set tamsin_done
{else}
@art coach
Miss Vale's leather case has come open, with all the shaking. There's something that you'd missed, down at the side. It's a plate, wrapped up in one brown glove. She's written on the paper. *Second exposure. 10 a.m., in the yard, before setting off. SPOILED.* Then she's crossed out *spoiled.* She's put, *Ask.*
{end}

* Hold it up to the lamp -> plate_blur

== plate_blur
@art second
It's the same as the first. There's the seat, and the window, and that tree. There's the clean collar.

There isn't a face. There's a sort of smear where it ought to be, going from the front towards the side. It's what you get when you photograph a dog.

{if alive.tamsin}
"I thought that somebody had knocked the seat," says Miss Vale. "I'd counted eight. I'd got my hand on the cap. And you turned your *head.*"
{else}
You tip it back and forth. It goes from the front, towards the side. Somebody has turned their head.
{end}

---

~ clue second
You look at which way it goes. It's towards the window.

It was ten in the morning. You weren't anybody yet. You hadn't been counted, not even once. There was a bright square, and it was warm. You'd come in out of a place that's never had a morning in it, not since the beginning, and you turned round to look.

You try to remember it. You can't. It's just that your neck knows which way.

{if alive.tamsin}
~ trust tamsin 1
"It isn't spoiled," says Miss Vale. "Is it? I think that it might be the best one I've ever done."
{end}

+ Put it in your pocket -> pier_arrive
`;
