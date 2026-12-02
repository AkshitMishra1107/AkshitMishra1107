import { createCanvas } from '@napi-rs/canvas';
import { writeFile } from 'node:fs/promises';
import { paintSwimmer } from '../site/dolphin-scene.mjs';

const assets = new URL('../site/assets/', import.meta.url);
const palette = {
  backdrop: '#0c151e', panel: '#101d29', border: '#2d4454',
  faint: '#385569', muted: '#a9bfce', ink: '#e8f3f6', green: '#93ebbd', violet: '#b9acf3',
};
const font = 'SFMono-Regular,Consolas,Liberation Mono,monospace';
const projects = [
  ['Checkout Compass', '4.3M GA4 source events · 92 days', '822,743 events in the ordered funnel'],
  ['NAVGuard', '42 quality rules · 15 models verified'],
  ['xv6 Plus', 'RISC-V copy-on-write, paging, threads'],
  ['YouTube AWS ETL', '120,746 cleaned observations'],
];
const escape = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const rect = (x, y, width, height, fill, radius = 0, stroke = 'none') =>
  `<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="${radius}" fill="${fill}" stroke="${stroke}"/>`;
const label = (x, y, value, size, fill = palette.ink, weight = 400) =>
  `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" fill="${fill}">${escape(value)}</text>`;
const rule = (x1, y, x2) => `<path d="M${x1} ${y}H${x2}" stroke="${palette.border}"/>`;

function dolphinGlyphs() {
  const canvas = createCanvas(690, 260);
  const context = canvas.getContext('2d');
  paintSwimmer(context, canvas.width, canvas.height, { x: .5, y: .51, facing: 1, tilt: -.02, time: 0 });
  const columns = 52;
  const rows = 15;
  const scaled = createCanvas(columns, rows).getContext('2d');
  scaled.drawImage(canvas, 191, 55, 300, 131, 0, 0, columns, rows);
  const pixels = scaled.getImageData(0, 0, columns, rows).data;
  const ramp = ' .:+*#%@';
  return Array.from({ length: rows }, (_, y) => Array.from({ length: columns }, (_, x) => {
    const i = (y * columns + x) * 4;
    const [r, g, b, alpha] = pixels.subarray(i, i + 4);
    if (alpha < 27) return ' ';
    const light = (r * .21 + g * .72 + b * .07) / 255;
    return ramp[Math.min(ramp.length - 1, Math.max(1, Math.round(light * alpha / 255 * 8)))];
  }).join(''));
}

function swimmer(animated) {
  const glyphs = dolphinGlyphs();
  const cellWidth = 5.18;
  const lineHeight = 9.0;
  const startX = -(glyphs[0].length * cellWidth) / 2;
  const startY = -((glyphs.length - 2) * lineHeight) / 2;
  const body = glyphs.map((row, index) => {
    const first = row.search(/\S/);
    if (first < 0) return '';
    const content = row.slice(first).trimEnd();
    const x = (startX + first * cellWidth).toFixed(2);
    const color = index < 5 ? '#83b9cb' : index < 10 ? '#a0e8d5' : '#bdf5db';
    return `<text x="${x}" y="${startY + index * lineHeight}" textLength="${(content.length * cellWidth).toFixed(2)}" lengthAdjust="spacingAndGlyphs" font-size="9.25" font-weight="600" fill="${color}" xml:space="preserve">${escape(content)}</text>`;
  }).filter(Boolean).join('\n');
  if (!animated) return body;
  return [
    '<g>',
    '<animateTransform attributeName="transform" type="translate" values="0 -7;19 -12;22 -2;0 11;-21 6;-20 -4;0 -7" keyTimes="0;.20;.29;.52;.72;.81;1" keySplines=".4 0 .6 1;.4 0 .6 1;.4 0 .6 1;.4 0 .6 1;.4 0 .6 1;.4 0 .6 1" calcMode="spline" dur="9s" repeatCount="indefinite"/>',
    '<g>',
    '<animateTransform attributeName="transform" type="scale" values="1 1;1 1;-1 1;-1 1;1 1;1 1" keyTimes="0;.22;.28;.74;.80;1" dur="9s" repeatCount="indefinite"/>',
    body,
    '</g>',
    '</g>',
  ].join('\n');
}

function dolphinPanel(x, y, width, height, animated) {
  return [
    rect(x, y, width, height, palette.panel, 8, palette.border),
    `<g transform="translate(${x + width / 2} ${y + height / 2})">`,
    '<ellipse rx="141" ry="62" fill="url(#water)"/>',
    '<g fill="none" stroke="#36605f" opacity=".72">',
    '<ellipse rx="140" ry="61" stroke-dasharray="2 5"/>',
    '<ellipse rx="115" ry="45" stroke-dasharray="2 4"/>',
    '<path d="M-145 0H145M0-69V69" stroke-dasharray="1 6"/>',
    '</g>',
    '<g fill="#82caaa" opacity=".65"><circle cx="-124" cy="-36" r="2"/><circle cx="115" cy="44" r="2"/><circle cx="72" cy="-52" r="1.5"/></g>',
    swimmer(animated),
    '</g>',
  ];
}

function wideProfile() {
  const x = 358;
  const detail = 519;
  const right = 816;
  return [
    label(x, 81, 'Akshit Mishra', 28, palette.ink, 700),
    label(x, 104, 'Data engineering & analytics', 14, palette.green),
    label(x, 130, 'Python / SQL / dbt / AWS / Power BI', 12, palette.muted),
    rule(x, 148, right),
    label(x, 173, 'Featured work', 13, palette.violet, 700),
    ...projects.flatMap(([project, primary, secondary], index) => {
      const y = [199, 248, 276, 304][index];
      return [
        label(x, y, project, 12.5, palette.ink, 700),
        label(detail, y, primary, 12, palette.green),
        secondary ? label(detail, y + 17, secondary, 11, palette.muted) : '',
      ];
    }),
    rule(x, 323, right),
    label(x, 341, 'GitHub snapshot', 10.5, palette.violet),
    label(detail, 341, '117 contributions across 24 active days', 10.5, palette.muted),
  ];
}

function compactProfile() {
  const x = 24;
  return [
    label(x, 268, 'Akshit Mishra', 26, palette.ink, 700),
    label(x, 292, 'Data engineering & analytics', 13, palette.green),
    label(x, 316, 'Python / SQL / dbt / AWS / Power BI', 12, palette.muted),
    rule(x, 332, 376),
    label(x, 356, 'Featured work', 13, palette.violet, 700),
    ...projects.flatMap(([project, primary, secondary], index) => {
      const y = [381, 448, 496, 544][index];
      return [
        label(x, y, project, 13, palette.ink, 700),
        label(x, y + 19, primary, 12, palette.green),
        secondary ? label(x, y + 36, secondary, 11, palette.muted) : '',
      ];
    }),
    rule(x, 582, 376),
    label(x, 604, '117 GitHub contributions across 24 active days', 11, palette.muted),
  ];
}

function terminal(compact, animated) {
  const width = compact ? 400 : 840;
  const height = compact ? 624 : 362;
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" font-family="${font}" role="img" aria-labelledby="title description">`,
    '<title id="title">Akshit Mishra’s terminal profile</title>',
    '<desc id="description">An ASCII dolphin alongside Akshit Mishra’s data engineering tools and four featured projects. Exact metrics and project links appear below the image.</desc>',
    '<defs><radialGradient id="water"><stop stop-color="#346356" stop-opacity=".64"/><stop offset="1" stop-color="#346356" stop-opacity="0"/></radialGradient></defs>',
    rect(.5, .5, width - 1, height - 1, palette.backdrop, 12, palette.border),
    label(24, 27, 'akshit@github', 12, palette.green, 700),
    label(119, 27, '$ profile', 12, palette.muted),
    rule(21, 41, width - 21),
    ...dolphinPanel(24, 56, compact ? 352 : 310, compact ? 182 : 286, animated),
    ...(compact ? compactProfile() : wideProfile()),
    '</svg>',
  ].filter(Boolean).join('\n') + '\n';
}

for (const [compact, animated, name] of [
  [false, true, 'github-overview.svg'],
  [false, false, 'github-overview-still.svg'],
  [true, true, 'github-overview-compact.svg'],
  [true, false, 'github-overview-compact-still.svg'],
]) {
  await writeFile(new URL(name, assets), terminal(compact, animated));
}
