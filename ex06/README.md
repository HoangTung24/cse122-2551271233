# Bài 06: Bảng danh sách "Các món ngon Hà Nội"

## Mô tả

Trang web liệt kê danh sách các món ăn đặc sản Hà Nội dưới dạng bảng HTML có tiêu đề cột và tô màu xen kẽ giữa các hàng, kết hợp ảnh minh họa bên cạnh bảng.

## Cấu trúc thư mục

```text
ex06/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    └── Bat.gif
```

## Đặc tả giao diện & Kỹ thuật

- **Bảng dữ liệu HTML:** Sử dụng `<table>`, `<thead>`, `<tbody>`, `<tr>`, `<th>`, `<td>` với đường viền gọn (`border-collapse: collapse`) và màu nền xen kẽ (`nth-child`).
- **Kết hợp hình ảnh:** Đặt ảnh `images/Bat.gif` song song với bảng danh sách để tăng tính trực quan.
- **Tách biệt CSS:** Định dạng bảng và bố cục hoàn toàn trong `css/style.css`.

## Cách chạy

Mở trực tiếp `ex06/index.html` bằng trình duyệt hoặc chạy `npm start` tại thư mục gốc rồi truy cập `/ex06/`.

## Kiểm thử hiển thị

- Bảng hiển thị đủ các cột STT và Tên món ăn, viền sắc nét và dễ phân biệt từng dòng.
- Hình ảnh và bảng cân đối trên cùng khung nội dung.

## Công nghệ sử dụng

- HTML5 (`<table>`)
- CSS3 (`border-collapse`, `:nth-child`, Flexbox)

## Tác giả

- **HoangTung24** — MSSV `2551271233`
- Repository: https://github.com/HoangTung24/cse122-2551271233
