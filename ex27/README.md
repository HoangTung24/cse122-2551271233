# Bài 27: Trang sản phẩm du lịch với Card, Modal & Accordion

## Mô tả

Trang **Danh lam thắng cảnh** dùng **Bootstrap 6 (`6.0.0-alpha.2`)** kết hợp lưới 3 thẻ điểm đến, hộp thoại `<dialog class="dialog" id="md">` cập nhật tiêu đề và thông tin động theo nút **Chi tiết** được bấm, cùng `<details class="accordion-item" name="ac">` đóng mở độc quyền không cần JavaScript.

## Demo

- GitHub Pages: https://hoangtung24.github.io/cse122-2551271233/ex27/

## Cấu trúc thư mục

```text
ex27/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── 2-son-doong.jpg
    ├── 5-mekong.jpg
    └── 6-phong-nha.jpg
```

## Đặc tả giao diện & Kỹ thuật

- **Lưới thẻ responsive:** `.row.g-7` với `.sm:col-6.lg:col-4` (1 cột `<576px`, 2 cột `>=576px`, 3 cột `>=1024px`).
- **Ảnh thẻ:** `.card-img-top { height: 175px; object-fit: cover; }`, khai báo đủ `width`/`height` gốc và `decoding="async"`.
- **Dialog động (Modal v6):** Lắng nghe `show.bs.dialog` trên `#md`, đọc `event.relatedTarget.dataset.title` và `dataset.info` cập nhật vào `#mdTitle` và `#mdBody`.
- **Accordion thuần HTML:** Hai thẻ `<details class="accordion-item" name="ac">` tự đóng mục còn lại khi mở mục mới (mục 1 mở sẵn với `open`).
- **Dark Mode & Giảm chuyển động:** Hỗ trợ `@media (prefers-color-scheme: dark)` và `@media (prefers-reduced-motion: reduce)`.

## Cách chạy

Mở trực tiếp `ex27/index.html` hoặc chạy `npm start` ở thư mục gốc rồi truy cập `/ex27/`.

## Kiểm thử (Test Cases)

- Bấm **Chi tiết** ở từng thẻ (`Hang Sơn Đoòng`, `Đồng bằng sông Cửu Long`, `Động Phong Nha`): hộp thoại `#md` hiển thị đúng tên và thông tin lịch trình/giá vé tương ứng.
- Bấm `Đóng`, nút `×` hoặc phím `Esc`: hộp thoại đóng mượt.
- Bấm mở `Chi phí dự kiến` trong Accordion: mục `Kinh nghiệm du lịch` tự động thu gọn.

## Công nghệ sử dụng

- HTML5 (`<dialog>`, `<details>`, `<summary>`, `<svg>`)
- Bootstrap 6 (Grid, Card, Dialog, Accordion)
- CSS3 (`:root`, Dark Mode, `prefers-reduced-motion`) & JavaScript ES6 Module

## Tác giả

- **HoangTung24** — MSSV `2551271233`
- Repository: https://github.com/HoangTung24/cse122-2551271233
