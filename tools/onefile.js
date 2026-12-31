// Puts the whole game in one page, pictures, sounds and all, so it opens on a computer with a double-click.
//   node tools/onefile.js [where to put it]
import { readFileSync, writeFileSync, readdirSync, statSync, mkdirSync } from 'node:fs';
import { dirname, posix } from 'node:path';
import { pathToFileURL } from 'node:url';
const root = new URL('..', import.meta.url).pathname;
const text = (f) => readFileSync(root + f, 'utf8');
const data = (f, type) => `data:${type};base64,${readFileSync(root + f).toString('base64')}`;
const walk = (d) => readdirSync(root + d).flatMap((f) => (statSync(`${root}${d}/${f}`).isDirectory() ? walk(`${d}/${f}`) : [`${d}/${f}`]));

export function oneFile() {
  // A module inside a page can't ask for its neighbours by path, so each gets a plain name instead.
  const imports = {};
  for (const f of walk('js')) {
    const code = text(f).replace(/(\bfrom\s*|\bimport\s*)'(\.{1,2}\/[^']+)'/g, (_, word, to) => `${word}'${posix.join(posix.dirname(f), to)}'`);
    imports[f] = `data:text/javascript;base64,${Buffer.from(code).toString('base64')}`;
  }
  const art = Object.fromEntries(readdirSync(`${root}art`).filter((f) => f.endsWith('.png')).map((f) => [f.slice(0, -4), data(`art/${f}`, 'image/png')]));
  const sound = Object.fromEntries(readdirSync(`${root}sound`).filter((f) => f.endsWith('.mp3')).map((f) => [f.slice(0, -4), readFileSync(`${root}sound/${f}`).toString('base64')]));
  const css = text('css/style.css').replace(/url\(\.\.\/(fonts\/[^)]+)\)/g, (_, f) => `url(${data(f, 'font/woff2')})`);
  // Given as functions, so that a "$" in the game is only a "$".
  const page = text('index.html')
    .replace(/<link rel="(manifest|preload|apple-touch-icon)"[^>]*>\n/g, '')
    .replace(/<link rel="icon"[^>]*>/, () => `<link rel="icon" href="${data('icons/192.png', 'image/png')}">`)
    .replace(/<link rel="stylesheet"[^>]*>/, () => `<style>\n${css}</style>`)
    .replace(/<script type="module"[^>]*><\/script>/, () => `<script>window.LAST_COACH_ART = ${JSON.stringify(art)}; window.LAST_COACH_SOUND = ${JSON.stringify(sound)};</script>\n<script type="importmap">${JSON.stringify({ imports })}</script>\n<script type="module">import 'js/main.js';</script>`);
  if (/(src|href)="(?!data:)/.test(page.replace(/<script[\s\S]*?<\/script>/g, ''))) throw new Error('Something is still outside the page');
  return page;
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const to = process.argv[2] || `${root}dist/the-last-coach.html`;
  mkdirSync(dirname(to), { recursive: true });
  writeFileSync(to, oneFile());
  console.log(`${to}, ${(statSync(to).size / 1e6).toFixed(1)} MB`);
}
