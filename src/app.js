const path = require('path');
const crypto = require('crypto');
const express = require('express');
const {
  hashPassword,
  verifyPassword,
  setSessionCookie,
  clearSessionCookie,
  createAuthMiddleware,
} = require('./auth');
const { generatePromptPayQrDataUrl } = require('./promptpay');
const { renderShirtSvgByNum } = require('./catalog100');

function mergeGuestCart(store, userId, guestCart) {
  if (!Array.isArray(guestCart) || guestCart.length === 0) return;
  const current = [...store.getRawCart(userId)];
  for (const item of guestCart) {
    if (!item || !item.productId) continue;
    const product = store.getProductById(item.productId);
    if (!product || product.stock <= 0) continue;
    const size = String(item.size || product.sizes[0] || 'M');
    const color = String(item.color || product.colors[0] || 'Default');
    const qty = Math.max(1, Math.floor(Number(item.qty) || 1));
    const itemKey = `${product.id}__${size}__${color}`;
    const existing = current.find((c) => c.itemKey === itemKey);
    if (existing) {
      existing.qty = Math.min(product.stock, existing.qty + qty);
    } else {
      current.push({
        itemKey,
        productId: product.id,
        size,
        color,
        qty: Math.min(product.stock, qty),
      });
    }
  }
  store.setRawCart(userId, current);
}

function createApp(store) {
  const app = express();
  const { attachUser, requireAuth, requireAdmin } = createAuthMiddleware(store);

  app.use(express.json({ limit: '5mb' }));
  app.use(express.static(path.join(__dirname, '..', 'public')));

  app.get('/assets/shirts/ap-:num.svg', (req, res) => {
    const svg = renderShirtSvgByNum(req.params.num);
    if (!svg) return res.status(404).end();
    res.setHeader('Content-Type', 'image/svg+xml; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=86400');
    return res.send(svg);
  });

  app.use('/api', (req, res, next) => {
    const origJson = res.json.bind(res);
    res.json = (body) => {
      if (!store.dirty) return origJson(body);
      store.flush().then(() => origJson(body)).catch(next);
      return res;
    };
    Promise.resolve(store.ready())
      .then(() => attachUser(req, res, next))
      .catch(next);
  });

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  // --- Auth ---
  app.get('/api/auth/me', (req, res) => {
    res.json({ user: req.user || null });
  });

  app.post('/api/auth/register', (req, res) => {
    const { name, email, password, guestCart } = req.body || {};
    if (!name || String(name).trim().length < 2) {
      return res.status(400).json({ error: 'กรุณากรอกชื่อผู้ใช้อย่างน้อย 2 ตัวอักษร' });
    }
    const emailNorm = String(email || '').trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailNorm)) {
      return res.status(400).json({ error: 'รูปแบบอีเมลไม่ถูกต้อง' });
    }
    if (!password || String(password).length < 6) {
      return res.status(400).json({ error: 'รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร' });
    }
    if (store.getUserByEmail(emailNorm)) {
      return res.status(409).json({ error: 'อีเมลนี้ถูกสมัครใช้งานแล้ว' });
    }

    const user = store.createUser({
      name,
      email: emailNorm,
      passwordHash: hashPassword(String(password)),
      role: 'customer',
    });
    mergeGuestCart(store, user.id, guestCart);
    setSessionCookie(res, user);
    res.status(201).json({
      user: { id: user.id, name: user.name, email: user.email, role: user.role },
    });
  });

  app.post('/api/auth/login', (req, res) => {
    const { email, password, guestCart } = req.body || {};
    const user = store.getUserByEmail(email);
    if (!user || !verifyPassword(String(password || ''), user.passwordHash)) {
      return res.status(401).json({ error: 'อีเมลหรือรหัสผ่านไม่ถูกต้อง' });
    }
    mergeGuestCart(store, user.id, guestCart);
    setSessionCookie(res, user);
    res.json({
      user: { id: user.id, name: user.name, email: user.email, role: user.role },
    });
  });

  app.post('/api/auth/logout', (_req, res) => {
    clearSessionCookie(res);
    res.json({ ok: true });
  });

  // --- Public Storefront & Promotions ---
  app.get('/api/promotions', (_req, res) => {
    const settings = store.getSettings();
    const products = store.getProducts();
    const flashSaleProducts = products
      .filter((p) => p.originalPrice && p.originalPrice > p.price)
      .map((p) => ({
        ...p,
        discountPercent: Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100),
        savings: p.originalPrice - p.price,
      }))
      .sort((a, b) => b.discountPercent - a.discountPercent || b.savings - a.savings)
      .slice(0, 24);

    // End of current 24h cycle in ICT (+07:00), guaranteed >= 2h remaining
    const nowMs = Date.now();
    const bkkOffsetMs = 7 * 60 * 60 * 1000;
    const bkkDayMs = 24 * 60 * 60 * 1000;
    let endMs = Math.ceil((nowMs + bkkOffsetMs) / bkkDayMs) * bkkDayMs - bkkOffsetMs;
    if (endMs - nowMs < 2 * 60 * 60 * 1000) {
      endMs += bkkDayMs;
    }

    res.json({
      settings: {
        storeName: settings.storeName,
        shippingFee: settings.shippingFee,
        freeShippingThreshold: settings.freeShippingThreshold,
        globalDiscountPercent: settings.globalDiscountPercent,
      },
      promotions: store.getPromotions(),
      coupons: store.getCoupons(),
      flashSaleProducts,
      flashSaleEndsAt: new Date(endMs).toISOString(),
    });
  });

  app.get('/api/products', (req, res) => {
    const { category, q } = req.query;
    const products = store.getProducts({ category, q });
    const settings = store.getSettings();
    res.json({ products, settings });
  });

  app.get('/api/products/:id', (req, res) => {
    const product = store.getProductById(req.params.id);
    if (!product) {
      return res.status(404).json({ error: 'ไม่พบสินค้านี้' });
    }
    res.json({ product, settings: store.getSettings() });
  });

  // Preview cart totals for guest users using current server prices
  app.post('/api/cart/preview', (req, res) => {
    const rawItems = Array.isArray(req.body?.items) ? req.body.items : [];
    const couponCode = req.body?.couponCode || null;
    const normalized = rawItems
      .filter((i) => i && i.productId)
      .map((i) => ({
        itemKey: `${i.productId}__${i.size || 'M'}__${i.color || 'Default'}`,
        productId: i.productId,
        size: i.size || 'M',
        color: i.color || 'Default',
        qty: Math.max(1, Math.floor(Number(i.qty) || 1)),
      }));
    res.json(store.computeCartSummary(normalized, couponCode));
  });

  // --- Authenticated Cart ---
  app.get('/api/cart', requireAuth, (req, res) => {
    const raw = store.getRawCart(req.user.id);
    const couponCode = req.query.coupon !== undefined ? req.query.coupon : store.getCartCoupon(req.user.id);
    res.json(store.computeCartSummary(raw, couponCode));
  });

  app.post('/api/cart/coupon', requireAuth, (req, res) => {
    const raw = store.getRawCart(req.user.id);
    const code = String(req.body?.couponCode || '').trim();
    if (!code) {
      store.setCartCoupon(req.user.id, null);
      return res.json(store.computeCartSummary(raw, null));
    }
    const summary = store.computeCartSummary(raw, code);
    if (summary.couponError) {
      return res.status(400).json({ error: summary.couponError, summary });
    }
    store.setCartCoupon(req.user.id, summary.couponCode);
    res.json(summary);
  });

  app.post('/api/cart', requireAuth, (req, res) => {
    const { productId, size, color, qty = 1, couponCode } = req.body || {};
    const product = store.getProductById(productId);
    if (!product) {
      return res.status(404).json({ error: 'ไม่พบสินค้าในระบบ' });
    }
    if (product.stock <= 0) {
      return res.status(400).json({ error: 'สินค้านี้หมดชั่วคราว' });
    }
    const chosenSize = String(size || product.sizes[0] || 'M');
    const chosenColor = String(color || product.colors[0] || 'Default');
    const addQty = Math.max(1, Math.floor(Number(qty) || 1));
    const itemKey = `${product.id}__${chosenSize}__${chosenColor}`;

    const raw = [...store.getRawCart(req.user.id)];
    const existing = raw.find((i) => i.itemKey === itemKey);
    if (existing) {
      existing.qty = Math.min(product.stock, existing.qty + addQty);
    } else {
      raw.push({
        itemKey,
        productId: product.id,
        size: chosenSize,
        color: chosenColor,
        qty: Math.min(product.stock, addQty),
      });
    }
    store.setRawCart(req.user.id, raw);
    const activeCoupon = couponCode !== undefined ? couponCode : store.getCartCoupon(req.user.id);
    res.json(store.computeCartSummary(raw, activeCoupon));
  });

  app.put('/api/cart/:itemKey', requireAuth, (req, res) => {
    const itemKey = decodeURIComponent(req.params.itemKey);
    const nextQty = Math.floor(Number(req.body?.qty));
    const raw = [...store.getRawCart(req.user.id)];
    const idx = raw.findIndex((i) => i.itemKey === itemKey);
    if (idx === -1) {
      return res.status(404).json({ error: 'ไม่พบสินค้าในตะกร้า' });
    }
    if (!Number.isFinite(nextQty) || nextQty <= 0) {
      raw.splice(idx, 1);
    } else {
      const product = store.getProductById(raw[idx].productId);
      const maxStock = product ? product.stock : nextQty;
      raw[idx].qty = Math.min(maxStock, nextQty);
    }
    store.setRawCart(req.user.id, raw);
    const activeCoupon = req.body?.couponCode !== undefined ? req.body.couponCode : store.getCartCoupon(req.user.id);
    res.json(store.computeCartSummary(raw, activeCoupon));
  });

  app.delete('/api/cart/:itemKey', requireAuth, (req, res) => {
    const itemKey = decodeURIComponent(req.params.itemKey);
    const raw = store.getRawCart(req.user.id).filter((i) => i.itemKey !== itemKey);
    store.setRawCart(req.user.id, raw);
    const activeCoupon = req.query.coupon !== undefined ? req.query.coupon : store.getCartCoupon(req.user.id);
    res.json(store.computeCartSummary(raw, activeCoupon));
  });

  app.delete('/api/cart', requireAuth, (req, res) => {
    store.setRawCart(req.user.id, []);
    store.setCartCoupon(req.user.id, null);
    res.json(store.computeCartSummary([]));
  });

  // --- Checkout & Orders ---
  app.post('/api/checkout/promptpay-preview', requireAuth, async (req, res) => {
    try {
      const activeCoupon = req.body?.couponCode !== undefined ? req.body.couponCode : store.getCartCoupon(req.user.id);
      const summary = store.computeCartSummary(store.getRawCart(req.user.id), activeCoupon);
      const settings = store.getSettings();
      const amount = Number(req.body?.amount) > 0 ? Number(req.body.amount) : summary.total;
      const qr = await generatePromptPayQrDataUrl(settings.promptpayId, amount);
      res.json({
        amount,
        promptpayId: settings.promptpayId,
        promptpayName: settings.promptpayName,
        ...qr,
      });
    } catch (err) {
      res.status(500).json({ error: 'ไม่สามารถสร้าง QR PromptPay ได้' });
    }
  });

  app.post('/api/orders', requireAuth, async (req, res) => {
    const {
      customerName,
      phone,
      address,
      note = '',
      paymentMethod,
      transferRef = '',
      slipImage = null,
      bankAccountId = null,
      couponCode = undefined,
      confirmSimulatedPayment = false,
    } = req.body || {};

    if (!customerName || String(customerName).trim().length < 2) {
      return res.status(400).json({ error: 'กรุณากรอกชื่อผู้รับสินค้า' });
    }
    if (!phone || String(phone).trim().length < 9) {
      return res.status(400).json({ error: 'กรุณากรอกเบอร์โทรศัพท์ที่ติดต่อได้' });
    }
    if (!address || String(address).trim().length < 8) {
      return res.status(400).json({ error: 'กรุณากรอกที่อยู่จัดส่งให้ครบถ้วน' });
    }
    if (!['promptpay', 'bank_transfer'].includes(paymentMethod)) {
      return res.status(400).json({ error: 'ช่องทางชำระเงินต้องเป็น PromptPay QR หรือโอนผ่านธนาคารเท่านั้น' });
    }

    const rawCart = store.getRawCart(req.user.id);
    const chosenCoupon = couponCode !== undefined ? couponCode : store.getCartCoupon(req.user.id);
    const summary = store.computeCartSummary(rawCart, chosenCoupon);
    if (summary.items.length === 0) {
      return res.status(400).json({ error: 'ตะกร้าสินค้าว่างเปล่า' });
    }
    if (couponCode && summary.couponError) {
      return res.status(400).json({ error: summary.couponError });
    }

    for (const item of summary.items) {
      const product = store.getProductById(item.productId);
      if (!product || product.stock < item.qty) {
        return res.status(400).json({
          error: `สินค้า "${item.name}" มีคงเหลือไม่เพียงพอ (เหลือ ${product ? product.stock : 0} ชิ้น)`,
        });
      }
    }

    if (slipImage && typeof slipImage === 'string' && !slipImage.startsWith('data:image/')) {
      return res.status(400).json({ error: 'รูปแบบไฟล์สลิปไม่ถูกต้อง' });
    }

    const settings = store.getSettings();
    const selectedBank =
      paymentMethod === 'bank_transfer'
        ? settings.bankAccounts.find((b) => b.id === bankAccountId) || settings.bankAccounts[0] || null
        : null;

    const orderNo = `AP${new Date().toISOString().slice(2, 10).replace(/-/g, '')}-${crypto
      .randomBytes(2)
      .toString('hex')
      .toUpperCase()}`;

    const paymentStatus = confirmSimulatedPayment ? 'paid' : 'pending_verification';
    const orderStatus = confirmSimulatedPayment ? 'preparing' : 'pending';

    const order = store.createOrder({
      id: `ord_${crypto.randomBytes(6).toString('hex')}`,
      orderNo,
      userId: req.user.id,
      userEmail: req.user.email,
      customerName: String(customerName).trim(),
      phone: String(phone).trim(),
      address: String(address).trim(),
      note: String(note || '').trim(),
      items: summary.items,
      subtotal: summary.subtotal,
      discountPercent: summary.discountPercent,
      discountAmount: summary.discountAmount,
      couponCode: summary.couponCode || null,
      couponDiscountAmount: summary.couponDiscountAmount || 0,
      couponFreeShipping: Boolean(summary.couponFreeShipping),
      shippingFee: summary.shippingFee,
      total: summary.total,
      paymentMethod,
      bankAccount: selectedBank,
      transferRef: String(transferRef || '').trim(),
      slipImage: slipImage || null,
      paymentStatus,
      orderStatus,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });

    store.setRawCart(req.user.id, []);
    store.setCartCoupon(req.user.id, null);

    let qr = null;
    if (paymentMethod === 'promptpay') {
      qr = await generatePromptPayQrDataUrl(settings.promptpayId, order.total);
    }

    res.status(201).json({ order, qr });
  });

  app.get('/api/orders', requireAuth, (req, res) => {
    const orders = store.getOrdersByUser(req.user.id);
    res.json({ orders });
  });

  app.get('/api/orders/:id/qr', requireAuth, async (req, res) => {
    const order = store.getOrderById(req.params.id);
    if (!order) {
      return res.status(404).json({ error: 'ไม่พบคำสั่งซื้อ' });
    }
    if (order.userId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ error: 'ไม่มีสิทธิ์เข้าถึงคำสั่งซื้อนี้' });
    }
    const settings = store.getSettings();
    const qr = await generatePromptPayQrDataUrl(settings.promptpayId, order.total);
    res.json({
      orderId: order.id,
      orderNo: order.orderNo,
      amount: order.total,
      promptpayId: settings.promptpayId,
      promptpayName: settings.promptpayName,
      ...qr,
    });
  });

  app.post('/api/orders/:id/confirm-payment', requireAuth, (req, res) => {
    const order = store.getOrderById(req.params.id);
    if (!order) {
      return res.status(404).json({ error: 'ไม่พบคำสั่งซื้อ' });
    }
    if (order.userId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ error: 'ไม่มีสิทธิ์แก้ไขคำสั่งซื้อนี้' });
    }
    const { transferRef, slipImage, confirmSimulatedPayment } = req.body || {};
    if (slipImage && typeof slipImage === 'string' && !slipImage.startsWith('data:image/')) {
      return res.status(400).json({ error: 'รูปแบบไฟล์สลิปไม่ถูกต้อง' });
    }
    const patch = {};
    if (transferRef !== undefined) patch.transferRef = transferRef;
    if (slipImage !== undefined) patch.slipImage = slipImage;
    if (confirmSimulatedPayment) {
      patch.paymentStatus = 'paid';
      if (order.orderStatus === 'pending') {
        patch.orderStatus = 'preparing';
      }
    }
    const updated = store.updateOrder(order.id, patch);
    res.json({ order: updated });
  });

  // --- Admin Endpoints ---
  app.get('/api/admin/overview', requireAdmin, (_req, res) => {
    const products = store.getProducts();
    const orders = store.getAllOrders();
    const settings = store.getSettings();
    const paidOrders = orders.filter((o) => o.paymentStatus === 'paid');
    const totalRevenue = paidOrders.reduce((sum, o) => sum + o.total, 0);
    const pendingOrders = orders.filter((o) => o.paymentStatus === 'pending_verification').length;
    const lowStockCount = products.filter((p) => p.stock <= 10).length;

    res.json({
      stats: {
        totalProducts: products.length,
        totalOrders: orders.length,
        pendingOrders,
        lowStockCount,
        totalRevenue,
      },
      products,
      orders,
      settings,
    });
  });

  app.post('/api/admin/products', requireAdmin, (req, res) => {
    const { name, price } = req.body || {};
    if (!name || String(name).trim().length < 2) {
      return res.status(400).json({ error: 'กรุณาระบุชื่อสินค้า' });
    }
    if (!price || Number(price) <= 0) {
      return res.status(400).json({ error: 'กรุณาระบุราคาที่มากกว่า 0' });
    }
    const product = store.createProduct(req.body);
    res.status(201).json({ product });
  });

  app.put('/api/admin/products/:id', requireAdmin, (req, res) => {
    if (req.body?.price !== undefined && Number(req.body.price) <= 0) {
      return res.status(400).json({ error: 'ราคาสินค้าต้องมากกว่า 0 บาท' });
    }
    const updated = store.updateProduct(req.params.id, req.body || {});
    if (!updated) {
      return res.status(404).json({ error: 'ไม่พบสินค้านี้' });
    }
    res.json({ product: updated });
  });

  app.delete('/api/admin/products/:id', requireAdmin, (req, res) => {
    const ok = store.deleteProduct(req.params.id);
    if (!ok) {
      return res.status(404).json({ error: 'ไม่พบสินค้านี้' });
    }
    res.json({ ok: true });
  });

  app.post('/api/admin/bulk-price', requireAdmin, (req, res) => {
    const { category = 'ALL', mode = 'percent', value = 0 } = req.body || {};
    const num = Number(value);
    if (Number.isNaN(num)) {
      return res.status(400).json({ error: 'กรุณาระบุตัวเลขปรับราคาที่ถูกต้อง' });
    }
    const updated = store.bulkAdjustPrices({ category, mode, value: num });
    res.json({ updatedCount: updated.length, products: store.getProducts() });
  });

  app.put('/api/admin/settings', requireAdmin, (req, res) => {
    const settings = store.updateSettings(req.body || {});
    res.json({ settings });
  });

  app.post('/api/admin/coupons', requireAdmin, (req, res) => {
    const coupon = store.upsertCoupon(req.body || {});
    if (!coupon) {
      return res.status(400).json({ error: 'กรุณาระบุรหัสคูปอง (อย่างน้อย 3 ตัวอักษรภาษาอังกฤษ/ตัวเลข)' });
    }
    res.status(201).json({ coupon, coupons: store.getCoupons({ includeInactive: true }) });
  });

  app.patch('/api/admin/coupons/:code', requireAdmin, (req, res) => {
    const coupon = store.updateCoupon(req.params.code, req.body || {});
    if (!coupon) {
      return res.status(404).json({ error: 'ไม่พบคูปองนี้' });
    }
    res.json({ coupon, coupons: store.getCoupons({ includeInactive: true }) });
  });

  app.delete('/api/admin/coupons/:code', requireAdmin, (req, res) => {
    const ok = store.deleteCoupon(req.params.code);
    if (!ok) {
      return res.status(404).json({ error: 'ไม่พบคูปองนี้' });
    }
    res.json({ ok: true, coupons: store.getCoupons({ includeInactive: true }) });
  });

  app.get('/api/admin/orders', requireAdmin, (_req, res) => {
    res.json({ orders: store.getAllOrders() });
  });

  app.patch('/api/admin/orders/:id', requireAdmin, (req, res) => {
    const { paymentStatus, orderStatus } = req.body || {};
    const updated = store.updateOrder(req.params.id, { paymentStatus, orderStatus });
    if (!updated) {
      return res.status(404).json({ error: 'ไม่พบคำสั่งซื้อนี้' });
    }
    res.json({ order: updated });
  });

  return app;
}

module.exports = { createApp };
