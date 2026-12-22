# Đồng Hồ Điện Tử Thời Gian Thực

Ứng dụng web hiển thị đồng hồ điện tử theo định dạng `hh:mm:ss` bằng hình ảnh số LED (`00.gif` → `09.gif`), dấu hai chấm nhấp nháy (`haicham.gif`) và lời chào tự động thay đổi theo giờ thực tế.

## Cấu trúc thư mục

```text
.
├── index.html          # Cấu trúc giao diện HTML5
├── style.css           # Định dạng CSS (khung nền đen, khung lời chào)
├── script.js           # Logic tách chữ số, ánh xạ ảnh và cập nhật mỗi giây
├── images/
│   ├── 00.gif
│   ├── 01.gif
│   ├── ...
│   ├── 09.gif
│   └── haicham.gif     # Ảnh dấu hai chấm nhấp nháy
└── README.md           # Tài liệu hướng dẫn sử dụng
## Tính năng chính
Hiển thị giờ thời gian thực (hh:mm:ss): Sử dụng Math.floor(n / 10) và n % 10 để tách chữ số hàng chục, hàng đơn vị và ánh xạ sang các tệp ảnh từ 00.gif đến 09.gif.

Dấu hai chấm nhấp nháy: Tự động ẩn/hiện ảnh haicham.gif mỗi giây.

Tự động cập nhật: Sử dụng setInterval(capNhat, 1000) để đồng hồ nhảy chính xác mỗi giây.

Lời chào theo buổi: Tự động hiển thị Chào buổi sáng (trước 12h), Chào buổi chiều (12h–17h), hoặc Chào buổi tối (từ 18h trở đi).

### Cách chạy dự án
Đặt các tệp index.html, style.css, script.js và thư mục images/ (chứa đủ ảnh 00.gif đến 09.gif và haicham.gif) vào cùng một thư mục.

Mở tệp index.html bằng trình duyệt web bất kỳ (Chrome, Edge, Firefox, ...).

#### Công nghệ sử dụng
HTML5

CSS3 (Flexbox)

JavaScript (ES6+, Date, setInterval)