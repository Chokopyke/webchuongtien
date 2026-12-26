# Chương Tiến Granite — Website Demo

Các bản demo trang chủ cho website **Chương Tiến Granite** — chuyên cung cấp & lắp đặt công trình đá granite tự nhiên.

| File | Phong cách |
|---|---|
| `index.html` | Demo 1 — Luxury tối, serif cổ điển (Playfair Display), hero phiến đá 3D lơ lửng |
| `demo2.html` | Demo 2 — Editorial sáng, typography lớn (Fraunces + Space Grotesk), accordion dịch vụ, carousel kéo tay, slider so sánh đá thô/bóng, thẻ dự án xếp chồng khi cuộn |
| `demo3.html` | Demo 3 — Clean & wow: nền trắng/sáng chủ đạo, bố cục bento grid hiện đại (kiểu SaaS cao cấp), hero với card nổi bồng bềnh, nav dạng pill nổi, viền gradient xoay ở CTA |
| `demo4.html` | Demo 4 – Màn đầu phủ phiến đá thật, phòng thử đá 3D (bản đóng gói một file, đã ngừng phát triển) |
| `docs/` | **Website hiện tại** – 8 trang cho khách chọn đá: 86 mẫu đá, 62 công trình thật, tính diện tích, bảng chọn và soạn tin báo giá. GitHub Pages xuất bản từ thư mục này. Dữ liệu ở `docs/du-lieu.js`, ảnh ở `docs/anh/` |

## Đặc điểm

- **Tone màu chủ đạo:** `#7cc281` (xanh lá sage) phối cùng xanh đậm charcoal `#0e1511`, kem `#fbfcfa` và các sắc độ xanh đậm nhạt.
- **Single-file:** toàn bộ HTML / CSS / JS nằm trong `index.html`, không phụ thuộc ảnh ngoài — texture đá granite được tạo bằng SVG noise filter.
- **Font:** Playfair Display (tiêu đề) + Be Vietnam Pro (nội dung) qua Google Fonts, có fallback hệ thống.

## Animation & trải nghiệm

- Preloader với logo reveal + progress bar
- Hero: chữ trượt lên từng dòng, gạch chân vẽ tay (SVG draw), phiến đá 3D lơ lửng + parallax theo chuột
- Con trỏ tuỳ biến (dot + ring)
- Header ẩn/hiện thông minh khi cuộn, đổi nền glassmorphism
- Marquee chạy chữ nghiêng, scroll-reveal toàn trang (IntersectionObserver)
- Bộ đếm số liệu (count-up), tilt 3D trên thẻ sản phẩm, spotlight theo chuột trên thẻ dịch vụ
- Slider đánh giá khách hàng tự chạy, timeline quy trình với đường kẻ animate
- Menu mobile full-screen (clip-path circle), nút back-to-top
- Tôn trọng `prefers-reduced-motion`

## Chạy thử

Mở trực tiếp `index.html` trong trình duyệt, hoặc:

```bash
npx serve .
```

## Bản tách cho WordPress / Flatsome

Thư mục [`wordpress/`](wordpress/) chứa Demo 2 được tách thành 3 file riêng (HTML / CSS / JS) để dán vào theme Flatsome:

- `wordpress/chuong-tien.html` — khung HTML, bọc trong `<div id="ctg">`
- `wordpress/chuong-tien.css` — toàn bộ style, mọi selector scope theo `#ctg` để không đè CSS của Flatsome
- `wordpress/chuong-tien.js` — toàn bộ animation, tự kiểm tra `#ctg` tồn tại trước khi chạy
- `wordpress/ctg-mu-loader.php` — mu-plugin nạp font/CSS/JS tự động, upload qua File Manager (né lỗi 406 do WAF chặn khi dán CSS dài vào ô nhập liệu wp-admin)
- `wordpress/HUONG-DAN.md` — hướng dẫn tích hợp từng bước (nạp font, dán CSS/JS, tạo trang, nối form liên hệ với Contact Form 7/WPForms, xử lý lỗi 406)
