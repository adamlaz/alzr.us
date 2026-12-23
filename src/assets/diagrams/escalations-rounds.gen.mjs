// Run: node src/assets/diagrams/escalations-rounds.gen.mjs
import { emit, line, rect, scale, t } from './_chart.mjs';

// Day 0 = Nov 9. Nov d = d - 9. Dec d = d + 21.
const D = (m, d) => (m === 11 ? d - 9 : d + 21);
const rounds = [
  [1, D(11, 9), D(11, 10), []],
  [2, D(11, 10), D(11, 11), []],
  [3, D(11, 12), D(11, 13), []],
  [4, D(11, 15), D(11, 15), []],
  [5, D(11, 19), D(11, 19), []],
  [6, D(11, 20), D(11, 21), [D(11, 23), D(11, 24)]],
  [7, D(11, 25), D(11, 27), [D(11, 27)]],
  [8, D(11, 27), D(11, 28), [D(11, 30)]],
  [9, D(12, 2), D(12, 3), [D(12, 4)]],
  [10, D(12, 8), D(12, 9), [D(12, 11)]],
  [11, D(12, 9), D(12, 10), [D(12, 11)]],
  [12, D(12, 10), D(12, 12), [D(12, 12)]],
  [13, D(12, 12), D(12, 12), [D(12, 14)]],
];

const diamond = (cx, cy, r, o) =>
  `<path d="M${cx} ${cy - r} L${cx + r} ${cy} L${cx} ${cy + r} L${cx - r} ${cy} Z" fill="${o.fill}" stroke="${o.stroke}" stroke-width="${o.sw ?? 1.5}"/>`;

emit(import.meta.url, 'escalations-rounds', (p) => {
  const x = scale(0, 36, 44, 408);
  const top = 70;
  const rowH = 21;
  const bottom = top + rounds.length * rowH;
  const ticks = [
    [0, '11/9'],
    [7, '11/16'],
    [14, '11/23'],
    [21, '11/30'],
    [28, '12/7'],
    [35, '12/14'],
  ];
  const grid = ticks.map(([d]) => line(x(d), top - 6, x(d), bottom, { stroke: p.grid })).join('\n');
  const axis = ticks
    .map(([d, label]) => t(x(d), bottom + 20, label, { size: 13.5, anchor: 'middle', fill: p.soft, font: 'mono' }))
    .join('\n');
  const rows = rounds
    .map(([n, s, c, promises], i) => {
      const y = top + i * rowH + rowH / 2;
      const bar = rect(x(s), y - 5, x(c + 1) - x(s) - 1, 10, { fill: p.text, rx: 2 });
      const marks = promises
        .map((d) => diamond(x(d) + 5, y, 6.5, { fill: p.accent, stroke: p.page, sw: 1.5 }))
        .join('');
      const note = promises.length
        ? ''
        : t(x(c + 1) + 8, y + 5, 'no date recorded', { size: 13.5, fill: p.soft, italic: true });
      return `${t(30, y + 5, String(n), { size: 13.5, anchor: 'end', font: 'mono', fill: p.soft })}
${bar}${marks}${note}`;
    })
    .join('\n');
  return {
    height: bottom + 34,
    body: `
${rect(44, 8, 20, 10, { fill: p.text, rx: 2 })}
${t(72, 18, 'round open to back with support', { size: 13.5 })}
${diamond(54, 38, 6.5, { fill: p.accent, stroke: p.page })}
${t(72, 43, 'date promised to support', { size: 13.5 })}
${grid}
${rows}
${axis}`,
  };
});
