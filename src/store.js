const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { hashPassword } = require('./auth');
const { buildCatalog100 } = require('./catalog100');

const DEFAULT_DATA_FILE = process.env.VERCEL
  ? '/tmp/shopap-store.json'
  : path.join(__dirname, '..', 'data', 'store.json');
const BLOB_PATH = 'shopap/store.json';

function createDefaultCoupons() {
  return [
    {
      code: 'SHOPAP100',
      title: 'ลดทันที ฿100',
      description: 'ใช้ได้กับเสื้อทุกหมวดหมู่ เมื่อมียอดสั่งซื้อครบ ฿900',
      type: 'fixed',
      value: 100,
      maxDiscount: null,
      minSpend: 900,
      badge: 'HOT DEAL',
      accent: 'amber',
      category: 'coupon',
      active: true,
    },
    {
      code: 'NEWLOOK15',
      title: 'ลดเพิ่ม 15%',
      description: 'ลดสูงสุด ฿300 เมื่อช้อปครบ ฿600 (ใช้ร่วมกับสินค้าราคาโปรฯ ได้)',
      type: 'percent',
      value: 15,
      maxDiscount: 300,
      minSpend: 600,
      badge: 'BEST VALUE',
      accent: 'violet',
      category: 'coupon',
      active: true,
    },
    {
      code: 'FREESHIP',
      title: 'ส่งฟรีทันที',
      description: 'ฟรีค่าจัดส่งทุกพื้นที่ เมื่อยอดสินค้าครบ ฿350',
      type: 'free_shipping',
      value: 100,
      maxDiscount: null,
      minSpend: 350,
      badge: 'FREE SHIPPING',
      accent: 'emerald',
      category: 'shipping',
      active: true,
    },
    {
      code: 'VIP250',
      title: 'ลดจุใจ ฿250',
      description: 'สำหรับสายเหมาหรือซื้อฝาก เมื่อช้อปครบ ฿1,800',
      type: 'fixed',
      value: 250,
      maxDiscount: null,
      minSpend: 1800,
      badge: 'VIP TIER',
      accent: 'rose',
      category: 'bundle',
      active: true,
    },
    {
      code: 'LUCKY80',
      title: 'โบนัสวงล้อ ลด ฿80',
      description: 'คูปองพิเศษสำหรับผู้หมุนวงล้อ ShopAP เมื่อช้อปครบ ฿500',
      type: 'fixed',
      value: 80,
      maxDiscount: null,
      minSpend: 500,
      badge: 'LUCKY WHEEL',
      accent: 'sky',
      category: 'coupon',
      active: true,
    },
  ];
}

function createDefaultPromotions() {
  return [
    {
      id: 'promo_flash',
      type: 'flash_sale',
      badge: 'FLASH SALE',
      title: 'Flash Deal ลดแรงสูงสุด 18% — เสื้อคัดพิเศษประจำวัน',
      subtitle: 'เสื้อยืดพรีเมียม โอเวอร์ไซส์สตรีท โปโล และฮู้ดดี้ ราคาโปรโมชั่นจำนวนจำกัด',
      ctaText: 'ช้อปดีลลดราคา',
      ctaHref: '/index.html?sale=1',
      active: true,
    },
    {
      id: 'promo_bundle',
      type: 'bundle',
      badge: 'BUNDLE & SAVE',
      title: 'ช้อปครบ 2 ตัวขึ้นไป ปลดล็อกโค้ดลด ฿100 – ฿250 + ส่งฟรี',
      subtitle: 'จับคู่เสื้อยืดกับโอเวอร์ไซส์หรือฮู้ดดี้ แล้วกดใช้โค้ด SHOPAP100 หรือ VIP250 ได้ทันที',
      ctaText: 'เลือกเสื้อจับคู่เลย',
      ctaHref: '/index.html',
      active: true,
    },
    {
      id: 'promo_freeship',
      type: 'shipping',
      badge: 'FREE DELIVERY',
      title: 'ส่งฟรีทั่วไทย เมื่อยอดครบเกณฑ์ หรือใช้โค้ด FREESHIP',
      subtitle: 'แพ็กส่งไวทุกวัน รองรับ PromptPay QR อัตโนมัติและโอนผ่านบัญชีธนาคาร',
      ctaText: 'เลือกซื้อสินค้าทั้งหมด',
      ctaHref: '/index.html',
      active: true,
    },
  ];
}

function createInitialData() {
  const now = new Date().toISOString();
  return {
    catalogVersion: 3,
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
      coupons: createDefaultCoupons(),
      promotions: createDefaultPromotions(),
    },
    products: buildCatalog100(),
    carts: {},
    cartCoupons: {},
    orders: [],
  };
}

class Store {
  constructor(filePath = DEFAULT_DATA_FILE) {
    this.filePath = filePath;
    this.useBlob = Boolean(process.env.BLOB_READ_WRITE_TOKEN) && filePath === DEFAULT_DATA_FILE;
    this.dirty = false;
    this._blobInitialized = false;
    this.ensureLoaded();
  }

  ensureLoaded() {
    if (this.useBlob) {
      if (!this.data) {
        this.data = createInitialData();
      }
      return;
    }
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
      this.migrateImages();
    }
  }

  async migrateImages() {
    if (!this.data) return;
    let modified = false;

    if (!this.data.cartCoupons) {
      this.data.cartCoupons = {};
      modified = true;
    }
    if (!this.data.settings) {
      this.data.settings = createInitialData().settings;
      modified = true;
    }
    if (!Array.isArray(this.data.settings.coupons) || this.data.settings.coupons.length === 0) {
      this.data.settings.coupons = createDefaultCoupons();
      modified = true;
    }
    if (!Array.isArray(this.data.settings.promotions) || this.data.settings.promotions.length === 0) {
      this.data.settings.promotions = createDefaultPromotions();
      modified = true;
    }

    if (Array.isArray(this.data.products)) {
      const freshCatalog = buildCatalog100();
      const map = new Map(freshCatalog.map((p) => [p.id, p]));
      const needsCatalogV2 = !this.data.catalogVersion || this.data.catalogVersion < 3;

      for (const p of this.data.products) {
        const fresh = map.get(p.id);
        if (!fresh) continue;

        if (needsCatalogV2) {
          p.name = fresh.name;
          p.category = fresh.category;
          p.colors = fresh.colors;
          p.description = fresh.description;
          p.svgImage = fresh.svgImage;
          if (!p.image || p.image.endsWith('.svg') || p.image.includes('/assets/shirts/ap-') || p.image.includes('images.unsplash.com/')) {
            p.image = fresh.image;
          }
          modified = true;
        } else if (!p.image || p.image.endsWith('.svg') || p.image.includes('/assets/shirts/ap-')) {
          p.image = fresh.image;
          if (fresh.svgImage) p.svgImage = fresh.svgImage;
          modified = true;
        }
      }

      if (needsCatalogV2) {
        this.data.catalogVersion = 3;
        modified = true;
      }
    }

    if (modified) {
      this.save();
      if (this.useBlob) {
        await this.flush();
      }
    }
  }

  async ready() {
    if (!this.useBlob) return;
    const { get, put } = require('@vercel/blob');
    try {
      const result = await get(BLOB_PATH, { access: 'private', useCache: false });
      if (result && result.statusCode === 200) {
        const text = await new Response(result.stream).text();
        this.data = JSON.parse(text);
        this._blobInitialized = true;
        await this.migrateImages();
        return;
      }
    } catch (err) {
      if (err && err.name !== 'BlobNotFoundError') {
        throw err;
      }
    }
    if (!this._blobInitialized) {
      this.data = createInitialData();
      await put(BLOB_PATH, JSON.stringify(this.data, null, 2), {
        access: 'private',
        allowOverwrite: true,
        contentType: 'application/json',
      });
      this._blobInitialized = true;
    }
  }

  save() {
    if (this.useBlob) {
      this.dirty = true;
      return;
    }
    const tmpPath = `${this.filePath}.tmp`;
    fs.writeFileSync(tmpPath, JSON.stringify(this.data, null, 2), 'utf8');
    fs.renameSync(tmpPath, this.filePath);
  }

  async flush() {
    if (!this.useBlob || !this.dirty) return;
    const { put } = require('@vercel/blob');
    await put(BLOB_PATH, JSON.stringify(this.data, null, 2), {
      access: 'private',
      allowOverwrite: true,
      contentType: 'application/json',
    });
    this.dirty = false;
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

  // --- Promotions & Coupons ---
  getCoupons({ includeInactive = false } = {}) {
    const list = Array.isArray(this.data.settings?.coupons) ? this.data.settings.coupons : [];
    return includeInactive ? list : list.filter((c) => c.active !== false);
  }

  getPromotions({ includeInactive = false } = {}) {
    const list = Array.isArray(this.data.settings?.promotions) ? this.data.settings.promotions : [];
    return includeInactive ? list : list.filter((p) => p.active !== false);
  }

  upsertCoupon(input) {
    if (!Array.isArray(this.data.settings.coupons)) {
      this.data.settings.coupons = [];
    }
    const code = String(input.code || '')
      .trim()
      .toUpperCase()
      .replace(/[^A-Z0-9_-]/g, '');
    if (!code || code.length < 3) return null;

    const type = ['fixed', 'percent', 'free_shipping'].includes(input.type) ? input.type : 'fixed';
    const nextCoupon = {
      code,
      title: String(input.title || code).trim(),
      description: String(input.description || '').trim(),
      type,
      value: type === 'free_shipping' ? 100 : Math.max(1, Number(input.value) || 0),
      maxDiscount:
        input.maxDiscount !== undefined && input.maxDiscount !== null && input.maxDiscount !== ''
          ? Math.max(1, Number(input.maxDiscount))
          : null,
      minSpend: Math.max(0, Number(input.minSpend) || 0),
      badge: String(input.badge || 'PROMO').trim(),
      accent: String(input.accent || 'amber').trim(),
      category: String(input.category || (type === 'free_shipping' ? 'shipping' : 'coupon')).trim(),
      active: input.active !== false,
    };

    const idx = this.data.settings.coupons.findIndex((c) => c.code.toUpperCase() === code);
    if (idx >= 0) {
      this.data.settings.coupons[idx] = nextCoupon;
    } else {
      this.data.settings.coupons.unshift(nextCoupon);
    }
    this.save();
    return nextCoupon;
  }

  updateCoupon(code, patch) {
    const norm = String(code || '').trim().toUpperCase();
    const coupon = (this.data.settings.coupons || []).find((c) => c.code.toUpperCase() === norm);
    if (!coupon) return null;
    if (patch.title !== undefined) coupon.title = String(patch.title).trim();
    if (patch.description !== undefined) coupon.description = String(patch.description).trim();
    if (patch.active !== undefined) coupon.active = Boolean(patch.active);
    if (patch.minSpend !== undefined) coupon.minSpend = Math.max(0, Number(patch.minSpend) || 0);
    if (patch.value !== undefined && coupon.type !== 'free_shipping') {
      coupon.value = Math.max(1, Number(patch.value) || coupon.value);
    }
    this.save();
    return coupon;
  }

  deleteCoupon(code) {
    const norm = String(code || '').trim().toUpperCase();
    const list = this.data.settings.coupons || [];
    const idx = list.findIndex((c) => c.code.toUpperCase() === norm);
    if (idx === -1) return false;
    list.splice(idx, 1);
    this.save();
    return true;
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
    const customId = input.id && !this.getProductById(input.id) ? String(input.id).trim() : null;
    const product = {
      id: customId || `prd_${crypto.randomBytes(4).toString('hex')}`,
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
      ...(input.svgImage ? { svgImage: String(input.svgImage).trim() } : {}),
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

  getCartCoupon(userId) {
    return (this.data.cartCoupons && this.data.cartCoupons[userId]) || null;
  }

  setCartCoupon(userId, couponCode) {
    if (!this.data.cartCoupons) this.data.cartCoupons = {};
    const norm = couponCode ? String(couponCode).trim().toUpperCase() : '';
    if (!norm) {
      delete this.data.cartCoupons[userId];
    } else {
      this.data.cartCoupons[userId] = norm;
    }
    this.save();
  }

  computeCartSummary(rawItems, couponCode = null) {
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

    let appliedCoupon = null;
    let couponDiscountAmount = 0;
    let couponFreeShipping = false;
    let couponTitle = null;
    let couponError = null;

    const normCode = couponCode ? String(couponCode).trim().toUpperCase() : '';
    if (normCode) {
      const coupon = this.getCoupons().find((c) => c.code.toUpperCase() === normCode);
      if (!coupon) {
        couponError = `ไม่พบโค้ดส่วนลด "${normCode}" หรือคูปองถูกปิดใช้งานแล้ว`;
      } else if (detailedItems.length === 0) {
        couponError = 'กรุณาเพิ่มสินค้าลงตะกร้าก่อนใช้โค้ดส่วนลด';
      } else if (afterDiscount < (Number(coupon.minSpend) || 0)) {
        couponError = `โค้ด ${coupon.code} ใช้ได้เมื่อยอดซื้อครบ ฿${Number(coupon.minSpend).toLocaleString('th-TH')} (ขาดอีก ฿${Number(coupon.minSpend - afterDiscount).toLocaleString('th-TH')})`;
      } else {
        appliedCoupon = coupon.code;
        couponTitle = coupon.title;
        if (coupon.type === 'fixed') {
          couponDiscountAmount = Math.min(afterDiscount, Math.max(0, Number(coupon.value) || 0));
        } else if (coupon.type === 'percent') {
          let pctOff = Math.round((afterDiscount * (Number(coupon.value) || 0)) / 100);
          if (coupon.maxDiscount && Number(coupon.maxDiscount) > 0) {
            pctOff = Math.min(pctOff, Number(coupon.maxDiscount));
          }
          couponDiscountAmount = Math.min(afterDiscount, Math.max(0, pctOff));
        } else if (coupon.type === 'free_shipping') {
          couponFreeShipping = true;
        }
      }
    }

    const afterCoupon = Math.max(0, afterDiscount - couponDiscountAmount);
    const shippingFee =
      detailedItems.length === 0
        ? 0
        : couponFreeShipping || afterCoupon >= settings.freeShippingThreshold
          ? 0
          : settings.shippingFee;
    const total = afterCoupon + shippingFee;

    return {
      items: detailedItems,
      itemCount: detailedItems.reduce((sum, i) => sum + i.qty, 0),
      subtotal,
      discountPercent,
      discountAmount,
      couponCode: appliedCoupon,
      couponTitle,
      couponDiscountAmount,
      couponFreeShipping,
      couponError,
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
