# ShopAP — Shirt E-Commerce Web Application

Repository: https://github.com/MrAmong1150/ShopAP.git

เว็บขายเสื้อออนไลน์ระบบ Full-Stack ด้วย **Node.js + Express** พร้อมระบบสมัครสมาชิก/เข้าสู่ระบบ, หน้าแอดมินปรับแต่งราคาสินค้าและโปรโมชัน, ระบบตะกร้าสินค้า, และการชำระเงินผ่าน **PromptPay QR Code (จำลอง)** และ **โอนผ่านธนาคาร (จำลอง)**

## Features
- **หน้าร้านขายเสื้อ (`public/index.html`)**: ค้นหา กรองตามหมวดหมู่ (`T-Shirt`, `Oversize`, `Polo`, `Shirt`, `Hoodie`) เรียงราคา เลือกไซส์/สี และเพิ่มลงตะกร้าพร้อม Cart Drawer
- **สมัครสมาชิก & เข้าสู่ระบบ (`public/login.html`)**: แฮชรหัสผ่านด้วย `crypto.scryptSync`, Session Cookie แบบ Signed HttpOnly, และรวมสินค้าจากตะกร้า Guest อัตโนมัติเมื่อล็อกอิน
- **ระบบแอดมิน (`public/admin.html`)**:
  - แก้ไขราคาขาย ราคาเดิม และสต็อกของเสื้อแต่ละรุ่นแบบ Inline หรือ Modal รวมถึงเพิ่ม/ลบสินค้า
  - **ปรับราคาแบบกลุ่ม (Bulk Price Adjustment)** ทั้งร้านหรือรายหมวดหมู่ (เป็น % หรือจำนวนบาท)
  - ตั้งค่าค่าจัดส่ง, ยอดขั้นต่ำส่งฟรี, ส่วนลดทั้งร้าน (%), เบอร์ PromptPay และบัญชีธนาคารรับโอน
  - ตรวจสอบสลิปและอัปเดตสถานะการชำระเงิน/การจัดส่งของลูกค้า
- **ตะกร้า & ชำระเงิน (`public/checkout.html`, `public/orders.html`)**:
  - คำนวณราคา ส่วนลด และค่าส่งจากราคาปัจจุบันบนเซิร์ฟเวอร์
  - สร้าง **PromptPay QR Code (EMVCo)** ตามยอดจริงของคำสั่งซื้อ
  - รองรับการโอนผ่านบัญชีธนาคาร พร้อมแนบรูปสลิป (Base64 Preview) และเลขอ้างอิง

## Demo Accounts (Seeded in `data/store.json`)
- **Admin**: `admin@shopap.com` / `Admin@1234`
- **Customer**: `customer@shopap.com` / `Shop@1234`

## Project Structure
- `server.js` — จุดเริ่มต้นรัน Express server (พอร์ต `3000` หรือ `process.env.PORT`)
- `src/app.js` — API routes (Auth, Products, Cart, Checkout/Orders, Admin)
- `src/store.js` — จัดการข้อมูลและการบันทึกแบบ Atomic ลง `data/store.json`
- `src/auth.js` — Password hashing และ Signed cookie session middleware
- `src/promptpay.js` — ตัวสร้าง PromptPay EMVCo QR Payload และ QR Data URL
- `public/` — หน้าเว็บ HTML, CSS, JavaScript และภาพ SVG เสื้อใน `public/assets/shirts/`
- `tests/api.test.js` — Automated API & page tests
- `GEMINI.md` — กฎการอัปเดต `.md` ทุกครั้งที่มีการแก้ไขงาน

## Getting Started
```powershell
npm.cmd install
npm.cmd start
```
เปิดเบราว์เซอร์ไปที่ `http://localhost:3000`

### Run Tests
```powershell
npm.cmd test
```
