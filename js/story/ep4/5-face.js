// SPOILERS
import { MOURN } from '../ep3/talk.js';
export default `
== four_end
@art coach
~ recap You've left the pier behind.
${MOURN}
{if gilpin_gone}
You put the sheet back on seat seven. You sit it up against the corner, with his hat on top. It doesn't look like him. It looks like nobody's there, and that's what he always used to be so good at.
{else}
Mr Gilpin gets in. He doesn't get under the sheet. He folds it up, corner to corner, and puts it on his knees. He sits there like anybody else.
{end}

{if living}
Nobody asks what happened. One of them hands you a handkerchief. You've got toffee on your chin. It isn't yours.
{end}

+ Shut the door -> four_road_on

== four_road_on
@art coach
You've gone about a mile when you notice the lamp.

It isn't swinging. The floor's still going down and up, and down and up. But there's something that has always been there, at the edge, and it's stopped. You try to think what.

{if alive.nettle}
"The sky's not going over," says Nettle.
{else}
Then you've got it. It's the sky. It isn't going over.
{end}

---

You wind the window down.

It used to go across, all the time, in long slow folds. You'd thought that it was cloud. You've driven along under it all night, and it was always moving from one side to the other.

It's stopped. The folds are drawn up, on both sides, as tight as they'll go. In the middle, from one end of the road to the other, there's a line.

* Watch it -> four_open

== four_open
@art face
It opens.

There's something wet in there. It's bigger than the hills. It goes from one side to the other, and back, in jerks. It's looking for something. It passes over a great many lamps, thousands and thousands of small green coaches. It slows down.

It's found you.

"It's awake," says the coachman.

---

You wait for it to have a face. You keep looking for the rest of it, round the eye, where the rest of it would be. It isn't there. There isn't a nose or a mouth. It's never needed one. It's never met anybody else.

It looks at you. It has a good long look. You see it have an idea.

The hills on the left begin to go up. The hills on the right go up as well. It's got them slightly too high. There's a sort of a ridge, coming down in between.

* What's it doing? -> four_finish

== four_finish
@art face
~ clue face
You put your hand up to your cheek. You put your hand up to your mouth.

A long way off, on both sides of the sky, something puts up its hand.

! It wants to know what you look like.

! So do we.

~ recap The end of episode four.
~ end
`;
