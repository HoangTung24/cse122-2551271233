# Bài 17: Kiểm tra dữ liệu biểu mẫu bằng JavaScript (Form Validation)

## Mô tả

Biểu mẫu đăng ký tài khoản gồm 4 trường (`Họ và tên`, `Email`, `Mật khẩu`, `Xác nhận mật khẩu`), thực hiện kiểm tra dữ liệu theo thời gian thực khi người dùng nhập (`input`) và chặn gửi biểu mẫu (`submit`) nếu còn bất kỳ trường nào chưa hợp lệ.

## Cấu trúc thư mục

```text
ex17/
├── index.html
├── README.md
├── css/
│   └── style.css
└── js/
    └── script.js
```

## Đặc tả giao diện & Kỹ thuật

- **Giao diện:** Nền kem ấm `#fff7ed`, thẻ biểu mẫu rộng `560px`, viền `#fed7aa`, nút gửi `#c2410c`.
- **Trạng thái phản hồi trực quan:**
  - Lỗi (`.is-invalid`): viền đỏ `2px solid #dc2626`, nền `#fef2f2`, thông báo `✗ [Lý do lỗi cụ thể]`.
  - Hợp lệ (`.is-valid`): viền xanh `2px solid #16a34a`, nền trắng, thông báo `✓ Hợp lệ`.
- **Tiếp cận (Accessibility):** Gắn `aria-required="true"`, `aria-describedby`, `aria-invalid`, `autocomplete` và tự động đưa focus về ô lỗi đầu tiên khi bấm **Đăng ký**.

## Cách chạy

Mở trực tiếp `ex17/index.html` bằng trình duyệt hoặc chạy `npm start` ở thư mục gốc và truy cập `/ex17/`.

## Kiểm thử (Test Cases)

- **Họ và tên:** Để trống hoặc nhập 1 ký tự → báo `✗ Họ và tên phải có ít nhất 2 ký tự`; nhập `Nguyễn Văn An` → `✓ Hợp lệ`.
- **Email:** Nhập `abc` → `✗ Email không hợp lệ (thiếu ký tự @)`; nhập `abc@tlu` → `✗ Email không hợp lệ (thiếu tên miền)`; nhập `an.nv@tlu.edu.vn` → `✓ Hợp lệ`.
- **Mật khẩu:** Nhập `12345` → `✗ Mật khẩu phải có ít nhất 6 ký tự`; nhập `123456` → `✓ Hợp lệ`.
- **Xác nhận mật khẩu:** Nhập khác mật khẩu gốc → `✗ Mật khẩu xác nhận không khớp`; sửa lại mật khẩu gốc thì tự động kiểm tra lại ô xác nhận.
- **Gửi biểu mẫu:** Khi cả 4 trường hợp lệ và bấm **Đăng ký** → hiển thị thông báo đăng ký thành công.

## Công nghệ sử dụng

- HTML5 Form (`novalidate`, `autocomplete`, ARIA attributes)
- CSS3 (`:root` variables, Media Queries, `:focus-visible`)
- JavaScript ES6+ (Regex, Real-time Validation, Event Listeners)

## Tác giả

- **HoangTung24** — MSSV `2551271233`
- Repository: https://github.com/HoangTung24/cse122-2551271233
