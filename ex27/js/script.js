const dialog = document.getElementById("md");
const mdTitle = document.getElementById("mdTitle");
const mdBody = document.getElementById("mdBody");

dialog.addEventListener("show.bs.dialog", function (event) {
    const nutBam = event.relatedTarget;
    if (!nutBam) return;

    const tieuDe = nutBam.dataset.title || "";
    const thongTin = nutBam.dataset.info || "";

    mdTitle.textContent = tieuDe;
    mdBody.textContent = thongTin;
});