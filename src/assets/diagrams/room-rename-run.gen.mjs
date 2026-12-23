// Run: node src/assets/diagrams/room-rename-run.gen.mjs
import { dot, emit, line, scale, t } from './_chart.mjs';

emit(import.meta.url, 'room-rename-run', (p) => {
  const x = scale(10, 17, 24, 396);
  const Y = 120;
  const ticks = [10, 11, 12, 13, 14, 15, 16, 17]
    .map(
      (m) =>
        `${line(x(m), Y - 4, x(m), Y + 4, { stroke: p.line })}
${t(x(m), Y + 22, `:${m}`, { size: 13.5, anchor: 'middle', fill: p.soft, font: 'mono' })}`,
    )
    .join('\n');
  return {
    height: 274,
    body: `
${line(x(10), Y, x(17), Y, { stroke: p.line })}
${ticks}
${line(x(13), Y, x(17), Y, { stroke: p.accent, sw: 7 })}
${dot(x(10), Y, 6, { fill: p.page, stroke: p.text, sw: 2.5 })}
${dot(x(13), Y, 7, { fill: p.page, stroke: p.text, sw: 2.5 })}
${dot(x(16), Y, 6, { fill: p.page, stroke: p.text, sw: 2.5 })}
${dot(x(17), Y, 6.5, { fill: p.accent, stroke: p.page, sw: 2 })}
${t(x(10) - 6, 22, '12:10', { size: 22, weight: 500, font: 'display' })}
${t(x(10) - 6, 42, '"Approve, start"', { size: 14 })}
${t(x(10) - 6, 60, 'Backup (1.5 GB) first', { size: 14, fill: p.soft })}
${line(x(10), 70, x(10), Y - 10, { stroke: p.faint })}
${t(x(13) + 8, 176, '12:13', { size: 22, weight: 500, font: 'display', anchor: 'middle' })}
${t(x(13) + 8, 196, 'Run 1 fails: invalid_info', { size: 14, anchor: 'middle' })}
${t(x(13) + 8, 214, 'stale temperature link on', { size: 14, anchor: 'middle', fill: p.soft })}
${t(x(13) + 8, 232, 'the old areas; field dropped', { size: 14, anchor: 'middle', fill: p.soft })}
${t(x(13) + 8, 250, 'Run 2: 22 devices, 300 IDs', { size: 14, anchor: 'middle', weight: 600 })}
${t(x(16) - 4, 22, '12:16', { size: 22, weight: 500, font: 'display', anchor: 'end' })}
${t(x(16) - 4, 42, 'Dashboards saved,', { size: 14, anchor: 'end' })}
${t(x(16) - 4, 60, 'checks pass', { size: 14, anchor: 'end', fill: p.soft })}
${t(406, 92, '12:17', { size: 22, weight: 500, font: 'display', anchor: 'end', fill: p.accent })}
${line(x(16), 70, x(16), Y - 10, { stroke: p.faint })}`,
  };
});
