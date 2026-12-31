// SPOILERS
import { hub, MOURN, ECHO, EVERY } from './talk.js';
export default `
== church_arrive
@art church
~ newstop
~ recap They're carrying Edwin Penhallow up to the church. You're walking behind him.

The bell stops. All along the street the hats go back on.

They're bringing out the coffin. Four men have it on their shoulders. They haven't any backs, so you can see right through the bearers to the box, and it's being carried much too easily. There's nothing in it.

He's walking behind it. He's got his hat off, out of respect.

---

You find that you're walking next to him. Everyone seems to think that that's where you should be.

"It's a very good turn-out," says Edwin Penhallow, to the air about a foot to the left of you. "It always is. I do wish that they'd let me get to the end of it."

~ coach Go up to the church with them

@art church
{if with.agnes}
Mrs Penhallow walks on the other side of you, so that you're in the middle. Neither of them has looked at the other. You can feel it on both sides of your face.
{end}
{if with.crane}
"There are a lot of small stones," says Crane, looking over the churchyard. She's counting them. She can't help it.
{end}
{if with.bram}
Bram has taken his cap off, and put it back on, and taken it off. "I never know when," he says.
{end}
{if with.nettle}
"That's yew," says Nettle. "That's *old,* that is. That's got people all through it."
{end}
{if with.tamsin}
"I hate a church," says Miss Vale. "You can never get the light."
{end}

There's a man in the porch, giving out books. He has a key for you. He's having some trouble getting it out.

~ ordinary level=14 place=church

@art church
{if lost}
You wake up in the porch. Somebody has put your hands together for you.
{else}
He goes down with a noise like a cutlery drawer. The others step over him, and go in, and find their places.
{end}
-> church_yard

== church_yard
@art church
They won't start for a bit. They're all kneeling down, or getting up. There are hymn books along the pews. Round the back, somebody's laughing.

* Look at the hymn board -> church_board
* Look in a hymn book -> church_books
* Look in the vestry -> church_register
* See who's laughing -> church_child
+ Leave the lamplight -> church_hunt
+ Go back to the coach for a while -> church_coach
+ {clue.years} Sit down for the service -> church_service
+ {!clue.years} Sit down for the service -> church_wait

== church_wait
You sit down. They all look at you, and then past you, at the wall. They can't start. Nobody has put up the numbers.

You get up again.
-> church_board

== church_coach
~ coach Go back in
-> church_yard

== church_hunt
You go in among the stones, on the side away from the road. The grass has been cut. It's been cut from underneath.

~ hunt level=14 place=graves

-> church_yard

== church_board
@art church
There's a wooden board by the pulpit, with slots in it for the numbers of the hymns, and a box of spare numbers on a shelf.

{if living}
You couldn't say whose idea it is. Somebody says, "What year *is* it?" and laughs, and nobody else does. Then they've all got their hands in the box. They each put up the year that they got on.
{else}
Mr Gilpin has come in behind you. He gets the box down. He puts up five years, one under another, without having to stop and think. "I'm good at dates," he says. He knows which was whose.
{end}

---

{if living}
{if alive.crane}
*1881,* puts Crane, without looking at anybody else's.
{end}
{if alive.bram}
"*Fifty-five,*" says Bram. "It's eighteen fifty-five. What are you all looking at?"
{end}
{if alive.agnes}
*1871,* puts Mrs Penhallow. It's the same as the year on the coins here.
{end}
{if alive.nettle}
*1741,* puts Nettle. She has to hunt for another one.
{end}
{if alive.tamsin}
*1882,* puts Miss Vale, at the bottom.
{end}
{else}
*1881. 1855. 1871. 1741. 1882.*
{end}

They're good clear numbers. You can read them from the back of the church.

* How long did you wait for the coach? -> board_wait
* Take them down -> board_wait

== board_wait
~ clue years
{if living}
It goes very quiet. They'd each been stood at the end of some lane or other. It was getting dark. They'd thought that the coach was late.

{if alive.agnes}
"I waited eleven years," says Mrs Penhallow. "I had thought that the evenings were drawing in."
{else}
"It *was* late," somebody says. "I remember thinking that the light was going on for ever."
{end}
{else}
"They'd each been waiting at the end of a lane," says Mr Gilpin. "It was just getting dark. They'd have told you that the coach was late." He starts to take the numbers down. "A hundred years late, for one or two. I never liked to say."
{end}

---

{if living}
You see it go round. It's worse than the toll house. It's worse than the photograph. *One gets on at dusk.* It took the village, and it took the harbour, and the hospital, and none of them had got away. They were just the last to be got round to. They were what had been left at the side of the plate.

"So we're already..." says somebody.

"Yes," says somebody else. "I think so. I think that it was some time ago."
{else}
So nobody ever got away. You think about the four of them, asking each other where they were going. It had already been. They were what was left at the side of the plate.
{end}
-> church_yard

== church_books
@art church
You pick up a hymn book, and it opens at two hundred and fourteen. They must sing it a good deal. There are four verses. Below the fourth there's a ragged edge.

You try the next book, and the next. It's the same in all of them. Somebody has torn out the bottom of the page. You see that it isn't one person's tearing. Some are careful, and some of them have been done with teeth.

---

There's a little stove by the font. It's stuffed with paper. One piece has fallen out, and rolled away under the pews.

There's something else under the pews, and it's got its foot on it.

~ ordinary level=15 place=church

@art church
{if lost}
You wake up lying on the cold tiles, under a pew. There's a bit of paper stuck to your cheek.
{else}
You lift up the foot. You flatten the paper out on your knee.
{end}

It's the fifth verse. It's very short. You read it over twice, and you can't see what there is in it to be so frightened of.

~ clue hymn
-> church_yard

== church_register
@art church
The register of burials is lying open on the vestry table. The ink's still wet.

*Edwin Penhallow, of this parish.*

Under that is Mr Tully. Under him there's Orde, and Orde. There's the baker, and Mrs Dace, and the boy who does the coal. It's the whole village, one to a line, in the same neat hand, on the same day. It goes on overleaf.

---

~ clue register
The writing doesn't get any worse. That's what you keep looking at. He must have been standing at the graveside with the book on his arm, writing down what he saw. The last line of all just says *Self.*

There's one name you look for, and it's not there. She couldn't stand to be at the graveside. She went home. She'd have been at the last house in the street, with the lamp lit, when the evening came down over the rest of them, and stopped.

-> church_yard

== church_child
@art ellis
~ clue child
There's a big flat tomb behind the church. There are three choirboys sitting on it, and somebody of about fifteen, in a black coat with sleeves that are too long. They've got a row of gentlemen's hats next to them, that they're supposed to be minding. They're playing cards for buttons.

The choirboys have run out of buttons.

"You in or out?" says Ellis Gilpin, without looking up.

---

You'd know those hands anywhere. The callus is only just starting. They're doing up the pack, quick and soft. Halfway through, the wrist comes up by half an inch.

{if toll_name}
You heard the name, that time. You're nearly sure that you heard it. It's gone before you can do anything with it.
{end}

* Sit down and play -> child_play
* Ask about the hats -> child_hats

== child_hats
"They're his," says Ellis. "My father's. Well, the customers'. I hold the hats. He says I've got the face for it." The face is demonstrated. It's really very good. It's sorry, and it's respectful, and there's nobody at home behind it at all.

"I can keep that up for two hours," says Ellis. "You in, or what?"
-> child_play

== child_play
@art ellis
You sit down. You pick up your cards. You don't mean to do it. It's only that it's what your wrist does.

Ellis stops dealing.

You both look at your hand. Then you both look at the other one. There's a scar on the thumb from a chisel. You've each got it.

"He doesn't teach *anybody* that," says Ellis.

---

They're sharp eyes. They go over you, once, from the boots up. You can see the sum being done. It takes about as long as it takes to shuffle.

"I don't look very well," says Ellis.

"No," you say.

"Is he here?" You nod. "Is he being *kind?*" There's a face pulled. "It's like being tucked in. All day long. He'd bury anyone for me, he would. You try living up to it." The cards go round. "I'm going to get on a coach, one day. I'm going to go somewhere where nobody's ever died."

* Do you want to know how far you get? -> child_far
* He misses you -> child_misses

== child_far
The cards stop. It's the first time you've seen those hands not know what to do.

"Go on," says Ellis.

"As far as the road."

Ellis thinks about that, for quite some time. Then there's a nod. It isn't a brave one. It's the nod you'd give to a man who had named a fair price.

"That's further than I've *been,*" says Ellis Gilpin.
~ set told_ellis
-> child_end

== child_misses
"What, *now?*" says Ellis. "I'm only round the back."

You don't say anything. Ellis goes on dealing, but slower.

"He would, though," says Ellis. "He'd miss me if I went to the *privy.*" You both laugh. It's exactly the same laugh. The choirboys look from one of you to the other.
-> child_end

== child_end
~ item queen
"Here," says Ellis. "Give him this. He's been looking for it." It's the queen, with a bent corner. "Tell him that I had it up my sleeve the whole time."

Then somebody calls out for the hats. You get up. When you look back there's a flat tomb, and three boys, and a place where the grass has been sat on.

+ Go back round to the front -> child_gate

== child_gate
@art gilpin
Mr Gilpin's at the churchyard gate. He's got both his hands on it. He hasn't come in.

"We'd gone by the time that it got dark," he says. "I'd another one at Harrowgate, at seven. I left the parson to finish off. I've always *stayed,* you know. It was only the once." He's having some trouble with the latch. "So that's just what they saw," he says. "It's one afternoon. There's nothing else in it. If you asked it what it had for breakfast, it couldn't tell you." He's explaining it to the gate. "I know that. I know that perfectly well."

! Yes.

You give him the card. He looks at both sides of it. He puts it away in his sleeve.
-> church_yard

== church_service
@art church
~ recap You're in the church. The service has started. It isn't going to finish.

You sit at the end of a row. The doors close behind you, and somebody turns a key.

"Two hundred and fourteen," says a voice from up at the front. All you can make out of the parson is a smell of peppermint, and two hands.

They stand up, and they sing it. It isn't bad. They sing four verses. Then they all look down at the place where the page has been torn, and there's a silence, about a verse long.

They turn back to the beginning, and they sing it again.

---

By the fifth time through you've noticed that there are nail marks in the pew. By the ninth time, you find you've made some.

"When does it end?" you whisper to the woman behind.

"After the last verse, dear," she says. She has a nice, sad, sensible face. "Then it's the grave. And then it gets *dark.*" She pats your shoulder. She leaves her hand there. "So we don't."

* Get up and go -> service_go
+ [clue.hymn] Sing the last verse -> service_sing
+ Bang on the door -> service_fight

== service_go
You get up. So does everyone in your row, to let you by. So does everybody in the next one. They're terribly polite about it. When you get to the end, you're where you started, and they've closed up again.
-> service_ask

== service_ask
@art church
*Two hundred and fourteen,* says the peppermint.

+ [clue.hymn] Sing the last verse -> service_sing
+ Bang on the door -> service_fight

== service_sing
@art c_congregation
You wait until they've got to the end of the fourth. You wait for the silence. You stand up in it, and you sing.

*The lamp is low, the door is wide,*

You haven't any breath to do it with. It comes out anyway.

*The day has done the best it may.*

+ Go on -> service_rest

== service_rest
@art c_congregation

*Come in, come in, and sit inside,*

They've all turned round. There's a hundred and forty of them, and every face has got its mouth open. You think that they're going to stop you. You see that they're only trying to remember the tune.

*And let the light be put away.*

---

That's all there is. It takes about as long as doing up a boot.

Nobody moves. Then you hear a book being shut. Then there's another one. It goes all along the pews, a hundred and forty times, very quietly. Somebody blows their nose.

"Well," says the woman behind you. "That wasn't so *very* bad."

! That counts.

---

~ set church_talked
~ xp 70
~ item mug
@art church
They file out. They go slowly, but they go. In the side chapel somebody has left a christening mug, with a name on it, and it's only small. You think that it would be better off with you than here.

{if alive.nettle}
~ trust nettle 1
"It's always the last bit," says Nettle.
{end}
{if alive.crane}
~ trust crane 1
"One can get through nearly anything," says Crane, "if somebody will only tell one how much of it there is."
{end}
{if alive.bram}
~ trust bram 1
"You've got a terrible voice," Bram says to you. He has to wipe his face. "It's really terrible."
{end}
-> church_after

== service_fight
@art c_congregation
"*Sit down,*" say the congregation.

They all come forward to help you. They've sat together for so long that when the first row gets up, it brings the second with it, and the third.

~ major congregation place=church

@art church
{if lost}
You wake up on your knees. You've been there for some time. Your hands are together, and your lips have been moving. You've no idea what you've been asking for.

The church is empty. They've gone on ahead, with the box.
{else}
They sit down. They sit down all over one another, in a heap, with their Sunday hats on. One last book slides off the end of a pew. It falls open at two hundred and fourteen.
{end}
-> church_after

== church_after
+ Go out to the churchyard -> path_down

== path_down
@art graves
The path goes round behind the church, between the old stones. There's something sitting on one of them, swinging its legs. It gets down when it sees you. It's been very good all through the service, and now it would like to play.

~ ordinary level=15 place=graves

@art graves
{if lost}
You wake up with your back against a headstone. It's leaning on you, a little. It may only be the ground.
{else}
You lay it down where there's room.
{end}

+ Go on to the gate -> lych

== lych
@art coach
~ recap The service is over. They're getting the grave ready.
${MOURN}
{if living}
The coach is waiting by the churchyard gate. They're having some trouble with the ropes, over at the grave, and nobody likes to hurry them.
{else}
The coach is waiting by the churchyard gate. They're having some trouble with the ropes. You sit with the door open, and watch.
{end}
${ECHO}
+ Sit down for a minute -> carriage_two

${hub('carriage_two', 'grave_arrive', `Up by the grave, someone has dropped something, and someone else has said that it doesn't matter.

There's time to sit with somebody.`, EVERY, 'Go over to the grave')}
`;
