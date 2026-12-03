# Điện Lạnh Nhật Phát (`nhatphatcooling.com`)

Website thương hiệu, trưng bày 40+ thiết bị lạnh công nghiệp song ngữ **Việt – Anh (`VI/EN`)**, Giỏ yêu cầu báo giá (**RFQ Cart**), Trang **Nhà máy sản xuất, OEM & Tuyển Đại lý**, Chuyên mục **Tin tức SEO** và **Trang Quản trị Admin tự chủ**.

## 1. Chạy dự án trên máy cá nhân (Local)

```bash
npm install
npm run dev
```

Truy cập:
- Trang chủ Tiếng Việt: `http://localhost:3000/vi`
- Trang chủ Tiếng Anh: `http://localhost:3000/en`
- Trang quản trị Admin: `http://localhost:3000/admin` (Mật khẩu mặc định local: `nhatphat@2026`, thay đổi qua biến môi trường `ADMIN_PASSWORD`).

## 2. Thay thế ảnh sản phẩm tách nền thực tế
- Logo & tiêu đề thư đã được nạp sẵn tại `public/images/brand/logo.jpg` và `public/images/brand/letterhead.jpg`.
- Ảnh từng nhóm sản phẩm nằm tại `public/images/products/` (`upright-inox.jpg`, `counter-inox.jpg`, `counter-glass.jpg`, `saladette.jpg`, `customize-oem.jpg`).
- Bạn có thể thả ảnh riêng cho từng model vào `public/images/products/` (VD: `NP-UF4S128.png`) rồi cập nhật ngay trong **Admin Panel → Sản phẩm → Sửa** hoặc trong `src/data/seed-products.ts`.

## 3. Triển khai Production (Vercel + Supabase + Resend)

1. Tạo project miễn phí tại [Supabase](https://supabase.com), chạy file SQL trong `supabase/schema.sql`.
2. Tạo API Key gửi email tự động tại [Resend](https://resend.com) và xác thực tên miền `nhatphatcooling.com`.
3. Deploy repo lên **Vercel** (hoặc Cloudflare Pages) và cấu hình các biến môi trường theo mẫu `.env.example`:
   - `NEXT_PUBLIC_SITE_URL=https://nhatphatcooling.com`
   - `ADMIN_PASSWORD=...`
   - `ADMIN_SESSION_SECRET=...`
   - `NEXT_PUBLIC_SUPABASE_URL=...`
   - `SUPABASE_SERVICE_ROLE_KEY=...`
   - `RESEND_API_KEY=...`
   - `EMAIL_FROM="Điện Lạnh Nhật Phát <no-reply@nhatphatcooling.com>"`
   - `SALES_NOTIFY_EMAIL=cskh@nhatphatcooling.com`
