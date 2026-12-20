(async function () {
  const {
    formatTHB,
    escapeHtml,
    apiFetch,
    getCurrentUser,
    getCartSummary,
    renderNavbar,
    mountCartDrawer,
    showToast,
    withButtonLoading,
    attachInlineValidation,
    validateFormFields,
    enablePullToRefresh,
  } = window.ShopAP;

  let overview = null;
  let couponValidators = [];
  let productValidators = [];
  let settingsValidators = [];

  async function init() {
    const user = await getCurrentUser();
    renderNavbar(user, 'admin');
    const cartDrawer = mountCartDrawer(() => user);
    if (user) {
      getCartSummary(user).then((s) => cartDrawer.renderDrawerSummary(s)).catch(() => {});
    }

    if (!user || user.role !== 'admin') {
      document.getElementById('admin-denied').style.display = 'block';
      return;
    }

    document.getElementById('admin-app').style.display = 'block';
    bindStaticEvents();
    await loadOverview();
    enablePullToRefresh(async () => {
      await loadOverview();
      showToast('อัปเดตข้อมูลหลังบ้านล่าสุดแล้ว');
    });
  }

  function bindStaticEvents() {
    couponValidators = [
      attachInlineValidation(document.getElementById('cp-code'), (v) =>
        String(v || '').trim().length < 3 ? 'รหัสคูปองต้องมีอย่างน้อย 3 ตัวอักษร' : ''
      ),
      attachInlineValidation(document.getElementById('cp-title'), (v) =>
        String(v || '').trim().length < 2 ? 'กรุณาระบุหัวข้อโปรโมชัน' : ''
      ),
      attachInlineValidation(document.getElementById('cp-value'), (v) =>
        Number(v) < 1 ? 'มูลค่าส่วนลดต้องมากกว่า 0' : ''
      ),
    ];

    productValidators = [
      attachInlineValidation(document.getElementById('pm-name'), (v) =>
        String(v || '').trim().length < 2 ? 'กรุณาระบุชื่อสินค้า' : ''
      ),
      attachInlineValidation(document.getElementById('pm-price'), (v) =>
        Number(v) < 1 ? 'ราคาขายต้องมากกว่า 0 บาท' : ''
      ),
      attachInlineValidation(document.getElementById('pm-stock'), (v) =>
        Number(v) < 0 || v === '' ? 'สต็อกต้องเป็น 0 ขึ้นไป' : ''
      ),
    ];

    settingsValidators = [
      attachInlineValidation(document.getElementById('set-pp-id'), (v) =>
        String(v || '').trim().length < 9 ? 'กรุณาระบุเลข PromptPay ให้ถูกต้อง' : ''
      ),
      attachInlineValidation(document.getElementById('set-pp-name'), (v) =>
        String(v || '').trim().length < 2 ? 'กรุณาระบุชื่อผู้รับเงิน PromptPay' : ''
      ),
    ];

    document.querySelectorAll('[data-admin-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-admin-tab]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const tab = btn.dataset.adminTab;
        document.getElementById('tab-pricing').style.display = tab === 'pricing' ? 'block' : 'none';
        document.getElementById('tab-coupons').style.display = tab === 'coupons' ? 'block' : 'none';
        document.getElementById('tab-settings').style.display = tab === 'settings' ? 'block' : 'none';
        document.getElementById('tab-orders').style.display = tab === 'orders' ? 'block' : 'none';
      });
    });

    document.getElementById('coupon-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!validateFormFields(couponValidators)) return;
      const submitBtn = e.target.querySelector('button[type="submit"]');
      const maxRaw = document.getElementById('cp-max').value.trim();
      await withButtonLoading(submitBtn, async () => {
        try {
          await apiFetch('/api/admin/coupons', {
            method: 'POST',
            body: JSON.stringify({
              code: document.getElementById('cp-code').value.trim().toUpperCase(),
              title: document.getElementById('cp-title').value.trim(),
              type: document.getElementById('cp-type').value,
              value: Number(document.getElementById('cp-value').value),
              minSpend: Number(document.getElementById('cp-min').value),
              maxDiscount: maxRaw === '' ? null : Number(maxRaw),
              description: document.getElementById('cp-desc').value.trim(),
            }),
          });
          e.target.reset();
          showToast('บันทึกคูปองโปรโมชันแล้ว');
          await loadOverview();
        } catch (err) {
          showToast(err.message, true);
        }
      });
    });

    document.getElementById('bulk-price-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const submitBtn = e.target.querySelector('button[type="submit"]');
      await withButtonLoading(submitBtn, async () => {
        try {
          const res = await apiFetch('/api/admin/bulk-price', {
            method: 'POST',
            body: JSON.stringify({
              category: document.getElementById('bulk-cat').value,
              mode: document.getElementById('bulk-mode').value,
              value: Number(document.getElementById('bulk-val').value),
            }),
          });
          showToast(`ปรับราคาสินค้าแล้ว ${res.updatedCount} รายการ`);
          await loadOverview();
        } catch (err) {
          showToast(err.message, true);
        }
      });
    });

    document.getElementById('open-new-product-btn').addEventListener('click', () => openProductModal(null));
    document.getElementById('close-product-modal').addEventListener('click', () => {
      document.getElementById('product-modal').classList.remove('open');
    });
    document.getElementById('close-slip-modal').addEventListener('click', () => {
      document.getElementById('slip-modal').classList.remove('open');
    });

    document.getElementById('product-modal-form').addEventListener('submit', saveProductModal);
    document.getElementById('settings-form').addEventListener('submit', saveSettings);
    document.getElementById('add-bank-btn').addEventListener('click', () => addBankRow({}));
    document.getElementById('admin-prod-search').addEventListener('input', () => {
      if (overview) renderProductsTable(overview.products);
    });
    document.getElementById('admin-prod-cat').addEventListener('change', () => {
      if (overview) renderProductsTable(overview.products);
    });

    const pmImgInput = document.getElementById('pm-image');
    if (pmImgInput) {
      pmImgInput.addEventListener('input', () => updateImagePreview(pmImgInput.value.trim()));
    }
    const pmFileInput = document.getElementById('pm-image-file');
    if (pmFileInput) {
      pmFileInput.addEventListener('change', () => {
        const file = pmFileInput.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (e) => {
          pmImgInput.value = e.target.result;
          updateImagePreview(e.target.result);
        };
        reader.readAsDataURL(file);
      });
    }
  }

  async function loadOverview() {
    overview = await apiFetch('/api/admin/overview', { method: 'GET' });
    const { stats, products, orders, settings } = overview;

    document.getElementById('kpi-revenue').textContent = formatTHB(stats.totalRevenue);
    document.getElementById('kpi-orders').textContent = stats.totalOrders;
    document.getElementById('kpi-pending').textContent = stats.pendingOrders;
    document.getElementById('kpi-products').textContent = stats.totalProducts;

    renderProductsTable(products);
    renderCouponsTable(settings.coupons || []);
    renderSettingsForm(settings);
    renderOrdersTable(orders);
  }

  function renderCouponsTable(coupons) {
    const tbody = document.getElementById('admin-coupons-tbody');
    if (!tbody) return;
    if (coupons.length === 0) {
      tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;color:var(--muted);padding:20px;">ยังไม่มีคูปองโปรโมชัน</td></tr>`;
      return;
    }

    tbody.innerHTML = coupons
      .map((c) => {
        const typeLabel =
          c.type === 'free_shipping'
            ? 'ส่งฟรี 100%'
            : c.type === 'percent'
              ? `ลด ${c.value}%${c.maxDiscount ? ` (สูงสุด ${formatTHB(c.maxDiscount)})` : ''}`
              : `ลด ${formatTHB(c.value)}`;
        const active = c.active !== false;
        return `
          <tr>
            <td><strong style="font-family:monospace;font-size:0.95rem;">${escapeHtml(c.code)}</strong></td>
            <td>
              <strong>${escapeHtml(c.title)}</strong>
              <div style="font-size:0.78rem;color:var(--muted);">${escapeHtml(c.description || '')}</div>
            </td>
            <td>${escapeHtml(typeLabel)}</td>
            <td>${c.minSpend > 0 ? formatTHB(c.minSpend) : 'ไม่มีขั้นต่ำ'}</td>
            <td>
              <label class="switch" title="เปิด/ปิดคูปองทันที">
                <input type="checkbox" class="switch-input" role="switch" data-toggle-coupon="${escapeHtml(c.code)}" ${active ? 'checked' : ''} />
                <span class="switch-track"><span class="switch-thumb"></span></span>
                <span class="badge ${active ? 'badge-success' : 'badge-danger'}">${active ? 'เปิด' : 'ปิด'}</span>
              </label>
            </td>
            <td>
              <button type="button" class="btn btn-danger btn-sm" data-del-coupon="${escapeHtml(c.code)}">ลบ</button>
            </td>
          </tr>
        `;
      })
      .join('');

    // Instant Toggle + Optimistic UI with rollback
    tbody.querySelectorAll('[data-toggle-coupon]').forEach((input) => {
      input.addEventListener('change', async () => {
        const code = input.dataset.toggleCoupon;
        const nextActive = input.checked;
        const couponObj = overview?.settings?.coupons?.find((x) => x.code === code);
        const prevActive = couponObj ? couponObj.active !== false : !nextActive;

        if (couponObj) couponObj.active = nextActive;
        renderCouponsTable(overview.settings.coupons);
        try {
          await apiFetch(`/api/admin/coupons/${encodeURIComponent(code)}`, {
            method: 'PATCH',
            body: JSON.stringify({ active: nextActive }),
          });
          showToast(`${nextActive ? 'เปิด' : 'ปิด'}คูปอง ${code} แล้ว`);
        } catch (err) {
          if (couponObj) couponObj.active = prevActive;
          renderCouponsTable(overview.settings.coupons);
          showToast(err.message, true);
        }
      });
    });

    // Optimistic delete + Undo Toast
    tbody.querySelectorAll('[data-del-coupon]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const code = btn.dataset.delCoupon;
        const prevList = [...(overview?.settings?.coupons || [])];
        const removed = prevList.find((c) => c.code === code);
        overview.settings.coupons = prevList.filter((c) => c.code !== code);
        renderCouponsTable(overview.settings.coupons);

        try {
          await apiFetch(`/api/admin/coupons/${encodeURIComponent(code)}`, { method: 'DELETE' });
          if (removed) {
            showToast(`ลบคูปอง ${code} แล้ว`, {
              undoText: 'เลิกทำ',
              onUndo: async () => {
                try {
                  await apiFetch('/api/admin/coupons', {
                    method: 'POST',
                    body: JSON.stringify(removed),
                  });
                  showToast(`กู้คืนคูปอง ${code} แล้ว`);
                  await loadOverview();
                } catch (e) {
                  showToast(e.message, true);
                }
              },
            });
          }
        } catch (err) {
          overview.settings.coupons = prevList;
          renderCouponsTable(prevList);
          showToast(err.message, true);
        }
      });
    });
  }

  function renderProductsTable(products) {
    const q = (document.getElementById('admin-prod-search')?.value || '').trim().toLowerCase();
    const cat = document.getElementById('admin-prod-cat')?.value || 'ALL';
    const filtered = products.filter((p) => {
      if (cat !== 'ALL' && p.category !== cat) return false;
      if (q && !`${p.name} ${p.sku} ${p.category}`.toLowerCase().includes(q)) return false;
      return true;
    });
    const countEl = document.getElementById('admin-prod-count');
    if (countEl) countEl.textContent = `แสดง ${filtered.length} จาก ${products.length} รายการ`;

    const tbody = document.getElementById('admin-products-tbody');
    tbody.innerHTML = filtered
      .map(
        (p) => `
        <tr data-pid="${escapeHtml(p.id)}">
          <td>
            <div style="display:flex;align-items:center;gap:10px;">
              <img src="${escapeHtml(p.image)}" alt="" style="width:42px;height:42px;object-fit:cover;background:var(--surface-alt);border-radius:8px;" onerror="this.onerror=null;this.src='/assets/shirts/ap-${escapeHtml(p.sku.slice(-3))}.svg';" />
              <div>
                <strong>${escapeHtml(p.name)}</strong>
                <div style="font-size:0.78rem;color:var(--muted);">${escapeHtml(p.sku)}</div>
              </div>
            </div>
          </td>
          <td>${escapeHtml(p.category)}</td>
          <td><input type="number" min="1" class="input" data-field="price" value="${p.price}" /></td>
          <td><input type="number" min="0" class="input" data-field="originalPrice" value="${p.originalPrice ?? ''}" placeholder="-" /></td>
          <td><input type="number" min="0" class="input" data-field="stock" value="${p.stock}" /></td>
          <td>
            <label class="switch" title="แสดงใน Hero Showcase ทันที">
              <input type="checkbox" class="switch-input" role="switch" data-toggle-featured="${escapeHtml(p.id)}" ${p.featured ? 'checked' : ''} />
              <span class="switch-track"><span class="switch-thumb"></span></span>
            </label>
          </td>
          <td>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button type="button" class="btn btn-primary btn-sm" data-save-row="${escapeHtml(p.id)}">บันทึกราคา</button>
              <button type="button" class="btn btn-outline btn-sm" data-edit-row="${escapeHtml(p.id)}">แก้ไข</button>
              <button type="button" class="btn btn-danger btn-sm" data-del-row="${escapeHtml(p.id)}">ลบ</button>
            </div>
          </td>
        </tr>
      `
      )
      .join('');

    // Instant Toggle + Optimistic UI for product featured
    tbody.querySelectorAll('[data-toggle-featured]').forEach((input) => {
      input.addEventListener('change', async () => {
        const id = input.dataset.toggleFeatured;
        const prod = overview.products.find((x) => x.id === id);
        const nextVal = input.checked;
        const prevVal = prod ? Boolean(prod.featured) : !nextVal;
        if (prod) prod.featured = nextVal;

        try {
          await apiFetch(`/api/admin/products/${id}`, {
            method: 'PUT',
            body: JSON.stringify({ featured: nextVal }),
          });
          showToast(nextVal ? 'ตั้งเป็นสินค้าแนะนำแล้ว' : 'นำออกจากสินค้าแนะนำแล้ว');
        } catch (err) {
          if (prod) prod.featured = prevVal;
          input.checked = prevVal;
          showToast(err.message, true);
        }
      });
    });

    tbody.querySelectorAll('[data-save-row]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const id = btn.dataset.saveRow;
        const row = tbody.querySelector(`tr[data-pid="${id}"]`);
        const price = Number(row.querySelector('[data-field="price"]').value);
        const origRaw = row.querySelector('[data-field="originalPrice"]').value.trim();
        const stock = Number(row.querySelector('[data-field="stock"]').value);
        await withButtonLoading(btn, async () => {
          try {
            await apiFetch(`/api/admin/products/${id}`, {
              method: 'PUT',
              body: JSON.stringify({
                price,
                originalPrice: origRaw === '' ? null : Number(origRaw),
                stock,
              }),
            });
            showToast('บันทึกราคาและสต็อกแล้ว');
            await loadOverview();
          } catch (err) {
            showToast(err.message, true);
          }
        });
      });
    });

    tbody.querySelectorAll('[data-edit-row]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const prod = overview.products.find((x) => x.id === btn.dataset.editRow);
        if (prod) openProductModal(prod);
      });
    });

    // Optimistic delete + Undo Toast
    tbody.querySelectorAll('[data-del-row]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const id = btn.dataset.delRow;
        const prevList = [...overview.products];
        const removed = prevList.find((x) => x.id === id);
        overview.products = prevList.filter((x) => x.id !== id);
        renderProductsTable(overview.products);
        document.getElementById('kpi-products').textContent = overview.products.length;

        try {
          await apiFetch(`/api/admin/products/${id}`, { method: 'DELETE' });
          if (removed) {
            showToast(`ลบ "${removed.name}" แล้ว`, {
              undoText: 'เลิกทำ',
              onUndo: async () => {
                try {
                  await apiFetch('/api/admin/products', {
                    method: 'POST',
                    body: JSON.stringify(removed),
                  });
                  showToast(`กู้คืน "${removed.name}" แล้ว`);
                  await loadOverview();
                } catch (e) {
                  showToast(e.message, true);
                }
              },
            });
          }
        } catch (err) {
          overview.products = prevList;
          renderProductsTable(prevList);
          document.getElementById('kpi-products').textContent = prevList.length;
          showToast(err.message, true);
        }
      });
    });
  }

  function updateImagePreview(url) {
    const img = document.getElementById('pm-image-preview');
    const ph = document.getElementById('pm-image-placeholder');
    if (!img || !ph) return;
    if (url && (url.startsWith('http') || url.startsWith('/assets') || url.startsWith('data:image'))) {
      img.src = url;
      img.style.display = 'block';
      ph.style.display = 'none';
      img.onerror = () => {
        img.style.display = 'none';
        ph.style.display = 'block';
      };
    } else {
      img.style.display = 'none';
      ph.style.display = 'block';
    }
  }

  function openProductModal(prod) {
    document.getElementById('product-modal-title').textContent = prod ? 'แก้ไขข้อมูลสินค้า' : 'เพิ่มเสื้อรุ่นใหม่';
    document.getElementById('pm-id').value = prod?.id || '';
    document.getElementById('pm-name').value = prod?.name || '';
    document.getElementById('pm-sku').value = prod?.sku || `AP-${Date.now().toString().slice(-4)}`;
    document.getElementById('pm-cat').value = prod?.category || 'T-Shirt';
    document.getElementById('pm-price').value = prod?.price || 390;
    document.getElementById('pm-orig').value = prod?.originalPrice ?? '';
    document.getElementById('pm-stock').value = prod?.stock ?? 20;
    const imgUrl = prod?.image || '';
    document.getElementById('pm-image').value = imgUrl;
    updateImagePreview(imgUrl);
    document.getElementById('pm-sizes').value = (prod?.sizes || ['S', 'M', 'L', 'XL']).join(', ');
    document.getElementById('pm-colors').value = (prod?.colors || ['Black', 'White']).join(', ');
    document.getElementById('pm-desc').value = prod?.description || '';
    document.getElementById('product-modal').classList.add('open');
  }

  async function saveProductModal(e) {
    e.preventDefault();
    if (!validateFormFields(productValidators)) return;
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const id = document.getElementById('pm-id').value.trim();
    const origRaw = document.getElementById('pm-orig').value.trim();
    const payload = {
      name: document.getElementById('pm-name').value.trim(),
      sku: document.getElementById('pm-sku').value.trim(),
      category: document.getElementById('pm-cat').value,
      price: Number(document.getElementById('pm-price').value),
      originalPrice: origRaw === '' ? null : Number(origRaw),
      stock: Number(document.getElementById('pm-stock').value),
      image: document.getElementById('pm-image').value,
      sizes: document
        .getElementById('pm-sizes')
        .value.split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      colors: document
        .getElementById('pm-colors')
        .value.split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      description: document.getElementById('pm-desc').value.trim(),
    };

    await withButtonLoading(submitBtn, async () => {
      try {
        if (id) {
          await apiFetch(`/api/admin/products/${id}`, { method: 'PUT', body: JSON.stringify(payload) });
          showToast('อัปเดตสินค้าสำเร็จ');
        } else {
          await apiFetch('/api/admin/products', { method: 'POST', body: JSON.stringify(payload) });
          showToast('เพิ่มสินค้าใหม่สำเร็จ');
        }
        document.getElementById('product-modal').classList.remove('open');
        await loadOverview();
      } catch (err) {
        showToast(err.message, true);
      }
    });
  }

  function renderSettingsForm(settings) {
    document.getElementById('set-shipping').value = settings.shippingFee ?? 50;
    document.getElementById('set-free-ship').value = settings.freeShippingThreshold ?? 1000;
    document.getElementById('set-discount').value = settings.globalDiscountPercent ?? 0;
    document.getElementById('set-pp-id').value = settings.promptpayId || '';
    document.getElementById('set-pp-name').value = settings.promptpayName || '';

    const banksHost = document.getElementById('settings-banks-host');
    banksHost.innerHTML = '';
    (settings.bankAccounts || []).forEach((b) => addBankRow(b));
  }

  function addBankRow(bank) {
    const banksHost = document.getElementById('settings-banks-host');
    const row = document.createElement('div');
    row.className = 'bank-edit-row';
    row.innerHTML = `
      <input type="text" class="input" data-bf="bankName" placeholder="ชื่อธนาคาร" value="${escapeHtml(bank.bankName || '')}" />
      <input type="text" class="input" data-bf="accountName" placeholder="ชื่อบัญชี" value="${escapeHtml(bank.accountName || '')}" />
      <input type="text" class="input" data-bf="accountNumber" placeholder="เลขบัญชี" value="${escapeHtml(bank.accountNumber || '')}" />
      <button type="button" class="btn btn-danger btn-sm">ลบ</button>
    `;
    row.querySelector('button').addEventListener('click', () => row.remove());
    banksHost.appendChild(row);
  }

  async function saveSettings(e) {
    e.preventDefault();
    if (!validateFormFields(settingsValidators)) return;
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const bankAccounts = [];
    document.querySelectorAll('.bank-edit-row').forEach((row, idx) => {
      const bankName = row.querySelector('[data-bf="bankName"]').value.trim();
      const accountName = row.querySelector('[data-bf="accountName"]').value.trim();
      const accountNumber = row.querySelector('[data-bf="accountNumber"]').value.trim();
      if (bankName && accountNumber) {
        bankAccounts.push({ id: `bank_${idx + 1}`, bankName, accountName, accountNumber });
      }
    });

    await withButtonLoading(submitBtn, async () => {
      try {
        await apiFetch('/api/admin/settings', {
          method: 'PUT',
          body: JSON.stringify({
            shippingFee: Number(document.getElementById('set-shipping').value),
            freeShippingThreshold: Number(document.getElementById('set-free-ship').value),
            globalDiscountPercent: Number(document.getElementById('set-discount').value),
            promptpayId: document.getElementById('set-pp-id').value.trim(),
            promptpayName: document.getElementById('set-pp-name').value.trim(),
            bankAccounts,
          }),
        });
        showToast('บันทึกการตั้งค่าร้านเรียบร้อย');
        await loadOverview();
      } catch (err) {
        showToast(err.message, true);
      }
    });
  }

  function renderOrdersTable(orders) {
    const tbody = document.getElementById('admin-orders-tbody');
    if (orders.length === 0) {
      tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;color:var(--muted);padding:24px;">ยังไม่มีคำสั่งซื้อ</td></tr>`;
      return;
    }

    tbody.innerHTML = orders
      .map(
        (o) => `
        <tr>
          <td>
            <strong>${escapeHtml(o.orderNo)}</strong>
            <div style="font-size:0.78rem;color:var(--muted);">${new Date(o.createdAt).toLocaleString('th-TH')}</div>
          </td>
          <td>
            <div><strong>${escapeHtml(o.customerName)}</strong> (${escapeHtml(o.phone)})</div>
            <div style="font-size:0.8rem;color:var(--muted);max-width:260px;">${escapeHtml(o.address)}</div>
          </td>
          <td>
            <strong>${formatTHB(o.total)}</strong>
            ${o.couponCode ? `<div style="font-size:0.76rem;color:var(--violet);">คูปอง ${escapeHtml(o.couponCode)}</div>` : ''}
          </td>
          <td>
            <div>${o.paymentMethod === 'promptpay' ? 'PromptPay QR' : 'โอนธนาคาร'}</div>
            ${o.transferRef ? `<div style="font-size:0.78rem;color:var(--muted);">Ref: ${escapeHtml(o.transferRef)}</div>` : ''}
            ${
              o.slipImage
                ? `<button type="button" class="btn btn-outline btn-sm" style="margin-top:4px;" data-view-slip="${escapeHtml(o.id)}">ดูสลิป</button>`
                : ''
            }
          </td>
          <td>
            <select class="select" data-order-pay="${escapeHtml(o.id)}">
              <option value="pending_verification" ${o.paymentStatus === 'pending_verification' ? 'selected' : ''}>รอตรวจสอบ</option>
              <option value="paid" ${o.paymentStatus === 'paid' ? 'selected' : ''}>ชำระแล้ว</option>
              <option value="cancelled" ${o.paymentStatus === 'cancelled' ? 'selected' : ''}>ยกเลิก</option>
            </select>
          </td>
          <td>
            <select class="select" data-order-status="${escapeHtml(o.id)}">
              <option value="pending" ${o.orderStatus === 'pending' ? 'selected' : ''}>รอดำเนินการ</option>
              <option value="preparing" ${o.orderStatus === 'preparing' ? 'selected' : ''}>กำลังเตรียมส่ง</option>
              <option value="shipped" ${o.orderStatus === 'shipped' ? 'selected' : ''}>จัดส่งแล้ว</option>
              <option value="completed" ${o.orderStatus === 'completed' ? 'selected' : ''}>สำเร็จ</option>
              <option value="cancelled" ${o.orderStatus === 'cancelled' ? 'selected' : ''}>ยกเลิก</option>
            </select>
          </td>
        </tr>
      `
      )
      .join('');

    tbody.querySelectorAll('[data-view-slip]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const ord = overview.orders.find((x) => x.id === btn.dataset.viewSlip);
        if (ord?.slipImage) {
          document.getElementById('slip-modal-img').src = ord.slipImage;
          document.getElementById('slip-modal').classList.add('open');
        }
      });
    });

    tbody.querySelectorAll('[data-order-pay]').forEach((sel) => {
      sel.addEventListener('change', async () => {
        await apiFetch(`/api/admin/orders/${sel.dataset.orderPay}`, {
          method: 'PATCH',
          body: JSON.stringify({ paymentStatus: sel.value }),
        });
        showToast('อัปเดตสถานะชำระเงินแล้ว');
        await loadOverview();
      });
    });

    tbody.querySelectorAll('[data-order-status]').forEach((sel) => {
      sel.addEventListener('change', async () => {
        await apiFetch(`/api/admin/orders/${sel.dataset.orderStatus}`, {
          method: 'PATCH',
          body: JSON.stringify({ orderStatus: sel.value }),
        });
        showToast('อัปเดตสถานะจัดส่งแล้ว');
        await loadOverview();
      });
    });
  }

  init().catch((err) => showToast(err.message, true));
})();
