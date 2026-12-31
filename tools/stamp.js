// Lists every file the game needs into sw.js, with a version that changes when any of them does.
//   node tools/stamp.js           run after changing anything
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { pathToFileURL } from 'node:url';
const root = new URL('..', import.meta.url).pathname;
const walk = (d) => readdirSync(root + d).flatMap((f) => (statSync(`${root}${d}/${f}`).isDirectory() ? walk(`${d}/${f}`) : [`${d}/${f}`]));
export function stamp() {
  const files = ['index.html', 'manifest.webmanifest', ...['js', 'css', 'fonts', 'art', 'sound', 'icons'].flatMap(walk)].filter((f) => !f.endsWith('.txt')).sort();
  const hash = createHash('sha256');
  for (const f of files) hash.update(f).update(readFileSync(root + f));
  const list = `const VERSION = '${hash.digest('hex').slice(0, 12)}';\nconst FILES = ${JSON.stringify(files, null, 2).replaceAll('"', "'")};\n`;
  const old = readFileSync(`${root}sw.js`, 'utf8');
  return { old, now: old.replace(/\/\/ <list>\n[\s\S]*?\/\/ <\/list>/, () => `// <list>\n${list}// </list>`) };
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) writeFileSync(`${root}sw.js`, stamp().now);
