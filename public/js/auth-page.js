(async function () {
  const {
    apiFetch,
    getGuestCart,
    clearGuestCart,
    getCurrentUser,
    getCartSummary,
    renderNavbar,
    mountCartDrawer,
    showToast,
  } = window.ShopAP;

  const params = new URLSearchParams(window.location.search);
  const nextUrl = params.get('next') || '';

  const user = await getCurrentUser();
  renderNavbar(user, 'login');
  const cartDrawer = mountCartDrawer(() => null);
  getCartSummary(null).then((s) => cartDrawer.renderDrawerSummary(s)).catch(() => {});
  if (user) {
    window.location.href = nextUrl || (user.role === 'admin' ? '/admin.html' : '/index.html');
    return;
  }

  const errBox = document.getElementById('auth-error');
  const loginForm = document.getElementById('login-form');
  const registerForm = document.getElementById('register-form');

  function showError(msg) {
    errBox.textContent = msg;
    errBox.style.display = 'block';
  }

  function clearError() {
    errBox.style.display = 'none';
  }

  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      clearError();
      const isLogin = btn.dataset.tab === 'login';
      loginForm.style.display = isLogin ? 'block' : 'none';
      registerForm.style.display = isLogin ? 'none' : 'block';
    });
  });

  document.getElementById('fill-customer').addEventListener('click', () => {
    document.querySelector('[data-tab="login"]').click();
    document.getElementById('login-email').value = 'customer@shopap.com';
    document.getElementById('login-password').value = 'Shop@1234';
  });

  document.getElementById('fill-admin').addEventListener('click', () => {
    document.querySelector('[data-tab="login"]').click();
    document.getElementById('login-email').value = 'admin@shopap.com';
    document.getElementById('login-password').value = 'Admin@1234';
  });

  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearError();
    try {
      const data = await apiFetch('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({
          email: document.getElementById('login-email').value.trim(),
          password: document.getElementById('login-password').value,
          guestCart: getGuestCart(),
        }),
      });
      clearGuestCart();
      showToast('เข้าสู่ระบบสำเร็จ');
      window.location.href = nextUrl || (data.user.role === 'admin' ? '/admin.html' : '/index.html');
    } catch (err) {
      showError(err.message);
    }
  });

  registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearError();
    const password = document.getElementById('reg-password').value;
    const confirm = document.getElementById('reg-confirm').value;
    if (password !== confirm) {
      showError('รหัสผ่านและยืนยันรหัสผ่านไม่ตรงกัน');
      return;
    }
    try {
      await apiFetch('/api/auth/register', {
        method: 'POST',
        body: JSON.stringify({
          name: document.getElementById('reg-name').value.trim(),
          email: document.getElementById('reg-email').value.trim(),
          password,
          guestCart: getGuestCart(),
        }),
      });
      clearGuestCart();
      showToast('สมัครสมาชิกสำเร็จ');
      window.location.href = nextUrl || '/index.html';
    } catch (err) {
      showError(err.message);
    }
  });
})();
