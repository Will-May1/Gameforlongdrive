# The Last Coach

A grim horror story for a phone or a computer, made for long car journeys. You wake on a coach at night with no idea who you are, and it doesn't stop where you'd like it to.

All six episodes are here, and each takes roughly an hour. The story finishes, in one of four ways. Half of it is story, half is turn-based fights. Finish one episode and the next carries on from the same save. It works with no signal and saves after everything you do. On a phone it's played in portrait with one hand. On a computer the picture sits beside the words, and you can play with the mouse or the keyboard.

**Spoilers:** if you want to play it, don't read `docs/story`, `js/story` or `js/data`.

## Put it on your phone

1. On GitHub, open this repository's **Settings**, then **Pages**.
2. Under "Build and deployment", choose **Deploy from a branch**. Pick the branch the game is on, leave the folder as `/ (root)`, and press **Save**.
3. After a minute or two the page shows the game's address. Open it on your phone.
4. Add it to your home screen:
   - iPhone: in Safari, tap Share, then **Add to Home Screen**.
   - Android: in Chrome, tap the menu, then **Add to Home screen** or **Install app**.
5. Open it **from the new icon** while you still have a signal, and wait for "Ready to play with no signal". On an iPhone the icon keeps its own copy and its own save, separate from Safari's.

## Install it as an Android app

`the-last-coach.apk` is the whole game as an ordinary Android app, for Android 8 and later. It needs no internet connection. Open the file on the phone, and let the app you opened it from install apps when Android asks. It keeps its own save, apart from the browser's. Backup files move between them.

To build it, on Ubuntu: `apt install aapt apksigner zipalign dalvik-exchange libandroid-23-java default-jdk`, then `KEY=key.p12 KEY_PASS=password android/build.sh`. An update only installs over the old one if it's signed with the same key. The key isn't in this repository, and mustn't be.

## Play it on a computer

There are two ways, and both work with no internet connection.

- **The one-file copy.** The whole game is in `the-last-coach.html`. Keep it anywhere and double-click it. It opens in your browser. Run `npm run onefile` to make a new one in `dist`.
- **The same address as the phone.** Open it in Chrome or Edge and wait for "Ready to play with no internet connection". To give it its own window, use **Install** in the address bar or the browser's menu.

The keys are shown on the screen:

| Key | What it does |
| --- | --- |
| Space or Enter | Read on |
| 1 to 9 | Choose, or use a skill |
| E | End your turn |
| A and S | What your companion can do, and stepping in front of them |
| L and J | The log of a fight, and your journal |
| Up and Down | Scroll |
| Esc | Settings, or close what is open |
| F | Full screen |

A phone and a computer each keep their own save. To move your game across, save a backup file in Settings on one, send it to yourself, and restore it on the other. The one-file copy and the web address also keep separate saves.

## Sound

There's music, and sounds for places and for what you do. Both start at the first tap, and each can be set to Off, Low or Full in Settings. The music is written as you play, so it doesn't loop. Every sound was made for this game by `tools/sound/render.py`, and nothing in it comes from anywhere else.

## Your save

There is one save, and no undo. Settings has a button to save a backup file and another to restore one. If you delete the icon or clear the browser's data, the save goes too.

## Working on it

There is no build step and nothing to install to run it. The tests need Node 22, and the browser tests need Playwright.

| Command | What it does |
| --- | --- |
| `npm run serve` | Runs the game at http://localhost:8080 |
| `npm run onefile` | Puts the whole game in one page, `dist/the-last-coach.html` |
| `npm run stamp` | Updates the offline file list. Run it after changing any file, or phones keep the old version |
| `npm test` | Tests the rules, story and saves |
| `npm run test:browser` | Plays all six episodes in a phone-sized browser, and one at three computer sizes from the keyboard alone |
| `npm run simulate -- 100` | Plays hundreds of games to check how hard the fights are. Put `EPISODE=6` in front to play on through episode six, and `SAVES=folder` to keep where each game got to, so the next episode can start from there |
| `npm run balance -- 40` | Finds skills that are always or never worth using |
| `python3 tools/art/render.py` | Draws the pictures again (needs numpy and Pillow) |
| `python3 tools/sound/render.py` | Makes the sounds again (needs numpy and ffmpeg). Add names to make only those |

The fonts are Grenze Gotisch, Vollkorn and, for the plain setting, Atkinson Hyperlegible Next, all under the SIL Open Font License. Their licences are in `fonts`.
