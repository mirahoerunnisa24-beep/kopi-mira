// 1. Parent Class (Inheritance) - Menggunakan konsep dari screenshot
class Minuman {
    constructor(nama, harga, foto) {
        this.nama = nama;
        this.harga = harga;
        this.foto = foto;
        this.brand = "Mira Hoerunnisa Coffee";
    }
}

// 2. Child Class (Pewarisan)
class KopiPanas extends Minuman {
    constructor(nama, harga, foto, suhuPenyajian) {
        super(nama, harga, foto); // Memanggil constructor Parent
        this.suhuPenyajian = suhuPenyajian;
        this.kategori = "Hot Coffee";
    }
}

class KopiDingin extends Minuman {
    constructor(nama, harga, foto, topping) {
        super(nama, harga, foto);
        this.topping = topping;
        this.kategori = "Ice Coffee";
    }
}

// 3. Data Menu
const menuKopi = [
    new KopiPanas(
        "Espresso Arabica", 
        "25.000", 
        "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=500", 
        "90°C"
    ),
    new KopiDingin(
        "Caramel Macchiato", 
        "38.000", 
        "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500", 
        "Whipped Cream"
    ),
    new KopiDingin(
        "Ice Kopi Susu Gula Aren", 
        "22.000", 
        "https://images.unsplash.com/photo-1559525839-b184a4d698c7?w=500", 
        "Cincau"
    )
];

// 4. Render ke HTML
const container = document.getElementById('katalog-container');

menuKopi.forEach(kopi => {
    const detailKhusus = kopi instanceof KopiPanas ? 
        `Suhu: ${kopi.suhuPenyajian}` : `Topping: ${kopi.topping}`;

    container.innerHTML += `
        <div class="card">
            <img src="${kopi.foto}" alt="${kopi.nama}">
            <div class="content">
                <div class="brand">${kopi.brand}</div>
                <h3>${kopi.nama}</h3>
                <span class="tag">${kopi.kategori}</span>
                <p style="font-size: 0.9em; color: #666;">${detailKhusus}</p>
                <p class="price">Rp ${kopi.harga}</p>
            </div>
        </div>
    `;
});