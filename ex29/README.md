# Bảng Kết Quả Học Tập & Phân Trang (Bootstrap 6)

Trang web trình bày **Bảng kết quả học tập** theo chuẩn quản trị kết hợp **Tables**, **Badges** và **Pagination** của **Bootstrap 6 (`6.0.0-alpha.2`)** (chỉ sử dụng HTML và CSS, không viết JS riêng).

## Cấu trúc thư mục

```text
ex29/
├── index.html          # Cấu trúc HTML5 ngữ nghĩa + Table, Badge & Pagination Bootstrap 6
├── css/
│   └── style.css       # Tùy chỉnh bo góc nhẹ cho thẻ và huy hiệu
└── README.md           # Tài liệu hướng dẫn sử dụng
```
### Đặc điểm kỹ thuật chính
Bootstrap 6 (6.0.0-alpha.2): Nạp qua CDN (bootstrap.min.css và bootstrap.bundle.min.js dạng type="module").

Thanh tiêu đề & huy hiệu học kỳ: Sử dụng .d-flex.justify-content-between.align-items-center.mb-5 gồm tiêu đề h4.fw-bold.mb-0 và huy hiệu .badge.badge-lg.theme-primary.

Bảng dữ liệu đáp ứng (.table-responsive):

Bảng dùng .table.table-striped.table-hover.align-middle để tạo sọc xen kẽ, hiệu ứng nổi khi di chuột và căn giữa theo chiều dọc.

Phần đầu bảng <thead data-bs-theme="dark"> thay cho .table-dark ở phiên bản cũ.

Huy hiệu trạng thái dùng .badge.theme-success (Đạt) và .badge.theme-warning (Thi lại).

Thanh phân trang (<nav aria-label="..."> > ul.pagination.justify-content-center.mb-0): Gồm nút Trước (.disabled), trang 1 (.active kèm aria-current="page"), trang 2, trang 3 và nút Sau.

#### Cách chạy dự án
Đảm bảo thiết bị có kết nối Internet để tải Bootstrap 6 từ CDN.

Mở tệp ex29/index.html trực tiếp bằng trình duyệt web bất kỳ (Chrome, Edge, Firefox, ...).

Thu hẹp trình duyệt xuống khoảng 375px để kiểm tra thanh cuộn ngang của .table-responsive.

##### Công nghệ sử dụng
HTML5 (Semantic Elements: <main>, <section>, <header>, <table>, <nav>)

Bootstrap 6 (6.0.0-alpha.2) & CSS3