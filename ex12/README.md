# Bài 12: Ứng dụng In lịch tờ theo Ngày – Tháng – Năm

## Mô tả

Ứng dụng hiển thị tờ lịch dương gồm Năm, Tháng, Ngày, Thứ bằng tiếng Việt, kèm lời chào tự động theo khung giờ trong ngày và biểu mẫu tra cứu bất kỳ ngày nào trong dương lịch không cần tải lại trang.

## Cấu trúc thư mục

```text
ex12/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    └── Nen.gif
```

## Đặc tả giao diện & Kỹ thuật

- **Nền & Khung thẻ:** `body` dùng ảnh nền lặp `images/Nen.gif`; khung `.calendar-card` rộng tối đa `420px`, nền trắng mờ `rgba(255, 255, 255, 0.94)`, bo góc và đổ bóng.
- **Tờ lịch:** Hiển thị 4 dòng căn giữa (Năm `#c62828` `14px`, Tháng `#1565c0` `18px`, Ngày `#c62828` `52px` đậm, Thứ `#1565c0` `18px`).
- **JavaScript:**
  - Dùng `Intl.DateTimeFormat("vi-VN", { weekday: "long" })` để định dạng thứ tiếng Việt.
  - Tính lời chào theo giờ hiện tại (`< 12`: sáng, `12–17`: chiều, `>= 18`: tối).
  - Kiểm tra chặt ngày hợp lệ (chặn ngày không tồn tại như `30/02`, `31/04`, `29/02` năm không nhuận).

## Cách chạy

Mở trực tiếp `ex12/index.html` bằng trình duyệt hoặc chạy `npm start` ở thư mục gốc và truy cập `/ex12/`.

## Kiểm thử (Test Cases)

- Mở trang: tự động hiển thị ngày hôm nay và lời chào đúng buổi hiện tại.
- Nhập `24`, `12`, `2026` → bấm **In lịch**: hiển thị `2026` / `Tháng 12` / `24` / `Thứ Năm`.
- Nhập `29`, `02`, `2024` (năm nhuận): hợp lệ, hiển thị `Thứ Năm`.
- Nhập `29`, `02`, `2025` hoặc `30`, `02`, `2026`: hiện thông báo lỗi, không tự đẩy sang tháng 3.

## Công nghệ sử dụng

- HTML5 (Semantic tags, `aria-live`, `role="alert"`)
- CSS3 (`:root` variables, Flexbox, Media Queries)
- JavaScript ES6+ (`Date`, `Intl.DateTimeFormat`)

## Tác giả

- **HoangTung24** — MSSV `2551271233`
- Repository: https://github.com/HoangTung24/cse122-2551271233
