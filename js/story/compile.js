// The story script, in short:
//   == scene             a scene
//   Text.                a paragraph; a blank line ends it. "! text" is the Tally speaking
//   ---                  a new page
//   @art name            the picture
//   {if cond} {else} {end}
//   ~ command args       see COMMANDS
//   * [cond] {cond} Text -> scene     a choice, once only. "+" can be chosen again.
//                        [cond] is shown as the reason you have it, {cond} is not
//   -> scene
// Conditions: name, !name, a & b, a | b, trust.crane>=2
export const COMMANDS = ['set', 'unset', 'trust', 'clue', 'item', 'recap', 'major', 'ordinary', 'hunt', 'coach', 'newstop', 'heal', 'kill', 'takeleast', 'xp', 'wound', 'first', 'confront', 'hurt', 'end', 'join', 'revive', 'mend', 'blame'];

export function parseCond(text) {
  return text.split('|').map((any) => any.split('&').map((raw) => {
    const m = raw.trim().match(/^(!?)([a-z][\w.]*)(?:(>=|<=|=)(-?\d+))?$/i);
    if (!m) throw new Error(`Can't read the condition "${text}"`);
    return { not: !!m[1], name: m[2], op: m[3] || null, n: m[4] === undefined ? null : +m[4] };
  }));
}
export function check(cond, lookup) {
  return cond.some((all) => all.every((a) => {
    const v = lookup(a.name);
    const ok = a.op === '>=' ? v >= a.n : a.op === '<=' ? v <= a.n : a.op === '=' ? v === a.n : !!v;
    return ok !== a.not;
  }));
}

export function compile(text, file = 'story') {
  const scenes = {};
  let name = null;
  let ops = null;
  let para = [];
  let open = [];
  let inMenu = false;
  const lines = text.split('\n');
  const fail = (i, why) => { throw new Error(`${file} line ${i + 1}: ${why}`); };
  const flush = () => {
    if (!para.length) return;
    const t = para.join(' ');
    ops.push(t.startsWith('! ') ? { op: 'p', text: t.slice(2), kind: 'tally' } : { op: 'p', text: t });
    para = [];
  };
  const closeMenu = () => { if (inMenu) { ops.push({ op: 'menu' }); inMenu = false; } };
  const finish = (i) => { if (ops) { flush(); closeMenu(); if (open.length) fail(i, `an {if} in "${name}" is never closed`); } };

  lines.forEach((raw, i) => {
    const line = raw.trim();
    if (line.startsWith('#')) return;
    if (line.startsWith('== ')) {
      finish(i);
      name = line.slice(3).trim();
      if (scenes[name]) fail(i, `there are two scenes called "${name}"`);
      ops = scenes[name] = [];
      return;
    }
    if (!line) { if (ops) flush(); return; }
    if (!ops) fail(i, 'text before the first scene');
    const choice = line.match(/^([*+]) (.*) -> (\S+)$/);
    if (choice) {
      flush();
      let rest = choice[2];
      const c = { op: 'choice', once: choice[1] === '*', to: choice[3], line: i + 1, key: `${name}:${i}` };
      for (;;) {
        const m = rest.match(/^(\[|\{)([^\]}]+)(\]|\}) ?(.*)$/);
        if (!m) break;
        if (m[1] === '[') { c.tag = m[2]; c.need = parseCond(m[2]); } else c.when = parseCond(m[2]);
        rest = m[4];
      }
      c.text = rest;
      c.key = `${name}:${rest}`;
      ops.push(c);
      inMenu = true;
      return;
    }
    if (/^[*+] /.test(line)) fail(i, 'a choice needs "-> scene"');
    closeMenu();
    let m;
    if (line === '---') { flush(); ops.push({ op: 'page' }); } else if (line.startsWith('@art ')) { flush(); ops.push({ op: 'art', name: line.slice(5).trim(), line: i + 1 }); } else if ((m = line.match(/^\{if (.+)\}$/))) {
      flush();
      let cond;
      try { cond = parseCond(m[1]); } catch (e) { fail(i, e.message); }
      const op = { op: 'unless', cond, to: null, line: i + 1 };
      ops.push(op);
      open.push(op);
    } else if (line === '{else}') {
      flush();
      if (!open.length) fail(i, '{else} without {if}');
      const skip = { op: 'skip', to: null };
      ops.push(skip);
      open.pop().to = ops.length;
      open.push(skip);
    } else if (line === '{end}') {
      flush();
      if (!open.length) fail(i, '{end} without {if}');
      open.pop().to = ops.length;
    } else if (line.startsWith('~ ')) {
      flush();
      const [cmd, ...args] = line.slice(2).trim().split(/\s+/);
      if (!COMMANDS.includes(cmd)) fail(i, `unknown command "${cmd}"`);
      ops.push({ op: 'do', cmd, args, line: i + 1 });
    } else if ((m = line.match(/^-> (\S+)$/))) { flush(); ops.push({ op: 'jump', to: m[1], line: i + 1 }); } else if (line.startsWith('{')) fail(i, `can't read ${line}`);
    else para.push(line);
  });
  finish(lines.length);
  for (const s in scenes) {
    for (const o of scenes[s]) if ((o.op === 'choice' || o.op === 'jump') && !scenes[o.to]) throw new Error(`${file} line ${o.line}: no scene called "${o.to}"`);
    const last = scenes[s].at(-1);
    if (!last || !(['jump', 'menu'].includes(last.op) || (last.op === 'do' && last.cmd === 'end'))) throw new Error(`${file}: the scene "${s}" leads nowhere`);
  }
  return scenes;
}
