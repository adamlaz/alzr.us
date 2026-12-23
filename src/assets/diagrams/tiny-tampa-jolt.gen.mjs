// Run: node src/assets/diagrams/tiny-tampa-jolt.gen.mjs
import { emit, rect, scale, t } from './_chart.mjs';

emit(import.meta.url, 'tiny-tampa-jolt', (p) => {
  const L = 0;
  const maxW = 300;
  const jolt = scale(0, 6.1, 0, maxW);
  const blur = scale(0, 5365, 0, maxW);
  const row = (y, label, _v, w, text, hi) =>
    `${t(L, y, label, { size: 14, fill: p.soft })}
${rect(L, y + 8, Math.max(w, 2), 18, { fill: hi ? p.accent : p.line })}
${t(L + Math.max(w, 2) + 8, y + 22, text, { size: 14.5, weight: 600, font: 'mono' })}`;
  const body = `
${t(L, 20, 'Biggest camera jolt, pixels per frame', { size: 15.5, weight: 600 })}
${row(40, 'Before', 6.1, jolt(6.1), '6.1', false)}
${row(84, 'After', 0.3, jolt(0.3), '0.3', true)}
${t(L, 160, 'Frames with a stretched, blurry map', { size: 15.5, weight: 600 })}
${row(180, 'Before', 3648, blur(3648), '3,648 of 5,365', false)}
${row(224, 'After', 1, blur(1), '1 of 5,402', true)}`;
  return { height: 276, body };
});
