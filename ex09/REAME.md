# Hồ sơ cá nhân (CV) - Nguyễn Văn An

Bài thực hành xây dựng trang **Hồ sơ cá nhân (CV)** 2 cột sử dụng **HTML5** ngữ nghĩa và **CSS3** thuần, tách biệt hoàn toàn mã nguồn giao diện và định dạng.

## Cấu trúc thư mục

```text
ex09/
├── index.html      # Cấu trúc HTML5 của trang CV
├── README.md       # Tài liệu mô tả bài thực hành
└── css/s
    └── style.css   # Định dạng bố cục CSS Grid, màu sắc và thẻ chip kỹ năng
Đặc tả kỹ thuật & Giao diện
Khung thẻ CV (<article class="the-cv">): Rộng 860px, bo góc 12px, chia 2 cột bằng CSS Grid (280px 1fr).

Cột thông tin trái (<aside class="cot-trai">): Nền chuyển sắc linear-gradient(180deg, #1565C0, #0d3f7a), hiển thị avatar chữ tròn NA (110px × 110px), họ tên, chức danh và danh sách thông tin liên hệ.

Cột nội dung phải (<section class="cot-phai">): Gồm 4 mục (Giới thiệu, Kỹ năng, Học vấn, Liên kết) với tiêu đề màu #1565C0 gạch chân 2px solid #e3ebf5 và danh sách 5 thẻ chip kỹ năng bo tròn.
