# Bài 22: Chuyển đổi giao diện Sáng / Tối với CSS Variables & JS

## Mô tả

Ứng dụng chuyển đổi giao diện Sáng / Tối mượt mà bằng CSS Custom Properties (`:root` và `body.toi`) kết hợp nút gạt dạng viên thuốc (`.cong-gat`) điều khiển bằng JavaScript, tự nhận diện thiết lập hệ thống (`prefers-color-scheme`) và lưu lựa chọn vào `localStorage`.

## Demo

- GitHub Pages: https://hoangtung24.github.io/cse122-2551271233/ex22/

## Cấu trúc thư mục

```text
ex22/
├── index.html
├── README.md
├── css/
│   └── style.css
└── js/
    └── script.js
```

## Đặc tả giao diện & Kỹ thuật

- **CSS Variables:** Khai báo đúng 5 biến màu `--nen`, `--chu`, `--the`, `--vien`, `--nhan` cho chế độ sáng và ghi đè trong `body.toi` (kèm hỗ trợ `@media (prefers-color-scheme: dark)`).
- **Nút gạt `.cong-gat` (`64px × 32px`):** Dùng `<button role="switch" aria-checked="...">` có núm tròn trượt mượt (`transform: translateX(32px)`).
- **JavaScript (`defer`):** Chuyển class `.toi` trên `<body>`, cập nhật `aria-checked`, cập nhật dòng trạng thái chân trang và lưu vào `localStorage`.

## Cách chạy

Mở trực tiếp `ex22/index.html` hoặc chạy `npm start` ở thư mục gốc rồi truy cập `/ex22/`.

## Kiểm thử (Test Cases)

- Nhấn nút gạt `.cong-gat`: nền trang, nền 3 thẻ, viền và màu chữ chuyển mượt giữa Sáng và Tối.
- Tải lại trang (`F5`): giữ nguyên chế độ Sáng/Tối người dùng đã chọn nhờ `localStorage`.
- Điều hướng bàn phím (`Tab` + `Space`/`Enter`): nút gạt có viền `:focus-visible` rõ và hoạt động đầy đủ.

## Công nghệ sử dụng

- HTML5 (`role="switch"`, `aria-checked`, `aria-live`)
- CSS3 (`:root` CSS Variables, `transition`, `@media (prefers-color-scheme: dark)`)
- JavaScript ES6+ (`defer`, `classList.toggle`, `localStorage`, `matchMedia`)

## Tác giả

- **HoangTung24** — MSSV `2551271233`
- Repository: https://github.com/HoangTung24/cse122-2551271233
