// Run: node src/assets/diagrams/room-rename-area-id.gen.mjs
import { emit, line, rect, t } from './_chart.mjs';

const arrow = (x1, y, x2, p) =>
  `${line(x1, y, x2, y, { stroke: p.line, sw: 1.5 })}${line(x2 - 6, y - 4, x2, y, { stroke: p.line, sw: 1.5 })}${line(x2 - 6, y + 4, x2, y, { stroke: p.line, sw: 1.5 })}`;

emit(import.meta.url, 'room-rename-area-id', (p) => {
  return {
    height: 262,
    body: `
${t(0, 16, 'Rename in place', { size: 15, weight: 600 })}
${rect(0, 28, 150, 52, { stroke: p.line, sw: 1.5 })}
${t(12, 48, 'Living Room', { size: 15 })}
${t(12, 68, 'id: living_room', { size: 13.5, font: 'mono', fill: p.soft })}
${arrow(158, 54, 202, p)}
${rect(210, 28, 200, 52, { stroke: p.line, sw: 1.5 })}
${t(222, 48, 'Piano Room', { size: 15 })}
${t(222, 68, 'id: living_room', { size: 13.5, font: 'mono', weight: 600 })}
${t(0, 104, 'The label changed. The ID did not, and it leaks into', { size: 14, fill: p.soft })}
${t(0, 122, 'every area-targeted automation written from now on.', { size: 14, fill: p.soft })}
${line(0, 142, 420, 142, { stroke: p.grid })}
${t(0, 168, 'Recreate the area', { size: 15, weight: 600 })}
${rect(0, 180, 120, 44, { stroke: p.line, sw: 1.5, dash: '4 3' })}
${t(12, 199, 'living_room', { size: 13.5, font: 'mono', fill: p.soft })}
${t(12, 216, 'deleted last', { size: 13.5, fill: p.soft })}
${arrow(128, 202, 162, p)}
${t(166, 197, 'move devices', { size: 13.5, fill: p.soft })}
${t(166, 214, 'and overrides', { size: 13.5, fill: p.soft })}
${arrow(290, 202, 304, p)}
${rect(312, 180, 108, 44, { fill: p.accent })}
${t(322, 199, 'piano_room', { size: 13.5, font: 'mono', fill: p.onAccent, weight: 600 })}
${t(322, 216, 'new ID', { size: 13.5, fill: p.onAccent })}
${t(0, 252, 'Cost: the new area loses its picture, icon and Google Home link.', { size: 13.5, fill: p.soft })}`,
  };
});
