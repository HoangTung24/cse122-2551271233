# Bài 26: Form đăng ký CLB Lập trình Web với Bootstrap

## Mô tả

Biểu mẫu đăng ký thành viên **Câu lạc bộ Lập trình Web** xây dựng bằng **Bootstrap 6 (`6.0.0-alpha.2`)**, sử dụng lưới form đáp ứng (`.row.g-5`, `.md:col-6`, `.col-12`), kiểm tra hợp lệ `data-bs-validate` kết hợp JavaScript ES6+ hiển thị thông báo kết quả trực tiếp trong `#ketQua`.

## Demo

- GitHub Pages: https://hoangtung24.github.io/cse122-2551271233/ex26/

## Cấu trúc thư mục

```text
ex26/
├── index.html
├── README.md
├── css/
│   └── style.css
└── js/
    └── script.js
```

## Đặc tả giao diện & Kỹ thuật

- **Bootstrap 6 qua CDN:** `bootstrap.min.css` và `bootstrap.bundle.min.js` (`type="module"`), dùng đúng các lớp v6 (`.form-field`, `.radio`, `.check`, `.btn-solid.theme-*`, `.alert.theme-success`, `select.form-control`).
- **Thẻ form `.club-card`:** Căn giữa với `max-width: 720px`, tiêu đề xanh `.bg-success.fg-contrast-success`.
- **JavaScript (`js/script.js` với `defer`):** Chặn `submit`, gọi `form.checkValidity()`, tự focus vào trường lỗi đầu tiên, hiển thị đúng mẫu `Đăng ký thành công: <Họ tên> (<Mã SV> - <Lớp>) | Kỹ năng: <Kỹ năng>`, và ẩn `#ketQua` khi bấm `Nhập lại`.
- **Accessibility & Dark Mode:** Dùng `<fieldset>`/`<legend>`, `autocomplete`, `aria-required="true"`, `aria-live="polite"`, `:focus-visible`, `@media (prefers-color-scheme: dark)` và `prefers-reduced-motion`.

## Cách chạy

Mở trực tiếp `ex26/index.html` hoặc chạy `npm start` ở thư mục gốc rồi truy cập `/ex26/`.

## Kiểm thử (Test Cases)

- Bấm **Đăng ký ngay** khi bỏ trống `Họ và tên` / `Email`: chặn gửi, focus ô lỗi đầu tiên và hiện cảnh báo.
- Nhập đầy đủ thông tin hợp lệ (VD: `Nguyễn Văn A`, `2251172001`, `sv@tlu.edu.vn`, `64KTPM1`, `JavaScript`) → hiện hộp xanh: `Đăng ký thành công: Nguyễn Văn A (2251172001 - 64KTPM1) | Kỹ năng: JavaScript`.
- Bấm **Nhập lại**: xóa trắng form và ẩn `#ketQua` (thêm lại `d-none`).

## Công nghệ sử dụng

- HTML5 Form & Accessibility (`<fieldset>`, `<legend>`, `data-bs-validate`)
- Bootstrap 6 (Grid, Card, Form Controls, Solid Buttons, Alert)
- CSS3 (`:root`, Dark Mode, `:focus-visible`) & JavaScript ES6+ (`defer`, arrow functions)

## Tác giả

- **HoangTung24** — MSSV `2551271233`
- Repository: https://github.com/HoangTung24/cse122-2551271233
