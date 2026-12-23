// Run: node src/assets/diagrams/reel-grid-path.gen.mjs
import { dot, emit, line, rect, t } from './_chart.mjs';

emit(import.meta.url, 'reel-grid-path', (p) => {
  const steps = [
    ['Release page', 'what shipped, read by an agent'],
    ['Script gate', 'a person approves the words first'],
    ['Render', 'one clip per story, one music track'],
    ['Slack post', 'three lines and a Watch button'],
    ['Thread', 'one reply per story, with a thumbnail'],
    ['Player', 'plays every story back to back'],
  ];
  const rowH = 54;
  const top = 8;
  const cx = 14;
  const body = steps
    .map(([name, sub], i) => {
      const y = top + i * rowH + 16;
      const last = i === steps.length - 1;
      const gate = i === 1;
      const seg = i < steps.length - 1 ? line(cx, y + 9, cx, y + rowH - 9, { stroke: p.line, sw: 1.5 }) : '';
      return `${seg}
${dot(cx, y, 7, { fill: gate || last ? p.accent : p.page, stroke: gate || last ? p.page : p.text, sw: 2 })}
${t(38, y + 5, name, { size: 17, weight: 600, fill: gate ? p.accent : p.text })}
${t(38, y + 25, sub, { size: 14, fill: p.soft })}`;
    })
    .join('\n');
  const H = top + steps.length * rowH + 4;
  const note = rect(290, top + 1 * rowH - 2, 118, 44, { rx: 3, fill: 'none', stroke: p.accent, sw: 1.25 });
  const noteT = `${t(349, top + 1 * rowH + 16, 'nothing renders', { size: 14, anchor: 'middle', fill: p.accent })}${t(349, top + 1 * rowH + 34, 'before the yes', { size: 14, anchor: 'middle', fill: p.accent })}`;
  return { height: H + 8, body: `${body}\n${note}\n${noteT}` };
});
