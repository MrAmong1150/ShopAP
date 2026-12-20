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
    withButtonLoading,
    attachInlineValidation,
    validateFormFields,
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

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function showError(msg) {
    errBox.textContent = msg;
    errBox.style.display = 'block';
  }

  function clearError() {
    errBox.style.display = 'none';
  }

  // Inline Validation (triggers after field blur / input completion)
  const loginValidators = [
    attachInlineValidation(document.getElementById('login-email'), (v) =>
      !emailRegex.test(String(v || '').trim()) ? 'กรุณากรอกอีเมลให้ถูกต้อง' : ''
    ),
    attachInlineValidation(document.getElementById('login-password'), (v) =>
      String(v || '').length < 1 ? 'กรุณากรอกรหัสผ่าน' : ''
    ),
  ];

  const regPasswordEl = document.getElementById('reg-password');
  const regConfirmEl = document.getElementById('reg-confirm');

  const registerValidators = [
    attachInlineValidation(document.getElementById('reg-name'), (v) =>
      String(v || '').trim().length < 2 ? 'กรุณากรอกชื่ออย่างน้อย 2 ตัวอักษร' : ''
    ),
    attachInlineValidation(document.getElementById('reg-email'), (v) =>
      !emailRegex.test(String(v || '').trim()) ? 'รูปแบบอีเมลไม่ถูกต้อง' : ''
    ),
    attachInlineValidation(regPasswordEl, (v) =>
      String(v || '').length < 6 ? 'รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร' : ''
    ),
    attachInlineValidation(regConfirmEl, (v) =>
      v !== regPasswordEl.value ? 'รหัสผ่านและยืนยันรหัสผ่านไม่ตรงกัน' : ''
    ),
  ];

  // Real-time Password Strength Meter
  const pwWrap = document.getElementById('pw-strength-wrap');
  const pwLabel = document.getElementById('pw-strength-label');
  const chkLen = document.getElementById('pw-chk-len');
  const chkUpper = document.getElementById('pw-chk-upper');
  const chkNum = document.getElementById('pw-chk-num');
  const chkSym = document.getElementById('pw-chk-sym');

  function updatePasswordStrength(pw) {
    if (!pwWrap) return;
    if (!pw) {
      pwWrap.style.display = 'none';
      pwWrap.dataset.level = '0';
      return;
    }
    pwWrap.style.display = 'block';
    const hasLen = pw.length >= 6;
    const hasLong = pw.length >= 10;
    const hasUpper = /[A-Z]/.test(pw);
    const hasNum = /\d/.test(pw);
    const hasSym = /[^A-Za-z0-9]/.test(pw);

    const setChk = (el, ok, label) => {
      if (!el) return;
      el.classList.toggle('ok', ok);
      el.textContent = `${ok ? '✓' : '○'} ${label}`;
    };
    setChk(chkLen, hasLen, '6+ ตัวอักษร');
    setChk(chkUpper, hasUpper, 'ตัวพิมพ์ใหญ่');
    setChk(chkNum, hasNum, 'ตัวเลข');
    setChk(chkSym, hasSym, 'อักขระพิเศษ');

    let score = 0;
    if (hasLen) score += 1;
    if (hasUpper && /[a-z]/.test(pw)) score += 1;
    if (hasNum) score += 1;
    if (hasSym || hasLong) score += 1;
    score = Math.max(1, Math.min(4, score));

    const levels = {
      1: ['อ่อนมาก', '#dc2626'],
      2: ['พอใช้', '#d97706'],
      3: ['ดี', '#0284c7'],
      4: ['แข็งแรงมาก', '#059669'],
    };
    pwWrap.dataset.level = String(score);
    pwLabel.textContent = levels[score][0];
    pwLabel.style.color = levels[score][1];
  }

  regPasswordEl?.addEventListener('input', () => {
    updatePasswordStrength(regPasswordEl.value);
    if (regConfirmEl?.value) {
      regConfirmEl.dispatchEvent(new Event('input'));
    }
  });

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
    validateFormFields(loginValidators);
  });

  document.getElementById('fill-admin').addEventListener('click', () => {
    document.querySelector('[data-tab="login"]').click();
    document.getElementById('login-email').value = 'admin@shopap.com';
    document.getElementById('login-password').value = 'Admin@1234';
    validateFormFields(loginValidators);
  });

  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearError();
    if (!validateFormFields(loginValidators)) return;
    const btn = document.getElementById('login-submit-btn');
    await withButtonLoading(btn, async () => {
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
  });

  registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearError();
    if (!validateFormFields(registerValidators)) return;
    const btn = document.getElementById('register-submit-btn');
    await withButtonLoading(btn, async () => {
      try {
        await apiFetch('/api/auth/register', {
          method: 'POST',
          body: JSON.stringify({
            name: document.getElementById('reg-name').value.trim(),
            email: document.getElementById('reg-email').value.trim(),
            password: regPasswordEl.value,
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
  });
})();
