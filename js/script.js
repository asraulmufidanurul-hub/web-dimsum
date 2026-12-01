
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

// Mengambil elemen HTML
const container = document.getElementById("menuContainer");
const searchInput = document.getElementById("searchInput");

// Fungsi menentukan nama gambar
function alamatGambar(nomor) {
    if (nomor === 1 || nomor === 2) {
        return `./image/foto${nomor}.jpg`;
    }

    if (nomor <= 15) {
        return `./image/foto ${nomor}.jpg`;
    }

    // Foto sementara untuk menu 16 sampai 29
    return "./image/foto1.jpg";
}

// Fungsi menampilkan menu
function tampilkanMenu(data) {

    container.innerHTML = "";

    // Jika menu tidak ditemukan
    if (data.length === 0) {
        container.innerHTML = "<p>Menu tidak ditemukan.</p>";
        return;
    }

    data.forEach((nama) => {

        // Mendapatkan nomor menu
        const nomor = menus.indexOf(nama) + 1;

        // Membuat card
        const card = document.createElement("div");
        card.className = "card";

        // Membuat gambar
        const gambar = document.createElement("img");

        gambar.src = alamatGambar(nomor);
        gambar.alt = nama;
        gambar.loading = "lazy";

        // Jika gambar tidak ditemukan
        gambar.onerror = function () {
            this.onerror = null;
            this.src = "./image/foto1.jpg";
            this.alt = "Foto Dimsum";
        };

        // Membuat judul
        const judul = document.createElement("h3");
        judul.textContent = nama;

        // Membuat harga
        const harga = document.createElement("p");

        harga.textContent =
            "Rp " + (10000 + nomor * 1000).toLocaleString("id-ID");

        // Memasukkan elemen ke card
        card.appendChild(gambar);
        card.appendChild(judul);
        card.appendChild(harga);

        // Memasukkan card ke container
        container.appendChild(card);

    });
}

// Menampilkan semua menu pertama kali
tampilkanMenu(menus);

// Fungsi pencarian menu
searchInput.addEventListener("input", function () {

    const keyword = this.value.toLowerCase().trim();

    const hasil = menus.filter(function (nama) {

        return nama.toLowerCase().includes(keyword);

    });

    tampilkanMenu(hasil);

});
