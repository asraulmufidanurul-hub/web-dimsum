
// DAFTAR MENU
const menus = [
    "Dimsum Mentai",
    "Dimsum Ayam",
    "Dimsum Keju",
    "Dimsum Mozarella",
    "Dimsum Jamur",
    "Dimsum Crabstick",
    "Dimsum Beef",
    "Dimsum Rumput Laut",
    "Dimsum Kulit Tahu",
    "Dimsum Siomay",
    "Dimsum Hakau",
    "Dimsum Ceker",
    "Dimsum Lumpia",
    "Dimsum Goreng",
    "Dimsum Kukus",
    "Dimsum Pedas",
    "Dimsum Original",
    "Dimsum Sosis",
    "Dimsum Telur",
    "Dimsum Sayur",
    "Dimsum Tuna",
    "Dimsum Salmon",
    "Dimsum Blackpepper",
    "Dimsum BBQ",
    "Dimsum Chicken",
    "Dimsum Fish",
    "Dimsum Tofu",
    "Dimsum Mini",
    "Dimsum Special"
];

// MENGAMBIL ELEMEN HTML
const container = document.getElementById("menuContainer");
const searchInput = document.getElementById("searchInput");
const menuCount = document.getElementById("menuCount");

// MENENTUKAN GAMBAR
function alamatGambar(nomor) {

    if (nomor === 1 || nomor === 2) {
        return `./image/foto${nomor}.jpg`;
    }

    if (nomor <= 15) {
        return `./image/foto ${nomor}.jpg`;
    }

    // Menggunakan kembali 15 foto yang tersedia
    const nomorFoto = ((nomor - 1) % 15) + 1;

    if (nomorFoto <= 2) {
        return `./image/foto${nomorFoto}.jpg`;
    }

    return `./image/foto ${nomorFoto}.jpg`;
}

// MENAMPILKAN MENU
function tampilkanMenu(data) {

    container.innerHTML = "";

    menuCount.textContent =
        `Menampilkan ${data.length} dari ${menus.length} menu`;

    if (data.length === 0) {
        container.innerHTML =
            "<p>Menu tidak ditemukan. Coba kata kunci lain.</p>";
        return;
    }

    data.forEach((nama) => {

        const nomor = menus.indexOf(nama) + 1;

        // CARD
        const card = document.createElement("div");
        card.className = "card";

        // GAMBAR
        const gambar = document.createElement("img");

        gambar.src = alamatGambar(nomor);
        gambar.alt = nama;
        gambar.loading = "lazy";

        // GAMBAR CADANGAN JIKA ERROR
        gambar.onerror = function () {
            this.onerror = null;
            this.src = "./image/foto1.jpg";
            this.alt = "Foto Dimsum";
        };

        // JUDUL MENU
        const judul = document.createElement("h3");
        judul.textContent = nama;

        // HARGA MENU
        const harga = document.createElement("p");

        harga.textContent =
            "Rp " + (10000 + nomor * 1000).toLocaleString("id-ID");

        // MEMASUKKAN ELEMEN KE CARD
        card.appendChild(gambar);
        card.appendChild(judul);
        card.appendChild(harga);

        container.appendChild(card);

    });

}

// PENCARIAN MENU
searchInput.addEventListener("input", function () {

    const keyword = this.value.toLowerCase().trim();

    const hasil = menus.filter((nama) => {
        return nama.toLowerCase().includes(keyword);
    });

    tampilkanMenu(hasil);

});

// MENU HAMBURGER
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {

    const terbuka = navLinks.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", terbuka);

    menuToggle.textContent = terbuka ? "✕" : "☰";

});

// MENUTUP NAVIGASI SETELAH DIKLIK
navLinks.querySelectorAll("a").forEach((link) => {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");

        menuToggle.textContent = "☰";

        menuToggle.setAttribute("aria-expanded", "false");

    });

});

// MENAMPILKAN SEMUA MENU
tampilkanMenu(menus);
