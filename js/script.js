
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

const container = document.getElementById("menuContainer");

function tampilkanMenu(data) {
    container.innerHTML = "";

    if (data.length === 0) {
        container.innerHTML = "<p>Menu tidak ditemukan.</p>";
        return;
    }

    data.forEach((nama) => {
        const nomor = menus.indexOf(nama) + 1;

        const card = document.createElement("div");
        card.className = "card";

        const gambar = document.createElement("img");

        // Memanggil gambar dari folder Image
        gambar.src = `./Image/foto${nomor}.jpg`;
        gambar.alt = nama;

        gambar.onerror = function () {
            this.alt = "Foto belum tersedia";
        };

        const judul = document.createElement("h3");
        judul.textContent = nama;

        const harga = document.createElement("p");
        harga.textContent = "Rp " +
            (10000 + nomor * 1000).toLocaleString("id-ID");

        card.appendChild(gambar);
        card.appendChild(judul);
        card.appendChild(harga);

        container.appendChild(card);
    });
}

tampilkanMenu(menus);

const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", function () {
    const keyword = this.value.toLowerCase();

    const hasil = menus.filter(function (nama) {
        return nama.toLowerCase().includes(keyword);
    });

    tampilkanMenu(hasil);
});
