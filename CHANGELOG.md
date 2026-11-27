# Changelog

All notable changes to the **ShopAP** project will be documented in this file.

## [2026-11-27] - ShopAP E-Commerce Implementation
### Added
- **Backend (`Node.js` + `Express`)**:
  - Added `package.json`, `server.js`, `src/app.js`, `src/store.js`, `src/auth.js`, and `src/promptpay.js`.
  - Implemented registration/login with `scrypt` password hashing and HMAC-signed HttpOnly session cookies, plus guest-cart merging on auth.
  - Implemented Admin APIs for inline/modal shirt price & stock editing, bulk price adjustments (% or THB), global discount %, shipping thresholds, PromptPay/bank settings, and order status updates.
  - Implemented Cart and Order APIs with server-side price/shipping calculation, EMVCo PromptPay QR code generation (`qrcode`), and simulated bank transfer with slip preview.
- **Frontend (`public/`)**:
  - Built `index.html` + `js/shop.js` (catalog, filters, size/color picker, slide-over cart drawer).
  - Built `login.html` + `js/auth-page.js` (login & registration tabs with demo credential helpers).
  - Built `checkout.html` + `js/checkout.js` and `orders.html` + `js/orders.js` (PromptPay QR & bank transfer simulation, slip upload, order history).
  - Built `admin.html` + `js/admin.js` (KPI overview, product & bulk pricing editor, store/payment settings, order/slip verification).
  - Added 8 local SVG shirt illustrations under `public/assets/shirts/`.
- **Tests & Hygiene**:
  - Added `tests/api.test.js` covering auth, RBAC, Admin pricing, cart calculation, PromptPay QR checkout, bank transfer checkout, and HTML page serving.
  - Added `.gitignore` to exclude `node_modules/` and runtime `data/store.json`.
  - Updated `README.md` and `CHANGELOG.md`.

## [2026-11-27] - Initial Setup
### Added
- Initialized local repository and connected remote `https://github.com/MrAmong1150/ShopAP.git` (`origin`, branch `main`).
- Added `GEMINI.md` rule to enforce updating `.md` documentation on every change and commit.
- Added `README.md` and `CHANGELOG.md`.
