# Bài 25: Trang du lịch với Navbar & Grid

## Mô tả

Trang du lịch **CSE.TLU Travel** dùng **Bootstrap 6 (`6.0.0-alpha.2`)**: thanh điều hướng `navbar` màu xanh có menu dạng **Drawer** trên màn hình nhỏ, khối hero "Khám phá Việt Nam" và lưới 12 cột hiển thị 3 thẻ điểm đến.

## Demo

- GitHub Pages: https://hoangtung24.github.io/cse122-2551271233/ex25/

## Cấu trúc thư mục

```text
ex25/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 3-thac-ban-gioc.jpg
    └── 4-fansipan.jpg
```

## Đặc tả giao diện & Kỹ thuật

- **Bootstrap 6 qua CDN:** `bootstrap.min.css` trong `<head>` và `bootstrap.bundle.min.js` nạp bằng `type="module"` trước `</body>`.
- **Navbar:** `.navbar.lg:navbar-expand.bg-primary` với `data-bs-theme="dark"`; dưới `1024px` nút `.navbar-toggler` mở `<dialog class="drawer drawer-end" id="menu">`.
- **Menu:** `Trang chủ` (`.active`, `aria-current="page"`), `Điểm đến`, `Liên hệ`.
- **Hero:** `.p-7.mb-7.bg-white.rounded-5.shadow-sm`, tiêu đề `.fs-3xl.fw-bold`.
- **Lưới:** `.row.g-7` + 3 cột `.md:col-4`; mỗi thẻ `.card.h-100.shadow-sm` có nút `.btn-outline.theme-primary.btn-sm`.
- **CSS riêng:** `.card-img-top { height: 180px; object-fit: cover; }`, hiệu ứng nhấc thẻ khi hover, `:focus-visible` và `prefers-reduced-motion`.
- **Ảnh:** khai báo `width`/`height` gốc và `decoding="async"` để tránh xô lệch bố cục.

## Cách chạy

Mở `ex25/index.html` bằng trình duyệt (cần Internet để tải Bootstrap CDN) hoặc chạy `npm start` ở thư mục gốc rồi vào `/ex25/`.

## Kiểm thử hiển thị

- `>= 1024px`: menu hiển thị ngang bên phải logo, không có nút hamburger.
- `< 1024px`: hiện nút hamburger; bấm mở Drawer từ phải, bấm nút đóng hoặc phím `Esc` để tắt.
- `>= 768px`: 3 thẻ nằm cùng một hàng, cao bằng nhau; `< 768px`: các thẻ xếp dọc 100%.
- Ảnh thẻ cao đúng `180px`, không méo.

## Công nghệ sử dụng

- HTML5 ngữ nghĩa (`<nav>`, `<main>`, `<header>`, `<section>`, `<article>`, `<footer>`, `<dialog>`)
- Bootstrap 6 (Navbar, Drawer, Grid, Card, Utilities)
- CSS3 (`:root` variables, `object-fit`, `transition`, Media Queries)

## Tác giả

- **HoangTung24** — MSSV `2551271233`
- Repository: https://github.com/HoangTung24/cse122-2551271233
