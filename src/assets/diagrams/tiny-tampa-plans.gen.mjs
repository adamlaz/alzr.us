// Run: node src/assets/diagrams/tiny-tampa-plans.gen.mjs
import { emit, line, path, rect, t } from './_chart.mjs';

emit(import.meta.url, 'tiny-tampa-plans', (p) => {
  const arrow = (x1, y1, x2, y2) =>
    `${line(x1, y1, x2, y2, { stroke: p.text, sw: 2 })}${path(
      [
        [x2 - 8, y2 - 6],
        [x2, y2],
        [x2 - 8, y2 + 6],
      ],
      { stroke: p.text, sw: 2 },
    )}`;
  const body = `
${rect(0, 6, 150, 56, { stroke: p.line, sw: 1.5 })}
${t(12, 30, 'Claude Code plan', { size: 14.5, weight: 600 })}
${t(12, 49, 'first draft', { size: 13.5, fill: p.soft })}
${rect(0, 78, 150, 56, { stroke: p.line, sw: 1.5 })}
${t(12, 102, 'Antigravity plan', { size: 14.5, weight: 600 })}
${t(12, 121, 'asked for separately', { size: 13.5, fill: p.soft })}
${arrow(150, 34, 218, 62)}
${arrow(150, 106, 218, 78)}
${rect(224, 14, 196, 112, { stroke: p.accent, sw: 2.5 })}
${t(238, 42, 'One unified plan', { size: 15.5, weight: 600 })}
${t(238, 64, '397 lines', { size: 22, weight: 500, font: 'display', fill: p.accent })}
${t(238, 88, 'ends in a log of where', { size: 13.5, fill: p.soft })}
${t(238, 106, 'they disagreed, and why', { size: 13.5, fill: p.soft })}
${line(0, 160, 420, 160, { stroke: p.faint, sw: 1 })}
${t(0, 190, 'One disagreement the log settled', { size: 15.5, weight: 600 })}
${rect(0, 204, 190, 62, { stroke: p.line, sw: 1.5, dash: '4 4' })}
${t(10, 227, 'Rotate flat sprites', { size: 14.5, weight: 600 })}
${t(10, 247, 'about 1.4x stretch at', { size: 13.5, fill: p.soft })}
${t(10, 262, 'some headings', { size: 13.5, fill: p.soft })}
${arrow(194, 235, 226, 235)}
${rect(230, 204, 190, 62, { stroke: p.accent, sw: 2.5 })}
${t(240, 227, 'Draw projected polygons', { size: 14.5, weight: 600 })}
${t(240, 247, 'the plan changed to this', { size: 13.5, fill: p.soft })}
${t(240, 262, 'before any code', { size: 13.5, fill: p.soft })}`;
  return { height: 286, body };
});
