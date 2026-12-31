// Playing from a keyboard. Everything that can be pressed gets a key, and on a computer the key is shown.
import { h } from './dom.js';

const NAMED = {
  next: ' ', leave: ' ', episode: ' ', continue: ' ', close: ' ', end: 'e', ability: 'a', step: 's', log: 'l', journal: 'j', settings: 'escape', speak: 'v',
  rest: 'r', 'open-merge': 'm', 'say-nothing': '0', yes: 'y', no: 'n', 'merge-yes': 'y', 'merge-back': 'n', title: 't', new: 'n', full: 'f',
};
const LABEL = { ' ': 'Space', escape: 'Esc' };
// Counted from 1 down the screen. In a fight a skill keeps its number whether or not it can be used.
const COUNTED = '.choice[data-do], .skills .skill:not(.ally), .level .card, .confront .body > .card, [data-do^=pick-]';

export function showKeys(scope) {
  const give = (b, key, label = LABEL[key] || key.toUpperCase()) => {
    b.dataset.key = key;
    b.setAttribute('aria-keyshortcuts', label);
    const mark = h('kbd', { 'aria-hidden': 'true' }, label);
    if (b.matches('.choice, .card, .skill')) { b.classList.add('keyed'); b.prepend(mark); } else (b.querySelector('.more') || b).append(mark);
  };
  // With no game to go on with, reading on means beginning one.
  const fresh = !scope.querySelector('[data-do=continue]');
  for (const b of scope.querySelectorAll('[data-do]')) { const key = b.dataset.do === 'new' && fresh ? ' ' : NAMED[b.dataset.do]; if (key) give(b, key); }
  [...scope.querySelectorAll(COUNTED)].slice(0, 9).forEach((b, i) => give(b, String(i + 1)));
}

export function pressKey(e, scope) {
  const body = scope.querySelector('.body');
  const far = { ArrowDown: 70, ArrowUp: -70, PageDown: 400, PageUp: -400 }[e.key];
  if (far) {
    // The words first, and then the screen, if that's what is too long.
    const at = body.scrollTop;
    body.scrollTop += far;
    if (body.scrollTop === at) body.parentElement.scrollTop += far;
    e.preventDefault();
    return;
  }
  const go = e.key === 'Enter' || e.key === ' ';
  // Whatever has been tabbed to does its own thing.
  if (go && document.activeElement?.matches('button, summary, input')) return;
  if (go) e.preventDefault();
  if (e.repeat) return;
  let b = scope.querySelector(`[data-key="${go ? ' ' : CSS.escape(e.key.toLowerCase())}"]`);
  if (go && !b) {
    const only = scope.querySelectorAll('.foot .choice');
    if (only.length === 1) b = only[0];
    // A question answered without looking is answered with no.
    b ||= scope.querySelector('[data-do=no]');
  }
  if (b && !b.disabled) b.click();
}
