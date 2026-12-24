const nutGat = document.getElementById("nut-gat");
const dongTrangThai = document.getElementById("trang-thai");

function capNhatTrangThai() {
    const dangToi = document.body.classList.contains("toi");

    nutGat.setAttribute("aria-pressed", String(dangToi));

    if (dangToi) {
        dongTrangThai.textContent = "Đây là giao diện ở chế độ TỐI (đang bật).";
    } else {
        dongTrangThai.textContent = "Đây là giao diện ở chế độ SÁNG (đang bật).";
    }
}

nutGat.addEventListener("click", function () {
    document.body.classList.toggle("toi");
    capNhatTrangThai();
});

capNhatTrangThai();