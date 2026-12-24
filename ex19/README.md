# Mũi Né – Huyền Bí Và Quyến Rũ

Trang web giới thiệu **“Mũi Né – Huyền bí và quyến rũ”** với bố cục 2 cột ảnh trái – chữ phải, tiêu đề vàng đồng có bóng đổ kép và khung nội dung viền nét đứt màu cam.

## Cấu trúc thư mục

```text
.
├── index.html          # Cấu trúc HTML5 ngữ nghĩa (<main>, <article>, <figure>, <section>, <header>)
├── style.css           # Định dạng CSS (Grid 300px 1fr, text-shadow kép, border dashed)
├── images/
│   └── muine.jpg       # Ảnh đồi cát Mũi Né
└── README.md           # Tài liệu hướng dẫn sử dụng
```
### Đặc điểm kỹ thuật chính
Khung 2 cột (<article class="bai-viet">): Rộng tối đa 880px, bố cục CSS Grid 300px 1fr với gap: 28px (tự chuyển về 1 cột trên màn hình nhỏ).

Ảnh đồi cát (.bai-viet img): Rộng 100%, bo góc 8px và đổ bóng box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2).

Tiêu đề đổ bóng (<h1>): Màu vàng đồng #C9A227, cỡ 28px, bóng đổ kép text-shadow: 1px 1px 0 #fff, 2px 2px 4px rgba(0, 0, 0, 0.25).

Khung viền nét đứt (.noi-dung): Viền 2px dashed #E07B00, bo góc 8px, padding: 20px.

Từ khóa địa danh (<span class="nhan-do">): Làm nổi bật Phan Thiết (lần đầu) và Hòn Rơm bằng chữ đỏ #C62828, font-weight: 700.

#### Cách chạy dự án
Đảm bảo các tệp index.html, style.css nằm cùng một thư mục và có thư mục con images/ chứa tệp muine.jpg.

Mở tệp index.html trực tiếp bằng trình duyệt web bất kỳ (Chrome, Edge, Firefox, ...).

##### Công nghệ sử dụng
HTML5 (Semantic Elements)

CSS3 (CSS Grid, Box Shadow, Text Shadow, Responsive)