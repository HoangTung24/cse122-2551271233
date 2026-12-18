# Bài 19: Trang địa danh "Mũi Né – Huyền bí và quyến rũ"

## Mô tả

Trang giới thiệu địa danh du lịch **Mũi Né – Huyền bí và quyến rũ** với bố cục 2 cột ảnh trái – chữ phải (`300px 1fr`), tiêu đề màu vàng đồng có hiệu ứng bóng đổ nổi khối kép (`text-shadow`), hộp văn bản viền nét đứt màu cam và nhấn mạnh các từ khóa địa danh.

## Demo

- GitHub Pages: https://hoangtung24.github.io/cse122-2551271233/ex19/

## Cấu trúc thư mục

```text
ex19/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    └── muine.jpg
```

## Đặc tả giao diện & Kỹ thuật

- **Bố cục CSS Grid:** `grid-template-columns: 300px 1fr; gap: 28px;`.
- **Ảnh minh họa:** `images/muine.jpg` (`width="500" height="325"`), bo góc `8px` kèm `box-shadow`.
- **Tiêu đề nổi khối:** Màu `#c9a227`, cỡ `28px`, hiệu ứng `text-shadow` kép tạo chiều sâu.
- **Khung nội dung:** Viền nét đứt `2px dashed #e07b00`, bo góc `8px`, nhấn mạnh từ khóa **Phan Thiết** và **Hòn Rơm** bằng chữ đậm nghiêng màu đỏ cam.
- **Responsive & Dark Mode:** Chuyển sang 1 cột khi `<= 760px` và hỗ trợ `@media (prefers-color-scheme: dark)`.

## Cách chạy

Mở trực tiếp `ex19/index.html` hoặc chạy `npm start` ở thư mục gốc rồi truy cập `/ex19/`.

## Kiểm thử hiển thị

- Desktop (`> 760px`): Ảnh Mũi Né ở cột trái (`300px`), tiêu đề vàng bóng đổ kép và hộp viền nét đứt ở cột phải.
- Mobile (`<= 760px`): Ảnh xếp trên, nội dung xếp dưới, khung viền nét đứt co giãn gọn gàng.

## Công nghệ sử dụng

- HTML5 (`<main>`, `<article>`, `<figure>`, `<section>`, `<header>`)
- CSS3 (`:root` variables, CSS Grid, `text-shadow`, `border-style: dashed`, Dark Mode)

## Tác giả

- **HoangTung24** — MSSV `2551271233`
- Repository: https://github.com/HoangTung24/cse122-2551271233
