# Khám Phá Điểm Đến (Bootstrap 6 Carousel & Nav Pills)

Trang web giới thiệu hành trình du lịch kết hợp **Carousel** (trình chiếu ảnh dựng trên CSS `scroll-snap`) và **Nav Pills / Tab Content** của **Bootstrap 6 (`6.0.0-alpha.2`)**.

## Cấu trúc thư mục

```text
ex28/
├── index.html          # Cấu trúc HTML5 ngữ nghĩa + Carousel & Nav Pills Bootstrap 6
├── css/
│   └── style.css       # Giới hạn chiều rộng .container (900px) và kích thước ảnh Carousel (360px)
├── images/             # Thư mục chứa 3 ảnh điểm đến
│   ├── 1-vinh-ha-long.jpg
│   ├── 2-son-doong.jpg
│   └── 3-thac-ban-gioc.jpg
└── README.md           # Tài liệu hướng dẫn sử dụng
```
### Đặc điểm kỹ thuật chính
Bootstrap 6 (6.0.0-alpha.2): Nạp qua CDN (bootstrap.min.css và bootstrap.bundle.min.js dạng type="module").

Carousel (#trinh.carousel.carousel-overlay.slide):

Tự chạy khi mở trang bằng data-bs-autoplay="true" (v6 thay cho data-bs-ride).

Hộp chú thích dựng bằng thẻ <figcaption> kết hợp các lớp tiện ích (.position-absolute.bottom-0.start-50.translate-middle-x.mb-12.bg-black.bg-opacity-50.fg-white) do Bootstrap 6 đã bỏ .carousel-caption.

Hàng điều khiển .carousel-overlay-controls gồm nút Trước, 3 chấm chỉ mục .carousel-indicators và nút Tiếp.

Nav Pills & Tab Content (ul.nav.nav-pills + .tab-content):

Bọc ul.nav.nav-pills trong .d-flex.justify-content-center.mt-9 để căn giữa.

Dùng data-bs-toggle="tab" chung cho cả tabs lẫn pills.

3 khung .tab-pane (#t1, #t2, #t3) tự mờ dần khi hiển thị, không cần lớp .fade.

#### Cách chạy dự án
Đảm bảo thư mục ex28/images/ có đủ 3 tệp ảnh: 1-vinh-ha-long.jpg, 2-son-doong.jpg và 3-thac-ban-gioc.jpg.

Mở tệp ex28/index.html thông qua máy chủ cục bộ (ví dụ: tiện ích Live Server trong VS Code) để đảm bảo Bootstrap 6 JS dạng type="module" hoạt động ổn định.

Sử dụng nút mũi tên trái/phải hoặc các chấm chỉ mục để chuyển ảnh; bấm vào 3 tab Giới thiệu, Lịch trình, Chi phí để xem nội dung tương ứng.

##### Công nghệ sử dụng
HTML5 (Semantic Elements: <main>, <section>, <nav>, <figure>, <figcaption>)

Bootstrap 6 (6.0.0-alpha.2) & CSS3