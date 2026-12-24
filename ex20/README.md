# Hiệu Ứng Ảnh CSS3 Filter & Transform (Thuần HTML & CSS)

Ứng dụng web nâng cấp bài tập hiệu ứng ảnh từ IE Filter cũ sang chuẩn **CSS3 Filter, Transform** và **SVG Filter** hiện đại, hoạt động hoàn toàn bằng **HTML & CSS (không dùng JavaScript)**.

## Cấu trúc thư mục

```text
.
├── index.html          # Cấu trúc HTML5 ngữ nghĩa, 13 radio điều khiển + bộ lọc SVG <filter id="song">
├── style.css           # Định dạng giao diện tối, chữ ánh kim và 13 hiệu ứng bằng :checked ~
├── images/
│   └── hoahong.gif     # Ảnh hoa hồng hiển thị trong khung
└── README.md           # Tài liệu hướng dẫn sử dụng
```
### Tính năng & 13 hiệu ứng chính
Không dùng JavaScript: Chuyển đổi hiệu ứng và tô sáng nút đang chọn bằng cặp <input type="radio"> + <label> kết hợp bộ chọn CSS :checked ~.

Khung trưng bày (.khung-anh): Nền tối #1c2226, bo góc 12px, hiển thị ảnh images/hoahong.gif và dòng chữ nghiêng “Special For You” phủ màu vàng ánh kim chuyển sắc (linear-gradient + background-clip: text).

13 nút hiệu ứng:

Gray: filter: grayscale(1) (mặc định được chọn bằng checked).

Xray: filter: invert(1) grayscale(1).

Invert: filter: invert(1).

FlipH / FlipV: transform: scaleX(-1) / transform: scaleY(-1).

Glow: filter: drop-shadow(0 0 14px #ffd700).

Shadow / Bold Shadow / DropShadow: các biến thể filter: drop-shadow(...).

Blur: filter: blur(3px).

Wave: filter: url(#song) kết hợp transform: skewX(6deg) dùng <feTurbulence> và <feDisplacementMap>.

Mask: filter: contrast(1.8) brightness(0.85).

Alpha: filter: opacity(0.4).

#### Cách chạy dự án
Đảm bảo các tệp index.html, style.css nằm cùng một thư mục và có thư mục con images/ chứa tệp hoahong.gif.

Mở tệp index.html trực tiếp bằng trình duyệt web bất kỳ (Chrome, Edge, Firefox, ...).

##### Công nghệ sử dụng
HTML5 (Semantic Elements, Radio Input, Inline SVG Filter)

CSS3 (:checked, ~, filter, transform, transition, background-clip: text, Flexbox)