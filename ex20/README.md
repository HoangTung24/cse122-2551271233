# Bài 20: Phòng thí nghiệm hiệu ứng ảnh với CSS3 & SVG Filter

## Mô tả

Phòng thí nghiệm tương tác mô phỏng và nâng cấp 13 hiệu ứng ảnh (`Gray`, `Xray`, `Invert`, `FlipH`, `FlipV`, `Glow`, `Shadow`, `Bold Shadow`, `DropShadow`, `Blur`, `Wave`, `Mask`, `Alpha`) bằng CSS3 `filter`, `transform`, và bộ lọc SVG nội tuyến `<filter id="song">`, kèm dòng chữ nghệ thuật ánh kim `Special For You`.

## Demo

- GitHub Pages: https://hoangtung24.github.io/cse122-2551271233/ex20/

## Cấu trúc thư mục

```text
ex20/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    └── hoahong.gif
```

## Đặc tả giao diện & Kỹ thuật

- **Khung hiển thị `.khung-anh`:** Nền tối `#1c2226`, bo góc `12px`, hiển thị `images/hoahong.gif` (`400x400`) cùng chữ `Special For You` dùng `linear-gradient` + `background-clip: text`.
- **Thanh nút `.thanh-nut`:** 13 nút chọn hiệu ứng, mặc định `Gray` đang kích hoạt (`#0d6efd`, `aria-pressed="true"`), có `transition` mượt khi chuyển hiệu ứng.
- **SVG Filter `#song`:** Dùng `<feTurbulence>` và `<feDisplacementMap>` cho hiệu ứng `Wave`.
- **JavaScript:** Tách file ngoài `js/script.js` nạp với `defer`, dùng Event Delegation và cập nhật mô tả hiệu ứng an toàn bằng DOM API.

## Cách chạy

Mở trực tiếp `ex20/index.html` hoặc chạy `npm start` ở thư mục gốc rồi truy cập `/ex20/`.

## Kiểm thử (Test Cases)

- Mở trang: nút `Gray` sáng xanh `#0d6efd`, ảnh hiển thị đen trắng `grayscale(1)`.
- Bấm `FlipH` / `FlipV`: ảnh lật ngang / lật dọc mượt mà.
- Bấm `Wave`: ảnh áp dụng bộ lọc gợn sóng từ SVG `#song`.
- Bấm lần lượt cả 13 nút: trạng thái active (`#0d6efd`, `aria-pressed="true"`) chỉ giữ trên nút đang chọn.

## Công nghệ sử dụng

- HTML5 (Semantic tags, Inline SVG `<filter>`, ARIA)
- CSS3 (`:root` variables, `filter`, `transform`, `background-clip: text`, `transition`, Dark Mode)
- JavaScript ES6+ (`defer`, Event Delegation)

## Tác giả

- **HoangTung24** — MSSV `2551271233`
- Repository: https://github.com/HoangTung24/cse122-2551271233
