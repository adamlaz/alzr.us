// Run: node src/assets/diagrams/use-setup-flips.gen.mjs
import { dot, emit, t } from './_chart.mjs';

const days = [
  { label: 'Sept 2', sub: '4 of 7 merges flipped the task', flipped: 4, total: 7 },
  { label: 'Sept 4', sub: '0 of 3 merges flipped the task', flipped: 0, total: 3 },
];

emit(import.meta.url, 'use-setup-flips', (p) => {
  const pitch = 34;
  const r = 10;
  const rowH = 96;
  const body = days
    .map((d, di) => {
      const y = di * rowH;
      const marks = Array.from({ length: d.total }, (_, i) => {
        const x = 12 + i * pitch;
        return i < d.flipped
          ? dot(x, y + 56, r, { fill: p.accent, stroke: p.accent, sw: 2 })
          : dot(x, y + 56, r, { fill: p.page, stroke: p.text, sw: 2 });
      }).join('\n');
      return `${t(0, y + 16, d.label, { size: 18, weight: 500, font: 'display' })}
${t(76, y + 16, d.sub, { size: 14.5, fill: p.soft })}
${marks}`;
    })
    .join('\n');
  const ly = days.length * rowH + 10;
  return {
    height: ly + 14,
    body: `${body}
${dot(8, ly, 6.5, { fill: p.accent, stroke: p.accent, sw: 2 })}
${t(22, ly + 5, 'Moved to Done', { size: 13.5, fill: p.soft })}
${dot(160, ly, 6.5, { fill: p.page, stroke: p.text, sw: 2 })}
${t(174, ly + 5, 'Nothing happened', { size: 13.5, fill: p.soft })}`,
  };
});
