# Đăng Ký Tài Khoản (Client-side Validation)

Ứng dụng web mô phỏng biểu mẫu **Đăng ký tài khoản** có chức năng kiểm tra dữ liệu đầu vào ngay phía trình duyệt (Client-side Validation) bằng JavaScript và phản hồi trực quan qua màu viền, nền và dòng thông báo.

## Cấu trúc thư mục

```text
.
├── index.html      # Cấu trúc giao diện HTML5 ngữ nghĩa (<main>, <form>, <header>, <label>, <input>, <button>)
├── style.css       # Định dạng CSS (khung kem cam, trạng thái input.ok / input.loi, nút #c2410c)
├── script.js       # Logic kiểm tra dữ liệu (Regex Email, đối chiếu mật khẩu, input & submit event)
└── README.md       # Tài liệu hướng dẫn sử dụng
```
### Tính năng & Quy tắc kiểm tra
Họ và tên: Không được để trống, tối thiểu 2 ký tự.

Email: Kiểm tra định dạng chuẩn bằng biểu thức chính quy (phải có @ và tên miền hợp lệ, ví dụ: an.nv@tlu.edu.vn).

Mật khẩu: Phải có ít nhất 6 ký tự.

Xác nhận mật khẩu: Không được rỗng và phải khớp chính xác với ô Mật khẩu.

Phản hồi trực quan:

Không hợp lệ: Viền đỏ #dc2626, nền hồng nhạt #fef2f2, thông báo ✗ [Lý do lỗi].

Hợp lệ: Viền xanh lá #16a34a, nền trắng, thông báo ✓ Hợp lệ.

Thời điểm kiểm tra: Tự động kiểm tra ngay khi người dùng gõ sửa (input event) và khi bấm nút Đăng ký (submit event).

##### Cách chạy dự án
Đảm bảo 3 tệp index.html, style.css và script.js nằm trong cùng một thư mục.

Mở tệp index.html trực tiếp bằng trình duyệt web bất kỳ (Chrome, Edge, Firefox, ...).

###### Công nghệ sử dụng
HTML5 (Semantic Elements, novalidate)

CSS3 (Flexbox)

JavaScript (ES6+, Regular Expression, DOM Events)