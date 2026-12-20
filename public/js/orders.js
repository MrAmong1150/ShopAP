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
    enablePullToRefresh,
  } = window.ShopAP;

  const user = await getCurrentUser();
  if (!user) {
    window.location.href = '/login.html?next=/orders.html';
    return;
  }
  renderNavbar(user, 'orders');
  const cartDrawer = mountCartDrawer(() => user);
  getCartSummary(user).then((s) => cartDrawer.renderDrawerSummary(s)).catch(() => {});

  const paymentLabels = {
    paid: ['ชำระเงินแล้ว', 'badge-success'],
    pending_verification: ['รอตรวจสอบยอด', 'badge-warn'],
    cancelled: ['ยกเลิก', 'badge-danger'],
  };

  const orderLabels = {
    pending: 'รอดำเนินการ',
    preparing: 'กำลังเตรียมจัดส่ง',
    shipped: 'จัดส่งแล้ว',
    completed: 'สำเร็จ',
    cancelled: 'ยกเลิก',
  };

  async function loadOrders() {
    const data = await apiFetch('/api/orders', { method: 'GET' });
    const host = document.getElementById('orders-host');
    const orders = data.orders || [];

    if (orders.length === 0) {
      host.innerHTML = `<div class="card" style="padding:36px;text-align:center;">ยังไม่มีประวัติคำสั่งซื้อ</div>`;
      return;
    }

    host.innerHTML = orders
      .map((o) => {
        const [payText, payCls] = paymentLabels[o.paymentStatus] || [o.paymentStatus, 'badge-warn'];
        return `
          <article class="card" style="padding:20px;">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;border-bottom:1px solid var(--border);padding-bottom:12px;margin-bottom:12px;">
              <div>
                <strong style="font-size:1.05rem;">${escapeHtml(o.orderNo)}</strong>
                <span style="font-size:0.84rem;color:var(--muted);margin-left:8px;">${new Date(o.createdAt).toLocaleString('th-TH')}</span>
              </div>
              <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
                ${o.couponCode ? `<span class="badge" style="background:var(--violet-soft);color:var(--violet);">🎟️ ${escapeHtml(o.couponCode)}</span>` : ''}
                <span class="badge ${payCls}">${payText}</span>
                <span class="badge badge-category" style="position:static;">${orderLabels[o.orderStatus] || o.orderStatus}</span>
              </div>
            </div>
            <div style="display:grid;gap:8px;margin-bottom:12px;">
              ${o.items
                .map(
                  (it) =>
                    `<div style="display:flex;justify-content:space-between;align-items:center;font-size:0.9rem;gap:10px;">
                      <div style="display:flex;align-items:center;gap:10px;">
                        ${it.image ? `<img src="${escapeHtml(it.image)}" alt="" style="width:36px;height:36px;object-fit:cover;border-radius:7px;background:var(--surface-alt);" onerror="this.onerror=null;this.src='/assets/shirts/ap-${escapeHtml((it.sku || '').slice(-3))}.svg';" />` : ''}
                        <span>${escapeHtml(it.name)} (ไซส์ ${escapeHtml(it.size)} • ${escapeHtml(it.color)}) × ${it.qty}</span>
                      </div>
                      <strong>${formatTHB(it.lineTotal)}</strong>
                    </div>`
                )
                .join('')}
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;border-top:1px solid var(--border);padding-top:12px;">
              <div style="font-size:0.85rem;color:var(--muted);">
                ชำระผ่าน: <strong>${o.paymentMethod === 'promptpay' ? 'PromptPay QR' : 'โอนผ่านธนาคาร'}</strong>
                ${o.transferRef ? ` • Ref: ${escapeHtml(o.transferRef)}` : ''}
                ${o.couponDiscountAmount > 0 ? ` • ส่วนลดคูปอง -${formatTHB(o.couponDiscountAmount)}` : ''}
              </div>
              <div style="display:flex;align-items:center;gap:10px;">
                <strong style="font-size:1.08rem;">รวมสุทธิ ${formatTHB(o.total)}</strong>
                ${
                  o.paymentStatus === 'pending_verification'
                    ? `<button type="button" class="btn btn-primary btn-sm" data-sim-pay="${escapeHtml(o.id)}">ยืนยันชำระเงิน (จำลอง)</button>`
                    : ''
                }
              </div>
            </div>
          </article>
        `;
      })
      .join('');

    host.querySelectorAll('[data-sim-pay]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        await withButtonLoading(btn, async () => {
          await apiFetch(`/api/orders/${btn.dataset.simPay}/confirm-payment`, {
            method: 'POST',
            body: JSON.stringify({ confirmSimulatedPayment: true }),
          });
          showToast('อัปเดตการชำระเงินสำเร็จ');
          await loadOrders();
        });
      });
    });
  }

  enablePullToRefresh(async () => {
    await loadOrders();
    showToast('อัปเดตสถานะคำสั่งซื้อล่าสุดแล้ว');
  });

  loadOrders().catch((err) => showToast(err.message, true));
})();
