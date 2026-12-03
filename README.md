# FLORE - Fresh Flower Market & Home Decor

> **Tagline:** *A Little Bloom, A Lot of Beauty.*  
> **Brand Palette:** White (`#FFFFFF`), Soft Blush (`#F8EDEF`), Dusty Rose (`#D9A7B5`), Sage Green (`#A8B6A0`), Charcoal (`#454044`).  
> **Wilayah Layanan Utama:** Sukoharjo, Solo (Surakarta), Karanganyar, Boyolali, Klaten, Wonogiri, Sragen, dan sekitarnya.

---

## 1. STRUKTUR FOLDER PROYEK

Proyek disusun dengan arsitektur modular yang memisahkan logika tampilan (HTML), gaya desain (CSS), data katalog & konfigurasi (JS), serta aset visual:

```
FLORE/
├── index.html                  # Halaman Utama (Home) dengan Hero, Kategori, Best Seller, New Arrival, Testimoni, dll.
├── shop.html                   # Katalog Seluruh Produk dengan Live Search, Filter Kategori, Filter Harga, & Sorting.
├── product-detail.html         # Detail Produk Dinamis dengan Sistem Variasi Harga Otomatis, Galeri, Spesifikasi, & Tabs.
├── bouquets.html               # Halaman Khusus Koleksi Buket Bunga Siap Pesan (Ready-to-Order).
├── custom-bouquet.html         # Custom Bouquet Studio (Fitur Interaktif Merangkai Buket Sendiri dengan Live Pricing).
├── about.html                  # Profil Brand FLORE, Cerita, Filosofi, Visi Misi, dan Nilai-Nilai Florist Artisanal.
├── journal.html                # Floral Journal & Artikel Edukasi Bunga (Tips Rawat Bunga, Makna Warna, Modal Reader).
├── contact.html                # Informasi Kontak Studio Sukoharjo, Jam Operasional, FAQ Accordion, & Form Pertanyaan.
├── cart.html                   # Keranjang Belanja Interaktif via LocalStorage (Kuantitas, Variasi, Hapus, Subtotal, Promo).
├── checkout.html               # Form Checkout (Data Pelanggan, Jadwal Antar Bunga, Opsi Kurir, & Pilihan Pembayaran).
├── order-confirmation.html     # Konfirmasi Pesanan, Invoice Ringkasan, URL WhatsApp Click-to-Chat, & Fallback Salin Pesan.
├── README.md                   # Dokumentasi Lengkap Proyek & Panduan Pengembang.
│
├── css/
│   ├── style.css               # Styling Utama: Palet Warna FLORE, Tipografi Luxury, Komponen Kartu, Tombol, Modal, Toast.
│   └── responsive.css          # Desain Responsif: Mobile Drawer, Tablet Breakpoints, Stacked Table ke Kartu pada Smartphone.
│
├── js/
│   ├── config.js               # Pengaturan Global: Nomor WhatsApp Admin, Info Studio, Tarif Pengiriman, Rekening Bank.
│   ├── products.js             # Basis Data 72 Produk Lengkap (5 Kategori), Sistem Variasi, dan Fungsi Pencarian & Filter.
│   ├── cart.js                 # Logika Keranjang & Wishlist via LocalStorage, Kalkulasi Subtotal, Badge Counter, & Toast Notifikasi.
│   ├── main.js                 # Interaksi Global: Sticky Header, Mobile Drawer, Live Search Modal, Fallback Gambar, Back to Top.
│   ├── custom-bouquet.js       # Logika Interaktif Studio Merangkai Buket Sendiri & Kalkulasi Harga Dinamis Real-Time.
│   ├── whatsapp.js             # Formatter Pesan Teks Terstruktur & Generator URL WhatsApp Click-to-Chat Terenkripsi.
│   └── checkout.js             # Validasi Form Pelanggan, Pembuat ID Pesanan Unik, & Integrasi Menuju WhatsApp.
│
└── assets/
    └── images/
        └── placeholder.svg     # Vektor Placeholder Bunga Estetik Beresolusi Tinggi (Fallback jika Offline).
```

---

## 2. CARA MENJALANKAN WEBSITE

Website FLORE dibangun menggunakan teknologi murni web modern (**HTML5, CSS3, Vanilla JavaScript, LocalStorage**), sehingga **tidak memerlukan server PHP, MySQL, Apache, atau instalasi backend rumit** untuk dijalankan.

### Cara 1: Buka Langsung di Browser (Paling Mudah)
1. Buka folder `c:\Users\c\Downloads\FLORE` melalui File Explorer di komputer Anda.
2. Klik dua kali pada file `index.html`.
3. Website akan langsung terbuka dan seluruh fungsi keranjang belanja, variasi produk, pencarian, dan checkout WhatsApp dapat langsung digunakan secara penuh.

### Cara 2: Menggunakan Local Web Server (Opsional / Direkomendasikan)
Jika Anda menggunakan Visual Studio Code atau terminal:
- **VS Code Live Server:** Klik kanan pada `index.html` dan pilih **"Open with Live Server"**.
- **Node.js (npx serve):** Jalankan perintah `npx serve .` di terminal pada folder proyek.
- **Python:** Jalankan perintah `python -m http.server 8000` di terminal, lalu buka `http://localhost:8000` di browser Anda.

---

## 3. FILE UNTUK MENGGANTI NOMOR WHATSAPP ADMIN

Seluruh integrasi WhatsApp diatur secara terpusat pada file:
📁 **`js/config.js`**

Untuk mengganti nomor WhatsApp admin toko, buka file `js/config.js` dan cari baris berikut:

```javascript
// Konfigurasi WhatsApp Admin
whatsapp: {
  adminNumber: "6287733956596", // <-- Ganti dengan nomor WhatsApp Anda di sini
  defaultGreeting: "Halo FLORE, saya ingin bertanya tentang produk bunga segar.",
  consultationGreeting: "Halo FLORE, saya ingin konsultasi rangkaian buket kustom untuk acara spesial."
},
```

> **Catatan Format Nomor:**
> Gunakan kode negara tanpa simbol `+`, tanpa spasi, dan tanpa angka `0` di awal.
> - Contoh format benar: `"6287733956596"` atau `"6281234567890"`
> - Jangan gunakan: `"+62 877..."` atau `"0877..."`

Perubahan pada file ini akan langsung memperbarui:
1. Tombol **Checkout WhatsApp** pada akhir pemesanan.
2. Tombol **Floating WhatsApp Button** di pojok kanan bawah seluruh halaman.
3. Tautan **WhatsApp pada Topbar & Header**.
4. Tombol **WhatsApp pada Footer & Halaman Kontak**.

---

## 4. CARA MENAMBAH DAN MENGEDIT PRODUK

Data katalog produk disimpan secara terstruktur dan modular dalam file:
📁 **`js/products.js`**

### Struktur Objek Produk:
Setiap produk didefinisikan sebagai objek JavaScript dengan format:

```javascript
{
  id: "ff-25",                                    // ID unik (huruf kecil & tanda minus)
  name: "Mawar Varietas Lavender",               // Nama produk
  category: "fresh-flowers",                     // Kategori: fresh-flowers | leaves-greenery | bouquets | vases-pots | accessories
  categoryName: "Fresh Flowers",                 // Label kategori bahasa Indonesia
  basePrice: 20000,                              // Harga dasar (dalam angka Rupiah)
  originalPrice: 25000,                          // Harga sebelum diskon (atau null jika tidak diskon)
  badge: "New Arrival",                          // Label produk: Best Seller | New Arrival | Signature | null
  rating: 4.9,                                   // Angka rating pembeli
  reviewsCount: 35,                              // Jumlah ulasan
  image: "assets/images/products/mawar-ungu.jpg",// Tautan gambar produk
  shortDescription: "Mawar potong warna lavender anggun.",
  description: "Deskripsi lengkap mengenai asal bunga dan cara mekar...",
  specifications: {
    origin: "Dataran Tinggi Bandungan",
    stemLength: "50 - 60 cm",
    vaseLife: "6 - 8 hari",
    fragrance: "Lembut Semerbak"
  },
  inStock: true,
  stock: 80,
  variations: [                                  // Pilihan variasi dinamis (warna/ukuran/tangkai)
    {
      id: "color",
      label: "Pilihan Warna",
      options: [
        { id: "lavender", name: "Lavender Violet", hex: "#B57EDC", priceDelta: 0 },
        { id: "dark-purple", name: "Royal Purple", hex: "#4B0082", priceDelta: 2000 }
      ]
    },
    {
      id: "quantity",
      label: "Jumlah Tangkai",
      options: [
        { id: "1-stem", name: "1 Tangkai", priceMultiplier: 1 },
        { id: "3-stems", name: "3 Tangkai Bundle", priceMultiplier: 2.85 },
        { id: "6-stems", name: "6 Tangkai Half Dozen", priceMultiplier: 5.4 }
      ]
    }
  ]
}
```

### Cara Menambah Produk Baru:
1. Buka file `js/products.js`.
2. Salin salah satu blok produk di dalam array `FLORE_PRODUCTS`.
3. Tempel di akhir array sebelum tanda `];`.
4. Berikan `id` unik dan lengkapi rincian harga serta variasinya.
5. Simpan file `js/products.js`. Produk akan langsung tampil di katalog `shop.html`, pencarian, dan dapat dibeli!

---

## 5. CARA MENGGANTI GAMBAR PRODUK

1. Simpan foto produk Anda di dalam folder `assets/images/products/` atau `assets/images/bouquets/`.
2. Buka file `js/products.js`.
3. Temukan produk yang ingin diganti gambarnya.
4. Ubah nilai properti `image` menjadi path file lokal Anda:
   ```javascript
   image: "assets/images/products/nama-foto-anda.jpg"
   ```
   *(Atau gunakan URL gambar beresolusi tinggi yang terpercaya).*
5. Semua halaman FLORE dilengkapi sistem **Image Error Fallback** otomatis, sehingga apabila gambar mengalami kendala jaringan atau file belum diunggah, tampilan website tidak akan rusak dan otomatis menampilkan ilustrasi bunga SVG yang anggun.

---

## 6. DAFTAR FITUR YANG TELAH DIBUAT & DIUJI

| No | Fitur | Status | Keterangan |
|---|---|---|---|
| 1 | **Identitas Visual Brand FLORE** | Berfungsi Penuh | Palet White, Soft Blush, Dusty Rose, Sage Green, & Charcoal diterapkan rapi. |
| 2 | **11 Halaman Lengkap & Saling Terhubung** | Berfungsi Penuh | Home, Shop, Product Detail, Bouquets, Custom Bouquet, About, Journal, Contact, Cart, Checkout, Order Confirmation. |
| 3 | **Katalog 72 Produk Lengkap** | Berfungsi Penuh | 24 Fresh Flowers, 11 Leaves & Greenery, 10 Bouquets, 15 Vases & Pots, 12 Care & Accessories. |
| 4 | **Sistem Variasi Produk Dinamis** | Berfungsi Penuh | Pilihan warna bunga, ukuran kelopak, dan jumlah tangkai secara otomatis memperbarui harga real-time. |
| 5 | **Keranjang Belanja (Shopping Cart)** | Berfungsi Penuh | Menggunakan LocalStorage browser, edit kuantitas, hapus item, hitung subtotal & total otomatis. |
| 6 | **Custom Bouquet Studio** | Berfungsi Penuh | Fitur merangkai buket interaktif (pilih bunga, tangkai, wrapping, pita, kartu, custom ucapan, live pricing). |
| 7 | **Checkout via WhatsApp Click to Chat** | Berfungsi Penuh | Validasi form pembeli, pembuatan nomor pesanan unik (`#FLR-...`), encoding URL rapi dengan seluruh rincian barang. |
| 8 | **Nomor WhatsApp Terpusat** | Berfungsi Penuh | Dikonfigurasi dalam 1 file `js/config.js` (`6287733956596`). |
| 9 | **Fitur Wishlist** | Berfungsi Penuh | Simpan bunga favorit di LocalStorage dengan toggle icon hati reaktif. |
| 10 | **Live Search Modal & Filter** | Berfungsi Penuh | Pencarian instan berdasarkan nama bunga, filter kategori, dan pengurutan harga termurah/termahal. |
| 11 | **Simulasi Kode Promo** | Berfungsi Penuh | Masukkan kode `FLOREBLOOM` di keranjang untuk aktivasi bonus kartu foil & nutrisi bunga. |
| 12 | **Floating WhatsApp & Back to Top** | Berfungsi Penuh | Tombol mengambang dengan tooltip interaktif dan scroll halus kembali ke atas. |
| 13 | **Sistem Notifikasi Toast** | Berfungsi Penuh | Pemberitahuan visual pop-up saat produk ditambah ke keranjang atau disimpan ke wishlist. |
| 14 | **Responsive Mobile & Tablet** | Berfungsi Penuh | Mobile drawer menu, kartu produk proporsional, serta tabel keranjang yang berubah menjadi kartu rapi di smartphone. |

---

## 7. FITUR YANG MEMBUTUHKAN PENGEMBANGAN TAHAP BERIKUTNYA (DATABASE)

Website tahap pertama ini sengaja dirancang **tanpa database backend** (tanpa PHP/MySQL/phpMyAdmin) sesuai instruksi, namun seluruh arsitektur data dan logika bisnisnya sudah dibuat **terstruktur dan modular** sehingga pada tahap pengembangan berikutnya sangat mudah disambungkan dengan sistem database:

1. **Sinkronisasi Stok Real-Time Antar Pengguna:**
   Saat ini stok menggunakan data contoh di `js/products.js`. Pada tahap database, nilai stok dapat dikurangi otomatis di tabel MySQL (`products.stock`) setelah pesanan dikonfirmasi.
2. **Riwayat Pesanan Pelanggan (User Accounts):**
   Saat ini keranjang disimpan pada LocalStorage browser masing-masing pelanggan. Di tahap database, dapat ditambahkan tabel `users` dan `orders` untuk fitur login dan riwayat belanja.
3. **Dashboard Admin Florist (Back-Office CMS):**
   Untuk tahap selanjutnya, admin dapat mengelola pesanan masuk, mencetak resi pengiriman, serta menambah/mengedit produk melalui interface CMS berbasis database tanpa perlu mengedit kode JavaScript manual.
4. **Integrasi Payment Gateway Otomatis:**
   Saat ini sistem menggunakan konfirmasi transfer manual via WhatsApp. Pada tahap lanjut, dapat disambungkan dengan payment gateway (Midtrans / Xendit) untuk verifikasi otomatis QRIS dan Virtual Account.

---

*FLORE Florist & Home Decor — A Little Bloom, A Lot of Beauty.*
