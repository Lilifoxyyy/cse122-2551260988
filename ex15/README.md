# Máy Tính Bỏ Túi (Calculator)

Ứng dụng web mô phỏng một máy tính bỏ túi hoạt động thực tế, hỗ trợ cả thao tác bằng chuột và bàn phím vật lý, được tách riêng 3 tệp HTML, CSS và JavaScript theo chuẩn ngữ nghĩa HTML5.

## Cấu trúc thư mục

```text
.
├── index.html      # Cấu trúc giao diện HTML5 ngữ nghĩa (<main>, <section>, <output>, <button>)
├── style.css       # Định dạng CSS (bố cục CSS Grid 4 cột × 5 hàng, màu sắc, hiệu ứng nút bấm)
├── script.js       # Xử lý sự kiện bấm phím, bàn phím vật lý và tính toán biểu thức an toàn
└── README.md       # Tài liệu hướng dẫn sử dụng
### Tính năng & Thiết kế chính
HTML5 ngữ nghĩa: Sử dụng các thẻ đúng mục đích gồm <main> (vỏ máy tính), <section> (màn hình và bàn phím), <output> (hiển thị kết quả phép tính) và <button type="button"> (các phím bấm).

Màn hình hiển thị (.man-hinh): Nền xanh rêu tối (#022c22), chữ xanh lá sáng (#4ade80), phông monospace, căn phải gồm 2 dòng:

.phep-tinh: Hiển thị biểu thức đang nhập.

.ket-qua: Hiển thị kết quả tính toán cỡ lớn (34px).

Bàn phím lưới 4 cột × 5 hàng:

Nút số 0–9 và dấu . (nền xám xanh #25313f), trong đó nút 0 kéo dài 2 cột (grid-column: span 2).

Nút phép tính +, −, ×, ÷, %, (, ) (nền xanh dương #0d6efd).

Nút C xóa sạch màn hình (nền đỏ #dc2626) và nút = tính kết quả (nền xanh lá #16a34a).

Tính toán an toàn: Kiểm tra biểu thức hợp lệ bằng Regex trước khi tính toán và dùng Function(...) trong chế độ 'use strict', đồng thời làm tròn nhẹ để hạn chế sai số số thực.

Hỗ trợ bàn phím vật lý: Có thể gõ trực tiếp số 0–9, dấu ., toán tử +, -, *, /, %, ngoặc (, ), phím Enter/= để tính, Backspace để xóa lùi và Esc/C để xóa tất cả.

#### Cách chạy dự án
Đảm bảo 3 tệp index.html, style.css và script.js nằm trong cùng một thư mục.

Mở tệp index.html trực tiếp bằng trình duyệt web bất kỳ (Chrome, Edge, Firefox, ...).

Sử dụng chuột nhấn các nút trên giao diện hoặc gõ trực tiếp bằng bàn phím để thực hiện phép tính.

##### Công nghệ sử dụng
HTML5 (Semantic Elements)

CSS3 (CSS Grid, Flexbox)

JavaScript (ES6+, Event Delegation, Keyboard Events)