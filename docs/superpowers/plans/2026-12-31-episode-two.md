# The Last Coach, Episode Two: Implementation Plan

> Executed inline. No story secrets in this file or in commit messages. They are in `docs/story/SPOILERS-story-bible.md`.

**Goal:** A second full episode of about an hour that carries on from any finished episode-one save, whoever is alive in it.

**Architecture:** Episodes are entries in `js/story/index.js`: `{ n, title, start, scenes }`. All scenes share one namespace. The end screen offers the next episode if there is one. Everything new that episode one mustn't see is marked with the episode or level it starts from.

**Spec:** `docs/superpowers/specs/2026-12-31-the-last-coach-design.md`

## Global constraints

As episode one: offline, portrait, 48px targets, four text sizes, no movement, exact numbers, no more than 240 words between decisions. Plus:

- Finished episode-one saves, including the ones made before this version, continue without starting again.
- Episode one plays exactly as it did: same creatures, items, traits, skills offered and level cap.
- Every scene reads properly with any set of companions dead.

## Size

| | Episode one | Added |
|---|---|---|
| Stops and major fights | 3 | 3 |
| Creatures | 10 | 6 |
| Traits | 8 | 2 |
| Places | 5 | 3 |
| Skills | 35 | 11 |
| Secret merges | 18 | 6 |
| Items | 15 | 7 |
| Things to find out | 10 | 10 |
| Levels | 1-8 | 9-14, with a second class choice at 10 |
| Skill levels | 1-8 | 9-12, with choices at 9 and 12 |

## Review focus

1. A save finished before this version: opens, shows the way on, and plays to the end of episode two. (Task 2)
2. Everybody dead on arrival, or dying part way through. (Task 3)
3. A companion who joins part way: never listed, mourned or counted before then. (Task 2)
4. Level caps: somebody at the old cap with no experience banked goes on gaining. (Task 1)
5. Largest text on the smallest phone, with the longer lists of clues and skills. (Task 5)

## Tasks

1. **Rules.** Level cap by episode, `state.vow` at level 10, skill levels to 12, new item and trait effects, three major-fight mechanics (`weighs`, `order`, `carry`), each shown in the numbers and the log. Tests in `test/fight.test.js`, `test/progress.test.js`, `test/skills.test.js`.
2. **Episodes.** `js/story/index.js`, `{do: 'episode'}` from the end screen, save version 3, script commands `join`, `revive`, `mend`, `blame`. Tests in `test/save.test.js`, `test/game.test.js`.
3. **Story.** `js/story/ep2/*.js`. Tests in `test/episode.test.js` run for both episodes: everything mentioned exists, every scene reached, any set of dead companions, losing everything, reading length.
4. **Pictures.** 9 creatures, 2 people, 6 scenes.
5. **Screens.** End, title, journal by episode, confrontations, second class choice. Browser run of both episodes at both sizes.
6. **Balance.** Ordinary fights won about 95%, major about 80%, by the typical player; no skill always or never used.
