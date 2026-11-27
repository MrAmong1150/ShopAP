(function () {
  const GUEST_CART_KEY = 'shopap_guest_cart';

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

  async function getCurrentUser() {
    const data = await apiFetch('/api/auth/me', { method: 'GET' });
    return data.user;
  }

  async function getCartSummary(user) {
    if (user) {
      return apiFetch('/api/cart', { method: 'GET' });
    }
    const items = getGuestCart();
    return apiFetch('/api/cart/preview', {
      method: 'POST',
      body: JSON.stringify({ items }),
    });
  }

  async function addToCart(user, { productId, size, color, qty = 1 }) {
    if (user) {
      return apiFetch('/api/cart', {
        method: 'POST',
        body: JSON.stringify({ productId, size, color, qty }),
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
    if (user) {
      return apiFetch(`/api/cart/${encodeURIComponent(itemKey)}`, {
        method: 'PUT',
        body: JSON.stringify({ qty }),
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
    if (user) {
      return apiFetch(`/api/cart/${encodeURIComponent(itemKey)}`, {
        method: 'DELETE',
      });
    }
    const items = getGuestCart().filter((i) => i.itemKey !== itemKey);
    setGuestCart(items);
    return getCartSummary(null);
  }

  function renderNavbar(user, activePath = '') {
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
            ${user ? `<a href="/orders.html" class="nav-link ${activePath === 'orders' ? 'active' : ''}">คำสั่งซื้อของฉัน</a>` : ''}
            ${isAdmin ? `<a href="/admin.html" class="nav-link ${activePath === 'admin' ? 'active' : ''}">หลังบ้าน Admin</a>` : ''}
            <button type="button" id="open-cart-btn" class="btn btn-outline btn-sm cart-btn">
              ตะกร้าสินค้า <span id="nav-cart-count" class="cart-count">0</span>
            </button>
            ${
              user
                ? `<span class="nav-link" style="font-weight:600;">${escapeHtml(user.name)}${isAdmin ? ' (Admin)' : ''}</span>
                   <button type="button" id="logout-btn" class="btn btn-outline btn-sm">ออกจากระบบ</button>`
                : `<a href="/login.html" class="btn btn-primary btn-sm">เข้าสู่ระบบ / สมัครสมาชิก</a>`
            }
          </nav>
        </div>
      </header>
    `;

    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', async () => {
        await apiFetch('/api/auth/logout', { method: 'POST' });
        window.location.href = '/index.html';
      });
    }
  }

  window.ShopAP = {
    formatTHB,
    escapeHtml,
    showToast,
    apiFetch,
    getGuestCart,
    clearGuestCart,
    getCurrentUser,
    getCartSummary,
    addToCart,
    updateCartQty,
    removeFromCart,
    renderNavbar,
  };
})();
