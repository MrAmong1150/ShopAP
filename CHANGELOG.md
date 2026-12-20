# Changelog

All notable changes to the **ShopAP** project will be documented in this file.

## [2026-12-17] - Full 10-Pattern Interactive UX Upgrade
### Added
- **Toggle (Instant Switch, No Save Button)** (`public/index.html`, `public/admin.html`, `public/js/shop.js`, `public/js/admin.js`, `public/css/styles.css`):
  - Added instant "พร้อมส่ง" (in-stock) toggle switch on storefront toolbar, instant coupon Active/Inactive switch and Hero Featured switch in Admin Dashboard with immediate API persistence.
- **Loading Button (Spinner + Double-Submit Lock)** (`public/js/common.js`, `shop.js`, `auth-page.js`, `checkout.js`, `promotions.js`, `orders.js`, `admin.js`):
  - Added `withButtonLoading()` showing an inline spinner and locking clicks across Add-to-Cart, Coupon Apply/Remove, Login/Register, Place Order, Confirm Payment, and Admin form saves.
- **Optimistic UI with Rollback** (`public/js/common.js`, `public/js/admin.js`):
  - Cart quantity `+/-`, item deletion, Admin coupon/featured toggles, and Admin deletions update UI immediately and roll back cleanly if the API fails.
- **Undo Toast (Replace Confirm Dialogs)** (`public/js/common.js`, `public/js/shop.js`, `public/js/admin.js`, `src/store.js`):
  - Added `onUndo` action button in `showToast()` for restoring removed cart items, removed wishlist items, deleted coupons, and deleted products (preserving custom product IDs on restore).
- **Inline Validation & Password Strength Meter** (`public/login.html`, `public/js/auth-page.js`, `public/js/checkout.js`, `public/js/admin.js`, `public/js/common.js`):
  - Added `attachInlineValidation()` validating on field blur/completion across Login, Register, Checkout shipping fields, and Admin forms, plus a live 4-bar Password Strength Meter on registration.
- **Copy Feedback (`✓ Copied!`)** (`public/js/common.js`, `public/js/promotions.js`, `public/js/checkout.js`):
  - Added `copyWithFeedback()` updating coupon and bank account copy buttons with green checkmark state (`✓ Copied!`).
- **Pull to Refresh & Swipe Actions** (`public/js/common.js`, `public/js/shop.js`, `public/js/promotions.js`, `public/js/orders.js`, `public/js/admin.js`, `public/css/styles.css`):
  - Added mobile pull-to-refresh gesture across Storefront, Promotions, Orders, and Admin, and horizontal swipe actions (`โปรด` / `ลบ`) on Cart Drawer items alongside visible fallback buttons.
- **Accessible `:focus-visible` Ring** (`public/css/styles.css`):
  - Replaced global `outline: none` suppression with clean `:focus-visible` focus rings across buttons, inputs, links, and toggle switches.

## [2026-12-16] - Mobile System, Responsive Overhaul & Catalog Alignment
### Added
- **Mobile Navigation & App-Style Experience (`public/js/common.js`, `public/css/styles.css`)**:
  - Added compact mobile top header with Cart quick button + collapsible Hamburger Menu Drawer (`#mobile-nav-menu`) for viewports `<= 768px`.
  - Added sticky frosted-glass **Mobile Bottom App Bar** (`#mobile-bottom-nav`) with `safe-area-inset-bottom` support for one-thumb access to Storefront, Promotions, Cart Drawer (with live badge), Orders, and Account/Admin.
  - Added **2-Column Mobile Product Grid**, horizontally scrollable category pills and admin tabs, full-width mobile search/sort bar (`16px` inputs to avoid iOS zoom), full-height `100dvh` mobile Cart Drawer, and bottom-sheet Quick View / Admin modals.
  - Made Checkout summary, Promotions Lucky Wheel stage, Coupon grid, and Admin bank-account/coupon/product forms fully responsive without horizontal overflow on narrow mobile screens (`320px`+).
- **PWA Web App Support (`public/manifest.webmanifest`, `public/assets/icon.svg`, all `public/*.html`)**:
  - Added web app manifest, vector app icon, `viewport-fit=cover`, `theme-color`, and `apple-mobile-web-app-capable` metadata across all pages.

### Fixed & Changed
- **100-Shirt Catalog Photo & Metadata Alignment (`src/catalog100.js`, `public/assets/shirts/ap-001.svg`..`ap-100.svg`)**:
  - Replaced duplicate/mismatched Unsplash photo IDs (previously 47 shared URLs) with **100 genuinely unique, visually verified photos** (20 per category: `T-Shirt`, `Oversize`, `Polo`, `Shirt`, `Hoodie`).
  - Aligned every product's English title, single fixed color (`colors: [item.color]`), Thai description, and fallback SVG palette with the actual garment style and color shown in its photo.
- **Removed Interactive Color Picker Buttons (`public/js/shop.js`, `public/js/common.js`, `public/js/promotions.js`)**:
  - Removed color selector buttons (`pick-color` / `qv-color`) from product cards and Quick View modal so each product displays its true single color matching its image without switching variants.
- **Color Swatches (`public/js/common.js`)**:
  - Added `Crimson Red`, `Burnt Orange`, and `Deep Purple` hex mappings to `COLOR_HEX_MAP`.
- **Store Migration v3 (`src/store.js`)**:
  - Added `catalogVersion: 3` migration in `Store.migrateImages()` to update existing local (`data/store.json`) and Vercel Blob (`shopap/store.json`) records with corrected names, categories, single color array, descriptions, SVG paths, and image URLs while preserving custom prices, stock, orders, coupons, and admin-uploaded images.
- **Tests (`tests/api.test.js`)**:
  - Added assertions verifying 100 distinct base image URLs (ignoring query parameters), single color per item, `name` / color consistency, `v1 -> v3` store migration, and absence of color-picker button handlers in `shop.js` / `common.js`.

## [2026-12-03] - Promotions Center, Interactive Coupon System & Major UI Upgrade
### Added
- **Dedicated Promotions Page (`public/promotions.html`, `public/js/promotions.js`)**:
  - Added **Flash Sale Countdown Timer** with live-updating discounted shirt showcase.
  - Added **Ticket-Style Coupon Vault** (`SHOPAP100`, `NEWLOOK15`, `FREESHIP`, `VIP250`, `LUCKY80`) with category filtering, one-click copy, and direct cart application.
  - Added **Interactive Lucky Coupon Wheel** (`<canvas>` spinner) allowing visitors to spin for real usable promo codes.
  - Added **Live Cart Tier Progress Tracker** and **Category Spotlight Cards** with direct deep-links into filtered storefront views.
- **Full-Stack Coupon & Promotions Backend (`src/store.js`, `src/app.js`)**:
  - Added `GET /api/promotions`, `POST /api/cart/coupon`, `POST /api/admin/coupons`, `PATCH /api/admin/coupons/:code`, and `DELETE /api/admin/coupons/:code`.
  - Extended `computeCartSummary`, cart preview, and order creation to validate and persist fixed, percentage (with optional cap), and free-shipping coupons (with non-destructive migration for existing local/Vercel Blob data).
- **Storefront & Design System Upgrade (`public/css/styles.css`, `public/js/common.js`, `public/index.html`, `public/js/shop.js`, `public/checkout.html`, `public/js/checkout.js`, `public/js/orders.js`, `public/admin.html`, `public/js/admin.js`, `public/js/auth-page.js`)**:
  - Upgraded design system with Google Fonts (`Plus Jakarta Sans` + `Noto Sans Thai`), glassmorphic sticky navbar with `HOT` promotion badge, editorial hero with interactive showcase cards, skeleton shimmer loading, floating back-to-top button, and responsive polish.
  - Added **Product Quick-View Modal** with visual color swatches, size chips, and quantity stepper.
  - Added **Wishlist ❤️** bookmarking & filtering, on-sale filtering (`?sale=1`), and URL category filtering (`?cat=...`).
  - Added **Free-Shipping Progress Bar** and interactive **Coupon Input** to the shared Cart Drawer, Checkout Summary (recalculating PromptPay QR totals), Order History badges, and a new **Promotions & Coupons** tab in the Admin Dashboard.
- **Tests & Docs (`tests/api.test.js`, `README.md`, `CHANGELOG.md`)**:
  - Extended automated test suite to verify `/api/promotions`, coupon validation & min-spend checks, coupon order totals, Admin coupon CRUD, and HTTP 200 delivery of `/promotions.html` and `/js/promotions.js`.

## [2026-11-28] - Real High-Resolution Apparel Photos & Admin Image Upload
### Added
- **100 Real Apparel Photos (`src/catalog100.js`, `src/store.js`)**:
  - Replaced SVG placeholder illustrations with 100 verified real fashion apparel photos (High-Resolution Unsplash CDN) categorized by T-Shirt (20), Oversize (20), Polo (20), Shirt (20), and Hoodie (20).
  - Added query parameter indexing (`&shirt=001`..`&shirt=100`) preserving 100% uniqueness in catalog sets.
  - Added migration logic in `Store` to seamlessly migrate existing local and Vercel Blob store records to real apparel photos while preserving admin prices, orders, and user data.
  - Maintained offline/network graceful fallback to generated SVGs via `onerror` on all frontend `<img>` tags.
- **Admin Image Upload & Live Preview (`public/admin.html`, `public/js/admin.js`)**:
  - Replaced hardcoded SVG `<select>` in the Admin Product Modal with a dual-mode image input: custom Image URL or local file upload (`<input type="file">` via `FileReader` Base64) with live thumbnail preview.
- **Visual Styling Enhancements (`public/css/styles.css`)**:
  - Upgraded `.product-thumb` and `.cart-item img` to `object-fit: cover` with rounded borders and subtle hover zoom for a modern boutique look.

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
