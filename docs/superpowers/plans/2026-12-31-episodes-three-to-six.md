# The Last Coach, Episodes Three to Six: Implementation Plan

> Executed inline, one episode at a time. No story secrets in this file or in commit messages. They are in `docs/story/SPOILERS-story-bible.md`.

**Goal:** Four more full episodes of about an hour each, so the whole story can be played from the first scene to one of its endings, from any existing save.

**Architecture:** As episode two: each is an entry in `js/story/index.js`, one set of scene names. The rules for levels 15 to 30 go in once, before episode three, with one save upgrade (version 4). Then each episode is story, creatures, pictures, tests and balance.

**Spec:** `docs/superpowers/specs/2026-12-31-the-last-coach-design.md`

## Global constraints

As episodes one and two: offline, portrait, 48px targets, four text sizes, no movement, exact numbers, everything in the log, no more than 240 words between decisions, no skill strictly better than another at the same cost. Plus:

- Any finished episode-two save, and every older save in `test/saves/`, plays on to an ending.
- Episodes one and two play exactly as they did.
- Every scene reads properly with any set of companions dead.
- Every ending can be reached with everybody dead.

## Size

| | So far | Each episode adds | At the end |
|---|---|---|---|
| Major fights | 6 | 3 | 18 |
| Creatures | 16 | 4 | 32 |
| Traits | 10 | 1 | 14 |
| Places | 8 | 3 | 20 |
| Skills | 46 | 6 | 70 |
| Secret merges | 24 | 4 | 40 |
| Items | 22 | 5 | 42 |
| Things to find out | 20 | 10 | 60 |
| Level cap | 14 | 18, 22, 26, 30 | 30 |

And once each: skill levels 13 to 20 with choices at 15 and 18; a third class step at level 15 and a fourth at 25; four skills in one merge from level 20; each companion's ability can improve once, through the story.

## Review focus

1. A save finished before this version, at any level, with any wounds and merges. (Task 1)
2. Long lists on a small phone: sixty things found out, thirty skills. (Task 1)
3. Somebody lost in one episode and met again in another. (Tasks 2 to 5)
4. Fights at level 30 that never end, or end in two turns. (Tasks 2 to 5)
5. The last screen of the last episode: nothing after it, nothing lost by closing it. (Task 5)

## Tasks

1. **Rules.** `TOPS`, `STEPS` (level, state key, offers), skill levels to 20, `partsFor(state)`, abilities that grow and improve, `SAVE_VERSION` 4 with `fromThird`, clues grouped by episode when confronting somebody, simulator that starts from the end of the episode before. Tests: `test/progress.test.js`, `test/skills.test.js`, `test/save.test.js`, `test/fight.test.js`.
2. **Episode three.** 3. **Episode four.** 4. **Episode five.** Each: script, conversations, three major-fight mechanics, creatures, items, skills, pictures. One shared set of tests, `test/later.js`, run for every episode from three on by its own `test/episodeN.test.js`: everything mentioned exists, every scene reached, any set of dead companions, losing everything, reading length. Then balance, read through, commit, push.
5. **Episode six.** As above, with the endings and the last screen. Every ending reached in a test.
6. **Finish.** Whole story played in the browser at both sizes; README, design, threads table, try-out copy.
