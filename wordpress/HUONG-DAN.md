# Hướng dẫn đưa Demo 2 lên WordPress (theme Flatsome)

Thư mục này có 3 file tách riêng từ `demo2.html`:

| File | Nội dung | Đưa vào đâu |
|---|---|---|
| `chuong-tien.html` | Toàn bộ khung HTML, bọc trong `<div id="ctg">…</div>` | Block "Custom HTML" / phần tử UX Builder "HTML" |
| `chuong-tien.css` | Toàn bộ style, **mọi selector đều scope theo `#ctg`** | Theme Options → Custom CSS (hoặc plugin CSS/JS) |
| `chuong-tien.js` | Toàn bộ animation/tương tác, chỉ chạy khi tìm thấy `#ctg` | Theme Options → Custom JS, hoặc enqueue ở footer |

Vì mọi CSS đều bắt đầu bằng `#ctg`, nó sẽ **không đè lên style của Flatsome** (nút, form, menu, footer... của theme vẫn giữ nguyên). Ngược lại, CSS/JS của Flatsome cũng không phá layout của khối demo.

---

## Bước 1 — Nạp 2 font Google (Fraunces + Space Grotesk)

Chọn 1 trong 3 cách:

**Cách A (khuyến khích) — plugin "Insert Headers and Footers" hoặc tương tự:**
Dán đoạn sau vào phần `<head>`:
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,600;0,9..144,700;1,9..144,500&display=swap" rel="stylesheet">
```

**Cách B — thêm vào `functions.php` của child theme Flatsome (an toàn nhất, không mất khi update theme):**
```php
add_action('wp_enqueue_scripts', function () {
    wp_enqueue_style('ctg-fonts', 'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,600;0,9..144,700;1,9..144,500&display=swap', [], null);
    wp_enqueue_style('ctg-style', get_stylesheet_directory_uri() . '/chuong-tien.css', [], '1.0');
    wp_enqueue_script('ctg-script', get_stylesheet_directory_uri() . '/chuong-tien.js', [], '1.0', true);
});
```
Nếu dùng cách B, upload `chuong-tien.css` và `chuong-tien.js` vào thư mục child theme rồi bỏ qua Bước 2 và 3 bên dưới (đã enqueue sẵn).

**Cách C — nhanh nhất để test:** dùng plugin **"Simple Custom CSS and JS"** (miễn phí trên WordPress.org) — cho phép dán riêng CSS/JS mà không đụng file theme, có tuỳ chọn tải ở `<head>` hay footer.

---

## Bước 2 — Nạp CSS

- Vào **Flatsome → Theme Options → Advanced → Custom CSS**, dán toàn bộ nội dung `chuong-tien.css` vào ô đó. (Nếu Flatsome giới hạn dung lượng ô này, dùng plugin ở Cách C thay thế.)

---

## Bước 3 — Nạp JS

- Vào plugin **Simple Custom CSS and JS → Add New**, chọn loại **JS**, vị trí **Footer** (quan trọng — phải là footer để đảm bảo DOM đã tồn tại), dán nội dung `chuong-tien.js`.
- JS đã tự bọc trong `DOMContentLoaded` và tự kiểm tra `#ctg` có tồn tại hay không nên **an toàn tuyệt đối** — không lỗi console dù bạn nạp trên trang không có khối demo.

---

## Bước 4 — Tạo trang và dán HTML

1. Vào **Trang → Thêm mới**, đặt tên (VD: "Trang chủ").
2. **Quan trọng:** Chọn template **"Blank" / "Full Width"** ở phần Page Attributes hoặc UX Builder settings, vì demo này tự có header/footer/nút cuộn riêng — nếu để template thường, bạn sẽ bị **2 header chồng nhau** (header Flatsome + header `#hd` của demo).
3. Mở **UX Builder**, thêm phần tử **"HTML"** (Text/HTML block), dán toàn bộ nội dung `chuong-tien.html` vào đó.
4. Publish và xem thử.

### Nếu muốn giữ header/footer của Flatsome (không dùng header riêng của demo)

Mở `chuong-tien.html`, xoá 3 khối sau (đã có chú thích sẵn trong file):
- `<header id="hd">...</header>`
- `<div class="m-nav" id="mNav">...</div>`
- `<footer class="foot2">...</footer>`

Khi đó dùng template trang bình thường (có header/footer Flatsome). Lưu ý: các mục menu như "Bộ sưu tập", "Dự án"... trỏ tới `#bo-suu-tap`, `#du-an` là anchor trong cùng trang — nếu muốn menu chính của Flatsome cũng nhảy tới các section này, thêm menu item dạng "Custom Link" với đường dẫn `/ten-trang/#bo-suu-tap`.

---

## Bước 5 — Nối form liên hệ với backend thật

Form trong demo (`id="qform"`) hiện chỉ đổi chữ nút khi bấm gửi (giao diện thôi, **không gửi email**). Để nhận yêu cầu báo giá thật:

1. Cài plugin **Contact Form 7** hoặc **WPForms**.
2. Tạo form với các trường tương ứng: Họ tên, Số điện thoại, Hạng mục quan tâm (select), Mô tả công trình.
3. Trong `chuong-tien.html`, thay toàn bộ khối:
   ```html
   <form id="qform"> ... </form>
   ```
   bằng shortcode plugin, ví dụ:
   ```html
   [contact-form-7 id="123" title="Form báo giá"]
   ```
4. Có thể giữ nguyên class `.fg`, `.fg-row`, `.pill` trong CSS để style lại các input của CF7/WPForms cho đồng bộ giao diện (thêm CSS override nếu cần vì mỗi plugin render markup khác nhau).
5. Sau khi thay bằng plugin form thật, phần JS xử lý `#qform` trong `chuong-tien.js` sẽ tự động không chạy (vì không tìm thấy `#qform` nữa) — không cần xoá gì thêm.

---

## Câu hỏi thường gặp

**Q: Trang bị giật/nhảy layout khi mới load (do preloader)?**
A: Đây là hiệu ứng cố ý — preloader (`#loader`) che toàn màn hình rồi "mở rèm" sau ~1–2 giây. Nếu không muốn preloader, xoá khối `<div id="loader">...</div>` trong HTML và đoạn IIFE "Preloader" đầu tiên trong JS — khi đó cần thêm dòng `root.classList.add('ready')` ngay sau `document.addEventListener('DOMContentLoaded', ...)` để các hiệu ứng hero vẫn hiện ra bình thường.

**Q: Muốn đổi màu chủ đạo `#7cc281`?**
A: Chỉ cần sửa các biến ở đầu `chuong-tien.css`, trong khối `#ctg{ --ctg-green:#7cc281; ... }`. Toàn bộ trang sẽ đổi theo vì mọi nơi đều dùng `var(--ctg-green)`.

**Q: Ảnh đá trong demo là ảnh thật hay giả lập?**
A: Toàn bộ mảng màu đá (mặt bếp, thẻ sản phẩm, dự án...) là gradient CSS + nhiễu SVG (`.gr`, `.fleck`) để không phụ thuộc ảnh ngoài. Khi lên thật, bạn nên thay các `<div class="fill f-black">` v.v. bằng ảnh thật của xưởng: đổi `<div class="fill f-black fleck">` thành `<img src="..." class="fill">` và style `object-fit:cover;width:100%;height:100%` (thêm 1 dòng CSS nhỏ), hoặc set `background-image` qua `style=""` trực tiếp trên thẻ đó.

**Q: Có xung đột jQuery/Flatsome không?**
A: Không — JS demo viết bằng JavaScript thuần (vanilla), không dùng jQuery, không định nghĩa biến global nào ngoài việc lắng nghe sự kiện trong phạm vi `#ctg`.

**Q: Dán CSS vào WPCode (hoặc plugin custom CSS/JS khác) bị lỗi trang trắng / "HTTP ERROR 406" khi bấm Save?**
A: Đây là do **tường lửa/WAF của hosting** (ModSecurity, Imunify360... — rất phổ biến ở hosting dùng chung) chặn request lưu snippet, **không phải lỗi cú pháp CSS**. Bản CSS hiện tại (từ bản cập nhật gần nhất) đã encode toàn bộ texture đá granite sang base64 thay vì `%3Csvg...`, nên không còn chuỗi nào giống `<svg`/`<filter` để WAF hiểu nhầm là tấn công XSS — nếu bạn tải lại file `chuong-tien.css` mới nhất và dán lại, lỗi 406 này sẽ hết trong đa số trường hợp.

Nếu vẫn còn bị 406:
1. **Cách chắc chắn nhất — không qua ô textarea nữa:** Upload `chuong-tien.css` và `chuong-tien.js` thành file thật vào thư mục child theme (qua File Manager của hosting hoặc FTP), rồi enqueue bằng `functions.php` theo **Cách B** ở Bước 1 phía trên. Cách này trình duyệt tải file trực tiếp (GET tĩnh), không đi qua request lưu snippet nên WAF không soi nội dung.
2. Hoặc thử dán CSS thành nhiều đoạn nhỏ hơn (chia làm 2–3 snippet) để xác định đúng dòng nào bị chặn.
3. Hoặc liên hệ hỗ trợ hosting, nhờ họ kiểm tra **WAF/ModSecurity log** quanh thời điểm bạn bấm Save — họ có thể cho biết rule nào chặn và tạm thời loại trừ (whitelist) cho tài khoản admin của bạn.
