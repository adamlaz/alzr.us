// Run: node src/assets/diagrams/flag-ramp-states.gen.mjs
import { emit, line, rect, t } from './_chart.mjs';

const steps = [
  ['staff / 0', 'staff-only, no guests'],
  ['staff / 25', '25% of guest tokens'],
  ['staff / 50', '50% of guest tokens'],
  ['on', 'every guest'],
  ['done', 'held 24 hours'],
];

emit(import.meta.url, 'flag-ramp-states', (p) => {
  const bx = 2;
  const bw = 158;
  const bh = 46;
  const gap = 38;
  const y0 = 4;
  const yAt = (i) => y0 + i * (bh + gap);
  const mid = (i) => yAt(i) + bh / 2;
  const rx = 262;
  const rw = 156;
  const busX = 238;

  const boxes = steps
    .map(([name, sub], i) => {
      const last = i === steps.length - 1;
      return `${rect(bx, yAt(i), bw, bh, { fill: last ? p.accent : p.node, stroke: last ? p.accent : p.border, sw: 1.5, rx: 6 })}
${t(bx + 14, yAt(i) + 20, name, { size: 16, weight: 600, font: 'mono', fill: last ? p.onAccent : p.text })}
${t(bx + 14, yAt(i) + 38, sub, { size: 13.5, fill: last ? p.onAccent : p.soft })}`;
    })
    .join('\n');

  const arrow = (i, label) => {
    const xm = bx + 28;
    const ya = yAt(i) + bh;
    const yb = yAt(i + 1);
    return `${line(xm, ya, xm, yb - 1, { stroke: p.text, sw: 2 })}
${line(xm - 5, yb - 8, xm, yb - 1, { stroke: p.text, sw: 2 })}
${line(xm + 5, yb - 8, xm, yb - 1, { stroke: p.text, sw: 2 })}
${t(xm + 14, ya + 24, label, { size: 13.5, fill: p.soft, font: 'mono' })}`;
  };

  // Rollback bus: dashed stubs from the three measured steps into one box.
  const rbY0 = yAt(2) + 70; // rolled back box top
  const rbH = 100;
  const rbMid = rbY0 + rbH / 2;
  const stubs = [1, 2, 3]
    .map((i) => line(bx + bw, mid(i), busX, mid(i), { stroke: p.accent, sw: 1.75, dash: '5 4' }))
    .join('\n');
  const bus = `${line(busX, mid(1), busX, rbMid, { stroke: p.accent, sw: 1.75, dash: '5 4' })}
${line(busX, mid(3), busX, rbMid, { stroke: p.accent, sw: 1.75, dash: '5 4' })}
${line(busX, rbMid, rx - 1, rbMid, { stroke: p.accent, sw: 2 })}
${line(rx - 9, rbMid - 5, rx - 1, rbMid, { stroke: p.accent, sw: 2 })}
${line(rx - 9, rbMid + 5, rx - 1, rbMid, { stroke: p.accent, sw: 2 })}`;

  const rolled = `${rect(rx, rbY0, rw, rbH, { fill: p.node, stroke: p.accent, sw: 2, rx: 6 })}
${t(rx + 12, rbY0 + 24, 'Rolled back', { size: 16, weight: 600, font: 'mono' })}
${t(rx + 12, rbY0 + 44, 'writes staff / 0', { size: 13.5, fill: p.soft })}
${t(rx + 12, rbY0 + 66, 'no-view over 30%', { size: 13.5 })}
${t(rx + 12, rbY0 + 84, 'on 20+ submits', { size: 13.5 })}`;

  const yPause = yAt(4) + bh + 34;
  const pause = `${rect(bx, yPause, 416, 84, { fill: 'none', stroke: p.text, sw: 1.5, dash: '6 4', rx: 6 })}
${t(bx + 14, yPause + 24, 'Paused by human', { size: 16, weight: 600, font: 'mono' })}
${t(bx + 14, yPause + 46, 'From any step: the live config differs from', { size: 13.5, fill: p.soft })}
${t(bx + 14, yPause + 66, 'what the bot last wrote, or a pause file exists.', { size: 13.5, fill: p.soft })}`;

  const foot = yPause + 84 + 26;
  return {
    height: foot + 28,
    body: `
${boxes}
${arrow(0, 'launch')}
${arrow(1, 'after 6h, 20+ submits')}
${arrow(2, 'after 6h, 20+ submits')}
${arrow(3, 'held 24h, 20+ submits')}
${stubs}
${bus}
${rolled}
${pause}
${t(bx, foot, 'Rolled back, paused and done are all terminal.', { size: 13.5, fill: p.soft })}
${t(bx, foot + 20, 'Only a human reset leaves them.', { size: 13.5, fill: p.soft })}`,
  };
});
