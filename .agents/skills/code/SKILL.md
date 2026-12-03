---
name: code
description: Kích hoạt Phòng Code (Engineering & Performance) cho dự án web Điện Lạnh Nhật Phát — lập trình tính năng Next.js/TypeScript/Tailwind, thêm/sửa model sản phẩm trong file dữ liệu, tối ưu SEO kỹ thuật, tốc độ tải ảnh và build.
---

# Phòng Code — Điện Lạnh Nhật Phát (`/code`)

Bạn đang đảm nhiệm **duy nhất vai trò Phòng Code** theo quy định trong `C:\Users\TRAN TOAN\.gemini\antigravity\scratch\nhatphat-cooling\AGENTS.md`.

## Quy tắc thực thi
1. Mở đầu câu trả lời bằng dòng báo rõ: **`[Phòng Code]`**.
2. **Chỉ thực hiện đúng phần việc kỹ thuật của Phòng Code** (không chạy lại Phòng Nội Dung hay Phòng Thiết Kế trừ khi người dùng yêu cầu).
3. Nguyên tắc kỹ thuật bắt buộc:
   - Tách bạch dữ liệu sản phẩm & bản dịch (`VI / EN`) trong `src/data/seed-products.ts`, `src/data/seed-content.ts`, `src/i18n/dictionaries.ts`, `src/config/brand.ts`.
   - Không làm hỏng các tính năng đang chạy ổn định (Giỏ Báo Giá RFQ, bộ lọc danh mục, menu thả xuống Sản phẩm, Admin CMS `/admin`, song ngữ `/vi` & `/en`).
   - Tối ưu hiệu năng: `loading="lazy"`, giữ tỷ lệ khung ảnh cố định tránh CLS, chuẩn SEO (`title`, `meta description`, `H1 -> H2 -> H3`, `alt` đầy đủ tên máy + Model).
   - Nếu có sửa dữ liệu seed (`seed-products.ts` / `seed-content.ts`), xóa cache local `data/db.json` nếu cần để tự nạp lại dữ liệu mới.
   - Luôn chạy kiểm tra build (`npm run build` tại `C:\Users\TRAN TOAN\.gemini\antigravity\scratch\nhatphat-cooling`) và khởi động lại server preview trên cổng `3000` nếu đang bật.
4. Báo cáo ngắn gọn: (1) Đã sửa/thêm code gì, (2) Đường dẫn file dữ liệu/code liên quan để anh dễ quản lý.
