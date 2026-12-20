const assert = require('assert');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { Store } = require('../src/store');
const { createApp } = require('../src/app');

function extractCookie(res) {
  const raw = res.headers.get('set-cookie');
  if (!raw) return '';
  return raw.split(';')[0];
}

async function jsonReq(baseUrl, urlPath, { method = 'GET', body, cookie } = {}) {
  const res = await fetch(`${baseUrl}${urlPath}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(cookie ? { Cookie: cookie } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  return { status: res.status, data, cookie: extractCookie(res) };
}

async function runTests() {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'shopap-test-'));
  const storePath = path.join(tmpDir, 'store.json');
  const store = new Store(storePath);
  const app = createApp(store);

  const server = await new Promise((resolve) => {
    const s = app.listen(0, () => resolve(s));
  });
  const { port } = server.address();
  const baseUrl = `http://127.0.0.1:${port}`;

  try {
    // 1. Health & Initial catalog
    const health = await jsonReq(baseUrl, '/api/health');
    assert.strictEqual(health.status, 200);
    assert.strictEqual(health.data.ok, true);

    const catalog = await jsonReq(baseUrl, '/api/products');
    assert.strictEqual(catalog.status, 200);
    assert.strictEqual(catalog.data.products.length, 100);
    assert.strictEqual(new Set(catalog.data.products.map((p) => p.name)).size, 100);
    assert.strictEqual(new Set(catalog.data.products.map((p) => p.sku)).size, 100);
    assert.strictEqual(new Set(catalog.data.products.map((p) => p.price)).size, 100);
    assert.strictEqual(new Set(catalog.data.products.map((p) => p.image)).size, 100);
    assert.strictEqual(
      new Set(catalog.data.products.map((p) => String(p.image).split('?')[0])).size,
      100,
      'all 100 products should use 100 genuinely distinct base image URLs'
    );
    for (const p of catalog.data.products) {
      assert.strictEqual(p.colors.length, 1, `${p.id} should have a single fixed color matching its photo`);
      assert.ok(
        p.name.endsWith(`— ${p.colors[0]}`),
        `${p.id} name "${p.name}" should match primary color "${p.colors[0]}"`
      );
    }

    // 1b. Verify v1 -> v3 catalog migration preserves admin price while fixing mismatched photo/name/color
    const legacyPath = path.join(tmpDir, 'legacy-store.json');
    const legacySeed = JSON.parse(fs.readFileSync(storePath, 'utf8'));
    delete legacySeed.catalogVersion;
    legacySeed.products[0].name = 'Old Mismatched Shirt';
    legacySeed.products[0].colors = ['WrongColor', 'OtherColor'];
    legacySeed.products[0].price = 777;
    legacySeed.products[0].image = 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=600&q=80&shirt=001';
    fs.writeFileSync(legacyPath, JSON.stringify(legacySeed, null, 2));
    const migratedStore = new Store(legacyPath);
    const migratedFirst = migratedStore.getProductById('prd_001');
    assert.strictEqual(migratedStore.data.catalogVersion, 3);
    assert.strictEqual(migratedFirst.price, 777);
    assert.ok(migratedFirst.name.includes('Jet Black'));
    assert.deepStrictEqual(migratedFirst.colors, ['Jet Black']);
    assert.ok(!migratedFirst.image.includes('shirt=001'));

    // 2. Register customer + duplicate rejection
    const reg = await jsonReq(baseUrl, '/api/auth/register', {
      method: 'POST',
      body: {
        name: 'Test Buyer',
        email: 'buyer@example.com',
        password: 'password123',
        guestCart: [{ productId: 'prd_001', size: 'L', color: 'Jet Black', qty: 2 }],
      },
    });
    assert.strictEqual(reg.status, 201);
    assert.strictEqual(reg.data.user.role, 'customer');
    const customerCookie = reg.cookie;
    assert.ok(customerCookie.includes('shopap_session='));

    const dupReg = await jsonReq(baseUrl, '/api/auth/register', {
      method: 'POST',
      body: { name: 'Dup', email: 'buyer@example.com', password: 'password123' },
    });
    assert.strictEqual(dupReg.status, 409);

    // 3. RBAC: Customer cannot access admin overview
    const denied = await jsonReq(baseUrl, '/api/admin/overview', { cookie: customerCookie });
    assert.strictEqual(denied.status, 403);

    // 4. Admin login & price customization
    const adminLogin = await jsonReq(baseUrl, '/api/auth/login', {
      method: 'POST',
      body: { email: 'admin@shopap.com', password: 'Admin@1234' },
    });
    assert.strictEqual(adminLogin.status, 200);
    assert.strictEqual(adminLogin.data.user.role, 'admin');
    const adminCookie = adminLogin.cookie;

    // Admin updates prd_001 price to 500 and global discount to 10%
    const updateProd = await jsonReq(baseUrl, '/api/admin/products/prd_001', {
      method: 'PUT',
      cookie: adminCookie,
      body: { price: 500, originalPrice: 600 },
    });
    assert.strictEqual(updateProd.status, 200);
    assert.strictEqual(updateProd.data.product.price, 500);

    const updateSettings = await jsonReq(baseUrl, '/api/admin/settings', {
      method: 'PUT',
      cookie: adminCookie,
      body: { shippingFee: 60, freeShippingThreshold: 1000, globalDiscountPercent: 10 },
    });
    assert.strictEqual(updateSettings.status, 200);
    assert.strictEqual(updateSettings.data.settings.globalDiscountPercent, 10);

    // 5. Verify customer cart reflects Admin updated price (2 * 500 = 1000, 10% off = 900, < 1000 so +60 shipping = 960)
    const cart = await jsonReq(baseUrl, '/api/cart', { cookie: customerCookie });
    assert.strictEqual(cart.status, 200);
    assert.strictEqual(cart.data.subtotal, 1000);
    assert.strictEqual(cart.data.discountAmount, 100);
    assert.strictEqual(cart.data.shippingFee, 60);
    assert.strictEqual(cart.data.total, 960);

    // 6. Customer checkout with PromptPay QR
    const orderRes = await jsonReq(baseUrl, '/api/orders', {
      method: 'POST',
      cookie: customerCookie,
      body: {
        customerName: 'Test Buyer',
        phone: '0891234567',
        address: '123 Sukhumvit Road, Bangkok 10110',
        paymentMethod: 'promptpay',
        confirmSimulatedPayment: true,
      },
    });
    assert.strictEqual(orderRes.status, 201);
    assert.strictEqual(orderRes.data.order.total, 960);
    assert.strictEqual(orderRes.data.order.paymentStatus, 'paid');
    assert.ok(orderRes.data.qr.qrDataUrl.startsWith('data:image/png;base64,'));
    assert.ok(orderRes.data.qr.payload.includes('A000000677010111'));

    // Verify cart is cleared and stock deducted (15 - 2 = 13)
    const emptyCart = await jsonReq(baseUrl, '/api/cart', { cookie: customerCookie });
    assert.strictEqual(emptyCart.data.items.length, 0);
    const prodAfter = await jsonReq(baseUrl, '/api/products/prd_001');
    assert.strictEqual(prodAfter.data.product.stock, 13);

    // 7. Admin bulk price adjustment & order status update
    const bulkRes = await jsonReq(baseUrl, '/api/admin/bulk-price', {
      method: 'POST',
      cookie: adminCookie,
      body: { category: 'T-Shirt', mode: 'fixed', value: 50 },
    });
    assert.strictEqual(bulkRes.status, 200);
    const prdAfterBulk = bulkRes.data.products.find((p) => p.id === 'prd_001');
    assert.strictEqual(prdAfterBulk.price, 550);

    const patchOrder = await jsonReq(baseUrl, `/api/admin/orders/${orderRes.data.order.id}`, {
      method: 'PATCH',
      cookie: adminCookie,
      body: { orderStatus: 'shipped' },
    });
    assert.strictEqual(patchOrder.status, 200);
    assert.strictEqual(patchOrder.data.order.orderStatus, 'shipped');

    // 8. Bank transfer checkout with slip preview & admin verification
    await jsonReq(baseUrl, '/api/cart', {
      method: 'POST',
      cookie: customerCookie,
      body: { productId: 'prd_021', size: 'M', color: 'Sage Green', qty: 1 },
    });
    const bankOrderRes = await jsonReq(baseUrl, '/api/orders', {
      method: 'POST',
      cookie: customerCookie,
      body: {
        customerName: 'Test Buyer',
        phone: '0891234567',
        address: '123 Sukhumvit Road, Bangkok 10110',
        paymentMethod: 'bank_transfer',
        bankAccountId: 'bank_kbank',
        transferRef: 'KBANK-225500',
        slipImage: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==',
        confirmSimulatedPayment: false,
      },
    });
    assert.strictEqual(bankOrderRes.status, 201);
    assert.strictEqual(bankOrderRes.data.order.paymentMethod, 'bank_transfer');
    assert.strictEqual(bankOrderRes.data.order.paymentStatus, 'pending_verification');
    assert.strictEqual(bankOrderRes.data.order.bankAccount.id, 'bank_kbank');

    const verifyPay = await jsonReq(baseUrl, `/api/admin/orders/${bankOrderRes.data.order.id}`, {
      method: 'PATCH',
      cookie: adminCookie,
      body: { paymentStatus: 'paid', orderStatus: 'preparing' },
    });
    assert.strictEqual(verifyPay.status, 200);
    assert.strictEqual(verifyPay.data.order.paymentStatus, 'paid');

    // 9. Promotions & Coupons flow
    const promoRes = await jsonReq(baseUrl, '/api/promotions');
    assert.strictEqual(promoRes.status, 200);
    assert.ok(promoRes.data.coupons.length >= 5);
    assert.ok(promoRes.data.promotions.length >= 3);
    assert.ok(promoRes.data.flashSaleProducts.length > 0);
    assert.ok(promoRes.data.flashSaleEndsAt);

    // Admin creates a custom coupon, toggles, and uses it in checkout
    const createCoupon = await jsonReq(baseUrl, '/api/admin/coupons', {
      method: 'POST',
      cookie: adminCookie,
      body: {
        code: 'FLASH200',
        title: 'ลดพิเศษ ฿200',
        type: 'fixed',
        value: 200,
        minSpend: 500,
        description: 'คูปองทดสอบจากแอดมิน',
      },
    });
    assert.strictEqual(createCoupon.status, 201);
    assert.strictEqual(createCoupon.data.coupon.code, 'FLASH200');

    // Add 2 items (2 * 650 = 1300; global discount 10% = 130 -> 1170 >= 500)
    await jsonReq(baseUrl, '/api/cart', {
      method: 'POST',
      cookie: customerCookie,
      body: { productId: 'prd_025', size: 'L', color: 'Charcoal', qty: 2 },
    });
    const badCoupon = await jsonReq(baseUrl, '/api/cart/coupon', {
      method: 'POST',
      cookie: customerCookie,
      body: { couponCode: 'VIP250' }, // minSpend 1800 -> should fail
    });
    assert.strictEqual(badCoupon.status, 400);

    const applyCouponRes = await jsonReq(baseUrl, '/api/cart/coupon', {
      method: 'POST',
      cookie: customerCookie,
      body: { couponCode: 'FLASH200' },
    });
    assert.strictEqual(applyCouponRes.status, 200);
    assert.strictEqual(applyCouponRes.data.couponCode, 'FLASH200');
    assert.strictEqual(applyCouponRes.data.couponDiscountAmount, 200);

    const couponOrderRes = await jsonReq(baseUrl, '/api/orders', {
      method: 'POST',
      cookie: customerCookie,
      body: {
        customerName: 'Coupon Tester',
        phone: '0891234567',
        address: '123 Sukhumvit Road, Bangkok 10110',
        paymentMethod: 'promptpay',
        couponCode: 'FLASH200',
        confirmSimulatedPayment: true,
      },
    });
    assert.strictEqual(couponOrderRes.status, 201);
    assert.strictEqual(couponOrderRes.data.order.couponCode, 'FLASH200');
    assert.strictEqual(couponOrderRes.data.order.couponDiscountAmount, 200);

    const delCoupon = await jsonReq(baseUrl, '/api/admin/coupons/FLASH200', {
      method: 'DELETE',
      cookie: adminCookie,
    });
    assert.strictEqual(delCoupon.status, 200);

    // Verify HTML, PWA manifest, icon, CSS & JS assets serve with HTTP 200 and UX patterns are wired
    for (const page of ['/index.html', '/promotions.html', '/js/promotions.js', '/js/shop.js', '/js/common.js', '/js/auth-page.js', '/js/admin.js', '/js/checkout.js', '/css/styles.css', '/manifest.webmanifest', '/assets/icon.svg', '/login.html', '/checkout.html', '/orders.html', '/admin.html']) {
      const pageRes = await fetch(`${baseUrl}${page}`);
      assert.strictEqual(pageRes.status, 200, `${page} should return 200`);
      const body = await pageRes.text();
      if (page === '/js/shop.js' || page === '/js/common.js') {
        assert.ok(!body.includes('pick-color') && !body.includes('qv-color'), `${page} should not render color-picker buttons`);
      }
      if (page === '/js/common.js') {
        assert.ok(body.includes('mobile-bottom-nav') && body.includes('mobile-nav-menu'), 'common.js should include mobile navigation');
        assert.ok(body.includes('withButtonLoading') && body.includes('copyWithFeedback') && body.includes('enablePullToRefresh') && body.includes('attachInlineValidation') && body.includes('cart-item-swipe-wrap'), 'common.js should expose all UX helpers');
      }
      if (page === '/js/auth-page.js') {
        assert.ok(body.includes('updatePasswordStrength') && body.includes('attachInlineValidation'), 'auth-page.js should wire password strength meter and inline validation');
      }
      if (page === '/css/styles.css') {
        assert.ok(body.includes(':focus-visible') && body.includes('.switch-track') && body.includes('.btn-spinner'), 'styles.css should include focus-visible ring, toggle switch, and loading spinner');
      }
      if (page === '/index.html') {
        assert.ok(body.includes('manifest.webmanifest') && body.includes('viewport-fit=cover') && body.includes('in-stock-toggle'), 'index.html should include mobile PWA meta, manifest, and instant stock toggle');
      }
      if (page === '/login.html') {
        assert.ok(body.includes('pw-strength-wrap'), 'login.html should include password strength meter');
      }
    }

    console.log('ALL SHOPAP API & PAGE TESTS PASSED!');
  } finally {
    server.close();
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

runTests().catch((err) => {
  console.error(err);
  process.exit(1);
});
