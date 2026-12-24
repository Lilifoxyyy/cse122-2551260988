# Chế Độ Tối / Sáng (Dark / Light Theme)

Ứng dụng web minh họa kỹ thuật chuyển đổi **Chế độ Tối / Sáng** hiện đại bằng **CSS Variables (`:root` / `body.toi`)**, nút gạt **Toggle Switch** điều khiển bởi JavaScript và hiệu ứng chuyển màu mượt `transition`.

## Cấu trúc thư mục

```text
.
├── index.html      # Cấu trúc HTML5 ngữ nghĩa (<main>, <header>, <section>, <article>, <footer>)
├── style.css       # Khai báo biến màu (:root, body.toi), nút gạt ::after và hiệu ứng transition
├── script.js       # Xử lý bật/tắt class .toi trên <body> và cập nhật dòng trạng thái
└── README.md       # Tài liệu hướng dẫn sử dụng
```
### Đặc điểm kỹ thuật chính
Hệ thống biến màu CSS (Custom Properties):

Chế độ Sáng (:root): --nen: #ffffff, --chu: #0f172a, --the: #f1f5f9, --vien: #e2e8f0, --nhan: #2563eb.

Chế độ Tối (body.toi): --nen: #0f172a, --chu: #e2e8f0, --the: #1e293b, --vien: #334155, --nhan: #60a5fa.

Nút gạt (.cong-gat): Kích thước 64px × 32px, bo tròn 999px, chấm tròn ::after trượt qua lại bằng transform: translateX(32px).

Thẻ thông tin (<article class="the">): Nền var(--the), viền var(--vien), bo góc 10px, padding: 18px 20px, tự động đổi màu mượt nhờ transition.

Trạng thái tự động (<footer>): Cập nhật nội dung thông báo tương ứng khi người dùng bật/tắt chế độ Tối / Sáng.

#### Cách chạy dự án
Đảm bảo 3 tệp index.html, style.css và script.js nằm trong cùng một thư mục.

Mở tệp index.html trực tiếp bằng trình duyệt web bất kỳ (Chrome, Edge, Firefox, ...).

Nhấn vào nút gạt ở góc trên bên phải để chuyển đổi qua lại giữa chế độ Tối và Sáng.

##### Công nghệ sử dụng
HTML5 (Semantic Elements)

CSS3 (CSS Variables, Pseudo-elements, transform, transition, Flexbox)

JavaScript (ES6+, classList.toggle)