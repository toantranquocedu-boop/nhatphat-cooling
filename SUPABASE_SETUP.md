# HƯỚNG DẪN ĐƯA WEB NHẬT PHÁT LÊN SUPABASE + VERCEL + RESEND (5 PHÚT · 0Đ/THÁNG)

Tài liệu này giúp anh/đội ngũ kỹ thuật chuyển website **Điện Lạnh Nhật Phát (`nhatphatcooling.com`)** từ chế độ test trên máy (`local-json`) sang chạy cơ sở dữ liệu thật trên **Supabase**, hosting trên **Vercel** và gửi email tự động qua **Resend**.

---

## Bước 1 — Tạo Project Supabase miễn phí (không cần gắn thẻ)
1. Truy cập https://supabase.com và đăng nhập bằng GitHub / Google.
2. Bấm **New Project**:
   - **Name:** `nhatphat-cooling`
   - **Database Password:** Tự đặt mật khẩu mạnh và lưu lại.
   - **Region:** Chọn **Southeast Asia (Singapore)** để tốc độ tải tại Việt Nam nhanh nhất.
3. Chờ ~1–2 phút để Supabase khởi tạo xong Project.

---

## Bước 2 — Tạo toàn bộ bảng dữ liệu & kho lưu ảnh (Storage)
1. Trong giao diện Supabase, mở mục **SQL Editor** ở thanh menu trái → bấm **New query**.
2. Mở file [`supabase/schema.sql`](./supabase/schema.sql) trong thư mục dự án, copy **toàn bộ nội dung** và dán vào SQL Editor.
3. Bấm **Run** (hoặc `Ctrl + Enter`).
4. Khi thấy thông báo `Success. No rows returned`, hệ thống đã tạo xong:
   - 5 bảng dữ liệu: `products` (có `is_active` & nhóm tủ bia `beer-cabinet`), `oem_inquiries`, `articles`, `projects`, `site_settings`.
   - 1 kho ảnh public tên **`media`** (cho phép nhân viên tải ảnh JPG/PNG/WebP tối đa 5MB trực tiếp từ `/admin`).

---

## Bước 3 — Lấy URL & Key để kết nối Web
1. Vào **Project Settings** (biểu tượng bánh răng góc dưới trái) → chọn mục **API**.
2. Copy 2 thông số:
   - **Project URL** → điền vào biến `NEXT_PUBLIC_SUPABASE_URL`
   - **service_role** (secret key) → điền vào biến `SUPABASE_SERVICE_ROLE_KEY` *(tuyệt đối chỉ dùng ở server `.env.local` / Vercel, không chia sẻ công khai)*.
3. Nếu chạy test trực tiếp trên máy trước khi đưa lên mạng:
   - Tạo file `.env.local` ở thư mục gốc dự án (copy từ `.env.example`) và dán 2 thông số trên vào.
   - Đổi `ADMIN_PASSWORD` và `ADMIN_SESSION_SECRET` thành chuỗi mật khẩu riêng của công ty.

---

## Bước 4 — Bấm nút "Đồng bộ Supabase" 1 chạm
1. Khởi động lại server web (`npm run build && npm run start`) hoặc mở bản web đã gắn biến môi trường.
2. Vào đường dẫn `/admin` và đăng nhập.
3. Kiểm tra góc trên cùng bên phải hiện:
   - `DB: supabase`
   - `Ảnh: supabase-storage`
4. Bấm nút **"Đồng bộ Supabase"** trên thanh header Admin.
   - Hệ thống sẽ tự động đẩy toàn bộ **52 model sản phẩm**, **6 bài viết SEO**, **4 dự án tiêu biểu** và **Cài đặt chung** lên PostgreSQL trong vòng 2 giây.

---

## Bước 5 — Chống ngủ cho gói Free (Chạy 24/7 quanh năm)
Gói Supabase Free sẽ tạm nghỉ nếu **7 ngày liên tiếp không có ai truy cập**. Để database luôn thức 100%:
1. Dự án đã làm sẵn endpoint nhẹ **`/api/health`** (ví dụ: `https://nhatphatcooling.com/api/health`).
2. Vào https://uptimerobot.com (miễn phí), tạo 1 Monitor kiểu **HTTP(s)** trỏ tới đường dẫn `/api/health` (chọn kiểm tra định kỳ mỗi 60 phút hoặc 24 giờ, hoặc khi khách & nhân viên truy cập web hàng ngày thì DB cũng tự thức liên tục).

---

## Bước 6 — Đưa web lên Vercel & Gắn tên miền khi anh mua xong
1. Đưa mã nguồn lên GitHub → tạo project miễn phí tại https://vercel.com và import repo.
2. Vào **Vercel → Settings → Environment Variables**, dán toàn bộ các biến từ `.env.example`:
   - `NEXT_PUBLIC_SITE_URL=https://<tên-miền-của-anh>`
   - `ADMIN_PASSWORD=<mật-khẩu-mạnh>`
   - `ADMIN_SESSION_SECRET=<chuỗi-ngẫu-nhiên-dài-32+-ký-tự>`
   - `NEXT_PUBLIC_SUPABASE_URL=...`
   - `SUPABASE_SERVICE_ROLE_KEY=...`
   - *(Email Resend)*: Đăng ký miễn phí 3.000 email/tháng tại https://resend.com → xác thực tên miền → điền `RESEND_API_KEY`, `EMAIL_FROM`, `SALES_NOTIFY_EMAIL=cskh@nhatphatcooling.com`.
3. Vào **Vercel → Settings → Domains**, gõ tên miền anh vừa mua và trỏ 2 bản ghi DNS (`A` / `CNAME`) theo hướng dẫn của Vercel → HTTPS tự động kích hoạt trong vài phút.
