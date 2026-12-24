# Thư Viện Ảnh — Hiệu Ứng Hover

Trang web hiển thị **Thư viện ảnh — Hiệu ứng Hover** gồm 6 bức ảnh danh thắng Việt Nam trên lưới 3 cột, sử dụng `overflow: hidden`, hiệu ứng phóng to mượt mà khi rê chuột (`transform: scale(1.12)`) và lớp phủ tên địa danh bằng `linear-gradient`.

## Cấu trúc thư mục

```text
.
├── index.html                  # Cấu trúc HTML5 ngữ nghĩa (<main>, <header>, <section>, <figure>, <figcaption>)
├── style.css                   # Định dạng CSS Grid 3 cột, hiệu ứng zoom khi hover và lớp phủ chú thích
├── images/                     # Thư mục chứa 6 ảnh danh thắng
│   ├── 1-vinh-ha-long.jpg
│   ├── 2-son-doong.jpg
│   ├── 3-thac-ban-gioc.jpg
│   ├── 4-fansipan.jpg
│   ├── 5-mekong.jpg
│   └── 6-phong-nha.jpg
└── README.md                   # Tài liệu hướng dẫn sử dụng
```
### Đặc điểm kỹ thuật chính
Lưới 6 ô ảnh (.luoi-anh): Rộng tối đa 1000px, chia 3 cột bằng grid-template-columns: repeat(3, 1fr); gap: 16px; (tự động về 2 cột hoặc 1 cột trên màn hình nhỏ).

Ô chứa ảnh (<figure class="o-anh">): Bo góc 12px, position: relative, đổ bóng mềm và bắt buộc có overflow: hidden để cắt tràn khung khi ảnh phóng to.

Ảnh danh thắng (.o-anh img): Cao 180px, object-fit: cover, mặc định transform: scale(1.02). Khi rê chuột vào (.o-anh:hover img), ảnh phóng to mượt lên scale(1.12) nhờ transition: transform 0.4s ease.

Lớp phủ chú thích (<figcaption class="lop-phu">): Đặt cố định ở đáy ảnh bằng position: absolute; inset: auto 0 0 0; padding: 10px 14px;, nền linear-gradient(transparent, rgba(0, 0, 0, 0.75)), chữ trắng #FFFFFF.

#### Cách chạy dự án
Đảm bảo các tệp index.html, style.css nằm cùng một thư mục và có thư mục con images/ chứa đủ 6 tệp ảnh đúng tên như trong index.html.

Mở tệp index.html trực tiếp bằng trình duyệt web bất kỳ (Chrome, Edge, Firefox, ...).

Rê chuột lên từng bức ảnh để quan sát hiệu ứng phóng to (zoom) bên trong khung bo góc.

##### Công nghệ sử dụng
HTML5 (Semantic Elements)

CSS3 (CSS Grid, overflow: hidden, transform, transition, linear-gradient)