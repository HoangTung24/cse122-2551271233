# Bài 15: Ứng dụng Máy tính bỏ túi đơn giản (Calculator)

## Mô tả

Ứng dụng máy tính bỏ túi giao diện tối (`#111827`) với màn hình LED xanh (`#022c22` / `#4ade80`), hỗ trợ các phép toán `+`, `−`, `×`, `÷`, `%`, dấu ngoặc `( )`, xóa từng ký tự, xóa toàn bộ và nhập trực tiếp từ bàn phím.

## Cấu trúc thư mục

```text
ex15/
├── index.html
├── README.md
├── css/
│   └── style.css
└── js/
    └── script.js
```

## Đặc tả giao diện & Kỹ thuật

- **Giao diện:** Vỏ máy rộng `320px`, nền `#111827`, bo góc `16px`; màn hình 2 dòng (`.expression` và `.result` `34px`) dùng font monospace căn phải.
- **Bàn phím CSS Grid:** 4 cột với phím số `#25313f` (phím `0` chiếm 2 cột `grid-column: span 2`), phím phép toán `#0d6efd`, phím `C` `#dc2626`, phím `=` `#16a34a`.
- **Bộ phân tích biểu thức an toàn:** Tự viết recursive-descent parser trong `js/script.js` (không sử dụng `eval()` hay `new Function()`), đảm bảo đúng thứ tự ưu tiên phép toán và ngoặc.

## Cách chạy

Mở trực tiếp `ex15/index.html` bằng trình duyệt hoặc chạy `npm start` ở thư mục gốc và truy cập `/ex15/`.

## Kiểm thử (Test Cases)

- `12 + 8 × 3` → `36` (đúng thứ tự ưu tiên nhân trước cộng sau).
- `(12 + 8) × 3` → `60` (đúng ưu tiên dấu ngoặc).
- `10 ÷ 0` → hiển thị thông báo `Không thể chia cho 0` thay vì `Infinity`.
- `(5 + 2` → hiển thị lỗi `Thiếu dấu đóng ngoặc`, không văng lỗi console.
- Nhập từ bàn phím (`0–9`, `+`, `-`, `*`, `/`, `Enter`, `Backspace`, `Esc`): hoạt động đồng bộ như nhấn nút.

## Công nghệ sử dụng

- HTML5 (`aria-live`, `aria-label`)
- CSS3 (`:root` variables, CSS Grid, `:focus-visible`)
- JavaScript ES6+ (Recursive-Descent Parser, Event Delegation, Keyboard Events)

## Tác giả

- **HoangTung24** — MSSV `2551271233`
- Repository: https://github.com/HoangTung24/cse122-2551271233
