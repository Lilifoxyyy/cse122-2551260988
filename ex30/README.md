# Bảng Điều Khiển Quản Trị — Admin Dashboard (Bootstrap 6)

Giao diện **Bảng điều khiển quản trị học phần Web (`CSE.TLU Admin`)** toàn màn hình, tổng hợp bố cục **Sidebar**, **Stat Cards**, **Progress** và **List Group** của **Bootstrap 6 (`6.0.0-alpha.2`)** (chỉ sử dụng HTML và CSS, không cần JS riêng).

## Cấu trúc thư mục

```text
ex30/
├── index.html          # Cấu trúc HTML5 ngữ nghĩa + layout Admin Dashboard Bootstrap 6
├── css/
│   └── style.css       # Đặt chiều rộng .sidebar (230px) và chiều cao .progress (6px)
└── README.md           # Tài liệu hướng dẫn sử dụng
```
### Đặc điểm kỹ thuật chính
Khung toàn màn hình: Sử dụng .container-fluid.px-0 > .row.g-0.min-vh-100 để sidebar dính sát vùng nội dung và cao tối thiểu 100vh.

Thanh bên trái (<aside>): Nền tối .bg-inverse.fg-white.p-5, chiều rộng cố định 230px, menu dọc .nav.flex-column.gap-1.mt-5 với .nav-link.w-100.justify-content-start để mục menu rộng hết cột và căn trái. Mục Tổng quan đánh dấu đang chọn bằng .active.bg-primary.fg-white.rounded kèm aria-current="page".

Khu vực nội dung chính (<main class="col p-7">):

Thanh tiêu đề .d-flex.justify-content-between.align-items-center.mb-7 gồm tiêu đề h3.fw-bold.mb-0 và nút .btn-solid.theme-primary.btn-sm.

4 thẻ chỉ số KPI (.row.g-5.mb-7 + md:col-3): Hiển thị Sinh viên (128 – 80%), Đã nộp (96 – 75%), Chưa nộp (32 – 25%) và Điểm TB (7.8 – 78%) kèm thanh tiến độ .progress cao 6px.

Tiến độ theo chương (.list-group.list-group-flush): Gồm 4 chương kèm huy hiệu .badge.theme-* (Hoàn thành 100%, Đang học 85%, Đang học 70%, Mới mở 50%).

#### Cách chạy dự án
Đảm bảo thiết bị có kết nối Internet để tải Bootstrap 6 từ CDN.

Mở tệp ex30/index.html trực tiếp bằng trình duyệt web bất kỳ (Chrome, Edge, Firefox, ...).

##### Công nghệ sử dụng
HTML5 (Semantic Elements: <aside>, <main>, <header>, <section>, <article>, <nav>)

Bootstrap 6 (6.0.0-alpha.2) & CSS3