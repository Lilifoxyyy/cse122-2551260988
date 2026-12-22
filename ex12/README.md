# Ứng dụng Tờ Lịch Bloc

Ứng dụng web nhỏ mô phỏng một tờ lịch bloc truyền thống, kết hợp biểu mẫu tra cứu ngày/tháng/năm bất kỳ và lời chào tự động theo giờ thực tế.

## Cấu trúc thư mục

```text
.
├── index.html      # Cấu trúc giao diện HTML5
├── css/
│   └── style.css   # Định dạng CSS (màu sắc, bố cục, nền)
├── js/
│   └── script.js   # Xử lý logic ngày tháng, thứ trong tuần và lời chào
├── images/
│   └── Nen.gif     # Ảnh nền lặp cho trang
└── README.md       # Tài liệu hướng dẫn sử dụng
```

### Tính năng chính
Hiển thị tờ lịch bloc: Gồm 4 thành phần chính căn giữa: Năm, Tháng, Số ngày cỡ lớn và Thứ trong tuần được tự động tính toán chính xác bằng Intl.DateTimeFormat('vi-VN', { weekday: 'long' }).

Lời chào theo thời gian thực: Sử dụng new Date().getHours() để tự động hiển thị:

Chào buổi sáng! (trước 12h)

Chào buổi chiều! (12h – 17h)

Chào buổi tối! (từ 18h trở đi)

Tra cứu ngày tùy ý: Nhập Ngày, Tháng, Năm vào biểu mẫu và nhấn In lịch để cập nhật tờ lịch ngay lập tức mà không tải lại trang (event.preventDefault()).

Kiểm tra ngày hợp lệ: Tự động cảnh báo nếu người dùng nhập ngày không tồn tại (ví dụ: 31/02).

#### Cách chạy dự án
Đảm bảo giữ đúng cấu trúc thư mục gồm `index.html`, `css/style.css`, `js/script.js` và `images/Nen.gif`.

Mở tệp index.html trực tiếp bằng trình duyệt web bất kỳ (Chrome, Edge, Firefox, ...).

Nhập ngày, tháng, năm muốn xem và bấm nút In lịch để xem kết quả.

###### Công nghệ sử dụng
1. HTML5
2. CSS3 (Flexbox)
3. JavaScript (ES6+, Date, Intl.DateTimeFormat)