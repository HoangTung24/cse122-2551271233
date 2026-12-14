# Bài 14: Trang chuyên đề "6 Kỳ quan thiên nhiên Việt Nam"

## Mô tả

Trang chuyên đề giới thiệu 6 kỳ quan thiên nhiên nổi tiếng của Việt Nam, sử dụng mảng dữ liệu JavaScript trong `js/script.js` để kết xuất động 6 thẻ bài viết vào lưới CSS Grid 3 cột × 2 hàng.

## Cấu trúc thư mục

```text
ex14/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 2-son-doong.jpg
    ├── 3-thac-ban-gioc.jpg
    ├── 4-fansipan.jpg
    ├── 5-mekong.jpg
    └── 6-phong-nha.jpg
```

## Đặc tả giao diện & Kỹ thuật

- **Tiêu đề & Dẫn nhập:** `<header>` nền xanh lá `#2e7d32`, chữ vàng `#ffeb3b`; đoạn dẫn nhập màu `#1b5e20` in nghiêng, ngăn cách bằng viền dưới `#e0e6df`.
- **Lưới CSS Grid:** `repeat(3, 1fr)` trên desktop, tự chuyển 2 cột (`<= 860px`) và 1 cột (`<= 560px`).
- **Kết xuất DOM an toàn:** Dùng `document.createElement`, `textContent` và `DocumentFragment` để tạo 6 thẻ `<article class="wonder-card">` từ mảng dữ liệu `wonders` (không dùng `innerHTML`).

## Cách chạy

Mở trực tiếp `ex14/index.html` bằng trình duyệt hoặc chạy `npm start` ở thư mục gốc và truy cập `/ex14/`.

## Kiểm thử (Test Cases)

- Mở trang: hiển thị đầy đủ 6 thẻ kỳ quan đánh số `1.` đến `6.` cùng 6 ảnh trong `images/`.
- Co giãn cửa sổ trình duyệt: lưới chuyển mượt từ 3 cột → 2 cột → 1 cột, ảnh giữ `height: 150px` và `object-fit: cover`.

## Công nghệ sử dụng

- HTML5 (Semantic tags)
- CSS3 (`:root` variables, CSS Grid, Media Queries)
- JavaScript ES6+ (Array, DOM API, `DocumentFragment`)

## Tác giả

- **HoangTung24** — MSSV `2551271233`
- Repository: https://github.com/HoangTung24/cse122-2551271233
