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
        image: `/assets/shirts/ap-${numStr}.svg`,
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

module.exports = {
  buildCatalog100,
  buildCatalog100WithVisualMeta,
};
