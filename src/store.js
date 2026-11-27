const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { hashPassword } = require('./auth');

const DEFAULT_DATA_FILE = path.join(__dirname, '..', 'data', 'store.json');

function createInitialData() {
  const now = new Date().toISOString();
  return {
    users: [
      {
        id: 'usr_admin',
        name: 'ShopAP Admin',
        email: 'admin@shopap.com',
        passwordHash: hashPassword('Admin@1234'),
        role: 'admin',
        createdAt: now,
      },
      {
        id: 'usr_demo',
        name: 'ลูกค้า ทดสอบ',
        email: 'customer@shopap.com',
        passwordHash: hashPassword('Shop@1234'),
        role: 'customer',
        createdAt: now,
      },
    ],
    settings: {
      storeName: 'ShopAP',
      shippingFee: 50,
      freeShippingThreshold: 1000,
      globalDiscountPercent: 0,
      promptpayId: '0812345678',
      promptpayName: 'บจก. ช็อปเอพี แอพพาเรล (จำลอง)',
      bankAccounts: [
        {
          id: 'bank_kbank',
          bankName: 'ธนาคารกสิกรไทย (KBank)',
          accountName: 'บจก. ช็อปเอพี แอพพาเรล',
          accountNumber: '123-4-56789-0',
        },
        {
          id: 'bank_scb',
          bankName: 'ธนาคารไทยพาณิชย์ (SCB)',
          accountName: 'บจก. ช็อปเอพี แอพพาเรล',
          accountNumber: '409-8-76543-2',
        },
      ],
    },
    products: [
      {
        id: 'prd_01',
        sku: 'AP-TS-001',
        name: 'Heavyweight Essential Tee — Jet Black',
        category: 'T-Shirt',
        price: 390,
        originalPrice: 490,
        sizes: ['S', 'M', 'L', 'XL'],
        colors: ['Jet Black', 'Ash Gray'],
        stock: 42,
        featured: true,
        image: '/assets/shirts/tshirt-black.svg',
        description: 'เสื้อยืดคอตตอน 100% ผ้าหนา 260 GSM ทรงสวยไม่ย้วย ระบายอากาศดีเยี่ยม',
        updatedAt: now,
      },
      {
        id: 'prd_02',
        sku: 'AP-OS-002',
        name: 'Boxy Oversize Drop-Shoulder — Cream',
        category: 'Oversize',
        price: 450,
        originalPrice: 550,
        sizes: ['M', 'L', 'XL'],
        colors: ['Warm Cream', 'Sand'],
        stock: 30,
        featured: true,
        image: '/assets/shirts/oversize-cream.svg',
        description: 'เสื้อโอเวอร์ไซส์ไหล่ตกสไตล์สตรีท เนื้อผ้า Combed Cotton นุ่มลื่น',
        updatedAt: now,
      },
      {
        id: 'prd_03',
        sku: 'AP-PL-003',
        name: 'Minimal Knit Pique Polo — Deep Navy',
        category: 'Polo',
        price: 590,
        originalPrice: 690,
        sizes: ['S', 'M', 'L', 'XL'],
        colors: ['Deep Navy', 'Ivory'],
        stock: 25,
        featured: true,
        image: '/assets/shirts/polo-navy.svg',
        description: 'เสื้อโปโลผ้าปิเก้ทอละเอียด ใส่ทำงานหรือลำลองก็ดูเนี้ยบ',
        updatedAt: now,
      },
      {
        id: 'prd_04',
        sku: 'AP-LN-004',
        name: 'Relaxed Linen Resort Shirt — Sage',
        category: 'Shirt',
        price: 790,
        originalPrice: 890,
        sizes: ['S', 'M', 'L', 'XL'],
        colors: ['Sage Green', 'White'],
        stock: 18,
        featured: true,
        image: '/assets/shirts/linen-sage.svg',
        description: 'เชิ้ตผ้าลินินผสมคอตตอน ใส่สบายเหมาะกับอากาศร้อน ไม่ระคายเคืองผิว',
        updatedAt: now,
      },
      {
        id: 'prd_05',
        sku: 'AP-HD-005',
        name: 'Studio French Terry Hoodie — Charcoal',
        category: 'Hoodie',
        price: 1190,
        originalPrice: 1390,
        sizes: ['M', 'L', 'XL'],
        colors: ['Charcoal', 'Heather Gray'],
        stock: 15,
        featured: false,
        image: '/assets/shirts/hoodie-charcoal.svg',
        description: 'ฮู้ดดี้ผ้า French Terry 380 GSM ทรง Boxy อบอุ่นกำลังดีสำหรับห้องแอร์และหน้าหนาว',
        updatedAt: now,
      },
      {
        id: 'prd_06',
        sku: 'AP-TS-006',
        name: 'Graphic Heritage Print Tee — Optic White',
        category: 'T-Shirt',
        price: 420,
        originalPrice: 490,
        sizes: ['S', 'M', 'L', 'XL'],
        colors: ['Optic White'],
        stock: 36,
        featured: false,
        image: '/assets/shirts/graphic-white.svg',
        description: 'เสื้อยืดสกรีนลายซิลค์สกรีนคมชัด สีไม่แตกหลังซัก',
        updatedAt: now,
      },
      {
        id: 'prd_07',
        sku: 'AP-SH-007',
        name: 'Classic Oxford Button-Down — Sky Blue',
        category: 'Shirt',
        price: 750,
        originalPrice: 850,
        sizes: ['S', 'M', 'L', 'XL'],
        colors: ['Sky Blue', 'White'],
        stock: 22,
        featured: false,
        image: '/assets/shirts/oxford-blue.svg',
        description: 'เชิ้ตอ็อกซ์ฟอร์ดทรง Smart Casual รีดง่าย ยับยาก',
        updatedAt: now,
      },
      {
        id: 'prd_08',
        sku: 'AP-OS-008',
        name: 'Vintage Wash Oversize Tee — Mocha',
        category: 'Oversize',
        price: 490,
        originalPrice: 590,
        sizes: ['M', 'L', 'XL'],
        colors: ['Mocha', 'Espresso'],
        stock: 28,
        featured: false,
        image: '/assets/shirts/stripe-mocha.svg',
        description: 'เสื้อยืดฟอกสีวินเทจ เอกลักษณ์เฉพาะตัวทุกตัว เนื้อผ้านุ่มใส่สบาย',
        updatedAt: now,
      },
    ],
    carts: {},
    orders: [],
  };
}

class Store {
  constructor(filePath = DEFAULT_DATA_FILE) {
    this.filePath = filePath;
    this.ensureLoaded();
  }

  ensureLoaded() {
    const dir = path.dirname(this.filePath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    if (!fs.existsSync(this.filePath)) {
      this.data = createInitialData();
      this.save();
    } else {
      const raw = fs.readFileSync(this.filePath, 'utf8');
      this.data = JSON.parse(raw);
    }
  }

  save() {
    const tmpPath = `${this.filePath}.tmp`;
    fs.writeFileSync(tmpPath, JSON.stringify(this.data, null, 2), 'utf8');
    fs.renameSync(tmpPath, this.filePath);
  }

  // --- Users ---
  getUserById(id) {
    return this.data.users.find((u) => u.id === id) || null;
  }

  getUserByEmail(email) {
    const norm = String(email || '').trim().toLowerCase();
    return this.data.users.find((u) => u.email.toLowerCase() === norm) || null;
  }

  createUser({ name, email, passwordHash, role = 'customer' }) {
    const user = {
      id: `usr_${crypto.randomBytes(6).toString('hex')}`,
      name: String(name).trim(),
      email: String(email).trim().toLowerCase(),
      passwordHash,
      role,
      createdAt: new Date().toISOString(),
    };
    this.data.users.push(user);
    this.save();
    return user;
  }

  // --- Settings ---
  getSettings() {
    return this.data.settings;
  }

  updateSettings(patch) {
    const s = this.data.settings;
    if (patch.storeName !== undefined) s.storeName = String(patch.storeName).trim() || s.storeName;
    if (patch.shippingFee !== undefined) s.shippingFee = Math.max(0, Number(patch.shippingFee) || 0);
    if (patch.freeShippingThreshold !== undefined) {
      s.freeShippingThreshold = Math.max(0, Number(patch.freeShippingThreshold) || 0);
    }
    if (patch.globalDiscountPercent !== undefined) {
      s.globalDiscountPercent = Math.min(90, Math.max(0, Number(patch.globalDiscountPercent) || 0));
    }
    if (patch.promptpayId !== undefined) s.promptpayId = String(patch.promptpayId).trim();
    if (patch.promptpayName !== undefined) s.promptpayName = String(patch.promptpayName).trim();
    if (Array.isArray(patch.bankAccounts)) {
      s.bankAccounts = patch.bankAccounts
        .filter((b) => b && b.bankName && b.accountNumber)
        .map((b, idx) => ({
          id: b.id || `bank_${idx + 1}`,
          bankName: String(b.bankName).trim(),
          accountName: String(b.accountName || '').trim(),
          accountNumber: String(b.accountNumber).trim(),
        }));
    }
    this.save();
    return s;
  }

  // --- Products ---
  getProducts({ category, q } = {}) {
    let list = [...this.data.products];
    if (category && category !== 'ALL') {
      list = list.filter((p) => p.category.toLowerCase() === String(category).toLowerCase());
    }
    if (q) {
      const term = String(q).trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(term) ||
          p.sku.toLowerCase().includes(term) ||
          p.category.toLowerCase().includes(term) ||
          p.description.toLowerCase().includes(term)
      );
    }
    return list;
  }

  getProductById(id) {
    return this.data.products.find((p) => p.id === id) || null;
  }

  createProduct(input) {
    const now = new Date().toISOString();
    const product = {
      id: `prd_${crypto.randomBytes(4).toString('hex')}`,
      sku: String(input.sku || `AP-${Date.now().toString().slice(-4)}`).trim(),
      name: String(input.name).trim(),
      category: String(input.category || 'T-Shirt').trim(),
      price: Math.max(1, Number(input.price)),
      originalPrice:
        input.originalPrice !== undefined && input.originalPrice !== null && input.originalPrice !== ''
          ? Math.max(0, Number(input.originalPrice))
          : null,
      sizes: Array.isArray(input.sizes) && input.sizes.length ? input.sizes : ['S', 'M', 'L', 'XL'],
      colors: Array.isArray(input.colors) && input.colors.length ? input.colors : ['Default'],
      stock: Math.max(0, Math.floor(Number(input.stock ?? 20))),
      featured: Boolean(input.featured),
      image: String(input.image || '/assets/shirts/tshirt-black.svg').trim(),
      description: String(input.description || '').trim(),
      updatedAt: now,
    };
    this.data.products.unshift(product);
    this.save();
    return product;
  }

  updateProduct(id, patch) {
    const product = this.getProductById(id);
    if (!product) return null;

    if (patch.name !== undefined) product.name = String(patch.name).trim();
    if (patch.sku !== undefined) product.sku = String(patch.sku).trim();
    if (patch.category !== undefined) product.category = String(patch.category).trim();
    if (patch.price !== undefined) product.price = Math.max(1, Number(patch.price));
    if (patch.originalPrice !== undefined) {
      product.originalPrice =
        patch.originalPrice === null || patch.originalPrice === ''
          ? null
          : Math.max(0, Number(patch.originalPrice));
    }
    if (patch.stock !== undefined) product.stock = Math.max(0, Math.floor(Number(patch.stock)));
    if (patch.featured !== undefined) product.featured = Boolean(patch.featured);
    if (patch.image !== undefined) product.image = String(patch.image).trim();
    if (patch.description !== undefined) product.description = String(patch.description).trim();
    if (Array.isArray(patch.sizes) && patch.sizes.length) product.sizes = patch.sizes;
    if (Array.isArray(patch.colors) && patch.colors.length) product.colors = patch.colors;
    product.updatedAt = new Date().toISOString();

    this.save();
    return product;
  }

  deleteProduct(id) {
    const idx = this.data.products.findIndex((p) => p.id === id);
    if (idx === -1) return false;
    this.data.products.splice(idx, 1);
    this.save();
    return true;
  }

  bulkAdjustPrices({ category = 'ALL', mode = 'percent', value = 0 }) {
    const num = Number(value);
    if (Number.isNaN(num)) return [];
    const now = new Date().toISOString();
    const updated = [];
    for (const p of this.data.products) {
      if (category !== 'ALL' && p.category !== category) continue;
      let nextPrice = p.price;
      if (mode === 'percent') {
        nextPrice = Math.round(p.price * (1 + num / 100));
      } else {
        nextPrice = Math.round(p.price + num);
      }
      p.price = Math.max(1, nextPrice);
      p.updatedAt = now;
      updated.push(p);
    }
    this.save();
    return updated;
  }

  // --- Carts ---
  getRawCart(userId) {
    return this.data.carts[userId] || [];
  }

  setRawCart(userId, items) {
    this.data.carts[userId] = items;
    this.save();
  }

  computeCartSummary(rawItems) {
    const settings = this.getSettings();
    const detailedItems = [];
    let subtotal = 0;

    for (const entry of rawItems) {
      const product = this.getProductById(entry.productId);
      if (!product) continue;
      const qty = Math.max(1, Math.min(product.stock || 99, Math.floor(Number(entry.qty) || 1)));
      const lineTotal = product.price * qty;
      subtotal += lineTotal;
      detailedItems.push({
        itemKey: entry.itemKey,
        productId: product.id,
        sku: product.sku,
        name: product.name,
        image: product.image,
        size: entry.size || product.sizes[0] || 'M',
        color: entry.color || product.colors[0] || 'Default',
        unitPrice: product.price,
        originalPrice: product.originalPrice,
        qty,
        stock: product.stock,
        lineTotal,
      });
    }

    const discountPercent = Number(settings.globalDiscountPercent) || 0;
    const discountAmount = Math.round((subtotal * discountPercent) / 100);
    const afterDiscount = Math.max(0, subtotal - discountAmount);
    const shippingFee =
      detailedItems.length === 0
        ? 0
        : afterDiscount >= settings.freeShippingThreshold
          ? 0
          : settings.shippingFee;
    const total = afterDiscount + shippingFee;

    return {
      items: detailedItems,
      itemCount: detailedItems.reduce((sum, i) => sum + i.qty, 0),
      subtotal,
      discountPercent,
      discountAmount,
      shippingFee,
      freeShippingThreshold: settings.freeShippingThreshold,
      total,
    };
  }

  // --- Orders ---
  createOrder(order) {
    this.data.orders.unshift(order);
    // Deduct stock
    for (const item of order.items) {
      const product = this.getProductById(item.productId);
      if (product) {
        product.stock = Math.max(0, product.stock - item.qty);
      }
    }
    this.save();
    return order;
  }

  getOrdersByUser(userId) {
    return this.data.orders.filter((o) => o.userId === userId);
  }

  getAllOrders() {
    return this.data.orders;
  }

  getOrderById(id) {
    return this.data.orders.find((o) => o.id === id) || null;
  }

  updateOrder(id, patch) {
    const order = this.getOrderById(id);
    if (!order) return null;
    if (patch.paymentStatus !== undefined) order.paymentStatus = patch.paymentStatus;
    if (patch.orderStatus !== undefined) order.orderStatus = patch.orderStatus;
    if (patch.transferRef !== undefined) order.transferRef = String(patch.transferRef).trim();
    if (patch.slipImage !== undefined) order.slipImage = patch.slipImage;
    order.updatedAt = new Date().toISOString();
    this.save();
    return order;
  }
}

module.exports = { Store };
