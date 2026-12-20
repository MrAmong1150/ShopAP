(async function () {
  const {
    getColorHex,
    formatTHB,
    escapeHtml,
    showToast,
    withButtonLoading,
    enablePullToRefresh,
    apiFetch,
    getWishlist,
    isWishlisted,
    toggleWishlist,
    getCurrentUser,
    getCartSummary,
    addToCart,
    renderNavbar,
    mountCartDrawer,
    openQuickView,
  } = window.ShopAP;

  let currentUser = null;
  let allProducts = [];
  let storeSettings = {};
  let activeCategory = 'ALL';
  let onlyOnSale = false;
  let onlyWishlist = false;
  let onlyInStock = false;
  let selectedOptions = {};
  let cartDrawer = null;

  async function init() {
    const params = new URLSearchParams(window.location.search);
    const paramCat = params.get('cat');
    if (paramCat) activeCategory = paramCat;
    if (params.get('sale') === '1') onlyOnSale = true;
    if (params.get('wishlist') === '1') onlyWishlist = true;

    currentUser = await getCurrentUser();
    renderNavbar(currentUser, 'shop');
    if (currentUser) {
      const heroBtn = document.getElementById('hero-auth-btn');
      if (heroBtn) heroBtn.style.display = 'none';
    }

    cartDrawer = mountCartDrawer(() => currentUser);
    syncFilterButtons();
    bindStaticEvents();
    await loadCatalog();
    await refreshCart();
    enablePullToRefresh(async () => {
      await Promise.all([loadCatalog(), refreshCart()]);
      showToast('อัปเดตรายการเสื้อล่าสุดแล้ว');
    });
  }

  function syncFilterButtons() {
    document.querySelectorAll('#category-pills .pill[data-cat]').forEach((p) => {
      p.classList.toggle('active', p.dataset.cat === activeCategory);
    });
    document.getElementById('filter-sale-btn')?.classList.toggle('active', onlyOnSale);
    document.getElementById('filter-wish-btn')?.classList.toggle('active', onlyWishlist);
    const wc = document.getElementById('wish-count');
    if (wc) wc.textContent = getWishlist().length;
  }

  function bindStaticEvents() {
    document.getElementById('category-pills').addEventListener('click', (e) => {
      const btn = e.target.closest('.pill[data-cat]');
      if (!btn) return;
      activeCategory = btn.dataset.cat;
      syncFilterButtons();
      renderProducts();
    });

    document.getElementById('filter-sale-btn').addEventListener('click', () => {
      onlyOnSale = !onlyOnSale;
      syncFilterButtons();
      renderProducts();
    });

    document.getElementById('filter-wish-btn').addEventListener('click', () => {
      onlyWishlist = !onlyWishlist;
      syncFilterButtons();
      renderProducts();
    });

    document.getElementById('quick-sale-jump')?.addEventListener('click', () => {
      onlyOnSale = true;
      activeCategory = 'ALL';
      syncFilterButtons();
      renderProducts();
      document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
    });

    document.getElementById('in-stock-toggle')?.addEventListener('change', (e) => {
      onlyInStock = Boolean(e.target.checked);
      renderProducts();
    });

    document.getElementById('search-input').addEventListener('input', renderProducts);
    document.getElementById('sort-select').addEventListener('change', renderProducts);
  }

  async function loadCatalog() {
    const data = await apiFetch('/api/products', { method: 'GET' });
    allProducts = data.products || [];
    storeSettings = data.settings || {};

    const promoBar = document.getElementById('promo-bar');
    const freeThreshold = Number(storeSettings.freeShippingThreshold || 0);
    const shippingFee = Number(storeSettings.shippingFee || 0);
    const discountPct = Number(storeSettings.globalDiscountPercent || 0);
    const activeCoupons = (storeSettings.coupons || []).filter((c) => c.active !== false);

    const promoParts = [];
    if (discountPct > 0) promoParts.push(`ลดเพิ่มทั้งร้าน ${discountPct}%`);
    if (activeCoupons.length > 0) {
      promoParts.push(`ใช้โค้ด ${activeCoupons[0].code} (${activeCoupons[0].title})`);
    }
    promoParts.push(
      freeThreshold > 0
        ? `ส่งฟรีเมื่อช้อปครบ ${formatTHB(freeThreshold)}`
        : `ค่าจัดส่งเหมาจ่าย ${formatTHB(shippingFee)}`
    );
    promoBar.innerHTML = `<span>${escapeHtml(promoParts.join(' • '))}</span><span class="promo-bar-cta">ดูโปรโมชัน 🔥</span>`;

    const miniCouponEl = document.getElementById('mini-coupon-count');
    if (miniCouponEl && activeCoupons.length > 0) {
      miniCouponEl.textContent = `มี ${activeCoupons.length} โค้ดส่วนลดพร้อมใช้ทันที`;
    }

    const heroShip = document.getElementById('hero-shipping-info');
    if (heroShip) {
      heroShip.textContent =
        freeThreshold > 0
          ? `✓ ส่งฟรีเมื่อครบ ${formatTHB(freeThreshold)}`
          : `✓ ค่าจัดส่งราคาเดียว ${formatTHB(shippingFee)}`;
    }

    renderHeroShowcase();
    renderProducts();
  }

  function renderHeroShowcase() {
    const host = document.getElementById('hero-showcase');
    if (!host || allProducts.length === 0) return;
    const featured = allProducts.filter((p) => p.featured).slice(0, 3);
    const picks = featured.length === 3 ? featured : allProducts.slice(0, 3);
    host.innerHTML = picks
      .map(
        (p) => `
        <div class="hero-mini-card" data-hero-qv="${escapeHtml(p.id)}">
          <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}" onerror="this.onerror=null;this.src='/assets/shirts/ap-${escapeHtml(p.sku.slice(-3))}.svg';" />
          <div class="hero-mini-meta">
            <strong>${escapeHtml(p.category)}</strong>
            <span>${formatTHB(p.price)}</span>
          </div>
        </div>
      `
      )
      .join('');

    host.querySelectorAll('[data-hero-qv]').forEach((card) => {
      card.addEventListener('click', () => {
        const prod = allProducts.find((x) => x.id === card.dataset.heroQv);
        if (prod) triggerQuickView(prod);
      });
    });
  }

  function triggerQuickView(prod) {
    openQuickView(prod, {
      onAddCart: async (payload) => {
        try {
          const summary = await addToCart(currentUser, payload);
          cartDrawer.renderDrawerSummary(summary);
          showToast('เพิ่มสินค้าลงตะกร้าแล้ว');
          cartDrawer.openDrawer();
        } catch (err) {
          showToast(err.message, true);
        }
      },
      onWishlistChange: () => {
        syncFilterButtons();
        renderProducts();
      },
    });
  }

  function renderProducts() {
    const q = document.getElementById('search-input').value.trim().toLowerCase();
    const sort = document.getElementById('sort-select').value;
    const wishSet = new Set(getWishlist());

    let items = allProducts.filter((p) => {
      if (activeCategory !== 'ALL' && p.category !== activeCategory) return false;
      if (onlyOnSale && !(p.originalPrice && p.originalPrice > p.price)) return false;
      if (onlyWishlist && !wishSet.has(p.id)) return false;
      if (onlyInStock && p.stock <= 0) return false;
      if (q) {
        const hay = `${p.name} ${p.sku} ${p.category} ${p.description}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sort === 'price-asc') {
      items.sort((a, b) => a.price - b.price);
    } else if (sort === 'price-desc') {
      items.sort((a, b) => b.price - a.price);
    } else if (sort === 'discount-desc') {
      items.sort((a, b) => {
        const pa = a.originalPrice > a.price ? (a.originalPrice - a.price) / a.originalPrice : 0;
        const pb = b.originalPrice > b.price ? (b.originalPrice - b.price) / b.originalPrice : 0;
        return pb - pa;
      });
    } else {
      items.sort((a, b) => Number(b.featured) - Number(a.featured));
    }

    const countEl = document.getElementById('catalog-count');
    if (countEl) {
      countEl.textContent = `แสดง ${items.length} จาก ${allProducts.length} แบบเสื้อ`;
    }

    const grid = document.getElementById('product-grid');
    if (items.length === 0) {
      grid.innerHTML = `<div class="card" style="padding:36px;text-align:center;grid-column:1/-1;">
        <div style="font-size:1.1rem;font-weight:700;margin-bottom:8px;">ไม่พบสินค้าที่ตรงกับตัวกรอง</div>
        <button type="button" id="reset-filters-btn" class="btn btn-outline btn-sm">ล้างตัวกรองทั้งหมด</button>
      </div>`;
      document.getElementById('reset-filters-btn')?.addEventListener('click', () => {
        activeCategory = 'ALL';
        onlyOnSale = false;
        onlyWishlist = false;
        document.getElementById('search-input').value = '';
        syncFilterButtons();
        renderProducts();
      });
      return;
    }

    grid.innerHTML = items
      .map((p) => {
        if (!selectedOptions[p.id]) {
          selectedOptions[p.id] = {
            size: p.sizes[0] || 'M',
            color: p.colors[0] || 'Default',
          };
        }
        const chosen = selectedOptions[p.id];
        const hasSale = p.originalPrice && p.originalPrice > p.price;
        const salePct = hasSale
          ? Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100)
          : 0;
        const wished = isWishlisted(p.id);

        return `
          <article class="card product-card" data-id="${escapeHtml(p.id)}">
            <div class="product-thumb" data-action="quick-view" data-id="${escapeHtml(p.id)}">
              <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}" loading="lazy" onerror="this.onerror=null;this.src='/assets/shirts/ap-${escapeHtml(p.sku.slice(-3))}.svg';" />
              ${hasSale ? `<span class="badge badge-sale">-${salePct}%</span>` : ''}
              <span class="badge badge-category">${escapeHtml(p.category)}</span>
              <span class="quickview-hint">👁 ดูรายละเอียด</span>
              <button type="button" class="wishlist-btn ${wished ? 'wishlisted' : ''}" data-action="toggle-wish" data-id="${escapeHtml(p.id)}" title="บันทึกสินค้าโปรด">
                ${wished ? '❤️' : '🤍'}
              </button>
            </div>
            <div class="product-body">
              <h3 class="product-title" data-action="quick-view" data-id="${escapeHtml(p.id)}">${escapeHtml(p.name)}</h3>
              <p class="product-desc">${escapeHtml(p.description)}</p>
              <div class="price-row">
                <span class="price-now">${formatTHB(p.price)}</span>
                ${hasSale ? `<span class="price-old">${formatTHB(p.originalPrice)}</span>` : ''}
              </div>
              <div class="option-row">
                <span style="font-size:0.78rem;color:var(--muted);">ไซส์:</span>
                ${p.sizes
                  .map(
                    (s) =>
                      `<button type="button" class="size-chip ${chosen.size === s ? 'active' : ''}" data-action="pick-size" data-id="${escapeHtml(p.id)}" data-size="${escapeHtml(s)}">${escapeHtml(s)}</button>`
                  )
                  .join('')}
              </div>
              <div class="option-row" style="justify-content:space-between;">
                <span style="font-size:0.78rem;color:var(--muted);">สี ${escapeHtml(chosen.color)}</span>
                <span style="font-size:0.79rem;color:${p.stock > 0 ? 'var(--muted)' : 'var(--danger)'};">
                  ${p.stock > 0 ? `คงเหลือ ${p.stock}` : 'สินค้าหมด'}
                </span>
              </div>
              <button
                type="button"
                class="btn btn-primary"
                style="margin-top:auto;"
                data-action="add-cart"
                data-id="${escapeHtml(p.id)}"
                ${p.stock <= 0 ? 'disabled' : ''}
              >
                ${p.stock > 0 ? 'ใส่ตะกร้า' : 'สินค้าหมดชั่วคราว'}
              </button>
            </div>
          </article>
        `;
      })
      .join('');

    grid.querySelectorAll('[data-action="quick-view"]').forEach((el) => {
      el.addEventListener('click', (e) => {
        if (e.target.closest('[data-action="toggle-wish"]')) return;
        const prod = allProducts.find((p) => p.id === el.dataset.id);
        if (prod) triggerQuickView(prod);
      });
    });

    grid.querySelectorAll('[data-action="toggle-wish"]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const pid = btn.dataset.id;
        const res = toggleWishlist(pid);
        if (!res.added) {
          showToast('นำออกจากรายการโปรดแล้ว', {
            undoText: 'เลิกทำ',
            onUndo: () => {
              toggleWishlist(pid);
              syncFilterButtons();
              renderProducts();
              showToast('บันทึกกลับเข้ารายการโปรดแล้ว ❤️');
            },
          });
        } else {
          showToast('เพิ่มในรายการโปรดแล้ว ❤️');
        }
        syncFilterButtons();
        renderProducts();
      });
    });

    grid.querySelectorAll('[data-action="pick-size"]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedOptions[btn.dataset.id].size = btn.dataset.size;
        renderProducts();
      });
    });

    grid.querySelectorAll('[data-action="add-cart"]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const id = btn.dataset.id;
        const opt = selectedOptions[id];
        await withButtonLoading(btn, async () => {
          try {
            const summary = await addToCart(currentUser, {
              productId: id,
              size: opt.size,
              color: opt.color,
              qty: 1,
            });
            cartDrawer.renderDrawerSummary(summary);
            showToast('เพิ่มสินค้าลงตะกร้าแล้ว');
            cartDrawer.openDrawer();
          } catch (err) {
            showToast(err.message, true);
          }
        });
      });
    });
  }

  async function refreshCart() {
    const summary = await getCartSummary(currentUser);
    cartDrawer.renderDrawerSummary(summary);
  }

  init().catch((err) => showToast(err.message, true));
})();
