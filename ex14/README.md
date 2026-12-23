# 6 Kỳ Quan Thiên Nhiên Việt Nam

Trang web giới thiệu 6 kỳ quan thiên nhiên nổi tiếng của Việt Nam, được trình bày dưới dạng lưới thẻ (3 cột × 2 hàng) gọn gàng và tách riêng cấu trúc HTML, CSS, JavaScript.

## Cấu trúc thư mục

```text
.
├── index.html          # Cấu trúc giao diện HTML5
├── style.css           # Định dạng CSS (màu sắc, lưới 3 cột, responsive)
├── script.js           # Dữ liệu và logic render 6 thẻ kỳ quan + tương tác click
├── images/             # Thư mục chứa 6 ảnh minh họa
│   ├── halong.jpg
│   ├── sondoong.jpg
│   ├── bangioc.jpg
│   ├── fansipan.jpg
│   ├── dbscl.jpg
│   └── phongnha.jpg
└── README.md           # Tài liệu hướng dẫn sử dụng
# Tính năng & Thiết kế chính
Dải tiêu đề (<header>): Nền xanh lá cây đậm (#2E7D32), chữ vàng tươi (#FFEB3B), căn giữa.

Đoạn dẫn nhập (.dan-nhap): Chữ xanh đậm (#1b5e20), in nghiêng, có đường kẻ ngăn cách bên dưới (#e0e6df).

Lưới 6 kỳ quan (.luoi-ky-quan): Sử dụng CSS Grid repeat(3, 1fr), gap: 18px, tự động co giãn về 2 cột hoặc 1 cột trên màn hình nhỏ.

Thẻ kỳ quan (<article class="the">): Ảnh cao 150px (object-fit: cover), viền đáy màu xanh lá 3px solid #2E7D32, có hiệu ứng nổi lên khi di chuột và hiển thị thông tin khi nhấn vào.

## Cách chạy dự án
Đảm bảo thư mục images/ có đủ 6 tệp ảnh đúng tên như khai báo trong script.js (hoặc sửa lại đường dẫn hinhAnh trong script.js cho khớp với tên ảnh của bạn).

Mở tệp index.html trực tiếp bằng trình duyệt web bất kỳ (Chrome, Edge, Firefox, ...).

### Công nghệ sử dụng
HTML5

CSS3 (CSS Grid, Responsive)

JavaScript (DOM Manipulation)