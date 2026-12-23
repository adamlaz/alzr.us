// Run: node src/assets/diagrams/escalations-modes.gen.mjs
import { emit, line, rect, t } from './_chart.mjs';

const modes = [
  ['Original stuck in cold storage', 'Membership fine, library empty', 'Restore the originals in batches'],
  ['File with no owner', 'Order full on the website, thin in the app', 'About 450,000 ownerless files get an owner'],
  ['File on the wrong owner', 'Other people\u2019s files, or an empty order', 'Hourly relink skips the catch-all'],
  ['Email the tools can\u2019t match', 'Support\u2019s lookup comes up empty', 'Lookup matches more kinds of sign-in'],
  ['Family list that renders empty', 'A count, then nothing', 'The list asks for fronts, for every family'],
];

emit(import.meta.url, 'escalations-modes', (p) => {
  const rowH = 78;
  const body = modes
    .map(([mode, sees, fix], i) => {
      const y = 6 + i * rowH;
      return `${rect(0, y + 2, 4, 58, { fill: p.accent, rx: 2 })}
${t(16, y + 16, mode, { size: 15, weight: 600 })}
${t(16, y + 37, `<tspan fill="${p.soft}">Sees:</tspan> ${sees}`, { size: 14 })}
${t(16, y + 57, `<tspan fill="${p.accent}" font-weight="600">Fix:</tspan> ${fix}`, { size: 14 })}
${i < modes.length - 1 ? line(0, y + rowH - 8, 420, y + rowH - 8, { stroke: p.grid }) : ''}`;
    })
    .join('\n');
  return { height: 6 + modes.length * rowH - 10, body };
});
