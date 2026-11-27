const fs = require('fs');
const path = require('path');
const { buildCatalog100WithVisualMeta } = require('../src/catalog100');

const outDir = path.join(__dirname, '..', 'public', 'assets', 'shirts');
if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

function renderSvg({ numStr, sku, silhouette, palette, variant }) {
  const { fill, stroke, bg, accent } = palette;
  let garment = '';

  if (silhouette === 'tee') {
    garment = `
      <path d="M135 72 L162 56 C175 72 225 72 238 56 L265 72 L338 118 L308 176 L274 156 L274 358 L126 358 L126 156 L92 176 L62 118 Z" fill="${fill}" stroke="${stroke}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M162 56 C176 80 224 80 238 56" stroke="${stroke}" stroke-width="5" fill="none"/>
    `;
  } else if (silhouette === 'oversize') {
    garment = `
      <path d="M126 74 L160 56 C176 74 224 74 240 56 L274 74 L356 128 L318 198 L282 172 L282 362 L118 362 L118 172 L82 198 L44 128 Z" fill="${fill}" stroke="${stroke}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M160 56 C176 82 224 82 240 56" stroke="${stroke}" stroke-width="5" fill="none"/>
    `;
  } else if (silhouette === 'polo') {
    garment = `
      <path d="M138 76 L166 56 L234 56 L262 76 L334 120 L306 176 L272 156 L272 358 L128 358 L128 156 L94 176 L66 120 Z" fill="${fill}" stroke="${stroke}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M162 56 L200 104 L238 56 L222 48 L200 76 L178 48 Z" fill="${stroke}"/>
      <rect x="195" y="90" width="10" height="50" rx="3" fill="${stroke}"/>
      <circle cx="200" cy="105" r="2.5" fill="${accent}"/>
      <circle cx="200" cy="123" r="2.5" fill="${accent}"/>
    `;
  } else if (silhouette === 'shirt') {
    garment = `
      <path d="M138 74 L166 54 L234 54 L262 74 L336 126 L312 276 L276 272 L272 162 L272 360 L128 360 L128 162 L124 272 L88 276 L64 126 Z" fill="${fill}" stroke="${stroke}" stroke-width="4" stroke-linejoin="round"/>
      <line x1="200" y1="74" x2="200" y2="360" stroke="${stroke}" stroke-width="3"/>
      <path d="M166 54 L200 94 L234 54" fill="none" stroke="${stroke}" stroke-width="3"/>
      <rect x="220" y="148" width="32" height="36" rx="4" fill="none" stroke="${stroke}" stroke-width="2.5"/>
      <circle cx="200" cy="120" r="2.5" fill="${accent}"/>
      <circle cx="200" cy="170" r="2.5" fill="${accent}"/>
      <circle cx="200" cy="220" r="2.5" fill="${accent}"/>
      <circle cx="200" cy="270" r="2.5" fill="${accent}"/>
    `;
  } else {
    garment = `
      <path d="M144 64 C162 28 238 28 256 64 L274 86 L346 138 L318 286 L282 282 L280 176 L280 362 L120 362 L120 176 L118 282 L82 286 L54 138 L126 86 Z" fill="${fill}" stroke="${stroke}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M158 66 C175 44 225 44 242 66 C230 96 170 96 158 66 Z" fill="${stroke}"/>
      <path d="M152 252 L248 252 L262 332 L138 332 Z" fill="none" stroke="${stroke}" stroke-width="3"/>
      <line x1="186" y1="90" x2="184" y2="144" stroke="${accent}" stroke-width="3" stroke-linecap="round"/>
      <line x1="214" y1="90" x2="216" y2="144" stroke="${accent}" stroke-width="3" stroke-linecap="round"/>
    `;
  }

  let motif = '';
  if (variant === 0) {
    motif = `<rect x="166" y="168" width="68" height="24" rx="5" fill="${stroke}" opacity="0.88"/>
      <text x="200" y="184" text-anchor="middle" font-family="sans-serif" font-size="10" font-weight="700" fill="${accent}" letter-spacing="1.5">${sku}</text>`;
  } else if (variant === 1) {
    motif = `<circle cx="200" cy="194" r="30" fill="${stroke}" opacity="0.85"/>
      <text x="200" y="198" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="800" fill="${accent}" letter-spacing="1.5">AP#${numStr}</text>`;
  } else if (variant === 2) {
    motif = `<line x1="146" y1="185" x2="254" y2="185" stroke="${accent}" stroke-width="4" opacity="0.8"/>
      <line x1="146" y1="196" x2="254" y2="196" stroke="${accent}" stroke-width="2" opacity="0.6"/>
      <text x="200" y="216" text-anchor="middle" font-family="sans-serif" font-size="10" font-weight="700" fill="${accent}" letter-spacing="2">SHOPAP</text>`;
  } else {
    motif = `<rect x="218" y="150" width="32" height="36" rx="4" fill="${stroke}" opacity="0.65"/>
      <text x="200" y="226" text-anchor="middle" font-family="sans-serif" font-size="10" font-weight="700" fill="${accent}" opacity="0.9" letter-spacing="2">${sku}</text>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 420" fill="none">
  <rect width="400" height="420" rx="24" fill="${bg}"/>
  ${garment}
  ${motif}
</svg>
`;
}

const items = buildCatalog100WithVisualMeta();
for (const item of items) {
  const filePath = path.join(outDir, `ap-${item.numStr}.svg`);
  fs.writeFileSync(filePath, renderSvg(item), 'utf8');
}
console.log(`Generated ${items.length} unique shirt SVGs in ${outDir}`);
