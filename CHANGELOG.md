# Changelog

All notable changes to the **ShopAP** project will be documented in this file.

## [2026-11-27] - Live Vercel Deployment & 100-Shirt Catalog Verification
### Added
- **Live Vercel Production Deployment (`shopap-mr-g11.vercel.app`)**:
  - Successfully deployed to Vercel production under team `mr-g11` with aliases `shopap.vercel.app` and `shopap-mr-g11.vercel.app`.
  - Configured `@vercel/blob` storage (`shopap-store`) in `sin1` region for persistent JSON state across serverless invocations.
  - Added live production links and Vercel Authentication guidance to `README.md`.

## [2026-11-27] - 100-Shirt Catalog & Vercel Deployment Prep
### Added
- **100 Unique Shirts Catalog (`src/catalog100.js`, `scripts/generate-shirt-svgs.js`)**:
  - Replaced initial 8-item seed with 100 distinct shirts across 5 categories (`T-Shirt`, `Oversize`, `Polo`, `Shirt`, `Hoodie` — 20 unique styles each), with 100 unique names, SKUs (`AP-TS-001`..`AP-HD-100`), prices (`฿259`–`฿1,890`), descriptions, and 100 generated SVG illustrations (`public/assets/shirts/ap-001.svg`..`ap-100.svg`).
- **Vercel & Cloud Persistence (`@vercel/blob`)**:
  - Updated `server.js` to export the Express `app` cleanly for Vercel and only call `listen()` when run directly.
  - Updated `src/store.js` and `src/app.js` to persist store state to Vercel Blob (`shopap/store.json`, private access) when `BLOB_READ_WRITE_TOKEN` is present, falling back to `/tmp/shopap-store.json` on Vercel or `data/store.json` locally.
  - Added `.vercel` and `.env.local` to `.gitignore`.
- **UI & Test Enhancements**:
  - Added catalog item count indicator in `public/index.html` / `public/js/shop.js`.
  - Added search and category filtering to the Admin product pricing table in `public/admin.html` / `public/js/admin.js`.
  - Updated `tests/api.test.js` to assert 100 unique products, names, SKUs, prices, and images alongside full auth/cart/checkout/admin flows.

## [2026-11-27] - ShopAP E-Commerce Implementation
### Added
- **Backend (`Node.js` + `Express`)**:
  - Added `package.json`, `server.js`, `src/app.js`, `src/store.js`, `src/auth.js`, and `src/promptpay.js`.
  - Implemented registration/login with `scrypt` password hashing and HMAC-signed HttpOnly session cookies, plus guest-cart merging on auth.
  - Implemented Admin APIs for inline/modal shirt price & stock editing, bulk price adjustments (% or THB), global discount %, shipping thresholds, PromptPay/bank settings, and order status updates.
  - Implemented Cart and Order APIs with server-side price/shipping calculation, EMVCo PromptPay QR code generation (`qrcode`), and simulated bank transfer with slip preview.
- **Frontend (`public/`)**:
  - Built `index.html`, `login.html`, `checkout.html`, `orders.html`, and `admin.html` with modular CSS/JS and initial SVG shirt illustrations.
- **Tests & Hygiene**:
  - Added `tests/api.test.js` and `.gitignore`, and updated `README.md` and `CHANGELOG.md`.

## [2026-11-27] - Initial Setup
### Added
- Initialized local repository and connected remote `https://github.com/MrAmong1150/ShopAP.git` (`origin`, branch `main`).
- Added `GEMINI.md` rule to enforce updating `.md` documentation on every change and commit.
- Added `README.md` and `CHANGELOG.md`.
