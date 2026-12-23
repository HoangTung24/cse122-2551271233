# Bài 30: Bảng điều khiển quản trị Admin Dashboard

## Mô tả

Trang quản trị **CSE.TLU Admin** xây dựng bằng **Bootstrap 6 (`6.0.0-alpha.2`)**, gồm thanh bên cố định `.sidebar` (`230px`, nền `.bg-inverse`), thanh tiêu đề hành động, 4 thẻ KPI kèm thanh tiến độ (`6px`) và bảng danh sách **Tiến độ theo chương**.

## Demo

- GitHub Pages: https://hoangtung24.github.io/cse122-2551271233/ex30/

## Cấu trúc thư mục

```text
ex30/
├── index.html
├── README.md
└── css/
    └── style.css
```

## Đặc tả giao diện & Kỹ thuật

- **Bố cục toàn màn hình:** `.container-fluid.px-0 > .row.g-0.min-vh-100`, thanh bên `.sidebar.bg-inverse.fg-white.p-5` (`width: 230px`) và vùng chính `main.col.p-7`.
- **4 thẻ KPI (`.row.g-5.mb-7`):** 4 cột `.md:col-3` hiển thị `Sinh viên` (`128`, `80%`), `Đã nộp` (`96`, `75%`), `Chưa nộp` (`32`, `25%`), `Điểm TB` (`7.8`, `78%`) với `.progress { --bs-progress-height: 6px; }` và đầy đủ thuộc tính ARIA (`role="progressbar"`, `aria-valuenow`).
- **Tiến độ theo chương:** `.card > .list-group.list-group-flush` với 4 chương và badge `.badge.theme-*`.
- **Responsive & Dark Mode:** Dưới `768px`, sidebar chuyển ngang phía trên và 4 thẻ KPI xếp dọc 1 cột; hỗ trợ `@media (prefers-color-scheme: dark)` và `@media (prefers-reduced-motion: reduce)`.

## Cách chạy

Mở trực tiếp `ex30/index.html` hoặc chạy `npm start` ở thư mục gốc rồi truy cập `/ex30/`.

## Kiểm thử hiển thị

- Desktop (`>= 768px`): Sidebar trái rộng `230px`, 4 thẻ KPI xếp 1 hàng 4 cột, bảng Tiến độ theo chương đầy đủ 4 dòng.
- Mobile (`< 768px`): Sidebar thu gọn thành thanh ngang phía trên, 4 thẻ KPI xếp dọc 1 cột không tràn ngang.

## Công nghệ sử dụng

- HTML5 (`<aside>`, `<nav>`, `<main>`, `<header>`, `<section>`, `<article>`, `<footer>`)
- Bootstrap 6 (Grid, Nav, Card, Progress, List Group, Badges)
- CSS3 (`:root`, `--bs-progress-height`, Dark Mode, Media Queries)

## Tác giả

- **HoangTung24** — MSSV `2551271233`
- Repository: https://github.com/HoangTung24/cse122-2551271233
