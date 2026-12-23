const formDangKy = document.getElementById("form-dang-ky");

const inputHoTen = document.getElementById("ho-ten");
const inputEmail = document.getElementById("email");
const inputMatKhau = document.getElementById("mat-khau");
const inputXacNhanMK = document.getElementById("xac-nhan-mk");

const tbHoTen = document.getElementById("tb-ho-ten");
const tbEmail = document.getElementById("tb-email");
const tbMatKhau = document.getElementById("tb-mat-khau");
const tbXacNhanMK = document.getElementById("tb-xac-nhan-mk");

function datTrangThai(input, tb, hopLe, thongBao) {
    if (hopLe) {
        input.classList.remove("loi");
        input.classList.add("ok");
        tb.className = "tb ok";
        tb.textContent = "✓ Hợp lệ";
    } else {
        input.classList.remove("ok");
        input.classList.add("loi");
        tb.className = "tb loi";
        tb.textContent = "✗ " + thongBao;
    }
    return hopLe;
}

function kiemTraHoTen() {
    const giaTri = inputHoTen.value.trim();
    if (giaTri === "") {
        return datTrangThai(inputHoTen, tbHoTen, false, "Họ và tên không được để trống");
    }
    if (giaTri.length < 2) {
        return datTrangThai(inputHoTen, tbHoTen, false, "Họ và tên phải có ít nhất 2 ký tự");
    }
    return datTrangThai(inputHoTen, tbHoTen, true);
}

function kiemTraEmail() {
    const giaTri = inputEmail.value.trim();
    if (giaTri === "") {
        return datTrangThai(inputEmail, tbEmail, false, "Email không được để trống");
    }
    if (!giaTri.includes("@")) {
        return datTrangThai(inputEmail, tbEmail, false, "Email không hợp lệ (thiếu ký tự @)");
    }
    const phan = giaTri.split("@");
    if (phan.length !== 2 || phan[1].trim() === "") {
        return datTrangThai(inputEmail, tbEmail, false, "Email không hợp lệ (thiếu tên miền)");
    }
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regexEmail.test(giaTri)) {
        return datTrangThai(inputEmail, tbEmail, false, "Email không đúng định dạng (ví dụ: an.nv@tlu.edu.vn)");
    }
    return datTrangThai(inputEmail, tbEmail, true);
}

function kiemTraMatKhau() {
    const giaTri = inputMatKhau.value;
    if (giaTri.length < 6) {
        return datTrangThai(inputMatKhau, tbMatKhau, false, "Mật khẩu phải có ít nhất 6 ký tự");
    }
    return datTrangThai(inputMatKhau, tbMatKhau, true);
}

function kiemTraXacNhanMK() {
    const mk = inputMatKhau.value;
    const xacNhan = inputXacNhanMK.value;

    if (xacNhan === "") {
        return datTrangThai(inputXacNhanMK, tbXacNhanMK, false, "Vui lòng nhập lại mật khẩu");
    }
    if (xacNhan !== mk) {
        return datTrangThai(inputXacNhanMK, tbXacNhanMK, false, "Mật khẩu nhập lại không khớp");
    }
    return datTrangThai(inputXacNhanMK, tbXacNhanMK, true);
}

inputHoTen.addEventListener("input", kiemTraHoTen);
inputEmail.addEventListener("input", kiemTraEmail);
inputMatKhau.addEventListener("input", function () {
    kiemTraMatKhau();
    if (inputXacNhanMK.value !== "") {
        kiemTraXacNhanMK();
    }
});
inputXacNhanMK.addEventListener("input", kiemTraXacNhanMK);

formDangKy.addEventListener("submit", function (event) {
    event.preventDefault();

    const okHoTen = kiemTraHoTen();
    const okEmail = kiemTraEmail();
    const okMatKhau = kiemTraMatKhau();
    const okXacNhan = kiemTraXacNhanMK();

    if (okHoTen && okEmail && okMatKhau && okXacNhan) {
        alert("Đăng ký tài khoản thành công!");
    }
});