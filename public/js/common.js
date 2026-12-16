(function () {
  const GUEST_CART_KEY = 'shopap_guest_cart';
  const ACTIVE_COUPON_KEY = 'shopap_active_coupon';
  const WISHLIST_KEY = 'shopap_wishlist';

  const COLOR_HEX_MAP = {
    'Jet Black': '#18181b',
    'Warm Cream': '#efe8d8',
    'Deep Navy': '#1e3a5f',
    'Sage Green': '#7d9784',
    Charcoal: '#374151',
    'Optic White': '#ffffff',
    'Sky Blue': '#93c5fd',
    Mocha: '#7c5e4e',
    Terracotta: '#c2593f',
    'Olive Drab': '#556b2f',
    Burgundy: '#6d2832',
    Sandstone: '#d6c7b2',
    'Slate Blue': '#475569',
    'Mustard Gold': '#d97706',
    'Dusty Rose': '#c98a95',
    'Forest Pine': '#1f4d3a',
    'Ash Heather': '#9ca3af',
    Cobalt: '#2563eb',
    Espresso: '#3e2723',
    'Lavender Mist': '#8b7ec8',
    'Crimson Red': '#dc2626',
    'Burnt Orange': '#ea580c',
    'Deep Purple': '#6d28d9',
    Black: '#18181b',
    White: '#ffffff',
  };

  function getColorHex(name) {
    return COLOR_HEX_MAP[name] || '#64748b';
  }

  function formatTHB(value) {
    return `฿${Number(value || 0).toLocaleString('th-TH')}`;
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function showToast(message, isError = false) {
    let el = document.getElementById('global-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'global-toast';
      el.className = 'toast';
      document.body.appendChild(el);
    }
    el.textContent = message;
    el.className = `toast show${isError ? ' error' : ''}`;
    clearTimeout(el._timer);
    el._timer = setTimeout(() => {
      el.classList.remove('show');
    }, 3200);
  }

  async function apiFetch(url, options = {}) {
    const res = await fetch(url, {
      credentials: 'same-origin',
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {}),
      },
      ...options,
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      const err = new Error(data.error || 'เกิดข้อผิดพลาดในการเชื่อมต่อ');
      err.status = res.status;
      throw err;
    }
    return data;
  }

  function getGuestCart() {
    try {
      const parsed = JSON.parse(localStorage.getItem(GUEST_CART_KEY) || '[]');
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function setGuestCart(items) {
    localStorage.setItem(GUEST_CART_KEY, JSON.stringify(items));
  }

  function clearGuestCart() {
    localStorage.removeItem(GUEST_CART_KEY);
  }

  function getActiveCoupon() {
    return (localStorage.getItem(ACTIVE_COUPON_KEY) || '').trim().toUpperCase();
  }

  function setActiveCoupon(code) {
    const norm = String(code || '').trim().toUpperCase();
    if (!norm) {
      localStorage.removeItem(ACTIVE_COUPON_KEY);
    } else {
      localStorage.setItem(ACTIVE_COUPON_KEY, norm);
    }
  }

  function clearActiveCoupon() {
    localStorage.removeItem(ACTIVE_COUPON_KEY);
  }

  function getWishlist() {
    try {
      const parsed = JSON.parse(localStorage.getItem(WISHLIST_KEY) || '[]');
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function isWishlisted(productId) {
    return getWishlist().includes(productId);
  }

  function toggleWishlist(productId) {
    const list = getWishlist();
    const idx = list.indexOf(productId);
    let added = false;
    if (idx === -1) {
      list.push(productId);
      added = true;
    } else {
      list.splice(idx, 1);
    }
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(list));
    return { added, wishlist: list };
  }

  async function getCurrentUser() {
    const data = await apiFetch('/api/auth/me', { method: 'GET' });
    return data.user;
  }

  async function getCartSummary(user, explicitCoupon = undefined) {
    const couponCode = explicitCoupon !== undefined ? explicitCoupon : getActiveCoupon();
    if (user) {
      const qs = couponCode ? `?coupon=${encodeURIComponent(couponCode)}` : '';
      return apiFetch(`/api/cart${qs}`, { method: 'GET' });
    }
    const items = getGuestCart();
    return apiFetch('/api/cart/preview', {
      method: 'POST',
      body: JSON.stringify({ items, couponCode: couponCode || null }),
    });
  }

  async function applyCartCoupon(user, code) {
    const norm = String(code || '').trim().toUpperCase();
    if (!norm) {
      clearActiveCoupon();
      if (user) {
        return apiFetch('/api/cart/coupon', {
          method: 'POST',
          body: JSON.stringify({ couponCode: '' }),
        });
      }
      return getCartSummary(null, '');
    }

    const previewSummary = await getCartSummary(user, norm);
    if (previewSummary.couponError) {
      throw new Error(previewSummary.couponError);
    }
    setActiveCoupon(norm);
    if (user) {
      return apiFetch('/api/cart/coupon', {
        method: 'POST',
        body: JSON.stringify({ couponCode: norm }),
      });
    }
    return previewSummary;
  }

  async function addToCart(user, { productId, size, color, qty = 1 }) {
    const couponCode = getActiveCoupon();
    for (const id of ['open-cart-btn', 'mobile-open-cart-btn']) {
      const cartBtn = document.getElementById(id);
      if (cartBtn) {
        cartBtn.classList.remove('cart-bump');
        void cartBtn.offsetWidth;
        cartBtn.classList.add('cart-bump');
      }
    }
    if (user) {
      return apiFetch('/api/cart', {
        method: 'POST',
        body: JSON.stringify({ productId, size, color, qty, couponCode: couponCode || undefined }),
      });
    }
    const items = getGuestCart();
    const itemKey = `${productId}__${size}__${color}`;
    const existing = items.find((i) => i.itemKey === itemKey);
    if (existing) {
      existing.qty += qty;
    } else {
      items.push({ itemKey, productId, size, color, qty });
    }
    setGuestCart(items);
    return getCartSummary(null);
  }

  async function updateCartQty(user, itemKey, qty) {
    const couponCode = getActiveCoupon();
    if (user) {
      return apiFetch(`/api/cart/${encodeURIComponent(itemKey)}`, {
        method: 'PUT',
        body: JSON.stringify({ qty, couponCode: couponCode || undefined }),
      });
    }
    let items = getGuestCart();
    if (qty <= 0) {
      items = items.filter((i) => i.itemKey !== itemKey);
    } else {
      const target = items.find((i) => i.itemKey === itemKey);
      if (target) target.qty = qty;
    }
    setGuestCart(items);
    return getCartSummary(null);
  }

  async function removeFromCart(user, itemKey) {
    const couponCode = getActiveCoupon();
    if (user) {
      const qs = couponCode ? `?coupon=${encodeURIComponent(couponCode)}` : '';
      return apiFetch(`/api/cart/${encodeURIComponent(itemKey)}${qs}`, {
        method: 'DELETE',
      });
    }
    const items = getGuestCart().filter((i) => i.itemKey !== itemKey);
    setGuestCart(items);
    return getCartSummary(null);
  }

  function ensureBackToTop() {
    if (document.getElementById('back-to-top-btn')) return;
    const btn = document.createElement('button');
    btn.id = 'back-to-top-btn';
    btn.type = 'button';
    btn.className = 'back-to-top';
    btn.title = 'กลับขึ้นด้านบน';
    btn.textContent = '↑';
    btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    document.body.appendChild(btn);
    window.addEventListener('scroll', () => {
      btn.classList.toggle('visible', window.scrollY > 360);
    }, { passive: true });
  }

  function renderNavbar(user, activePath = '') {
    ensureBackToTop();
    const host = document.getElementById('navbar-host');
    if (!host) return;
    const isAdmin = user && user.role === 'admin';
    host.innerHTML = `
      <header class="navbar">
        <div class="container navbar-inner">
          <a href="/index.html" class="brand">
            <span class="brand-badge">AP</span>
            <span>ShopAP</span>
          </a>
          <nav class="nav-links">
            <a href="/index.html" class="nav-link ${activePath === 'shop' ? 'active' : ''}">สินค้า</a>
            <a href="/promotions.html" class="nav-link ${activePath === 'promotions' ? 'active' : ''}">
              โปรโมชัน <span class="nav-hot-pill">HOT</span>
            </a>
            ${user ? `<a href="/orders.html" class="nav-link ${activePath === 'orders' ? 'active' : ''}">คำสั่งซื้อของฉัน</a>` : ''}
            ${isAdmin ? `<a href="/admin.html" class="nav-link ${activePath === 'admin' ? 'active' : ''}">หลังบ้าน Admin</a>` : ''}
            <button type="button" id="open-cart-btn" class="btn btn-outline btn-sm cart-btn">
              ตะกร้าสินค้า <span id="nav-cart-count" class="cart-count">0</span>
            </button>
            ${
              user
                ? `<span class="nav-link" style="font-weight:700;">${escapeHtml(user.name)}${isAdmin ? ' (Admin)' : ''}</span>
                   <button type="button" id="logout-btn" class="btn btn-outline btn-sm">ออกจากระบบ</button>`
                : `<a href="/login.html" class="btn btn-primary btn-sm">เข้าสู่ระบบ / สมัครสมาชิก</a>`
            }
          </nav>
          <div class="mobile-nav-actions">
            <button type="button" id="mobile-open-cart-btn" class="btn btn-outline btn-sm cart-btn" aria-label="ตะกร้าสินค้า">
              🛒 <span id="mobile-cart-count" class="cart-count">0</span>
            </button>
            <button type="button" id="mobile-menu-toggle" class="btn btn-outline btn-sm mobile-menu-btn" aria-label="เปิดเมนู" aria-expanded="false">
              ☰
            </button>
          </div>
        </div>
        <div id="mobile-nav-menu" class="mobile-nav-menu">
          <div class="container mobile-nav-menu-inner">
            <a href="/index.html" class="mobile-drawer-link ${activePath === 'shop' ? 'active' : ''}">🏠 หน้าร้านเสื้อ 100 แบบ</a>
            <a href="/promotions.html" class="mobile-drawer-link ${activePath === 'promotions' ? 'active' : ''}">
              <span>🔥 โปรโมชัน &amp; โค้ดส่วนลด</span>
              <span class="nav-hot-pill">HOT</span>
            </a>
            <a href="${user ? '/orders.html' : '/login.html?next=/orders.html'}" class="mobile-drawer-link ${activePath === 'orders' ? 'active' : ''}">📦 คำสั่งซื้อของฉัน</a>
            ${isAdmin ? `<a href="/admin.html" class="mobile-drawer-link ${activePath === 'admin' ? 'active' : ''}">⚙️ หลังบ้าน Admin</a>` : ''}
            <div class="mobile-drawer-divider"></div>
            ${
              user
                ? `<div class="mobile-drawer-user">
                     <span>เข้าสู่ระบบในชื่อ <strong>${escapeHtml(user.name)}</strong>${isAdmin ? ' (Admin)' : ''}</span>
                     <button type="button" id="mobile-logout-btn" class="btn btn-outline btn-sm">ออกจากระบบ</button>
                   </div>`
                : `<a href="/login.html" class="btn btn-primary" style="width:100%;">เข้าสู่ระบบ / สมัครสมาชิก</a>`
            }
          </div>
        </div>
      </header>
    `;

    let bottomNav = document.getElementById('mobile-bottom-nav');
    if (!bottomNav) {
      bottomNav = document.createElement('nav');
      bottomNav.id = 'mobile-bottom-nav';
      bottomNav.className = 'mobile-bottom-nav';
      bottomNav.setAttribute('aria-label', 'เมนูหลักบนมือถือ');
      document.body.appendChild(bottomNav);
    }
    bottomNav.innerHTML = `
      <a href="/index.html" class="bottom-nav-item ${activePath === 'shop' ? 'active' : ''}">
        <span class="bottom-nav-icon">🏠</span>
        <span>หน้าร้าน</span>
      </a>
      <a href="/promotions.html" class="bottom-nav-item ${activePath === 'promotions' ? 'active' : ''}">
        <span class="bottom-nav-icon">🔥</span>
        <span>โปรโมชัน</span>
      </a>
      <button type="button" id="bottom-open-cart-btn" class="bottom-nav-item">
        <span class="bottom-nav-icon">🛒<span id="bottom-cart-count" class="bottom-cart-badge">0</span></span>
        <span>ตะกร้า</span>
      </button>
      <a href="${user ? '/orders.html' : '/login.html?next=/orders.html'}" class="bottom-nav-item ${activePath === 'orders' ? 'active' : ''}">
        <span class="bottom-nav-icon">📦</span>
        <span>ออเดอร์</span>
      </a>
      ${
        isAdmin
          ? `<a href="/admin.html" class="bottom-nav-item ${activePath === 'admin' ? 'active' : ''}">
               <span class="bottom-nav-icon">⚙️</span>
               <span>Admin</span>
             </a>`
          : `<a href="${user ? '/orders.html' : '/login.html'}" class="bottom-nav-item ${activePath === 'login' ? 'active' : ''}">
               <span class="bottom-nav-icon">👤</span>
               <span>${user ? 'บัญชี' : 'เข้าสู่ระบบ'}</span>
             </a>`
      }
    `;

    const menuToggle = document.getElementById('mobile-menu-toggle');
    const mobileMenu = document.getElementById('mobile-nav-menu');
    if (menuToggle && mobileMenu) {
      menuToggle.addEventListener('click', () => {
        const isOpen = mobileMenu.classList.toggle('open');
        menuToggle.setAttribute('aria-expanded', String(isOpen));
        menuToggle.textContent = isOpen ? '✕' : '☰';
      });
    }

    async function doLogout() {
      await apiFetch('/api/auth/logout', { method: 'POST' });
      window.location.href = '/index.html';
    }
    document.getElementById('logout-btn')?.addEventListener('click', doLogout);
    document.getElementById('mobile-logout-btn')?.addEventListener('click', doLogout);
  }

  function mountCartDrawer(getUserFn, onMutatedFn) {
    let backdrop = document.getElementById('cart-drawer-backdrop');
    if (!backdrop) {
      backdrop = document.createElement('div');
      backdrop.id = 'cart-drawer-backdrop';
      backdrop.className = 'drawer-backdrop';
      backdrop.innerHTML = `
        <aside class="drawer">
          <div class="drawer-header" style="display:flex;justify-content:space-between;align-items:center;">
            <h3 style="margin:0;">ตะกร้าสินค้า (<span id="drawer-count">0</span>)</h3>
            <button type="button" id="close-cart-btn" class="btn btn-outline btn-sm">ปิด</button>
          </div>
          <div class="shipping-progress-wrap">
            <div id="cart-shipping-progress-text">เพิ่มสินค้าเพื่อรับสิทธิ์ส่งฟรี</div>
            <div class="shipping-progress-track">
              <div id="cart-shipping-progress-bar" class="shipping-progress-fill" style="width:0%;"></div>
            </div>
          </div>
          <div id="cart-items-host" class="drawer-body"></div>
          <div class="drawer-footer">
            <div class="coupon-box">
              <div class="coupon-input-row">
                <input id="cart-coupon-input" type="text" class="input" placeholder="กรอกโค้ดส่วนลด เช่น SHOPAP100" />
                <button type="button" id="cart-coupon-apply-btn" class="btn btn-primary btn-sm">ใช้โค้ด</button>
                <button type="button" id="cart-coupon-remove-btn" class="btn btn-outline btn-sm" style="display:none;">ยกเลิก</button>
              </div>
              <div id="cart-coupon-hint" style="font-size:0.78rem;margin-top:6px;color:var(--muted);">
                ดูโค้ดลดเพิ่มได้ที่หน้า <a href="/promotions.html" style="color:var(--accent-strong);font-weight:700;text-decoration:underline;">โปรโมชัน</a>
              </div>
            </div>
            <div class="summary-row"><span>ราคาสินค้า</span><strong id="cart-subtotal">฿0</strong></div>
            <div class="summary-row" id="cart-discount-row" style="display:none;color:var(--success);">
              <span id="cart-discount-label">ส่วนลดร้าน</span><strong id="cart-discount-val">-฿0</strong>
            </div>
            <div class="summary-row" id="cart-coupon-row" style="display:none;color:var(--violet);">
              <span id="cart-coupon-label">โค้ดส่วนลด</span><strong id="cart-coupon-val">-฿0</strong>
            </div>
            <div class="summary-row"><span>ค่าจัดส่ง</span><strong id="cart-shipping">฿0</strong></div>
            <div class="summary-row summary-total"><span>ยอดสุทธิ</span><span id="cart-total">฿0</span></div>
            <button type="button" id="go-checkout-btn" class="btn btn-primary" style="width:100%;margin-top:12px;">
              ดำเนินการชำระเงิน
            </button>
          </div>
        </aside>
      `;
      document.body.appendChild(backdrop);
    }

    const openDrawer = () => {
      const mobileMenu = document.getElementById('mobile-nav-menu');
      const menuToggle = document.getElementById('mobile-menu-toggle');
      if (mobileMenu?.classList.contains('open')) {
        mobileMenu.classList.remove('open');
        if (menuToggle) {
          menuToggle.setAttribute('aria-expanded', 'false');
          menuToggle.textContent = '☰';
        }
      }
      backdrop.classList.add('open');
    };
    const closeDrawer = () => backdrop.classList.remove('open');

    document.getElementById('open-cart-btn')?.addEventListener('click', openDrawer);
    document.getElementById('mobile-open-cart-btn')?.addEventListener('click', openDrawer);
    document.getElementById('bottom-open-cart-btn')?.addEventListener('click', openDrawer);
    document.getElementById('close-cart-btn')?.addEventListener('click', closeDrawer);
    backdrop.addEventListener('click', (e) => {
      if (e.target.id === 'cart-drawer-backdrop') closeDrawer();
    });

    document.getElementById('go-checkout-btn')?.addEventListener('click', () => {
      const user = getUserFn();
      if (!user) {
        showToast('กรุณาเข้าสู่ระบบก่อนชำระเงิน');
        window.location.href = '/login.html?next=/checkout.html';
        return;
      }
      window.location.href = '/checkout.html';
    });

    document.getElementById('cart-coupon-apply-btn')?.addEventListener('click', async () => {
      const code = document.getElementById('cart-coupon-input').value.trim().toUpperCase();
      if (!code) {
        showToast('กรุณากรอกโค้ดส่วนลด', true);
        return;
      }
      try {
        const next = await applyCartCoupon(getUserFn(), code);
        renderDrawerSummary(next);
        onMutatedFn?.(next);
        showToast(`ใช้โค้ด ${code} สำเร็จ`);
      } catch (err) {
        showToast(err.message, true);
      }
    });

    document.getElementById('cart-coupon-remove-btn')?.addEventListener('click', async () => {
      const next = await applyCartCoupon(getUserFn(), '');
      document.getElementById('cart-coupon-input').value = '';
      renderDrawerSummary(next);
      onMutatedFn?.(next);
      showToast('ยกเลิกโค้ดส่วนลดแล้ว');
    });

    function renderDrawerSummary(summary) {
      const count = summary.itemCount || 0;
      const navCount = document.getElementById('nav-cart-count');
      if (navCount) navCount.textContent = count;
      const mobCount = document.getElementById('mobile-cart-count');
      if (mobCount) mobCount.textContent = count;
      const botCount = document.getElementById('bottom-cart-count');
      if (botCount) {
        botCount.textContent = count;
        botCount.style.display = count > 0 ? 'inline-flex' : 'none';
      }
      document.getElementById('drawer-count').textContent = count;
      document.getElementById('cart-subtotal').textContent = formatTHB(summary.subtotal);
      document.getElementById('cart-shipping').textContent =
        summary.items.length === 0
          ? formatTHB(0)
          : summary.shippingFee === 0
            ? 'ฟรี'
            : formatTHB(summary.shippingFee);
      document.getElementById('cart-total').textContent = formatTHB(summary.total);

      const threshold = Number(summary.freeShippingThreshold || 1000);
      const afterDisc = Math.max(0, (summary.subtotal || 0) - (summary.discountAmount || 0) - (summary.couponDiscountAmount || 0));
      const pct = threshold > 0 ? Math.min(100, Math.round((afterDisc / threshold) * 100)) : 100;
      const bar = document.getElementById('cart-shipping-progress-bar');
      const progTxt = document.getElementById('cart-shipping-progress-text');
      if (bar && progTxt) {
        if (summary.items.length === 0) {
          bar.style.width = '0%';
          progTxt.textContent = `ช้อปครบ ${formatTHB(threshold)} รับสิทธิ์ส่งฟรีทั่วไทย`;
        } else if (summary.shippingFee === 0) {
          bar.style.width = '100%';
          progTxt.textContent = summary.couponFreeShipping
            ? 'ใช้สิทธิ์ส่งฟรีจากโค้ดส่วนลดเรียบร้อยแล้ว!'
            : 'ยินดีด้วย! ออเดอร์นี้ได้รับสิทธิ์ส่งฟรีแล้ว 🎉';
        } else {
          bar.style.width = `${pct}%`;
          const remaining = Math.max(0, threshold - afterDisc);
          progTxt.textContent = `อีกเพียง ${formatTHB(remaining)} รับสิทธิ์ส่งฟรีทันที!`;
        }
      }

      const discRow = document.getElementById('cart-discount-row');
      if (summary.discountAmount > 0) {
        discRow.style.display = 'flex';
        document.getElementById('cart-discount-label').textContent = `ส่วนลดทั้งร้าน (${summary.discountPercent}%)`;
        document.getElementById('cart-discount-val').textContent = `-${formatTHB(summary.discountAmount)}`;
      } else {
        discRow.style.display = 'none';
      }

      const couponInput = document.getElementById('cart-coupon-input');
      const removeCouponBtn = document.getElementById('cart-coupon-remove-btn');
      const couponRow = document.getElementById('cart-coupon-row');
      const couponHint = document.getElementById('cart-coupon-hint');
      const storedCode = getActiveCoupon();

      if (summary.couponCode) {
        couponInput.value = summary.couponCode;
        removeCouponBtn.style.display = 'inline-flex';
        couponRow.style.display = 'flex';
        document.getElementById('cart-coupon-label').textContent = `คูปอง ${summary.couponCode}`;
        document.getElementById('cart-coupon-val').textContent = summary.couponFreeShipping
          ? 'ส่งฟรี'
          : `-${formatTHB(summary.couponDiscountAmount)}`;
        couponHint.innerHTML = `<span style="color:var(--success);font-weight:700;">✓ ใช้โค้ด ${escapeHtml(summary.couponCode)} (${escapeHtml(summary.couponTitle || '')})</span>`;
      } else {
        couponRow.style.display = 'none';
        if (storedCode) {
          couponInput.value = storedCode;
          removeCouponBtn.style.display = 'inline-flex';
          couponHint.innerHTML = `<span style="color:var(--accent-strong);font-weight:600;">${escapeHtml(summary.couponError || `เก็บโค้ด ${storedCode} ไว้แล้ว`)}</span>`;
        } else {
          removeCouponBtn.style.display = 'none';
          couponHint.innerHTML = `ดูโค้ดลดเพิ่มได้ที่หน้า <a href="/promotions.html" style="color:var(--accent-strong);font-weight:700;text-decoration:underline;">โปรโมชัน</a>`;
        }
      }

      document.getElementById('go-checkout-btn').disabled = summary.items.length === 0;

      const host = document.getElementById('cart-items-host');
      if (summary.items.length === 0) {
        host.innerHTML = `<div style="text-align:center;color:var(--muted);padding:32px 0;">ยังไม่มีสินค้าในตะกร้า</div>`;
        return;
      }

      host.innerHTML = summary.items
        .map(
          (item) => `
          <div class="cart-item">
            <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" onerror="this.onerror=null;this.src='/assets/shirts/ap-${escapeHtml((item.sku || '').slice(-3))}.svg';" />
            <div style="display:flex;flex-direction:column;gap:6px;">
              <div style="display:flex;justify-content:space-between;gap:8px;">
                <strong style="font-size:0.9rem;">${escapeHtml(item.name)}</strong>
                <button type="button" class="btn btn-outline btn-sm" data-remove="${escapeHtml(item.itemKey)}">ลบ</button>
              </div>
              <div style="font-size:0.8rem;color:var(--muted);">ไซส์ ${escapeHtml(item.size)} • สี ${escapeHtml(item.color)}</div>
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <div class="qty-box">
                  <button type="button" data-dec="${escapeHtml(item.itemKey)}" data-qty="${item.qty}">-</button>
                  <span>${item.qty}</span>
                  <button type="button" data-inc="${escapeHtml(item.itemKey)}" data-qty="${item.qty}">+</button>
                </div>
                <strong>${formatTHB(item.lineTotal)}</strong>
              </div>
            </div>
          </div>
        `
        )
        .join('');

      host.querySelectorAll('[data-dec]').forEach((b) => {
        b.addEventListener('click', async () => {
          const next = await updateCartQty(getUserFn(), b.dataset.dec, Number(b.dataset.qty) - 1);
          renderDrawerSummary(next);
          onMutatedFn?.(next);
        });
      });

      host.querySelectorAll('[data-inc]').forEach((b) => {
        b.addEventListener('click', async () => {
          const next = await updateCartQty(getUserFn(), b.dataset.inc, Number(b.dataset.qty) + 1);
          renderDrawerSummary(next);
          onMutatedFn?.(next);
        });
      });

      host.querySelectorAll('[data-remove]').forEach((b) => {
        b.addEventListener('click', async () => {
          const next = await removeFromCart(getUserFn(), b.dataset.remove);
          renderDrawerSummary(next);
          onMutatedFn?.(next);
        });
      });
    }

    return { openDrawer, closeDrawer, renderDrawerSummary };
  }

  function openQuickView(product, { onAddCart, onWishlistChange } = {}) {
    let modal = document.getElementById('quickview-modal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'quickview-modal';
      modal.className = 'modal-backdrop';
      modal.innerHTML = `<div class="card modal-card quickview-card" id="quickview-card-host"></div>`;
      modal.addEventListener('click', (e) => {
        if (e.target.id === 'quickview-modal') modal.classList.remove('open');
      });
      document.body.appendChild(modal);
    }

    const sizes = Array.isArray(product.sizes) && product.sizes.length ? product.sizes : ['M', 'L'];
    const colors = Array.isArray(product.colors) && product.colors.length ? product.colors : ['Default'];
    let pickedSize = sizes[0];
    let pickedColor = colors[0];
    let qty = 1;

    const hasSale = product.originalPrice && product.originalPrice > product.price;
    const salePct = hasSale ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0;
    const saved = hasSale ? product.originalPrice - product.price : 0;

    function renderBody() {
      const wished = isWishlisted(product.id);
      document.getElementById('quickview-card-host').innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
          <span style="font-size:0.82rem;color:var(--muted);font-weight:700;">${escapeHtml(product.sku)} • ${escapeHtml(product.category)}</span>
          <button type="button" id="qv-close" class="btn btn-outline btn-sm">ปิด</button>
        </div>
        <div class="quickview-grid">
          <div class="quickview-img-wrap">
            <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" onerror="this.onerror=null;this.src='/assets/shirts/ap-${escapeHtml((product.sku || '').slice(-3))}.svg';" />
            ${hasSale ? `<span class="badge badge-sale">-${salePct}%</span>` : ''}
          </div>
          <div style="display:flex;flex-direction:column;gap:12px;">
            <h2 style="margin:0;font-size:1.3rem;">${escapeHtml(product.name)}</h2>
            <p style="margin:0;color:var(--muted);font-size:0.9rem;">${escapeHtml(product.description)}</p>
            <div class="price-row">
              <span class="price-now" style="font-size:1.45rem;">${formatTHB(product.price)}</span>
              ${hasSale ? `<span class="price-old">${formatTHB(product.originalPrice)}</span>` : ''}
              ${hasSale ? `<span class="badge badge-success">ประหยัด ${formatTHB(saved)}</span>` : ''}
            </div>
            <div style="font-size:0.84rem;color:var(--muted);">
              <strong style="color:var(--text);">สี:</strong> ${escapeHtml(pickedColor)}
            </div>
            <div>
              <div style="font-size:0.82rem;font-weight:700;margin-bottom:6px;">เลือกไซส์:</div>
              <div class="option-row">
                ${sizes
                  .map(
                    (s) => `<button type="button" class="size-chip ${pickedSize === s ? 'active' : ''}" data-qv-size="${escapeHtml(s)}">${escapeHtml(s)}</button>`
                  )
                  .join('')}
              </div>
            </div>
            <div style="display:flex;align-items:center;gap:12px;">
              <div class="qty-box">
                <button type="button" id="qv-dec">-</button>
                <span id="qv-qty">${qty}</span>
                <button type="button" id="qv-inc">+</button>
              </div>
              <span style="font-size:0.84rem;color:${product.stock > 0 ? 'var(--muted)' : 'var(--danger)'};">
                ${product.stock > 0 ? `มีสินค้าพร้อมส่ง ${product.stock} ตัว` : 'สินค้าหมดชั่วคราว'}
              </span>
            </div>
            <div style="display:flex;gap:8px;margin-top:6px;">
              <button type="button" id="qv-add" class="btn btn-primary" style="flex:1;" ${product.stock <= 0 ? 'disabled' : ''}>
                ${product.stock > 0 ? 'เพิ่มลงตะกร้าเลย' : 'สินค้าหมด'}
              </button>
              <button type="button" id="qv-wish" class="btn btn-outline">${wished ? '❤️ โปรดแล้ว' : '🤍 บันทึก'}</button>
            </div>
          </div>
        </div>
      `;

      document.getElementById('qv-close').addEventListener('click', () => modal.classList.remove('open'));
      document.querySelectorAll('[data-qv-size]').forEach((b) => {
        b.addEventListener('click', () => {
          pickedSize = b.dataset.qvSize;
          renderBody();
        });
      });
      document.getElementById('qv-dec').addEventListener('click', () => {
        qty = Math.max(1, qty - 1);
        document.getElementById('qv-qty').textContent = qty;
      });
      document.getElementById('qv-inc').addEventListener('click', () => {
        qty = Math.min(Math.max(1, product.stock || 99), qty + 1);
        document.getElementById('qv-qty').textContent = qty;
      });
      document.getElementById('qv-wish').addEventListener('click', () => {
        const res = toggleWishlist(product.id);
        showToast(res.added ? 'เพิ่มในรายการโปรดแล้ว ❤️' : 'นำออกจากรายการโปรดแล้ว');
        onWishlistChange?.();
        renderBody();
      });
      document.getElementById('qv-add').addEventListener('click', async () => {
        if (onAddCart) {
          await onAddCart({ productId: product.id, size: pickedSize, color: pickedColor, qty });
          modal.classList.remove('open');
        }
      });
    }

    renderBody();
    modal.classList.add('open');
  }

  window.ShopAP = {
    getColorHex,
    formatTHB,
    escapeHtml,
    showToast,
    apiFetch,
    getGuestCart,
    clearGuestCart,
    getActiveCoupon,
    setActiveCoupon,
    clearActiveCoupon,
    getWishlist,
    isWishlisted,
    toggleWishlist,
    getCurrentUser,
    getCartSummary,
    applyCartCoupon,
    addToCart,
    updateCartQty,
    removeFromCart,
    renderNavbar,
    mountCartDrawer,
    openQuickView,
  };
})();
