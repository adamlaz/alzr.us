// Run: node src/assets/diagrams/reel-grid-bars.gen.mjs
import { emit, line, rect, scale, t } from './_chart.mjs';

const LABEL_W = 124;
// [label, first bar, last bar] (inclusive; 10.5 rounds to bar 10 for the strip)
const rows = [
  ['Title card', 1, 2],
  ['Montage', 3, 6],
  ['Reveal', 7, 10],
  ['Albums', 10.5, 12],
  ['Edit, favorite', 13, 14],
  ['Link opens app', 15, 16],
  ['Family', 17, 21],
  ['Gifts', 22, 26],
  ['Floor software', 27, 31],
  ['Also this week', 32, 35],
  ['End card', 36, 37],
];

emit(import.meta.url, 'reel-grid-bars', (p) => {
  const x = scale(1, 38, LABEL_W, 416); // bar n spans [n, n+1)
  const top = 40;
  const rowH = 26;
  const bottom = top + rows.length * rowH;
  const phrase = [];
  for (let b = 1; b <= 37; b += 4) phrase.push(b);
  const grid = phrase.map((b) => line(x(b), top - 8, x(b), bottom, { stroke: p.faint, sw: 1, dash: '2 3' })).join('\n');
  // time labels at bars 1, 9, 17, 25, 33 and the end
  const clock = (bar) => {
    const s = (bar - 1) * 2;
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  };
  const times = [1, 9, 17, 25, 33]
    .map(
      (b) =>
        `${t(x(b), 18, clock(b), { size: 13.5, fill: p.soft, font: 'mono', anchor: b === 1 ? 'start' : 'middle' })}`,
    )
    .join('\n');
  const body = rows
    .map(([label, a, b], i) => {
      const y = top + i * rowH;
      const isReveal = label === 'Reveal';
      const start = Math.floor(a) === a ? a : a; // 10.5 stays half-bar
      return `${t(0, y + 17, label, { size: 14 })}
${rect(x(start), y + 6, x(b + 1) - x(start) - 1, 14, { fill: isReveal ? p.line : p.line, rx: 2 })}
${isReveal ? rect(x(8), y + 6, x(10) - x(8), 14, { fill: p.accent, rx: 0 }) : ''}`;
    })
    .join('\n');
  return {
    height: bottom + 46,
    body: `${times}
${grid}
${body}
${t(x(8), bottom + 20, 'bars 8-9: drop-out', { size: 14, weight: 600, fill: p.accent })}
${t(LABEL_W, bottom + 38, 'dotted lines: 4-bar phrase boundaries', { size: 13.5, fill: p.soft })}`,
  };
});
