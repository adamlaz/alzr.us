// Run: node src/assets/diagrams/escalations-count-then-empty.gen.mjs
import { dot, emit, line, rect, t } from './_chart.mjs';

const tile = (x, y, kind, p) => {
  if (kind === 'B') {
    return `${rect(x, y, 24, 24, { fill: p.grid, stroke: p.text, sw: 1.5, rx: 3 })}${t(x + 12, y + 17, 'B', { size: 13.5, anchor: 'middle', font: 'mono', weight: 600 })}`;
  }
  if (kind === 'A') {
    return `${rect(x, y, 24, 24, { fill: p.accent, rx: 3 })}${t(x + 12, y + 17, 'A', { size: 13.5, anchor: 'middle', font: 'mono', weight: 600, fill: p.onAccent })}`;
  }
  return rect(x, y, 24, 24, { stroke: p.faint, sw: 1.5, rx: 3, dash: '3 3' });
};
const strip = (y, kind, p) => Array.from({ length: 8 }, (_, i) => tile(44 + i * 30, y, kind, p)).join('\n');

emit(import.meta.url, 'escalations-count-then-empty', (p) => {
  const circles = [19, 93, 223, 333];
  const nums = circles
    .map((cy, i) => {
      const last = i === circles.length - 1;
      return `${dot(16, cy, 11, { fill: last ? p.accent : p.page, stroke: last ? p.accent : p.text, sw: 1.5 })}${t(16, cy + 5, String(i + 1), { size: 13.5, anchor: 'middle', font: 'mono', weight: 600, fill: last ? p.onAccent : p.text })}`;
    })
    .join('\n');
  const rail = [
    line(16, 31, 16, 81, { stroke: p.line }),
    line(16, 105, 16, 211, { stroke: p.line }),
    line(16, 235, 16, 321, { stroke: p.line }),
  ].join('\n');
  return {
    height: 412,
    body: `
${rail}
${nums}
${t(44, 24, 'The page loads and shows the count', { size: 15, weight: 600 })}
${t(44, 44, 'About a thousand memories, in the member\u2019s own words.', { size: 14, fill: p.soft })}

${t(44, 98, 'Newest files first, photo backs included', { size: 15, weight: 600 })}
${t(44, 118, 'The owner\u2019s newest hundred or so originals were all backs.', { size: 14, fill: p.soft })}
${strip(130, 'B', p)}
${t(44, 174, 'Page one upstream: full', { size: 14, fill: p.soft })}

${t(44, 228, 'The client drops backs from each page', { size: 15, weight: 600 })}
${strip(240, 'X', p)}
${t(44, 284, 'Page one on screen: empty', { size: 14, fill: p.soft })}
${t(300, 256, 'every call', { size: 14, font: 'mono', fill: p.soft })}
${t(300, 274, 'returned 200', { size: 14, font: 'mono', fill: p.soft })}

${t(44, 338, 'The fix: ask for fronts only', { size: 15, weight: 600, fill: p.accent })}
${strip(350, 'A', p)}
${t(44, 394, 'Page one: full of photos', { size: 14, fill: p.soft })}`,
  };
});
