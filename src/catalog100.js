const CATEGORY_SPECS = [
  {
    category: 'T-Shirt',
    prefix: 'TS',
    silhouette: 'tee',
    sizes: ['S', 'M', 'L', 'XL'],
    styles: [
      'Heavyweight Essential Tee',
      'Combed Cotton Crew Tee',
      'Pocket Utility Tee',
      'Ribbed Neck Basic Tee',
      'Heritage Graphic Tee',
      'Soft Touch Jersey Tee',
      'Slub Texture Daily Tee',
      'Athletic Raglan Tee',
      'Garment Dyed Studio Tee',
      'Minimalist Emblem Tee',
      'Double-Stitch Classic Tee',
      'Contrast Collar Tee',
      'Breezy Summer Mesh Tee',
      'Retro Ringer Tee',
      'Raw Edge Urban Tee',
      'Pima Cotton Luxe Tee',
      'Mock-Neck Fitted Tee',
      'Stripe Knit Casual Tee',
      'Monogram Chest Tee',
      'Active Dry-Fit Tee',
    ],
    prices: [
      259, 269, 275, 289, 295, 309, 319, 325, 339, 349,
      359, 369, 379, 389, 399, 419, 439, 459, 489, 519,
    ],
    descTemplate: (style, colorName, gsm) =>
      `${style} สี${colorName} ผ้าคอตตอน ${gsm} GSM ระบายอากาศดี ทรงสวยไม่ย้วย เหมาะสำหรับใส่ทุกวัน`,
  },
  {
    category: 'Oversize',
    prefix: 'OS',
    silhouette: 'oversize',
    sizes: ['M', 'L', 'XL', '2XL'],
    styles: [
      'Boxy Drop-Shoulder Tee',
      'Vintage Acid Wash Tee',
      'Streetwear Heavy Oversize',
      'Back-Print Gallery Tee',
      'Wide-Sleeve Relaxed Tee',
      'Sun-Faded Pigment Tee',
      'Layered Hem Longline Tee',
      'Distressed Collar Oversize',
      'Tokyo Minimal Boxy Tee',
      'Heavy 300GSM Studio Tee',
      'Waffle Knit Oversize Tee',
      'Two-Tone Panel Oversize',
      'Embroidered Crest Boxy Tee',
      'Acid Charcoal Street Tee',
      'Archival Print Oversize',
      'Drop-Hem Skate Tee',
      'Raw Seam Boxy Tee',
      'Brushed Cotton Oversize',
      'Typography Statement Tee',
      'Earth-Tone Relaxed Boxy',
    ],
    prices: [
      395, 405, 415, 425, 435, 445, 455, 465, 475, 485,
      495, 515, 529, 545, 559, 579, 595, 619, 649, 689,
    ],
    descTemplate: (style, colorName, gsm) =>
      `${style} สี${colorName} ทรงโอเวอร์ไซส์ไหล่ตก ผ้าหนา ${gsm} GSM สัมผัสนุ่มสไตล์สตรีท`,
  },
  {
    category: 'Polo',
    prefix: 'PL',
    silhouette: 'polo',
    sizes: ['S', 'M', 'L', 'XL'],
    styles: [
      'Classic Knit Pique Polo',
      'Tipped Collar Smart Polo',
      'Zip-Placket Modern Polo',
      'Mercerized Cotton Polo',
      'Relaxed Open-Collar Polo',
      'Micro-Waffle Golf Polo',
      'Contrast Trim Heritage Polo',
      'Breathable Dry Pique Polo',
      'Johnny Collar Knit Polo',
      'Fine Ribbed Short Polo',
      'Tailored Business Polo',
      'Textured Jacquard Polo',
      'Chest Pocket Resort Polo',
      'Split-Hem Weekend Polo',
      'Buttonless Lounge Polo',
      'Soft Bamboo-Blend Polo',
      'Monochrome Minimal Polo',
      'Retro Stripe Collar Polo',
      'Long-Placket Urban Polo',
      'Double-Knit Executive Polo',
    ],
    prices: [
      490, 505, 520, 535, 550, 565, 580, 599, 615, 630,
      650, 670, 690, 710, 730, 750, 780, 810, 845, 880,
    ],
    descTemplate: (style, colorName, gsm) =>
      `${style} สี${colorName} ผ้าปิเก้ทอละเอียด ${gsm} GSM ใส่ทำงานหรือลำลองก็ดูเนี้ยบ`,
  },
  {
    category: 'Shirt',
    prefix: 'SH',
    silhouette: 'shirt',
    sizes: ['S', 'M', 'L', 'XL'],
    styles: [
      'Relaxed Linen Resort Shirt',
      'Classic Oxford Button-Down',
      'Camp-Collar Cuban Shirt',
      'Mandarin Collar Minimal Shirt',
      'Chambray Workwear Shirt',
      'Poplin Crisp Dress Shirt',
      'Oversized Utility Overshirt',
      'Seersucker Summer Shirt',
      'Twill Brushed Flannel Shirt',
      'Striped Coastal Linen Shirt',
      'Short-Sleeve Boxy Shirt',
      'Hidden-Placket Studio Shirt',
      'Japanese Slub Cotton Shirt',
      'Twin-Pocket Safari Shirt',
      'Lightweight Bamboo Shirt',
      'Satin-Finish Evening Shirt',
      'Fine Corduroy Overshirt',
      'Easy-Care Travel Shirt',
      'Band-Collar Casual Shirt',
      'Tailored Smart Casual Shirt',
    ],
    prices: [
      620, 640, 660, 680, 700, 725, 745, 765, 790, 815,
      840, 865, 895, 920, 950, 980, 1020, 1060, 1120, 1180,
    ],
    descTemplate: (style, colorName, gsm) =>
      `${style} สี${colorName} ตัดเย็บประณีต เนื้อผ้า ${gsm} GSM ระบายอากาศดี รีดง่ายทรงสวย`,
  },
  {
    category: 'Hoodie',
    prefix: 'HD',
    silhouette: 'hoodie',
    sizes: ['M', 'L', 'XL', '2XL'],
    styles: [
      'Studio French Terry Hoodie',
      'Heavyweight Boxy Hoodie',
      'Full-Zip Street Hoodie',
      'Fleece Lined Essential Hoodie',
      'Half-Zip Pullover Hoodie',
      'Washed Vintage Pullover',
      'Drop-Shoulder Crop Hoodie',
      'Double-Hooded Cozy Hoodie',
      'Kangaroo Pocket Daily Hoodie',
      'Tech-Fleece Travel Hoodie',
      'Oversized Graphic Hoodie',
      'Loopback Cotton Hoodie',
      'Minimal Embossed Hoodie',
      'Thermal Waffle Hoodie',
      'Quarter-Zip Mock Hoodie',
      'Contrast Stitch Hoodie',
      'Heavy 450GSM Winter Hoodie',
      'Raglan Sleeve Gym Hoodie',
      'Acid-Wash Studio Hoodie',
      'Signature Crest Hoodie',
    ],
    prices: [
      890, 930, 960, 990, 1040, 1080, 1140, 1190, 1240, 1290,
      1340, 1390, 1450, 1490, 1550, 1590, 1650, 1720, 1790, 1890,
    ],
    descTemplate: (style, colorName, gsm) =>
      `${style} สี${colorName} ผ้าหนาพิเศษ ${gsm} GSM นุ่มอุ่นสบาย ทรงสวยไม่เป็นขุย`,
  },
];

const PALETTES = [
  { name: 'Jet Black', th: 'ดำสนิท', fill: '#18181B', stroke: '#09090B', bg: '#F4F4F5', accent: '#E4E4E7' },
  { name: 'Warm Cream', th: 'ครีมอบอุ่น', fill: '#EFE8D8', stroke: '#C8BFA8', bg: '#F7F4ED', accent: '#6B5E4A' },
  { name: 'Deep Navy', th: 'กรมท่าเข้ม', fill: '#1E3A5F', stroke: '#102542', bg: '#EDF2F7', accent: '#CBD5E1' },
  { name: 'Sage Green', th: 'เขียวเซจ', fill: '#7D9784', stroke: '#556E5C', bg: '#EFF4F0', accent: '#F8FAFC' },
  { name: 'Charcoal', th: 'เทาถ่าน', fill: '#374151', stroke: '#1F2937', bg: '#ECEEF2', accent: '#D1D5DB' },
  { name: 'Optic White', th: 'ขาวคลีน', fill: '#FFFFFF', stroke: '#CBD5E1', bg: '#F1F5F9', accent: '#0F172A' },
  { name: 'Sky Blue', th: 'ฟ้าสกาย', fill: '#93C5FD', stroke: '#3B82F6', bg: '#EDF4FC', accent: '#1E3A8A' },
  { name: 'Mocha', th: 'น้ำตาลมอคค่า', fill: '#7C5E4E', stroke: '#5A4235', bg: '#F6F1EE', accent: '#F5EBE4' },
  { name: 'Terracotta', th: 'ส้มอิฐ', fill: '#C2593F', stroke: '#9A3F29', bg: '#FDF2EE', accent: '#FFF7ED' },
  { name: 'Olive Drab', th: 'เขียวมะกอก', fill: '#556B2F', stroke: '#3B4B20', bg: '#F2F5EC', accent: '#ECFCCB' },
  { name: 'Burgundy', th: 'แดงเบอร์กันดี', fill: '#6D2832', stroke: '#4A1820', bg: '#FAF0F2', accent: '#FDE8EB' },
  { name: 'Sandstone', th: 'เบจทราย', fill: '#D6C7B2', stroke: '#A89882', bg: '#F8F5F0', accent: '#44403C' },
  { name: 'Slate Blue', th: 'ฟ้าอมเทา', fill: '#475569', stroke: '#334155', bg: '#F1F5F9', accent: '#E2E8F0' },
  { name: 'Mustard Gold', th: 'เหลืองมัสตาร์ด', fill: '#D97706', stroke: '#B45309', bg: '#FEF7EC', accent: '#FFFBEB' },
  { name: 'Dusty Rose', th: 'ชมพูตุ่น', fill: '#C98A95', stroke: '#9D626D', bg: '#FBF2F4', accent: '#FFF1F2' },
  { name: 'Forest Pine', th: 'เขียวไพน์', fill: '#1F4D3A', stroke: '#123325', bg: '#ECF5F1', accent: '#D1FAE5' },
  { name: 'Ash Heather', th: 'เทาฮีทเธอร์', fill: '#9CA3AF', stroke: '#6B7280', bg: '#F3F4F6', accent: '#111827' },
  { name: 'Cobalt', th: 'น้ำเงินโคบอลต์', fill: '#2563EB', stroke: '#1D4ED8', bg: '#EFF6FF', accent: '#DBEAFE' },
  { name: 'Espresso', th: 'น้ำตาลเอสเพรสโซ', fill: '#3E2723', stroke: '#271815', bg: '#F5F0EE', accent: '#D7CCC8' },
  { name: 'Lavender Mist', th: 'ม่วงลาเวนเดอร์', fill: '#8B7EC8', stroke: '#6558A6', bg: '#F4F2FA', accent: '#EDE9FE' },
];

const REAL_IMAGES_BY_CATEGORY = {
  'T-Shirt': [
    'photo-1521572267360-ee0c2909d518',
    'photo-1503342217505-b0a15ec3261c',
    'photo-1583743814966-8936f5b7be1a',
    'photo-1618354691373-d851c5c3a990',
    'photo-1576566588028-4147f3842f27',
    'photo-1562157873-818bc0726f68',
    'photo-1527719327859-c6ce80353573',
    'photo-1581655353564-df123a1eb820',
    'photo-1503342452485-86b7f54527ef',
    'photo-1523381210434-271e8be1f52b',
    'photo-1489987707025-afc232f7ea0f',
    'photo-1620799140408-edc6dcb6d633',
    'photo-1571455786673-9d9d6c194f90',
    'photo-1586363104862-3a5e2ab60d99',
    'photo-1503341455253-b2e723bb3dbb',
    'photo-1512436991641-6745cdb1723f',
    'photo-1479064555552-3ef4979f8908',
    'photo-1525171254930-643fc658b64e',
    'photo-1516257984-b1b4d707412e',
    'photo-1564557287817-3785e38ec1f5',
  ],
  'Oversize': [
    'photo-1503342452485-86b7f54527ef',
    'photo-1509967419530-da38b4704bc6',
    'photo-1515886657613-9f3515b0c78f',
    'photo-1543163521-1bf539c55dd2',
    'photo-1508214751196-bcfd4ca60f91',
    'photo-1529139574466-a303027c1d8b',
    'photo-1554568218-0f1715e72254',
    'photo-1556905055-8f358a7a47b2',
    'photo-1578587018452-892bacefd3f2',
    'photo-1576566588028-4147f3842f27',
    'photo-1527719327859-c6ce80353573',
    'photo-1583743814966-8936f5b7be1a',
    'photo-1503342217505-b0a15ec3261c',
    'photo-1521572267360-ee0c2909d518',
    'photo-1618354691373-d851c5c3a990',
    'photo-1562157873-818bc0726f68',
    'photo-1581655353564-df123a1eb820',
    'photo-1523381210434-271e8be1f52b',
    'photo-1489987707025-afc232f7ea0f',
    'photo-1620799140408-edc6dcb6d633',
  ],
  'Polo': [
    'photo-1586790170083-2f9ceadc732d',
    'photo-1594938298603-c8148c4dae35',
    'photo-1626497764746-6dc36546b388',
    'photo-1618517351616-38fb9c5210c6',
    'photo-1607345366928-199ea26cfe3e',
    'photo-1583744946564-b52ac1c389c8',
    'photo-1589310243389-96a5483213a8',
    'photo-1596755094514-f87e34085b2c',
    'photo-1602810318383-e386cc2a3ccf',
    'photo-1576995853123-5a10305d93c0',
    'photo-1584370848010-d7fe6bc767ec',
    'photo-1591047139829-d91aecb6caea',
    'photo-1571455786673-9d9d6c194f90',
    'photo-1529374255404-311a2a4f1fd9',
    'photo-1598033129183-c4f50c736f10',
    'photo-1603252109303-2751441dd157',
    'photo-1617137984095-74e4e5e3613f',
    'photo-1608256246200-53e635b5b65f',
    'photo-1576566588028-4147f3842f27',
    'photo-1527719327859-c6ce80353573',
  ],
  'Shirt': [
    'photo-1596755094514-f87e34085b2c',
    'photo-1602810318383-e386cc2a3ccf',
    'photo-1598033129183-c4f50c736f10',
    'photo-1603252109303-2751441dd157',
    'photo-1617137984095-74e4e5e3613f',
    'photo-1608256246200-53e635b5b65f',
    'photo-1589310243389-96a5483213a8',
    'photo-1576566588028-4147f3842f27',
    'photo-1594938298603-c8148c4dae35',
    'photo-1588359348347-9bc6cbbb689e',
    'photo-1551028719-00167b16eac5',
    'photo-1626497764746-6dc36546b388',
    'photo-1607345366928-199ea26cfe3e',
    'photo-1583744946564-b52ac1c389c8',
    'photo-1576995853123-5a10305d93c0',
    'photo-1584370848010-d7fe6bc767ec',
    'photo-1591047139829-d91aecb6caea',
    'photo-1529374255404-311a2a4f1fd9',
    'photo-1571455786673-9d9d6c194f90',
    'photo-1512436991641-6745cdb1723f',
  ],
  'Hoodie': [
    'photo-1556905055-8f358a7a47b2',
    'photo-1578587018452-892bacefd3f2',
    'photo-1509967419530-da38b4704bc6',
    'photo-1515886657613-9f3515b0c78f',
    'photo-1543163521-1bf539c55dd2',
    'photo-1508214751196-bcfd4ca60f91',
    'photo-1529139574466-a303027c1d8b',
    'photo-1554568218-0f1715e72254',
    'photo-1564557287817-3785e38ec1f5',
    'photo-1516257984-b1b4d707412e',
    'photo-1512436991641-6745cdb1723f',
    'photo-1503341455253-b2e723bb3dbb',
    'photo-1583743814966-8936f5b7be1a',
    'photo-1571455786673-9d9d6c194f90',
    'photo-1586363104862-3a5e2ab60d99',
    'photo-1620799140408-edc6dcb6d633',
    'photo-1581655353564-df123a1eb820',
    'photo-1527719327859-c6ce80353573',
    'photo-1562157873-818bc0726f68',
    'photo-1503342217505-b0a15ec3261c',
  ],
};

function buildCatalog100() {
  const now = '2026-11-27T15:00:00.000Z';
  const products = [];
  let index = 1;

  for (let cIdx = 0; cIdx < CATEGORY_SPECS.length; cIdx++) {
    const spec = CATEGORY_SPECS[cIdx];
    for (let i = 0; i < 20; i++) {
      const palette = PALETTES[(i + cIdx * 3) % PALETTES.length];
      const altPalette = PALETTES[(i + cIdx * 3 + 5) % PALETTES.length];
      const numStr = String(index).padStart(3, '0');
      const sku = `AP-${spec.prefix}-${numStr}`;
      const price = spec.prices[i];
      const hasDiscount = index % 3 !== 0; // ~67% have compare-at discount badges
      const originalPrice = hasDiscount ? Math.round((price * 1.18) / 10) * 10 : null;
      const gsm =
        spec.category === 'Hoodie'
          ? 360 + (i % 5) * 20
          : spec.category === 'Shirt'
            ? 160 + (i % 5) * 15
            : 210 + (i % 6) * 15;
      const style = spec.styles[i];
      const stock = 8 + ((index * 7) % 45);
      const featured = i < 3;

      const photoId = (REAL_IMAGES_BY_CATEGORY[spec.category] && REAL_IMAGES_BY_CATEGORY[spec.category][i]) || 'photo-1521572267360-ee0c2909d518';
      const realImageUrl = `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=600&q=80&shirt=${numStr}`;

      products.push({
        id: `prd_${numStr}`,
        sku,
        name: `${style} — ${palette.name}`,
        category: spec.category,
        price,
        originalPrice,
        sizes: spec.sizes,
        colors: [palette.name, altPalette.name],
        stock,
        featured,
        image: realImageUrl,
        svgImage: `/assets/shirts/ap-${numStr}.svg`,
        description: spec.descTemplate(style, palette.th, gsm),
        updatedAt: now,
        _meta: {
          silhouette: spec.silhouette,
          palette,
          numStr,
          sku,
        },
      });
      index++;
    }
  }

  // Strip internal _meta on export
  return products.map(({ _meta, ...p }) => p);
}

function buildCatalog100WithVisualMeta() {
  const now = '2026-11-27T15:00:00.000Z';
  const items = [];
  let index = 1;
  for (let cIdx = 0; cIdx < CATEGORY_SPECS.length; cIdx++) {
    const spec = CATEGORY_SPECS[cIdx];
    for (let i = 0; i < 20; i++) {
      const palette = PALETTES[(i + cIdx * 3) % PALETTES.length];
      const numStr = String(index).padStart(3, '0');
      items.push({
        numStr,
        sku: `AP-${spec.prefix}-${numStr}`,
        category: spec.category,
        silhouette: spec.silhouette,
        palette,
        variant: i % 4,
        updatedAt: now,
      });
      index++;
    }
  }
  return items;
}

function renderShirtSvg({ numStr, sku, silhouette, palette, variant }) {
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

const VISUAL_META = buildCatalog100WithVisualMeta();
const VISUAL_MAP = new Map(VISUAL_META.map((item) => [item.numStr, item]));

function renderShirtSvgByNum(numStr) {
  const item = VISUAL_MAP.get(numStr);
  return item ? renderShirtSvg(item) : null;
}

module.exports = {
  buildCatalog100,
  buildCatalog100WithVisualMeta,
  renderShirtSvg,
  renderShirtSvgByNum,
};
