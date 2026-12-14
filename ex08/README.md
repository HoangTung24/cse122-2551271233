# Bài 08: Cổng thông tin chuyên mục "Ai? Cái gì? Ở đâu?"

## Mô tả

Trang cổng thông tin tổng hợp nhiều chuyên mục (Ẩm thực, Âm nhạc, Sức khỏe, Du lịch...) với thanh điều hướng liên kết neo (anchor links) giúp di chuyển nhanh đến từng mục bài viết kèm ảnh minh họa.

## Cấu trúc thư mục

```text
ex08/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── Am_thuc.jpg
    ├── comtrua.jpg
    ├── Nhac_dan_ca.jpg
    ├── nhac_thieu_nhi.jpg
    ├── nosmoke.jpg
    ├── Suc_khoe_03.jpg
    └── traucau.jpg
```

## Đặc tả giao diện & Kỹ thuật

- **Điều hướng nội trang:** Thanh menu dùng liên kết neo (`#id`) để nhảy trực tiếp đến từng chuyên mục trên trang.
- **Thẻ tin kèm ảnh:** Mỗi mục bài viết kết hợp hình ảnh trong `images/` với tiêu đề và đoạn tóm tắt ngắn.
- **Bố cục rõ ràng:** Phân chia từng chuyên mục tách biệt, dễ quét thông tin.

## Cách chạy

Mở trực tiếp `ex08/index.html` bằng trình duyệt hoặc chạy `npm start` tại thư mục gốc rồi truy cập `/ex08/`.

## Kiểm thử hiển thị

- Nhấn các mục trên thanh menu để kiểm tra cuộn tới đúng chuyên mục tương ứng.
- Toàn bộ 7 ảnh trong `images/` tải đúng đường dẫn và hiển thị đồng đều.

## Công nghệ sử dụng

- HTML5 (Anchor Navigation)
- CSS3 (Flexbox / Grid, `object-fit`)

## Tác giả

- **HoangTung24** — MSSV `2551271233`
- Repository: https://github.com/HoangTung24/cse122-2551271233
