// Looks for skills that are always or never worth using, and for fights that play the same every turn.
//   npm run balance -- 40
import { playthrough } from './simulate.js';

export function balance(from, to, opts = { merge: 0 }) {
  const use = {};
  let same = 0;
  let turns = 0;
  const sets = {};
  for (let i = from; i < to; i++) {
    const { picks } = playthrough(i, { care: 250, ...opts });
    picks.forEach((p, k) => {
      const did = p.set.split(' ');
      for (const id of p.can) { (use[id] ||= [0, 0])[1] += 1; if (did.includes(id)) use[id][0] += 1; }
      const last = picks[k - 1];
      if (last && last.fight === p.fight) { turns += 1; if (last.set === p.set) same += 1; }
      sets[p.fight] = 1;
    });
  }
  return { use, same, turns };
}
if (process.argv[1].endsWith('balance.js')) {
  const n = +(process.argv[2] || 40);
  const { use, same, turns } = balance(1, n + 1);
  console.log(`The best turn was the same as the one before it ${Math.round((100 * same) / turns)}% of the time.`);
  const rows = Object.entries(use).filter(([, v]) => v[1] >= 15).map(([k, v]) => [k, Math.round((100 * v[0]) / v[1]), v[1]]).sort((a, b) => b[1] - a[1]);
  console.log('How often each skill was part of the best turn when it could be used:');
  console.log(rows.map(([k, p, c]) => `${k} ${p}% (${c})`).join(', '));
}
