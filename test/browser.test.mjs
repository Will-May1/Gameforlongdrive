// Plays the real thing in a phone-sized browser. npm run test:browser
import test, { before, after, describe } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readdirSync } from 'node:fs';
import { readFile, writeFile, mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { createRequire } from 'node:module';
import { extname } from 'node:path';
import { arrival, arriveAfter } from '../tools/simulate.js';
import { writeSave } from '../js/save.js';
import { EPISODES, PLANNED } from '../js/story/index.js';
import { oneFile } from '../tools/onefile.js';
const { chromium } = createRequire(import.meta.url)('playwright');

const ROOT = new URL('..', import.meta.url).pathname;
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.woff2': 'font/woff2', '.mp3': 'audio/mpeg', '.webmanifest': 'application/manifest+json' };
// Served from a folder, as GitHub Pages does.
const serve = () => new Promise((done) => {
  const s = createServer(async (q, r) => {
    let p = decodeURIComponent(q.url.split('?')[0]).replace(/^\/Gameforlongdrive/, '');
    if (p.endsWith('/')) p += 'index.html';
    try { const b = await readFile(ROOT + p); r.writeHead(200, { 'content-type': TYPES[extname(p)] || 'text/plain' }); r.end(b); } catch { r.writeHead(404); r.end(); }
  }).listen(0, () => done({ url: `http://localhost:${s.address().port}/Gameforlongdrive/`, stop: () => { s.closeAllConnections(); s.close(); } }));
});

let browser;
let site;
before(async () => { [browser, site] = await Promise.all([chromium.launch(), serve()]); });
after(async () => { await browser.close(); site.stop(); });

async function open({ width = 390, height = 844, size = 1, plain = false, setup, url = site.url, workers = 'block', touch = true } = {}) {
  const context = await browser.newContext({ viewport: { width, height }, hasTouch: touch, serviceWorkers: workers });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.setDefaultTimeout(8000);
  // Lets a test skip the moment after each tap when the game ignores another one.
  await page.addInitScript(() => { const now = performance.now.bind(performance); let skip = 0; performance.now = () => now() + skip; window.later = () => { skip += 500; }; });
  // Not for a page opened from a folder: writing this early there can hide what the page writes later.
  if (!url.startsWith('file:')) await page.addInitScript(([s, p]) => { try { if (!localStorage.getItem('last-coach.settings')) localStorage.setItem('last-coach.settings', JSON.stringify({ size: s, plain: p, fades: false })); } catch { /* blocked */ } }, [size, plain]);
  if (setup) await page.addInitScript(setup);
  await page.goto(url);
  await page.waitForSelector('#app .screen');
  const tap = async (sel) => { await page.waitForSelector(sel); await page.evaluate(() => window.later()); await page.locator(sel).first().click(); };
  const saved = () => page.evaluate(() => JSON.parse(localStorage.getItem('last-coach.save')).state);
  return { context, page, errors, tap, saved };
}

// Things that must be true of every screen.
const LOOK = () => {
  const scr = document.querySelector('#over:not([hidden])') || document.querySelector('#app .screen');
  const bad = [];
  if (document.documentElement.scrollWidth > innerWidth) bad.push('the page is wider than the phone');
  for (const el of scr.querySelectorAll('button, h1, h2, p, .intent, .side')) {
    const r = el.getBoundingClientRect();
    if (!r.width) continue;
    if (r.left < -1 || r.right > innerWidth + 1) bad.push(`off the side: ${el.textContent.slice(0, 40)}`);
    if (el.scrollWidth > el.clientWidth + 2 && getComputedStyle(el).display !== 'inline') bad.push(`cut off: ${el.textContent.slice(0, 40)}`);
    if (el.tagName === 'BUTTON' && r.height < 47.5) bad.push(`too small to tap: ${el.textContent.slice(0, 40)} ${r.height}`);
  }
  for (const b of scr.querySelectorAll('.foot .main')) {
    const r = b.getBoundingClientRect();
    if (!document.querySelector('.story') && r.bottom > innerHeight + 1) bad.push(`below the screen: ${b.textContent}`);
  }
  for (const m of scr.querySelectorAll('svg.strokes')) if (m.getBoundingClientRect().right > innerWidth + 1) bad.push('tally marks off the side');
  for (const i of scr.querySelectorAll('img')) if (i.complete && !i.naturalWidth) bad.push(`missing picture ${i.src}`);
  if (/undefined|NaN|\[object|null/.test(scr.textContent)) bad.push(`odd text: ${scr.textContent.match(/.{0,40}(undefined|NaN|\[object|null).{0,20}/)[0]}`);
  return { bad, kind: scr.className.split(' ')[1], doable: [...scr.querySelectorAll('[data-do]:not([disabled])')].map((b) => b.dataset.do) };
};

// Scrolls to a button, makes sure a finger would hit it and nothing else, and presses it.
const PRESS = (name) => {
  window.later();
  const b = document.querySelector(`#app [data-do="${name}"]`);
  // What's from earlier episodes is folded away.
  if (b.closest('details')) b.closest('details').open = true;
  b.scrollIntoView({ block: 'nearest' });
  const r = b.getBoundingClientRect();
  const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
  if (!b.contains(hit)) return `can't be reached: ${b.textContent.slice(0, 40)}`;
  b.click();
  return document.querySelector('#over').hidden ? null : 'asked';
};

// Starts from a save, as if it had been on the phone all along.
const having = (state) => ({ content: `if (!localStorage.getItem('last-coach.save')) localStorage.setItem('last-coach.save', ${JSON.stringify(writeSave(state))});` });

// Taps its way to the end like a person would, choosing with a fixed sequence.
async function playThrough(opts, pickSeed, last = 1) {
  const g = await open(opts);
  const { page, tap, errors } = g;
  let r = pickSeed;
  const roll = (n) => { r = (r * 1103515245 + 12345) % 2147483648; return Math.floor((r / 2147483648) * n); };
  await page.evaluate((n) => { Math.random = () => n; }, (pickSeed % 97) / 97);
  if (opts.setup) assert.match(await page.textContent('[data-do=continue]'), /Go on to episode (two|three|four|five|six)/);
  await tap(opts.setup ? '[data-do=continue]' : '[data-do=new]');
  const seen = {};
  for (let i = 0; i < 2500 * last; i++) {
    const { bad, kind, doable } = await page.evaluate(LOOK);
    assert.deepEqual(bad, [], `on the ${kind} screen (tap ${i})`);
    seen[kind] = (seen[kind] || 0) + 1;
    const more = kind === 'end' && doable.includes('episode');
    if (kind === 'end' && !(more && last > 1 && (seen.episodes || 1) < 2)) { assert.deepEqual(errors, []); return { ...g, seen }; }
    let go = doable.filter((d) => !['journal', 'settings', 'speak', 'you', 'log', 'open-merge'].includes(d));
    if (more) { go = ['episode']; seen.episodes = (seen.episodes || 1) + 1; }
    if (kind === 'fight') { const s = go.filter((d) => d !== 'end'); go = s.length ? [s[s.length - 1 - roll(Math.min(3, s.length))]] : ['end']; }
    if (kind === 'coach') go = go.includes('rest') ? ['rest'] : roll(3) ? ['leave'] : go;
    const after = await page.evaluate(PRESS, go[roll(go.length)]);
    if (after && after !== 'asked') assert.fail(after);
    if (after === 'asked') {
      assert.deepEqual((await page.evaluate(LOOK)).bad, []);
      const was = await g.saved();
      await tap('#over [data-do=yes]');
      const now = await g.saved();
      assert.ok(now.screen.type !== 'fight' || now.fight.turn > was.fight.turn, 'the turn ends after saying yes');
      seen.warned = (seen.warned || 0) + 1;
    }
  }
  throw new Error(`never reached the end: ${JSON.stringify(seen)}`);
}

describe('in a browser', { concurrency: 3 }, () => {
  test('the whole episode plays on a small phone with the largest text', async () => {
    const { seen, context } = await playThrough({ width: 320, height: 568, size: 3 }, 11);
    for (const k of ['story', 'fight', 'result', 'level', 'grow', 'coach', 'end']) assert.ok(seen[k], `saw a ${k} screen`);
    await context.close();
  });
  test('an episode plays in the plain font, on a small phone with the largest text', async () => {
    const { page, seen, context } = await playThrough({ width: 320, height: 568, size: 3, plain: true, setup: having(arriveAfter(6, 3)) }, 6, 4);
    for (const k of ['story', 'fight', 'result', 'coach', 'confront', 'end']) assert.ok(seen[k], `saw a ${k} screen`);
    assert.match(await page.evaluate(() => getComputedStyle(document.body).fontFamily), /^Atkinson/);
    await context.close();
  });
  test('the whole episode plays on an ordinary phone', async () => {
    const { page, tap, context, seen } = await playThrough({}, 5);
    assert.ok(seen.warned, 'was warned before somebody fell');
    await tap('[data-do=title]');
    assert.match(await page.textContent('#app'), /Go on to episode two/);
    await context.close();
  });
  // Each of the others, from a state somebody might have finished the one before in.
  const WORD = ['', 'one', 'two', 'three', 'four', 'five', 'six'];
  for (const { n } of EPISODES.slice(1)) for (const [name, seed, size] of [['a small phone with the largest text', 4, { width: 320, height: 568, size: 3 }], ['an ordinary phone', 9, {}]]) {
    test(`episode ${WORD[n]} plays from a finished episode ${WORD[n - 1]}, on ${name}`, async () => {
      const { page, tap, context, seen } = await playThrough({ ...size, setup: having(n === 2 ? arrival(seed) : arriveAfter(seed, n - 1)) }, seed, n);
      for (const k of ['story', 'fight', 'result', 'coach', 'confront', 'end']) assert.ok(seen[k], `saw a ${k} screen: ${JSON.stringify(seen)}`);
      assert.equal(seen.episodes, 2);
      if (n < PLANNED) assert.match(await page.textContent('#app'), new RegExp(`The end of episode ${WORD[n]}`));
      else assert.match(await page.textContent('#app'), /That's the end of The Last Coach. It has four endings/);
      await tap('[data-do=title]');
      assert.match(await page.textContent('#app'), n < EPISODES.length ? new RegExp(`Go on to episode ${WORD[n + 1]}`) : /See how it ended/);
      await context.close();
    });
  }

  // On a computer: the wide layout, from the keyboard and with a mouse.
  for (const [name, seed, size] of [['a laptop', 9, { width: 1366, height: 768 }], ['a big screen', 4, { width: 1920, height: 1080 }], ['a small window with the largest text', 6, { width: 1000, height: 620, size: 3 }]]) {
    test(`an episode plays from the keyboard alone, on ${name}`, async () => {
      const g = await open({ ...size, touch: false, setup: having(arriveAfter(seed, 2)) });
      const press = async (k) => { await g.page.evaluate(() => window.later()); await g.page.keyboard.press(k); };
      await press('Space');
      await press('Space');
      const seen = {};
      let r = seed;
      const roll = (n) => { r = (r * 1103515245 + 12345) % 2147483648; return Math.floor((r / 2147483648) * n); };
      for (let i = 0; i < 3000; i++) {
        const { bad, kind } = await g.page.evaluate(LOOK);
        assert.deepEqual(bad, [], `on the ${kind} screen (key ${i})`);
        const at = await g.page.evaluate(() => ({ asked: !document.querySelector('#over').hidden, keys: [...document.querySelectorAll('#app [data-key]:not([disabled])')].map((b) => b.dataset.key), shown: getComputedStyle(document.querySelector('#app kbd')).display !== 'none', beside: (() => { const p = document.querySelector('.picture:not(.none)'); const b = document.querySelector('#app .body'); return !p || p.getBoundingClientRect().right <= b.getBoundingClientRect().left + 1; })() }));
        assert.ok(at.shown, 'the keys are shown');
        assert.ok(at.beside, 'the picture is beside the words');
        if (at.asked) { await press('y'); continue; }
        seen[kind] = (seen[kind] || 0) + 1;
        if (kind === 'end') break;
        const nums = at.keys.filter((k) => /[1-9]/.test(k));
        const was = await g.page.textContent('#app');
        await press(kind === 'fight' ? nums.at(-1) || 'e' : at.keys.includes(' ') ? 'Space' : nums[roll(nums.length)] || 'Space');
        if (kind !== 'fight') assert.notEqual(await g.page.textContent('#app'), was, `the key did something on the ${kind} screen`);
      }
      for (const k of ['story', 'fight', 'result', 'coach', 'confront', 'end']) assert.ok(seen[k], `saw a ${k} screen: ${JSON.stringify(seen)}`);
      assert.deepEqual(g.errors, []);
      await g.context.close();
    });
  }

  test('on a computer the keys open, close, scroll and refuse', async () => {
    const g = await open({ width: 1366, height: 768, touch: false });
    const press = async (k) => { await g.page.evaluate(() => window.later()); await g.page.keyboard.press(k); };
    const sheet = () => g.page.locator('#over:not([hidden])').count();
    assert.match(await g.page.textContent('#app'), /internet connection|this computer/);
    await press('Space');
    assert.ok((await g.saved()).screen.type === 'story', 'space begins a new game');
    await press('Escape');
    assert.equal(await sheet(), 1);
    assert.match(await g.page.textContent('#over'), /On a computer/);
    const top = () => g.page.evaluate(() => document.querySelector('#over .body').scrollTop);
    await press('ArrowDown');
    assert.ok(await top() > 0);
    await press('Escape');
    assert.equal(await sheet(), 0);
    await press('j');
    assert.match(await g.page.textContent('#over'), /What you know/);
    // The dark round a sheet closes it, but a question waits.
    await g.page.evaluate(() => window.later());
    await g.page.mouse.click(8, 400);
    assert.equal(await sheet(), 0);
    const save = await g.saved();
    await g.page.reload();
    await press('n');
    await g.page.evaluate(() => window.later());
    await g.page.mouse.click(8, 400);
    assert.equal(await sheet(), 1);
    await press('Enter');
    assert.equal(await sheet(), 0);
    assert.deepEqual(await g.saved(), save, 'Enter refuses');
    assert.deepEqual(g.errors, []);
    await g.context.close();
  });

  test('a phone never shows the keys', async () => {
    const g = await open();
    await g.tap('[data-do=new]');
    assert.equal(await g.page.evaluate(() => [...document.querySelectorAll('kbd')].filter((k) => k.offsetWidth).length), 0);
    assert.doesNotMatch(await g.page.textContent('#app'), /computer/);
    await g.context.close();
  });

  // Nothing here can listen, but it can say what's playing and whether every file could be read.
  const HEARD = () => import(location.protocol === 'file:' ? 'js/sound/player.js' : new URL('js/sound/player.js', document.baseURI)).then((m) => m.hearing());
  const until = async (g, ok, what) => { let h; for (let i = 0; i < 60; i++) { h = await g.page.evaluate(HEARD); if (ok(h)) return h; await g.page.waitForTimeout(150); } throw new Error(`${what}: ${JSON.stringify(h)}`); };
  test('the one-file copy opens from a folder, asks for nothing, and keeps its save', async () => {
    const dir = await mkdtemp(`${tmpdir()}/coach-`);
    await writeFile(`${dir}/the-last-coach.html`, oneFile());
    const g = await open({ width: 1366, height: 768, touch: false, url: `file://${dir}/the-last-coach.html` });
    const asked = [];
    g.page.on('request', (q) => { if (!/^(file|data|blob):/.test(q.url())) asked.push(q.url()); });
    assert.match(await g.page.textContent('#offline'), /The whole game is in this file/);
    await g.tap('[data-do=new]');
    for (let i = 0; i < 20; i++) { if (await g.page.locator('#app .story').count()) await g.tap('#app [data-do=next], #app .choice'); assert.deepEqual((await g.page.evaluate(LOOK)).bad, []); }
    const save = await g.saved();
    await g.page.reload();
    await g.tap('[data-do=continue]');
    assert.deepEqual(await g.saved(), save);
    assert.ok(await g.page.evaluate(() => document.fonts.check('16px Vollkorn')));
    await until(g, (h) => h.state === 'running' && h.place && h.ready.length >= 27 && !h.failed.length, 'sound from inside the page');
    assert.deepEqual([...asked, ...g.errors], []);
    await g.context.close();
    await rm(dir, { recursive: true });
  });

  test('it makes a sound from the first tap, follows the story, and stops when it is put away', async () => {
    const g = await open();
    assert.equal((await g.page.evaluate(HEARD)).state, 'none');
    await g.tap('[data-do=settings]');
    await until(g, (h) => h.state === 'running' && h.mood === 'title' && h.place === 'wind' && h.ready.length >= 27, 'the title');
    assert.ok(await g.page.locator('[data-do=music2][aria-pressed=true]').count() && await g.page.locator('[data-do=sound2][aria-pressed=true]').count());
    await g.tap('[data-do=close]'); await g.tap('[data-do=new]');
    const seen = new Set();
    for (let i = 0; i < 90 && !seen.has('fight'); i++) {
      const b = g.page.locator('#app .story [data-do=next], #app .choice[data-do], #app .level .card[data-do], #app [data-do=leave]').first();
      if (await g.page.locator('#app .fight').count()) seen.add('fight'); else { await b.waitFor(); const name = await b.getAttribute('data-do'); await g.page.evaluate(PRESS, name); }
    }
    let h = await until(g, (x) => x.mood === 'fight', 'a fight');
    assert.ok(h.played.includes('comes'));
    await g.tap('#app .skills .skill:not([disabled])');
    h = await until(g, (x) => x.played.length > h.played.length, 'a skill');
    await g.page.evaluate(() => window.lastCoachAway(true));
    await until(g, (x) => x.state === 'suspended', 'put away');
    await g.page.evaluate(() => window.lastCoachAway(false));
    await until(g, (x) => x.state === 'running', 'brought back');
    // Off means off, and it's remembered.
    await g.tap('[data-do=settings]'); await g.tap('[data-do=music0]'); await g.tap('[data-do=sound0]');
    await until(g, (x) => x.state === 'suspended' , 'turned off');
    await g.page.reload();
    await g.tap('[data-do=continue]');
    h = await g.page.evaluate(HEARD);
    assert.equal(h.state, 'none'); assert.deepEqual(h.ready, []);
    assert.deepEqual(g.errors, []);
    await g.context.close();
  });
  test('every sound can be read, and the game goes on without them if they are missing', async () => {
    const g = await open();
    await g.tap('[data-do=settings]');
    const bad = await g.page.evaluate(async (names) => {
      const c = new AudioContext(); const out = [];
      await Promise.all(names.map(async (n) => { try { const b = await c.decodeAudioData(await (await fetch(`sound/${n}.mp3`)).arrayBuffer()); if (b.duration < 0.2) out.push(n); } catch (e) { out.push(`${n} ${e.message}`); } }));
      return out;
    }, readdirSync(`${ROOT}sound`).map((f) => f.slice(0, -4)));
    assert.deepEqual(bad, []);
    await g.context.close();
    for (const setup of ['delete window.AudioContext; delete window.webkitAudioContext;', "window.AudioContext = class { constructor() { throw new Error('no'); } };", "const f = window.fetch; window.fetch = (u, ...r) => (/mp3/.test(u) ? Promise.reject(new Error('no')) : f(u, ...r));"]) {
      const s = await open({ setup });
      await s.tap('[data-do=new]');
      for (let i = 0; i < 4; i++) await s.tap('#app [data-do=next], #app .choice');
      assert.deepEqual(s.errors, []);
      await s.context.close();
    }
  });

  // The Android app is the same page, with a few things handed to it by android/java.
  test('in the Android app it saves, speaks, backs up and goes back through the app', async () => {
    const app = `(() => {
      const kept = JSON.parse(sessionStorage.getItem('app') || '{}');
      window.said = []; window.files = []; window.voice = false;
      window.LastCoachApp = {
        read: (k) => (k in kept ? kept[k] : null), write: (k, v) => { kept[k] = v; sessionStorage.setItem('app', JSON.stringify(kept)); return true; },
        saveFile: (n, t) => { window.files.push([n, t]); }, canSpeak: () => window.voice, speak: (t) => { window.said.push(t); }, hush: () => { window.said.length = 0; } };
    })()`;
    const g = await open({ setup: app });
    const kept = () => g.page.evaluate(() => JSON.parse(sessionStorage.getItem('app'))['last-coach.save']);
    const back = () => g.page.evaluate(() => window.lastCoachBack());
    assert.match(await g.page.textContent('#offline'), /The whole game is on this phone/);
    assert.equal(await g.page.evaluate(() => navigator.serviceWorker.getRegistrations().then((r) => r.length)), 0);
    await g.tap('[data-do=new]');
    await g.tap('#app [data-do=next]');
    assert.equal(await g.page.locator('[data-do=speak]').count(), 0);
    await g.page.evaluate(() => { window.voice = true; window.dispatchEvent(new Event('coachvoice')); });
    await g.tap('[data-do=speak]');
    assert.ok((await g.page.evaluate(() => window.said)).length > 0);
    assert.equal(await back(), false);
    await g.tap('[data-do=settings]');
    await g.tap('#over [data-do=backup]');
    const [[name, text]] = await g.page.evaluate(() => window.files);
    assert.equal(name, 'last-coach-save.json');
    assert.equal(text, await kept());
    assert.equal(await back(), true);
    assert.equal(await g.page.locator('#over:not([hidden])').count(), 0);
    const was = await kept();
    assert.equal(await g.page.evaluate(() => localStorage.getItem('last-coach.save')), null);
    await g.page.reload();
    await g.tap('[data-do=continue]');
    assert.equal(await kept(), was);
    assert.deepEqual(g.errors, []);
    await g.context.close();
  });

  test('it opens and plays with no signal', async () => {
    const own = await serve();
    const g = await open({ url: own.url, workers: 'allow' });
    await g.page.evaluate(async () => { await navigator.serviceWorker.ready; });
    await g.page.waitForFunction(() => navigator.serviceWorker.controller);
    await g.page.waitForSelector('text=Ready to play with no signal');
    own.stop();
    await g.context.setOffline(true);
    await g.page.reload();
    await g.page.waitForSelector('text=Ready to play with no signal');
    await g.tap('[data-do=new]');
    for (let i = 0; i < 8; i++) await g.tap('#app [data-do=next], #app .choice');
    const all = await g.page.evaluate(async () => {
      const names = await caches.keys();
      const c = await caches.open(names[0]);
      const pics = (await c.keys()).map((k) => k.url).filter((u) => u.endsWith('.png'));
      const ok = await Promise.all(pics.map(async (u) => (await fetch(u)).ok));
      return { names: names.length, pics: pics.length, ok: ok.every(Boolean), font: document.fonts.check('16px Vollkorn') };
    });
    assert.equal(all.names, 1);
    assert.ok(all.pics > 30 && all.ok && all.font);
    assert.deepEqual((await g.page.evaluate(LOOK)).bad, []);
    await g.context.close();
  });

  test('it says so when a file is missing and it can\'t be kept on the phone', async () => {
    const g = await open({ workers: 'allow', setup: () => { const r = navigator.serviceWorker.register.bind(navigator.serviceWorker); navigator.serviceWorker.register = () => r('not-there.js'); } });
    await g.page.waitForSelector("text=couldn't be saved to this phone");
    await g.context.close();
  });

  test('closing it at any moment loses nothing', async () => {
    const g = await open();
    await g.tap('[data-do=new]');
    for (let i = 0; i < 60; i++) {
      const { doable } = await g.page.evaluate(LOOK);
      const go = doable.filter((d) => !['journal', 'settings', 'speak', 'you', 'log', 'open-merge'].includes(d));
      await g.tap(`#app [data-do="${go[i % go.length]}"]`);
      if (await g.page.locator('#over:not([hidden])').count()) await g.tap('#over [data-do=yes]');
      if (i % 6) continue;
      const was = await g.page.evaluate(() => document.querySelector('#app .body').textContent);
      const save = await g.saved();
      await g.page.reload();
      await g.tap('[data-do=continue]');
      assert.equal(await g.page.evaluate(() => document.querySelector('#app .body').textContent), was);
      assert.deepEqual(await g.saved(), save);
    }
    await g.context.close();
  });

  test('a double tap does one thing', async () => {
    const g = await open();
    await g.tap('[data-do=new]');
    for (let i = 0; i < 40; i++) {
      const before = await g.saved();
      if (before.screen.type !== 'story') break;
      const a = before.screen.choices && before.screen.shown === before.screen.paras.length;
      await g.page.evaluate(() => window.later());
      const spot = await g.page.locator('#app .foot button').first().boundingBox();
      for (let k = 0; k < 3; k++) await g.page.touchscreen.tap(spot.x + 20, spot.y + 20);
      const s = await g.saved();
      if (s.screen.type !== 'story') break;
      if (!a && s.at.scene === before.at.scene && s.screen.paras.length === before.screen.paras.length) assert.equal(s.screen.shown, before.screen.shown + 1);
      if (a) assert.ok(s.screen.shown <= 1);
    }
    await g.context.close();
  });

  test('starting again asks first, and can be refused', async () => {
    const g = await open();
    await g.tap('[data-do=new]');
    for (let i = 0; i < 4; i++) await g.tap('#app [data-do=next], #app .choice');
    const save = await g.saved();
    await g.page.reload();
    await g.tap('[data-do=new]');
    await g.tap('#over [data-do=no]');
    assert.deepEqual(await g.saved(), save);
    await g.tap('[data-do=new]');
    await g.tap('#over [data-do=yes]');
    assert.equal((await g.saved()).past.length, 1);
    assert.ok(save.past.length > 1);
    await g.context.close();
  });

  test('a phone that blocks saving still plays, and says so once', async () => {
    const g = await open({ setup: () => { Object.defineProperty(window, 'localStorage', { get() { throw new Error('denied'); } }); } });
    assert.match(await g.page.textContent('.problem'), /won't let the game save/);
    await g.tap('[data-do=new]');
    await g.tap('#app [data-do=next]');
    assert.match(await g.page.textContent('#over'), /can't save/);
    await g.tap('#over [data-do=close]');
    await g.tap('#app [data-do=next]');
    assert.equal(await g.page.locator('#over:not([hidden])').count(), 0);
    assert.deepEqual(g.errors, []);
    await g.context.close();
  });

  test('a damaged save is explained and a new game can start', async () => {
    const g = await open({ setup: () => { if (!localStorage.getItem('last-coach.save')) localStorage.setItem('last-coach.save', '{"game":"the-last-coach","state":{"v":1,"at"'); } });
    assert.match(await g.page.textContent('.problem'), /A copy has been kept/);
    await g.tap('[data-do=new]');
    await g.tap('#app [data-do=next]');
    assert.ok(await g.saved());
    await g.context.close();
  });

  test('a backup file goes out and comes back, and a wrong file changes nothing', async () => {
    const g = await open({ setup: () => { navigator.canShare = undefined; } });
    await g.tap('[data-do=new]');
    for (let i = 0; i < 5; i++) await g.tap('#app [data-do=next], #app .choice');
    const save = await g.saved();
    await g.tap('[data-do=settings]');
    const [file] = await Promise.all([g.page.waitForEvent('download'), g.tap('#over [data-do=backup]')]);
    const path = await file.path();
    await g.tap('#over [data-do=close]');
    for (let i = 0; i < 5; i++) await g.tap('#app [data-do=next], #app .choice');
    const later = await g.saved();
    await g.tap('[data-do=settings]');
    await g.page.setInputFiles('#over input[type=file]', { name: 'holiday.json', mimeType: 'application/json', buffer: Buffer.from('{"a":1}') });
    await g.page.waitForSelector('text=Your current game is unchanged');
    assert.deepEqual(await g.saved(), later);
    await g.tap('#over [data-do=close]');
    await g.tap('[data-do=settings]');
    await g.page.setInputFiles('#over input[type=file]', path);
    await g.tap('#over [data-do=yes]');
    assert.deepEqual(await g.saved(), save);
    await g.context.close();
  });

  test('a game from before skills could grow opens, and two skills become one', async () => {
    const old = await readFile(`${ROOT}test/saves/v1-coach.json`, 'utf8');
    for (const [width, height, size] of [[320, 568, 3], [390, 844, 1]]) {
      const g = await open({ width, height, size, setup: `localStorage.getItem('last-coach.save') || localStorage.setItem('last-coach.save', ${JSON.stringify(old)})` });
      const fits = async () => assert.deepEqual((await g.page.evaluate(LOOK)).bad, []);
      await g.tap('[data-do=continue]');
      await fits();
      const pick = async (id) => { await g.tap('#app [data-do=open-merge]'); await fits(); await g.tap(`#over [data-do=pick-${id}]`); await fits(); };
      // Looking costs nothing.
      await pick('ember');
      await g.tap('#over [data-do=pick-halo]');
      await fits();
      await g.tap('#over [data-do=merge-back]');
      await g.tap('#over [data-do=pick-snuff]');
      const name = await g.page.textContent('#over .win h2');
      const text = await g.page.textContent('#over .win .what');
      assert.ok(JSON.parse(old).state.skills.includes('ember'));
      await g.tap('#over [data-do=merge-yes]');
      await g.page.waitForSelector('#app .win');
      assert.equal(await g.page.textContent('#app .win h2'), name);
      assert.equal(await g.page.textContent('#app .win .what'), text);
      await fits();
      const s = await g.saved();
      assert.equal(s.skills.length, JSON.parse(old).state.skills.length - 1);
      assert.ok(!s.skills.includes('ember') && !s.skills.includes('snuff') && s.know.m1);
      await g.tap('#app [data-do=journal]');
      await fits();
      assert.deepEqual(g.errors, []);
      await g.context.close();
    }
  });

  test('the log can be read during a fight, after it, and once the app has been closed', async () => {
    const old = await readFile(`${ROOT}test/saves/v1-fight.json`, 'utf8');
    for (const [width, height, size] of [[320, 568, 3], [390, 844, 1]]) {
      const g = await open({ width, height, size, setup: `localStorage.getItem('last-coach.save') || localStorage.setItem('last-coach.save', ${JSON.stringify(old)})` });
      const fits = async () => assert.deepEqual((await g.page.evaluate(LOOK)).bad, []);
      const read = async () => { await g.tap('#app [data-do=log]'); await fits(); const t = await g.page.textContent('#over .body'); assert.ok(await g.page.evaluate(() => { const b = document.querySelector('#over .body'); return b.scrollTop + b.clientHeight >= b.scrollHeight - 2; }), 'opens at the latest'); await g.tap('#over [data-do=close]'); return t; };
      await g.tap('[data-do=continue]');
      assert.match(await read(), /Nothing has happened yet/);
      const end = async () => { await g.tap('#app [data-do=end]'); if (await g.page.locator('#over:not([hidden])').count()) await g.tap('#over [data-do=yes]'); };
      await end();
      if (await g.page.locator('#app [data-do=strike]').count()) { await g.tap('#app [data-do=strike]'); assert.match(await g.page.textContent('#app .last'), /Strike: .*\d+ damage/); await fits(); }
      const text = await read();
      assert.match(text, /Turn 2.*Burning falls to.*Turn 3/);
      await g.page.reload();
      await g.tap('[data-do=continue]');
      assert.equal(await read(), text);
      for (let i = 0; i < 30 && await g.page.locator('.fight').count(); i++) await end();
      await g.page.waitForSelector('.result');
      await fits();
      assert.match(await read(), /Turn \d/);
      assert.deepEqual(g.errors, []);
      await g.context.close();
    }
  });

  test('reading aloud uses a voice on the phone, and stops when asked', async () => {
    const g = await open({ setup: () => {
      window.said = []; window.hushed = 0;
      window.SpeechSynthesisUtterance = function U(t) { this.text = t; };
      Object.defineProperty(window, 'speechSynthesis', { value: { getVoices: () => [{ lang: 'en-US', localService: false, name: 'cloud' }, { lang: 'en-GB', localService: true, name: 'phone' }], speak: (u) => window.said.push([u.text, u.voice.name]), cancel: () => { window.hushed += 1; }, addEventListener() {} } });
    } });
    await g.tap('[data-do=new]');
    assert.equal(await g.page.evaluate(() => window.said.length), 0);
    await g.tap('[data-do=speak]');
    await g.tap('#app [data-do=next]');
    const text = await g.page.textContent('#app .text .new');
    const said = await g.page.evaluate(() => window.said);
    assert.deepEqual(said.at(-1), [text, 'phone']);
    const hushed = await g.page.evaluate(() => window.hushed);
    await g.tap('[data-do=speak]');
    assert.ok(await g.page.evaluate(() => window.hushed) > hushed);
    assert.equal(await g.page.evaluate(() => window.said.length), said.length);
    assert.deepEqual(g.errors, []);
    await g.context.close();
  });

  test('journal, settings, enemy details and text sizes fit on a small phone', async () => {
    const g = await open({ width: 320, height: 568 });
    await g.tap('[data-do=new]');
    for (let i = 0; i < 80 && !(await g.page.locator('.fight').count()); i++) await g.tap('#app [data-do=next], #app .choice, #app .card');
    for (const [size, font] of [0, 1, 2, 3].flatMap((n) => [[n, 'plain'], [n, 'book']])) {
      await g.tap('[data-do=settings]');
      await g.tap(`#over [data-do=font-${font}]`);
      await g.tap(`#over [data-do=size${size}]`);
      assert.match(await g.page.evaluate(async () => { await document.fonts.ready; return getComputedStyle(document.body).fontFamily; }), font === 'plain' ? /^Atkinson/ : /^Vollkorn/);
      assert.ok(await g.page.evaluate(() => document.fonts.check(`16px ${getComputedStyle(document.body).fontFamily.split(',')[0]}`)));
      assert.deepEqual((await g.page.evaluate(LOOK)).bad, []);
      await g.tap('#over [data-do=close]');
      assert.deepEqual((await g.page.evaluate(LOOK)).bad, []);
      for (const b of ['.foe', '[data-do=you]', '[data-do=journal]']) {
        await g.tap(b);
        assert.deepEqual((await g.page.evaluate(LOOK)).bad, []);
        await g.page.keyboard.press('Escape');
      }
    }
    assert.deepEqual(g.errors, []);
    await g.context.close();
  });
});
