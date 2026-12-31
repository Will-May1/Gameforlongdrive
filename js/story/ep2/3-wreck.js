// SPOILERS
import { hub, MOURN, ECHO } from './talk.js';

const back = (id, name, line) => `
== wreck_take_${id}
@art wreck
~ revive ${id}
~ set copied_in
~ set copy_${id}
${line}

---

You get your arms round them and pull. They come away from the others quite easily, with a sound like a wet glove. Then there's ${name}, standing in the road, brushing glass off. You could swear to every hair.

"Thank you," says ${name}, and puts out a hand to shake yours. It's the left one.

{if living>=2}
Up by the lamps the others have stopped talking.
{end}
-> wreck_rest
`;

export default `
${hub('hub_two', 'gate', `The road's worse on this side.

{if living}
They're supposed to be asleep. You can tell that they aren't, because of how carefully they're doing it. Under the sheet Mr Gilpin is doing it as well.
{else}
Under the sheet Mr Gilpin is pretending to be asleep. You've stopped minding. It's a sort of company.
{end}`)}

== gate
@art road
~ newstop
The coach pulls up. There's a gate across the road, an ordinary farm gate, shut, with a bit of string round the post.

"Somebody'll have to do the gate," says the coachman.

You get down. There's no fence on either side of it. There's no field. You could drive round. But it's plain that he won't, and when you think about it, you wouldn't either. You're supposed to shut them after you.

* Undo the string -> gate_string
* See who's holding the other end -> gate_look

== gate_string
It's a good knot. You've got it half undone when you see that the string goes on, past the post, and off into the dark. It's twitching.

-> gate_fight

== gate_look
The string goes past the post and off into the dark. You give it a pull. Something gives it a pull back. It pulls twice, which is once more than you did.

-> gate_fight

== gate_fight
~ coach Stand by the gate

~ ordinary level=9 place=road

@art road
{if lost}
You wake on the far side, with the coach through already, and the gate shut. The string's been done up again in a bow.
{else}
You open the gate, and see the coach through, and shut it after you. You do up the string. It doesn't seem right not to.
{end}

+ Get back in -> wreck_arrive

== wreck_arrive
@art coach
~ newstop
~ recap There's another green coach on its side across the road.

The coach stops so gently that it wakes nobody.

"Ah," says the coachman. You've never heard him say *ah* before.

@art wreck
There's a coach lying across the road on its side. It's green. One of the wheels is still going round, quite slowly, with a tick in it. It's been a good while since it met you coming the other way.

---

"Can we go round?" says Mr Gilpin. He's got the sheet up to his eyes. "I should go round."

There are people in it. You can hear them. They're chatting.

~ coach Get down

@art wreck
There's glass all over the road. It crunches, and every time it does, the chatting stops, and then goes on.

{if with.crane}
"I don't want to look," says Crane. She's already got her bag open. "I'm going to, of course."
{end}
{if with.bram}
"It's us, isn't it?" says Bram. "It's that lot. It's us." He puts his cap on straight, as if he were going to be introduced.
{end}
{if with.agnes}
"I hope that I shan't be spoken to," says Mrs Penhallow. "I know just the kind of thing I'd say."
{end}
{if with.nettle}
"There's no one in there," says Nettle, tilting her head at it. "I mean there *is.* But it isn't down on its springs."
{end}

---

Whatever it was that tipped the coach over is still here. It's sitting on top, eating the luggage.

~ ordinary level=9 place=wreck

@art wreck
{if lost}
You wake in the road with somebody's shirt over your face. It's a good shirt. It's got your collar size in it.
{else}
It slides down off the coach, and takes the luggage rack along with it. Shirts go everywhere. They're all new. Nobody has ever worn them.
{end}
-> wreck_yard

== wreck_yard
@art wreck
The door's on top now, like a hatch, and it's open. The lamp's still lit in there.

* Look in and say good evening -> wreck_copies
* Go through the luggage -> wreck_bags
* {copies_met} Talk to the gentleman with the newspaper -> wreck_paper
+ Leave the lamplight -> wreck_hunt
+ Go back to the coach for a while -> wreck_coach
+ {copies_met} Look underneath -> wreck_under

== wreck_coach
~ coach Get down again
-> wreck_yard

== wreck_hunt
You go off a little way into the dark, on the side where the glass is. It lights up under your feet, for a yard or so, and then it's only dark.

~ hunt level=9 place=wreck

-> wreck_yard

== wreck_copies
@art wreck
~ set copies_met
~ clue copies
They're all down at the bottom, on what used to be the window. They've landed in a heap. They haven't bothered to get up. A surgeon. A big man. An old lady. A girl. They all look up at you, and they smile, one after another.

"There you are," says the surgeon. "Is it still Harrowgate?"

"Saltmere," says the big man.

"Low Carrow," says the old lady. They laugh. They've been saying it for hours.

---

You hold the lamp further down. There's one leg too few. There's an arm that starts at the big man and goes to the old lady. Where they're lying against each other, there isn't an edge any more. They've sunk in, like sweets left in a pocket.

The girl's chalk is in her left hand. The surgeon's watch is pinned on the wrong side, and it's going backwards.

{if living}
"Are yours nice?" says the big man. "We've often wondered."
{else}
"You're by yourself," says the big man. He's upset about it. "Did they all go? Oh, that's a shame. We'd have liked you to have them."
{end}

{if dead.crane | dead.bram | dead.agnes | dead.nettle}
-> wreck_offer
{else}
-> wreck_full
{end}

== wreck_full
* We're all here -> wreck_full_all
* What do you want? -> wreck_full_want

== wreck_full_all
"All of you!" says the old lady. "Well, now. However did you manage that?"

She isn't smiling when she says it. None of them are. They look past you, up at the lamps, at the ones who are still alive, and they look hungry in the most ordinary way. They look like people outside a bakery.

-> wreck_yard

== wreck_full_want
"A turn," says the girl.

The others tell her to hush.

-> wreck_yard

== wreck_offer
"You've a seat going," says the surgeon.

* What do you mean? -> wreck_offer_two
* Not for you -> wreck_offer_two

== wreck_offer_two
"There's five of us in here, and it's a terrible squash. You've got a seat, and we know the way it goes. We know everything they'd say." She shifts, and they all have to shift. "Only one of us. You wouldn't notice. After a week or two, *we* shouldn't notice."

---

It's her voice. That's the thing. It isn't like it. It's *it.*

* {dead.crane} Take Crane's hand -> wreck_take_crane
* {dead.bram} Take Bram's hand -> wreck_take_bram
* {dead.agnes} Take Mrs Penhallow's hand -> wreck_take_agnes
* {dead.nettle} Take Nettle's hand -> wreck_take_nettle
* No -> wreck_refuse

== wreck_refuse
~ set refused_copy
"No," says the surgeon. "No, I expect I shouldn't, either." She lies back on the others. She pats somebody's cheek. It might be her own.

"It's only that it's cold," she says. "We'd heard that yours was nice."

-> wreck_yard

${back('crane', 'Crane', '"Really?" says Crane. "Oh, that is kind. I\'ve got my things." She hasn\'t got any things.')}
${back('bram', 'Bram', '"Honest?" says Bram. "Me? Honest?" He goes red to the ears. You\'d forgotten that he did that.')}
${back('agnes', 'Mrs Penhallow', '"I shall want to sit facing forwards," says Mrs Penhallow. She gives you two fingers to pull on, in a black glove.')}
${back('nettle', 'Nettle', '"All right," says Nettle. "Mind the spade." She doesn\'t have a spade. She gets hold of your arm where it would be.')}

== wreck_rest
From inside there comes a sort of sigh.

"That's not fair," says somebody. "I'd have been ever so quiet."

{if alive.crane & !copy_crane}
~ trust crane -1
{end}
{if alive.bram & !copy_bram}
~ trust bram -1
{end}
{if alive.agnes & !copy_agnes}
~ trust agnes -1
{end}
{if alive.nettle & !copy_nettle}
~ trust nettle -1
{end}
-> wreck_yard

== wreck_bags
There are trunks, and hatboxes, and a birdcage. They look right until you try to open them. They're solid all the way through, like a loaf. Whatever made them had only ever seen luggage from the outside.

One of them isn't solid. It's a leather case, with brass corners, and it's scuffed. Somebody has really owned it.

Somebody's really sitting on it, too, with their back to you.

~ ordinary level=9 place=wreck

@art wreck
{if lost}
You wake with your arms round the case. You've got the feeling that somebody tried to take it off you, and gave up.
{else}
You pull the case out from under. It rattles, like plates.
{end}

~ set case_found
It says *T. VALE. LIKENESSES* on the lid. Down the side of it there's a pocket, and in the pocket there's a silver locket with hair in it, plaited, in five different colours.

~ item locket
-> wreck_yard

== wreck_paper
@art wreck
There's a neat gentleman with a beard, strapped upright in the corner, reading a newspaper. He takes his hat off to you. There's nothing under the brim of it but more hat.

He turns the page. The paper has a headline on both sides. *GREEN COACH,* it says. *SEVEN.* The rest of it is only grey.

---

There's a packet sticking out of his breast pocket. It's tickets. He doesn't mind when you take it. He tips his head back, to make it easier for you.

There are seven of them, held with a pin, in lovely handwriting. You count them, and then you read them.

*Single. Single. Single. Single. Single. Single.*

*Return.*

~ clue tickets
{if living}
"What is it?" somebody calls out from the lamps. "What's he got?"
{end}

* Put them in your pocket -> wreck_yard
* Ask him which one's his -> wreck_which

== wreck_which
He beams at you. He lays one finger against his chest.

Then the finger goes in, up to the second joint, and he looks down at it, puzzled, and turns the page with his other hand.

-> wreck_yard

== wreck_under
@art wreck
You get down on your stomach, in the glass, and push the lamp in ahead of you.

There's a gap between the road and the side of the coach. There's a woman in it. She's in her thirties, in a good brown coat. There are hands holding on to her, a dozen of them, coming down through the broken window, by the wrist, and the hair, and the hem of her skirt.

She has one glove on.

---

{if clue.glove}
You've got the other in your pocket. You reach in, as far as you can, and give it to her. It's still warm. It's been warm all this time.

She puts it on. It takes her a while. She's crying too much to see.
{else}
"Seat six," she says. "I was in seat *six.* I put my hand down to get my glove." She can't stop saying it.
{end}

{if !clue.tickets}
There's a packet lying in the glass next to her. It's fallen out of somebody's pocket. It's tickets, seven of them, in lovely handwriting. *Single. Single. Single. Single. Single. Single. Return.*

~ clue tickets
{end}

* Take hold of her hand -> wreck_pull
* Tell them to let her go -> wreck_ask

== wreck_ask
"She's *ours,*" say the voices over your head. All of them say it. They don't sound angry. They sound like children who've been told it's bedtime. "She's the only one who isn't us. We'd got used to her."

-> wreck_pull

== wreck_pull
@art wreck
You take hold of her, and you pull.

They pull back. For a time it's simply that. You've got your boots against the wheel, and you're not tired, and you're not going to be.

Then the entire coach gets its elbows under it. It's a lot of elbows. It starts to stand up.

~ major other place=wreck

@art wreck
{if lost}
~ set copied
You wake up on your own coach's step. Miss Vale has got you under the arms. She's not very strong. She's dragged you every inch of it.

"Don't look," she says, so you do.

They've got their coach up on its wheels again. They've all got back in. It comes past you at a walk, with its lamps lit, and all the seats are full. In the place between the big man and the door, there's somebody new.

It's got your coat on. It's got your face. It leans over, to see you better, and it breathes on the glass. It's a great fat cloud.
{else}
It comes apart along the places where it had been joined. They lie there in the road, in the glass, all separate. They seem surprised. The old lady is holding the girl's hand. It's only a hand.

"Oh," says the big man, "there's an *edge,*" and he feels along it with his thumb, all the way round himself, until he stops.
{end}
-> wreck_after

== wreck_after
@art tamsin
~ join tamsin
~ recap You've got the woman from seat six out of the other coach. She knows you.

She sits down on the step. She gets hold of the lamp bracket, and won't let go of it.

"Tamsin Vale," she says. "Miss. I do likenesses. I've been in there since..." She stops. She looks at you. You've bent down into the light.

"You're up," says Miss Vale.

---

She puts out her hand, very slowly. She touches your eyelid with her thumb. She looks at her thumb.

"Oh," she says. "Oh, you're *up.*"

{if clue.glove}
~ trust tamsin 1
{end}
{if living>=2}
Nobody else says anything. They're looking at seat six. You can see them all remembering that there used to be somebody in it, and what she was called, and that they'd forgotten.
{end}

* You know me -> after_know
* Get her inside -> after_in

== after_know
"I don't *know* you," says Miss Vale. She's laughing. She doesn't sound well. "I did your *hair.*"

-> after_in

== after_in
@art coach
She gets in. She stops, with one foot on the step, because Mr Gilpin has his hat off to her.

"Miss Vale," he says. "I'm so very glad. I'd been afraid that we should have to do without."

! No.

---

{if case_found}
You give her the leather case. She opens it on her knees and counts the plates, and her lips move. "There's one I haven't brought up yet," she says. She looks at you, and shuts the lid.
{else}
Her leather case is up on the rack. It's been there all the time, with *T. VALE* on it. Everybody's looked at it, all night, and not one of you has wondered. She counts the plates. "There's one I haven't brought up yet," she says. She looks at you, and shuts the lid.
{end}

+ Shut the door -> hub_three
`;
