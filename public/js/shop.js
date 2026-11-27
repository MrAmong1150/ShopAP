(async function () {
  const {
    formatTHB,
    escapeHtml,
    showToast,
    apiFetch,
    getCurrentUser,
    getCartSummary,
    addToCart,
    updateCartQty,
    removeFromCart,
    renderNavbar,
  } = window.ShopAP;

  let currentUser = null;
  let allProducts = [];
  let storeSettings = {};
  let activeCategory = 'ALL';
  let selectedOptions = {}; // productId -> { size, color }

  async function init() {
    currentUser = await getCurrentUser();
    renderNavbar(currentUser, 'shop');
    if (currentUser) {
      const heroBtn = document.getElementById('hero-auth-btn');
      if (heroBtn) heroBtn.style.display = 'none';
    }

    bindStaticEvents();
    await loadCatalog();
    await refreshCart();
  }

  function bindStaticEvents() {
    document.getElementById('category-pills').addEventListener('click', (e) => {
      const btn = e.target.closest('.pill');
      if (!btn) return;
      document.querySelectorAll('.pill').forEach((p) => p.classList.remove('active'));
      btn.classList.add('active');
      activeCategory = btn.dataset.cat;
      renderProducts();
    });

    document.getElementById('search-input').addEventListener('input', renderProducts);
    document.getElementById('sort-select').addEventListener('change', renderProducts);

    document.getElementById('open-cart-btn')?.addEventListener('click', openCartDrawer);
    document.getElementById('close-cart-btn').addEventListener('click', closeCartDrawer);
    document.getElementById('cart-drawer-backdrop').addEventListener('click', (e) => {
      if (e.target.id === 'cart-drawer-backdrop') closeCartDrawer();
    });

    document.getElementById('go-checkout-btn').addEventListener('click', () => {
      if (!currentUser) {
        showToast('กรุณาเข้าสู่ระบบก่อนชำระเงิน');
        window.location.href = '/login.html?next=/checkout.html';
        return;
      }
      window.location.href = '/checkout.html';
    });
  }

  async function loadCatalog() {
    const data = await apiFetch('/api/products', { method: 'GET' });
    allProducts = data.products || [];
    storeSettings = data.settings || {};

    const promoBar = document.getElementById('promo-bar');
    const freeThreshold = Number(storeSettings.freeShippingThreshold || 0);
    const shippingFee = Number(storeSettings.shippingFee || 0);
    const discountPct = Number(storeSettings.globalDiscountPercent || 0);

    const promoParts = [];
    if (discountPct > 0) promoParts.push(`ลดเพิ่มทั้งร้าน ${discountPct}%`);
    promoParts.push(
      freeThreshold > 0
        ? `ส่งฟรีเมื่อช้อปครบ ${formatTHB(freeThreshold)} (ปกติค่าส่ง ${formatTHB(shippingFee)})`
        : `ค่าจัดส่งเหมาจ่าย ${formatTHB(shippingFee)}`
    );
    promoBar.textContent = promoParts.join(' • ');

    const heroShip = document.getElementById('hero-shipping-info');
    if (heroShip) {
      heroShip.textContent =
        freeThreshold > 0
          ? `✓ ส่งฟรีเมื่อสั่งซื้อครบ ${formatTHB(freeThreshold)}`
          : `✓ ค่าจัดส่งราคาเดียว ${formatTHB(shippingFee)}`;
    }

    renderProducts();
  }

  function renderProducts() {
    const q = document.getElementById('search-input').value.trim().toLowerCase();
    const sort = document.getElementById('sort-select').value;

    let items = allProducts.filter((p) => {
      if (activeCategory !== 'ALL' && p.category !== activeCategory) return false;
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
    } else {
      items.sort((a, b) => Number(b.featured) - Number(a.featured));
    }

    const countEl = document.getElementById('catalog-count');
    if (countEl) {
      countEl.textContent = `แสดง ${items.length} จาก ${allProducts.length} แบบเสื้อ`;
    }

    const grid = document.getElementById('product-grid');
    if (items.length === 0) {
      grid.innerHTML = `<div class="card" style="padding:32px;text-align:center;grid-column:1/-1;">ไม่พบสินค้าที่ค้นหา</div>`;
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

        return `
          <article class="card product-card" data-id="${escapeHtml(p.id)}">
            <div class="product-thumb">
              <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}" loading="lazy" onerror="this.onerror=null;this.src='/assets/shirts/ap-${escapeHtml(p.sku.slice(-3))}.svg';" />
              ${hasSale ? `<span class="badge badge-sale">-${salePct}%</span>` : ''}
              <span class="badge badge-category">${escapeHtml(p.category)}</span>
            </div>
            <div class="product-body">
              <h3 class="product-title">${escapeHtml(p.name)}</h3>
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
                <select class="select" style="width:auto;padding:4px 8px;font-size:0.8rem;" data-action="pick-color" data-id="${escapeHtml(p.id)}">
                  ${p.colors
                    .map(
                      (c) =>
                        `<option value="${escapeHtml(c)}" ${chosen.color === c ? 'selected' : ''}>สี: ${escapeHtml(c)}</option>`
                    )
                    .join('')}
                </select>
                <span style="font-size:0.8rem;color:${p.stock > 0 ? 'var(--muted)' : 'var(--danger)'};">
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

    grid.querySelectorAll('[data-action="pick-size"]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.id;
        selectedOptions[id].size = btn.dataset.size;
        renderProducts();
      });
    });

    grid.querySelectorAll('[data-action="pick-color"]').forEach((sel) => {
      sel.addEventListener('change', () => {
        selectedOptions[sel.dataset.id].color = sel.value;
      });
    });

    grid.querySelectorAll('[data-action="add-cart"]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const id = btn.dataset.id;
        const opt = selectedOptions[id];
        try {
          const summary = await addToCart(currentUser, {
            productId: id,
            size: opt.size,
            color: opt.color,
            qty: 1,
          });
          renderCartSummary(summary);
          showToast('เพิ่มสินค้าลงตะกร้าแล้ว');
          openCartDrawer();
        } catch (err) {
          showToast(err.message, true);
        }
      });
    });
  }

  async function refreshCart() {
    const summary = await getCartSummary(currentUser);
    renderCartSummary(summary);
  }

  function renderCartSummary(summary) {
    document.getElementById('nav-cart-count').textContent = summary.itemCount || 0;
    document.getElementById('drawer-count').textContent = summary.itemCount || 0;
    document.getElementById('cart-subtotal').textContent = formatTHB(summary.subtotal);
    document.getElementById('cart-shipping').textContent =
      summary.items.length === 0
        ? formatTHB(0)
        : summary.shippingFee === 0
          ? 'ฟรี'
          : formatTHB(summary.shippingFee);
    document.getElementById('cart-total').textContent = formatTHB(summary.total);

    const discRow = document.getElementById('cart-discount-row');
    if (summary.discountAmount > 0) {
      discRow.style.display = 'flex';
      document.getElementById('cart-discount-label').textContent = `ส่วนลดทั้งร้าน (${summary.discountPercent}%)`;
      document.getElementById('cart-discount-val').textContent = `-${formatTHB(summary.discountAmount)}`;
    } else {
      discRow.style.display = 'none';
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
          <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" onerror="this.onerror=null;this.src='/assets/shirts/ap-${escapeHtml((item.sku||'').slice(-3))}.svg';" />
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
        const summaryNext = await updateCartQty(currentUser, b.dataset.dec, Number(b.dataset.qty) - 1);
        renderCartSummary(summaryNext);
      });
    });

    host.querySelectorAll('[data-inc]').forEach((b) => {
      b.addEventListener('click', async () => {
        const summaryNext = await updateCartQty(currentUser, b.dataset.inc, Number(b.dataset.qty) + 1);
        renderCartSummary(summaryNext);
      });
    });

    host.querySelectorAll('[data-remove]').forEach((b) => {
      b.addEventListener('click', async () => {
        const summaryNext = await removeFromCart(currentUser, b.dataset.remove);
        renderCartSummary(summaryNext);
      });
    });
  }

  function openCartDrawer() {
    document.getElementById('cart-drawer-backdrop').classList.add('open');
  }

  function closeCartDrawer() {
    document.getElementById('cart-drawer-backdrop').classList.remove('open');
  }

  init().catch((err) => showToast(err.message, true));
})();
