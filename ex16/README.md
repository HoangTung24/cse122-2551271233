# Bài 16: Ứng dụng Quản lý danh sách việc cần làm (To-do List)

## Mô tả

Ứng dụng To-do List cho phép thêm công việc mới (qua nút **Thêm** hoặc phím `Enter`), đánh dấu hoàn thành/chưa hoàn thành, xóa công việc, đếm tự động số việc chưa hoàn thành và lưu trạng thái vào `localStorage`.

## Cấu trúc thư mục

```text
ex16/
├── index.html
├── README.md
├── css/
│   └── style.css
└── js/
    └── script.js
```

## Đặc tả giao diện & Kỹ thuật

- **Giao diện:** Khung thẻ rộng `600px`, nền trắng `#ffffff`, header tím `#6d28d9`, các mục phân cách bằng `1px dashed #ede9fe`, nút **Xoá** nền `#fde2e2` chữ `#b91c1c`.
- **Trạng thái hoàn thành:** Ô đánh dấu tô tím `#6d28d9` kèm dấu `✓`, tên công việc gạch ngang (`line-through`) và chuyển màu `#9ca3af`.
- **JavaScript:** Quản lý mảng đối tượng `tasks`, kết xuất DOM an toàn (`createElement` + `textContent`), dùng Event Delegation trên `<ul>`, lưu dữ liệu vào `localStorage`.

## Cách chạy

Mở trực tiếp `ex16/index.html` bằng trình duyệt hoặc chạy `npm start` ở thư mục gốc và truy cập `/ex16/`.

## Kiểm thử (Test Cases)

- Mở trang lần đầu: hiển thị 3 công việc mẫu (`Đọc chương HTML5 cơ bản` đã xong, 2 việc chưa xong) và chân trang `Còn 2 việc chưa hoàn thành`.
- Nhập chuỗi rỗng/khoảng trắng rồi bấm **Thêm**: hiển thị cảnh báo, không thêm mục rỗng.
- Nhập việc mới và nhấn `Enter`: thêm vào cuối danh sách, xóa trắng ô nhập, tăng số việc chưa hoàn thành.
- Nhấn vào dòng công việc: bật/tắt trạng thái hoàn thành và cập nhật bộ đếm ngay lập tức.
- Nhấn **Xoá**: xóa đúng dòng đó mà không kích hoạt sự kiện toggle của dòng.

## Công nghệ sử dụng

- HTML5 (Semantic tags, `aria-pressed`, `aria-live`, `role="alert"`)
- CSS3 (`:root` variables, Flexbox, Media Queries)
- JavaScript ES6+ (Array methods, Event Delegation, `localStorage`)

## Tác giả

- **HoangTung24** — MSSV `2551271233`
- Repository: https://github.com/HoangTung24/cse122-2551271233
