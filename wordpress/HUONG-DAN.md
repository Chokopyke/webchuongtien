# Hướng dẫn đưa Demo 2 lên WordPress (theme Flatsome)

## ⚠️ Bạn đang bị lỗi 406 khi dán CSS vào WPCode? Đọc mục này trước

Lỗi **"HTTP ERROR 406"** khi bấm Save snippet **không phải do file CSS sai** — đó là do **tường lửa (WAF) của hosting** (ModSecurity/Imunify360, rất phổ biến ở hosting dùng chung tại Việt Nam) chặn request lưu snippet vì nội dung CSS dài, có nhiều `/* comment */` và biến `--ten-bien` trùng cú pháp mà các rule chống SQL-injection/XSS hay bắt nhầm. Việc sửa từng ký tự để né WAF không đáng tin cậy vì không xem được log để biết chính xác rule nào chặn.

**→ Giải pháp chắc chắn: bỏ qua hẳn việc dán vào ô nhập liệu wp-admin.** Dùng cách **"mu-plugin"** ở Bước 0 dưới đây — chỉ cần **upload 3 file có sẵn qua File Manager**, không cần gõ/dán gì vào bất kỳ ô textarea nào của WordPress cả, nên WAF không có cơ hội soi nội dung.

---

## Bước 0 (khuyến khích — làm bước này, bỏ qua Bước 1-3) — Nạp bằng mu-plugin qua File Manager

Thư mục này có sẵn 3 file cho cách này:
- `ctg-mu-loader.php` — file PHP nhỏ, tự động nạp font + CSS + JS, không cần kích hoạt như plugin thường
- `chuong-tien.css`
- `chuong-tien.js`

**Các bước thực hiện:**

1. Đăng nhập **File Manager** trong trang quản trị hosting (hPanel/cPanel/DirectAdmin... tuỳ nhà cung cấp bạn đang dùng).
2. Vào thư mục gốc website, thường là `public_html/wp-content/`.
3. Kiểm tra đã có thư mục `mu-plugins` chưa:
   - **Nếu chưa có** → tạo mới thư mục tên đúng là `mu-plugins` (viết liền, có dấu gạch ngang, không dấu cách).
   - **Nếu đã có** → dùng luôn thư mục đó.
4. Upload cả 3 file (`ctg-mu-loader.php`, `chuong-tien.css`, `chuong-tien.js`) vào **thẳng trong** `wp-content/mu-plugins/` (không tạo thư mục con, 3 file nằm cùng cấp).
5. Xong — **không cần vào Plugins để kích hoạt gì cả**, mu-plugin tự chạy trên toàn bộ site ngay khi upload xong. Mở lại trang chủ để kiểm tra (Ctrl+F5 để xoá cache trình duyệt nếu vẫn thấy giao diện cũ).

> Nếu site đang dùng plugin cache (WP Rocket — thấy có trong danh sách plugin của bạn), vào WP Rocket bấm **"Xoá cache"/Clear Cache** sau khi upload xong để chắc chắn thấy bản mới.

**Vì sao cách này né được lỗi 406:** file được đưa lên server qua giao thức upload file của hosting (File Manager/FTP), hoàn toàn khác với việc gõ nội dung vào ô rồi bấm nút Save trên trang wp-admin (nơi WAF đang chặn). WordPress chỉ đọc file có sẵn trên server để nhúng vào trang — không có request POST nào chứa nội dung CSS/JS đi qua WAF nữa.

**Nếu hosting không cho bạn truy cập File Manager / không có quyền:** dùng **FTP/SFTP** (phần mềm như FileZilla) với thông tin đăng nhập FTP do hosting cấp, thao tác tương tự — kéo thả 3 file vào đúng đường dẫn `wp-content/mu-plugins/`.

---

## Cấu trúc bộ file (nếu không dùng mu-plugin)

| File | Nội dung | Đưa vào đâu |
|---|---|---|
| `chuong-tien.html` | Toàn bộ khung HTML, bọc trong `<div id="ctg">…</div>` | Block "Custom HTML" / phần tử UX Builder "HTML" |
| `chuong-tien.css` | Toàn bộ style, **mọi selector đều scope theo `#ctg`** | Xem Bước 0 ở trên (khuyến khích) |
| `chuong-tien.js` | Toàn bộ animation/tương tác, chỉ chạy khi tìm thấy `#ctg` | Xem Bước 0 ở trên (khuyến khích) |
| `ctg-mu-loader.php` | File nạp tự động cho Bước 0 | `wp-content/mu-plugins/` |

Vì mọi CSS đều bắt đầu bằng `#ctg`, nó sẽ **không đè lên style của Flatsome** (nút, form, menu, footer... của theme vẫn giữ nguyên). Ngược lại, CSS/JS của Flatsome cũng không phá layout của khối demo.

Riêng **phần HTML** (`chuong-tien.html`) vẫn cần dán vào UX Builder như Bước 4 bên dưới — phần này thường không bị 406 vì HTML không có nhiều `/* */`/`--` như CSS, nhưng nếu bạn cũng gặp lỗi tương tự khi dán HTML, xem mục "Câu hỏi thường gặp" cuối trang.

---

## Bước 1 — Nạp 2 font Google (Fraunces + Space Grotesk)

Nếu đã làm Bước 0 (mu-plugin) thì **font đã được nạp sẵn**, bỏ qua bước này.

Nếu không dùng Bước 0, chọn 1 trong 2 cách:

**Cách A — plugin "Insert Headers and Footers" hoặc tương tự:**
Dán đoạn sau vào phần `<head>`:
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,600;0,9..144,700;1,9..144,500&display=swap" rel="stylesheet">
```

**Cách B — thêm vào `functions.php` của child theme Flatsome:**
```php
add_action('wp_enqueue_scripts', function () {
    wp_enqueue_style('ctg-fonts', 'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,600;0,9..144,700;1,9..144,500&display=swap', [], null);
    wp_enqueue_style('ctg-style', get_stylesheet_directory_uri() . '/chuong-tien.css', [], '1.0');
    wp_enqueue_script('ctg-script', get_stylesheet_directory_uri() . '/chuong-tien.js', [], '1.0', true);
});
```
Cách B cũng cần sửa `functions.php` qua File Manager/FTP (không qua ô nhập liệu) nên cũng né được WAF — về bản chất giống Bước 0, chỉ khác là gắn vào child theme thay vì mu-plugins. Nếu dùng cách này, upload `chuong-tien.css`/`chuong-tien.js` vào thư mục child theme và bỏ qua Bước 2, 3 dưới đây.

---

## Bước 2 — Nạp CSS (chỉ cần nếu KHÔNG làm Bước 0)

- Vào **Flatsome → Theme Options → Advanced → Custom CSS**, dán toàn bộ nội dung `chuong-tien.css` vào ô đó.
- ⚠️ Đây chính là kiểu thao tác đã gây lỗi 406 ở WPCode — ô Custom CSS của Flatsome cũng là một form wp-admin nên **có thể bị chặn tương tự**. Nếu gặp lỗi, quay lại dùng **Bước 0**.

---

## Bước 3 — Nạp JS (chỉ cần nếu KHÔNG làm Bước 0)

- Vào plugin **Simple Custom CSS and JS → Add New**, chọn loại **JS**, vị trí **Footer**, dán nội dung `chuong-tien.js`.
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
A: Chỉ cần sửa các biến ở đầu `chuong-tien.css`, trong khối `#ctg{ --ctg-green:#7cc281; ... }`. Toàn bộ trang sẽ đổi theo vì mọi nơi đều dùng `var(--ctg-green)`. Sửa xong upload đè lại file `chuong-tien.css` qua File Manager (nếu dùng Bước 0).

**Q: Ảnh đá trong demo là ảnh thật hay giả lập?**
A: Toàn bộ mảng màu đá (mặt bếp, thẻ sản phẩm, dự án...) là gradient CSS + nhiễu SVG (`.gr`, `.fleck`) để không phụ thuộc ảnh ngoài. Khi lên thật, bạn nên thay các `<div class="fill f-black">` v.v. bằng ảnh thật của xưởng: đổi `<div class="fill f-black fleck">` thành `<img src="..." class="fill">` và style `object-fit:cover;width:100%;height:100%` (thêm 1 dòng CSS nhỏ), hoặc set `background-image` qua `style=""` trực tiếp trên thẻ đó.

**Q: Có xung đột jQuery/Flatsome không?**
A: Không — JS demo viết bằng JavaScript thuần (vanilla), không dùng jQuery, không định nghĩa biến global nào ngoài việc lắng nghe sự kiện trong phạm vi `#ctg`.

**Q: Dán CSS/JS/HTML vào ô nhập liệu wp-admin (WPCode, Theme Options, UX Builder...) bị lỗi trang trắng / "HTTP ERROR 406"?**
A: Dùng **Bước 0 (mu-plugin, upload qua File Manager)** ở đầu trang này — đây là cách duy nhất né được hoàn toàn kiểu lỗi này vì không có nội dung nào đi qua request POST của wp-admin nữa. Nếu **phần HTML** ở Bước 4 (dán vào UX Builder) cũng bị lỗi tương tự, áp dụng cùng nguyên lý: nhờ hosting hỗ trợ nới lỏng WAF cho tài khoản admin, hoặc tạo trang bằng cách khác không qua form dài (ví dụ dùng Custom Fields/ACF để chèn HTML từ 1 file, hoặc nhờ bên hosting bạn dùng kiểm tra WAF log để biết chính xác rule nào chặn và loại trừ).
