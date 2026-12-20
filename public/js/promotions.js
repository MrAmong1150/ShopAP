(async function () {
  const {
    formatTHB,
    escapeHtml,
    showToast,
    withButtonLoading,
    copyWithFeedback,
    enablePullToRefresh,
    apiFetch,
    getActiveCoupon,
    setActiveCoupon,
    isWishlisted,
    toggleWishlist,
    getCurrentUser,
    getCartSummary,
    applyCartCoupon,
    addToCart,
    renderNavbar,
    mountCartDrawer,
    openQuickView,
  } = window.ShopAP;

  let currentUser = null;
  let promoData = null;
  let allProducts = [];
  let cartDrawer = null;
  let currentSummary = null;
  let activeCouponFilter = 'ALL';
  let countdownTimer = null;
  let wheelRotation = 0;
  let wheelSpinning = false;

  const WHEEL_SEGMENTS = [
    { label: 'ลด ฿100', code: 'SHOPAP100', color: '#f59e0b', text: '#111827' },
    { label: 'ลด 15%', code: 'NEWLOOK15', color: '#7c3aed', text: '#ffffff' },
    { label: 'ส่งฟรี!', code: 'FREESHIP', color: '#10b981', text: '#ffffff' },
    { label: 'ลด ฿250', code: 'VIP250', color: '#e11d48', text: '#ffffff' },
    { label: 'โบนัส ฿80', code: 'LUCKY80', color: '#0284c7', text: '#ffffff' },
    { label: 'ลด 15%', code: 'NEWLOOK15', color: '#1e293b', text: '#fbbf24' },
  ];

  async function init() {
    currentUser = await getCurrentUser();
    renderNavbar(currentUser, 'promotions');

    cartDrawer = mountCartDrawer(() => currentUser, (summary) => {
      currentSummary = summary;
      renderTierBanner(summary);
      renderCoupons();
    });

    document.getElementById('promo-open-cart-btn')?.addEventListener('click', () => {
      cartDrawer.openDrawer();
    });

    document.getElementById('coupon-filter-pills')?.addEventListener('click', (e) => {
      const btn = e.target.closest('.pill[data-ctype]');
      if (!btn) return;
      activeCouponFilter = btn.dataset.ctype;
      document.querySelectorAll('#coupon-filter-pills .pill').forEach((p) => {
        p.classList.toggle('active', p.dataset.ctype === activeCouponFilter);
      });
      renderCoupons();
    });

    const [promos, catalog, summary] = await Promise.all([
      apiFetch('/api/promotions', { method: 'GET' }),
      apiFetch('/api/products', { method: 'GET' }),
      getCartSummary(currentUser),
    ]);

    promoData = promos;
    allProducts = catalog.products || [];
    currentSummary = summary;

    cartDrawer.renderDrawerSummary(summary);
    startCountdown(promoData.flashSaleEndsAt);
    renderGlobalBanner();
    renderTierBanner(summary);
    renderCampaigns();
    renderCoupons();
    drawWheel();
    bindWheelEvents();
    renderFlashDeals();
    renderCategorySpotlights();

    enablePullToRefresh(async () => {
      const [p2, c2, s2] = await Promise.all([
        apiFetch('/api/promotions', { method: 'GET' }),
        apiFetch('/api/products', { method: 'GET' }),
        getCartSummary(currentUser),
      ]);
      promoData = p2;
      allProducts = c2.products || [];
      currentSummary = s2;
      cartDrawer.renderDrawerSummary(s2);
      startCountdown(promoData.flashSaleEndsAt);
      renderGlobalBanner();
      renderTierBanner(s2);
      renderCampaigns();
      renderCoupons();
      renderFlashDeals();
      renderCategorySpotlights();
      showToast('อัปเดตโปรโมชันล่าสุดแล้ว');
    });
  }

  function startCountdown(endsAtIso) {
    const endMs = new Date(endsAtIso).getTime();
    function tick() {
      const diff = Math.max(0, endMs - Date.now());
      const hrs = Math.floor(diff / 3600000);
      const mins = Math.floor((diff % 3600000) / 60000);
      const secs = Math.floor((diff % 60000) / 1000);
      document.getElementById('cd-hours').textContent = String(hrs).padStart(2, '0');
      document.getElementById('cd-mins').textContent = String(mins).padStart(2, '0');
      document.getElementById('cd-secs').textContent = String(secs).padStart(2, '0');
    }
    tick();
    clearInterval(countdownTimer);
    countdownTimer = setInterval(tick, 1000);
  }

  function renderGlobalBanner() {
    const s = promoData.settings || {};
    const banner = document.getElementById('promo-global-banner');
    const topBar = document.getElementById('promo-bar');
    const parts = [];
    if (Number(s.globalDiscountPercent) > 0) {
      parts.push(`ลดเพิ่มอัตโนมัติทั้งร้าน ${s.globalDiscountPercent}%`);
    }
    if (Number(s.freeShippingThreshold) > 0) {
      parts.push(`ส่งฟรีเมื่อครบ ${formatTHB(s.freeShippingThreshold)}`);
    }
    parts.push(`มีคูปองใช้งานได้ ${promoData.coupons.length} รายการ`);
    banner.textContent = parts.join(' • ');
    if (topBar) {
      topBar.innerHTML = `<span>${escapeHtml(parts.join(' • '))}</span><span class="promo-bar-cta">เก็บโค้ดด้านล่าง ↓</span>`;
    }
  }

  function renderTierBanner(summary) {
    const spend = Math.max(0, (summary?.subtotal || 0) - (summary?.discountAmount || 0));
    const maxTier = 1800;
    const pct = Math.min(100, Math.round((spend / maxTier) * 100));
    document.getElementById('tier-progress-fill').style.width = `${pct}%`;

    const tiers = [
      { min: 350, label: '฿350+ ส่งฟรี', code: 'FREESHIP' },
      { min: 600, label: '฿600+ ลด 15%', code: 'NEWLOOK15' },
      { min: 900, label: '฿900+ ลด ฿100', code: 'SHOPAP100' },
      { min: 1800, label: '฿1,800+ ลด ฿250', code: 'VIP250' },
    ];

    const nextTier = tiers.find((t) => spend < t.min);
    const statusText = document.getElementById('tier-status-text');
    if (spend === 0) {
      statusText.textContent = 'ยังไม่มีสินค้าในตะกร้า — เลือกเสื้อเริ่มต้นเพียง ฿259 เพื่อปลดล็อกสิทธิ์ส่งฟรีและโค้ดลดราคา';
    } else if (nextTier) {
      statusText.textContent = `ยอดในตะกร้าปัจจุบัน ${formatTHB(spend)} — ช้อปเพิ่มอีก ${formatTHB(nextTier.min - spend)} เพื่อปลดล็อกโค้ด ${nextTier.code}`;
    } else {
      statusText.textContent = `ยอดในตะกร้า ${formatTHB(spend)} — ปลดล็อกคูปองระดับสูงสุด VIP250 แล้ว 🎉`;
    }

    document.getElementById('tier-steps').innerHTML = tiers
      .map((t) => {
        const unlocked = spend >= t.min;
        return `
          <div class="tier-step ${unlocked ? 'unlocked' : ''}">
            <div style="font-weight:700;">${unlocked ? '✓' : '🔒'} ${t.label}</div>
            <div style="font-size:0.76rem;opacity:0.85;">โค้ด ${t.code}</div>
          </div>
        `;
      })
      .join('');
  }

  function renderCampaigns() {
    const list = promoData.promotions || [];
    const host = document.getElementById('campaigns-host');
    host.innerHTML = list
      .map(
        (p) => `
        <article class="campaign-card">
          <div><span class="badge badge-warn">${escapeHtml(p.badge || 'PROMO')}</span></div>
          <h3 style="margin:0;font-size:1.06rem;">${escapeHtml(p.title)}</h3>
          <p style="margin:0;color:var(--muted);font-size:0.88rem;flex:1;">${escapeHtml(p.subtitle)}</p>
          <div>
            <a href="${escapeHtml(p.ctaHref || '/index.html')}" class="btn btn-outline btn-sm">${escapeHtml(p.ctaText || 'ดูรายละเอียด')} →</a>
          </div>
        </article>
      `
      )
      .join('');
  }

  async function handleSelectCoupon(code) {
    setActiveCoupon(code);
    try {
      if (currentSummary && currentSummary.items && currentSummary.items.length > 0) {
        const next = await applyCartCoupon(currentUser, code);
        currentSummary = next;
        cartDrawer.renderDrawerSummary(next);
        showToast(`ใช้โค้ด ${code} กับตะกร้าเรียบร้อย!`);
      } else {
        const next = await getCartSummary(currentUser, code);
        currentSummary = next;
        cartDrawer.renderDrawerSummary(next);
        showToast(`เก็บโค้ด ${code} ไว้ใช้แล้ว! เลือกเสื้อใส่ตะกร้าได้เลย`);
      }
      renderCoupons();
    } catch (err) {
      const next = await getCartSummary(currentUser, code);
      currentSummary = next;
      cartDrawer.renderDrawerSummary(next);
      renderCoupons();
      showToast(`เก็บโค้ด ${code} ไว้แล้ว (${err.message})`);
    }
  }

  function renderCoupons() {
    const coupons = (promoData.coupons || []).filter((c) => {
      if (activeCouponFilter === 'ALL') return true;
      return c.category === activeCouponFilter;
    });
    const activeCode = getActiveCoupon();
    const host = document.getElementById('coupons-host');

    if (coupons.length === 0) {
      host.innerHTML = `<div class="card" style="padding:28px;text-align:center;grid-column:1/-1;">ไม่มีคูปองในหมวดหมู่นี้</div>`;
      return;
    }

    host.innerHTML = coupons
      .map((c) => {
        const isSelected = activeCode === c.code.toUpperCase();
        const accentCls = `coupon-accent-${c.accent || 'amber'}`;
        return `
          <article class="coupon-ticket">
            <div class="coupon-ticket-top ${accentCls}">
              <span class="coupon-ticket-badge">${escapeHtml(c.badge || 'COUPON')}</span>
              <h3>${escapeHtml(c.title)}</h3>
            </div>
            <div class="coupon-ticket-divider"></div>
            <div class="coupon-ticket-body">
              <p style="margin:0;color:var(--muted);font-size:0.88rem;flex:1;">${escapeHtml(c.description)}</p>
              <div style="font-size:0.8rem;color:var(--text);font-weight:600;">
                ขั้นต่ำ: ${c.minSpend > 0 ? formatTHB(c.minSpend) : 'ไม่มีขั้นต่ำ'}
                ${c.maxDiscount ? ` • ลดสูงสุด ${formatTHB(c.maxDiscount)}` : ''}
              </div>
              <div class="coupon-code-pill">
                <span>${escapeHtml(c.code)}</span>
                <button type="button" class="btn btn-outline btn-sm" data-copy-code="${escapeHtml(c.code)}">คัดลอก</button>
              </div>
              <button type="button" class="btn ${isSelected ? 'btn-accent' : 'btn-primary'}" data-use-code="${escapeHtml(c.code)}">
                ${isSelected ? '✓ เลือกใช้โค้ดนี้แล้ว' : 'เก็บและใช้โค้ดนี้ทันที'}
              </button>
            </div>
          </article>
        `;
      })
      .join('');

    host.querySelectorAll('[data-copy-code]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const code = btn.dataset.copyCode;
        await copyWithFeedback(btn, code, {
          copiedLabel: '✓ Copied!',
          toastMessage: `คัดลอกโค้ด ${code} แล้ว`,
        });
      });
    });

    host.querySelectorAll('[data-use-code]').forEach((btn) => {
      btn.addEventListener('click', () => withButtonLoading(btn, () => handleSelectCoupon(btn.dataset.useCode)));
    });
  }

  function drawWheel() {
    const canvas = document.getElementById('lucky-wheel-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const size = canvas.width;
    const cx = size / 2;
    const cy = size / 2;
    const radius = size / 2;
    const sliceRad = (2 * Math.PI) / WHEEL_SEGMENTS.length;

    ctx.clearRect(0, 0, size, size);
    WHEEL_SEGMENTS.forEach((seg, i) => {
      const start = i * sliceRad - Math.PI / 2;
      const end = start + sliceRad;

      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, radius, start, end);
      ctx.closePath();
      ctx.fillStyle = seg.color;
      ctx.fill();
      ctx.lineWidth = 4;
      ctx.strokeStyle = '#ffffff';
      ctx.stroke();

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(start + sliceRad / 2);
      ctx.textAlign = 'right';
      ctx.fillStyle = seg.text;
      ctx.font = 'bold 26px "Plus Jakarta Sans", "Noto Sans Thai", sans-serif';
      ctx.fillText(seg.label, radius - 34, 8);
      ctx.font = 'bold 16px ui-monospace, monospace';
      ctx.fillText(seg.code, radius - 34, 30);
      ctx.restore();
    });
  }

  function bindWheelEvents() {
    const spinBtn = document.getElementById('wheel-spin-btn');
    const spinCap = document.getElementById('wheel-spin-cap');
    const spinnerEl = document.getElementById('wheel-spinner');
    const resultBox = document.getElementById('wheel-result');

    async function spin() {
      if (wheelSpinning) return;
      wheelSpinning = true;
      spinBtn.disabled = true;
      spinCap.disabled = true;

      const available = new Set((promoData.coupons || []).map((c) => c.code.toUpperCase()));
      const candidates = WHEEL_SEGMENTS.map((s, idx) => ({ ...s, idx })).filter(
        (s) => available.size === 0 || available.has(s.code)
      );
      const picked = candidates[Math.floor(Math.random() * candidates.length)] || {
        ...WHEEL_SEGMENTS[0],
        idx: 0,
      };

      const sliceDeg = 360 / WHEEL_SEGMENTS.length;
      const centerDeg = picked.idx * sliceDeg + sliceDeg / 2;
      const jitter = (Math.random() - 0.5) * (sliceDeg * 0.45);
      const targetMod = (360 - centerDeg + jitter + 360) % 360;
      const currentMod = ((wheelRotation % 360) + 360) % 360;
      const delta = (targetMod - currentMod + 360) % 360;
      wheelRotation += 360 * 5 + delta;

      spinnerEl.style.transform = `rotate(${wheelRotation}deg)`;

      setTimeout(() => {
        wheelSpinning = false;
        spinBtn.disabled = false;
        spinCap.disabled = false;
        const matchedCoupon = (promoData.coupons || []).find((c) => c.code === picked.code);

        resultBox.style.display = 'block';
        resultBox.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
            <div>
              <div style="font-size:0.82rem;font-weight:800;color:var(--accent-strong);">🎉 ยินดีด้วย! คุณหมุนได้คูปอง</div>
              <strong style="font-size:1.15rem;">${escapeHtml(picked.label)} — โค้ด <span style="font-family:monospace;">${escapeHtml(picked.code)}</span></strong>
              <div style="font-size:0.84rem;color:#78350f;">${escapeHtml(matchedCoupon?.description || 'ใช้ลดราคาได้ทันทีที่หน้าตะกร้าและชำระเงิน')}</div>
            </div>
            <button type="button" id="wheel-claim-btn" class="btn btn-primary btn-sm">ใช้โค้ด ${escapeHtml(picked.code)} เลย</button>
          </div>
        `;
        document.getElementById('wheel-claim-btn').addEventListener('click', () => {
          handleSelectCoupon(picked.code);
        });
        showToast(`เย้! ได้รับโค้ด ${picked.code} (${picked.label})`);
      }, 4300);
    }

    spinBtn?.addEventListener('click', spin);
    spinCap?.addEventListener('click', spin);
  }

  function renderFlashDeals() {
    const items = (promoData.flashSaleProducts || []).slice(0, 12);
    const grid = document.getElementById('flash-grid');
    if (items.length === 0) {
      grid.innerHTML = `<div class="card" style="padding:28px;text-align:center;grid-column:1/-1;">ยังไม่มีสินค้าลดราคาในขณะนี้</div>`;
      return;
    }

    grid.innerHTML = items
      .map((p) => {
        const wished = isWishlisted(p.id);
        return `
          <article class="card product-card">
            <div class="product-thumb" data-flash-qv="${escapeHtml(p.id)}">
              <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}" loading="lazy" onerror="this.onerror=null;this.src='/assets/shirts/ap-${escapeHtml(p.sku.slice(-3))}.svg';" />
              <span class="badge badge-sale">-${p.discountPercent}%</span>
              <span class="badge badge-category">${escapeHtml(p.category)}</span>
              <span class="quickview-hint">👁 ดูรายละเอียด</span>
              <button type="button" class="wishlist-btn ${wished ? 'wishlisted' : ''}" data-flash-wish="${escapeHtml(p.id)}" title="บันทึกสินค้าโปรด">
                ${wished ? '❤️' : '🤍'}
              </button>
            </div>
            <div class="product-body">
              <h3 class="product-title" data-flash-qv="${escapeHtml(p.id)}">${escapeHtml(p.name)}</h3>
              <p class="product-desc">${escapeHtml(p.description)}</p>
              <div class="price-row">
                <span class="price-now">${formatTHB(p.price)}</span>
                <span class="price-old">${formatTHB(p.originalPrice)}</span>
                <span class="badge badge-success">ประหยัด ${formatTHB(p.savings)}</span>
              </div>
              <div style="display:flex;gap:8px;margin-top:auto;">
                <button type="button" class="btn btn-primary" style="flex:1;" data-flash-add="${escapeHtml(p.id)}" ${p.stock <= 0 ? 'disabled' : ''}>
                  ${p.stock > 0 ? 'ใส่ตะกร้าเลย' : 'สินค้าหมด'}
                </button>
                <button type="button" class="btn btn-outline btn-sm" data-flash-qv="${escapeHtml(p.id)}">ดูรายละเอียด</button>
              </div>
            </div>
          </article>
        `;
      })
      .join('');

    grid.querySelectorAll('[data-flash-wish]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const res = toggleWishlist(btn.dataset.flashWish);
        showToast(res.added ? 'เพิ่มในรายการโปรดแล้ว ❤️' : 'นำออกจากรายการโปรดแล้ว');
        renderFlashDeals();
      });
    });

    grid.querySelectorAll('[data-flash-qv]').forEach((el) => {
      el.addEventListener('click', (e) => {
        if (e.target.closest('[data-flash-wish]')) return;
        const prod = items.find((p) => p.id === el.dataset.flashQv);
        if (!prod) return;
        openQuickView(prod, {
          onAddCart: async (payload) => {
            const next = await addToCart(currentUser, payload);
            currentSummary = next;
            cartDrawer.renderDrawerSummary(next);
            renderTierBanner(next);
            showToast('เพิ่มสินค้าลงตะกร้าแล้ว');
            cartDrawer.openDrawer();
          },
          onWishlistChange: renderFlashDeals,
        });
      });
    });

    grid.querySelectorAll('[data-flash-add]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const prod = items.find((p) => p.id === btn.dataset.flashAdd);
        if (!prod) return;
        await withButtonLoading(btn, async () => {
          try {
            const next = await addToCart(currentUser, {
              productId: prod.id,
              size: prod.sizes?.[0] || 'M',
              color: prod.colors?.[0] || 'Default',
              qty: 1,
            });
            currentSummary = next;
            cartDrawer.renderDrawerSummary(next);
            renderTierBanner(next);
            showToast('เพิ่มสินค้าลงตะกร้าแล้ว');
            cartDrawer.openDrawer();
          } catch (err) {
            showToast(err.message, true);
          }
        });
      });
    });
  }

  function renderCategorySpotlights() {
    const categories = ['T-Shirt', 'Oversize', 'Polo', 'Shirt', 'Hoodie'];
    const labels = {
      'T-Shirt': 'ใส่สบายทุกวัน',
      Oversize: 'สตรีทไหล่ตกสุดฮิต',
      Polo: 'เรียบหรูใส่ทำงาน',
      Shirt: 'ลินิน & อ็อกซ์ฟอร์ด',
      Hoodie: 'ผ้าหนาพรีเมียม',
    };

    const host = document.getElementById('cat-spotlights');
    host.innerHTML = categories
      .map((cat) => {
        const prods = allProducts.filter((p) => p.category === cat);
        const sample = prods[0];
        const minPrice = prods.reduce((m, p) => Math.min(m, p.price), Infinity);
        return `
          <a href="/index.html?cat=${encodeURIComponent(cat)}" class="cat-spotlight-card">
            ${sample ? `<img src="${escapeHtml(sample.image)}" alt="${escapeHtml(cat)}" loading="lazy" />` : ''}
            <div class="cat-spotlight-meta">
              <div style="font-size:0.76rem;color:#fde68a;font-weight:700;">${prods.length} ดีไซน์ • เริ่มต้น ${formatTHB(Number.isFinite(minPrice) ? minPrice : 259)}</div>
              <strong style="font-size:1.2rem;">${escapeHtml(cat)}</strong>
              <div style="font-size:0.82rem;color:#e2e8f0;">${escapeHtml(labels[cat])}</div>
            </div>
          </a>
        `;
      })
      .join('');
  }

  init().catch((err) => showToast(err.message, true));
})();
