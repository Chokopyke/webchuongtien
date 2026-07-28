# Chương Tiến Granite — Website Demo

Bản demo trang chủ cho website **Chương Tiến Granite** — chuyên cung cấp & lắp đặt công trình đá granite tự nhiên.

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
