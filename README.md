# ShopAP — Shirt E-Commerce Web Application

Repository: https://github.com/MrAmong1150/ShopAP.git  
Live Deployment:
- **Production Storefront**: [https://shopap.vercel.app](https://shopap.vercel.app) (หรือ [https://shopap-mr-g11.vercel.app](https://shopap-mr-g11.vercel.app))
- **Admin Dashboard**: [https://shopap-mr-g11.vercel.app/admin.html](https://shopap-mr-g11.vercel.app/admin.html)

> [!NOTE]
> เมื่อเข้าชมผ่านโปรเจกต์ของทีม Vercel หากมีการเปิด Deployment Protection (Vercel Authentication) ไว้ เจ้าของบัญชี (`mramong1150`) สามารถเข้าได้ทันที หรือสามารถตั้งค่าเปิดให้บุคคลทั่วไปเข้าได้โดยไปที่ Vercel Dashboard -> Project `shopap` -> **Settings** -> **Deployment Protection** -> ปิด **Vercel Authentication** ครับ

เว็บขายเสื้อออนไลน์ระบบ Full-Stack ด้วย **Node.js + Express** (รองรับการ Deploy บน **Vercel + Vercel Blob**) พร้อมสินค้าเสื้อ **100 แบบ 100 ราคาไม่ซ้ำกัน**, ระบบสมัครสมาชิก/เข้าสู่ระบบ, หน้าแอดมินปรับแต่งราคาและโปรโมชัน, ตะกร้าสินค้า, และการชำระเงินผ่าน **PromptPay QR Code (จำลอง)** และ **โอนผ่านธนาคาร (จำลอง)**

## Features
- **รองรับการใช้งานบนมือถือเต็มรูปแบบ (Mobile-First & PWA) & Modern UX 10 รูปแบบ**:
  - มี **Mobile Top Header + Hamburger Drawer** และ **Bottom App Navigation Bar** ติดด้านล่างสำหรับสลับหน้า ร้านค้า / โปรโมชัน / ตะกร้า / ออเดอร์ / Admin ได้ด้วยมือเดียว
  - หน้าร้านบนมือถือแสดงสินค้าแบบ **2 คอลัมน์**, แถบหมวดหมู่เลื่อนซ้าย-ขวาได้, **Pull-to-Refresh**, **Swipe Actions** ในตะกร้า (ปัดซ้ายเพื่อบันทึกโปรด/ลบ พร้อมปุ่มปกติ), Quick View แบบ **Bottom Sheet**, Cart Drawer เต็มหน้าจอ (`100dvh`) และรองรับการเพิ่มลงหน้าจอหลัก (PWA Manifest)
  - ครบชุด UX มาตรฐาน: **Instant Toggle** (มีผลทันที), **Loading Button** (หมุน + กันกดซ้ำ), **Optimistic UI** (เปลี่ยนก่อนพังค่อยย้อน), **Undo Toast** (กดเลิกทำแทนถามยืนยัน), **Inline Validation** (เช็กหลังกรอกช่องเสร็จ), **Password Strength Meter** (เช็กความแรงรหัสผ่านสด), **Copy Feedback (`✓ Copied!`)** และ **`:focus-visible` Focus Ring**
- **หน้าร้านขายเสื้อ 100 แบบภาพจริง (`public/index.html`)**: เสื้อเริ่มต้น 100 รุ่นไม่ซ้ำกัน (หมวด `T-Shirt`, `Oversize`, `Polo`, `Shirt`, `Hoodie` หมวดละ 20 รุ่น) ราคาแตกต่างกันทุกตัว (`฿259 – ฿1,890`) พร้อม**รูปถ่ายเสื้อผ้าแฟชั่นจริงความละเอียดสูง 100 รูปไม่ซ้ำกันที่ตรงกับประเภท สี และคำอธิบายของแต่ละรุ่น**, **Quick View Modal** (ดูภาพใหญ่ เลือกไซส์ และจำนวน), **Wishlist รายการโปรด ❤️**, **ตัวกรองเฉพาะสินค้าลดราคา**, แถบ Showcase บน Hero และ **Cart Drawer พร้อมแถบคำนวณส่งฟรี & ช่องกรอกโค้ดส่วนลด**
- **หน้าโปรโมชัน & คูปอง (`public/promotions.html`)**:
  - **Flash Sale Countdown Timer** แบบเรียลไทม์พร้อมรายการเสื้อลดราคาสูงสุด
  - **คลังคูปองส่วนลดแบบตั๋ว (`SHOPAP100`, `NEWLOOK15`, `FREESHIP`, `VIP250`, `LUCKY80`)** กดคัดลอกหรือกดใช้ได้ทันที (คำนวณส่วนลดทั้งใน Cart Drawer และหน้า Checkout จริง)
  - **วงล้อลุ้นคูปองนำโชค (Lucky Wheel Mini-Game)** หมุนสุ่มรับโค้ดส่วนลดที่ใช้งานได้จริง
  - **แถบความคืบหน้าสิทธิ์คุ้มในตะกร้า** และการ์ดช้อปตามหมวดหมู่ยอดฮิต
- **สมัครสมาชิก & เข้าสู่ระบบ (`public/login.html`)**: แฮชรหัสผ่านด้วย `crypto.scryptSync`, Session Cookie แบบ Signed HttpOnly, และรวมสินค้าจากตะกร้า Guest อัตโนมัติเมื่อล็อกอิน
- **ระบบแอดมิน (`public/admin.html`)**:
  - ค้นหาและกรองสินค้าในคลัง แก้ไขราคาขาย ราคาเดิม และสต็อกของเสื้อแต่ละรุ่นแบบ Inline หรือ Modal รวมถึงเพิ่ม/ลบสินค้า
  - **อัปโหลดรูปจริง & ใส่ URL รูปภาพ (Image Upload & Preview)**: รองรับการเลือกไฟล์รูปจากคอม/มือถือ (Base64) หรือกรอก URL รูปภาพจริง พร้อมพรีวิวทันที
  - **แท็บโปรโมชัน & คูปอง**: สร้างคูปองใหม่ (ลดเป็นบาท / % / ส่งฟรี) เปิด/ปิดการใช้งาน และลบคูปอง
  - **ปรับราคาแบบกลุ่ม (Bulk Price Adjustment)** ทั้งร้านหรือรายหมวดหมู่ (เป็น % หรือจำนวนบาท)
  - ตั้งค่าค่าจัดส่ง, ยอดขั้นต่ำส่งฟรี, ส่วนลดทั้งร้าน (%), เบอร์ PromptPay และบัญชีธนาคารรับโอน
  - ตรวจสอบสลิปและอัปเดตสถานะการชำระเงิน/การจัดส่งของลูกค้า
- **ตะกร้า & ชำระเงิน (`public/checkout.html`, `public/orders.html`)**:
  - คำนวณราคา ส่วนลดร้าน **ส่วนลดคูปอง** และค่าส่งจากราคาปัจจุบันบนเซิร์ฟเวอร์
  - สร้าง **PromptPay QR Code (EMVCo)** ตามยอดสุทธิหลังหักคูปอง
  - รองรับการโอนผ่านบัญชีธนาคาร พร้อมแนบรูปสลิป (Base64 Preview) และเลขอ้างอิง
- **Persistence**:
  - รันในเครื่อง: บันทึกลง `data/store.json`
  - บน Vercel: บันทึกถาวรลง **Vercel Blob** (`shopap/store.json` แบบ Private) เมื่อตั้งค่า `BLOB_READ_WRITE_TOKEN`

## Demo Accounts (Seeded automatically)
- **Admin**: `admin@shopap.com` / `Admin@1234`
- **Customer**: `customer@shopap.com` / `Shop@1234`

## Project Structure
- `server.js` — Express entrypoint (รองรับทั้ง `node server.js` และ Vercel Express deployment)
- `src/app.js` — API routes (Auth, Products, Cart, Checkout/Orders, Admin)
- `src/catalog100.js` — ข้อมูลเสื้อ 100 รุ่น 100 ราคาไม่ซ้ำกัน
- `scripts/generate-shirt-svgs.js` — สคริปต์สร้างภาพ SVG ประจำเสื้อทั้ง 100 รุ่น
- `src/store.js` — จัดการข้อมูลและการบันทึกลง `data/store.json` หรือ Vercel Blob
- `src/auth.js` — Password hashing และ Signed cookie session middleware
- `src/promptpay.js` — ตัวสร้าง PromptPay EMVCo QR Payload และ QR Data URL
- `public/` — หน้าเว็บ HTML (`index.html`, `promotions.html`, `login.html`, `checkout.html`, `orders.html`, `admin.html`), CSS, JavaScript และภาพ SVG เสื้อใน `public/assets/shirts/`
- `tests/api.test.js` — Automated API & page tests (ตรวจสอบความครบถ้วนของสินค้า 100 รุ่นและทุก Flow)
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
