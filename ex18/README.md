# Bài 18: Bài viết "Bông điên điển" & Danh sách ẩm thực 2 cột

## Mô tả

Trang bài viết ẩm thực miền Tây giới thiệu món **Bông điên điển – Món ngon mùa nước nổi** kết hợp bố cục lưới 2 cột (`2fr 1fr`), hiệu ứng chữ cái đầu phóng lớn (drop cap) chỉ áp dụng cho đoạn văn đầu tiên, và hộp `<aside>` **Hương vị miền Nam** trình bày danh sách 7 món đặc sản theo 2 cột.

## Demo

- GitHub Pages: https://hoangtung24.github.io/cse122-2551271233/ex18/

## Cấu trúc thư mục

```text
ex18/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── Diendien.jpg
    └── icon_list_c.gif
```

## Đặc tả giao diện & Kỹ thuật

- **Tiêu đề 2 dòng:** `<h1>` (`30px`, đậm, `#e65100`) chứa `<span>` (`display: block; font-size: 0.6em; font-weight: 400`).
- **Lưới bài viết `.cot-bai`:** `display: grid; grid-template-columns: 2fr 1fr; gap: 24px;`.
- **Drop Cap chọn lọc:** `.cot-bai p:first-of-type::first-letter` (`3rem`, `#e65100`, `float: left`) chỉ tác động lên chữ `M` ở đoạn 1.
- **Hộp `<aside>` 2 cột:** Viền `2px solid #2e7d32`, nền `#f4fbf4`, danh sách `<ul>` dùng `columns: 2` và `list-style-image: url("../images/icon_list_c.gif")`.
- **Responsive & Dark Mode:** Chuyển sang 1 cột khi `<= 720px` và hỗ trợ `@media (prefers-color-scheme: dark)`.

## Cách chạy

Mở trực tiếp `ex18/index.html` hoặc chạy `npm start` ở thư mục gốc rồi truy cập `/ex18/`.

## Kiểm thử hiển thị

- Desktop (`> 720px`): Bài viết hiển thị 2 cột (`2fr 1fr`), chữ `M` đầu đoạn 1 phóng lớn (`3rem`), đoạn 2 không bị drop cap, danh sách 7 món chia đều 2 cột.
- Mobile (`<= 720px`): Lưới bài viết và danh sách tự chuyển sang 1 cột gọn gàng, không tràn ngang.

## Công nghệ sử dụng

- HTML5 (`<main>`, `<article>`, `<header>`, `<section>`, `<figure>`, `<aside>`)
- CSS3 (`:root` variables, CSS Grid, `::first-letter`, Multi-column `columns: 2`, Dark Mode)

## Tác giả

- **HoangTung24** — MSSV `2551271233`
- Repository: https://github.com/HoangTung24/cse122-2551271233
