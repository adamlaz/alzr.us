// Run: node src/assets/diagrams/reel-grid-fiddle.gen.mjs
import { emit, rect, scale, t } from './_chart.mjs';

const takes = [
  ['k', 34, 'the take that shipped'],
  ['m …7998', 56, ''],
  ['i', 62, ''],
  ['l', 65, ''],
  ['m …1160', 72, ''],
  ['f …4710', 78, ''],
  ['f …7872', 87, ''],
];

emit(import.meta.url, 'reel-grid-fiddle', (p) => {
  const x = scale(0, 100, 0, 250);
  const rowH = 34;
  const body = takes
    .map(([name, pct, _note], i) => {
      const y = 6 + i * rowH;
      const hit = i === 0;
      return `${t(0, y + 15, `Take ${name}`, { size: 14, weight: hit ? 600 : 400, fill: hit ? p.accent : p.text })}
${rect(110, y + 2, x(pct), 18, { fill: hit ? p.accent : p.line, rx: 2 })}
${t(110 + x(pct) + 7, y + 16, `${pct}%`, { size: 14, weight: 600, font: 'mono' })}`;
    })
    .join('\n');
  const end = 6 + takes.length * rowH;
  return {
    height: end + 56,
    body: `${body}
${t(110, end + 18, 'share of the take marked fiddle or banjo', { size: 13.5, fill: p.soft })}
${t(110, end + 38, 'Take k: prompt said "no fiddle, no banjo"', { size: 14, fill: p.accent, weight: 600 })}`,
  };
});
