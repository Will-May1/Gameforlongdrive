// SPOILERS
export default `
== five_road
@art hill
There's something the matter with the other coaches.

You look out of the window. They used to be spread out along the road, ahead and behind, as far as you could see. They're all bunched up. They're nose to tail. You can see right in at the back of the next one. You can see somebody with a surgeon's bag. She's looking out at the one in front.

They've stopped. They've all come up against something, and stopped.

"I've not seen it from here for a long time," says Hob.

{if edwin_follows}
"I'll get down here, I think," says Edwin Penhallow from the roof. There's a pause. He doesn't.
{end}

You pull out and go by them. It takes an hour. There isn't one driver who looks round.

+ Look ahead -> five_last

== five_last
@art road
There are things in the road. They've come up from in front, out of the dark there, a few at a time. They're very old. They aren't after you. They're getting away from something.

One of them doesn't see you until it's too late to be polite.

~ ordinary level=24 place=road

@art road
{if lost}
You wake up to find that it's dragged you a good way back along the road, the way it was going. It was trying to be kind.
{else}
It goes round you, what's left of it. It never looks at you. It's looking over its shoulder.
{end}

+ Go on -> five_edge

== five_edge
@art edge
The coach stops.

It doesn't stop for anybody. There isn't a gate. It's just that the road goes along as it always has, with its two ruts, and its bit of grass, up to a place about a yard in front of the horses. It doesn't go any further.

There's no cliff. There isn't a drop. There's ground there, quite ordinary ground. It's only that nobody has ever put a road on it.

---

You look up. You wish that you hadn't.

It's come down very low, to see where you're going. It's got its face on. It has made up its mind at last. It must have gone through every one that it's ever had, and it's picked one, and it's keeping quite still, so that it won't come off.

It's your face. It's exactly like. There's only one thing the matter with it, and you know what it is, because you've seen a photograph.

It's got its eyes painted on.

{if living}
"*Don't* look at it," says somebody, and gets hold of your hand.
{end}

* Get up next to Hob -> five_box

== five_box
@art hob
He's sitting quite still. The horses are, too. They've all got one knee lifted.

"That's it, then," says Hob. "That's as far as I go."

"There's more," you say. "It's only not got a road on it."

"I go *through,*" says Hob. "I've always gone through. It's in at one end and out of the other, and don't look round. There's never been anybody who wanted to go *down.*" He sounds ashamed. "I can't see it, you know. I can't see what's in front. I've nothing to do it with. It never mattered, on a road."

---

He lifts up his arms. The reins come out of his sleeves. There are yards of them. They come out, and come out, warm and wet, and at the end of them there's nothing at all.

He holds them out behind him, over his shoulder. He's holding them out to you.

~ clue reins
{if five_wife | five_hat}
You look at them. You think of a very small person, up on a box, who was going on ahead.
{else}
You look at them. There's a pulse in the leather. It's about four a minute.
{end}

* Take hold of them -> five_finish
* Who drove, the first time? -> five_finish_ask

== five_finish_ask
"Oh," says Hob, "I *always* did." He gives them a little shake. They patter on the boards. "That's what was wrong with it."
-> five_finish

== five_finish
@art edge
Up in the sky, very slowly, one of the painted eyes begins to run.

"So," says Hob. "Who's driving?"

~ recap The end of episode five.
~ end
`;
