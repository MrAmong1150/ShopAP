(async function () {
  const {
    formatTHB,
    escapeHtml,
    showToast,
    apiFetch,
    getCurrentUser,
    getCartSummary,
    renderNavbar,
  } = window.ShopAP;

  let currentUser = null;
  let storeSettings = {};
  let cartSummary = null;
  let paymentMethod = 'promptpay';
  let selectedBankId = null;
  let slipImageDataUrl = null;

  async function init() {
    currentUser = await getCurrentUser();
    if (!currentUser) {
      window.location.href = '/login.html?next=/checkout.html';
      return;
    }
    renderNavbar(currentUser, 'checkout');
    document.getElementById('ship-name').value = currentUser.name || '';

    const [catalogData, cart] = await Promise.all([
      apiFetch('/api/products', { method: 'GET' }),
      getCartSummary(currentUser),
    ]);
    storeSettings = catalogData.settings || {};
    cartSummary = cart;

    if (!cartSummary.items || cartSummary.items.length === 0) {
      document.getElementById('checkout-empty').style.display = 'block';
      return;
    }

    document.getElementById('checkout-grid').style.display = 'grid';
    renderSummary();
    renderBankOptions();
    await loadPromptPayQr();
    bindEvents();
  }

  function renderSummary() {
    document.getElementById('summary-items').innerHTML = cartSummary.items
      .map(
        (item) => `
        <div style="display:flex;justify-content:space-between;gap:10px;font-size:0.9rem;border-bottom:1px solid var(--border);padding-bottom:8px;">
          <div>
            <strong>${escapeHtml(item.name)}</strong>
            <div style="font-size:0.8rem;color:var(--muted);">ไซส์ ${escapeHtml(item.size)} • สี ${escapeHtml(item.color)} × ${item.qty}</div>
          </div>
          <strong>${formatTHB(item.lineTotal)}</strong>
        </div>
      `
      )
      .join('');

    document.getElementById('sum-subtotal').textContent = formatTHB(cartSummary.subtotal);
    document.getElementById('sum-shipping').textContent =
      cartSummary.shippingFee === 0 ? 'ฟรี' : formatTHB(cartSummary.shippingFee);
    document.getElementById('sum-total').textContent = formatTHB(cartSummary.total);

    const discRow = document.getElementById('sum-discount-row');
    if (cartSummary.discountAmount > 0) {
      discRow.style.display = 'flex';
      document.getElementById('sum-discount-label').textContent = `ส่วนลดทั้งร้าน (${cartSummary.discountPercent}%)`;
      document.getElementById('sum-discount-val').textContent = `-${formatTHB(cartSummary.discountAmount)}`;
    }
  }

  function renderBankOptions() {
    const banks = storeSettings.bankAccounts || [];
    selectedBankId = banks[0]?.id || null;
    const host = document.getElementById('bank-list');
    host.innerHTML = banks
      .map(
        (b, idx) => `
        <label style="display:flex;justify-content:space-between;align-items:center;gap:10px;padding:10px;border:1px solid var(--border);border-radius:10px;cursor:pointer;">
          <div style="display:flex;align-items:center;gap:10px;">
            <input type="radio" name="bankAccount" value="${escapeHtml(b.id)}" ${idx === 0 ? 'checked' : ''} />
            <div>
              <div style="font-weight:700;font-size:0.9rem;">${escapeHtml(b.bankName)}</div>
              <div style="font-size:0.84rem;color:var(--muted);">${escapeHtml(b.accountNumber)} • ${escapeHtml(b.accountName)}</div>
            </div>
          </div>
          <button type="button" class="btn btn-outline btn-sm" data-copy="${escapeHtml(b.accountNumber)}">คัดลอก</button>
        </label>
      `
      )
      .join('');

    host.querySelectorAll('input[name="bankAccount"]').forEach((r) => {
      r.addEventListener('change', () => {
        selectedBankId = r.value;
      });
    });

    host.querySelectorAll('[data-copy]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        navigator.clipboard?.writeText(btn.dataset.copy);
        showToast(`คัดลอกเลขบัญชี ${btn.dataset.copy} แล้ว`);
      });
    });
  }

  async function loadPromptPayQr() {
    const qrData = await apiFetch('/api/checkout/promptpay-preview', {
      method: 'POST',
      body: JSON.stringify({ amount: cartSummary.total }),
    });
    document.getElementById('promptpay-qr-img').src = qrData.qrDataUrl;
    document.getElementById('promptpay-meta').innerHTML = `
      <div>ผู้รับเงิน: <strong>${escapeHtml(qrData.promptpayName)}</strong></div>
      <div>พร้อมเพย์: <strong>${escapeHtml(qrData.promptpayId)}</strong> • ยอดชำระ: <strong>${formatTHB(qrData.amount)}</strong></div>
    `;
  }

  function bindEvents() {
    document.querySelectorAll('.payment-option').forEach((opt) => {
      opt.addEventListener('click', () => {
        document.querySelectorAll('.payment-option').forEach((o) => o.classList.remove('active'));
        opt.classList.add('active');
        paymentMethod = opt.dataset.method;
        document.getElementById('promptpay-panel').style.display =
          paymentMethod === 'promptpay' ? 'block' : 'none';
        document.getElementById('bank-panel').style.display =
          paymentMethod === 'bank_transfer' ? 'block' : 'none';
      });
    });

    document.getElementById('slip-input').addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) {
        slipImageDataUrl = null;
        document.getElementById('slip-preview').style.display = 'none';
        return;
      }
      if (file.size > 2 * 1024 * 1024) {
        showToast('ไฟล์รูปสลิปต้องมีขนาดไม่เกิน 2MB', true);
        e.target.value = '';
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        slipImageDataUrl = String(reader.result);
        const img = document.getElementById('slip-preview');
        img.src = slipImageDataUrl;
        img.style.display = 'inline-block';
      };
      reader.readAsDataURL(file);
    });

    document
      .getElementById('place-order-paid-btn')
      .addEventListener('click', () => submitOrder(true));
    document
      .getElementById('place-order-pending-btn')
      .addEventListener('click', () => submitOrder(false));
  }

  async function submitOrder(confirmSimulatedPayment) {
    const customerName = document.getElementById('ship-name').value.trim();
    const phone = document.getElementById('ship-phone').value.trim();
    const address = document.getElementById('ship-address').value.trim();
    const note = document.getElementById('ship-note').value.trim();
    const transferRef =
      paymentMethod === 'promptpay'
        ? document.getElementById('pp-ref').value.trim()
        : document.getElementById('bank-ref').value.trim();

    try {
      const res = await apiFetch('/api/orders', {
        method: 'POST',
        body: JSON.stringify({
          customerName,
          phone,
          address,
          note,
          paymentMethod,
          bankAccountId: selectedBankId,
          transferRef,
          slipImage: slipImageDataUrl,
          confirmSimulatedPayment,
        }),
      });

      document.getElementById('checkout-grid').style.display = 'none';
      const successBox = document.getElementById('order-success');
      successBox.style.display = 'block';
      document.getElementById('receipt-order-no').textContent = `เลขที่คำสั่งซื้อ: ${res.order.orderNo} • ยอดสุทธิ ${formatTHB(res.order.total)}`;
      document.getElementById('receipt-status-text').textContent =
        res.order.paymentStatus === 'paid'
          ? 'สถานะ: ชำระเงินสำเร็จ (จำลอง) — ร้านค้ากำลังเตรียมจัดส่งสินค้า'
          : 'สถานะ: รอแอดมินตรวจสอบยอดเงิน/สลิป';

      if (res.qr?.qrDataUrl) {
        document.getElementById('receipt-qr-wrap').style.display = 'block';
        document.getElementById('receipt-qr-img').src = res.qr.qrDataUrl;
      }
      document.getElementById('nav-cart-count').textContent = '0';
      showToast('สั่งซื้อสินค้าเรียบร้อยแล้ว');
    } catch (err) {
      showToast(err.message, true);
    }
  }

  init().catch((err) => showToast(err.message, true));
})();
