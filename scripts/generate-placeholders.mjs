import fs from 'node:fs';
import path from 'node:path';

const items = [
  { file: 'hero-box-studio.svg', w: 1600, h: 1200, title: 'HERO STUDIO PACKAGING', sub: 'Duplex + Corrugated + Rigid Watch Box · Min 3840px Master', bg: '#0E1B2C', fg: '#F6F3EE', accent: '#C9A878' },
  { file: 'finishing/foil-uv-macro.svg', w: 1400, h: 875, title: 'AFTER: FOIL STAMPING & SPOT UV', sub: 'Macro Spec · Heated Brass Die + Raised Gloss Polymer', bg: '#0E1B2C', fg: '#F6F3EE', accent: '#B8893B' },
  { file: 'finishing/raw-board-macro.svg', w: 1400, h: 875, title: 'BEFORE: RAW OFFSET PRINT', sub: 'Uncoated / Unfinished Press Sheet Macro', bg: '#EDE7DD', fg: '#0E1B2C', accent: '#A68555' },
  { file: 'products/printed-duplex-boxes.svg', w: 1200, h: 750, title: 'PRINTED DUPLEX BOXES', sub: '250–450 GSM · Multi-Colour Offset · Min 2400px Master', bg: '#F6F3EE', fg: '#0E1B2C', accent: '#B8893B' },
  { file: 'products/corrugated-boxes.svg', w: 1200, h: 750, title: 'CORRUGATED BOXES', sub: '3 / 5 / 7-Ply Kraft Shippers · Min 2400px Master', bg: '#EDE7DD', fg: '#0E1B2C', accent: '#A68555' },
  { file: 'products/hand-made-board-boxes.svg', w: 1200, h: 750, title: 'HAND-MADE RIGID BOARD BOXES', sub: '1.5–3.0mm Kappa Core · Foil & Foam Fitment', bg: '#0E1B2C', fg: '#F6F3EE', accent: '#B8893B' },
  { file: 'products/straw-board-boxes.svg', w: 1200, h: 750, title: 'STRAW BOARD BOXES', sub: 'Heavy-Gauge Rigid Tray & Lid · Pasted Wrap', bg: '#EDE7DD', fg: '#0E1B2C', accent: '#C9A878' },
  { file: 'products/corrugated-partitions.svg', w: 1200, h: 750, title: 'CORRUGATED PARTITIONS', sub: 'Interlocking Slotted Dividers · Anti-Abrasion Cells', bg: '#F6F3EE', fg: '#0E1B2C', accent: '#A68555' },
  { file: 'products/punched-foam-materials.svg', w: 1200, h: 750, title: 'PUNCHED FOAM MATERIALS', sub: 'Die-Cut EPE & EVA Protective Cavities', bg: '#14263D', fg: '#F6F3EE', accent: '#C9A878' },
  { file: 'products/paper-carry-bags.svg', w: 1200, h: 750, title: 'PAPER CARRY BAGS', sub: 'Reinforced Turnover & Base · Foil & Matte Lamination', bg: '#F6F3EE', fg: '#0E1B2C', accent: '#B8893B' },
  { file: 'products/tags.svg', w: 1200, h: 750, title: 'PRINTED HANG TAGS', sub: '300–700 GSM · Die-Cut & Foil Accents', bg: '#EDE7DD', fg: '#0E1B2C', accent: '#B8893B' },
  { file: 'products/posters.svg', w: 1200, h: 750, title: 'OFFSET POSTERS', sub: '130–250 GSM Art Paper · Showroom & SOP Charts', bg: '#F6F3EE', fg: '#0E1B2C', accent: '#0E1B2C' },
  { file: 'products/catalogs.svg', w: 1200, h: 750, title: 'TECHNICAL CATALOGS', sub: 'Saddle-Stitch & Perfect Bound · Spot UV Cover', bg: '#0E1B2C', fg: '#F6F3EE', accent: '#C9A878' },
  { file: 'products/header-cards.svg', w: 1200, h: 750, title: 'EURO-SLOT HEADER CARDS', sub: '300–400 GSM Creased & Punched Pegboard Cards', bg: '#EDE7DD', fg: '#0E1B2C', accent: '#B8893B' },
  { file: 'industries/watch.svg', w: 1200, h: 900, title: 'WATCH & HOROLOGY PACKAGING', sub: 'Rigid Kappa Boxes + Punched Foam Cradles', bg: '#0E1B2C', fg: '#F6F3EE', accent: '#B8893B' },
  { file: 'industries/automotive.svg', w: 1200, h: 900, title: 'AUTOMOTIVE & MOBILITY', sub: '5-Ply Master Cartons + Slotted Partitions', bg: '#EDE7DD', fg: '#0E1B2C', accent: '#A68555' },
  { file: 'industries/textiles.svg', w: 1200, h: 900, title: 'TEXTILES & APPAREL', sub: 'Duplex Cartons, Straw Board, Tags & Carry Bags', bg: '#F6F3EE', fg: '#0E1B2C', accent: '#B8893B' },
  { file: 'industries/pharma.svg', w: 1200, h: 900, title: 'PHARMACEUTICALS', sub: 'White-Back Mono-Cartons + Micro-Text Offset', bg: '#FCFAF7', fg: '#0E1B2C', accent: '#0E1B2C' },
  { file: 'industries/electrical.svg', w: 1200, h: 900, title: 'ELECTRICAL & ENGINEERING', sub: 'Switchgear Cartons, Foam Trays & Catalogs', bg: '#14263D', fg: '#F6F3EE', accent: '#C9A878' },
  { file: 'industries/food-dairy.svg', w: 1200, h: 900, title: 'FOOD & DAIRY', sub: 'Laminated Retail Cartons & Cold-Chain Shippers', bg: '#F6F3EE', fg: '#0E1B2C', accent: '#B8893B' },
];

const esc = (s) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

for (const item of items) {
  const outPath = path.join(process.cwd(), 'public', 'images', item.file);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  const cx = item.w / 2;
  const cy = item.h / 2;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${item.w} ${item.h}" width="${item.w}" height="${item.h}">
  <rect width="100%" height="100%" fill="${item.bg}"/>
  <rect x="36" y="36" width="${item.w - 72}" height="${item.h - 72}" fill="none" stroke="${item.accent}" stroke-width="2" stroke-dasharray="10 8" opacity="0.65"/>
  <g transform="translate(${cx - 90}, ${cy - 150})" fill="none" stroke="${item.accent}" stroke-width="2.5">
    <polygon points="90,10 170,50 170,135 90,175 10,135 10,50"/>
    <polyline points="10,50 90,90 170,50"/>
    <line x1="90" y1="90" x2="90" y2="175"/>
  </g>
  <text x="${cx}" y="${cy + 75}" text-anchor="middle" font-family="Georgia, serif" font-size="38" font-weight="600" fill="${item.fg}" letter-spacing="2">${esc(item.title)}</text>
  <text x="${cx}" y="${cy + 120}" text-anchor="middle" font-family="sans-serif" font-size="20" fill="${item.accent}" letter-spacing="1">${esc(item.sub)}</text>
  <text x="${cx}" y="${item.h - 64}" text-anchor="middle" font-family="monospace" font-size="16" fill="${item.fg}" opacity="0.55">STUDIO PHOTOGRAPHY PLACEHOLDER · REPLACE PER PHOTOGRAPHY_SHOT_LIST.MD</text>
</svg>`;
  fs.writeFileSync(outPath, svg, 'utf8');
}

console.log(`Generated ${items.length} placeholder SVGs in public/images/`);
