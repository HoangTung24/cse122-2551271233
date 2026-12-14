# Bài 13: Đồng hồ số điện tử thời gian thực (`setInterval`)

## Mô tả

Ứng dụng đồng hồ điện tử hiển thị giờ, phút, giây (`HH:MM:SS`) theo thời gian thực bằng bộ ảnh chữ số `00.gif`–`09.gif` kết hợp dấu hai chấm nhấp nháy `haicham.gif` trên khung đen, kèm bảng lời chào theo buổi và ngày hiện tại.

## Cấu trúc thư mục

```text
ex13/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── 00.gif
    ├── 01.gif
    ├── 02.gif
    ├── 03.gif
    ├── 04.gif
    ├── 05.gif
    ├── 06.gif
    ├── 07.gif
    ├── 08.gif
    ├── 09.gif
    └── haicham.gif
```

## Đặc tả giao diện & Kỹ thuật

- **Khung đồng hồ:** Nền đen `#000000`, bo góc, hiển thị 6 ảnh chữ số + 2 ảnh dấu hai chấm có `width="16" height="21"` và `decoding="async"`.
- **Bảng lời chào:** Nền trắng bo góc, chữ đỏ căn giữa (`Chào buổi sáng` / `Chào buổi chiều` / `Chào buổi tối`) và ngày tháng tiếng Việt.
- **JavaScript:** Tách chữ số hàng chục (`Math.floor(n / 10)`) và hàng đơn vị (`n % 10`), gọi cập nhật ngay khi tải trang và lặp mỗi `1000ms` bằng `setInterval` (kèm `clearInterval` khi rời trang).

## Cách chạy

Mở trực tiếp `ex13/index.html` bằng trình duyệt hoặc chạy `npm start` ở thư mục gốc và truy cập `/ex13/`.

## Kiểm thử (Test Cases)

- Mở trang: đồng hồ hiển thị ngay giờ hệ thống mà không bị trễ 1 giây đầu.
- Quan sát 5–10 giây: hàng giây tăng liên tục, chuyển phút/giờ chính xác và dấu hai chấm nhấp nháy đều.
- Kiểm tra lời chào khớp với khung giờ hệ thống (`< 12`, `12–17`, `>= 18`).

## Công nghệ sử dụng

- HTML5 (Semantic tags, `role="timer"`, `aria-live`)
- CSS3 (`:root` variables, Flexbox, `@keyframes`, Media Queries)
- JavaScript ES6+ (`Date`, `setInterval`, `Intl.DateTimeFormat`)

## Tác giả

- **HoangTung24** — MSSV `2551271233`
- Repository: https://github.com/HoangTung24/cse122-2551271233
