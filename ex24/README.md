# Bảng Giá Khoá Học (CSS Grid & Flexbox Thuần)

Trang web hiển thị **Bảng giá khoá học** gồm 3 gói dịch vụ (**Starter**, **Pro**, **Team**) được xây dựng hoàn toàn bằng **HTML5** và **CSS3 thuần** (không dùng Bootstrap hay JavaScript).

## Cấu trúc thư mục

```text
ex24/
├── index.html          # Cấu trúc HTML5 ngữ nghĩa (<main>, <header>, <section>, <article>)
├── css/
│   └── style.css       # Định dạng CSS Grid 3 cột, Flexbox dọc và responsive @media
└── README.md           # Tài liệu hướng dẫn sử dụng
```
### Đặc điểm kỹ thuật chính
Lưới 3 gói (.plans): Sử dụng grid-template-columns: repeat(3, 1fr); gap: 20px; align-items: stretch; giúp 3 thẻ cao bằng nhau.

Căn đều nút ở đáy: Bên trong mỗi <article class="plan"> dùng Flexbox dọc (display: flex; flex-direction: column;) kết hợp flex: 1 trên danh sách quyền lợi để nút của cả 3 thẻ nằm thẳng hàng ở đáy.

Làm nổi bật gói Pro (.plan.hot): Viền 2px solid #4f46e5, nhấc cao thẻ bằng transform: translateY(-10px), đổ bóng 0 18px 40px rgba(79, 70, 229, 0.22) và nút màu tím chàm #4f46e5 chữ trắng.

Responsive (@media): Khi màn hình ≤ 768px, lưới tự động chuyển thành 1 cột và bỏ translateY của gói Pro.

#### Cách chạy dự án
Đảm bảo index.html và thư mục css/style.css nằm đúng cấu trúc trong ex24/.

Mở tệp ex24/index.html trực tiếp bằng trình duyệt web bất kỳ (Chrome, Edge, Firefox, ...).

##### Công nghệ sử dụng
HTML5 (Semantic Elements)

CSS3 (CSS Grid, Flexbox, transform, transition, Media Queries)