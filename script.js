// TUGAS 2 - JavaScript Dapoer Dimsum
// Menandai halaman yang sedang dibuka dan menyediakan tombol kembali ke atas.

document.addEventListener("DOMContentLoaded", function () {
    // Menandai menu navigasi sesuai halaman aktif.
    const namaHalaman = window.location.pathname.split("/").pop() || "index.html";
    const semuaLink = document.querySelectorAll("nav a");

    semuaLink.forEach(function (link) {
        const tujuan = link.getAttribute("href");
        if (tujuan === namaHalaman) {
            link.classList.add("active");
            link.setAttribute("aria-current", "page");
        }
    });

    // Membuat tombol kembali ke bagian atas halaman.
    const tombolAtas = document.createElement("button");
    tombolAtas.type = "button";
    tombolAtas.textContent = "↑ Kembali ke atas";
    tombolAtas.className = "back-to-top";
    tombolAtas.setAttribute("aria-label", "Kembali ke bagian atas halaman");
    document.body.appendChild(tombolAtas);

    tombolAtas.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

    // Tombol muncul setelah halaman digulir ke bawah.
    window.addEventListener("scroll", function () {
        if (window.scrollY > 250) {
            tombolAtas.style.display = "block";
        } else {
            tombolAtas.style.display = "none";
        }
    });
});
