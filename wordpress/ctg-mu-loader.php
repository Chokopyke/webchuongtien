<?php
/**
 * Plugin Name: Chuong Tien Granite - Custom Assets
 * Description: Nap font, CSS va JS cho trang Chuong Tien Granite (demo 2).
 *              File nay la "mu-plugin" - tu dong chay, KHONG can vao Plugins de kich hoat,
 *              va KHONG can dan noi dung qua bat ky o nhap lieu wp-admin nao (tranh bi WAF/406 chan).
 *
 * Cach dung:
 * 1. Tao thu muc wp-content/mu-plugins/ (neu chua co).
 * 2. Upload 3 file: ctg-mu-loader.php, chuong-tien.css, chuong-tien.js
 *    vao dung thu muc wp-content/mu-plugins/ (ca 3 file nam CUNG cap, khong tao thu muc con).
 * 3. Xong - khong can lam gi them, WordPress tu nap.
 */

add_action('wp_enqueue_scripts', function () {
    $base = plugin_dir_url(__FILE__);
    $dir  = plugin_dir_path(__FILE__);

    // Font Fraunces + Space Grotesk
    wp_enqueue_style(
        'ctg-fonts',
        'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,600;0,9..144,700;1,9..144,500&display=swap',
        [],
        null
    );

    // CSS cua demo (chi anh huong ben trong #ctg, khong dung Flatsome)
    $css_path = $dir . 'chuong-tien.css';
    if (file_exists($css_path)) {
        wp_enqueue_style('ctg-style', $base . 'chuong-tien.css', [], filemtime($css_path));
    }

    // JS cua demo (tu kiem tra #ctg co ton tai truoc khi chay)
    $js_path = $dir . 'chuong-tien.js';
    if (file_exists($js_path)) {
        wp_enqueue_script('ctg-script', $base . 'chuong-tien.js', [], filemtime($js_path), true);
    }
});
