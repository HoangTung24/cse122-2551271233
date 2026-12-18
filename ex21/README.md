# Bài 21: Bố cục cổng thông tin 4 vùng với CSS Grid Areas

## Mô tả

Trang cổng thông tin **Hệ thống bài tập Lập trình Web** gồm 4 vùng (`banner`, `menu`, `main`, `qc`) được dựng hoàn toàn bằng `grid-template-areas` để thay thế thẻ `<frameset>` cũ, kèm khả năng tự thu gọn về 1 cột trên thiết bị di động.

## Demo

- GitHub Pages: https://hoangtung24.github.io/cse122-2551271233/ex21/

## Cấu trúc thư mục

```text
ex21/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── LogoTT.gif
    ├── Nen6.GIF
    ├── Nen_banner.jpg
    ├── Qcao01.gif
    └── Qcao02.gif
```

## Đặc tả giao diện & Kỹ thuật

- **CSS Grid Areas:** `grid-template-areas: "banner banner banner" "menu main qc"` với cột `200px 1fr 164px`.
- **Vùng Banner (`banner`):** Phủ 3 cột, nền đỏ `#c62828` kết hợp `images/Nen_banner.jpg`, logo `images/LogoTT.gif` (`96x96`) và tiêu đề trắng.
- **Menu trái (`menu`, `200px`):** Nền chuyển sắc `#c62828 → #8e0000`, 4 liên kết điều hướng nội trang rõ ràng.
- **Nội dung chính (`main`) & Quảng cáo (`qc`):** Tiêu đề đỏ, thanh vàng nhạt 3 mục, khung nội dung mẫu căn giữa và cột phải xếp dọc `Qcao01.gif`, `Qcao02.gif`.
- **Responsive & Dark Mode:** Chuyển thành 1 cột dọc khi `<= 768px` và hỗ trợ `@media (prefers-color-scheme: dark)`.

## Cách chạy

Mở trực tiếp `ex21/index.html` hoặc chạy `npm start` ở thư mục gốc rồi truy cập `/ex21/`.

## Kiểm thử hiển thị

- Desktop (`> 768px`): Hiển thị đủ 4 vùng đúng vị trí banner trên cùng, menu trái `200px`, nội dung chính ở giữa và 2 ảnh quảng cáo bên phải.
- Mobile (`<= 768px`): Các vùng tự xếp dọc `banner → menu → main → qc` không vỡ khung hay tràn ngang.

## Công nghệ sử dụng

- HTML5 (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`)
- CSS3 (`:root` variables, `grid-template-areas`, Flexbox, Media Queries, Dark Mode)

## Tác giả

- **HoangTung24** — MSSV `2551271233`
- Repository: https://github.com/HoangTung24/cse122-2551271233
