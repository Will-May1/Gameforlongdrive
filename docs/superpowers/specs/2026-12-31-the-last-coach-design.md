# The Last Coach: design

Working title. A plot-heavy horror RPG for a phone, made for a passenger on long car journeys.

**No story secrets in this file.** They are in `docs/story/SPOILERS-story-bible.md`. The player wants to be surprised, so keep twists out of chat, commit messages, pull requests and this document.

Points marked **(my call)** were chosen by Claude, not by the player.

## Why

The player gets bored on long drives. The game has to hold attention for hours, on a phone, in a moving car, often without signal. It does that with a mystery worth following and a steady supply of fights in which the player's build keeps changing.

## What the player decided

- They are a passenger.
- Plot heavy: a new story, a mystery, in a grim dark horror tone, leaning on body horror and cosmic horror.
- Setting left to Claude: dark fantasy with a real levelling System.
- Premise: you wake in a coach on a road that never reaches morning. The other passengers each remember a different destination, and one of them was dead when you set off.
- You play a stranger to yourself. Who you are is part of the mystery, and your choices shape the answer.
- Lots of fights, not all tied to the plot. About half fights, half story.
- Turn-based skill combos, with the enemy's next move visible.
- Levelling costs nothing. It is purely a reward.
- Defeats have lasting consequences, and any fight, even a small one, can cost you a companion.
- One save, no undo.
- Look: ink and shadow. Black, bone white and one blood red, with woodcut-style drawings.
- Written story, with ordinary fights assembled from a pool.
- First version: one full episode, roughly an hour.
- No subjects ruled out. There is no sexual violence.

## Goals

- One complete episode, playable start to finish with no signal, ending on a cliffhanger.
- About an hour for a first playthrough: 6,000-7,000 words read, and 12-15 fights of around two minutes.
- Something to tap or decide at least once a minute.
- Playable one-handed in portrait, with nothing that depends on reaction speed.
- Later episodes can be added as story and data files, without rewriting the engine.

## Not in the first version

- Episodes 2 onwards. The save keeps everything they will need. (All six now exist: see the end.)
- Music and sound effects.
- Accounts, online features, multiplayer, app stores.
- Matching the story's length to the drive.
- Recorded voice acting.

## What would make it a failure

- Getting stuck: any state where the story cannot continue.
- Losing the save.
- A defeat that feels like hidden bad luck, not a risk the player could see.
- Long stretches of reading with nothing to do.
- Screen movement that makes someone in a car feel sick.
- Fights where the same moves always win.

## Approaches considered

1. **Written story, varied fights (chosen by the player).** Scenes are written in advance, so clues and twists hold together. Ordinary fights are assembled from monsters, traits and places. The story has a fixed size.
2. **Everything set by hand.** Tightest balance, but fewer fights and no variety on a replay.
3. **AI writes it live.** Endless, but needs signal and a paid account, and is poor at planting a mystery and paying it off.

## How a session goes

1. Open the app and tap **Continue**. It returns to the exact line or turn where it was left, with a one-sentence reminder of where you are and a list of what you know.
2. A story scene plays a few lines at a time, with choices.
3. The coach stops. You choose who comes with you, or go alone.
4. At the stop you explore, fight, find clues and choose whether to hunt for more.
5. Back at the coach you rest, change your skills, and talk to or confront passengers.
6. The coach moves on.

## Story

- **Text** appears two to four lines at a time. Tapping reveals the next part. Choices sit at the bottom, within reach of a thumb.
- **Choices** set facts that later scenes check. Some choices need a skill, a clue or a particular companion. They are shown only when available, tagged with the reason, for example `[Butcher]` or `[Clue: the manifest]`.
- **Clues** go into a journal in the player's own words. Episode 1 has 10. In three conversations you can put a clue to someone. A wrong one has a cost, such as lost trust. It never blocks the story.
- **Trust:** each companion trusts you more or less depending on what you do. It changes what they tell you and is shown in words, not numbers.
- **Death is respected.** Every scene that uses a companion has a version for when they are dead. Every clue essential to the plot can be found at least two ways, one of which needs nobody alive.
- **Everyone dead** is a valid state. The episode can be finished alone.

## Fights

### Turn

- You have Health and 3 Stamina each turn. Unspent Stamina is lost.
- The enemy's next move is always shown: what it is, who it targets and how much damage it will do.
- You use any skills you can afford, then tap **End turn**. The companion acts, then the enemy.
- A log keeps everything both sides do in a fight, how each number was reached, and why something didn't work. It can be read during the fight and straight after.
- Damage is exact, with no hidden dice and no misses. The variety comes from who you are fighting and what they do. **(my call: with permanent losses, every risk should be visible)**

### Skills

- You bring 5 skills and can change them whenever you are at the coach.
- Skills set each other up. Example: **Trip** (1) leaves the target Prone; **Execute** (2) does triple damage to a Prone target.
- Skills level up by being used, change at levels 3 and 6, and can be merged. See `2026-12-31-skills-that-grow-design.md`.
- Conditions: Prone, Bleeding, Burning, Exposed, Rotting, Sapped, Dread.
- Episode 1 has 32 skills in four schools of eight, and 3 more taken from major enemies:
  - **Butcher:** knock down, open wounds, finish.
  - **Lantern:** burn, expose, stop enemy moves.
  - **Grave:** rot, delay, profit from death.
  - **Marrow:** spend your own Health for large effects.

### Levels: the Tally

- The levelling System is called **the Tally**. It writes its notices on your skin.
- Levels 1-8 in episode 1. Each level gives Health and a choice of one skill from three.
- At level 5 you choose a class from the two schools you have used most. A class adds a passive ability and opens new dialogue.
- Three gear slots: weapon, coat, charm. About 15 items, each changing how you play as well as adding numbers.
- Levelling never carries a cost or a trick penalty.

### Companions

- One companion can come with you at each stop. Each has their own Health and one ability that supports a style of play.
- Enemies can target them, and the display says so. You can protect them.
- At zero Health they die, permanently, in any fight.
- Going alone keeps them safe but loses their help.

### When you fall

- You always wake up at the coach with full Health. There is no game over, and the story carries on past the fight you lost.
- You take a lasting wound, chosen by what beat you. A wound is a permanent drawback with a small upside, such as less Health but stronger Marrow skills. **(my call: a wound with no upside would make each loss lead to the next)**
- The companion with you covers your escape. They survive only if they can withstand the enemy's next shown move; otherwise they die. You can see this before it happens.
- Losing a major fight also sends the story down a different path.
- There are at most four wounds. After that, a defeat costs a piece of gear, or nothing more if you have none left.

### Ordinary fights and hunting

- Built from 10 creatures, 8 traits and 5 places. Traits change behaviour, for example "splits when cut" or "wears someone's face". Combinations that would be unfair are excluded.
- Around 8 come up along the route. At each stop you may also **leave the lamplight** to hunt for more.
- Health carries over between fights. Resting restores you and your companions fully. You can rest once per stop, and always before a major fight. This limits hunting without a fixed cap.
- Hunting gives less experience once you are above the area's level.

### Major fights

Three in episode 1, each with its own behaviour, drawing and separate story outcomes for winning and losing. At least one can be ended without killing.

### Balance targets

Checked by thousands of automatically played episodes:

- A sensible player wins 85-95% of ordinary fights and 70-80% of major ones.
- A typical first playthrough loses none to two companions.
- No skill matches or beats another in every way at the same cost, and none is right or wrong nearly every time. Each school can finish the episode.
- Every playthrough reaches the end, including ones that lose every fight.

## Look and comfort

- Black background, bone-white text and drawings, and red only for blood, danger and the Tally.
- Drawings are high-contrast woodcut-style pictures, drawn ahead of time by code in `tools/art`: 10 creatures, 3 major enemies, 4 companions, and about 8 places.
- No shaking, flashing, scrolling backgrounds or moving text. Changes are short fades, and can be turned off.
- Large type by default, with four sizes. Buttons are large enough to hit on a bumpy road.
- Ending a turn that would let someone die asks for confirmation, so a bump cannot kill a companion. **(my call)**
- **Read aloud** uses the phone's own voice and can be started from any scene. It is hidden if the phone has no voice available offline.

## Saving

- Saves after every tap, including mid-fight. Closing the app never undoes anything.
- One playthrough at a time. Starting again needs a clear confirmation.
- Settings include **Save a backup file** and **Restore**, in case the phone is replaced or clears its storage. It could be used to cheat; losing months of progress would be worse. **(my call)**
- The save has a version number, so later episodes can upgrade it.

## How it is made (my calls)

- A web app in plain HTML, CSS and JavaScript with no build step, installed to the home screen. Fonts and pictures are included, and everything is stored on the phone on first opening.
- Published free with GitHub Pages from this repository. The player has to turn Pages on once. The repository is public, so anyone who looks can read the story files.
- The rules, story engine, screens and content are kept apart. The rules run without a screen, which is what makes automatic playthroughs possible.
- Fight variety comes from a random seed kept in the save, so reopening the app cannot reroll a fight.

## Testing

- Rules: each skill, condition, trait and defeat outcome.
- Story: every link leads somewhere, every fact checked is set somewhere, and every scene works with any set of companions dead.
- Whole game: automatic playthroughs against the balance targets.
- On screen: played in a real browser at phone size, including offline, closed and reopened mid-fight, and at the largest text size.
- Real reading time and motion comfort can only be judged by the player, on a drive.

## Left to the builder

Exact numbers, the full skill, item and trait lists (within the counts above), file layout, scene wording within the story bible, and the drawings' details.

## Episode two

Six episodes are planned. Episode 2 was added on the same engine, as the player asked.

- A finished episode-one save goes straight on into it, whoever is alive and whatever was found. Anybody can be dead, including everybody.
- About the same size as the first: 5,900 words read and 12-13 fights, with 10 clues and one thing to put to somebody.
- Levels go up to 14. At level 10 the class gets the second half of its name, one of two for each class.
- Skills go up to level 12, with choices at 3, 6, 9 and 12.
- Two more skills in each school from level 8, three more taken from major enemies, six more secret pairs and seven more items.
- Six more ordinary creatures, two more traits, three more places and three more major enemies. None of them appears before level 7.
- "You can't fall" works three times in one fight (my call). Without a limit, a fight could be made to last for ever.
- Balance targets are the same: a careful player wins about 97% of ordinary fights and about 80% of major ones.

## Episodes three to six

All six episodes are built, and the story ends. The player asked for all of them together.

- Each carries straight on from the save before it, whoever is alive. Anybody can be dead, including everybody, and there's always a way to finish.
- Each has three major enemies, about 12 fights and 4,000 to 5,000 words, and never more than 240 words between one tap that matters and the next.
- There are four endings. Which ones are open depends on what was found, who's left and what they think of you. The last page names the one you got, and doesn't describe the others.
- Levels go up to 30.
- In all: 70 skills, 40 secret pairs, 42 items, 60 clues, 32 ordinary creatures, 14 traits, 20 places and 18 major enemies.
- An enemy that has been stopped from acting can't be stopped again for three turns (my call). Without a limit, two skills together could stop one for ever.
- Balance, from 12 automatic games of the last episode for each kind of player: a careful one wins 100% of ordinary fights and 89% of major ones, and a careless one 74% and 61%.
