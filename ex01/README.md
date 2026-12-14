# Bài 01: Trang thơ "Bốn mùa"

## Mô tả

Trang web trình bày bài thơ bốn khổ về bốn mùa Xuân – Hạ – Thu – Đông, sử dụng bố cục thẻ căn giữa, kiểu chữ rõ ràng và đường phân cách `<hr>` giữa các khổ thơ.

## Cấu trúc thư mục

```text
ex01/
├── index.html
├── README.md
└── css/
    └── style.css
```

## Đặc tả giao diện & Kỹ thuật

- **Bố cục:** Khung nội dung căn giữa trang bằng Flexbox, phân tách các khổ thơ rõ ràng bằng thẻ `<p>` và `<hr>`.
- **Kiểu chữ & Màu sắc:** Phân biệt sắc thái từng khổ thơ bằng màu chữ và khoảng cách dòng dễ đọc.
- **Tách biệt CSS:** Toàn bộ định dạng được đặt trong `css/style.css` và liên kết qua `<link>` trong `<head>`.

## Cách chạy

Mở trực tiếp `ex01/index.html` bằng trình duyệt hoặc chạy `npm start` tại thư mục gốc rồi truy cập `/ex01/`.

## Kiểm thử hiển thị

- Các khổ thơ hiển thị đầy đủ dấu tiếng Việt (`UTF-8`), căn chỉnh đều và không tràn khung.
- Đường kẻ phân cách giữa các khổ thơ hiển thị gọn gàng trên cả màn hình lớn và nhỏ.

## Công nghệ sử dụng

- HTML5
- CSS3

## Tác giả

- **HoangTung24** — MSSV `2551271233`
- Repository: https://github.com/HoangTung24/cse122-2551271233
