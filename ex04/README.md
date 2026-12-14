# Bài 04: Trang giới thiệu thành phố Đà Nẵng

## Mô tả

Trang chuyên đề giới thiệu thành phố Đà Nẵng gồm ảnh banner đầu trang, tiêu đề phụ nổi bật và đoạn văn có chữ cái mở đầu phóng lớn (drop cap) theo phong cách báo chí.

## Cấu trúc thư mục

```text
ex04/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    └── da-nang.jpg
```

## Đặc tả giao diện & Kỹ thuật

- **Ảnh banner:** Sử dụng `images/da-nang.jpg` làm ảnh tiêu đề đầu bài với kích thước cân đối.
- **Hiệu ứng chữ báo chí:** Áp dụng pseudo-element `::first-letter` tạo chữ cái đầu đoạn nổi bật.
- **Tổ chức thư mục:** Đặt trọn vẹn trong `ex04/` với đường dẫn tương đối tới `css/style.css` và `images/da-nang.jpg`.

## Cách chạy

Mở trực tiếp `ex04/index.html` bằng trình duyệt hoặc chạy `npm start` tại thư mục gốc rồi truy cập `/ex04/`.

## Kiểm thử hiển thị

- Ảnh banner hiển thị đầy đủ, không bị kéo giãn bất thường.
- Chữ cái drop cap căn gọn đầu đoạn văn, không che chữ các dòng kế tiếp.

## Công nghệ sử dụng

- HTML5
- CSS3 (`::first-letter`, Box Model)

## Tác giả

- **HoangTung24** — MSSV `2551271233`
- Repository: https://github.com/HoangTung24/cse122-2551271233
