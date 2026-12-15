# Thư viện ảnh Việt Nam

Bài thực hành xây dựng trang **Thư viện ảnh Việt Nam** gồm 6 danh thắng tiêu biểu sử dụng thẻ ngữ nghĩa HTML5 (`<figure>`, `<figcaption>`) và bố cục **CSS Grid**, tách biệt hoàn toàn cấu trúc nội dung và định dạng giao diện.

## Cấu trúc thư mục

```text
ex11/
├── index.html              # Cấu trúc trang thư viện ảnh sử dụng figure/figcaption
├── README.md               # Tài liệu mô tả bài thực hành
├── css/
│   └── style.css           # Định dạng giao diện nền tối và lưới CSS Grid 3x2
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 2-son-doong.jpg
    ├── 3-thac-ban-gioc.jpg
    ├── 4-fansipan.jpg
    ├── 5-mekong.jpg
    └── 6-phong-nha.jpg
# Đặc tả kỹ thuật & Giao diện
Nền trang & Khung chứa (.thu-vien): Giao diện nền tối #0f172a, chữ sáng #e2e8f0, mô tả phụ #94a3b8, chiều rộng tối đa 1000px căn giữa trang.

Lưới ảnh (.luoi-anh): Bố cục 3 cột × 2 hàng bằng display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px;.

Thẻ danh thắng (<figure>): Nền #1e293b, bo góc 10px, đặt margin: 0 để xóa lề mặc định của trình duyệt.

Ảnh hiển thị (figure img): Cố định width: 100%; height: 170px; object-fit: cover; display: block; giúp 6 ảnh có kích thước gốc khác nhau hiển thị đồng đều và không méo hình.