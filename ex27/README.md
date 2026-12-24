# Danh Lam Thắng Cảnh (Bootstrap 6 Interactive Components)

Trang web giới thiệu **Danh lam thắng cảnh** kết hợp 3 thành phần tương tác của **Bootstrap 6 (`6.0.0-alpha.2`)**: **Card**, **Dialog** (`<dialog>` gốc của trình duyệt) và **Accordion** (`<details>` / `<summary>`).

## Cấu trúc thư mục

```text
ex27/
├── index.html          # Cấu trúc HTML5 ngữ nghĩa + các component Bootstrap 6
├── css/
│   └── style.css       # Định dạng chiều cao và object-fit cho .card-img-top
├── js/
│   └── script.js       # Lắng nghe sự kiện show.bs.dialog để cập nhật nội dung #md
├── images/             # Thư mục chứa 3 ảnh địa danh
│   ├── 2-son-doong.jpg
│   ├── 5-mekong.jpg
│   └── 6-phong-nha.jpg
└── README.md           # Tài liệu hướng dẫn sử dụng
```
### Đặc điểm kỹ thuật chính
Lưới 3 thẻ địa danh (.row.g-7): Responsive với sm:col-6 lg:col-4 (1 cột trên điện thoại, 2 cột từ 576px, 3 cột từ 1024px).

Thẻ địa danh (.card.h-100.shadow-sm): Ảnh .card-img-top cao 175px (object-fit: cover), phần thân .card-body dùng cột Flexbox sẵn của v6 giúp nút .btn-solid.theme-danger.mt-auto.w-100 luôn căn đều ở đáy.

Accordion (.accordion.theme-primary): Xây dựng bằng các thẻ <details class="accordion-item" name="ac"> cùng thuộc tính name="ac" nên mở mục này sẽ tự đóng mục kia mà không cần JavaScript. Mục 1 (Kinh nghiệm du lịch) mở sẵn nhờ thuộc tính open.

Hộp thoại chi tiết (<dialog class="dialog" id="md">): Kích hoạt bằng data-bs-toggle="dialog" và data-bs-target="#md", đóng bằng data-bs-dismiss="dialog" hoặc phím Esc. JavaScript lắng nghe sự kiện show.bs.dialog và đọc data-title / data-info từ event.relatedTarget để cập nhật #mdTitle và #mdBody.

#### Cách chạy dự án
Đảm bảo thư mục ex27/images/ có đủ 3 tệp ảnh: 2-son-doong.jpg, 5-mekong.jpg và 6-phong-nha.jpg.

Do tệp js/script.js và Bootstrap 6 JS đều nạp dạng type="module", bạn nên mở ex27/index.html thông qua máy chủ cục bộ (ví dụ: tiện ích Live Server trong VS Code) để tránh lỗi CORS khi trình duyệt tải ES module.

Nhấn nút Chi tiết trên từng thẻ để mở hộp thoại thông tin, và nhấn vào tiêu đề các mục ở phần câu hỏi thường gặp để đóng/mở Accordion.

##### Công nghệ sử dụng
HTML5 (Semantic Elements: <main>, <section>, <article>, <details>, <summary>, <dialog>)

Bootstrap 6 (6.0.0-alpha.2) & CSS3

JavaScript (ES Modules, Dialog Events)