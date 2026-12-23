# Bài 29: Bảng dữ liệu sinh viên & Phân trang

## Mô tả

Trang **Bảng kết quả học tập** xây dựng bằng **Bootstrap 6 (`6.0.0-alpha.2`)**, hiển thị danh sách 5 sinh viên với bảng cuộn ngang `.table-responsive`, đầu bảng nền tối `<thead data-bs-theme="dark">`, huy hiệu trạng thái `.badge.theme-*` và thanh phân trang tương tác `Trước / 1 / 2 / 3 / Sau`.

## Demo

- GitHub Pages: https://hoangtung24.github.io/cse122-2551271233/ex29/

## Cấu trúc thư mục

```text
ex29/
├── index.html
├── README.md
└── css/
    └── style.css
```

## Đặc tả giao diện & Kỹ thuật

- **Thẻ chứa:** `.card.shadow-sm` > `.card-body.p-7`, tiêu đề kèm badge `.badge.badge-lg.theme-primary` (`Học kỳ 2 - 2026`).
- **Bảng dữ liệu:** `.table-responsive` > `table.table.table-striped.table-hover.align-middle`, `<caption>` ẩn cho trình đọc màn hình, 6 cột `th[scope="col"]`, trạng thái dùng `.badge.theme-success` (`Đạt`) và `.badge.theme-warning` (`Thi lại`).
- **Phân trang tương tác:** Script ES6 module cho phép chuyển trang `1`, `2`, `3`, `Trước`, `Sau`, tự động cập nhật `.active`, `aria-current="page"` và trạng thái `.disabled` ở hai đầu.
- **Dark Mode & Responsive:** Hỗ trợ `@media (prefers-color-scheme: dark)` và cuộn ngang mượt trên màn hình nhỏ `375px`.

## Cách chạy

Mở trực tiếp `ex29/index.html` hoặc chạy `npm start` ở thư mục gốc rồi truy cập `/ex29/`.

## Kiểm thử (Test Cases)

- Kiểm tra bảng hiển thị đủ 5 sinh viên đúng mã SV, lớp, điểm TB và màu badge (`4.2` hiện vàng `Thi lại`, 4 dòng còn lại xanh `Đạt`).
- Bấm trang `2`, `3`, `Trước`, `Sau`: trạng thái `.active` và `aria-current="page"` chuyển chính xác; ở trang `1` nút `Trước` bị khóa, ở trang `3` nút `Sau` bị khóa.
- Thu nhỏ trình duyệt xuống `375px`: bảng có thanh cuộn ngang, không vỡ bố cục thẻ.

## Công nghệ sử dụng

- HTML5 (`<table>`, `<caption>`, `th[scope="col"]`, `<nav>`)
- Bootstrap 6 (Card, Responsive Table, Badges `theme-*`, Pagination)
- CSS3 (`:root`, Dark Mode) & JavaScript ES6 Module

## Tác giả

- **HoangTung24** — MSSV `2551271233`
- Repository: https://github.com/HoangTung24/cse122-2551271233
