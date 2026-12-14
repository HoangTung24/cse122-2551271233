# Bài 10: Trang Biểu mẫu liên hệ khách hàng (HTML5 Form)

## Mô tả

Trang biểu mẫu liên hệ khách hàng sử dụng các thành phần biểu mẫu chuẩn HTML5 (`<form>`, `<label>`, `<input>`, `<select>`, `<textarea>`, `<button>`) với kiểm tra hợp lệ cơ bản từ trình duyệt.

## Cấu trúc thư mục

```text
ex10/
├── index.html
├── README.md
└── css/
    └── style.css
```

## Đặc tả giao diện & Kỹ thuật

- **Trường nhập liệu HTML5:** Sử dụng đúng kiểu dữ liệu (`text`, `email`, `tel`, ...) kết hợp thuộc tính `required` và `placeholder`.
- **Trải nghiệm nhập liệu:** Liên kết chặt giữa `<label for="...">` và `id` của từng ô nhập, kèm trạng thái `:focus` và nút gửi nổi bật.
- **Định dạng gọn gàng:** Biểu mẫu đặt trong thẻ căn giữa với khoảng đệm và bo góc rõ ràng.

## Cách chạy

Mở trực tiếp `ex10/index.html` bằng trình duyệt hoặc chạy `npm start` tại thư mục gốc rồi truy cập `/ex10/`.

## Kiểm thử biểu mẫu

- Thử bấm gửi khi để trống các trường bắt buộc (`required`) để kiểm tra cảnh báo mặc định của HTML5.
- Nhập sai định dạng email để kiểm tra kiểm chứng `type="email"`.

## Công nghệ sử dụng

- HTML5 Form Controls & Validation
- CSS3

## Tác giả

- **HoangTung24** — MSSV `2551271233`
- Repository: https://github.com/HoangTung24/cse122-2551271233
