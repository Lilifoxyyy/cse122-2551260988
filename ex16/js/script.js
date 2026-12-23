let danhSachCongViec = [
    { id: 1, ten: "Đọc chương HTML5 cơ bản", done: true },
    { id: 2, ten: "Làm bài tập CSS Grid", done: false },
    { id: 3, ten: "Quay video OBS nộp bài", done: false }
];

const formCongViec = document.getElementById("form-cong-viec");
const oNhapViec = document.getElementById("o-nhap-viec");
const ulDanhSach = document.getElementById("danh-sach-viec");
const footerThongKe = document.getElementById("thong-ke");

function renderDanhSach() {
    ulDanhSach.innerHTML = "";

    danhSachCongViec.forEach(function (viec) {
        const li = document.createElement("li");
        if (viec.done) {
            li.classList.add("done");
        }

        const nhomTrai = document.createElement("div");
        nhomTrai.className = "nhom-trai";
        nhomTrai.addEventListener("click", function () {
            doiTrangThai(viec.id);
        });

        const oKiem = document.createElement("span");
        oKiem.className = "o-kiem";
        oKiem.setAttribute("aria-hidden", "true");

        const tenViec = document.createElement("span");
        tenViec.className = "ten-viec";
        tenViec.textContent = viec.ten;

        nhomTrai.appendChild(oKiem);
        nhomTrai.appendChild(tenViec);

        const nutXoa = document.createElement("button");
        nutXoa.type = "button";
        nutXoa.className = "nut-xoa";
        nutXoa.textContent = "Xoá";
        nutXoa.addEventListener("click", function () {
            xoaCongViec(viec.id);
        });

        li.appendChild(nhomTrai);
        li.appendChild(nutXoa);
        ulDanhSach.appendChild(li);
    });

    capNhatThongKe();
}

function capNhatThongKe() {
    const soViecChuaXong = danhSachCongViec.filter(function (viec) {
        return !viec.done;
    }).length;

    footerThongKe.textContent = `Còn ${soViecChuaXong} việc chưa hoàn thành`;
}

function themCongViec(ten) {
    const tenSach = ten.trim();
    if (tenSach === "") return;

    const viecMoi = {
        id: Date.now(),
        ten: tenSach,
        done: false
    };

    danhSachCongViec.push(viecMoi);
    renderDanhSach();
}

function doiTrangThai(id) {
    danhSachCongViec = danhSachCongViec.map(function (viec) {
        if (viec.id === id) {
            return { ...viec, done: !viec.done };
        }
        return viec;
    });

    renderDanhSach();
}

function xoaCongViec(id) {
    danhSachCongViec = danhSachCongViec.filter(function (viec) {
        return viec.id !== id;
    });

    renderDanhSach();
}

formCongViec.addEventListener("submit", function (event) {
    event.preventDefault();
    themCongViec(oNhapViec.value);
    oNhapViec.value = "";
    oNhapViec.focus();
});

renderDanhSach();