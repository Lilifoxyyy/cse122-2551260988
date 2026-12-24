# Đăng Ký Câu Lạc Bộ Lập Trình Web (Bootstrap 6)

Biểu mẫu **Đăng ký Câu lạc bộ Lập trình Web** được xây dựng bằng **Bootstrap 6 (`6.0.0-alpha.2`)** kết hợp các thẻ HTML5 ngữ nghĩa, CSS tùy chỉnh và JavaScript xử lý gửi/nhập lại biểu mẫu.

## Cấu trúc thư mục

```text
ex26/
├── index.html          # Cấu trúc biểu mẫu HTML5 + lớp Bootstrap 6
├── css/
│   └── style.css       # Giới hạn chiều rộng .club-card và căn chỉnh fieldset
├── js/
│   └── script.js       # Xử lý submit, checkValidity() và reset thông báo #ketQua
└── README.md           # Tài liệu hướng dẫn sử dụng
```
### Đặc điểm kỹ thuật chính
Bootstrap 6 (6.0.0-alpha.2): Nạp qua CDN (bootstrap.min.css và bootstrap.bundle.min.js dạng type="module").

Khung thẻ (.card): Sử dụng .card.club-card.shadow-sm.mx-auto (max-width: 720px) với tiêu đề .card-header.bg-success.fg-contrast-success.fw-bold.fs-lg.

Lưới biểu mẫu (form.row.g-5):

Breakpoint v6: md:col-6 cho các cặp trường ngắn (Họ và tên / Mã sinh viên, Email / Lớp) và col-12 cho các mục trải toàn bộ chiều rộng.

Sử dụng .form-field kết hợp .form-label.fw-semibold, <select class="form-control"> (v6 bỏ .form-select), radio .radio và checkbox .check đặt trực tiếp trên <input>.

Nút bấm & Thông báo:

Nút dùng .btn-solid.theme-secondary (Nhập lại) và .btn-solid.theme-success (Đăng ký ngay) không cần lớp .btn.

Thông báo kết quả dùng .alert.theme-success ẩn sẵn bằng .d-none, chỉ hiện khi dữ liệu hợp lệ.

Xác thực (data-bs-validate): Hỗ trợ tô viền đỏ theo :user-invalid sau khi người dùng tương tác, không dùng .was-validated.

#### Cách chạy dự án
Đảm bảo thiết bị có kết nối Internet để tải Bootstrap 6 từ CDN.

Mở tệp ex26/index.html trực tiếp bằng trình duyệt web bất kỳ (Chrome, Edge, Firefox, ...).

Điền đầy đủ các trường bắt buộc và nhấn Đăng ký ngay để xem thông báo xác nhận, hoặc nhấn Nhập lại để xóa biểu mẫu và ẩn thông báo.

##### Công nghệ sử dụng
HTML5 (Semantic Elements: <main>, <section>, <header>, <form>, <fieldset>, <legend>)

Bootstrap 6 (6.0.0-alpha.2) & CSS3

JavaScript (ES6+, Constraint Validation API)