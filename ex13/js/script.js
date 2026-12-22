// Hàm lấy tên tệp ảnh tương ứng với chữ số (0 -> "00.gif", 9 -> "09.gif")
function layTenAnh(so) {
    return "images/0" + so + ".gif";
}

// Hàm cập nhật đồng hồ và lời chào mỗi giây
function capNhat() {
    const bayGio = new Date();
    const gio = bayGio.getHours();
    const phut = bayGio.getMinutes();
    const giay = bayGio.getSeconds();

    // Tách chữ số hàng chục và hàng đơn vị
    const gioChuc = Math.floor(gio / 10);
    const gioDonVi = gio % 10;

    const phutChuc = Math.floor(phut / 10);
    const phutDonVi = phut % 10;

    const giayChuc = Math.floor(giay / 10);
    const giayDonVi = giay % 10;

    // Ánh xạ sang hình ảnh tương ứng
    document.getElementById("gio-chuc").src = layTenAnh(gioChuc);
    document.getElementById("gio-donvi").src = layTenAnh(gioDonVi);

    document.getElementById("phut-chuc").src = layTenAnh(phutChuc);
    document.getElementById("phut-donvi").src = layTenAnh(phutDonVi);

    document.getElementById("giay-chuc").src = layTenAnh(giayChuc);
    document.getElementById("giay-donvi").src = layTenAnh(giayDonVi);

    // Cập nhật lời chào theo giờ thực tế
    const theLoiChao = document.getElementById("loi-chao");
    if (gio < 12) {
        theLoiChao.textContent = "Chào buổi sáng";
    } else if (gio < 18) {
        theLoiChao.textContent = "Chào buổi chiều";
    } else {
        theLoiChao.textContent = "Chào buổi tối";
    }

    // Hiệu ứng nhấp nháy cho 2 ảnh dấu hai chấm theo giây chẵn/lẻ
    const cacDauHaiCham = document.querySelectorAll(".hai-cham");
    cacDauHaiCham.forEach(function (img) {
        img.style.visibility = giay % 2 === 0 ? "visible" : "hidden";
    });
}

// Gọi ngay lần đầu khi mở trang để tránh độ trễ 1 giây
capNhat();

// Tự động cập nhật mỗi 1000ms (1 giây)
setInterval(capNhat, 1000);