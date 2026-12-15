# Biểu mẫu: Liên hệ với chúng tôi

Bài thực hành xây dựng biểu mẫu liên hệ trực tuyến sử dụng **HTML5** và **CSS3** thuần, tách biệt hoàn toàn cấu trúc biểu mẫu và định dạng giao diện.

## Cấu trúc thư mục

```text
ex10/
├── index.html      # Cấu trúc HTML5 của biểu mẫu liên hệ
├── README.md       # Tài liệu mô tả bài thực hành
└── css/
    └── style.css   # Định dạng thẻ form, bố cục CSS Grid và trạng thái nút bấm
# Đặc tả kỹ thuật & Giao diện
Khung thẻ Form (<article class="the-form">): Rộng 660px, bo góc 12px, nền #FFFFFF, đổ bóng nhẹ.

Đầu thẻ Form (<header>): Nền xanh cổ vịt đậm #0f766e, chữ trắng, padding: 20px 26px.

Bố cục lưới (<div class="dong-2-cot">): Sử dụng display: grid; grid-template-columns: 1fr 1fr; gap: 16px; cho 2 hàng nhập thông tin đầu tiên (Họ và tên – Email và Số điện thoại – Chủ đề).

Các thành phần biểu mẫu: Ô nhập liệu (text, email, tel), danh sách thả xuống (<select>), vùng nhập nội dung (<textarea rows="4">), hộp kiểm đồng ý (checkbox) và cặp nút submit (#0f766e) / reset (#e2e8f0).