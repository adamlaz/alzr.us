// Run: node src/assets/diagrams/roofer-estimate.gen.mjs
import { dot, emit, line, t } from './_chart.mjs';

emit(import.meta.url, 'roofer-estimate', (p) => {
  const steps = [
    ['Address', 'autocomplete, then an aerial photo to confirm'],
    ['County building outline', 'Pinellas or Hillsborough GIS, near the pin only'],
    ['Merge the roof sections', 'one outline from overlapping polygons'],
    ['Flat area x pitch', 'area = footprint x hypot(1, rise / 12)'],
    ['Rate for the material', 'shingle, metal, tile or flat gives a range'],
  ];
  const X0 = 40;
  const GAP = 62;
  const Y0 = 34;
  const out = [];
  steps.forEach(([head, sub], i) => {
    const cy = Y0 + i * GAP;
    if (i < steps.length - 1) out.push(line(X0, cy + 16, X0, cy + GAP - 16, { stroke: p.line, sw: 1.5 }));
    out.push(
      dot(X0, cy, 14, {
        fill: i === 3 ? p.accent : p.page,
        stroke: i === 3 ? p.accent : p.text,
        sw: 2,
      }),
    );
    out.push(
      t(X0, cy + 5, String(i + 1), { size: 14, anchor: 'middle', weight: 600, fill: i === 3 ? p.onAccent : p.text }),
    );
    out.push(t(X0 + 28, cy - 2, head, { size: 16, weight: 600 }));
    out.push(t(X0 + 28, cy + 17, sub, { size: 13.5, fill: p.soft }));
  });
  // Fallback: no outline found, so a slider instead of making anyone trace.
  const cy = Y0 + 5 * GAP;
  out.push(line(X0, Y0 + 4 * GAP + 16, X0, cy - 16, { stroke: p.line, sw: 1.5, dash: '4 3' }));
  out.push(dot(X0, cy, 14, { fill: 'none', stroke: p.line, sw: 2, dash: '3 3' }));
  out.push(t(X0, cy + 5, 'or', { size: 14, anchor: 'middle', fill: p.soft }));
  out.push(t(X0 + 28, cy - 2, 'No outline found', { size: 16, weight: 600 }));
  out.push(t(X0 + 28, cy + 17, 'a roof-size slider replaces steps 2 to 4', { size: 13.5, fill: p.soft }));
  return { height: Y0 + 5 * GAP + 36, body: out.join('\n') };
});
