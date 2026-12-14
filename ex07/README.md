# Bài 07: Trang chương trình khuyến mãi dầu gội Double Rich

## Mô tả

Trang giới thiệu chương trình khuyến mãi dầu gội Double Rich với thiết kế khung thẻ rộng tối đa `860px`, hệ thống tiêu đề hai tầng (`#c8102e` và `#fbe3e8`), cùng bố cục nội dung 2 cột ngăn cách bằng đường kẻ dọc giữa trang.

## Cấu trúc thư mục

```text
ex07/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    └── DoubleRich.jpg
```

## Đặc tả giao diện & Kỹ thuật

- **Ngữ nghĩa & Tiếp cận:** Dùng `<main>`, `<article>`, `<header>`, `<section>`, `<meta name="description">`, đặt `aria-hidden="true"` cho đường kẻ và ký hiệu trang trí.
- **CSS Variables (`:root`):** Quản lý tập trung các biến màu (`--color-primary`, `--color-primary-light`, `--color-bg`, `--color-surface`, `--color-text`, `--color-border`).
- **Bố cục CSS Grid:** Chia 2 cột bằng `grid-template-columns: 1fr 1px 1fr`, ảnh sản phẩm (`DoubleRich.jpg`) căn nổi góc trên phải cột trái (`float: right`) kèm thuộc tính `width="98" height="122"` và `height: auto`.
- **Responsive:** Tự động chuyển sang bố cục 1 cột và đường kẻ ngang khi màn hình `<= 700px`.

## Cách chạy

Mở trực tiếp `ex07/index.html` bằng trình duyệt hoặc chạy `npm start` ở thư mục gốc và truy cập `/ex07/`.

## Kiểm thử hiển thị

- Desktop (`> 700px`): Hiển thị khung thẻ căn giữa, 2 cột cân đối có vạch ngăn dọc ở giữa, ảnh sản phẩm nổi bên phải cột 1.
- Mobile (`<= 700px`): Nội dung xếp dọc thành 1 cột, vạch ngăn chuyển thành đường kẻ ngang, không tràn ngang.

## Công nghệ sử dụng

- HTML5
- CSS3 (`:root` variables, Flexbox, CSS Grid, Media Queries)

## Tác giả

- **HoangTung24** — MSSV `2551271233`
- Repository: https://github.com/HoangTung24/cse122-2551271233
