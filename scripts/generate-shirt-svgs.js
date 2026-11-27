const fs = require('fs');
const path = require('path');
const { buildCatalog100WithVisualMeta, renderShirtSvg } = require('../src/catalog100');

const outDir = path.join(__dirname, '..', 'public', 'assets', 'shirts');
if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

const items = buildCatalog100WithVisualMeta();
for (const item of items) {
  const filePath = path.join(outDir, `ap-${item.numStr}.svg`);
  fs.writeFileSync(filePath, renderShirtSvg(item), 'utf8');
}
console.log(`Generated ${items.length} unique shirt SVGs in ${outDir}`);
