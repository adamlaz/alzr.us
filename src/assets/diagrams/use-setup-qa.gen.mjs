// Run: node src/assets/diagrams/use-setup-qa.gen.mjs
import { dot, emit, t } from './_chart.mjs';

emit(import.meta.url, 'use-setup-qa', (p) => {
  const mine = 45;
  const total = 54;
  const cols = 18;
  const pitch = 22.6;
  const r = 7.6;
  const top = 74;
  const marks = Array.from({ length: total }, (_, i) => {
    const x = 11 + (i % cols) * pitch;
    const y = top + Math.floor(i / cols) * pitch;
    return i < mine
      ? dot(x, y, r, { fill: p.accent, stroke: p.accent, sw: 2 })
      : dot(x, y, r, { fill: p.page, stroke: p.text, sw: 2 });
  });
  const rows = Math.ceil(total / cols);
  const ky = top + (rows - 1) * pitch + 34;
  return {
    height: ky + 12,
    body: `
${t(3, 28, '45', { size: 34, weight: 500, font: 'display', fill: p.accent })}
${t(52, 28, 'of 54 were mine', { size: 17, weight: 600 })}
${t(52, 48, 'tasks in QA that Saturday', { size: 14, fill: p.soft })}
${marks.join('\n')}
${dot(8, ky, 6.5, { fill: p.accent, stroke: p.accent, sw: 2 })}
${t(22, ky + 5, 'Mine', { size: 13.5, fill: p.soft })}
${dot(88, ky, 6.5, { fill: p.page, stroke: p.text, sw: 2 })}
${t(102, ky + 5, "Everyone else's, 9 in all", { size: 13.5, fill: p.soft })}`,
  };
});
