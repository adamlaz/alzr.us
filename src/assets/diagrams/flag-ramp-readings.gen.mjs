// Run: node src/assets/diagrams/flag-ramp-readings.gen.mjs
import { dot, emit, line, path, rect, scale, t } from './_chart.mjs';

// [hours since start, n guest submits in the step, no-view count in the step]
const readings = [
  [4, 12, 2],
  [5, 17, 3],
  [6, 21, 4],
  [7, 24, 5],
  [10, 17, 4],
  [11, 22, 5],
  [12, 29, 5],
  [13, 34, 6],
  [14, 35, 6],
  [16, 10, 2],
  [17, 12, 2],
  [18, 13, 2],
  [19, 17, 3],
  [20, 20, 4],
  [21, 20, 4],
  [22, 23, 6],
  [23, 30, 7],
  [24, 37, 9],
  [25, 40, 12],
  [26, 50, 13],
  [27, 64, 19],
  [28, 80, 25],
];
const steps = [
  [0, 7, 'staff/25'],
  [7, 14, 'staff/50'],
  [14, 28, 'on'],
];

emit(import.meta.url, 'flag-ramp-readings', (p) => {
  const H = 230;
  const x0 = 34;
  const x1 = 400;
  const top = 36;
  const base = 194;
  const x = scale(0, 28, x0, x1);
  const y = scale(0, 40, base, top);
  const pct = ([, n, nv]) => (nv / n) * 100;

  const bands = steps
    .map(([a, b, label], i) => {
      const fill = i % 2 ? 'none' : p.grid;
      return `${rect(x(a), top - 22, x(b) - x(a), base - top + 22, { fill, rx: 0 })}
${t((x(a) + x(b)) / 2, top - 6, label, { size: 13.5, anchor: 'middle', fill: p.soft, font: 'mono' })}`;
    })
    .join('\n');

  const grid = [0, 10, 20, 30, 40]
    .map(
      (v) =>
        `${v === 30 ? '' : line(x0, y(v), x1, y(v), { stroke: p.grid })}
${t(x0 - 8, y(v) + 5, `${v}%`, { size: 13.5, anchor: 'end', fill: p.soft, font: 'mono' })}`,
    )
    .join('\n');

  const hours = [0, 7, 14, 21, 28]
    .map((h) => t(x(h), base + 24, `${h}h`, { size: 13.5, anchor: 'middle', fill: p.soft, font: 'mono' }))
    .join('\n');

  const pts = readings.map((r) => [x(r[0]), y(pct(r))]);
  const marks = readings
    .map((r, i) => {
      const [cx, cy] = pts[i];
      const last = i === readings.length - 1;
      if (last) return dot(cx, cy, 7, { fill: p.accent, stroke: p.page, sw: 2 });
      // Solid once the step has 20 submits (the bar counts); hollow before that.
      return r[1] >= 20
        ? dot(cx, cy, 4.5, { fill: p.text, stroke: p.page, sw: 1.5 })
        : dot(cx, cy, 4.5, { fill: p.page, stroke: p.text, sw: 2 });
    })
    .join('\n');

  const lastPt = pts[pts.length - 1];
  return {
    height: H,
    body: `
${bands}
${grid}
${line(x0, y(30), x1, y(30), { stroke: p.accent, sw: 1.75, dash: '5 4' })}
${t(x0 + 4, y(30) - 7, '30% limit', { size: 13.5, fill: p.accent, weight: 600 })}
${line(x0, base, x1, base, { stroke: p.line })}
${hours}
${path(pts, { stroke: p.text, sw: 1.75 })}
${marks}
${t(lastPt[0] - 12, lastPt[1] - 22, '31.2%', { size: 18, weight: 600, anchor: 'end', fill: p.accent, font: 'display' })}
${t(lastPt[0] - 12, lastPt[1] - 6, '25 of 80', { size: 13.5, anchor: 'end', fill: p.soft })}`,
  };
});
