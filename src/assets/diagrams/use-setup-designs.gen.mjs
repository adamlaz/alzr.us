// Run: node src/assets/diagrams/use-setup-designs.gen.mjs
import { emit, line, rect, t } from './_chart.mjs';

const cols = [
  {
    head: 'A job on my Mac',
    sub: 'what I almost shipped',
    cells: [
      ['WHO ACTS', ['A Wednesday job,', 'no one in the room']],
      ['WHAT IT CHANGES', ['Every linked task', 'sitting in In QA']],
      ['WHO SEES IT', ['Whoever finds', 'it afterward']],
    ],
  },
  {
    head: 'A skill in their session',
    sub: 'what shipped',
    cells: [
      ['WHO ACTS', ['The person, when', 'they run it']],
      ['WHAT IT CHANGES', ['Only tasks they', 'own, with evidence']],
      ['WHO SEES IT', ['The same person,', 'a receipt per move']],
    ],
  },
];

emit(import.meta.url, 'use-setup-designs', (p) => {
  const colW = 200;
  const gap = 20;
  const boxH = 70;
  const arrow = 22;
  const top = 58;
  const body = cols
    .map((c, ci) => {
      const x = ci * (colW + gap);
      const accent = ci === 1;
      const head = `${t(x, 18, c.head, { size: 16, weight: 600, font: 'display', fill: accent ? p.accent : p.text })}
${t(x, 38, c.sub, { size: 13.5, fill: p.soft, italic: true })}`;
      const cells = c.cells
        .map(([cap, lines], i) => {
          const y = top + i * (boxH + arrow);
          const last = i === 2;
          const box = rect(x + 1, y, colW - 2, boxH, {
            rx: 4,
            fill: last && accent ? p.accent : 'none',
            stroke: last && accent ? p.accent : last ? p.text : p.line,
            sw: last ? 2 : 1.25,
            dash: last && !accent ? '5 4' : undefined,
          });
          const ink = last && accent ? p.onAccent : p.text;
          const soft = last && accent ? p.onAccent : p.soft;
          const arr =
            i < 2
              ? `${line(x + colW / 2, y + boxH + 2, x + colW / 2, y + boxH + arrow - 3, { stroke: p.line, sw: 1.5 })}
${line(x + colW / 2 - 4, y + boxH + arrow - 8, x + colW / 2, y + boxH + arrow - 3, { stroke: p.line, sw: 1.5 })}
${line(x + colW / 2 + 4, y + boxH + arrow - 8, x + colW / 2, y + boxH + arrow - 3, { stroke: p.line, sw: 1.5 })}`
              : '';
          return `${box}
${t(x + 12, y + 20, cap, { size: 13.5, font: 'mono', fill: soft, spacing: 0.5 })}
${t(x + 12, y + 41, lines[0], { size: 15, weight: 500, fill: ink })}
${t(x + 12, y + 59, lines[1], { size: 15, weight: 500, fill: ink })}
${arr}`;
        })
        .join('\n');
      return head + cells;
    })
    .join('\n');
  return { height: top + 3 * boxH + 2 * arrow + 6, body };
});
