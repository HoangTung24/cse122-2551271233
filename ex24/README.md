# Bài 24: Bảng giá dịch vụ 3 gói chuyên nghiệp (Pricing Table)

## Mô tả

Trang bảng giá 3 gói khoá học (**Starter**, **Pro**, **Team**) xây dựng hoàn toàn bằng CSS thuần (không dùng Bootstrap), nổi bật gói giữa `.plan.hot` bằng viền màu indigo `#4f46e5`, nâng cao `translateY(-10px)` và đổ bóng màu, đồng thời căn đều chiều cao 3 thẻ và hàng nút ở đáy.

## Demo

- GitHub Pages: https://hoangtung24.github.io/cse122-2551271233/ex24/

## Cấu trúc thư mục

```text
ex24/
├── index.html
├── README.md
└── css/
    └── style.css
```

## Đặc tả giao diện & Kỹ thuật

- **CSS thuần 100%:** Không nạp Bootstrap; dùng CSS Grid `repeat(3, 1fr)` kết hợp Flexbox dọc (`flex-direction: column`) và `flex: 1` cho danh sách tính năng để 3 nút luôn thẳng hàng dưới đáy.
- **Gói nổi bật `.plan.hot` (Pro):** Viền `2px solid #4f46e5`, `transform: translateY(-10px)`, bóng `rgba(79, 70, 229, 0.22)`, hiển thị đầy đủ tính năng mới `Bootstrap 6` và nút `Đăng ký ngay` nền `#4f46e5`.
- **Responsive (`<= 768px`) & Dark Mode:** Xếp 1 cột và bỏ `translateY(-10px)` trên màn hình nhỏ (`<= 768px`), kèm `@media (prefers-color-scheme: dark)`.

## Cách chạy

Mở trực tiếp `ex24/index.html` hoặc chạy `npm start` ở thư mục gốc rồi truy cập `/ex24/`.

## Kiểm thử hiển thị

- Desktop (`> 768px`): 3 gói nằm ngang bằng chiều cao, 3 nút (`Bắt đầu`, `Đăng ký ngay`, `Liên hệ`) thẳng hàng đáy, gói **Pro** nhô cao hơn `10px` và có tính năng `Bootstrap 6`.
- Mobile (`<= 768px`): Xếp dọc 1 cột, gói **Pro** không bị đẩy lệch lên trên (`transform: none`).

## Công nghệ sử dụng

- HTML5 (`<main>`, `<header>`, `<section>`, `<article>`)
- CSS3 (`:root` variables, CSS Grid, Flexbox, `transform`, Media Queries, Dark Mode)

## Tác giả

- **HoangTung24** — MSSV `2551271233`
- Repository: https://github.com/HoangTung24/cse122-2551271233
