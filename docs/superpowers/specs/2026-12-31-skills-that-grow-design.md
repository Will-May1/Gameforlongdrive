# Skills that grow and merge

**Why.** The player found one skill was always obviously right, skills never got stronger, and nothing felt like a LitRPG. Measured: Ember was in the best turn 79% of the times it could be used, block skills 10-30%, Borrowed Time 0%.

**Decided with the player**
- Merging uses up both skills and makes one, which keeps their practice.
- Any two can merge. Certain pairs are secret recipes with their own rules.
- Skills level by being used, and at some levels the player picks one of two changes.
- Full system windows, ranks and notices, in the voice of the Tally, which is unsettling and doesn't like you.

**My calls**
- Skills are lists of effects (`js/data/skills.js`). Text, numbers, levels and merges all come from those lists, so what a card says is always what it does.
- 32 skills to learn (8 in each of 4 schools) and 3 taken from major enemies. Kinds: attack, guard, affliction, finisher, stance, counter, rite (goes off later), lingering (acts for some turns), passive.
- No skill may match or beat another of the same cost in every way. A test checks every pair. Strike and Brace are plainer than anything else, but are the only ones that repeat in a turn.
- A merged skill has both skills' effects at 80%, for the higher of the two costs. Up to three skills can go into one. Strike and Brace can't be merged, so there is always something to fall back on.
- Practice counts at most once per skill per turn, and is added when the fight ends. Levels go to 8, with a choice at 3 and 6.
- Your own level no longer adds damage. It gives Health and new skills, and later skills arrive partly practised.
- Merging happens at the coach and shows exactly what you'd get, except for a secret pair, where the Tally only says that they know each other.
- Old saves are converted.

**Measured afterwards.** Every skill is in the best turn between 10% and 67% of the times it could be used. The best turn repeats the one before it 7% of the time. A typical player wins about 96% of ordinary fights and 78% of major ones.

**Approaches considered.** Handmade merges only: richer, but most pairs would do nothing. Rules only: every pair works, but no discoveries. Chosen: rules for every pair with handmade recipes on top.
