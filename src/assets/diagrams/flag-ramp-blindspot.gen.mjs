// Run: node src/assets/diagrams/flag-ramp-blindspot.gen.mjs
import { emit, line, rect, t } from './_chart.mjs';

const rows = [
  ['Membership writes', 'watched', 'stayed quiet'],
  ['Server errors', 'watched', 'stayed quiet'],
  ['Share views', 'not watched', 'down about 95%'],
];

emit(import.meta.url, 'flag-ramp-blindspot', (p) => {
  const rowH = 78;
  const top = 44;
  const body = rows
    .map(([name, watched, result], i) => {
      const y = top + i * rowH;
      const hot = i === 2;
      const mark = hot
        ? `${rect(4, y + 12, 18, 18, { fill: 'none', stroke: p.accent, sw: 2, dash: '3 3', rx: 3 })}`
        : `${rect(4, y + 12, 18, 18, { fill: p.text, rx: 3 })}`;
      return `${hot ? rect(0, y - 6, 420, rowH - 4, { fill: p.grid, rx: 6 }) : ''}
${mark}
${t(34, y + 27, name, { size: 17, weight: 600 })}
${t(34, y + 52, watched, { size: 13.5, fill: hot ? p.accent : p.soft, font: 'mono', weight: hot ? 600 : 400 })}
${t(416, y + 27, result, { size: hot ? 20 : 15, weight: hot ? 600 : 400, anchor: 'end', font: hot ? 'display' : undefined, fill: hot ? p.accent : p.text })}
${hot ? t(416, y + 52, 'for about 41 hours', { size: 13.5, anchor: 'end', fill: p.soft }) : ''}
${i < 2 ? line(0, y + rowH - 8, 420, y + rowH - 8, { stroke: p.grid }) : ''}`;
    })
    .join('\n');
  return {
    height: top + 3 * rowH + 8,
    body: `
${t(0, 18, 'SIGNAL', { size: 13.5, fill: p.soft, spacing: 1.2, weight: 600 })}
${t(416, 18, 'DURING THE OUTAGE', { size: 13.5, fill: p.soft, spacing: 1.2, weight: 600, anchor: 'end' })}
${body}`,
  };
});
