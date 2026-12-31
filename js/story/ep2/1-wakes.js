// SPOILERS
export default `
== two_start
@art sheet
~ newstop
~ recap The man under the sheet is waking up.

You close your mouth. It seems like the thing to do.

{if living}
Nobody saw. They're all too busy with one another. Somebody lets down the window, and the cold comes in and takes everyone's breath out with it, and after that there's nothing to count.
{else}
There's nobody to see. You let down the window all the same, and the cold comes in and takes his breath out with it, and after that there's nothing to count.
{end}

"Are we there?" says the man under the sheet.

* No -> two_no
* Who are you? -> two_who
* Say nothing -> two_quiet

== two_no
"No?" he says, with his eyes shut. "Then I'll have five more minutes."

He has about two of them. Then he sits up.

-> two_up

== two_who
"In a moment," he says, with his eyes shut. "I'm never at my best."

You wait. He yawns, politely, behind his hand, and sits up.

-> two_up

== two_quiet
He lies there and listens to nobody answering him. You can see him doing it. The smile goes first, and then he sits up.

-> two_up

== two_up
@art gilpin
He takes the sheet off, and folds it: in half, in half again, corner to corner, and smooth. It takes him no time at all. He's folded a great many sheets.

{if living}
He says good evening to everyone in turn. He nods as he goes, as though he were ticking them off. He gets to you last.
{else}
He looks along the seats. One empty, two empty, three. By the time he gets to the end, he's stopped smiling. He gets to you last.
{end}

---

His face does something. It's very quick. You think of a man who's gone back into a burning house for a thing he knew wasn't in there, and it was.

{if toll_name}
He says a word. You see his lips make it: a name, two beats long. You don't hear it. Where the sound should be there's a neat ruled line.

"I beg your pardon," he says. "Good evening. I don't believe we've met."
{else}
"Ell," he says, and coughs. "I beg your pardon. Good evening. I don't believe we've met."
{end}

---

Your forearm itches. You turn your sleeve back an inch, under the edge of the seat.

! No.

---

It isn't a stroke, this time. It's a word, small and red, in the same hand that does the counting. You've never known it have an opinion.

"Gilpin," the man is saying. "I'm in timber."

* You were under a sheet -> ask_sheet
* You paid for these seats -> ask_paid
* You're on the list as dead -> ask_list

== two_more
@art gilpin
{if asked2}
-> two_lie
{end}
~ set asked2
{if living}
He looks round at them all, with his eyebrows up, ready for the next one. He might be somebody's favourite uncle.
{else}
He folds his hands, ready for the next one. He might be somebody's favourite uncle.
{end}

* You were under a sheet -> ask_sheet
* You paid for these seats -> ask_paid
* You're on the list as dead -> ask_list

== ask_sheet
"I feel the draught," says Mr Gilpin.

{if alive.bram}
"Over your *face?*" says Bram.

"That's where I feel it."
{else}
"Over your face?"

"That's where I feel it."
{end}

---

{if alive.crane}
"You didn't move for hours," Crane says. "I've watched people sleep for twenty years. Nobody sleeps like that."

"One learns to lie still," he says, "in my line."

"In timber?"

"You'd be surprised," says Mr Gilpin.
{else}
You say that he didn't move for hours. You say that everybody thought he was dead.

"Did they?" says Mr Gilpin. He seems to be pleased. It's as if you'd told him his coat was a good fit.
{end}

-> two_more

== ask_paid
"Guilty," says Mr Gilpin. "I like company. It's a long way to go by oneself."

"You don't know any of us."

"Not to speak to."

---

{if alive.crane}
"You wrote to me from the hospital," says Crane. "On their paper."

"I wrote to you on *some* paper," says Mr Gilpin.
{end}
{if alive.bram}
"I got mine with my discharge," says Bram, and goes red, because he hasn't got a discharge.
{end}
{if alive.agnes}
"Mine came with the flowers," says Mrs Penhallow. She's looking at his cuffs. They're very white. "I thought at the time that it was an odd sort of wreath."
{end}
{if alive.nettle}
"Half up front," says Nettle. "Where's the other half?"

"When it's done, my dear."
{end}
{if living=0}
"I had some idea of who I'd like," he says. "I asked about. I was very careful." He looks at the empty seats again, one after another. "All four?" he says. "It's generally only the one."

Then he hears himself, and asks if you've eaten.
{end}

-> two_more

== ask_list
You hold up the manifest. *Living, six. Deceased, one.* He gets out a pair of spectacles to read it with. It's plain he doesn't need to. He's admiring it.

{if alive.nettle}
"That's your writing," says Nettle. "That's the G."

"So it is," says Mr Gilpin.
{else}
You ask him if it's his writing. "I took a prize for it," says Mr Gilpin, "as a boy."
{end}

---

"Then you got it wrong," you say. "You're not dead."

"No," he says. "I'm not, am I?"

He gives you back the paper, folded in half, with the last line on the outside.

-> two_more

== two_lie
@art gilpin
"I had thought it was kinder not to say," says Mr Gilpin. He puts the spectacles away. "But since you've counted. Yes. Somebody in this coach is dead."

{if living}
You can hear the wheels go round.

"It isn't as unusual as you'd think. It's been dead for some time. I believe it knows. It's being very brave about it, and I do think that somebody ought to say well done."

He looks at every one of them, kindly, one at a time. He doesn't look at you.
{else}
You can hear the wheels go round.

"I make it two of us," he says, "and I've just had my pulse taken." He isn't unkind about it. He looks out of the window while you have your moment. "I shouldn't dwell on it. You've got further than most."
{end}

---

! Yes.

---

"We shan't get to where it's light," he says, "with a thing like that aboard. That's only sense. Sooner or later we'll have to put it off."

! No.

* Which part of that was a lie? -> lie_ask
* Pull your sleeve down -> lie_hide

== lie_ask
"I beg your pardon?" says Mr Gilpin.

"One of those things was true, and one of them wasn't."

He looks at your sleeve. For a second or two he's a different man, a much more tired one, with a great deal to do.

"Dear me," he says. "It *talks* to you?"

~ set tally_known
-> lie_after

== lie_hide
You pull it down, and you hold it down with your other hand. It feels warm through the cloth. It feels like someone standing just behind you, who's on your side.

You've no reason to think so. You'd like to be careful about that.

-> lie_after

== lie_after
@art coach
{if living}
Nobody says anything after that. You see them all start to be careful. They breathe through their mouths, so it shows. They hold their own wrists.
{end}

Two knocks on the roof.

"You've let the warm out," says the coachman. "It's had a sniff of you. It's on the step."

{if living}
The window's still down. Everybody looks at it, and nobody wants to be the one who puts it up.
{else}
The window's still down. You and Mr Gilpin both look at it.
{end}

~ coach Open the door

~ ordinary level=7 place=road

@art road
{if lost}
You wake with your cheek on Mr Gilpin's folded sheet. He's put it under your head. It smells of cedar, and of something underneath that the cedar's there to cover.
{else}
You roll it into the ditch. The coach has stopped, to wait for you. The lamps are the only two lights there are.
{end}

-> sew

== sew
@art gilpin
~ recap Mr Gilpin is awake. He says somebody in the coach is dead.

Mr Gilpin has got down to stretch his legs. He's standing by the back wheel with his hat off. He's got a needle in his hand, already threaded.

{if wounded}
"I couldn't help noticing," he says, and he nods at you, at the worst of it. "It isn't closing, is it? They don't. May I? I've a very neat hand."
{else}
"I couldn't help noticing," he says, and he nods at your sleeve, where it's torn. There's a cut under it, a long one, as clean and as dry as a cut in a glove. "May I? I've a very neat hand."
{end}

* Let him -> sew_yes
* I'll keep it as it is -> sew_no

== sew_yes
You hold it out for him. He turns you to the light, with two fingers, the way you'd turn a page. He starts to sew.

He does it beautifully. It's a tiny stitch, and it goes under and over, and pulls up flat. You watch all of it. He hasn't asked if you want something to bite on, and you haven't asked him for anything.

---

~ mend
~ set sewn
"There," says Mr Gilpin. He bites the thread. "That's held worse than you together."

It's then that you both notice it didn't hurt. You see him notice. Neither of you says so. He puts the needle away in his lapel, in a row with five others.

-> bargain

== sew_no
"As you like," says Mr Gilpin. He puts the needle in his lapel. There's a row of them there, all sizes, one of them curved.

"You've been told about it, I expect," he says. "That it ought to hurt."

-> bargain

== bargain
{if living}
He looks up at the lit window, where their heads are, and he lowers his voice.

"I'd like to put something to you. They'll be wondering, now. They'll go on until they find out, and then they'll be frightened, and people do such stupid things when they're frightened. I could see to it that they wondered about somebody else."
{else}
"I'd like to put something to you," he says, though there's nobody to overhear. "There'll be others along the way. There always are. They'll wonder about you. I could see to it that they wondered about somebody else."
{end}

---

"I'll keep yours," says Mr Gilpin, "if you'll keep mine."

* What's yours? -> bargain_what
* Yes -> bargain_yes
* No -> bargain_no

== bargain_what
"That I know yours," he says. "I should have thought that was plenty."

! There is more.

He's holding out his hand. It's a clean, square, patient sort of hand.

* Yes -> bargain_yes
* No -> bargain_no

== bargain_yes
~ set deal
You shake on it. His hand is so warm that you nearly pull away. He holds on to yours a little longer than he needs to. He's running his thumb across the back of it, over the knuckles, as if he were counting them.

"There we are," he says. He doesn't seem able to say anything else for a moment. "You'll want these."

---

~ item gloves
They're white cotton gloves, brand new, folded one inside the other. They fit you exactly. You didn't tell him your size.

-> bargain_end

== bargain_no
~ set refused
"No," says Mr Gilpin. He takes the hand back and looks at it. "No. Well, that's a thing I never heard before from *that* quarter."

He puts on his hat.

"Then I shan't say anything unless I'm asked," he tells you, "and if I'm asked, I shall say what's true. I'm sorry for it. I think that you'll be sorry too."

! Yes.

-> bargain_end

== bargain_end
@art coach
You all get back in. Mr Gilpin asks to be excused, and settles down in the corner, and pulls the sheet up over his face.

-> hub_one
`;
