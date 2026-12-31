# The Last Coach

A grim horror story for a phone, made for long car journeys. You wake on a coach at night with no idea who you are, and it doesn't stop where you'd like it to.

All six episodes are here, and each takes roughly an hour. The story finishes, in one of four ways. Half of it is story, half is turn-based fights. Finish one episode and the next carries on from the same save. It works with no signal, saves after every tap, and is played in portrait with one hand.

**Spoilers:** if you want to play it, don't read `docs/story`, `js/story` or `js/data`.

## Put it on your phone

1. On GitHub, open this repository's **Settings**, then **Pages**.
2. Under "Build and deployment", choose **Deploy from a branch**. Pick the branch the game is on, leave the folder as `/ (root)`, and press **Save**.
3. After a minute or two the page shows the game's address. Open it on your phone.
4. Add it to your home screen:
   - iPhone: in Safari, tap Share, then **Add to Home Screen**.
   - Android: in Chrome, tap the menu, then **Add to Home screen** or **Install app**.
5. Open it **from the new icon** while you still have a signal, and wait for "Ready to play with no signal". On an iPhone the icon keeps its own copy and its own save, separate from Safari's.

## Your save

There is one save, and no undo. Settings has a button to save a backup file and another to restore one. If you delete the icon or clear the browser's data, the save goes too.

## Working on it

There is no build step and nothing to install to run it. The tests need Node 22, and the browser tests need Playwright.

| Command | What it does |
| --- | --- |
| `npm run serve` | Runs the game at http://localhost:8080 |
| `npm run stamp` | Updates the offline file list. Run it after changing any file, or phones keep the old version |
| `npm test` | Tests the rules, story and saves |
| `npm run test:browser` | Plays all six episodes in a phone-sized browser |
| `npm run simulate -- 100` | Plays hundreds of games to check how hard the fights are. Put `EPISODE=6` in front to play on through episode six, and `SAVES=folder` to keep where each game got to, so the next episode can start from there |
| `npm run balance -- 40` | Finds skills that are always or never worth using |
| `python3 tools/art/render.py` | Draws the pictures again (needs numpy and Pillow) |

The fonts are Grenze Gotisch and Vollkorn, both under the SIL Open Font License. Their licences are in `fonts`.
