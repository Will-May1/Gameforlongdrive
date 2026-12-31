// Time to sit with one person, then on to `next`. What's in `free` doesn't take up that time.
// talk: {who: (name) => scenes}, choice: {who: the line that offers it}
export const hubs = ({ talk, choice, free = [] }) => (name, next, intro, who, leave = 'Keep to yourself') => {
  const all = [...who, ...free];
  return `
== ${name}
@art coach
{if ${name}_seen}
The lamp swings. The road goes on.
{else}
${intro}
~ set ${name}_seen
{end}

${all.map((k) => `* ${choice[k]} -> ${k}_${name}`).join('\n')}
* ${leave} -> ${next}

== ${name}_on
+ Look out of the window -> ${next}
${all.map((k) => talk[k](name)).join('')}`;
};
