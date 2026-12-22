// Hàm hiển thị lời chào theo giờ thực tế của máy tính
function capNhatLoiChao() {
    const gio = new Date().getHours();
    const theLoiChao = document.getElementById("loi-chao");

    if (gio < 12) {
        theLoiChao.textContent = "Chào buổi sáng!";
    } else if (gio < 18) {
        theLoiChao.textContent = "Chào buổi chiều!";
    } else {
        theLoiChao.textContent = "Chào buổi tối!";
    }
}

// Hàm cập nhật tờ lịch bloc từ ngày, tháng, năm
function capNhatToLich(ngay, thang, nam) {
    const dateObj = new Date(nam, thang - 1, ngay);

    // Kiểm tra ngày hợp lệ (tránh trường hợp nhập 31/2 tự nhảy sang tháng 3)
    if (
        dateObj.getFullYear() !== nam ||
        dateObj.getMonth() !== thang - 1 ||
        dateObj.getDate() !== ngay
    ) {
        alert("Ngày tháng năm không hợp lệ! Vui lòng kiểm tra lại.");
        return;
    }

    const thuFormat = new Intl.DateTimeFormat("vi-VN", {
        weekday: "long"
    }).format(dateObj);

    document.getElementById("nam-hien-thi").textContent = nam;
    document.getElementById("thang-hien-thi").textContent = "Tháng " + thang;
    document.getElementById("ngay-hien-thi").textContent = ngay;
    document.getElementById("thu-hien-thi").textContent = thuFormat;
}

// Chạy khi trang vừa tải xong
capNhatLoiChao();

const inputNgay = document.getElementById("input-ngay");
const inputThang = document.getElementById("input-thang");
const inputNam = document.getElementById("input-nam");

capNhatToLich(
    parseInt(inputNgay.value, 10),
    parseInt(inputThang.value, 10),
    parseInt(inputNam.value, 10)
);

// Xử lý sự kiện submit biểu mẫu
document.getElementById("form-lich").addEventListener("submit", function (event) {
    event.preventDefault();

    const ngay = parseInt(inputNgay.value, 10);
    const thang = parseInt(inputThang.value, 10);
    const nam = parseInt(inputNam.value, 10);

    capNhatToLich(ngay, thang, nam);
});