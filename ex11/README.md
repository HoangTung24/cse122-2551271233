# Bài 11: Thư viện ảnh danh thắng Việt Nam (`figure` / `figcaption`)

## Mô tả

Trang thư viện ảnh giới thiệu 6 danh thắng nổi tiếng của Việt Nam (Vịnh Hạ Long, Hang Sơn Đoòng, Thác Bản Giốc, Đỉnh Fansipan, Đồng bằng sông Cửu Long, Động Phong Nha), sử dụng thẻ ngữ nghĩa `<figure>` và `<figcaption>` trong lưới ảnh responsive.

## Cấu trúc thư mục

```text
ex11/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 2-son-doong.jpg
    ├── 3-thac-ban-gioc.jpg
    ├── 4-fansipan.jpg
    ├── 5-mekong.jpg
    └── 6-phong-nha.jpg
```

## Đặc tả giao diện & Kỹ thuật

- **HTML5 ngữ nghĩa:** Mỗi bức ảnh và chú thích được bọc trong cặp thẻ `<figure>` và `<figcaption>`.
- **Lưới ảnh CSS Grid:** Sắp xếp 6 thẻ ảnh đều nhau với khoảng cách (`gap`) đồng nhất và khung ảnh nhất quán.
- **Tài nguyên ảnh:** Toàn bộ 6 ảnh đặt trong `images/` và tham chiếu bằng đường dẫn tương đối từ `index.html`.

## Cách chạy

Mở trực tiếp `ex11/index.html` bằng trình duyệt hoặc chạy `npm start` tại thư mục gốc rồi truy cập `/ex11/`.

## Kiểm thử hiển thị

- Kiểm tra đủ 6 ảnh danh thắng tải đúng, không bị lỗi đường dẫn.
- Thay đổi kích thước màn hình để kiểm tra lưới ảnh tự co giãn hợp lý giữa desktop, tablet và mobile.

## Công nghệ sử dụng

- HTML5 (`<figure>`, `<figcaption>`)
- CSS3 (CSS Grid, Responsive Layout)

## Tác giả

- **HoangTung24** — MSSV `2551271233`
- Repository: https://github.com/HoangTung24/cse122-2551271233
