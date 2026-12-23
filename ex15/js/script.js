const manHinhPhepTinh = document.getElementById("phep-tinh");
const manHinhKetQua = document.getElementById("ket-qua");
const banPhim = document.querySelector(".ban-phim");

let bieuThuc = "";
let vuaTinhXong = false;

function capNhatManHinh() {
    manHinhPhepTinh.textContent = bieuThuc === "" ? "0" : bieuThuc;
}

function xoaTatCa() {
    bieuThuc = "";
    vuaTinhXong = false;
    manHinhPhepTinh.textContent = "0";
    manHinhKetQua.textContent = "0";
}

function tinhKetQua() {
    if (bieuThuc.trim() === "") return;

    const bieuThucChuan = bieuThuc
        .replace(/×/g, "*")
        .replace(/÷/g, "/")
        .replace(/−/g, "-");

    const bieuThucHopLe = /^[0-9+\-*/().%\s]+$/.test(bieuThucChuan);
    if (!bieuThucHopLe) {
        manHinhKetQua.textContent = "Lỗi";
        return;
    }

    try {
        const ketQua = Function('"use strict"; return (' + bieuThucChuan + ")")();

        if (typeof ketQua !== "number" || !Number.isFinite(ketQua)) {
            manHinhKetQua.textContent = "Lỗi";
        } else {

            const ketQuaLamTron = Number(ketQua.toPrecision(12));
            manHinhKetQua.textContent = ketQuaLamTron;
            vuaTinhXong = true;
        }
    } catch (error) {
        manHinhKetQua.textContent = "Lỗi";
    }
}

function themKyTu(kyTu) {
    const laToanTu = ["+", "-", "×", "÷", "%"].includes(kyTu);

    if (vuaTinhXong) {
        if (laToanTu && manHinhKetQua.textContent !== "Lỗi") {
            bieuThuc = manHinhKetQua.textContent;
        } else {
            bieuThuc = "";
        }
        vuaTinhXong = false;
    }

    bieuThuc += kyTu;
    capNhatManHinh();
}

banPhim.addEventListener("click", function (event) {
    const nut = event.target.closest("button");
    if (!nut) return;

    const action = nut.dataset.action;
    const value = nut.dataset.value;

    if (action === "clear") {
        xoaTatCa();
    } else if (action === "equals") {
        tinhKetQua();
    } else if (value !== undefined) {
        themKyTu(value);
    }
});

document.addEventListener("keydown", function (event) {
    const key = event.key;

    if (/^[0-9.()]$/.test(key)) {
        themKyTu(key);
    } else if (key === "+") {
        themKyTu("+");
    } else if (key === "-") {
        themKyTu("-");
    } else if (key === "*") {
        themKyTu("×");
    } else if (key === "/") {
        event.preventDefault();
        themKyTu("÷");
    } else if (key === "%") {
        themKyTu("%");
    } else if (key === "Enter" || key === "=") {
        event.preventDefault();
        tinhKetQua();
    } else if (key === "Escape" || key.toLowerCase() === "c") {
        xoaTatCa();
    } else if (key === "Backspace") {
        bieuThuc = bieuThuc.slice(0, -1);
        capNhatManHinh();
    }
});