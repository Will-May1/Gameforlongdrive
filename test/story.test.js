import test from 'node:test';
import assert from 'node:assert/strict';
import { compile, parseCond, check } from '../js/story/compile.js';

const holds = (text, facts) => check(parseCond(text), (n) => facts[n] || 0);
test('conditions', () => {
  assert.ok(holds('a & !b', { a: true })); assert.ok(!holds('a & b', { a: true })); assert.ok(holds('a | b', { b: true }));
  assert.ok(holds('trust.x>=2', { 'trust.x': 2 })); assert.ok(holds('trust.x<=-1', { 'trust.x': -1 })); assert.ok(!holds('trust.x<=-1', {})); assert.throws(() => parseCond('a &'));
});
test('paragraphs, pages, choices and nested blocks', () => {
  const s = compile('== a\nOne\nstill one.\n\n! Two.\n---\n{if x}\n{if y}\nboth\n{else}\nx only\n{end}\n{else}\nnone\n{end}\n* [clue.k] {!z} Go -> b\n+ Stay -> a\n\n== b\n~ end');
  assert.deepEqual(s.a.map((o) => o.op), ['p', 'p', 'page', 'unless', 'unless', 'p', 'skip', 'p', 'skip', 'p', 'choice', 'choice', 'menu']);
  assert.equal(s.a[0].text, 'One still one.'); assert.equal(s.a[1].kind, 'tally'); assert.equal(s.a[10].once, true); assert.equal(s.a[10].tag, 'clue.k'); assert.equal(s.a[10].text, 'Go'); assert.equal(s.a[11].once, false);
  assert.equal(s.a[3].to, 9); assert.equal(s.a[4].to, 7); assert.equal(s.a[6].to, 8); assert.equal(s.a[8].to, 10);
});
test('mistakes name the line', () => {
  for (const [text, why] of [['== a\n~ dance\n~ end', /line 2.*dance/], ['== a\n-> b', /line 2.*"b"/], ['== a\n* Go -> z', /no scene called "z"/], ['== a\n{if x}\nhi\n~ end', /never closed/], ['== a\nhi', /leads nowhere/], ['== a\n* Go', /line 2/], ['== a\n~ end\n== a\n~ end', /two scenes/]]) assert.throws(() => compile(text), why);
});
