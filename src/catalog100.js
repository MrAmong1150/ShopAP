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
  { name: 'Crimson Red', th: 'แดงสด', fill: '#DC2626', stroke: '#991B1B', bg: '#FEF2F2', accent: '#FEE2E2' },
  { name: 'Burnt Orange', th: 'ส้มสด', fill: '#EA580C', stroke: '#C2410C', bg: '#FFF7ED', accent: '#FFEDD5' },
  { name: 'Deep Purple', th: 'ม่วงเข้ม', fill: '#6D28D9', stroke: '#4C1D95', bg: '#F5F3FF', accent: '#EDE9FE' },
];

const PALETTE_BY_NAME = new Map(PALETTES.map((p) => [p.name, p]));

const CATEGORY_SPECS = [
  {
    category: 'T-Shirt',
    prefix: 'TS',
    silhouette: 'tee',
    sizes: ['S', 'M', 'L', 'XL'],
    prices: [
      259, 269, 275, 289, 295, 309, 319, 325, 339, 349,
      359, 369, 379, 389, 399, 419, 439, 459, 489, 519,
    ],
    items: [
      {
        style: 'Heavyweight Essential Tee',
        color: 'Jet Black',
        altColor: 'Optic White',
        photo: 'photo-1583743814966-8936f5b7be1a',
        detail: 'เสื้อยืดคอกลมทรงมาตรฐาน เนื้อผ้าคอตตอน 210 GSM ทอแน่นระบายอากาศดี ใส่ได้ทุกวัน',
      },
      {
        style: 'Combed Cotton Crew Tee',
        color: 'Optic White',
        altColor: 'Jet Black',
        photo: 'photo-1521572163474-6864f9cf17ab',
        detail: 'เสื้อยืดคอกลมผ้าคอตตอนหวีเนื้อนุ่ม 225 GSM ไม่ย้วยง่าย แมตช์ง่ายทุกลุค',
      },
      {
        style: 'Heather Minimal Hanger Tee',
        color: 'Ash Heather',
        altColor: 'Charcoal',
        photo: 'photo-1564584217132-2271feaeb3c5',
        detail: 'เสื้อยืดคอกลมลายผ้าฮีทเธอร์ทอละเอียด 240 GSM เบาสบายไม่ระคายผิว',
      },
      {
        style: 'Organic Cotton Botanical Tee',
        color: 'Sage Green',
        altColor: 'Warm Cream',
        photo: 'photo-1759572095329-1dcf9522762b',
        detail: 'เสื้อยืดคอกลมคอตตอนออร์แกนิก 225 GSM สัมผัสอ่อนโยน เย็นสบายตลอดวัน',
      },
      {
        style: 'Outdoor Soft-Washed Tee',
        color: 'Burnt Orange',
        altColor: 'Sandstone',
        photo: 'photo-1632799442159-42bb99708e37',
        detail: 'เสื้อยืดคอกลมฟอกนุ่ม 210 GSM สีสันสดใส ทรงสวยไม่หดหลังซัก',
      },
      {
        style: 'Minimal Emblem Graphic Tee',
        color: 'Mustard Gold',
        altColor: 'Jet Black',
        photo: 'photo-1776278744869-e9cb4773e7e4',
        detail: 'เสื้อยืดคอกลมสกรีนสัญลักษณ์วงกลมสีดำคมชัด ผ้าคอตตอน 225 GSM ใส่เด่นสะดุดตา',
      },
      {
        style: 'Pastel Breeze Garment Tee',
        color: 'Lavender Mist',
        altColor: 'Optic White',
        photo: 'photo-1795518608116-99f4c93157af',
        detail: 'เสื้อยืดคอกลมโทนพาสเทลฟอกนุ่ม 210 GSM เนื้อโปร่งสบาย เหมาะกับอากาศร้อน',
      },
      {
        style: 'Retro Print Studio Tee',
        color: 'Deep Purple',
        altColor: 'Charcoal',
        photo: 'photo-1768489038264-bcbe2a175e1a',
        detail: 'เสื้อยืดคอกลมลายกราฟิกวินเทจหน้าอก ผ้าคอตตอน 240 GSM ทรงสวยไม่รัดตัว',
      },
      {
        style: 'Forest Tone Fitted Tee',
        color: 'Forest Pine',
        altColor: 'Olive Drab',
        photo: 'photo-1789110520733-ff019cdee043',
        detail: 'เสื้อยืดคอกลมผ้าคอตตอน 240 GSM โทนเขียวไพน์เรียบหรู ทรงพอดีตัว',
      },
      {
        style: 'Watercolor Dog Art Tee',
        color: 'Charcoal',
        altColor: 'Ash Heather',
        photo: 'photo-1592492135673-55966d3b541a',
        detail: 'เสื้อยืดคอกลมพิมพ์ลายศิลปะสีน้ำคมชัดบนพื้นเทาถ่าน ผ้า 225 GSM ไม่ลอกง่าย',
      },
      {
        style: 'Bold Type Graphic Tee',
        color: 'Mustard Gold',
        altColor: 'Espresso',
        photo: 'photo-1696086152504-4843b2106ab4',
        detail: 'เสื้อยืดคอกลมสกรีนตัวอักษรแนวสตรีท ผ้าคอตตอน 240 GSM ทรงสวยอยู่ตัว',
      },
      {
        style: 'Cafe Illustration Crew Tee',
        color: 'Warm Cream',
        altColor: 'Burnt Orange',
        photo: 'photo-1786418288735-39fd0f65824d',
        detail: 'เสื้อยืดคอกลมสกรีนภาพวาดลายเส้นสีส้มโทนอบอุ่น ผ้า 225 GSM เนื้อนุ่มละมุน',
      },
      {
        style: 'More Love Back-Print Tee',
        color: 'Optic White',
        altColor: 'Crimson Red',
        photo: 'photo-1776539788626-0fd567a57905',
        detail: 'เสื้อยืดคอกลมสกรีนข้อความ MORE LOVE สีแดงด้านหลัง ผ้าคอตตอน 240 GSM',
      },
      {
        style: 'Script Wish Message Tee',
        color: 'Optic White',
        altColor: 'Sky Blue',
        photo: 'photo-1778426140719-26f148a046ce',
        detail: 'เสื้อยืดคอกลมแต่งลายตัวอักษรสีฟ้าสไตล์มินิมอล ผ้า 210 GSM ใส่สบายคล่องตัว',
      },
      {
        style: 'Minimal Hotel Print Tee',
        color: 'Optic White',
        altColor: 'Jet Black',
        photo: 'photo-1529374255404-311a2a4f1fd9',
        detail: 'เสื้อยืดคอกลมสกรีนลาย (HOTEL) กลางอก ผ้าคอตตอนพรีเมียม 240 GSM เรียบเท่',
      },
      {
        style: '1UP Bold Graphic Tee',
        color: 'Crimson Red',
        altColor: 'Optic White',
        photo: 'photo-1575737132307-1fad104f1f67',
        detail: 'เสื้อยืดคอกลมสีแดงสดสกรีนตัวอักษร 1UP สีขาวคมชัด ผ้าคอตตอน 225 GSM',
      },
      {
        style: 'Blue Crest Logo Tee',
        color: 'Jet Black',
        altColor: 'Cobalt',
        photo: 'photo-1654570818480-54524bf0186b',
        detail: 'เสื้อยืดคอกลมสีดำสกรีนโลโก้สีฟ้ากลางอก ผ้าคอตตอน 240 GSM ทรงมาตรฐาน',
      },
      {
        style: 'Heritage Eagle Graphic Tee',
        color: 'Jet Black',
        altColor: 'Optic White',
        photo: 'photo-1636954935833-80bdb8d2fcb2',
        detail: 'เสื้อยืดคอกลมลายนกอินทรีสีขาวสไตล์วินเทจ ผ้า 240 GSM ใส่เท่เข้ากับยีนส์',
      },
      {
        style: 'Minimal Long-Sleeve Tee',
        color: 'Jet Black',
        altColor: 'Charcoal',
        photo: 'photo-1618354691551-44de113f0164',
        detail: 'เสื้อยืดแขนยาวคอกลมดีเทลมินิมอล ผ้าคอตตอน 255 GSM ใส่เดี่ยวหรือใส่คลุมก็ดูดี',
      },
      {
        style: 'Long-Sleeve Street Tee',
        color: 'Burnt Orange',
        altColor: 'Jet Black',
        photo: 'photo-1612889002697-ac0a7fa8fde4',
        detail: 'เสื้อยืดแขนยาวคอกลมผ้าคอตตอน 255 GSM สีส้มสดใส ลุคสตรีทไม่ซ้ำใคร',
      },
    ],
  },
  {
    category: 'Oversize',
    prefix: 'OS',
    silhouette: 'oversize',
    sizes: ['M', 'L', 'XL', '2XL'],
    prices: [
      395, 405, 415, 425, 435, 445, 455, 465, 475, 485,
      495, 515, 529, 545, 559, 579, 595, 619, 649, 689,
    ],
    items: [
      {
        style: 'Drop-Shoulder Relaxed Tee',
        color: 'Optic White',
        altColor: 'Jet Black',
        photo: 'photo-1622445275992-e7efb32d2257',
        detail: 'เสื้อยืดโอเวอร์ไซส์ไหล่ตกทรงหลวม ผ้าคอตตอน 240 GSM แมตช์ง่ายกับเสื้อคลุม',
      },
      {
        style: 'Wide Boxy Silhouette Tee',
        color: 'Jet Black',
        altColor: 'Charcoal',
        photo: 'photo-1661110546797-d86cc72a2765',
        detail: 'เสื้อยืดโอเวอร์ไซส์ทรง Boxy กว้างพิเศษ ผ้าคอตตอนหนา 270 GSM ไม่หดไม่ย้วย',
      },
      {
        style: 'Heavyweight Trio Comfort Tee',
        color: 'Slate Blue',
        altColor: 'Sandstone',
        photo: 'photo-1716951735063-3d60c2c288e4',
        detail: 'เสื้อยืดโอเวอร์ไซส์คอกลมผ้าหนา 285 GSM ทรงสวยอยู่ตัว ใส่สบายสไตล์มินิมอล',
      },
      {
        style: 'Street Ringer Oversize Tee',
        color: 'Dusty Rose',
        altColor: 'Optic White',
        photo: 'photo-1775234576215-4374ffe00b36',
        detail: 'เสื้อยืดโอเวอร์ไซส์กุ๊นคอขาวสกรีนลายหน้าอก ผ้า 240 GSM ลุคสตรีทสดใส',
      },
      {
        style: 'On-Air Graphic Oversize',
        color: 'Jet Black',
        altColor: 'Crimson Red',
        photo: 'photo-1775979654476-89575df179bd',
        detail: 'เสื้อยืดโอเวอร์ไซส์สกรีนลาย ON AIR ด้านหน้า ผ้าคอตตอน 270 GSM ทรงใหญ่ใส่สบาย',
      },
      {
        style: 'Clean Wide-Sleeve Oversize',
        color: 'Optic White',
        altColor: 'Warm Cream',
        photo: 'photo-1789110520587-73ddefb5941d',
        detail: 'เสื้อยืดโอเวอร์ไซส์แขนกว้างทรงหลวม ผ้า 255 GSM สัมผัสนุ่มพรีเมียม',
      },
      {
        style: 'Tokyo Back-Print Street Tee',
        color: 'Cobalt',
        altColor: 'Burnt Orange',
        photo: 'photo-1589902860314-e910697dea18',
        detail: 'เสื้อยืดโอเวอร์ไซส์สกรีนลายหลังแนวสตรีท ผ้าคอตตอนหนา 270 GSM สีน้ำเงินสด',
      },
      {
        style: 'Signature Script Boxy Tee',
        color: 'Burgundy',
        altColor: 'Jet Black',
        photo: 'photo-1521498542256-5aeb47ba2b36',
        detail: 'เสื้อยืดโอเวอร์ไซส์ปักตัวอักษรอกดีไซน์เรียบ ผ้า 255 GSM ทรงสตรีทไหล่ตก',
      },
      {
        style: 'Stay Wild Back-Print Tee',
        color: 'Jet Black',
        altColor: 'Optic White',
        photo: 'photo-1503341733017-1901578f9f1e',
        detail: 'เสื้อยืดโอเวอร์ไซส์สกรีนลาย Stay Wild ด้านหลัง ผ้าหนา 285 GSM คมชัดทุกมุม',
      },
      {
        style: 'Acid-Wash Street Graphic Tee',
        color: 'Charcoal',
        altColor: 'Jet Black',
        photo: 'photo-1795438089079-18ecb8918701',
        detail: 'เสื้อยืดโอเวอร์ไซส์ฟอกเฟดลายกราฟิกวินเทจ ผ้าหนา 285 GSM สไตล์สตรีทยุค 90',
      },
      {
        style: 'Gothic Crest Heavyweight Tee',
        color: 'Charcoal',
        altColor: 'Ash Heather',
        photo: 'photo-1754173885505-eefa6e985ef5',
        detail: 'เสื้อยืดโอเวอร์ไซส์ปักอักษรกอธิคกลางอก ผ้าหนา 300 GSM อยู่ทรงสวยไม่ย้วย',
      },
      {
        style: 'Cobalt Tagline Oversize Tee',
        color: 'Jet Black',
        altColor: 'Cobalt',
        photo: 'photo-1758267928035-6716c00ff3c1',
        detail: 'เสื้อยืดโอเวอร์ไซส์สกรีนโลโก้อกสีฟ้า ผ้าคอตตอน 255 GSM ใส่คล่องตัวสไตล์สตรีท',
      },
      {
        style: 'Monochrome Back-Type Tee',
        color: 'Jet Black',
        altColor: 'Optic White',
        photo: 'photo-1618453292459-53424b66bb6a',
        detail: 'เสื้อยืดโอเวอร์ไซส์สกรีนตัวอักษรหลังสีขาวมินิมอล ผ้า 270 GSM ไหล่ตกสวย',
      },
      {
        style: 'Vertical Kanji Back-Print Tee',
        color: 'Jet Black',
        altColor: 'Charcoal',
        photo: 'photo-1594587895869-d90d9ab289f1',
        detail: 'เสื้อยืดโอเวอร์ไซส์สกรีนลายตัวอักษรแนวตั้งด้านหลัง ผ้าหนา 285 GSM ทรง Boxy',
      },
      {
        style: 'Minimal Tag Drop-Shoulder Tee',
        color: 'Warm Cream',
        altColor: 'Sandstone',
        photo: 'photo-1595188525947-4ba148279529',
        detail: 'เสื้อยืดโอเวอร์ไซส์แต่งแท็กดีเทลเรียบหรู ผ้าคอตตอน 270 GSM โทนครีมละมุน',
      },
      {
        style: 'Hope Statement Boxy Tee',
        color: 'Optic White',
        altColor: 'Ash Heather',
        photo: 'photo-1713974183463-8c8b56fe8b1c',
        detail: 'เสื้อยืดโอเวอร์ไซส์สกรีนคำว่า HOPE กลางอก ผ้าคอตตอน 255 GSM ทรงหลวมใส่สบาย',
      },
      {
        style: '1995 Archival Back-Print Tee',
        color: 'Charcoal',
        altColor: 'Mustard Gold',
        photo: 'photo-1759941279446-dea2722bca33',
        detail: 'เสื้อยืดโอเวอร์ไซส์ลายกราฟิกหลังวินเทจ 1995 ผ้าหนาฟอกนุ่ม 300 GSM',
      },
      {
        style: 'Vintage Typography Oversize',
        color: 'Olive Drab',
        altColor: 'Charcoal',
        photo: 'photo-1763550347126-6764c39e2c7b',
        detail: 'เสื้อยืดโอเวอร์ไซส์สกรีนตัวอักษรวินเทจบนพื้นเขียวมะกอกเข้ม ผ้าหนา 285 GSM',
      },
      {
        style: 'Acid-Wash Mint Graphic Tee',
        color: 'Charcoal',
        altColor: 'Sage Green',
        photo: 'photo-1763550379507-ea4da16ab274',
        detail: 'เสื้อยืดโอเวอร์ไซส์ฟอกแอซิดสกรีนลายหลังสีเขียวมิ้นท์ ผ้าหนา 300 GSM',
      },
      {
        style: 'Grand Son Street Oversize Tee',
        color: 'Cobalt',
        altColor: 'Optic White',
        photo: 'photo-1758214872906-40acb34c4e8f',
        detail: 'เสื้อยืดโอเวอร์ไซส์สีน้ำเงินสดสกรีนลายตัวอักษรด้านหลัง ผ้าคอตตอน 270 GSM',
      },
    ],
  },
  {
    category: 'Polo',
    prefix: 'PL',
    silhouette: 'polo',
    sizes: ['S', 'M', 'L', 'XL'],
    prices: [
      490, 505, 520, 535, 550, 565, 580, 599, 615, 630,
      650, 670, 690, 710, 730, 750, 780, 810, 845, 880,
    ],
    items: [
      {
        style: 'Classic Knit Pique Polo',
        color: 'Ash Heather',
        altColor: 'Charcoal',
        photo: 'photo-1586363090844-099253d6a1cb',
        detail: 'เสื้อโปโลผ้าปิเก้ทอละเอียด 220 GSM ปกอยู่ทรงสวย ใส่ทำงานหรือลำลองก็ดูเนี้ยบ',
      },
      {
        style: 'Micro-Pattern Resort Polo',
        color: 'Sky Blue',
        altColor: 'Optic White',
        photo: 'photo-1779907448384-bcd21af9bbbf',
        detail: 'เสื้อโปโลลายพิมพ์เล็กมินิมอลโทนฟ้าอ่อน ผ้า 210 GSM ระบายอากาศดีเยี่ยม',
      },
      {
        style: 'Contrast Sleeve Knit Polo',
        color: 'Olive Drab',
        altColor: 'Jet Black',
        photo: 'photo-1771919331453-9a52362d8909',
        detail: 'เสื้อโปโลถักทรงหลวมแต่งแขนตัดสีเข้ม เนื้อผ้านุ่ม 240 GSM สไตล์สมาร์ทแคชชวล',
      },
      {
        style: 'Essential Black Pique Polo',
        color: 'Jet Black',
        altColor: 'Deep Navy',
        photo: 'photo-1625910513413-c23b8bb81cba',
        detail: 'เสื้อโปโลคอปกสีดำสนิทแต่งโลโก้เล็กอกซ้าย ผ้าปิเก้ 225 GSM ไม่ยับง่าย',
      },
      {
        style: 'Clean White Resort Polo',
        color: 'Optic White',
        altColor: 'Sandstone',
        photo: 'photo-1671438118097-479e63198629',
        detail: 'เสื้อโปโลสีขาวคลีนทรงมาตรฐาน ผ้าปิเก้คอตตอน 215 GSM ใส่สบายตลอดวัน',
      },
      {
        style: 'Tipped Collar Trio Polo',
        color: 'Deep Navy',
        altColor: 'Optic White',
        photo: 'photo-1720514496268-44bb31c03815',
        detail: 'เสื้อโปโลขลิบปกเส้นคู่สไตล์คลาสสิก ผ้าปิเก้ 230 GSM ทรงสวยเนี้ยบ',
      },
      {
        style: 'Tailored Business Polo',
        color: 'Deep Navy',
        altColor: 'Slate Blue',
        photo: 'photo-1770058428104-9dab343b7ccc',
        detail: 'เสื้อโปโลทรงเข้ารูปสีกรมท่าเข้ม ผ้าทอละเอียด 235 GSM เหมาะกับวันทำงาน',
      },
      {
        style: 'Double-Stripe Collar Polo',
        color: 'Slate Blue',
        altColor: 'Optic White',
        photo: 'photo-1720514496161-914011a9ee02',
        detail: 'เสื้อโปโลปกทอลายทางสองเส้น ผ้าปิเก้คอตตอน 225 GSM ใส่เท่มีมิติ',
      },
      {
        style: 'Breathable Outdoor Polo',
        color: 'Deep Navy',
        altColor: 'Optic White',
        photo: 'photo-1793586816381-6f7ebce9cf37',
        detail: 'เสื้อโปโลผ้าปิเก้ระบายอากาศดี สีกรมท่าเข้ม ผ้า 215 GSM เหมาะกับวันสบายๆ',
      },
      {
        style: 'Piped Trim Collar Polo',
        color: 'Deep Navy',
        altColor: 'Sky Blue',
        photo: 'photo-1720514496505-d6756368b0b3',
        detail: 'เสื้อโปโลสีกรมท่าแต่งขลิบปกขาว ผ้าปิเก้ 230 GSM สัมผัสนุ่มใส่สบาย',
      },
      {
        style: 'Soft Lavender Resort Polo',
        color: 'Lavender Mist',
        altColor: 'Optic White',
        photo: 'photo-1775816364124-b305f2b06ce7',
        detail: 'เสื้อโปโลสีม่วงลาเวนเดอร์อ่อนทรงมาตรฐาน ผ้าปิเก้ 225 GSM เรียบหรูดูสะอาดตา',
      },
      {
        style: 'Embroidered Emblem Polo',
        color: 'Deep Navy',
        altColor: 'Mustard Gold',
        photo: 'photo-1717127036020-83774f354008',
        detail: 'เสื้อโปโลสีกรมท่าเข้มปักลายผึ้งที่อก ผ้าคอตตอนปิเก้ 240 GSM',
      },
      {
        style: 'Vibrant Pique Fold Polo',
        color: 'Forest Pine',
        altColor: 'Terracotta',
        photo: 'photo-1586363129094-d7a38564fae1',
        detail: 'เสื้อโปโลผ้าปิเก้สีเขียวสดใส ทอแน่น 230 GSM สีไม่ตก ทรงไม่หด',
      },
      {
        style: 'Soft Cotton Multi-Tone Polo',
        color: 'Dusty Rose',
        altColor: 'Sandstone',
        photo: 'photo-1714317438040-0e8584215699',
        detail: 'เสื้อโปโลคอตตอนปิเก้เนื้อนุ่ม 225 GSM โทนสีพาสเทลใส่ง่ายทุกวัน',
      },
      {
        style: 'Heritage Striped-Collar Polo',
        color: 'Deep Navy',
        altColor: 'Crimson Red',
        photo: 'photo-1714143852211-62d5a635439f',
        detail: 'เสื้อโปโลแต่งปกทอลายแถบแดงเหลืองสุดคลาสสิก ผ้าปิเก้ 245 GSM',
      },
      {
        style: 'Johnny Collar Knit Polo',
        color: 'Sandstone',
        altColor: 'Mocha',
        photo: 'photo-1761956255479-484d7d4fe68a',
        detail: 'เสื้อโปโลคอเปิดไร้กระดุมผ้าถักเนื้อนุ่ม 250 GSM โทนเบจทรายสไตล์รีสอร์ต',
      },
      {
        style: 'Bold Stripe Classic Polo',
        color: 'Crimson Red',
        altColor: 'Deep Navy',
        photo: 'photo-1760287363713-a864ca9b1b1f',
        detail: 'เสื้อโปโลลายทางขวางสีแดงสลับกรมท่า ผ้าปิเก้ 235 GSM โดดเด่นมีสไตล์',
      },
      {
        style: 'Terracotta Resort Pique Polo',
        color: 'Terracotta',
        altColor: 'Espresso',
        photo: 'photo-1788029955091-942f48210d44',
        detail: 'เสื้อโปโลสีส้มอิฐเอิร์ธโทน ผ้าปิเก้ระบายอากาศดี 220 GSM เหมาะกับลุคเอาท์ดอร์',
      },
      {
        style: 'Slim-Fit Pique Crest Polo',
        color: 'Burgundy',
        altColor: 'Charcoal',
        photo: 'photo-1633676747161-35969adecb29',
        detail: 'เสื้อโปโลทรงสลิมฟิตสีแดงเบอร์กันดีปักโลโก้อก ผ้าปิเก้ 230 GSM',
      },
      {
        style: 'Zip-Placket Panel Polo',
        color: 'Warm Cream',
        altColor: 'Sandstone',
        photo: 'photo-1711355249709-1733df63e028',
        detail: 'เสื้อโปโลคอซิปตัดแถบสีทูโทน ผ้าถักพรีเมียม 255 GSM สัมผัสเนียนนุ่มหรูหรา',
      },
    ],
  },
  {
    category: 'Shirt',
    prefix: 'SH',
    silhouette: 'shirt',
    sizes: ['S', 'M', 'L', 'XL'],
    prices: [
      620, 640, 660, 680, 700, 725, 745, 765, 790, 815,
      840, 865, 895, 920, 950, 980, 1020, 1060, 1120, 1180,
    ],
    items: [
      {
        style: 'Tailored Poplin Trio Shirt',
        color: 'Burgundy',
        altColor: 'Charcoal',
        photo: 'photo-1602810318383-e386cc2a3ccf',
        detail: 'เชิ้ตผ้าป๊อปลินทอละเอียด 160 GSM ตัดเย็บเนี้ยบ รีดง่ายใส่ทำงานดูดี',
      },
      {
        style: 'Classic Oxford Button-Down',
        color: 'Deep Navy',
        altColor: 'Sky Blue',
        photo: 'photo-1602810316693-3667c854239a',
        detail: 'เชิ้ตอ็อกซ์ฟอร์ดกระดุมปกคลาสสิก ผ้า 185 GSM อยู่ทรงสวยใส่ได้ทั้งทางการและลำลอง',
      },
      {
        style: 'Crisp Collar Dress Shirt',
        color: 'Sky Blue',
        altColor: 'Optic White',
        photo: 'photo-1603252110481-7ba873bf42ab',
        detail: 'เชิ้ตแขนยาวปกตั้งเนี้ยบ ผ้าคอตตอนผสม 165 GSM เนื้อนุ่มไม่ยับง่าย',
      },
      {
        style: 'Poplin Crisp Dress Shirt',
        color: 'Optic White',
        altColor: 'Ash Heather',
        photo: 'photo-1603252109612-24fa03d145c8',
        detail: 'เชิ้ตสีขาวคลีนทรงสุภาพ ผ้าป๊อปลิน 160 GSM ระบายอากาศดีสำหรับวันสำคัญ',
      },
      {
        style: 'Coastal Striped Linen Shirt',
        color: 'Terracotta',
        altColor: 'Warm Cream',
        photo: 'photo-1791631064348-0337580f80d1',
        detail: 'เชิ้ตลินินลายทางสีส้มอิฐสลับครีม ผ้า 170 GSM เย็นสบายสไตล์รีสอร์ต',
      },
      {
        style: 'Brushed Plaid Flannel Shirt',
        color: 'Charcoal',
        altColor: 'Optic White',
        photo: 'photo-1782226728289-f81457b760f5',
        detail: 'เชิ้ตแฟลนเนลลายสก๊อตเทาดำมีกระเป๋าหน้าอก ผ้าทอฟูนุ่ม 210 GSM',
      },
      {
        style: 'Everyday Sky Oxford Shirt',
        color: 'Sky Blue',
        altColor: 'Optic White',
        photo: 'photo-1758600588319-fa4097ee5208',
        detail: 'เชิ้ตอ็อกซ์ฟอร์ดสีฟ้าอ่อนใส่ออฟฟิศหรือคาเฟ่ ผ้า 180 GSM นุ่มสบาย',
      },
      {
        style: 'Belted Resort Cotton Shirt',
        color: 'Slate Blue',
        altColor: 'Sage Green',
        photo: 'photo-1791391279730-4756da7b4608',
        detail: 'เชิ้ตคอตตอนทรงรีแลกซ์โทนฟ้าอมเทา ผ้า 165 GSM โปร่งสบายรับลมร้อน',
      },
      {
        style: 'Relaxed Linen Resort Shirt',
        color: 'Forest Pine',
        altColor: 'Olive Drab',
        photo: 'photo-1774104363794-446a3a7e3812',
        detail: 'เชิ้ตผ้าลินินแท้สีเขียวไพน์ 170 GSM สัมผัสธรรมชาติ ระบายความร้อนดีเยี่ยม',
      },
      {
        style: 'Heavy Twill Flannel Overshirt',
        color: 'Olive Drab',
        altColor: 'Mocha',
        photo: 'photo-1782227282777-31e421d02eaf',
        detail: 'เชิ้ตคลุมแฟลนเนลลายสก๊อตเอิร์ธโทน ผ้าทวิลล์หนา 230 GSM ใส่คลุมเท่ๆ',
      },
      {
        style: 'Executive Tie-Collar Shirt',
        color: 'Optic White',
        altColor: 'Deep Navy',
        photo: 'photo-1598033129183-c4f50c736f10',
        detail: 'เชิ้ตทางการคอปกมาตรฐานเข้าคู่เนคไท ผ้าคอตตอนซาติน 165 GSM เรียบหรู',
      },
      {
        style: 'Smart Casual Slim Oxford',
        color: 'Sky Blue',
        altColor: 'Sandstone',
        photo: 'photo-1770058428099-f2d64ab34006',
        detail: 'เชิ้ตทรงสมาร์ทสลิมสีฟ้าอ่อน ผ้าอ็อกซ์ฟอร์ด 175 GSM ใส่ง่ายทุกวัน',
      },
      {
        style: 'Coastal Blue Casual Shirt',
        color: 'Sky Blue',
        altColor: 'Optic White',
        photo: 'photo-1582261484646-a545de6d2382',
        detail: 'เชิ้ตแขนยาวสีฟ้าสกายผ้าคอตตอน 180 GSM ทรงสวยใส่ทำงานหรือไปเที่ยว',
      },
      {
        style: 'Patterned Chambray Shirt',
        color: 'Slate Blue',
        altColor: 'Deep Navy',
        photo: 'photo-1596755094514-f87e34085b2c',
        detail: 'เชิ้ตแชมเบรย์ทอลายจุดมินิมอลสีฟ้าอมเทา ผ้า 170 GSM เย็บกระดุมประณีต',
      },
      {
        style: 'Chambray Workwear Overshirt',
        color: 'Slate Blue',
        altColor: 'Optic White',
        photo: 'photo-1613752978317-afcfd1bba65a',
        detail: 'เชิ้ตแชมเบรย์สไตล์เวิร์กแวร์ ผ้าทอทนทาน 195 GSM ใส่คลุมทับเสื้อยืดได้ลงตัว',
      },
      {
        style: 'Camp-Collar Cuban Shirt',
        color: 'Sandstone',
        altColor: 'Sage Green',
        photo: 'photo-1591357037205-166318b51afd',
        detail: 'เชิ้ตแขนสั้นปกฮาวายทรงคิวบัน สีเบจทราย ผ้าคอตตอนลินิน 160 GSM',
      },
      {
        style: 'Checkered Pocket Flannel',
        color: 'Jet Black',
        altColor: 'Ash Heather',
        photo: 'photo-1611312449412-6cefac5dc3e4',
        detail: 'เชิ้ตแฟลนเนลลายตารางดำ-เทากระเป๋าคู่ ผ้าหนานุ่ม 220 GSM ลุคสตรีทคลาสสิก',
      },
      {
        style: 'Washed Indigo Denim Shirt',
        color: 'Sky Blue',
        altColor: 'Deep Navy',
        photo: 'photo-1791579521894-61c00d3b8bfe',
        detail: 'เชิ้ตยีนส์ฟอกสีฟ้าอ่อนกระดุมมุก ผ้าเดนิม 210 GSM นุ่มไม่แข็งกระด้าง',
      },
      {
        style: 'Navy Pinstripe Studio Shirt',
        color: 'Deep Navy',
        altColor: 'Optic White',
        photo: 'photo-1559334417-a57bd929f003',
        detail: 'เชิ้ตลายทางเล็กสีกรมท่า-ขาว ทรงรีแลกซ์ ผ้าคอตตอน 170 GSM ใส่ทำงานหรือเที่ยว',
      },
      {
        style: 'Coastal Soft Plaid Shirt',
        color: 'Ash Heather',
        altColor: 'Sage Green',
        photo: 'photo-1786729135130-dacac04fedcf',
        detail: 'เชิ้ตลายตารางโทนเทาอ่อน-เซจ ผ้าคอตตอน 190 GSM สัมผัสนุ่มใส่สบาย',
      },
    ],
  },
  {
    category: 'Hoodie',
    prefix: 'HD',
    silhouette: 'hoodie',
    sizes: ['M', 'L', 'XL', '2XL'],
    prices: [
      890, 930, 960, 990, 1040, 1080, 1140, 1190, 1240, 1290,
      1340, 1390, 1450, 1490, 1550, 1590, 1650, 1720, 1790, 1890,
    ],
    items: [
      {
        style: 'Graphic Pullover Hoodie',
        color: 'Jet Black',
        altColor: 'Optic White',
        photo: 'photo-1680292783974-a9a336c10366',
        detail: 'ฮู้ดดี้สวมหัวสกรีนข้อความสีขาว I\'ll See You Tomorrow ผ้าเฟรนช์เทอร์รี 380 GSM',
      },
      {
        style: 'Heavyweight Boxy Hoodie',
        color: 'Charcoal',
        altColor: 'Jet Black',
        photo: 'photo-1757495404191-e94ed7e70046',
        detail: 'ฮู้ดดี้ทรง Boxy ผ้าหนา 400 GSM ฮู้ดสองชั้นอยู่ทรงสวย อบอุ่นไม่เป็นขุย',
      },
      {
        style: 'Sleeve-Print Street Hoodie',
        color: 'Jet Black',
        altColor: 'Optic White',
        photo: 'photo-1614214191247-5b2d3a734f1b',
        detail: 'ฮู้ดดี้สีดำแต่งลายพิมพ์ที่แขนเสื้อ ผ้า 380 GSM ลุคสตรีทเท่ไม่ซ้ำใคร',
      },
      {
        style: 'Fleece Lined Essential Hoodie',
        color: 'Charcoal',
        altColor: 'Ash Heather',
        photo: 'photo-1677538537484-324385aff147',
        detail: 'ฮู้ดดี้สีเทาถ่านเรียบมินิมอล ซับในสำลีนุ่มอุ่น 400 GSM กระเป๋าจิงโจ้ด้านหน้า',
      },
      {
        style: 'Studio French Terry Hoodie',
        color: 'Ash Heather',
        altColor: 'Charcoal',
        photo: 'photo-1556821840-3a63f95609a7',
        detail: 'ฮู้ดดี้สีเทาฮีทเธอร์ทรงคลาสสิก ผ้าเฟรนช์เทอร์รี 360 GSM ระบายอากาศไม่อับ',
      },
      {
        style: 'Drop-Shoulder Street Hoodie',
        color: 'Sandstone',
        altColor: 'Warm Cream',
        photo: 'photo-1564557287817-3785e38ec1f5',
        detail: 'ฮู้ดดี้ไหล่ตกสีเบจทราย ผ้าหนานุ่ม 400 GSM ใส่สบายได้ทุกฤดู',
      },
      {
        style: 'Clean Cotton Fleece Hoodie',
        color: 'Optic White',
        altColor: 'Ash Heather',
        photo: 'photo-1688111421205-a0a85415b224',
        detail: 'ฮู้ดดี้สีขาวคลีนทรงสวย ผ้าคอตตอนฟลีซ 380 GSM เนื้อนุ่มละมุนผิว',
      },
      {
        style: 'Miracle Print Cozy Hoodie',
        color: 'Ash Heather',
        altColor: 'Crimson Red',
        photo: 'photo-1678354885631-2c3433f3aab4',
        detail: 'ฮู้ดดี้สีเทาฮีทเธอร์สกรีนลายน่ารักสดใส ผ้า 360 GSM สวมใส่สบาย',
      },
      {
        style: 'Loopback Cotton Hoodie',
        color: 'Ash Heather',
        altColor: 'Sandstone',
        photo: 'photo-1632073143817-8cd5b2165e20',
        detail: 'ฮู้ดดี้เชือกรูดทรงมาตรฐาน ผ้า Loopback Cotton 380 GSM นุ่มแน่นทนทาน',
      },
      {
        style: 'Coastal Relaxed Hoodie',
        color: 'Warm Cream',
        altColor: 'Sandstone',
        photo: 'photo-1616030257764-0fe6a2f05138',
        detail: 'ฮู้ดดี้สีครีมอบอุ่นทรงหลวมสบาย ผ้า 360 GSM เหมาะกับใส่เที่ยวหรือรับลมเย็น',
      },
      {
        style: 'Pastel Terry Collection Hoodie',
        color: 'Sage Green',
        altColor: 'Sky Blue',
        photo: 'photo-1699275303942-47957eea44b1',
        detail: 'ฮู้ดดี้โทนพาสเทลสีเขียวเซจ ผ้าเฟรนช์เทอร์รี 380 GSM นุ่มเบาไม่หนาเทอะทะ',
      },
      {
        style: 'Burgundy Back-Type Hoodie',
        color: 'Burgundy',
        altColor: 'Jet Black',
        photo: 'photo-1721111259873-5a13f7fcd67b',
        detail: 'ฮู้ดดี้สีแดงเบอร์กันดีแต่งตัวอักษรหลัง ผ้าหนา 400 GSM ขับผิวดูโดดเด่น',
      },
      {
        style: 'Soft Brushed Pullover',
        color: 'Dusty Rose',
        altColor: 'Warm Cream',
        photo: 'photo-1516195851888-6f1a981a862e',
        detail: 'ฮู้ดดี้สีชมพูตุ่นแปรงขนสำลีด้านใน ผ้า 380 GSM นุ่มอุ่นละมุน',
      },
      {
        style: 'Back-Graphic Heavy Hoodie',
        color: 'Mustard Gold',
        altColor: 'Jet Black',
        photo: 'photo-1609873814058-a8928924184a',
        detail: 'ฮู้ดดี้สีเหลืองมัสตาร์ดสกรีนลายศิลปะด้านหลัง ผ้าหนาพิเศษ 420 GSM',
      },
      {
        style: 'Minimal Chest-Script Hoodie',
        color: 'Optic White',
        altColor: 'Jet Black',
        photo: 'photo-1615397587950-3cbb55f95b77',
        detail: 'ฮู้ดดี้สีขาวสกรีนตัวอักษร audere กลางอก ผ้า 400 GSM ทรงสตรีทมินิมอล',
      },
      {
        style: 'Zip-Up Fleece Hoodie',
        color: 'Warm Cream',
        altColor: 'Ash Heather',
        photo: 'photo-1647771746277-eac927afab2c',
        detail: 'ฮู้ดดี้ซิปหน้าสีครีมอบอุ่นมีกระเป๋าข้าง ผ้าคอตตอนหนา 380 GSM สวมใส่ง่าย',
      },
      {
        style: 'Deep Navy Crest Hoodie',
        color: 'Deep Navy',
        altColor: 'Ash Heather',
        photo: 'photo-1542053254535-def95e944232',
        detail: 'ฮู้ดดี้สีกรมท่าเข้มแต่งโลโก้กลางอก ผ้า 400 GSM ทรงสวยอบอุ่น',
      },
      {
        style: 'Heavy 440GSM Winter Hoodie',
        color: 'Mustard Gold',
        altColor: 'Charcoal',
        photo: 'photo-1571821324176-52ff15e96348',
        detail: 'ฮู้ดดี้สวมหัวสีเหลืองมัสตาร์ด ผ้าหนาพิเศษ 440 GSM กันหนาวอุ่นสบาย',
      },
      {
        style: 'Skull Art Street Hoodie',
        color: 'Jet Black',
        altColor: 'Optic White',
        photo: 'photo-1639379789831-bbd53e09408d',
        detail: 'ฮู้ดดี้สีดำสกรีนลายกราฟิกขาวด้านหลัง ผ้าหนา 420 GSM สไตล์สตรีทจัดเต็ม',
      },
      {
        style: 'Coastal Emblem Zip-Free Hoodie',
        color: 'Jet Black',
        altColor: 'Sky Blue',
        photo: 'photo-1610582144787-eda2e6f293b4',
        detail: 'ฮู้ดดี้สีดำแต่งลายวงกลมด้านหลัง ผ้าหนา 440 GSM นุ่มอุ่นทรงสวยไม่เป็นขุย',
      },
    ],
  },
];

function buildCatalog100() {
  const now = '2026-12-16T08:00:00.000Z';
  const products = [];
  let index = 1;

  for (const spec of CATEGORY_SPECS) {
    for (let i = 0; i < 20; i++) {
      const item = spec.items[i];
      const numStr = String(index).padStart(3, '0');
      const sku = `AP-${spec.prefix}-${numStr}`;
      const price = spec.prices[i];
      const hasDiscount = index % 3 !== 0;
      const originalPrice = hasDiscount ? Math.round((price * 1.18) / 10) * 10 : null;
      const stock = 8 + ((index * 7) % 45);
      const featured = i < 3;
      const palette = PALETTE_BY_NAME.get(item.color) || PALETTES[0];
      const realImageUrl = `https://images.unsplash.com/${item.photo}?auto=format&fit=crop&w=600&q=80`;

      products.push({
        id: `prd_${numStr}`,
        sku,
        name: `${item.style} — ${item.color}`,
        category: spec.category,
        price,
        originalPrice,
        sizes: spec.sizes,
        colors: [item.color],
        stock,
        featured,
        image: realImageUrl,
        svgImage: `/assets/shirts/ap-${numStr}.svg`,
        description: `${item.style} สี${palette.th} — ${item.detail}`,
        updatedAt: now,
      });
      index++;
    }
  }

  return products;
}

function buildCatalog100WithVisualMeta() {
  const now = '2026-12-16T08:00:00.000Z';
  const items = [];
  let index = 1;

  for (const spec of CATEGORY_SPECS) {
    for (let i = 0; i < 20; i++) {
      const item = spec.items[i];
      const numStr = String(index).padStart(3, '0');
      const palette = PALETTE_BY_NAME.get(item.color) || PALETTES[0];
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
