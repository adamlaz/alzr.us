// Run: node src/assets/diagrams/flag-ramp-gap.gen.mjs
import { emit, line, rect, t } from './_chart.mjs';

emit(import.meta.url, 'flag-ramp-gap', (p) => {
  const card = (
    y,
    title,
    sub,
    lines,
    o = {},
  ) => `${rect(0, y, 420, 122, { fill: p.node, stroke: o.stroke ?? p.border, sw: o.sw ?? 1.5, rx: 6 })}
${t(16, y + 26, title, { size: 16, weight: 600 })}
${t(16, y + 46, sub, { size: 13.5, fill: p.soft })}
${lines.map(([k, v], i) => `${t(16, y + 74 + i * 22, k, { size: 14.5, fill: p.soft, font: 'mono' })}${t(200, y + 74 + i * 22, v, { size: 14.5, weight: 600, font: 'mono', fill: o.val ?? p.text })}`).join('\n')}`;

  return {
    height: 380,
    body: `
${card(0, "The bot's state file", 'what the bot believes', [
  ['status', 'paused_by_human'],
  ['last_written', 'staff / 25'],
])}
${t(210, 156, 'not equal', { size: 15, anchor: 'middle', weight: 600, font: 'mono', fill: p.accent })}
${line(210, 130, 210, 142, { stroke: p.accent, sw: 2 })}
${line(210, 166, 210, 178, { stroke: p.accent, sw: 2 })}
${card(
  188,
  'The live config',
  'what guests actually get',
  [
    ['share_guest', 'on'],
    ['share_guest_percent', '50'],
  ],
  { stroke: p.accent, sw: 2, val: p.accent },
)}
${rect(0, 330, 420, 44, { fill: 'none', stroke: p.text, sw: 1.5, dash: '6 4', rx: 6 })}
${t(16, 357, 'Missing: a command for "a human finished the ladder"', { size: 14.5, fill: p.text })}`,
  };
});
