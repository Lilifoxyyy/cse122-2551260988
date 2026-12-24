# Hệ Thống Bài Tập Lập Trình Web (CSS Grid Template Areas)

Trang web mô phỏng bố cục 4 vùng rõ rệt (**Banner**, **Menu trái**, **Nội dung chính**, **Quảng cáo phải**) bằng `grid-template-areas` trong CSS Grid, thay thế hoàn toàn thẻ `<frameset>` lỗi thời và hỗ trợ responsive trên thiết bị di động.

## Cấu trúc thư mục

```text
.
├── index.html          # Cấu trúc HTML5 ngữ nghĩa (<header>, <nav>, <main>, <aside>, <section>)
├── style.css           # Định dạng CSS Grid 4 vùng và responsive @media
├── images/
│   ├── LogoTT.gif      # Logo trên banner
│   ├── Nen_banner.jpg  # Ảnh nền banner
│   ├── Qcao01.gif      # Ảnh quảng cáo 1
│   └── Qcao02.gif      # Ảnh quảng cáo 2
└── README.md           # Tài liệu hướng dẫn sử dụng
```
### Đặc điểm kỹ thuật chính
Khung lưới 4 vùng (.khung-4-vung): Sử dụng grid-template-columns: 200px 1fr 160px; và grid-template-areas: "banner banner banner" "menu main qc";.

Vùng Banner (<header class="banner">): Kéo dài 3 cột, nền đỏ #C62828 kết hợp images/Nen_banner.jpg, căn giữa logo LogoTT.gif và tiêu đề bằng Flexbox.

Vùng Menu dọc (<nav class="menu-doc">): Rộng 200px, nền chuyển sắc đỏ #C62828 → #8E0000, gồm 4 liên kết display: block có viền dưới mờ.

Vùng Nội dung chính (<main>): Nền trắng #FFFFFF, gồm tiêu đề, hộp vàng #FFE082 chứa menu con nằm ngang và khung nội dung .khung-nd.

Vùng Quảng cáo (<aside class="quang-cao">): Rộng 160px, xếp dọc 2 ảnh Qcao01.gif và Qcao02.gif bằng Flexbox.

Responsive (@media): Tự động gộp về 1 cột (banner → menu → main → qc) khi màn hình nhỏ hơn 768px.

#### Cách chạy dự án
Đảm bảo các tệp index.html, style.css nằm cùng một thư mục và có thư mục con images/ chứa đủ 4 tệp ảnh (LogoTT.gif, Nen_banner.jpg, Qcao01.gif, Qcao02.gif).

Mở tệp index.html trực tiếp bằng trình duyệt web bất kỳ (Chrome, Edge, Firefox, ...).

##### Công nghệ sử dụng
HTML5 (Semantic Elements)

CSS3 (CSS Grid grid-template-areas, Flexbox, Linear Gradient, Media Queries)