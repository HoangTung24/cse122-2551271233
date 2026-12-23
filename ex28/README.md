# Bài 28: Trình chiếu ảnh Carousel & Tabs

## Mô tả

Trang **Khám phá điểm đến** sử dụng **Bootstrap 6 (`6.0.0-alpha.2`)** kết hợp trình chiếu ảnh `.carousel.carousel-overlay` (3 slide danh thắng kèm chú thích bán trong suốt và bộ điều khiển Trước/Chỉ báo/Tiếp) cùng cụm `nav-pills` chuyển đổi 3 tab thông tin (`Giới thiệu`, `Lịch trình`, `Chi phí`).

## Demo

- GitHub Pages: https://hoangtung24.github.io/cse122-2551271233/ex28/

## Cấu trúc thư mục

```text
ex28/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 2-son-doong.jpg
    └── 3-thac-ban-gioc.jpg
```

## Đặc tả giao diện & Kỹ thuật

- **Khung `.container`:** Giới hạn `max-width: 900px` trong `css/style.css`; ảnh slide cao `360px` (`object-fit: cover`), co gọn `240px` trên màn hình `< 576px`.
- **Carousel Bootstrap 6:** `.carousel.carousel-overlay.slide` với `data-bs-autoplay="true"`, nhãn chú thích bằng utility positioning + `bg-black bg-opacity-50`, bộ điều khiển `.carousel-overlay-controls` (Prev → Indicators → Next).
- **Nav Pills & Tabs:** Căn giữa bằng `.d-flex.justify-content-center.mt-9`, dùng `data-bs-toggle="tab"` chuyển 3 panel `#t1`, `#t2`, `#t3` kèm đầy đủ thuộc tính ARIA (`role="tablist"`, `role="tab"`, `role="tabpanel"`).
- **Dark Mode & Giảm chuyển động:** Hỗ trợ `@media (prefers-color-scheme: dark)` và `@media (prefers-reduced-motion: reduce)`.

## Cách chạy

Mở trực tiếp `ex28/index.html` hoặc chạy `npm start` ở thư mục gốc rồi truy cập `/ex28/`.

## Kiểm thử (Test Cases)

- Bấm nút **Tiếp** / **Trước** hoặc 3 chấm chỉ báo: slide chuyển đúng thứ tự 3 danh thắng kèm chữ chú thích tương ứng.
- Bấm lần lượt các tab **Giới thiệu**, **Lịch trình**, **Chi phí**: nội dung trong `.tab-content` đổi mượt, tab đang chọn sáng màu.
- Thu nhỏ màn hình `< 576px`: ảnh slide tự giảm chiều cao `240px`, không tràn ngang.

## Công nghệ sử dụng

- HTML5 ngữ nghĩa & ARIA Tabs
- Bootstrap 6 (Carousel Overlay, Nav Pills, Tabs)
- CSS3 (`:root`, `object-fit`, Dark Mode, Responsive)

## Tác giả

- **HoangTung24** — MSSV `2551271233`
- Repository: https://github.com/HoangTung24/cse122-2551271233
