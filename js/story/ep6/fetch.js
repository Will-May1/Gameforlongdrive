// SPOILERS. Getting people back, and what happens when there are already two of them.
import { NAMES, COPIED } from '../ep3/talk.js';

export { NAMES, COPIED };
// The one who was lost meets the one who was made. `back` is where it goes on afterwards.
export const meet = (id, where, back) => `
== meet_${id}_${where}
@art two
There are two of them.

They've both stopped. They look at each other for a very long time. One of them puts up a right hand, to see. The other one puts up a left. It's the way that it ought to go. It's just like a mirror.

"You kept my seat warm," says the first.

{if copy_true}
"I got eleven things of my own," says the second. "They're not much. There's one about a horse. You can have all the rest back. I was only minding them."
{else}
"I've got all your things," says the second. "I kept *finding* them. I've been ever so careful."
{end}

There's only the one seat. You can see them both working it out.

* There's room for both of you -> meet_${id}_${where}_both
* Go and settle it between you -> meet_${id}_${where}_settle

== meet_${id}_${where}_both
~ unset copy_${id}
~ unset taken_${id}
~ unset gave_${id}
~ set both_${id}
~ trust ${id} 2
They both sit down in it.

You'd meant that they could take turns. You look away, to give them some room. When you look back there's only ${NAMES[id]}, patting all the pockets, and looking very surprised.

"I've got *two* of everything," says ${NAMES[id]}. "I've got two *mothers.* They're the same one. I like her better in this one." The hands come out to be looked at, the left, and then the right. They seem to be friends.
-> ${back}

== meet_${id}_${where}_settle
~ unset copy_${id}
~ unset taken_${id}
~ unset gave_${id}
~ set settled_${id}
They go off a little way together, out of the lamplight. They're talking. They're ever so polite. You hear one of them say, "No, no, after *you.*"

After a time one of them comes back.

"All settled," says ${NAMES[id]}. The hands are in the pockets. They stay in the pockets. You don't ask, and nobody tells you, and it's a mile or so before you've stopped looking at the sleeves.
-> ${back}
`;
