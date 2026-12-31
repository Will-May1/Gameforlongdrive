// A computer: a mouse, and room to use it. It changes the wording and shows which key does what.
export const PC = !!globalThis.matchMedia?.('(hover: hover) and (pointer: fine) and (min-width: 700px)').matches;
export const TAP = PC ? 'Click' : 'Tap';
export const HERE = PC ? 'this computer' : 'this phone';
// In the one-file copy the pictures are inside the page.
export const pictureUrl = (name) => globalThis.LAST_COACH_ART?.[name] || `art/${name}.png`;

// h('div.box#id', {onclick}, children...)
export function h(what, props, ...kids) {
  const [, tag, rest] = what.match(/^([a-z0-9]+)(.*)$/);
  const el = document.createElement(tag);
  for (const m of rest.matchAll(/([.#])([\w-]+)/g)) if (m[1] === '.') el.classList.add(m[2]); else el.id = m[2];
  if (props && (typeof props !== 'object' || props instanceof Node || Array.isArray(props))) { kids.unshift(props); props = null; }
  for (const k in props || {}) {
    const v = props[k];
    if (v === null || v === undefined || v === false) continue;
    if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k in el && typeof v !== 'string') el[k] = v;
    else el.setAttribute(k, v === true ? '' : v);
  }
  for (const c of kids.flat(3)) if (c !== null && c !== undefined && c !== false) el.append(c);
  return el;
}
// *Words between stars* are italic in the script.
export function rich(text) {
  return text.split(/(\*[^*]+\*)/).filter(Boolean).map((t) => (t.startsWith('*') && t.endsWith('*') && t.length > 2 ? h('em', t.slice(1, -1)) : t));
}
export const plain = (text) => text.replaceAll('*', '');

// Strokes crossed off in fives, like the marks on your arm.
export function tally(n, label) {
  const NS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(NS, 'svg');
  const groups = Math.ceil(n / 5);
  const w = groups * 27;
  svg.setAttribute('viewBox', `0 0 ${w} 20`);
  svg.setAttribute('class', 'strokes');
  svg.setAttribute('role', 'img');
  svg.setAttribute('aria-label', label || `${n}`);
  svg.style.width = `${w / 20}em`;
  svg.setAttribute('preserveAspectRatio', 'xMinYMid');
  for (let i = 0; i < n; i++) {
    const g = Math.floor(i / 5);
    const k = i % 5;
    const p = document.createElementNS(NS, 'path');
    const x = g * 27 + 3 + k * 5;
    const j = ((i * 7) % 5) / 4 - 0.5;
    p.setAttribute('d', k < 4 ? `M${x + j} 2.${i % 7} Q${x - 0.8 - j} 10 ${x + 0.6} 18` : `M${g * 27 + 0.5} 15.5 Q${g * 27 + 11} 9 ${g * 27 + 22.5} 4`);
    svg.append(p);
  }
  return svg;
}
