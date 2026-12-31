# The Last Coach, Episode One: Implementation Plan

> **For agentic workers:** executed inline with superpowers:executing-plans. No story secrets in this file or in commit messages.

**Goal:** One complete, offline, phone-sized horror RPG episode of about an hour.

**Architecture:** A headless game (`js/game.js`) holds one JSON state and exposes `actions(state)` and `act(state, action)`. The interface only draws `state` and sends actions, so automatic players drive exactly what a person does. Story is written in a small script format, compiled to a flat list of operations; fights are data plus pure functions with a seeded random source stored in the state.

**Tech Stack:** Plain HTML, CSS, ES modules, service worker. Node's built-in test runner. Pictures are rendered ahead of time by a Python/numpy script.

**Spec:** `docs/superpowers/specs/2026-12-31-the-last-coach-design.md`, `docs/story/SPOILERS-story-bible.md`

## Global Constraints

- Works with no signal after the first opening. No outside requests at all.
- Portrait phone, one-handed. Touch targets at least 48px. Four text sizes.
- No shaking, flashing or moving backgrounds. Fades can be turned off.
- Damage is exact and shown beforehand. No hidden dice in a fight.
- Saves after every action. Reopening never rerolls or undoes.
- Black, bone, one red. Red only for blood, danger and the Tally.
- Levelling never costs anything.

## Files

| File | Responsibility |
|---|---|
| `js/rules/rng.js` | Seeded random numbers, state kept in the save |
| `js/rules/mods.js` | Adds up everything that changes the numbers (gear, wounds, class, place) |
| `js/rules/fight.js` | Turns, hits, conditions, forecasts, defeat |
| `js/rules/progress.js` | Experience, levels, skill offers, classes, loot, wounds |
| `js/rules/encounter.js` | Builds ordinary fights from creatures, traits, places |
| `js/data/*.js` | Skills, creatures, traits, places, items, wounds, companions, classes |
| `js/story/compile.js` | Script text to operations; conditions |
| `js/story/ep1/*.js` | The episode's script |
| `js/game.js` | State, screens, `actions`, `act` |
| `js/save.js` | Storage, versions, backup file |
| `js/ui/*.js`, `js/main.js` | Drawing the screens, read aloud, settings |
| `css/style.css`, `fonts/`, `art/`, `icons/` | Look |
| `sw.js`, `manifest.webmanifest`, `index.html` | Install and offline |
| `tools/art/render.py` | Makes the pictures |
| `tools/simulate.js` | Automatic playthroughs and balance report |

## Key interfaces

- `newGame(seed) -> state`; `actions(state) -> Action[]`; `act(state, action) -> state` (changes and returns `state`; throws on an action that is not available)
- `state.screen.type`: `story | coach | fight | result | level | class | confront | end`
- `state.party[id] = {alive, hp, maxHp, trust}`; `state.with = id | null`
- `startFight(state, spec)`, `useSkill(state, id)`, `useAbility(state)`, `stepIn(state)`, `endTurn(state)`, `forecast(state) -> {youFall, compDies, compDiesCovering}`
- `mods(state) -> {strike, brace, bleed, burn, rot, ...}` all numbers, 0 by default
- `compile(text) -> {scenes, ops}`; `check(expr, state) -> boolean`

## Review Focus

1. App closed in the middle of a fight, a level choice or a page: reopens at the same point. (Task 4)
2. All four companions dead before a scene that needs them: the story still reads properly and finishes. (Task 5)
3. Double taps and bumps: one tap never does two things, and a fatal end of turn asks first. (Task 6)
4. Storage refused or full, or a damaged save or backup file: a clear message, and the good save is kept. (Task 6)
5. Largest text on the smallest phone (320x568): every button can still be reached. (Task 6)

## Tasks

### Task 1: Fight rules
Files: `js/rules/{rng,mods,fight}.js`, `js/data/{skills,creatures,items,wounds,companions,classes}.js`, `test/fight.test.js`
- [ ] Tests: exact hit numbers; each condition's effect and how it ends; each of 24 skills changes what its description says; one use per turn; enemy move shown equals damage taken; forecast equals what then happens; companion dies at 0 and stays dead; covering rule on defeat.
- [ ] Implement, pass, commit.

### Task 2: Progress and encounters
Files: `js/rules/{progress,encounter}.js`, `test/progress.test.js`
- [ ] Tests: levels 1-8 with a choice of 3 unlearned skills each time; class at 5 from the two most-used schools; no duplicate items; at most 4 wounds, then gear, then nothing; banned creature and trait pairs never appear in 5,000 rolls; same seed gives same fight.
- [ ] Implement, pass, commit.

### Task 3: Story format
Files: `js/story/compile.js`, `test/story.test.js`
- [ ] Tests: pages, choices, conditions with `&`, `|`, `!`, nested blocks, once-only choices, unknown commands and missing targets raise errors that name the line.
- [ ] Implement, pass, commit.

### Task 4: The game without a screen
Files: `js/game.js`, `test/game.test.js`
- [ ] Tests: `act` rejects unavailable actions; saving to JSON and back after every action of a full playthrough gives the same result; one rest per stop; rest always given before a major fight; full health on waking after defeat.
- [ ] Implement, pass, commit.

### Task 5: Episode one and balance
Files: `js/story/ep1/*.js`, `tools/simulate.js`, `test/episode.test.js`
- [ ] Tests: every target exists; every flag checked is set somewhere; every scene is reached by some playthrough; 10 clues, essential ones obtainable with nobody alive; all 16 combinations of dead companions finish; no more than 220 words between two decisions; playthroughs that lose every fight finish.
- [ ] Simulate and tune to the spec's balance targets, commit.

### Task 6: Interface, pictures, offline
Files: `index.html`, `css`, `js/ui`, `js/main.js`, `js/save.js`, `sw.js`, `manifest.webmanifest`, `tools/art/render.py`, `test/save.test.js`, `test/browser.test.mjs`
- [ ] Browser tests at 390x844 and 320x568 (largest text): play a whole episode by tapping; reload mid-fight; go offline and reload; double tap; confirm before a death; damaged backup refused.
- [ ] Look at every screen and picture, fix, commit.

### Task 7: Review and hand over
- [ ] Review the whole branch once, fix what matters, README with how to turn on GitHub Pages and install, push.
