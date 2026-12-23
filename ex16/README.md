# Danh Sách Việc Cần Làm (To-do App)

Ứng dụng web quản lý công việc cần làm, cho phép thêm việc mới, đánh dấu hoàn thành, xoá công việc và tự động thống kê số việc chưa hoàn thành bằng JavaScript.

## Cấu trúc thư mục

```text
.
├── index.html      # Cấu trúc giao diện HTML5 ngữ nghĩa (<article>, <header>, <form>, <ul>, <footer>)
├── style.css       # Định dạng CSS (tông màu tím #6d28d9, bố cục Flexbox, trạng thái .done)
├── script.js       # Quản lý mảng trạng thái công việc và thao tác DOM
└── README.md       # Tài liệu hướng dẫn sử dụng
```
### Tính năng chính
Thêm công việc mới: Nhập tên việc vào ô <input> và nhấn nút Thêm (hoặc phím Enter), công việc mới sẽ được thêm vào danh sách và ô nhập tự động xóa trắng.

Đánh dấu hoàn thành: Bấm vào ô kiểm vuông (.o-kiem) hoặc dòng tên công việc để bật/tắt trạng thái .done (tô tím #6d28d9, chữ gạch ngang màu xám #9ca3af).

Xoá công việc: Nhấn nút Xoá (nền hồng nhạt #fde2e2, chữ đỏ #b91c1c) ở bên phải để loại bỏ mục công việc khỏi danh sách.

Thống kê tự động: Dòng .chan-trang tự động đếm và cập nhật "Còn X việc chưa hoàn thành" sau mỗi thao tác.

#### Cách chạy dự án
Đảm bảo 3 tệp index.html, style.css và script.js nằm trong cùng một thư mục.

Mở tệp index.html trực tiếp bằng trình duyệt web bất kỳ (Chrome, Edge, Firefox, ...).

##### Công nghệ sử dụng
HTML5 (Semantic Elements)

CSS3 (Flexbox)

JavaScript (ES6+, Array methods, DOM Manipulation)