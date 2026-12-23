// Run: node src/assets/diagrams/room-rename-touch.gen.mjs
import { emit, line, rect, scale, t } from './_chart.mjs';

const yaml = [
  ['scenes.yaml', 26],
  ['scene_controllers.yaml', 24],
  ['templates.yaml', 10],
  ['scripts.yaml', 10],
  ['big_tv.yaml', 9],
  ['routines.yaml', 6],
];
const dash = [
  ['areas', 6],
  ['main', 3],
  ['rooms', 3],
];

emit(import.meta.url, 'room-rename-touch', (p) => {
  // Top: the chain 2 -> 22 -> 304
  const chain = [
    [6, '2', 'areas'],
    [146, '22', 'devices'],
    [286, '304', 'entity IDs'],
  ];
  let body = chain
    .map(
      ([x, n, l]) =>
        `${t(x, 34, n, { size: 34, weight: 500, font: 'display', fill: l === 'entity IDs' ? p.accent : p.text })}
${t(x, 56, l, { size: 14, fill: p.soft })}`,
    )
    .join('\n');
  body += `\n${line(70, 26, 124, 26, { stroke: p.line })}${line(120, 22, 126, 26, { stroke: p.line })}${line(120, 30, 126, 26, { stroke: p.line })}`;
  body += `\n${line(220, 26, 264, 26, { stroke: p.line })}${line(260, 22, 266, 26, { stroke: p.line })}${line(260, 30, 266, 26, { stroke: p.line })}`;

  // Split bar of 304: 135 enabled (solid) and 169 disabled (outline)
  const bx = scale(0, 304, 6, 414);
  const by = 82;
  body += `
${rect(bx(0), by, bx(135) - bx(0) - 2, 22, { fill: p.accent, rx: 3 })}
${rect(bx(135), by, bx(304) - bx(135), 22, { fill: 'none', stroke: p.accent, sw: 2, rx: 3 })}
${t(bx(0), by + 42, '135 enabled', { size: 14, weight: 600 })}
${t(bx(304), by + 42, '169 disabled', { size: 14, weight: 600, anchor: 'end' })}
${t(bx(304), by + 60, '133 are Z-Wave config entities', { size: 13.5, anchor: 'end', fill: p.soft })}
${t(bx(0), by + 60, 'on three controllers', { size: 13.5, fill: p.soft, anchor: 'start' })}`;
  // The second small note collides with first; place first under right side only
  body = body.replace(
    `${t(bx(0), by + 60, 'on three controllers', { size: 13.5, fill: p.soft, anchor: 'start' })}`,
    '',
  );

  // Where the old names were typed in
  let y = 174;
  body += `\n${t(6, y, 'Where the old IDs were typed in', { size: 15, weight: 600 })}`;
  y += 14;
  const x = scale(0, 26, 0, 120);
  const L = 188;
  for (const [name, n] of yaml) {
    body += `
${t(L - 8, y + 15, name, { size: 13.5, font: 'mono', anchor: 'end' })}
${rect(L, y + 3, x(n), 14, { fill: p.line })}
${t(L + x(n) + 6, y + 15, String(n), { size: 13.5, font: 'mono', weight: 600 })}`;
    y += 26;
  }
  body += `\n${t(L - 8, y + 18, 'six YAML files, 85 hits', { size: 13.5, anchor: 'end', fill: p.soft })}`;
  y += 38;
  for (const [name, n] of dash) {
    body += `
${t(L - 8, y + 15, `dashboard: ${name}`, { size: 13.5, font: 'mono', anchor: 'end' })}
${rect(L, y + 3, x(n), 14, { fill: 'none', stroke: p.text, sw: 1.8 })}
${t(L + x(n) + 6, y + 15, String(n), { size: 13.5, font: 'mono', weight: 600 })}`;
    y += 26;
  }
  body += `\n${t(L - 8, y + 18, 'three dashboards, 12 hits', { size: 13.5, anchor: 'end', fill: p.soft })}`;
  return { height: y + 30, body };
});
