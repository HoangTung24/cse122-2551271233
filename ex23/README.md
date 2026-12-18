# Bài 23: Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom

## Mô tả

Trang thư viện ảnh gồm 6 danh thắng Việt Nam trình bày theo lưới 3 cột CSS Grid, tích hợp hiệu ứng phóng to ảnh mượt mà (`scale(1.12)`) nằm gọn trong khung bo góc (`overflow: hidden`) và lớp phủ chú thích gradient dưới đáy ảnh.

## Demo

- GitHub Pages: https://hoangtung24.github.io/cse122-2551271233/ex23/

## Cấu trúc thư mục

```text
ex23/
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

- **Lưới 3 cột:** `grid-template-columns: repeat(3, 1fr); gap: 20px;`, tự chuyển 2 cột (`<= 860px`) và 1 cột (`<= 560px`).
- **Thẻ ảnh `.o-anh`:** `border-radius: 12px`, `overflow: hidden`, `box-shadow`, hỗ trợ cả chuột (`:hover`) và bàn phím (`tabindex="0"` + `:focus-visible`).
- **Hiệu ứng Hover Zoom:** `.o-anh:hover img { transform: scale(1.12); }` với `height: 180px`, `object-fit: cover` và khai báo đầy đủ `width`/`height` gốc cho cả 6 ảnh.
- **Lớp phủ `.lop-phu`:** `position: absolute` ở đáy ảnh với `linear-gradient` trong suốt → tối, chữ trắng rõ nét.

## Cách chạy

Mở trực tiếp `ex23/index.html` hoặc chạy `npm start` ở thư mục gốc rồi truy cập `/ex23/`.

## Kiểm thử hiển thị

- Rê chuột (hoặc `Tab`) vào từng ảnh: ảnh phóng to `1.12x` mượt mà, không tràn ra ngoài khung bo góc `12px`.
- Co giãn trình duyệt xuống `<= 860px` và `<= 560px`: lưới chuyển 2 cột → 1 cột đều đẹp.

## Công nghệ sử dụng

- HTML5 (`<main>`, `<header>`, `<section>`, `<figure>`, `<figcaption>`)
- CSS3 (`:root` variables, CSS Grid, `transform: scale`, `linear-gradient`, Dark Mode)

## Tác giả

- **HoangTung24** — MSSV `2551271233`
- Repository: https://github.com/HoangTung24/cse122-2551271233
