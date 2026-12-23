// Run: node src/assets/diagrams/tiny-tampa-feed.gen.mjs
import { dot, emit, line, rect, t } from './_chart.mjs';

emit(import.meta.url, 'tiny-tampa-feed', (p) => {
  const feed = (y, h = 48) => rect(318, y, 100, h, { fill: 'none', stroke: p.text, sw: 1.5 });
  const rows = [
    { y: 14, name: "Agent's machine", sub: 'first test', ok: true, word: 'answers at once' },
    { y: 94, name: 'Vercel, Virginia', sub: 'the first try', ok: false, word: 'stalls, never answers' },
    { y: 174, name: 'Vercel, Frankfurt', sub: 'the fix', ok: true, word: 'answers every time' },
  ];
  let body = '';
  for (const r of rows) {
    const cy = r.y + 24;
    body += rect(0, r.y, 138, 48, { fill: 'none', stroke: r.ok ? p.accent : p.line, sw: r.ok ? 2 : 1.5 });
    body += t(10, r.y + 21, r.name, { size: 14.5, weight: 600 });
    body += t(10, r.y + 39, r.sub, { size: 13.5, fill: p.soft });
    body += line(138, cy, 318, cy, {
      stroke: r.ok ? p.accent : p.line,
      sw: r.ok ? 3 : 2.5,
      dash: r.ok ? undefined : '2 7',
    });
    if (!r.ok) {
      body += t(228, cy - 10, '?', { size: 18, weight: 600, anchor: 'middle', font: 'display', fill: p.text });
    } else {
      body += dot(312, cy, 4.5, { fill: p.accent });
    }
    body += t(228, cy + 24, r.word, { size: 13.5, anchor: 'middle', fill: p.soft });
    body += feed(r.y);
    body += t(368, r.y + 21, 'Ship feed', { size: 14.5, weight: 600, anchor: 'middle' });
    body += t(368, r.y + 39, 'aisstream.io', { size: 13.5, anchor: 'middle', fill: p.soft, font: 'mono' });
  }
  return { height: 248, body };
});
