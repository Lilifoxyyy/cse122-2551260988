# Bông Điên Điển – Món Ngon Mùa Nước Nổi

Trang web trình bày bài viết ẩm thực **“Bông điên điển – Món ngon mùa nước nổi”** kết hợp bố cục bài báo 2 cột, chữ cái đầu rơi (Drop Cap) và hộp chuyên đề **“Hương vị miền Nam”** chia danh sách thành 2 cột.

## Cấu trúc thư mục

```text
.
├── index.html          # Cấu trúc HTML5 ngữ nghĩa (<main>, <article>, <header>, <section>, <figure>, <aside>)
├── style.css           # Định dạng CSS (Grid 2fr 1fr, Drop Cap, columns: 2)
├── images/
│   └── Diendien.jpg    # Ảnh minh họa bông điên điển
└── README.md           # Tài liệu hướng dẫn sử dụng
```
### Đặc điểm kỹ thuật chính
Tiêu đề chính 2 dòng (<h1> + <span>): Dòng trên cỡ 30px đậm, dòng dưới cỡ 0.6em nét thường, cùng màu cam đậm #E65100.

Bố cục bài báo 2 cột (.cot-bai): Sử dụng CSS Grid grid-template-columns: 2fr 1fr; gap: 24px; gồm cột trái chứa 2 đoạn văn và cột phải chứa ảnh images/Diendien.jpg bo góc 8px.

Chữ cái đầu rơi (Drop Cap): Dùng bộ chọn .cot-bai p:first-of-type::first-letter để chỉ phóng to chữ cái đầu M (3rem, màu #E65100) của đoạn văn đầu tiên.

Hộp phụ <aside class="hop-phu">: Viền xanh lá 2px solid #2E7D32, nền xanh nhạt #f4fbf4, tiêu đề in nghiêng, danh sách 7 đặc sản tự động chia thành 2 cột bằng columns: 2; column-gap: 32px; (4 mục cột trái, 3 mục cột phải).

#### Cách chạy dự án
Đảm bảo các tệp index.html, style.css nằm cùng một thư mục và có thư mục con images/ chứa tệp Diendien.jpg.

Mở tệp index.html trực tiếp bằng trình duyệt web bất kỳ (Chrome, Edge, Firefox, ...).

##### Công nghệ sử dụng
HTML5 (Semantic Elements)

CSS3 (CSS Grid, Pseudo-elements, Multi-column Layout)