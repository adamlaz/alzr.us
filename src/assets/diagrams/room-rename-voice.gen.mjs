// Run: node src/assets/diagrams/room-rename-voice.gen.mjs
import { emit, rect, scale, t } from './_chart.mjs';

const rows = [
  ['Before', 'about 270', 270, 'dozens nobody says aloud, stale old names'],
  ['First pass', '55', 55, '213 removed'],
  ['Fans and bathroom lights added', '63', 63, ''],
  ['Ten TV launcher scripts added', '73', 73, '22 spoken aliases on top'],
];

emit(import.meta.url, 'room-rename-voice', (p) => {
  const x = scale(0, 270, 0, 250);
  const rowH = 74;
  const body = rows
    .map(([label, shown, n, note], i) => {
      const y = 4 + i * rowH;
      const last = i === rows.length - 1;
      return `${t(0, y + 14, label, { size: 15, weight: 600 })}
${rect(0, y + 30, x(n), 16, { fill: i === 0 ? p.line : last ? p.accent : 'none', stroke: i === 0 || last ? undefined : p.text, sw: 1.8 })}
${t(x(n) + 8, y + 43, shown, { size: 15, weight: 600, font: 'mono', fill: last ? p.accent : p.text })}
${note ? t(0, y + 66, note, { size: 13.5, fill: p.soft }) : ''}`;
    })
    .join('\n');
  return { height: 4 + rows.length * rowH + 4, body };
});
